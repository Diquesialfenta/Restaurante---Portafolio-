import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import { Button } from './ui/button';

interface PlaceholderPageProps {
  title: string;
  description: string;
  suggestion?: string;
}

export function PlaceholderPage({ title, description, suggestion }: PlaceholderPageProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-restaurant-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Construction className="text-restaurant-600" size={32} />
        </div>
        <h1 className="text-2xl font-bold text-restaurant-900 mb-4">{title}</h1>
        <p className="text-gray-600 mb-6">{description}</p>
        {suggestion && (
          <p className="text-sm text-gray-500 mb-6">{suggestion}</p>
        )}
        <Button asChild variant="outline" className="border-restaurant-600 text-restaurant-600 hover:bg-restaurant-600 hover:text-white">
          <Link to="/">
            <ArrowLeft className="mr-2" size={16} />
            Volver al Inicio
          </Link>
        </Button>
      </div>
    </div>
  );
}
