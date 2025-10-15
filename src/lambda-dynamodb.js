const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, ScanCommand, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

let initialized = false;

async function initializeSampleData() {
  if (initialized) return;

  const tableName = process.env.PRODUCTS_TABLE_NAME;
  
  // Check if data already exists
  try {
    const scanResult = await docClient.send(new ScanCommand({
      TableName: tableName,
      Limit: 1
    }));
    
    if (scanResult.Items && scanResult.Items.length > 0) {
      initialized = true;
      return;
    }
  } catch (error) {
    console.log('Table might be empty, proceeding with seeding');
  }

  const sampleProducts = [
    {
      id: '1',
      name: 'iPhone 15 Pro',
      category: 'Electronics',
      brand: 'Apple',
      specifications: {
        display: '6.1-inch Super Retina XDR',
        storage: '128GB',
        camera: '48MP Main Camera',
        battery: 'Up to 23 hours video playback',
        color: 'Natural Titanium'
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Classic Denim Jacket',
      category: 'Clothing',
      brand: "Levi's",
      specifications: {
        material: '100% Cotton Denim',
        fit: 'Regular',
        color: 'Dark Blue',
        sizes: ['S', 'M', 'L', 'XL'],
        care: 'Machine wash cold'
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Gaming Laptop Pro',
      category: 'Electronics',
      brand: 'ASUS',
      specifications: {
        processor: 'Intel Core i7-12700H',
        graphics: 'NVIDIA RTX 4060',
        ram: '16GB DDR4',
        storage: '1TB SSD',
        display: '15.6" 144Hz FHD'
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];

  for (const product of sampleProducts) {
    try {
      await docClient.send(new PutCommand({
        TableName: tableName,
        Item: product
      }));
    } catch (error) {
      console.error('Error seeding product:', error);
    }
  }
  
  initialized = true;
  console.log('Sample data seeded successfully');
}

exports.handler = async (event) => {
  try {
    await initializeSampleData();
    
    const { httpMethod, path, pathParameters } = event;
    const tableName = process.env.PRODUCTS_TABLE_NAME;
    
    // Health check
    if (path === '/health') {
      return {
        statusCode: 200,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
        },
        body: JSON.stringify({
          success: true,
          data: { status: 'healthy' },
          message: 'Service is running'
        })
      };
    }
    
    // Get all products
    if (httpMethod === 'GET' && path === '/api/v1/products') {
      const result = await docClient.send(new ScanCommand({
        TableName: tableName
      }));
      
      const products = result.Items || [];
      
      return {
        statusCode: 200,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
        },
        body: JSON.stringify({
          success: true,
          data: { products, total: products.length },
          message: 'Products retrieved successfully'
        })
      };
    }
    
    // Get product by ID
    if (httpMethod === 'GET' && pathParameters && pathParameters.id) {
      const id = pathParameters.id;
      
      const result = await docClient.send(new GetCommand({
        TableName: tableName,
        Key: { id }
      }));
      
      if (!result.Item) {
        return {
          statusCode: 404,
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
          },
          body: JSON.stringify({
            success: false,
            error: { code: 'NOT_FOUND', message: `Product with ID ${id} not found` }
          })
        };
      }

      return {
        statusCode: 200,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
        },
        body: JSON.stringify({
          success: true,
          data: result.Item,
          message: 'Product retrieved successfully'
        })
      };
    }
    
    // 404 for unknown endpoints
    return {
      statusCode: 404,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
      },
      body: JSON.stringify({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Endpoint not found' }
      })
    };
    
  } catch (error) {
    console.error('Lambda error:', error);
    return {
      statusCode: 500,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
      },
      body: JSON.stringify({
        success: false,
        error: { code: 'SERVER_ERROR', message: 'Internal server error' }
      })
    };
  }
};
