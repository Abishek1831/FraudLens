import React, {lazy,Suspense} from 'react';
import { BrowserRouter, HashRouter, Routes, Route, Navigate } from 'react-router-dom';
const Activity = lazy(() => import('./pages/Activity').then(m=>({default:m.Activity})));
import { Layout } from './components/navigation/Layout';
const Dashboard = lazy(() => import('./pages/Dashboard').then(m=>({default:m.Dashboard})));
const ReviewQueue = lazy(() => import('./pages/ReviewQueue').then(m=>({default:m.ReviewQueue})));
const Investigation = lazy(() => import('./pages/Investigation').then(m=>({default:m.Investigation})));
const RuleStudio = lazy(() => import('./pages/RuleStudio').then(m=>({default:m.RuleStudio})));
const Simulator = lazy(() => import('./pages/Simulator').then(m=>({default:m.Simulator})));
const CreateTransaction = lazy(() => import('./pages/CreateTransaction').then(m=>({default:m.CreateTransaction})));

const Router = import.meta.env.VITE_PAGES_DEMO === 'true' ? HashRouter : BrowserRouter;

export const App: React.FC = () => {
  return (
    <Router>
      <Suspense fallback={<div className="p-6 text-slate-400">Loading…</div>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="transactions/new" element={<CreateTransaction />} />
          <Route path="reviews" element={<ReviewQueue />} />
          <Route path="investigation/:transactionId" element={<Investigation />} />
          <Route path="activity" element={<Activity />} />
          <Route path="rules" element={<RuleStudio />} />
          <Route path="simulator" element={<Simulator />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
