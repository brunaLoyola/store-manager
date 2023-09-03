const { expect } = require('chai');
const sinon = require('sinon');
const { productModel } = require('../../../src/models');
const { productService } = require('../../../src/services');
const { mockProducts, mockProduct1 } = require('../mocks/product.mock');

describe('Testa o products service:', function () {
  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products', async function () {
    sinon.stub(productModel, 'getAllProducts').resolves([mockProducts]);
    const response = await productService.findAll();

    expect(response.data).to.be.deep.equal([mockProducts]);
    expect(response.status).to.be.equal('SUCCESSFUL');
  });
  
  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products/:id com um id válido', async function () {
    sinon.stub(productModel, 'getProductByID').resolves([mockProduct1]);
    const response = await productService.findByID(1);

    expect(response.status).to.equal('SUCCESSFUL');
    expect(response.data).to.deep.equal([mockProduct1]);
  });

  it('Deve retornar o resultado esperado ao fazer uma requisição errada para o endpoint GET /products', async function () {
    sinon.stub(productModel, 'getAllProducts').resolves(undefined);
    const response = await productService.findAll();
    expect(response.status).to.equal('NOT_FOUND');
    expect(response.data).to.be.deep.equal({ message: 'Products not found' });
  });

  it('Deve retornar o resultado esperado ao fazer uma requisição errada para o endpoint GET /products/:id com um id válido', async function () {
    sinon.stub(productModel, 'getProductByID').resolves([]);
    const response = await productService.findByID(10);
    expect(response.status).to.be.equal('NOT_FOUND');
    expect(response.data).to.be.deep.equal({ message: 'Product not found' });
  });

  afterEach(function () {
    sinon.restore();
  });
});
