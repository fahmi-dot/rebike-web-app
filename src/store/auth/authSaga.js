import { call, put, takeLatest } from 'redux-saga/effects';
import {
    loginSuccess, loginFailure, loginRequest,
    changePasswordRequest, changePasswordSuccess, changePasswordFailure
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
        let errorMessage = 'Terjadi kesalahan pada server.';
        if (error.response) {
            errorMessage = error.response.data.message || 'Kredensial tidak valid. Silakan coba lagi.';
        } else if (error.request) {
            errorMessage = 'Tidak dapat terhubung ke server. Pastikan backend berjalan dan coba lagi.';
        }
        yield put(loginFailure(errorMessage));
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


function* authSaga() {
    yield takeLatest(loginRequest.type, handleLogin);
    yield takeLatest(changePasswordRequest.type, handleChangePassword);
}

export default authSaga;