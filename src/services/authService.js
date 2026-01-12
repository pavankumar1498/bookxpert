// Mock authentication service
export const authService = {
    login: (credentials) => {
      // Mock authentication - in real app, this would be an API call
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (credentials.username && credentials.password) {
            const user = {
              id: 1,
              username: credentials.username,
              token: 'mock-jwt-token'
            };
            localStorage.setItem('user', JSON.stringify(user));
            resolve(user);
          } else {
            reject(new Error('Invalid credentials'));
          }
        }, 1000);
      });
    },
  
    logout: () => {
      localStorage.removeItem('user');
    },
  
    getCurrentUser: () => {
      return JSON.parse(localStorage.getItem('user'));
    },
  
    isAuthenticated: () => {
      return !!localStorage.getItem('user');
    }
  };