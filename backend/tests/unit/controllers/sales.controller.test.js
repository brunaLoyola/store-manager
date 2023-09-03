const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { salesService } = require('../../../src/services');
const { salesData, sale1Data, salesDataService, saleDataService, addSaleResponse, addSale } = require('../mocks/sales.mock');
const { salesController } = require('../../../src/controllers');

const { expect } = chai;
chai.use(sinonChai);

describe('Testa o sales controller:', function () {
  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products', async function () {
    sinon.stub(salesService, 'findAllSales').resolves(salesDataService);
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await salesController.getAllSales({}, res);

    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(salesData);
  });

  it('Deve retornar o resultado esperado ao fazer uma requisição para o endpoint GET /products/:id com um id válido', async function () {
    sinon.stub(salesService, 'findSaleByID').resolves(saleDataService);
    const req = {
      params: { id: 1 },
    };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await salesController.getSaleByID(req, res);

    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(sale1Data);
  });

  it('Deve criar uma nova venda com sucesso ao fazer uma requisição com os dados corretos do pedido', async function () {
    sinon.stub(salesService, 'addSale').resolves(addSaleResponse);
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    const req = { body: [{ productId: 1, quantity: 1 }, { productId: 2, quantity: 5 }] };
    await salesController.createSale(req, res);

    expect(res.status).to.have.been.calledWith(201);
    expect(res.json).to.have.been.calledWith(addSale);
});
});
