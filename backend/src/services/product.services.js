const { productModel } = require('../models');

const findAll = async () => {
  const data = await productModel.getAllProducts();
  if (!data) {
    return {
      status: 'NOT_FOUND',
      data: { message: 'Products not found' },
    };
  }
  return {
    status: 'SUCCESSFUL',
    data,
  };
};

const findByID = async (productID) => {
  const data = await productModel.getProductByID(productID);
  if (!data || data.length === 0) {
    return {
      status: 'NOT_FOUND',
      data: { message: 'Product not found' },
    };
  }
  return {
    status: 'SUCCESSFUL',
    data,
  };
};

const addProduct = async (product) => {
  const { name } = product;
  const id = await productModel.insertProduct(name);
  return { status: 'CREATED', data: { id, name } };
};

const updateProduct = async (id, element) => {
  const { name } = element;
  const product = await productModel.getProductByID(id);
  if (!product) return { status: 'NOT_FOUND', data: { message: 'Product not found' } };
  
  await productModel.updateProduct(id, name);
  return { status: 'SUCCESSFUL', data: { id: Number(id), name } };
};
const removeProduct = async (id) => {
  const product = await productModel.getProductByID(id);
  if (!product) {
  return { status: 'NOT_FOUND', data: { message: 'Product not found' }, product: false }; 
  }

  await productModel.removeProduct(id);
  return { status: 204, product: true };
};

const searchProduct = async (name) => {
  const data = await productModel.searchProduct(name);

  return { status: 'SUCCESSFUL', data };
};

module.exports = {
  findAll,
  findByID,
  addProduct,
  updateProduct,
  removeProduct,
  searchProduct,
};
