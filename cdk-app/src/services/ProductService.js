const database = require('../config/database');

class ProductService {
  async getAllProducts() {
    try {
      const pool = database.getPool();
      const [rows] = await pool.execute('SELECT * FROM products ORDER BY created_at DESC');
      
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
        products,
        total: products.length
      };
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to retrieve products');
    }
  }

  async getProductById(id) {
    try {
      const pool = database.getPool();
      const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
      
      if (rows.length === 0) {
        return null;
      }

      const product = rows[0];
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        brand: product.brand,
        specifications: product.specifications,
        created_at: product.created_at,
        updated_at: product.updated_at
      };
    } catch (error) {
      console.error('Error fetching product by ID:', error);
      throw new Error('Failed to retrieve product');
    }
  }
}

module.exports = new ProductService();
