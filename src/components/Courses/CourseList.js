import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // В реальном приложении здесь будет вызов API для получения списка курсов
        // Для демонстрации используем моковые данные
        const mockCourses = [
          { id: 1, title: 'Основы финансовой грамотности', description: 'Базовый курс по управлению личными финансами' },
          { id: 2, title: 'Инвестиции для начинающих', description: 'Узнайте как начать инвестировать с минимальными рисками' },
          { id: 3, title: 'Планирование бюджета', description: 'Научитесь эффективно планировать свои расходы и доходы' }
        ];
        setCourses(mockCourses);
      } catch (err) {
        setError('Не удалось загрузить курсы');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <div className="text-center">Загрузка...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Доступные курсы</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <Link
                to={`/courses/${course.id}`}
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Подробнее
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
