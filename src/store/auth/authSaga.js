import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../api';
import toast from 'react-hot-toast';
import { jwtDecode } from 'jwt-decode';
import {
    loginRequest, loginSuccess, loginFailure,
    registerRequest, registerSuccess, registerFailure,
    verifyEmailRequest, verifyEmailSuccess, verifyEmailFailure,
    changePasswordRequest, changePasswordSuccess, changePasswordFailure,
    forgotPasswordRequest, forgotPasswordSuccess, forgotPasswordFailure,
    resetPasswordRequest, resetPasswordSuccess, resetPasswordFailure,
    resendOtpRequest, resendOtpSuccess, resendOtpFailure
} from './authSlice';

function* handleLogin(action) {
    try {
        const response = yield call(api.post, '/auth/login', action.payload.credentials);
        const token = response.data.data.token;
        localStorage.setItem('token', token);
        const decodedToken = jwtDecode(token);
        const user = {
            username: decodedToken.sub,
            firstName: decodedToken.firstName,
            roles: decodedToken.roles,
        };
        localStorage.setItem('user', JSON.stringify(user));
        yield put(loginSuccess({ token, user }));
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Login gagal.';
        yield put(loginFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleRegister(action) {
    try {
        const { userData } = action.payload;
        const endpoint = userData.role === 'PARTNER' ? '/auth/register/partner' : '/auth/register/customer';
        // eslint-disable-next-line no-unused-vars
        const { role, ...apiData } = userData;
        yield call(api.post, endpoint, apiData);
        yield put(registerSuccess());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Registrasi gagal.';
        yield put(registerFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleVerifyEmail(action) {
    try {
        const { email, otp } = action.payload;
        yield call(api.post, '/auth/verify-email', { email, otp });
        yield put(verifyEmailSuccess());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Verifikasi gagal.';
        yield put(verifyEmailFailure(errorMessage));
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

function* handleForgotPassword(action) {
    try {
        const { email } = action.payload;
        yield call(api.post, '/auth/forgot-password', { email });
        yield put(forgotPasswordSuccess());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengirim email reset.';
        yield put(forgotPasswordFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleResetPassword(action) {
    try {
        const { email, otp, newPassword } = action.payload;
        yield call(api.post, '/auth/reset-password-with-otp', { email, otp, newPassword });
        yield put(resetPasswordSuccess());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mereset password.';
        yield put(resetPasswordFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleResendOtp(action) {
    try {
        const { email } = action.payload;
        yield call(api.post, '/auth/resend-otp', { email });
        yield put(resendOtpSuccess());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengirim ulang OTP.';
        yield put(resendOtpFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* authSaga() {
    yield takeLatest(loginRequest.type, handleLogin);
    yield takeLatest(registerRequest.type, handleRegister);
    yield takeLatest(verifyEmailRequest.type, handleVerifyEmail);
    yield takeLatest(changePasswordRequest.type, handleChangePassword);
    yield takeLatest(forgotPasswordRequest.type, handleForgotPassword);
    yield takeLatest(resetPasswordRequest.type, handleResetPassword);
    yield takeLatest(resendOtpRequest.type, handleResendOtp);
}

export default authSaga;