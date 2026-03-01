import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Search, Home, Settings, LogOut, Menu, X, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Layout: React.FC = () => {
  const { user, signOut, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-gradient-start via-primary-gradient-middle to-primary-gradient-end shadow-lg z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <MapPin className="h-8 w-8 text-white" />
              <h1 className="ml-2 text-xl font-heading font-semibold text-white">Bolonsori Cemetery</h1>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="p-2 rounded-md text-white hover:text-gray-200 focus:outline-none"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
            
            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/dashboard" className={`text-white hover:text-gray-200 ${isActive('/dashboard')}`}>
                <div className="flex items-center">
                  <Home className="h-5 w-5 mr-1" />
                  <span>Dashboard</span>
                </div>
              </Link>
              <Link to="/map" className={`text-white hover:text-gray-200 ${isActive('/map')}`}>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-1" />
                  <span>Map</span>
                </div>
              </Link>
              <Link to="/search" className={`text-white hover:text-gray-200 ${isActive('/search')}`}>
                <div className="flex items-center">
                  <Search className="h-5 w-5 mr-1" />
                  <span>Search</span>
                </div>
              </Link>
              {isAdmin && (
                <Link to="/admin" className={`text-white hover:text-gray-200 ${isActive('/admin')}`}>
                  <div className="flex items-center">
                    <Settings className="h-5 w-5 mr-1" />
                    <span>Admin</span>
                  </div>
                </Link>
              )}
              
              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 text-white hover:text-gray-200 focus:outline-none"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center">
                    <User className="h-5 w-5" />
                  </div>
                  <span className="max-w-[150px] truncate">{user?.email}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                    <div className="py-1">
                      <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                        <div className="font-medium truncate">{user?.email}</div>
                        {isAdmin && (
                          <div className="text-primary text-xs mt-1">Administrator</div>
                        )}
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Mobile navigation menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-effect border-b border-white border-opacity-20 animated-fade">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/dashboard"
              className={`block px-3 py-2 rounded-md ${
                isActive('/dashboard') ? 'bg-primary-light text-white' : 'text-gray-700 hover:bg-primary hover:text-white'
              }`}
              onClick={toggleMenu}
            >
              <div className="flex items-center">
                <Home className="h-5 w-5 mr-2" />
                <span>Dashboard</span>
              </div>
            </Link>
            <Link
              to="/map"
              className={`block px-3 py-2 rounded-md ${
                isActive('/map') ? 'bg-primary-light text-white' : 'text-gray-700 hover:bg-primary hover:text-white'
              }`}
              onClick={toggleMenu}
            >
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                <span>Map</span>
              </div>
            </Link>
            <Link
              to="/search"
              className={`block px-3 py-2 rounded-md ${
                isActive('/search') ? 'bg-primary-light text-white' : 'text-gray-700 hover:bg-primary hover:text-white'
              }`}
              onClick={toggleMenu}
            >
              <div className="flex items-center">
                <Search className="h-5 w-5 mr-2" />
                <span>Search</span>
              </div>
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className={`block px-3 py-2 rounded-md ${
                  isActive('/admin') ? 'bg-primary-light text-white' : 'text-gray-700 hover:bg-primary hover:text-white'
                }`}
                onClick={toggleMenu}
              >
                <div className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  <span>Admin</span>
                </div>
              </Link>
            )}
            
            {/* Mobile user info */}
            <div className="px-3 py-2 border-t border-gray-200 mt-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-700 truncate">
                    {user?.email}
                  </div>
                  {isAdmin && (
                    <div className="text-xs text-primary">Administrator</div>
                  )}
                </div>
              </div>
              <button
                onClick={() => {
                  handleSignOut();
                  toggleMenu();
                }}
                className="mt-2 w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white rounded-md"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Main content */}
      <main className="flex-grow">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary-gradient-start via-primary-gradient-middle to-primary-gradient-end text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-heading">Bolonsori Cemetery Mapping System</h3>
              <p className="text-gray-200 text-sm mt-1">AI-Powered Cemetery Management</p>
            </div>
            <div className="text-sm text-gray-200">
              <p>© {new Date().getFullYear()} Capstone Project</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;