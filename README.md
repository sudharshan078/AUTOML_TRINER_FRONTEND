# AutoML Frontend

A professional frontend application for the AutoML regression system built with React, Vite, TypeScript, Tailwind CSS v4, and shadcn/ui.

## Features

- 🎨 **Modern UI**: Clean, professional design with gradient accents
- 📊 **Real-time Progress**: Live training progress tracking with status updates
- 🚀 **Fast Performance**: Built with Vite for optimal development and production builds
- 📱 **Responsive**: Works seamlessly on all device sizes
- 🎯 **Type-Safe**: Full TypeScript support for better developer experience

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Routing**: React Router v7
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- Running AutoML backend on `http://localhost:8000`

### Installation

```bash
cd frontend
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── DatasetPreview.tsx
│   │   ├── FileUpload.tsx
│   │   ├── Header.tsx
│   │   ├── ModelMetrics.tsx
│   │   └── TrainingProgress.tsx
│   ├── pages/             # Page components
│   │   ├── Home.tsx       # Landing page
│   │   ├── Upload.tsx     # Dataset upload
│   │   ├── Train.tsx      # Training configuration
│   │   └── Results.tsx    # Results & downloads
│   ├── lib/               # Utilities and configurations
│   │   ├── api.ts         # API client and types
│   │   ├── store.ts       # Zustand store
│   │   └── utils.ts       # Helper functions
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
└── package.json
```

## Usage Flow

1. **Home Page**: Introduction to AutoML system
2. **Upload Dataset**: Drag & drop or browse CSV files
3. **Configure Training**: Select target column and training parameters
4. **Training Progress**: Real-time progress tracking with status updates
5. **Results**: View metrics and download model + report

## Environment Variables

Create a `.env` file in the frontend directory:

```
VITE_API_URL=http://localhost:8000
```

## API Integration

The frontend connects to the FastAPI backend running at `http://localhost:8000` and uses the following endpoints:

- `POST /upload` - Upload CSV dataset
- `POST /train/{dataset_id}` - Start training
- `GET /status/{job_id}` - Get training status
- `GET /download/model/{job_id}` - Download trained model
- `GET /download/report/{job_id}` - Download explanation report

## Features

### File Upload
- Drag & drop interface
- CSV file validation
- File size display
- Upload progress indication

### Dataset Preview
- Row and column counts
- Numeric vs categorical column breakdown
- Column name badges

### Training Configuration
- Target column selection (from numeric columns only)
- Test size slider (10% - 40%)
- Hyperparameter trials slider (5 - 50)

### Progress Tracking
- Real-time status updates every 2 seconds
- Progress bar with percentage
- Status badges for different training phases
- Error handling with detailed messages

### Results Display
- Model performance metrics (RMSE, R², Training Time)
- Algorithm name display
- Download buttons for model and report
- Automatic redirect to results when training completes

## Customization

### Colors
Edit `frontend/src/index.css` to change the color scheme:

```css
:root {
  --primary: #3b82f6;  /* Blue */
  --accent: #8b5cf6;   /* Purple */
  /* ... more colors ... */
}
```

### Components
All shadcn/ui components are located in `src/components/ui/` and can be customized as needed.

## License

This project is part of the AutoML system.