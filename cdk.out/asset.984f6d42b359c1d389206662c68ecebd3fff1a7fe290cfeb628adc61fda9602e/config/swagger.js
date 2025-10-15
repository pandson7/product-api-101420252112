const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Product Specifications API',
      version: '1.0.0',
      description: 'RESTful API for accessing product specifications with flexible JSON schema',
    },
    servers: [
      {
        url: '/api/v1',
        description: 'API v1',
      },
    ],
    components: {
      schemas: {
        Product: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'Unique product identifier',
              example: 1
            },
            name: {
              type: 'string',
              description: 'Product name',
              example: 'iPhone 15 Pro'
            },
            category: {
              type: 'string',
              description: 'Product category',
              example: 'Electronics'
            },
            brand: {
              type: 'string',
              description: 'Product brand',
              example: 'Apple'
            },
            specifications: {
              type: 'object',
              description: 'Flexible product specifications',
              example: {
                display: '6.1-inch Super Retina XDR',
                storage: '128GB',
                camera: '48MP Main Camera'
              }
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp'
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp'
            }
          }
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object'
            },
            message: {
              type: 'string',
              example: 'Success'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'NOT_FOUND'
                },
                message: {
                  type: 'string',
                  example: 'Product not found'
                }
              }
            }
          }
        }
      }
    }
  },
  apis: ['./src/index.js'], // Path to the API docs
};

module.exports = swaggerJsdoc(options);
