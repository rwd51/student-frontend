import AgentApi from './api';

export const getForeignUniversityInfo = async () => {
  const response = await AgentApi.get('/foreign-universities/');
  return response;
};

export const postOrPatchForeignUniversityInfo = async (
  data: any,
  id: number | string | null = null
) => {
  let response;
  if (id && id !== null) {
    response = await AgentApi.patch(`/foreign-universities/${id}/`, data);
  } else {
    response = await AgentApi.post('/foreign-universities/', data);
  }
  return response;
};

export const postOrPatchForeignUniversityFiles = async (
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
  if (data.admission_letter && data.admission_letter instanceof File) {
    formData.append('admission_letter', data.admission_letter);
  }

  if (data.invoice && data.invoice instanceof File) {
    formData.append('invoice', data.invoice);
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