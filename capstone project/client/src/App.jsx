
import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  Navigate,
  useLocation,
  useNavigate
} from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import RegisterComponent from './components/registerComponent';
import LoginComponent from './components/loginComponent';
import DashboardComponent from './components/dashboardComponent';
import AddMedicine from './components/addMedicine';
import MedicineComponent from './components/MedicineComponent';
import EditMedicine from './components/editMedicine';

// Protect pages that require login
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  return token ? children : <Navigate to="/login" replace />;
}

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage =
    location.pathname === '/' ||
    location.pathname === '/login' ||
    location.pathname === '/register';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    user = {};
  }

  return (
    <div className={isAuthPage ? 'auth-layout' : 'app-layout'}>

      {!isAuthPage && (
        <aside className="sidebar">

          <Link to="/dashboard" className="brand">
            <div className="brand-icon">M</div>
            <div>
              <h4>MediCare</h4>
              <span>MEDICINE REMINDER</span>
            </div>
          </Link>

          <div className="sidebar-section">
            <p className="sidebar-heading">MAIN MENU</p>

            <NavLink to="/dashboard" className="sidebar-link">
              <span className="nav-icon">▦</span>
              Dashboard
            </NavLink>

            <NavLink to="/add-medicine" className="sidebar-link">
              <span className="nav-icon">＋</span>
              Add Medicine
            </NavLink>

            <NavLink to="/medicines" className="sidebar-link">
              <span className="nav-icon">▤</span>
              My Medicines
            </NavLink>
          </div>

          <div className="sidebar-bottom">
            <div className="sidebar-note">
              <div className="note-icon">+</div>
              <h6>Stay on Schedule</h6>
              <p>Keep track of your medicines and daily reminders.</p>
            </div>
          </div>

        </aside>
      )}

      <div className={isAuthPage ? 'auth-content' : 'main-area'}>

        {!isAuthPage && (
          <header className="topbar">

            <div>
              <h5>Medicine Management</h5>
              <p>Manage your daily medicine schedule</p>
            </div>

            <div className="topbar-profile">

              <div className="profile-avatar">
                {(user.name || 'U').charAt(0).toUpperCase()}
              </div>

              <div className="profile-details">
                <strong>{user.name || 'My Account'}</strong>
                <span>Personal Workspace</span>
              </div>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                <span className="nav-icon">↪</span>
                Logout
              </button>

            </div>

          </header>
        )}

        <main className={isAuthPage ? 'auth-main' : 'page-content'}>
          <Routes>
            <Route path="/" element={<LoginComponent />} />
            <Route path="/register" element={<RegisterComponent />} />
            <Route path="/login" element={<LoginComponent />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardComponent />
                </ProtectedRoute>
              }
            />

            <Route
              path="/add-medicine"
              element={
                <ProtectedRoute>
                  <AddMedicine />
                </ProtectedRoute>
              }
            />

            <Route
              path="/medicines"
              element={
                <ProtectedRoute>
                  <MedicineComponent />
                </ProtectedRoute>
              }
            />

            <Route
              path="/edit-medicine/:id"
              element={
                <ProtectedRoute>
                  <EditMedicine />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
