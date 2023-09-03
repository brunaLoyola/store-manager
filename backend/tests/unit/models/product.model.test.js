const { expect } = require('chai');
const sinon = require('sinon');
const connection = require('../../../src/models/connection');
const { productModel } = require('../../../src/models');
const { mockProducts, mockProduct1, productToBeAdd } = require('../mocks/product.mock');

describe('Testa o products model:', function () {
  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products', async function () {
    sinon.stub(connection, 'execute').resolves([mockProducts]);
    const products = await productModel.getAllProducts();

    expect(products).to.be.an('array');
    expect(products).to.deep.equal(mockProducts);
  });

  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products/:id com um id válido', async function () {
    sinon.stub(connection, 'execute').resolves([[mockProduct1]]);
    const product = await productModel.getProductByID(1);

    expect(product).to.be.an('object');
    expect(product).to.deep.equal(mockProduct1);
  });
  it('Deve retornar o ID do produto adicionado ao fazer uma requisição POST válida para o endpoint /products', async function () {
    sinon.stub(connection, 'execute').resolves([{ insertId: 4 }]);

    const addProductId = await productModel.insertProduct(productToBeAdd.name);

    expect(addProductId).to.be.equal(4);
    expect(addProductId).to.be.a('number');
});
it('Deve retornar os dados do produto excluído ao fazer uma requisição válida para o endpoint DELETE /products/:id', async function () {
  const productToDelete = { id: 1, name: 'Product 1' };
  sinon.stub(connection, 'execute').resolves([{ productToDelete }]);

  const deletedProduct = await productModel.removeProduct(1);
  
  expect(deletedProduct).to.deep.equal(productToDelete);
});

  afterEach(function () {
    sinon.restore();
  });
});
