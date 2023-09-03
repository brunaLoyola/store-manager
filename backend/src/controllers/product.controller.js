const { productService } = require('../services');
const mapHTTPStatus = require('../utils/mapHTTPStatus');

const listAllProducts = async (_req, res) => {
  const { status, data } = await productService.findAll();
  return res.status(mapHTTPStatus(status)).json(data);
};

const getProductById = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await productService.findByID(id);
  return res.status(mapHTTPStatus(status)).json(data);
};
const createProduct = async (req, res) => {
    const productData = req.body;
  
    const { status, data } = await productService.addProduct(productData);
  
    return res.status(mapHTTPStatus(status)).json(data);
  };

  const updateProduct = async (req, res) => {
    const { id } = req.params;
    const productToUpdate = req.body;
  
    const { status, data } = await productService.updateProduct(id, productToUpdate);
    return res.status(mapHTTPStatus(status)).json(data);
  };
  
  const removeProduct = async (req, res) => {
    const { id } = req.params;
    const { status, data, product } = await productService.removeProduct(id);
  
    if (product) return res.status(status).json();
    if (!product) return res.status(mapHTTPStatus(status)).json(data);
  };

  const searchProduct = async (req, res) => {
    const { q } = req.query;
    const { status, data } = await productService.searchProduct(q);
  
    return res.status(mapHTTPStatus(status)).json(data);
  };
module.exports = {
  listAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  removeProduct,
  searchProduct,
};
