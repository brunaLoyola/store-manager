const route = require('express').Router();
const { productController } = require('../controllers');

route.get('/', productController.listAllProducts);
route.get('/:id', productController.getProductById);

module.exports = route;