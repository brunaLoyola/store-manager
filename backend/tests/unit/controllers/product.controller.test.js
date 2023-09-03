const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { productService } = require('../../../src/services');
const {
  mockProducts,
  mockProduct1,
  mockProductsServiceResponse,
  mockProductServiceResponse,
  successResponse, 
  product,
} = require('../mocks/product.mock');
const { productController } = require('../../../src/controllers');

const { expect } = chai;
chai.use(sinonChai);

describe('Testa o products controller:', function () {
  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products', async function () {
    sinon.stub(productService, 'findAll').resolves(mockProductsServiceResponse);
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await productController.listAllProducts({}, res);

    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(mockProducts);
  });

  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products/:id com um id válido', async function () {
    sinon.stub(productService, 'findByID').resolves(mockProductServiceResponse);
    const req = {
      params: { id: 1 },
    };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await productController.getProductById(req, res);
    
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(mockProduct1);
  });
  it('Deve retornar o resultado esperado ao fazer uma requisição POST válida para o endpoint /products', async function () {
    sinon.stub(productService, 'addProduct').resolves(successResponse);
    const req = {
      body: { name: 'ProductX' },
    };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await productController.createProduct(req, res);

    expect(res.status).to.have.been.calledWith(201);
    expect(res.json).to.have.been.calledWith(product);
});
});
