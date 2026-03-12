import { CheckCircle2, Users, Wrench, Zap, Settings, Shield } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return <RouterProvider router={router} />;
}