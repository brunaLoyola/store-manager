const route = require('express').Router();
const { productController } = require('../controllers');
const { validateProduct } = require('../middlewares/validateProduct');

route.get('/', productController.listAllProducts);
route.get('/search', productController.searchProduct);
route.get('/:id', productController.getProductById);
route.post('/', validateProduct, productController.createProduct);
route.put('/:id', validateProduct, productController.updateProduct); 
route.delete('/:id', productController.removeProduct);

module.exports = route;