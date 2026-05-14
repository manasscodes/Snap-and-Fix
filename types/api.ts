import { DiagnosisResult } from './repair';

export interface DiagnoseRequest {
  image: string; // base64 encoded image
  prompt?: string;
}

export interface DiagnoseResponse {
  success: boolean;
  data?: DiagnosisResult;
  error?: {
    code: string;
    message: string;
  };
}

export interface ApiError {
  message: string;
  status?: number;
}
