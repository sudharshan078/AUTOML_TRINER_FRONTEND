import { Link } from 'react-router';
import { Upload, Brain, Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function Home() {
  const features = [
    {
      icon: Upload,
      title: 'Upload Dataset',
      description: 'Simply upload your CSV file and let AutoML analyze your data',
    },
    {
      icon: Brain,
      title: 'Automatic Training',
      description: 'Advanced ML models train automatically with hyperparameter optimization',
    },
    {
      icon: Sparkles,
      title: 'Best Model Selection',
      description: 'System selects the best performing model for your specific dataset',
    },
    {
      icon: Download,
      title: 'Download & Deploy',
      description: 'Get your trained model and detailed explanation report instantly',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-5xl font-bold gradient-text md:text-6xl">
            Transparent AutoML for Regression
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Upload your dataset, train multiple models automatically, and download the best model
            with comprehensive explanations. No black boxes, full transparency.
          </p>
          <Link to="/upload">
            <Button size="lg" className="h-12 px-8 text-lg">
              Start Training
              <Upload className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">How It Works</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">Why Choose Our AutoML?</h2>
            <div className="space-y-4 text-left">
              <div className="rounded-lg bg-background p-6">
                <h3 className="mb-2 font-semibold">🎯 Automatic Preprocessing</h3>
                <p className="text-muted-foreground">
                  Intelligent data analysis and preprocessing strategy powered by AI
                </p>
              </div>
              <div className="rounded-lg bg-background p-6">
                <h3 className="mb-2 font-semibold">🚀 Multiple Algorithms</h3>
                <p className="text-muted-foreground">
                  Tests RandomForest, XGBoost, LightGBM, and CatBoost models
                </p>
              </div>
              <div className="rounded-lg bg-background p-6">
                <h3 className="mb-2 font-semibold">⚡ Hyperparameter Optimization</h3>
                <p className="text-muted-foreground">
                  Advanced Optuna-based optimization for best model performance
                </p>
              </div>
              <div className="rounded-lg bg-background p-6">
                <h3 className="mb-2 font-semibold">📊 Full Transparency</h3>
                <p className="text-muted-foreground">
                  Detailed AI-generated reports explaining model selection and performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}