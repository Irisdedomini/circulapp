// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';  // 👈 Importa el provider
import Dashboard from './pages/Dashboard';
import PublishItem from './pages/PublishItem';
import SearchItems from './pages/SearchItems';
import Educational from './pages/Educational';
import ValidateMaterial from './pages/ValidateMaterial';
import Profile from './pages/Profile';
import ItemDetail from './pages/ItemDetail';
import AgendaRecoleccion from './pages/AgendaRecoleccion';
import ArchivoHistorico from './pages/ArchivoHistorico';
import RateUserModal from './components/RateUserModal';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/publish" element={<PublishItem />} />
                    <Route path="/search" element={<SearchItems />} />
                    <Route path="/educational" element={<Educational />} />
                    <Route path="/validate" element={<ValidateMaterial />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/items/:id" element={<ItemDetail />} />
                    <Route path="/agenda" element={<AgendaRecoleccion />} />
                    <Route path="/historial" element={<ArchivoHistorico />} />
                    <Route path="/rate" element={<RateUserModal />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
