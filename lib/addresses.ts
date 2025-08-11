import AgentApi from './api';

export const postOrPatchAddressInfo = async (
  data: any,
  id: number | string | null = null
) => {
  let response;
  data.address_type = addressType.shipping;
  if (id && id !== null) {
    response = await AgentApi.patch(`/user-address/${id}/`, data);
  } else {
    response = await AgentApi.post('/user-address/', data);
  }
  return response;
};

export const getAddressInfo = async () => {
  const response = await AgentApi.get('/user-address/');
  const shippingAddress =
    response?.data?.results?.find(
      (item: any) => item.address_type === addressType.shipping
    ) || null;

  console.log('shippingAddress', shippingAddress);
  return shippingAddress;
};
export const addressType = {
  legal: 'LEGAL',
  shipping: 'SHIPPING',
  cardShipping: 'CARD_SHIPPING',
  billing: 'BILLING',
  productShipping: 'PRODUCT_SHIPPING',
};
