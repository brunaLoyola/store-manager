const { expect } = require('chai');
const sinon = require('sinon');
const { salesModel } = require('../../../src/models');
const { salesService } = require('../../../src/services');
const { salesMock, sale1Mock } = require('../mocks/sales.mock');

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
});
