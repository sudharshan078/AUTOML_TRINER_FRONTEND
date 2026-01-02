import { Database, Hash, Type } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import type { DatasetInfo } from '@/lib/api';

interface DatasetPreviewProps {
  datasetInfo: DatasetInfo;
}

export function DatasetPreview({ datasetInfo }: DatasetPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5 text-primary" />
          Dataset Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Total Rows</p>
            <p className="text-2xl font-bold">{datasetInfo.rows.toLocaleString()}</p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Total Columns</p>
            <p className="text-2xl font-bold">{datasetInfo.columns}</p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <Hash className="h-4 w-4 text-primary" />
            <h4 className="font-semibold">Numeric Columns ({datasetInfo.numeric_columns.length})</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {datasetInfo.numeric_columns.map((col) => (
              <Badge key={col} variant="secondary">
                {col}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <Type className="h-4 w-4 text-accent" />
            <h4 className="font-semibold">Categorical Columns ({datasetInfo.categorical_columns.length})</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {datasetInfo.categorical_columns.map((col) => (
              <Badge key={col} variant="outline">
                {col}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}