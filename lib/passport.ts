import AgentApi from './api';

export const getPassportInfo = async () => {
  const response = await AgentApi.get('/student-first-step/');
  return response;
};

export const postOrPatchPassportInfo = async (
  data: any,
  id: number | string | null = null
) => {
  let response;
  if (id && id !== null) {
    response = await AgentApi.patch(`/student-first-step/${id}/`, data);
  } else {
    response = await AgentApi.post('/student-first-step/', data);
  }
  return response;
};

export const postOrPatchPassportFiles = async (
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
  if (data.passport_image && data.passport_image instanceof File) {
    formData.append('passport_image', data.passport_image);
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
