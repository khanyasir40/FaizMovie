import { createContext, useContext, useReducer, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => useContext(AdminContext);

// Initial state
const initialState = {
  admin: null,
  isAuthenticated: false,
  loading: true,
  error: null
};

// Reducer
const adminReducer = (state, action) => {
  switch (action.type) {
    case 'ADMIN_LOADED':
      return {
        ...state,
        admin: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null
      };
    case 'ADMIN_LOGIN_SUCCESS':
      return {
        ...state,
        admin: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null
      };
    case 'ADMIN_LOGIN_FAIL':
    case 'ADMIN_LOGOUT':
      return {
        ...initialState,
        isAuthenticated: false,
        loading: false,
        admin: null
      };
    case 'CLEAR_ERRORS':
      return {
        ...state,
        error: null
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };
    default:
      return state;
  }
};

// Provider component
export const AdminProvider = ({ children }) => {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  // Load admin
  const loadAdmin = async () => {
    if (!localStorage.getItem('adminToken')) {
      dispatch({ type: 'ADMIN_LOGOUT' });
      return;
    }

    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/auth', {
        method: 'GET',
        headers: {
          'x-auth-token': token,
          'Content-Type': 'application/json'
        }
      });

      const admin = await res.json();

      if (res.ok) {
        dispatch({ type: 'ADMIN_LOADED', payload: admin });
      } else {
        dispatch({ type: 'ADMIN_LOGOUT' });
      }
    } catch (err) {
      dispatch({ type: 'ADMIN_LOGOUT' });
    }
  };

  // Login admin
  const login = async (email, password) => {
    const res = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      dispatch({ type: 'ADMIN_LOGIN_SUCCESS', payload: data.admin });
      localStorage.setItem('adminToken', data.token);
      return { success: true };
    } else {
      const errorMsg = data.errors 
        ? (Array.isArray(data.errors) ? data.errors.map(e => e.msg || e).join(', ') : data.errors)
        : (data.msg || 'Login failed');
      dispatch({ type: 'SET_ERROR', payload: errorMsg });
      return { success: false, errors: errorMsg };
    }
  };

  // Logout admin
  const logout = () => {
    localStorage.removeItem('adminToken');
    dispatch({ type: 'ADMIN_LOGOUT' });
  };

  // Clear errors
  const clearErrors = () => {
    dispatch({ type: 'CLEAR_ERRORS' });
  };

  // Load admin on mount
  useEffect(() => {
    loadAdmin();
  }, []);

  const value = {
    admin: state.admin,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    error: state.error,
    loadAdmin,
    login,
    logout,
    clearErrors
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};