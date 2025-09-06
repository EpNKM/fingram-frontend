import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { currentUser, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          FinGram
        </Link>
        
        <nav className="flex items-center space-x-4">
          {currentUser ? (
            <>
              <Link to="/dashboard" className="text-gray-700 hover:text-indigo-600">
                Панель управления
              </Link>
              <Link to="/courses" className="text-gray-700 hover:text-indigo-600">
                Курсы
              </Link>
              <Link to="/profile" className="text-gray-700 hover:text-indigo-600">
                Профиль
              </Link>
              <button
                onClick={logout}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-indigo-600">
                Войти
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
