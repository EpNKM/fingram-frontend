import React, { createContext, useContext, useState, useEffect } from 'react';

const API_BASE = 'https://localhost:5001';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

// Функция для декодирования JWT токена
const decodeJwtToken = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Ошибка декодирования JWT:', error);
    return null;
  }
};

// Функция проверки истечения срока действия токена
const isTokenExpired = (token) => {
  try {
    const decodedToken = decodeJwtToken(token);
    if (!decodedToken || !decodedToken.exp) return true;
    return decodedToken.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        
        // Проверяем, не истек ли токен
        if (!isTokenExpired(token)) {
          setCurrentUser(user);
        } else {
          // Токен истек, удаляем из хранилища
          console.log('Токен истек, выполняется выход');
          localStorage.removeItem('user');
          localStorage.removeItem('token');
        }
      } catch (error) {
        console.error('Ошибка парсинга пользователя:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      console.log('Данные для входа:', credentials);
      
      // Преобразуем для бэкенда
      const backendData = {
        username: credentials.username,
        passwordHash: credentials.password // отправляем password как passwordHash
      };

      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
        credentials: 'include'
      });
      
      console.log('Статус ответа:', response.status);
      
      if (response.ok) {
        const result = await response.json();
        console.log('Успешный ответ:', result);
        
        // Декодируем JWT токен чтобы получить данные пользователя
        const decodedToken = decodeJwtToken(result.token);
        console.log('Декодированный токен:', decodedToken);
        
        const user = {
          id: decodedToken?.nameid || decodedToken?.NameIdentifier || 0,
          username: decodedToken?.unique_name || decodedToken?.Name || credentials.username,
          email: decodedToken?.email || '',
          token: result.token
        };
        
        setCurrentUser(user);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', result.token);
        return { success: true };
      } else {
        const errorText = await response.text();
        console.error('Текст ошибки:', errorText);
        
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { message: errorText || 'Неверные учетные данные' };
        }
        
        return { 
          success: false, 
          error: errorData.message || `Ошибка ${response.status}: ${response.statusText}` 
        };
      }
    } catch (error) {
      console.error('Ошибка сети:', error);
      return { success: false, error: 'Ошибка сети: ' + error.message };
    }
  };

  const register = async (userData) => {
    try {
      console.log('Отправляемые данные:', userData);
      
      // Преобразуем данные для бэкенда
      const backendData = {
        username: userData.username,
        email: userData.email,
        passwordHash: userData.password, // отправляем password как passwordHash
        avatar: userData.avatar || null,
        bio: userData.bio || null
      };
      
      console.log('Данные для бэкенда:', backendData);

      const response = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
        credentials: 'include'
      });
      
      console.log('Статус ответа:', response.status);
      
      if (response.ok) {
        const result = await response.json();
        console.log('Успешный ответ:', result);
        
        // Декодируем JWT токен чтобы получить данные пользователя
        const decodedToken = decodeJwtToken(result.token);
        console.log('Декодированный токен:', decodedToken);
        
        const user = {
          id: decodedToken?.nameid || decodedToken?.NameIdentifier || 0,
          username: decodedToken?.unique_name || decodedToken?.Name || userData.username,
          email: userData.email,
          avatar: userData.avatar,
          bio: userData.bio,
          token: result.token
        };
        
        setCurrentUser(user);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', result.token);
        return { success: true };
      } else {
        const errorText = await response.text();
        console.error('Текст ошибки:', errorText);
        
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { message: errorText || 'Ошибка регистрации' };
        }
        
        return { 
          success: false, 
          error: errorData.message || `Ошибка ${response.status}: ${response.statusText}` 
        };
      }
    } catch (error) {
      console.error('Ошибка сети:', error);
      return { success: false, error: 'Ошибка сети: ' + error.message };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    console.log('Пользователь вышел из системы');
  };

  const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    return token && !isTokenExpired(token);
  };

  const getToken = () => {
    return localStorage.getItem('token');
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    isAuthenticated,
    getToken,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};