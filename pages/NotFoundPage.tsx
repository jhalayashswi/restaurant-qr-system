
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/shared/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-50">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <h2 className="text-2xl font-semibold mt-4 text-textPrimary">Page Not Found</h2>
      <p className="mt-2 text-textSecondary">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link to="/" className="mt-6">
        <Button>Go to Homepage</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
