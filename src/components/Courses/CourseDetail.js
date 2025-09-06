import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../services/api';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await api.getCourse(id);
        if (response.ok) {
          const courseData = await response.json();
          setCourse(courseData);
        } else {
          setError('Не удалось загрузить данные курса');
        }
      } catch (err) {
        setError('Ошибка при загрузке курса');
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) return <div className="text-center">Загрузка...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;
  if (!course) return <div className="text-center">Курс не найден</div>;

  return (
    <div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
        <p className="text-gray-600 mb-6">{course.description}</p>
        
        <div className="flex space-x-4">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
            Записаться на курс
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Модули курса</h2>
        
        {course.modules && course.modules.length > 0 ? (
          <div className="space-y-4">
            {course.modules.map(module => (
              <div key={module.id} className="border rounded-lg p-4">
                <h3 className="text-xl font-semibold mb-2">{module.title}</h3>
                <p className="text-gray-600 mb-3">{module.description}</p>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Материалов: {module.materials ? module.materials.length : 0}
                  </span>
                  <button className="text-indigo-600 hover:text-indigo-800 font-medium">
                    Изучить →
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">Модули еще не добавлены</p>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;
