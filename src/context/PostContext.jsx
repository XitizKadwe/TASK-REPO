import React, { createContext, useReducer, useEffect } from 'react'
export const PostContext = createContext()

const initialState = {
    posts: [],
    loading: true,
    currentPage: 1,
    postsPerPage: 6,
};

function postReducer(state, action) {
    switch (action.type) {
        case 'SET_POSTS':
            return {
                ...state,
                posts: action.payload
            };
        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload
            };
        case 'SET_PAGE':
            return {
                ...state,
                currentPage: action.payload
            };
        case 'DELETE_POST':
            return {
                ...state,
                posts: state.posts.filter(post => post.id !== action.payload)
            };
        default:
            return state;
    }
}
export const PostProvider = ({ children }) => {
    const [state, dispatch] = useReducer(postReducer, initialState);
    useEffect(() => {
            const fetchPosts = async () => {
                try {
                    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                    const data = await response.json();
                    dispatch({ type: 'SET_POSTS', payload: data });
                } catch (error) {
                    console.error('Error fetching posts:', error);
                } finally {
                    setTimeout(() => {
                        dispatch({ type: 'SET_LOADING', payload: false });
                    }, 5000);
                }

            };
            fetchPosts();
        }, []);
    return (
        <PostContext.Provider value={{ state, dispatch }}>
            {children}
        </PostContext.Provider>
    );
};
