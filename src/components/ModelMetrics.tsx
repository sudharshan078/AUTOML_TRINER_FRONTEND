import { BarChart3, Brain, Clock, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import type { JobStatus } from '@/lib/api';

interface ModelMetricsProps {
  status: JobStatus;
}

export function ModelMetrics({ status }: ModelMetricsProps) {
  if (!status.result) return null;

  const { algorithm, metrics, training_time_sec } = status.result;

  const metricCards = [
    {
      icon: Brain,
      label: 'Best Model',
      value: algorithm,
      color: 'text-primary',
    },
    {
      icon: TrendingUp,
      label: 'Validation RMSE',
      value: metrics.validation_rmse.toFixed(4),
      color: 'text-accent',
    },
    {
      icon: BarChart3,
      label: 'Validation R²',
      value: metrics.valid_r2.toFixed(4),
      color: 'text-green-500',
    },
    {
      icon: Clock,
      label: 'Training Time',
      value: `${training_time_sec.toFixed(1)}s`,
      color: 'text-blue-500',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Model Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {metricCards.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex items-start gap-4 rounded-lg bg-muted p-4"
              >
                <div className={`rounded-lg bg-background p-2 ${metric.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-lg font-bold">{metric.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}