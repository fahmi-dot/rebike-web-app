import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../api';
import toast from 'react-hot-toast';
import {
    createBookingRequest, createBookingSuccess, createBookingFailure,
    fetchCustomerTransactionsRequest, fetchCustomerTransactionsSuccess, fetchCustomerTransactionsFailure
} from './customerSlice';

function* handleCreateBooking(action) {
    try {
        const response = yield call(api.post, '/customer/transactions', action.payload);
        yield put(createBookingSuccess(response.data.data));
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Booking gagal, motor mungkin sudah tidak tersedia.';
        yield put(createBookingFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleFetchCustomerTransactions() {
    try {
        const response = yield call(api.get, '/customer/transactions');
        yield put(fetchCustomerTransactionsSuccess(response.data.data));
    } catch (error) {
        yield put(fetchCustomerTransactionsFailure(error.response?.data?.message || 'Gagal memuat riwayat transaksi.'));
    }
}


function* customerSaga() {
    yield takeLatest(createBookingRequest.type, handleCreateBooking);
    yield takeLatest(fetchCustomerTransactionsRequest.type, handleFetchCustomerTransactions);
}

export default customerSaga;