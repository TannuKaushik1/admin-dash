import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardOverview from './pages/DashboardOverview';
import UsersList from './pages/UsersList';
import UserDetail from './pages/UserDetail';
import Sessions from './pages/Sessions';
import ResumeJobs from './pages/ResumeJobs';
import ErrorsView from './pages/ErrorsView';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="users" element={<UsersList />} />
        <Route path="users/:id" element={<UserDetail />} />
        <Route path="sessions" element={<Sessions />} />
        <Route path="jobs" element={<ResumeJobs />} />
        <Route path="errors" element={<ErrorsView />} />
      </Route>
    </Routes>
  );
}

export default App;
