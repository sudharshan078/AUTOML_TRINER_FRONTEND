import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { FileUpload } from '@/components/FileUpload';
import { DatasetPreview } from '@/components/DatasetPreview';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { uploadDataset } from '@/lib/api';
import { useStore } from '@/lib/store';
import type { DatasetInfo } from '@/lib/api';

export function Upload() {
  const navigate = useNavigate();
  const { setDatasetId, setDatasetInfo } = useStore();
  const [uploadedDataset, setUploadedDataset] = useState<{
    id: string;
    info: DatasetInfo;
  } | null>(null);

  const uploadMutation = useMutation({
    mutationFn: uploadDataset,
    onSuccess: (data) => {
      setUploadedDataset({
        id: data.dataset_id,
        info: data.dataset_info,
      });
      setDatasetId(data.dataset_id);
      setDatasetInfo(data.dataset_info);
    },
  });

  const handleFileSelect = (file: File) => {
    setUploadedDataset(null);
    uploadMutation.mutate(file);
  };

  const handleContinue = () => {
    if (uploadedDataset) {
      navigate(`/train/${uploadedDataset.id}`);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Upload Dataset</h1>
        <p className="text-muted-foreground">
          Upload your CSV file to start the automated machine learning process
        </p>
      </div>

      <div className="space-y-6">
        <FileUpload
          onFileSelect={handleFileSelect}
          isUploading={uploadMutation.isPending}
        />

        {uploadMutation.isError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {uploadMutation.error instanceof Error
                ? uploadMutation.error.message
                : 'Failed to upload dataset. Please try again.'}
            </AlertDescription>
          </Alert>
        )}

        {uploadedDataset && (
          <>
            <DatasetPreview datasetInfo={uploadedDataset.info} />
            
            <div className="flex justify-end">
              <Button size="lg" onClick={handleContinue}>
                Continue to Training
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}