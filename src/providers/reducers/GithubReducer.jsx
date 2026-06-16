export const GITHUB_REDUCER_TYPES = {
    SET_PROFILE: 'SET_PROFILE',
    SET_REPOSITORIES: 'SET_REPOSITORIES',
    SET_ISSUES: 'SET_ISSUES',
    SET_LOADING: 'SET_LOADING',
    SET_ERROR: 'SET_ERROR',
    RESET: 'RESET',
};

export const initialState = {
    profile: null,
    repositories: [],
    issues: [],
    loading: false,
    error: null,
};

export function githubReducer(state, action) {
  switch (action.type) {
    case GITHUB_REDUCER_TYPES.SET_PROFILE:
        return {
            ...state,
            profile: action.payload,
        };

    case GITHUB_REDUCER_TYPES.SET_REPOSITORIES:
        return {
            ...state,
            repositories: action.payload,
        };

    case GITHUB_REDUCER_TYPES.SET_ISSUES:
        return {
            ...state,
            issues: action.payload,
        };

    case GITHUB_REDUCER_TYPES.SET_LOADING:
        return {
            ...state,
            loading: action.payload,
        };

    case GITHUB_REDUCER_TYPES.SET_ERROR:
        return {
            ...state,
            error: action.payload,
        };

    default:
        return state;
  }
}