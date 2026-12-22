import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/Layout';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <section className="section not-found">
      <div className="container">
        <span className="eyebrow">Error 404</span>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or may have been moved.</p>
        <div className="center-actions">
          <Link to="/" className="btn btn-navy">Back to Home</Link>
          <Link to="/products" className="btn btn-outline">View Products</Link>
        </div>
      </div>
    </section>
  );
}
