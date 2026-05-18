/**
 * Navbar Component
 * Responsive navigation bar with route links and auth controls
 * Shows login/logout state and user name
 */
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  /** Handle user logout - clears token and redirects to login */
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="navbar-logo-icon">📊</div>
          <span className="navbar-logo-text">EmpAnalytics AI</span>
        </Link>

        {token && (
          <ul className="navbar-links">
            <li>
              <Link
                to="/"
                className={location.pathname === '/' ? 'active' : ''}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/add"
                className={location.pathname === '/add' ? 'active' : ''}
              >
                Add Employee
              </Link>
            </li>
            <li>
              <Link
                to="/employees"
                className={location.pathname === '/employees' ? 'active' : ''}
              >
                Employees
              </Link>
            </li>
            <li>
              <Link
                to="/ai"
                className={location.pathname === '/ai' ? 'active' : ''}
              >
                AI Insights
              </Link>
            </li>
          </ul>
        )}

        <div className="navbar-auth">
          {token ? (
            <>
              <span className="navbar-user">
                Hello, <span>{userName || 'User'}</span>
              </span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
