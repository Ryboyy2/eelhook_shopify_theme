import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth, useCart } from '../App';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const cartItemCount = cart.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children, className = "" }) => (
    <Link
      to={to}
      className={`hh-link transition-all duration-200 relative ${
        isActive(to) ? 'text-chrome' : 'text-silver hover:text-chrome'
      } ${className}`}
      style={{
        borderBottom: isActive(to) ? '1px solid #E6E6E6' : 'none'
      }}
      onMouseEnter={(e) => {
        if (!isActive(to)) {
          e.target.style.borderBottom = '1px solid rgba(230, 230, 230, 0.5)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive(to)) {
          e.target.style.borderBottom = 'none';
        }
      }}
    >
      {children}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-gunmetal" style={{
      background: 'rgba(0,0,0,0.35)',
      backdropFilter: 'blur(4px)',
      WebkitBackdropFilter: 'blur(4px)'
    }}>
      <div className="hh-container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-gradient display-font">
              HeelHook
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/veterans">Veterans</NavLink>
            <NavLink to="/groups">Groups</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User size={18} className="text-steel" />
                  <span className="text-sm text-steel">
                    {user.first_name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="hh-btn-outline px-3 py-2"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <NavLink to="/login" className="text-sm">
                  Login
                </NavLink>
                <Link to="/register" className="hh-btn px-4 py-2">
                  Sign Up
                </Link>
              </div>
            )}
            
            <Link
              to="/cart"
              className="relative hh-btn-outline p-2 flex items-center"
              data-testid="cart-button"
            >
              <ShoppingCart size={18} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden hh-btn-outline p-2"
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gunmetal pt-4 pb-6">
            <nav className="space-y-4">
              <div className="flex flex-col space-y-3">
                <NavLink to="/products" className="text-lg">
                  Products
                </NavLink>
                <NavLink to="/veterans" className="text-lg">
                  Veterans
                </NavLink>
                <NavLink to="/groups" className="text-lg">
                  Groups
                </NavLink>
                <NavLink to="/about" className="text-lg">
                  About
                </NavLink>
                <NavLink to="/contact" className="text-lg">
                  Contact
                </NavLink>
              </div>
              
              <div className="pt-4 border-t border-gunmetal">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <User size={18} className="text-steel" />
                      <span className="text-steel">{user.first_name}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="hh-btn-outline w-full px-4 py-2"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link to="/login" className="block hh-btn-outline w-full text-center py-2">
                      Login
                    </Link>
                    <Link to="/register" className="block hh-btn w-full text-center py-2">
                      Sign Up
                    </Link>
                  </div>
                )}
                
                <Link
                  to="/cart"
                  className="flex items-center justify-center space-x-2 hh-btn-outline w-full mt-3 py-2"
                >
                  <ShoppingCart size={18} />
                  <span>Cart ({cartItemCount})</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;