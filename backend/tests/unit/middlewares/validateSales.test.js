const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { validateProductIDs, validateProductQuantities } = require('../../../src/middlewares/validateSale');

const { expect } = chai;
chai.use(sinonChai);

describe('Testa o middleware de validação de vendas:', function () {
  it('Deve passar na validação de IDs de produtos', async function () {
    const req = { body: [{ productId: 1, quantity: 1 }, { productId: 2, quantity: 5 }] };
    const res = { status: sinon.stub(), json: sinon.stub() };
    const next = sinon.stub();

    await validateProductIDs(req, res, next);

    expect(next).to.have.been.calledWith();
  });

  it('Deve falhar na validação de IDs de produtos ausentes', async function () {
    const req = { body: [{ quantity: 1 }, { productId: 2, quantity: 5 }] };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    const next = sinon.stub();

    await validateProductIDs(req, res, next);

    expect(res.status).to.have.been.calledWith(400);
    expect(res.json).to.have.been.calledWith({ message: '"productId" is required' });
  });

  it('Deve passar na validação de quantidades de produtos', async function () {
    const req = { body: [{ productId: 1, quantity: 1 }, { productId: 2, quantity: 5 }] };
    const res = { status: sinon.stub(), json: sinon.stub() };
    const next = sinon.stub();

    await validateProductQuantities(req, res, next);

    expect(next).to.have.been.calledWith();
  });

  it('Deve falhar na validação de quantidades de produtos inválidas', async function () {
    const req = { body: [{ productId: 1 }, { productId: 2, quantity: 0 }] };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    const next = sinon.stub();

    await validateProductQuantities(req, res, next);

    expect(res.status).to.have.been.calledWith(400);
    expect(res.json).to.have.been.calledWith({ message: '"quantity" is required' });
    });
});
