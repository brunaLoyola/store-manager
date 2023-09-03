const { expect } = require('chai');
const sinon = require('sinon');
const connection = require('../../../src/models/connection');
const { productModel } = require('../../../src/models');
const { mockProducts, mockProduct1 } = require('../mocks/product.mock');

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

  afterEach(function () {
    sinon.restore();
  });
});
