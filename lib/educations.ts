import AgentApi from './api';

export const getEducationInfo = async () => {
  const response = await AgentApi.get('/educations/');
  return response;
};

export const postOrPatchEducationInfo = async (
  data: any,
  id: number | string | null = null
) => {
  let response;
  if (id && id !== null) {
    response = await AgentApi.patch(`/educations/${id}/`, data);
  } else {
    response = await AgentApi.post('/educations/', data);
  }
  return response;
};

export const postOrPatchEducationFiles = async (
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
  if (
    data.educational_certificate &&
    data.educational_certificate instanceof File
  ) {
    formData.append('educational_certificate', data.educational_certificate);
  }

  if (
    data.educational_transcript &&
    data.educational_transcript instanceof File
  ) {
    formData.append('educational_transcript', data.educational_transcript);
  }

  if (data.language_test_result && data.language_test_result instanceof File) {
    formData.append('language_test_result', data.language_test_result);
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
