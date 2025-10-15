const mysql = require('mysql2/promise');

class DatabaseConfig {
  constructor() {
    this.pool = null;
  }

  async initialize() {
    try {
      this.pool = mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'product_api',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });

      // Test connection
      const connection = await this.pool.getConnection();
      await connection.ping();
      connection.release();
      console.log('Database connected successfully');
      
      await this.createTables();
      await this.seedSampleData();
    } catch (error) {
      console.error('Database connection failed:', error);
      throw error;
    }
  }

  async createTables() {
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
    
    await this.pool.execute(createTableQuery);
    console.log('Products table created/verified');
  }

  async seedSampleData() {
    const [rows] = await this.pool.execute('SELECT COUNT(*) as count FROM products');
    if (rows[0].count > 0) {
      console.log('Sample data already exists, skipping seed');
      return;
    }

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
      await this.pool.execute(
        'INSERT INTO products (name, category, brand, specifications) VALUES (?, ?, ?, ?)',
        [product.name, product.category, product.brand, JSON.stringify(product.specifications)]
      );
    }
    
    console.log('Sample data seeded successfully');
  }

  getPool() {
    return this.pool;
  }
}

module.exports = new DatabaseConfig();
