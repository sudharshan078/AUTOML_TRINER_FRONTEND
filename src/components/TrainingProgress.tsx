import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import type { JobStatus } from '@/lib/api';

interface TrainingProgressProps {
  status: JobStatus;
}

const statusConfig = {
  uploaded: { label: 'Uploaded', color: 'bg-blue-500' },
  preprocessing: { label: 'Preprocessing', color: 'bg-blue-500' },
  training: { label: 'Training Models', color: 'bg-primary' },
  tuning: { label: 'Hyperparameter Tuning', color: 'bg-accent' },
  final_training: { label: 'Final Training', color: 'bg-primary' },
  saving: { label: 'Saving Model', color: 'bg-green-500' },
  completed: { label: 'Completed', color: 'bg-green-500' },
  failed: { label: 'Failed', color: 'bg-destructive' },
};

export function TrainingProgress({ status }: TrainingProgressProps) {
  const config = statusConfig[status.status];
  const progressPercent = Math.round(status.progress * 100);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Training Progress</CardTitle>
          <Badge
            variant={status.status === 'completed' ? 'default' : status.status === 'failed' ? 'destructive' : 'secondary'}
          >
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {status.status === 'failed' ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {status.message || 'Training failed. Please try again.'}
            </AlertDescription>
          </Alert>
        ) : status.status === 'completed' ? (
          <div className="flex items-center gap-3 rounded-lg bg-green-500/10 p-4">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            <div>
              <p className="font-semibold text-green-700 dark:text-green-400">
                Training Completed Successfully!
              </p>
              <p className="text-sm text-muted-foreground">{status.message}</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <div className="flex-1">
                <p className="font-medium">{status.message}</p>
                <p className="text-sm text-muted-foreground">
                  {progressPercent}% complete
                </p>
              </div>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </>
        )}

        {status.started_at && (
          <div className="text-sm text-muted-foreground">
            Started: {new Date(status.started_at).toLocaleString()}
          </div>
        )}
        {status.completed_at && (
          <div className="text-sm text-muted-foreground">
            Completed: {new Date(status.completed_at).toLocaleString()}
          </div>
        )}
      </CardContent>
    </Card>
  );
}