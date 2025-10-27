import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user')) || null,
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    mutationLoading: false,
    error: null,
    forgotPasswordSuccess: false,
    resetPasswordSuccess: false,
    registerSuccess: false,
    verifySuccess: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        loginSuccess: (state, action) => {
            state.loading = false;
            state.isAuthenticated = true;
            state.token = action.payload.token;
            state.user = action.payload.user;
        },
        loginFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
        changePasswordRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
        },
        changePasswordSuccess: (state) => {
            state.mutationLoading = false;
        },
        changePasswordFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        forgotPasswordRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
            state.forgotPasswordSuccess = false;
        },
        forgotPasswordSuccess: (state) => {
            state.mutationLoading = false;
            state.forgotPasswordSuccess = true;
        },
        forgotPasswordFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        resetPasswordRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
            state.resetPasswordSuccess = false;
        },
        resetPasswordSuccess: (state) => {
            state.mutationLoading = false;
            state.resetPasswordSuccess = true;
        },
        resetPasswordFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        registerRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
            state.registerSuccess = false;
        },
        registerSuccess: (state) => {
            state.mutationLoading = false;
            state.registerSuccess = true;
        },
        registerFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        verifyEmailRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
            state.verifySuccess = false;
        },
        verifyEmailSuccess: (state) => {
            state.mutationLoading = false;
            state.verifySuccess = true;
        },
        verifyEmailFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        resendOtpRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
        },
        resendOtpSuccess: (state) => {
            state.mutationLoading = false;
        },
        resendOtpFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        resetAuthStatus: (state) => {
            state.forgotPasswordSuccess = false;
            state.resetPasswordSuccess = false;
            state.registerSuccess = false;
            state.verifySuccess = false;
            state.error = null;
        }
    },
});

export const {
    loginRequest, loginSuccess, loginFailure, logout,
    registerRequest, registerSuccess, registerFailure,
    verifyEmailRequest, verifyEmailSuccess, verifyEmailFailure,
    changePasswordRequest, changePasswordSuccess, changePasswordFailure,
    forgotPasswordRequest, forgotPasswordSuccess, forgotPasswordFailure,
    resetPasswordRequest, resetPasswordSuccess, resetPasswordFailure,
    resendOtpRequest, resendOtpSuccess, resendOtpFailure,
    resetAuthStatus
} = authSlice.actions;

export default authSlice.reducer;