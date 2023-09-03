const { salesModel } = require('../models');

const findAllSales = async () => {
  const data = await salesModel.findAll();
  if (!data) {
    return {
      status: 'NOT_FOUND',
      data: { message: 'Sales not found' },
    };
  }
  return {
    status: 'SUCCESSFUL',
    data,
  };
};

const findSaleByID = async (saleID) => {
  const data = await salesModel.findByID(saleID);
  if (!data || data.length === 0) { 
    return {
      status: 'NOT_FOUND',
      data: { message: 'Sale not found' },
    };
  }
  return {
    status: 'SUCCESSFUL',
    data,
  };
};

module.exports = { 
  findAllSales,
  findSaleByID,
};
