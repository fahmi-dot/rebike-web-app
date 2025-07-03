import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../api';
import toast from 'react-hot-toast';
import {
    fetchBikesRequest, fetchBikesSuccess, fetchBikesFailure,
    fetchTransactionsRequest, fetchTransactionsSuccess, fetchTransactionsFailure,
    addBikeRequest, addBikeSuccess, addBikeFailure,
    confirmTransactionRequest, confirmTransactionSuccess, confirmTransactionFailure,
    updateBikeRequest, updateBikeSuccess, updateBikeFailure,
    deleteBikeRequest, deleteBikeSuccess, deleteBikeFailure,
    fetchFinancialSummaryRequest, fetchFinancialSummarySuccess, fetchFinancialSummaryFailure,
    updateBikeStatusRequest, updateBikeStatusSuccess, updateBikeStatusFailure,
    fetchProfileRequest, fetchProfileSuccess, fetchProfileFailure,
    updateProfileRequest, updateProfileSuccess, updateProfileFailure,
    fetchPayoutsRequest, fetchPayoutsSuccess, fetchPayoutsFailure,
    requestPayoutRequest, requestPayoutSuccess, requestPayoutFailure,
    fetchRevenueTrendRequest, fetchRevenueTrendSuccess, fetchRevenueTrendFailure,
} from './mitraSlice';

function* handleFetchBikes() {
    try {
        const response = yield call(api.get, '/partner/bikes');
        yield put(fetchBikesSuccess(response.data.data));
    } catch (error) {
        yield put(fetchBikesFailure(error.response?.data?.message || 'Failed to fetch bikes'));
    }
}

function* handleFetchTransactions() {
    try {
        const response = yield call(api.get, '/partner/transactions');
        yield put(fetchTransactionsSuccess(response.data.data));
    } catch (error) {
        yield put(fetchTransactionsFailure(error.response?.data?.message || 'Failed to fetch transactions'));
    }
}

function* handleAddBike(action) {
    try {
        const { bikeData, closeModal } = action.payload;
        const response = yield call(api.post, '/partner/bikes', bikeData);
        yield put(addBikeSuccess(response.data));
        toast.success("Motor berhasil ditambahkan!");
        yield put(fetchBikesRequest());
        closeModal();
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal menambahkan motor.';
        yield put(addBikeFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleConfirmTransaction(action) {
    try {
        const { transactionId, status } = action.payload;
        yield call(api.post, `/partner/transactions/${transactionId}/confirm`, { status });
        yield put(confirmTransactionSuccess());
        toast.success(`Pesanan berhasil ${status === 'CONFIRMED' ? 'diterima' : 'dibatalkan'}.`);
        yield put(fetchTransactionsRequest());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengubah status pesanan.';
        yield put(confirmTransactionFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleUpdateBike(action) {
    try {
        const { bikeId, bikeData, closeModal } = action.payload;
        yield call(api.put, `/partner/bikes/${bikeId}`, bikeData);
        yield put(updateBikeSuccess());
        toast.success("Data motor berhasil diperbarui!");
        yield put(fetchBikesRequest());
        closeModal();
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal memperbarui data motor.';
        yield put(updateBikeFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleDeleteBike(action) {
    try {
        const { bikeId } = action.payload;
        yield call(api.delete, `/partner/bikes/${bikeId}`);
        yield put(deleteBikeSuccess());
        toast.success("Motor berhasil dihapus.");
        yield put(fetchBikesRequest());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal menghapus motor.';
        yield put(deleteBikeFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleFetchFinancialSummary() {
    try {
        const response = yield call(api.get, '/partner/financial-summary');
        yield put(fetchFinancialSummarySuccess(response.data.data));
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengambil laporan keuangan.';
        yield put(fetchFinancialSummaryFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleUpdateBikeStatus(action) {
    try {
        const { bikeId, status } = action.payload;
        const response = yield call(api.put, `/partner/bikes/${bikeId}/status`, { status });
        yield put(updateBikeStatusSuccess(response.data.data));
        toast.success('Status motor berhasil diubah.');
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengubah status motor.';
        yield put(updateBikeStatusFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleFetchProfile() {
    try {
        const response = yield call(api.get, '/partner/bank-info');
        yield put(fetchProfileSuccess(response.data.data));
        console.log("Data profil baru diterima dari API:", response.data.data);
    } catch (error) {
        yield put(fetchProfileFailure(error.response?.data?.message || 'Gagal mengambil data profil.'));
    }
}

function* handleUpdateProfile(action) {
    try {
        const response = yield call(api.put, '/partner/bank-info', action.payload.profileData);
        yield put(updateProfileSuccess(response.data.data));
        toast.success('Informasi bank berhasil diperbarui!');
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal memperbarui profil.';
        yield put(updateProfileFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleFetchPayouts() {
    try {
        const response = yield call(api.get, '/partner/payouts');
        yield put(fetchPayoutsSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPayoutsFailure(error.response?.data?.message || 'Gagal mengambil riwayat pencairan.'));
    }
}

function* handleRequestPayout(action) {
    try {
        const { amount, closeModal } = action.payload;
        yield call(api.post, '/partner/payouts', { amount });
        yield put(requestPayoutSuccess());
        toast.success('Permintaan pencairan dana berhasil diajukan.');
        yield put(fetchFinancialSummaryRequest());
        yield put(fetchPayoutsRequest());
        closeModal();
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal mengajukan pencairan.';
        yield put(requestPayoutFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleFetchRevenueTrend() {
    try {
        const response = yield call(api.get, '/partner/dashboard/revenue-trend');
        yield put(fetchRevenueTrendSuccess(response.data.data));
    } catch (error) {
        yield put(fetchRevenueTrendFailure(error.response?.data?.message || 'Gagal mengambil tren pendapatan.'));
    }
}


function* mitraSaga() {
    yield takeLatest(fetchBikesRequest.type, handleFetchBikes);
    yield takeLatest(fetchTransactionsRequest.type, handleFetchTransactions);
    yield takeLatest(addBikeRequest.type, handleAddBike);
    yield takeLatest(confirmTransactionRequest.type, handleConfirmTransaction);
    yield takeLatest(updateBikeRequest.type, handleUpdateBike);
    yield takeLatest(deleteBikeRequest.type, handleDeleteBike);
    yield takeLatest(fetchFinancialSummaryRequest.type, handleFetchFinancialSummary);
    yield takeLatest(updateBikeStatusRequest.type, handleUpdateBikeStatus);
    yield takeLatest(fetchProfileRequest.type, handleFetchProfile);
    yield takeLatest(updateProfileRequest.type, handleUpdateProfile);
    yield takeLatest(fetchPayoutsRequest.type, handleFetchPayouts);
    yield takeLatest(requestPayoutRequest.type, handleRequestPayout);
    yield takeLatest(fetchFinancialSummaryRequest.type, handleFetchFinancialSummary);
    yield takeLatest(fetchRevenueTrendRequest.type, handleFetchRevenueTrend);
    yield takeLatest(updateBikeStatusRequest.type, handleUpdateBikeStatus);
}

export default mitraSaga;