const { expect } = require('chai');
const sinon = require('sinon');
const connection = require('../../../src/models/connection');
const { salesModel } = require('../../../src/models');
const { salesData, sale1Data, newProducts } = require('../mocks/sales.mock');

describe('Testa o sales model:', function () {
  afterEach(function () {
    sinon.restore();
  });

  it('Deve retornar os dados das vendas ao fazer uma requisição GET /sales', async function () {
    sinon.stub(connection, 'execute').resolves([salesData]);
    const sales = await salesModel.findAll();

    expect(sales).to.be.an('array');
    expect(sales).to.deep.equal(salesData);
  });

  it('Deve retornar os dados de uma venda ao fazer uma requisição GET /sales/:id com um id válido', async function () {
    sinon.stub(connection, 'execute').resolves([sale1Data]);
    const sale = await salesModel.findByID(1);

    expect(sale).to.be.an('array');
    expect(sale).to.deep.equal(sale1Data);
  });

  it('Deve retornar o resultado esperado ao fazer uma requisição POST para o endpoint /sales', async function () {
    sinon.stub(connection, 'execute').resolves([{ insertId: 3 }]);
    const saleId = await salesModel.createSaleWithProducts(newProducts);
    
    expect(saleId).to.equal(3);
    expect(saleId).to.be.a('number');
  });
});
