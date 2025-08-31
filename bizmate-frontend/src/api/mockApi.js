

const BASE_URL = 'https://biz.bizmate.one';


const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));


const getStoredUsers = () => {
  const users = localStorage.getItem('mockUsers');
  return users ? JSON.parse(users) : [];
};

const storeUser = (user) => {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem('mockUsers', JSON.stringify(users));
};

const findUser = (mobileNumber, password) => {
  const users = getStoredUsers();
  return users.find(user => 
    user.mobileNumber === mobileNumber && user.password === password
  );
};


export const mockApi = {
  // Register User
  register: async (userData) => {
    await delay(1000); // Simulate network delay
    
    try {
      
      const users = getStoredUsers();
      const existingUser = users.find(user => user.mobileNumber === userData.mobileNumber);
      
      if (existingUser) {
        throw new Error('User with this mobile number already exists');
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        fullName: userData.fullName,
        mobileNumber: userData.mobileNumber,
        emailAddress: userData.emailAddress,
        companyName: userData.companyName,
        address: userData.address,
        city: userData.city,
        state: userData.state,
        country: userData.country,
        pincode: userData.pincode,
        password: userData.password,
        createdAt: new Date().toISOString()
      };
      
      storeUser(newUser);
      
      return {
        success: true,
        message: 'Registration successful',
        user: {
          id: newUser.id,
          fullName: newUser.fullName,
          mobileNumber: newUser.mobileNumber,
          emailAddress: newUser.emailAddress
        }
      };
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  },

  // Login User
  login: async (credentials) => {
    await delay(800); // Simulate network delay
    
    try {
      const { mobileNumber, password } = credentials;
      
      if (!mobileNumber || !password) {
        throw new Error('Mobile number and password are required');
      }
      
      const user = findUser(mobileNumber, password);
      
      if (!user) {
        throw new Error('Invalid mobile number or password');
      }
      
      
      const token = btoa(`${user.id}-${Date.now()}`);
      
      return {
        success: true,
        message: 'Login successful',
        token: token,
        user: {
          id: user.id,
          fullName: user.fullName,
          mobileNumber: user.mobileNumber,
          emailAddress: user.emailAddress,
          companyName: user.companyName
        }
      };
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  },

 
  getUserProfile: async (token) => {
    await delay(500);
    
    try {
      if (!token) {
        throw new Error('No token provided');
      }
      
      
      const decoded = atob(token);
      const userId = decoded.split('-')[0];
      
      const users = getStoredUsers();
      const user = users.find(u => u.id === userId);
      
      if (!user) {
        throw new Error('User not found');
      }
      
      return {
        success: true,
        user: {
          id: user.id,
          fullName: user.fullName,
          mobileNumber: user.mobileNumber,
          emailAddress: user.emailAddress,
          companyName: user.companyName,
          city: user.city,
          state: user.state,
          country: user.country
        }
      };
    } catch (error) {
      throw new Error('Invalid token or user not found');
    }
  }
};

// Authentication helper functions
export const authHelpers = {
  // Save token to localStorage
  saveToken: (token) => {
    localStorage.setItem('authToken', token);
  },
  
  
  getToken: () => {
    return localStorage.getItem('authToken');
  },
  
  // Remove token from localStorage
  removeToken: () => {
    localStorage.removeItem('authToken');
  },
  
  // Save user data to localStorage
  saveUser: (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },
  
  // Get user data from localStorage
  getUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },
  
  // Remove user data from localStorage
  removeUser: () => {
    localStorage.removeItem('currentUser');
  },
  
  // Check if user is authenticated
  isAuthenticated: () => {
    const token = authHelpers.getToken();
    const user = authHelpers.getUser();
    return !!(token && user);
  },
  
  // Logout user
  logout: () => {
    authHelpers.removeToken();
    authHelpers.removeUser();
  }
};