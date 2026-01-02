import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { Download, FileText, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { TrainingProgress } from '@/components/TrainingProgress';
import { ModelMetrics } from '@/components/ModelMetrics';
import { Spinner } from '@/components/ui/spinner';
import { getJobStatus, downloadModel, downloadReport } from '@/lib/api';

export function Results() {
  const { jobId } = useParams<{ jobId: string }>();

  const { data: status, isLoading } = useQuery({
    queryKey: ['jobStatus', jobId],
    queryFn: () => {
      if (!jobId) throw new Error('Job ID is required');
      return getJobStatus(jobId);
    },
    enabled: !!jobId,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status && !['completed', 'failed'].includes(status) ? 2000 : false;
    },
  });

  const handleDownload = (type: 'model' | 'report') => {
    if (!jobId) return;
    const url = type === 'model' ? downloadModel(jobId) : downloadReport(jobId);
    window.open(url, '_blank');
  };

  if (isLoading) {
    return (
      <div className="container mx-auto flex min-h-[50vh] max-w-4xl items-center justify-center px-4 py-8">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (!status) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>Job not found. Please check the job ID.</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Training Results</h1>
        <p className="text-muted-foreground">
          View your model's performance and download artifacts
        </p>
      </div>

      <div className="space-y-6">
        <TrainingProgress status={status} />

        {status.status === 'completed' && status.result && (
          <>
            <ModelMetrics status={status} />

            <Card>
              <CardHeader>
                <CardTitle>Download Artifacts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-auto flex-col gap-2 py-6"
                    onClick={() => handleDownload('model')}
                  >
                    <Package className="h-8 w-8" />
                    <div>
                      <p className="font-semibold">Download Model</p>
                      <p className="text-xs text-muted-foreground">
                        Trained model (.pkl)
                      </p>
                    </div>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-auto flex-col gap-2 py-6"
                    onClick={() => handleDownload('report')}
                  >
                    <FileText className="h-8 w-8" />
                    <div>
                      <p className="font-semibold">Download Report</p>
                      <p className="text-xs text-muted-foreground">
                        Explanation report (.txt)
                      </p>
                    </div>
                  </Button>
                </div>

                <Alert>
                  <Download className="h-4 w-4" />
                  <AlertDescription>
                    Download both files to your laptop to use the trained model in your
                    applications. The report contains detailed explanations about model
                    selection and usage.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}