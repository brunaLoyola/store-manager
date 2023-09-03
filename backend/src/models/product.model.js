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
  if (product === undefined) return false;
  return product;
};

const insertProduct = async (productName) => {
  const [{ insertId }] = await databaseConnection.execute(
    'INSERT INTO products (name) VALUE (?)',
    [productName],
  );

  return insertId;
};

module.exports = {
  getAllProducts,
  getProductByID,
  insertProduct,
};
