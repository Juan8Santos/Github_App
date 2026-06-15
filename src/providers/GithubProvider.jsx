import { useReducer } from 'react';

import GithubContext from './GithubContext';

import { githubReducer, initialState, GITHUB_REDUCER_TYPES } from './reducers/GithubReducer';

export default function GithubProvider({ children }) {
    const [state, dispatch] = useReducer(
        githubReducer,
        initialState
    );

    function setProfile(profile) {
        dispatch({
            type: GITHUB_REDUCER_TYPES.SET_PROFILE,
            payload: profile,
        });
    }

    function setRepositories(repositories) {
        dispatch({
            type: GITHUB_REDUCER_TYPES.SET_REPOSITORIES,
            payload: repositories,
        });
    }

    function setIssues(issues) {
        dispatch({
            type: GITHUB_REDUCER_TYPES.SET_ISSUES,
            payload: issues,
        });
    }

    function setLoading(value) {
        dispatch({
            type: GITHUB_REDUCER_TYPES.SET_LOADING,
            payload: value,
        });
    }

  function setError(error) {
    dispatch({
        type: GITHUB_REDUCER_TYPES.SET_ERROR,
        payload: error,
    });
  }

    return (
        <GithubContext.Provider
            value={{
                ...state,
                setProfile,
                setRepositories,
                setIssues,
                setLoading,
                setError,
            }}
        >
            {children}
        </GithubContext.Provider>
    );
}