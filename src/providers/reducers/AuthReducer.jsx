export const REDUCER_TYPES = {
    REGISTER: 'REGISTER',
    LOGIN: 'LOGIN',
    LOGOUT: 'LOGOUT',
    UPDATE_TOKEN: 'UPDATE_TOKEN',
};

export const initialState = {
    token: '',
    user: null,
    registeredUser: null,
    isAuthenticated: false,
};

export function authReducer(state, action) {
  switch (action.type) {
    case REDUCER_TYPES.REGISTER:
        return {
            ...state,
            registeredUser: action.payload,
        };
    case REDUCER_TYPES.LOGIN:
        return {
            ...state,
            token: action.payload.token,
            user: action.payload.user,
            isAuthenticated: true,
        };
    case REDUCER_TYPES.LOGOUT:
        return {
            ...state,
            token: null,
            user: null,
            isAuthenticated: false,
        };
    case REDUCER_TYPES.UPDATE_TOKEN:
        return {
            ...state,
            token: action.payload,
        };
    default:
      return state;
  }
}