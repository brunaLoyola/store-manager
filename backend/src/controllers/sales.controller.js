const { salesService } = require('../services');
const mapHTTPStatus = require('../utils/mapHTTPStatus');

const getAllSales = async (req, res) => {
  const { status, data } = await salesService.findAllSales();
  return res.status(mapHTTPStatus(status)).json(data);
};

const getSaleByID = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await salesService.findSaleByID(id);
  return res.status(mapHTTPStatus(status)).json(data);
};

const createSale = async (req, res) => {
    const products = req.body;
    const { status, data } = await salesService.addSale(products);
    return res.status(mapHTTPStatus(status)).json(data);
  };

  const removeSale = async (req, res) => {
    const { id } = req.params;
    const { status, data, product } = await salesService.removeSale(id);
  
    if (product) return res.status(status).json();
    return res.status(mapHTTPStatus(status)).json(data);
  };
module.exports = {
  getAllSales,
  getSaleByID,
  createSale,
  removeSale,
};
