import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { currentUser } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Панель управления</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Добро пожаловать, {currentUser.username}!</h2>
        <p className="text-gray-600">
          Здесь вы можете управлять своими курсами, отслеживать прогресс и многое другое.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-3">Мои курсы</h3>
          <p className="text-gray-600 mb-4">Здесь будут отображаться курсы, на которые вы записаны.</p>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
            Посмотреть все курсы
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-3">Последние активности</h3>
          <p className="text-gray-600">Здесь будет отображаться ваша последняя активность.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
