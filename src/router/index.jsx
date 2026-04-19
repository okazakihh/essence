import { createBrowserRouter, useRouteError } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import HomePage   from '../pages/HomePage';

function ErrorBoundary() {
  const error = useRouteError();
  return (
    <div style={{ padding: '60px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Algo salió mal</h1>
      <p style={{ color: '#666', marginBottom: '24px' }}>
        {error?.message || 'Ha ocurrido un error inesperado.'}
      </p>
      <a href="/" style={{ color: '#630A47', textDecoration: 'underline' }}>
        Volver al inicio
      </a>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path:         '/',
    element:      <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
    ],
  },
]);

export default router;