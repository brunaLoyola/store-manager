const databaseConnection = require('./connection');

const getAllProducts = async () => {
  const [products] = await databaseConnection.execute(
    'SELECT * FROM products ORDER BY id',
  );
  return products;
};

const getProductByID = async (productId) => {
  const [[product]] = await databaseConnection.execute(
    'SELECT * FROM products WHERE id = ?',
    [productId],
  );
  return product;
};

module.exports = {
  getAllProducts,
  getProductByID,
};
