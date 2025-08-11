import AgentApi from './api';

export interface FileUploadData {
  [key: string]: File | null;
}

export const getStudentDocuments = async () => {
  const response = await AgentApi.get('/student-documents/');
  return response;
};

export const uploadFiles = async (
  files: FileUploadData,
  filesId: number | string | null = null,
  endpoint: string = '/student-documents/'
) => {
  // Create FormData object
  const formData = new FormData();

  // Add the files_id to form data if provided
  if (filesId) {
    formData.append('id', filesId.toString());
  }

  // Add files to form data - check if they are File objects
  Object.entries(files).forEach(([key, file]) => {
    if (file && file instanceof File) {
      formData.append(key, file);
    }
  });

  let response;
  if (filesId && filesId !== null) {
    response = await AgentApi.patchFormData(`${endpoint}${filesId}/`, formData);
  } else {
    response = await AgentApi.postFormData(endpoint, formData);
  }

  return response;
};

// Specific file upload functions for different steps
export const uploadEducationFiles = async (
  files: {
    educationDocs?: File | null;
    languageTestResult?: File | null;
  },
  filesId: number | string | null = null
) => {
  return uploadFiles(files, filesId, '/student-documents/');
};

export const uploadPassportFiles = async (
  files: {
    passport_image?: File | null;
  },
  filesId: number | string | null = null
) => {
  return uploadFiles(files, filesId, '/student-documents/');
};

export const uploadFinancerFiles = async (
  files: {
    photo?: File | null;
  },
  filesId: number | string | null = null
) => {
  return uploadFiles(files, filesId, '/student-documents/');
};

export const uploadFinancialInfoFiles = async (
  files: {
    bank_statement?: File | null;
    income_certificate?: File | null;
  },
  filesId: number | string | null = null
) => {
  return uploadFiles(files, filesId, '/student-documents/');
};

export const uploadForeignUniversityFiles = async (
  files: {
    acceptance_letter?: File | null;
    offer_letter?: File | null;
  },
  filesId: number | string | null = null
) => {
  return uploadFiles(files, filesId, '/student-documents/');
};
