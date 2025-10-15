const ProductService = require('../services/ProductService');
const ResponseUtil = require('../utils/response');

class ProductController {
  async getAllProducts(req, res) {
    try {
      const result = await ProductService.getAllProducts();
      const response = ResponseUtil.success(result, 'Products retrieved successfully');
      res.status(200).json(response);
    } catch (error) {
      console.error('Controller error:', error);
      const response = ResponseUtil.serverError('Failed to retrieve products');
      res.status(response.statusCode).json(response);
    }
  }

  async getProductById(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID parameter
      if (!id || isNaN(parseInt(id))) {
        const response = ResponseUtil.error('INVALID_ID', 'Invalid product ID provided', 400);
        return res.status(response.statusCode).json(response);
      }

      const product = await ProductService.getProductById(parseInt(id));
      
      if (!product) {
        const response = ResponseUtil.notFound(`Product with ID ${id} not found`);
        return res.status(response.statusCode).json(response);
      }

      const response = ResponseUtil.success(product, 'Product retrieved successfully');
      res.status(200).json(response);
    } catch (error) {
      console.error('Controller error:', error);
      const response = ResponseUtil.serverError('Failed to retrieve product');
      res.status(response.statusCode).json(response);
    }
  }
}

module.exports = new ProductController();
