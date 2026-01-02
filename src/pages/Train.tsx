import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { TrainingProgress } from '@/components/TrainingProgress';
import { Play, AlertCircle, ArrowRight } from 'lucide-react';
import { startTraining, getJobStatus } from '@/lib/api';
import { useStore } from '@/lib/store';
import type { TrainingConfig } from '@/lib/api';

export function Train() {
  const { datasetId } = useParams<{ datasetId: string }>();
  const navigate = useNavigate();
  const { datasetInfo, jobId, setJobId } = useStore();
  
  const [config, setConfig] = useState<TrainingConfig>({
    target_column: '',
    test_size: 0.2,
    n_trials: 10,
  });

  const trainingMutation = useMutation({
    mutationFn: (config: TrainingConfig) => {
      if (!datasetId) throw new Error('Dataset ID is required');
      return startTraining(datasetId, config);
    },
    onSuccess: (data) => {
      setJobId(data.job_id);
    },
  });

  const { data: status } = useQuery({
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

  useEffect(() => {
    if (status?.status === 'completed' && jobId) {
      setTimeout(() => {
        navigate(`/results/${jobId}`);
      }, 2000);
    }
  }, [status, jobId, navigate]);

  const handleStartTraining = () => {
    if (!config.target_column) return;
    trainingMutation.mutate(config);
  };

  if (!datasetInfo) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Dataset not found. Please upload a dataset first.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Configure Training</h1>
        <p className="text-muted-foreground">
          Set your target column and training parameters
        </p>
      </div>

      <div className="space-y-6">
        {!jobId ? (
          <Card>
            <CardHeader>
              <CardTitle>Training Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="target">Target Column *</Label>
                <Select
                  value={config.target_column}
                  onValueChange={(value) =>
                    setConfig({ ...config, target_column: value })
                  }
                >
                  <SelectTrigger id="target">
                    <SelectValue placeholder="Select target column" />
                  </SelectTrigger>
                  <SelectContent>
                    {datasetInfo.numeric_columns.map((col) => (
                      <SelectItem key={col} value={col}>
                        {col}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  The column you want to predict
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="testSize">
                  Test Size: {(config.test_size * 100).toFixed(0)}%
                </Label>
                <Input
                  id="testSize"
                  type="range"
                  min="0.1"
                  max="0.4"
                  step="0.05"
                  value={config.test_size}
                  onChange={(e) =>
                    setConfig({ ...config, test_size: parseFloat(e.target.value) })
                  }
                />
                <p className="text-sm text-muted-foreground">
                  Percentage of data to use for validation
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="trials">Hyperparameter Trials: {config.n_trials}</Label>
                <Input
                  id="trials"
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={config.n_trials}
                  onChange={(e) =>
                    setConfig({ ...config, n_trials: parseInt(e.target.value) })
                  }
                />
                <p className="text-sm text-muted-foreground">
                  More trials = better optimization (but slower)
                </p>
              </div>

              {trainingMutation.isError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {trainingMutation.error instanceof Error
                      ? trainingMutation.error.message
                      : 'Failed to start training. Please try again.'}
                  </AlertDescription>
                </Alert>
              )}

              <Button
                size="lg"
                className="w-full"
                onClick={handleStartTraining}
                disabled={!config.target_column || trainingMutation.isPending}
              >
                {trainingMutation.isPending ? (
                  'Starting Training...'
                ) : (
                  <>
                    Start Training
                    <Play className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : status ? (
          <>
            <TrainingProgress status={status} />
            {status.status === 'completed' && (
              <div className="flex justify-end">
                <Button size="lg" onClick={() => navigate(`/results/${jobId}`)}>
                  View Results
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
}