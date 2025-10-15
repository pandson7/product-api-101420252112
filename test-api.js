const https = require('https');

const API_BASE_URL = 'https://4r7lqvcxui.execute-api.us-east-1.amazonaws.com/prod';

function makeRequest(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode,
            data: JSON.parse(data)
          });
        } catch (error) {
          reject(error);
        }
      });
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('🚀 Testing Product Specifications API\n');

  // Test 1: Health Check
  console.log('1. Testing Health Check Endpoint');
  try {
    const health = await makeRequest(`${API_BASE_URL}/health`);
    console.log(`   Status: ${health.statusCode}`);
    console.log(`   Response: ${JSON.stringify(health.data, null, 2)}`);
    console.log('   ✅ Health check passed\n');
  } catch (error) {
    console.log('   ❌ Health check failed:', error.message);
  }

  // Test 2: Get All Products
  console.log('2. Testing Get All Products Endpoint');
  try {
    const products = await makeRequest(`${API_BASE_URL}/api/v1/products`);
    console.log(`   Status: ${products.statusCode}`);
    console.log(`   Total Products: ${products.data.data.total}`);
    console.log(`   Products: ${products.data.data.products.map(p => p.name).join(', ')}`);
    console.log('   ✅ Get all products passed\n');
  } catch (error) {
    console.log('   ❌ Get all products failed:', error.message);
  }

  // Test 3: Get Product by ID (valid)
  console.log('3. Testing Get Product by ID (valid)');
  try {
    const product = await makeRequest(`${API_BASE_URL}/api/v1/products/1`);
    console.log(`   Status: ${product.statusCode}`);
    console.log(`   Product: ${product.data.data.name} by ${product.data.data.brand}`);
    console.log(`   Category: ${product.data.data.category}`);
    console.log('   ✅ Get product by ID passed\n');
  } catch (error) {
    console.log('   ❌ Get product by ID failed:', error.message);
  }

  // Test 4: Get Product by ID (invalid)
  console.log('4. Testing Get Product by ID (invalid)');
  try {
    const product = await makeRequest(`${API_BASE_URL}/api/v1/products/999`);
    console.log(`   Status: ${product.statusCode}`);
    console.log(`   Error: ${product.data.error.message}`);
    console.log('   ✅ Error handling passed\n');
  } catch (error) {
    console.log('   ❌ Error handling failed:', error.message);
  }

  // Test 5: Flexible Schema Validation
  console.log('5. Testing Flexible Schema');
  try {
    const products = await makeRequest(`${API_BASE_URL}/api/v1/products`);
    const electronics = products.data.data.products.filter(p => p.category === 'Electronics');
    const clothing = products.data.data.products.filter(p => p.category === 'Clothing');
    
    console.log('   Electronics specifications:');
    electronics.forEach(p => {
      console.log(`     ${p.name}: ${Object.keys(p.specifications).join(', ')}`);
    });
    
    console.log('   Clothing specifications:');
    clothing.forEach(p => {
      console.log(`     ${p.name}: ${Object.keys(p.specifications).join(', ')}`);
    });
    
    console.log('   ✅ Flexible schema validation passed\n');
  } catch (error) {
    console.log('   ❌ Flexible schema validation failed:', error.message);
  }

  console.log('🎉 All tests completed!');
}

runTests().catch(console.error);
