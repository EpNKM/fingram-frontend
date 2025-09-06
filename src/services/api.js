const API_BASE = 'https://localhost:5001';

// Функция для получения заголовков с авторизацией
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// Функция для обработки ответов API
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    let errorData;
    try {
      errorData = JSON.parse(errorText);
    } catch {
      errorData = { message: errorText || `HTTP error ${response.status}` };
    }
    throw new Error(errorData.message || `Request failed with status ${response.status}`);
  }
  return response.json();
};

export const api = {
  // Auth
  login: async (credentials) => {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: credentials.username,
        passwordHash: credentials.password
      }),
      credentials: 'include'
    });
    return handleResponse(response);
  },
  
  register: async (userData) => {
    const response = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: userData.username,
        email: userData.email,
        passwordHash: userData.password,
        avatar: userData.avatar || null,
        bio: userData.bio || null
      }),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Courses
  getCourse: async (id) => {
    const response = await fetch(`${API_BASE}/api/Courses/${id}`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },
  
  createCourse: async (courseData) => {
    const response = await fetch(`${API_BASE}/api/Courses`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(courseData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Posts
  getPosts: async (moduleId, type) => {
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/posts?${params}`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },
  
  createPost: async (moduleId, postData) => {
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/posts`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(postData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  updatePost: async (moduleId, id, postData) => {
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/posts/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(postData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  deletePost: async (moduleId, id) => {
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/posts/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  reorderPosts: async (moduleId, postIds) => {
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/posts/reorder`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(postIds),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Questions
  getQuestions: async () => {
    const response = await fetch(`${API_BASE}/api/Questions`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },
  
  createQuestion: async (questionData) => {
    const response = await fetch(`${API_BASE}/api/Questions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(questionData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Tests
  submitTest: async (testId, answers) => {
    const response = await fetch(`${API_BASE}/api/Tests/submit/${testId}`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(answers),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Users
  getUser: async (id) => {
    const response = await fetch(`${API_BASE}/api/users/${id}`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },
  
  updateUser: async (id, userData) => {
    const response = await fetch(`${API_BASE}/api/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Дополнительные методы для работы с модулями и материалами
  getModules: async (courseId) => {
    const response = await fetch(`${API_BASE}/api/Courses/${courseId}/modules`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  getModule: async (id) => {
    const response = await fetch(`${API_BASE}/api/modules/${id}`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  createModule: async (courseId, moduleData) => {
    const response = await fetch(`${API_BASE}/api/Courses/${courseId}/modules`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(moduleData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Materials
  getMaterials: async (moduleId) => {
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/materials`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  createMaterial: async (moduleId, materialData) => {
    const response = await fetch(`${API_BASE}/api/modules/${moduleId}/materials`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(materialData),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Test Results
  getTestResults: async (userId) => {
    const response = await fetch(`${API_BASE}/api/users/${userId}/test-results`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  getTestResult: async (testId) => {
    const response = await fetch(`${API_BASE}/api/Tests/${testId}/result`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Course Enrollment
  enrollInCourse: async (courseId) => {
    const response = await fetch(`${API_BASE}/api/Courses/${courseId}/enroll`, {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  completeCourse: async (courseId) => {
    const response = await fetch(`${API_BASE}/api/Courses/${courseId}/complete`, {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include'
    });
    return handleResponse(response);
  },

  // Вспомогательные методы
  uploadFile: async (file, onProgress) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData,
      credentials: 'include'
    });

    return handleResponse(response);
  },

  // Проверка соединения
  checkConnection: async () => {
    try {
      const response = await fetch(`${API_BASE}/api/health`, {
        method: 'GET',
        credentials: 'include'
      });
      return response.ok;
    } catch {
      return false;
    }
  }
};

// Экспорт для использования в компонентах
export default api;