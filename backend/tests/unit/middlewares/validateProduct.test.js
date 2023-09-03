const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { validateProduct } = require('../../../src/middlewares/validateProduct');

const { expect } = chai;
chai.use(sinonChai);

describe('Testa o middleware de validação dos produtos: ', function () {
  it('Deve chamar o próximo middleware se a requisição tiver a chave "name"', async function () {
    const next = sinon.stub().returns();
    const req = {
      body: { name: 'ProductX' },
    };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await validateProduct(req, res, next);
    expect(next).to.have.been.calledWith();
  });

  it('Deve retornar status 400 e uma mensagem se a requisição não tiver a chave "name"', async function () {
    const next = sinon.stub().returns();
    const req = {
      body: {},
    };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await validateProduct(req, res, next);
    expect(res.status).to.have.been.calledWith(400);
    expect(res.json).to.have.been.calledWith({ message: '"name" is required' });
  });

  it('Deve retornar status 422 e uma mensagem se a chave "name" tiver menos de 5 caracteres', async function () {
    const next = sinon.stub().returns();
    const req = {
      body: { name: 'Bola' },
    };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    await validateProduct(req, res, next);
    expect(res.status).to.have.been.calledWith(422);
    expect(res.json).to.have.been.calledWith({ message: '"name" length must be at least 5 characters long' });
  });
});
