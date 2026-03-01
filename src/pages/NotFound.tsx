import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Home } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <MapPin className="h-24 w-24 text-gray-300" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-red-500">404</span>
            </div>
          </div>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-heading font-semibold mb-4">
          Page Not Found
        </h1>
        
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
        
        <Link to="/dashboard" className="btn btn-primary inline-flex items-center">
          <Home className="h-5 w-5 mr-2" />
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;