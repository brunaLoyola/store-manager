const { expect } = require('chai');
const sinon = require('sinon');
const { salesModel, productModel } = require('../../../src/models');
const { salesService } = require('../../../src/services');
const { salesMock, sale1Mock, addSale, newProducts } = require('../mocks/sales.mock');
const { mockProducts } = require('../mocks/product.mock');

describe('Testa o sales service:', function () {
  afterEach(function () {
    sinon.restore();
  });

  it('Deve retornar os dados das vendas e um status de sucesso ao fazer uma requisição GET /products', async function () {
    sinon.stub(salesModel, 'findAll').resolves([salesMock]);
    const response = await salesService.findAllSales();

    expect(response.status).to.equal('SUCCESSFUL');
    expect(response.data).to.deep.equal([salesMock]);
  });

  it('Deve retornar os dados de uma venda e um status de sucesso ao fazer uma requisição GET /products/:id com um id válido', async function () {
    sinon.stub(salesModel, 'findByID').resolves([sale1Mock]);
    const response = await salesService.findSaleByID(1);

    expect(response.status).to.equal('SUCCESSFUL');
    expect(response.data).to.deep.equal([sale1Mock]);
  });

  it('Deve retornar um status de não encontrado e uma mensagem ao fazer uma requisição GET /products quando não há vendas', async function () {
    sinon.stub(salesModel, 'findAll').resolves(undefined);
    const response = await salesService.findAllSales();

    expect(response.status).to.equal('NOT_FOUND');
    expect(response.data).to.deep.equal({ message: 'Sales not found' });
  });

  it('Deve retornar um status de não encontrado e uma mensagem ao fazer uma requisição GET /products/:id com um id válido quando a venda não existe', async function () {
    sinon.stub(salesModel, 'findByID').resolves([]);
    const response = await salesService.findSaleByID(10);

    expect(response.status).to.equal('NOT_FOUND');
    expect(response.data).to.deep.equal({ message: 'Sale not found' });
  });
  it('Deve adicionar uma venda com sucesso ao fazer uma requisição para o endpoint POST /sales', async function () {
    sinon.stub(salesService, 'existingId').resolves(true);
    sinon.stub(productModel, 'getProductByID')
      .onFirstCall()
        .resolves(mockProducts[0])
      .onSecondCall()
        .resolves(mockProducts[1]);
  
    sinon.stub(salesModel, 'createSaleWithProducts').resolves(3);
    const sales = await salesService.addSale(newProducts);
  
    expect(sales.status).to.equal('CREATED');
    expect(sales.data).to.deep.equal(addSale);
  });
});
