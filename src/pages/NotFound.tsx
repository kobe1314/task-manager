import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <span className="text-6xl">🔍</span>
      <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Page Not Found</h2>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="mt-6">
        <Button>Go to Dashboard</Button>
      </Link>
    </div>
  );
}
