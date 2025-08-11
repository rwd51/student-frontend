import AgentApi from './api';

export const getFinancialInfo = async () => {
  const response = await AgentApi.get('/financial-info/');
  return response;
};

export const postOrPatchFinancialInfo = async (
  data: any,
  id: number | string | null = null
) => {
  let response;
  if (id && id !== null) {
    response = await AgentApi.patch(`/financial-info/${id}/`, data);
  } else {
    response = await AgentApi.post('/financial-info/', data);
  }
  return response;
};

export const postOrPatchFinancialInfoFiles = async (
  data: any,
  id: number | string | null = null
) => {
  // Create FormData object
  const formData = new FormData();

  // Add the ID to form data if provided
  if (id) {
    formData.append('id', id.toString());
  }

  // Add files to form data - check if they are File objects
  if (data.financial_estimate && data.financial_estimate instanceof File) {
    formData.append('financial_estimate', data.financial_estimate);
  }

  let response;
  if (id && id !== null) {
    response = await AgentApi.patchFormData(
      `/student-documents/${id}/`,
      formData
    );
  } else {
    response = await AgentApi.postFormData(`/student-documents/`, formData);
  }

  return response;
};
