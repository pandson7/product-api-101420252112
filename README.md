# Product Specifications API

A RESTful API for accessing product specifications with flexible JSON schema, built on AWS using serverless architecture.

## 🚀 Deployed API

**Base URL:** `https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod`

## 📋 API Endpoints

### Health Check
```
GET /health
```
Returns the health status of the API service.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy"
  },
  "message": "Service is running"
}
```

### Get All Products
```
GET /api/v1/products
```
Retrieves all products from the database.

**Response:**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "1",
        "name": "iPhone 15 Pro",
        "category": "Electronics",
        "brand": "Apple",
        "specifications": {
          "display": "6.1-inch Super Retina XDR",
          "storage": "128GB",
          "camera": "48MP Main Camera",
          "battery": "Up to 23 hours video playback",
          "color": "Natural Titanium"
        },
        "created_at": "2025-10-15T01:23:40.266Z",
        "updated_at": "2025-10-15T01:23:40.266Z"
      }
    ],
    "total": 3
  },
  "message": "Products retrieved successfully"
}
```

### Get Product by ID
```
GET /api/v1/products/{id}
```
Retrieves a specific product by its ID.

**Parameters:**
- `id` (string): Product identifier

**Success Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "iPhone 15 Pro",
    "category": "Electronics",
    "brand": "Apple",
    "specifications": {
      "display": "6.1-inch Super Retina XDR",
      "storage": "128GB",
      "camera": "48MP Main Camera",
      "battery": "Up to 23 hours video playback",
      "color": "Natural Titanium"
    },
    "created_at": "2025-10-15T01:23:40.266Z",
    "updated_at": "2025-10-15T01:23:40.266Z"
  },
  "message": "Product retrieved successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Product with ID 999 not found"
  }
}
```

## 🏗️ Architecture

### AWS Services Used
- **AWS Lambda**: Serverless compute for API logic
- **Amazon API Gateway**: RESTful API management and routing
- **Amazon DynamoDB**: NoSQL database for product storage (Provisioned billing mode)
- **AWS IAM**: Identity and access management
- **AWS CDK**: Infrastructure as Code

### Key Features
- **Flexible Schema**: Products can have different specifications based on category
- **Serverless**: Auto-scaling and cost-effective
- **CORS Enabled**: Cross-origin resource sharing support
- **Error Handling**: Comprehensive error responses with appropriate HTTP status codes
- **Sample Data**: Pre-populated with diverse product examples

## 📊 Sample Data

The API includes sample products demonstrating the flexible schema:

### Electronics Products
- **iPhone 15 Pro**: Display, storage, camera, battery, color specifications
- **Gaming Laptop Pro**: Processor, graphics, RAM, storage, display specifications

### Clothing Products
- **Classic Denim Jacket**: Material, fit, color, sizes, care instructions

## 🧪 Testing

### Quick Test Commands
```bash
# Health check
curl "https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod/health"

# Get all products
curl "https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod/api/v1/products"

# Get specific product
curl "https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod/api/v1/products/1"

# Test error handling
curl "https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod/api/v1/products/999"
```

### Automated Testing
Run the comprehensive test suite:
```bash
node test-api.js
```

## 🛠️ Development

### Project Structure
```
product-api-101420252112/
├── src/                          # Source code
│   ├── lambda-dynamodb.js        # Lambda function handler
│   ├── package.json              # Lambda dependencies
│   ├── controllers/              # API controllers (local dev)
│   ├── services/                 # Business logic (local dev)
│   ├── config/                   # Configuration (local dev)
│   └── utils/                    # Utilities (local dev)
├── cdk-app/                      # CDK infrastructure
│   ├── app.js                    # CDK app entry point
│   ├── product-api-stack.js      # Stack definition
│   └── package.json              # CDK dependencies
├── specs/                        # Requirements and design docs
├── test-api.js                   # API testing script
└── README.md                     # This file
```

### Local Development Setup
```bash
# Install dependencies
npm install

# Install CDK dependencies
cd cdk-app && npm install

# Install Lambda dependencies
cd ../src && npm install
```

### Deployment
```bash
# Deploy infrastructure
npx cdk deploy --require-approval never

# Destroy infrastructure (when done)
npx cdk destroy
```

## 🔧 Configuration

### Environment Variables
- `PRODUCTS_TABLE_NAME`: DynamoDB table name (set by CDK)
- `NODE_ENV`: Environment (production/development)

### AWS Resources Created
- **DynamoDB Table**: `products-202510150122`
- **Lambda Function**: `ProductApiFunction-202510150122`
- **API Gateway**: `ProductApi-202510150122`
- **IAM Role**: `ProductApiLambdaRole-202510150122`

## 📈 Performance & Scalability

- **Auto-scaling**: Lambda automatically scales based on demand
- **DynamoDB**: Provisioned capacity (5 read/write units) with auto-scaling potential
- **API Gateway**: Built-in throttling and caching capabilities
- **Cold Start**: Optimized Lambda function for minimal cold start impact

## 🔒 Security

- **IAM Roles**: Least privilege access principles
- **CORS**: Configured for cross-origin requests
- **Input Validation**: Parameter validation and sanitization
- **Error Handling**: Secure error messages without sensitive information exposure

## 📝 API Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Descriptive success message"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Descriptive error message"
  }
}
```

## 🎯 Requirements Fulfilled

✅ **Product Data Retrieval**: GET endpoints for all products and individual products  
✅ **Flexible Product Schema**: JSON specifications support varying attributes per product  
✅ **Sample Data Management**: Pre-populated database with diverse product examples  
✅ **API Response Format**: Consistent JSON structure for all responses  
✅ **Database Connectivity**: DynamoDB integration with proper error handling  
✅ **Error Handling**: Comprehensive error responses with appropriate HTTP status codes  

## 🚀 Live API Testing

The API is live and ready for testing at:
**https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod**

Try the endpoints directly in your browser or use curl commands provided above!
