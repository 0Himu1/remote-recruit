import { lazy, Suspense } from 'react';

import Layout from './components/layout/Layout.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" aria-label="Loading page" />}>
      <Layout>
        <Home />
      </Layout>
    </Suspense>
  );
}
