const { productService } = require('../services');
const mapHTTPStatus = require('../utils/mapHTTPStatus');

const listAllProducts = async (req, res) => {
  const { status, data } = await productService.findAll();
  return res.status(mapHTTPStatus(status)).json(data);
};

const getProductById = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await productService.findByID(id);
  return res.status(mapHTTPStatus(status)).json(data);
};

module.exports = {
  listAllProducts,
  getProductById,
};
