import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface DatasetInfo {
  rows: number;
  columns: number;
  column_names: string[];
  numeric_columns: string[];
  categorical_columns: string[];
}

export interface UploadResponse {
  dataset_id: string;
  message: string;
  dataset_info: DatasetInfo;
}

export interface TrainingConfig {
  target_column: string;
  test_size: number;
  n_trials: number;
}

export interface TrainingStartResponse {
  job_id: string;
  dataset_id: string;
  status: string;
  message: string;
}

export interface JobStatus {
  job_id: string;
  status: 'uploaded' | 'preprocessing' | 'training' | 'tuning' | 'final_training' | 'saving' | 'completed' | 'failed';
  progress: number;
  message: string;
  started_at?: string;
  completed_at?: string;
  result?: {
    algorithm: string;
    metrics: {
      validation_rmse: number;
      train_r2: number;
      valid_r2: number;
    };
    training_time_sec: number;
  };
  error?: string;
}

// API Functions
export const uploadDataset = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post<UploadResponse>('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  return response.data;
};

export const startTraining = async (
  datasetId: string,
  config: TrainingConfig
): Promise<TrainingStartResponse> => {
  const response = await api.post<TrainingStartResponse>(
    `/train/${datasetId}`,
    config
  );
  
  return response.data;
};

export const getJobStatus = async (jobId: string): Promise<JobStatus> => {
  const response = await api.get<JobStatus>(`/status/${jobId}`);
  return response.data;
};

export const downloadModel = (jobId: string): string => {
  return `${API_BASE_URL}/download/model/${jobId}`;
};

export const downloadReport = (jobId: string): string => {
  return `${API_BASE_URL}/download/report/${jobId}`;
};