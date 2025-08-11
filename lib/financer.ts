import AgentApi from './api';

export const getFinancerInfo = async () => {
  const response = await AgentApi.get('/financer-info/');
  return response;
};

export const postOrPatchFinancerInfo = async (
  data: any,
  id: number | string | null = null
) => {
  let response;
  if (id && id !== null) {
    response = await AgentApi.patch(`/financer-info/${id}/`, data);
  } else {
    response = await AgentApi.post('/financer-info/', data);
  }
  return response;
};

export const postOrPatchFinancerFiles = async (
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
  if (data.photo && data.photo instanceof File) {
    formData.append('photo', data.photo);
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
