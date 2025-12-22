import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { FormEvent, useState } from 'react';
import {
  ApiProperty,
  LandlordWithPropertiesResponse,
  fetchPropertiesByLandlordName,
} from './services/api';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/landlord-properties" element={<LandlordPropertiesPage />} />
        </Routes>
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Property Management System</h1>
      <p>Welcome to your Property Management System</p>
      <div style={{ marginTop: '1.5rem' }}>
        <Link to="/landlord-properties" style={{ color: '#2563eb', textDecoration: 'underline' }}>
          View properties by landlord
        </Link>
      </div>
    </div>
  );
}

function LandlordPropertiesPage() {
  const [name, setName] = useState('');
  const [result, setResult] = useState<LandlordWithPropertiesResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setResult(null);

    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a landlord name.');
      return;
    }

    try {
      setLoading(true);
      const data = await fetchPropertiesByLandlordName(trimmed);
      setResult(data);
    } catch (err: any) {
      if (err?.response?.status === 404) {
        setError('Landlord not found.');
      } else {
        console.error(err);
        setError('Failed to load properties. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '720px', margin: '2rem auto', padding: '1.5rem' }}>
      <h1 style={{ marginBottom: '1rem', textAlign: 'center' }}>Find Properties by Landlord</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Landlord name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. John Smith"
            style={{
              display: 'block',
              width: '100%',
              padding: '0.5rem 0.75rem',
              marginTop: '0.25rem',
              borderRadius: '0.375rem',
              border: '1px solid #d1d5db',
            }}
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: '0.75rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: 'none',
            backgroundColor: '#2563eb',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && (
        <div
          style={{
            marginBottom: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: '0.375rem',
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div>
          <h2 style={{ marginBottom: '0.5rem' }}>Landlord</h2>
          <p>
            <strong>{result.landlord.name}</strong>
            {result.landlord.email && <> · {result.landlord.email}</>}
            {result.landlord.phone && <> · {result.landlord.phone}</>}
          </p>

          <h2 style={{ margin: '1.5rem 0 0.5rem' }}>Properties</h2>
          {result.properties.length === 0 ? (
            <p>No properties found for this landlord.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {result.properties.map((property: ApiProperty) => (
                <li
                  key={property.id}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb',
                    marginBottom: '0.75rem',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{property.name || 'Unnamed property'}</div>
                  <div>
                    {property.address_line1}
                    {property.address_line2 && `, ${property.address_line2}`}
                  </div>
                  <div>
                    {property.city}, {property.state} {property.postal_code}, {property.country}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;

