import { call, put, takeLatest } from 'redux-saga/effects';
import {
    loginSuccess, loginFailure, loginRequest,
    changePasswordRequest, changePasswordSuccess, changePasswordFailure,
    forgotPasswordRequest, forgotPasswordSuccess, forgotPasswordFailure,
    resetPasswordRequest, resetPasswordSuccess, resetPasswordFailure,
    registerRequest, registerSuccess, registerFailure
} from './authSlice';
import api from '../../api';
import { jwtDecode } from 'jwt-decode';
import toast from 'react-hot-toast';

function* handleLogin(action) {
    try {
        const response = yield call(api.post, '/auth/login', action.payload.credentials);
        const token = response.data.data.token;
        localStorage.setItem('token', token);
        const decodedUser = jwtDecode(token);
        const user = {
            username: decodedUser.sub,
            roles: decodedUser.roles,
        };
        localStorage.setItem('user', JSON.stringify(user));
        yield put(loginSuccess({ token, user }));
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Kredensial tidak valid atau terjadi kesalahan.';
        yield put(loginFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleChangePassword(action) {
    try {
        yield call(api.post, '/user/change-password', action.payload);
        yield put(changePasswordSuccess());
        toast.success('Password berhasil diubah!');
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengubah password.';
        yield put(changePasswordFailure(errorMessage));
        toast.error(errorMessage);
    }
}

// --- SAGA BARU UNTUK LUPA PASSWORD ---
function* handleForgotPassword(action) {
    try {
        const { email, onComplete } = action.payload;
        yield call(api.post, '/auth/forgot-password', { email });
        yield put(forgotPasswordSuccess());
        if (onComplete) onComplete();
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengirim email reset.';
        yield put(forgotPasswordFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleResetPassword(action) {
    try {
        const { token, newPassword, onComplete } = action.payload;
        yield call(api.post, '/auth/reset-password', { token, newPassword });
        yield put(resetPasswordSuccess());
        toast.success('Password berhasil direset! Silakan login kembali.');
        if (onComplete) onComplete();
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mereset password. Token mungkin tidak valid atau kedaluwarsa.';
        yield put(resetPasswordFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleRegister(action) {
    try {
        const { userData, onComplete } = action.payload;
        // Endpoint diasumsikan '/auth/register/partner', sesuaikan jika perlu
        yield call(api.post, '/auth/register/partner', userData);
        yield put(registerSuccess());
        toast.success('Registrasi berhasil! Silakan login.');
        if (onComplete) onComplete();
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Registrasi gagal, periksa kembali data Anda.';
        yield put(registerFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* authSaga() {
    yield takeLatest(loginRequest.type, handleLogin);
    yield takeLatest(changePasswordRequest.type, handleChangePassword);
    yield takeLatest(forgotPasswordRequest.type, handleForgotPassword);
    yield takeLatest(resetPasswordRequest.type, handleResetPassword);
    yield takeLatest(registerRequest.type, handleRegister);
}

export default authSaga;