import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Children from './pages/Children.jsx';
import ChildDetail from './pages/ChildDetail.jsx';
import ChildForm from './pages/ChildForm.jsx';
import Campaigns from './pages/Campaigns.jsx';
import Vaccines from './pages/Vaccines.jsx';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/children" element={<Children />} />
          <Route path="/children/new" element={<ChildForm />} />
          <Route path="/children/:id" element={<ChildDetail />} />
          <Route path="/children/:id/edit" element={<ChildForm />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/vaccines" element={<Vaccines />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
