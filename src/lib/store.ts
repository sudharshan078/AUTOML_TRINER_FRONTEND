import { create } from 'zustand';
import type { DatasetInfo } from './api';

interface AppState {
  datasetId: string | null;
  datasetInfo: DatasetInfo | null;
  jobId: string | null;
  setDatasetId: (id: string) => void;
  setDatasetInfo: (info: DatasetInfo) => void;
  setJobId: (id: string) => void;
  reset: () => void;
}

export const useStore = create<AppState>((set) => ({
  datasetId: null,
  datasetInfo: null,
  jobId: null,
  setDatasetId: (id) => set({ datasetId: id }),
  setDatasetInfo: (info) => set({ datasetInfo: info }),
  setJobId: (id) => set({ jobId: id }),
  reset: () => set({ datasetId: null, datasetInfo: null, jobId: null }),
}));