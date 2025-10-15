const mysql = require('mysql2/promise');
const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');

let dbPool = null;
const secretsClient = new SecretsManagerClient();

async function getDbCredentials() {
  try {
    const command = new GetSecretValueCommand({
      SecretId: process.env.DB_CREDENTIALS_SECRET_ARN
    });
    const response = await secretsClient.send(command);
    return JSON.parse(response.SecretString);
  } catch (error) {
    console.error('Error getting DB credentials:', error);
    throw error;
  }
}

async function initializeDatabase() {
  if (dbPool) return dbPool;

  try {
    const credentials = await getDbCredentials();
    
    dbPool = mysql.createPool({
      host: process.env.DB_HOST,
      user: credentials.username,
      password: credentials.password,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0
    });

    // Create tables and seed data
    await createTables();
    await seedSampleData();
    
    return dbPool;
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

async function createTables() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS products (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      brand VARCHAR(100) NOT NULL,
      specifications JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;
  
  await dbPool.execute(createTableQuery);
}

async function seedSampleData() {
  const [rows] = await dbPool.execute('SELECT COUNT(*) as count FROM products');
  if (rows[0].count > 0) return;

  const sampleProducts = [
    {
      name: 'iPhone 15 Pro',
      category: 'Electronics',
      brand: 'Apple',
      specifications: {
        display: '6.1-inch Super Retina XDR',
        storage: '128GB',
        camera: '48MP Main Camera',
        battery: 'Up to 23 hours video playback',
        color: 'Natural Titanium'
      }
    },
    {
      name: 'Classic Denim Jacket',
      category: 'Clothing',
      brand: "Levi's",
      specifications: {
        material: '100% Cotton Denim',
        fit: 'Regular',
        color: 'Dark Blue',
        sizes: ['S', 'M', 'L', 'XL'],
        care: 'Machine wash cold'
      }
    },
    {
      name: 'Gaming Laptop Pro',
      category: 'Electronics',
      brand: 'ASUS',
      specifications: {
        processor: 'Intel Core i7-12700H',
        graphics: 'NVIDIA RTX 4060',
        ram: '16GB DDR4',
        storage: '1TB SSD',
        display: '15.6" 144Hz FHD'
      }
    }
  ];

  for (const product of sampleProducts) {
    await dbPool.execute(
      'INSERT INTO products (name, category, brand, specifications) VALUES (?, ?, ?, ?)',
      [product.name, product.category, product.brand, JSON.stringify(product.specifications)]
    );
  }
}

exports.handler = async (event) => {
  try {
    await initializeDatabase();
    
    const { httpMethod, path, pathParameters } = event;
    
    // Health check
    if (path === '/health') {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: true,
          data: { status: 'healthy' },
          message: 'Service is running'
        })
      };
    }
    
    // Get all products
    if (httpMethod === 'GET' && path === '/api/v1/products') {
      const [rows] = await dbPool.execute('SELECT * FROM products ORDER BY created_at DESC');
      const products = rows.map(row => ({
        id: row.id,
        name: row.name,
        category: row.category,
        brand: row.brand,
        specifications: row.specifications,
        created_at: row.created_at,
        updated_at: row.updated_at
      }));

      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: true,
          data: { products, total: products.length },
          message: 'Products retrieved successfully'
        })
      };
    }
    
    // Get product by ID
    if (httpMethod === 'GET' && pathParameters && pathParameters.id) {
      const id = parseInt(pathParameters.id);
      if (isNaN(id)) {
        return {
          statusCode: 400,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            success: false,
            error: { code: 'INVALID_ID', message: 'Invalid product ID provided' }
          })
        };
      }

      const [rows] = await dbPool.execute('SELECT * FROM products WHERE id = ?', [id]);
      
      if (rows.length === 0) {
        return {
          statusCode: 404,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            success: false,
            error: { code: 'NOT_FOUND', message: `Product with ID ${id} not found` }
          })
        };
      }

      const product = rows[0];
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: true,
          data: {
            id: product.id,
            name: product.name,
            category: product.category,
            brand: product.brand,
            specifications: product.specifications,
            created_at: product.created_at,
            updated_at: product.updated_at
          },
          message: 'Product retrieved successfully'
        })
      };
    }
    
    // 404 for unknown endpoints
    return {
      statusCode: 404,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Endpoint not found' }
      })
    };
    
  } catch (error) {
    console.error('Lambda error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { code: 'SERVER_ERROR', message: 'Internal server error' }
      })
    };
  }
};
