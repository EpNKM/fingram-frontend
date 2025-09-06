import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-indigo-600 mb-6">
        Добро пожаловать в FinGram
      </h1>
      
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Платформа для обучения финансовой грамотности. Изучайте курсы, 
        проходите тесты и улучшайте свои знания в области финансов.
      </p>
      
      {currentUser ? (
        <div className="space-x-4">
          <Link
            to="/dashboard"
            className="bg-indigo-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-indigo-700"
          >
            Перейти в панель управления
          </Link>
          <Link
            to="/courses"
            className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-md text-lg font-medium hover:bg-indigo-50"
          >
            Посмотреть курсы
          </Link>
        </div>
      ) : (
        <div className="space-x-4">
          <Link
            to="/register"
            className="bg-indigo-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-indigo-700"
          >
            Начать обучение
          </Link>
          <Link
            to="/login"
            className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-md text-lg font-medium hover:bg-indigo-50"
          >
            Войти в систему
          </Link>
        </div>
      )}
      
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-indigo-500 text-4xl mb-4">📚</div>
          <h3 className="text-xl font-semibold mb-2">Разнообразные курсы</h3>
          <p className="text-gray-600">
            Изучайте финансы через структурированные курсы, разработанные экспертами
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-indigo-500 text-4xl mb-4">🧪</div>
          <h3 className="text-xl font-semibold mb-2">Практические тесты</h3>
          <p className="text-gray-600">
            Закрепляйте знания с помощью интерактивных тестов и получайте обратную связь
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-indigo-500 text-4xl mb-4">📈</div>
          <h3 className="text-xl font-semibold mb-2">Отслеживание прогресса</h3>
          <p className="text-gray-600">
            Наблюдайте за своим прогрессом и достигайте финансовых целей
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
