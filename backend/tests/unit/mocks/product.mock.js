const mockProducts = [
    {
      id: 1,
      name: 'Martelo de Thor',
    },
    {
      id: 2,
      name: 'Traje de encolhimento',
    },
    {
      id: 3,
      name: 'Escudo do Capitão América',
    },
  ];
  
  const mockProduct1 = {
    id: 1,
    name: 'Martelo de Thor',
  };
  
  const mockProductsServiceResponse = {
    status: 'SUCCESSFUL',
    data: mockProducts,
  };
  
  const mockProductServiceResponse = {
    status: 'SUCCESSFUL',
    data: mockProduct1,
  };
  
  const notFoundErrorMessage = { message: 'Product not found' };
  
  module.exports = {
    mockProducts,
    mockProduct1,
    notFoundErrorMessage,
    mockProductServiceResponse,
    mockProductsServiceResponse,
  };  