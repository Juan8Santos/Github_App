import { useReducer } from 'react';
import AuthContext from './AuthContext';
import { authReducer, initialState, REDUCER_TYPES, } from './reducers/AuthReducer';

export default function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(
        authReducer,
        initialState
    );

    function register(userData) {
        dispatch({
            type: REDUCER_TYPES.REGISTER,
            payload: userData,
        });
    }

    function login(token, user) {
        dispatch({
            type: REDUCER_TYPES.LOGIN,
            payload: {
                token,
                user,
            },
        });
    }

    function logout() {
        dispatch({
            type: REDUCER_TYPES.LOGOUT,
        });
    }

    function updateToken(token) {
        dispatch({
            type: REDUCER_TYPES.UPDATE_TOKEN,
            payload: token,
        });
    }

  return (
    <AuthContext.Provider
        value={{
            ...state,
            register,
            login,
            logout,
            updateToken,
        }}
    >
        {children}
    </AuthContext.Provider>
  );
}