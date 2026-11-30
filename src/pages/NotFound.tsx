import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="mx" style={{ display: 'grid', placeItems: 'center', padding: 24 }}>
    <div style={{ maxWidth: 440 }}>
      <h1 className="mx-h2">This page does not exist.</h1>
      <p className="mx-body">The link may be old, or the address may have a typo.</p>
      <div className="mx-actions">
        <Link to="/" className="mx-btn mx-btn--solid">
          Go to the home page
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
