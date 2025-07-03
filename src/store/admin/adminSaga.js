import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../api';
import toast from 'react-hot-toast';
import {
    fetchPartnersRequest, fetchPartnersSuccess, fetchPartnersFailure,
    verifyPartnerRequest, verifyPartnerSuccess, verifyPartnerFailure,
    fetchPartnerDetailRequest, fetchPartnerDetailSuccess, fetchPartnerDetailFailure,
    fetchPickupPointsRequest, fetchPickupPointsSuccess, fetchPickupPointsFailure,
    createPickupPointRequest, createPickupPointSuccess, createPickupPointFailure,
    updatePickupPointRequest, updatePickupPointSuccess, updatePickupPointFailure,
    deletePickupPointRequest, deletePickupPointSuccess, deletePickupPointFailure,
    fetchAllPayoutsRequest, fetchAllPayoutsSuccess, fetchAllPayoutsFailure,
    processPayoutRequest, processPayoutSuccess, processPayoutFailure,
    fetchDashboardSummaryRequest, fetchDashboardSummarySuccess, fetchDashboardSummaryFailure,
    fetchPlatformFeeRequest, fetchPlatformFeeSuccess, fetchPlatformFeeFailure,
    updatePlatformFeeRequest, updatePlatformFeeSuccess, updatePlatformFeeFailure
} from './adminSlice';

function* handleFetchPartners(action) {
    try {
        const { page = 0, limit = 10 } = action.payload || {};
        const response = yield call(api.get, `/admin/partners?page=${page}&limit=${limit}`);
        yield put(fetchPartnersSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPartnersFailure(error.response?.data?.message || 'Gagal mengambil data mitra.'));
    }
}

function* handleVerifyPartner(action) {
    try {
        const { partnerId, isVerified } = action.payload;

        yield call(api.post, `/admin/partners/${partnerId}/verify`, { isVerified });

        toast.success(`Mitra berhasil ${isVerified ? 'diverifikasi' : 'dinonaktifkan'}.`);

        yield put(verifyPartnerSuccess({ partnerId, isVerified }));

    } catch (error) {
        const message = error.response?.data?.message || 'Gagal mengubah status mitra.';
        yield put(verifyPartnerFailure(message));
        toast.error(message);
    }
}

function* handleFetchPartnerDetail(action) {
    try {
        const { partnerId } = action.payload;
        const response = yield call(api.get, `/admin/partners/${partnerId}`);
        yield put(fetchPartnerDetailSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPartnerDetailFailure(error.response?.data?.message || 'Gagal mengambil detail mitra.'));
    }
}

function* handleFetchPickupPoints() {
    try {
        const response = yield call(api.get, '/public/pickup-points');
        yield put(fetchPickupPointsSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPickupPointsFailure(error.response?.data?.message || 'Gagal mengambil data titik jemput.'));
    }
}

function* handleCreatePickupPoint(action) {
    try {
        const { pointData, closeModal } = action.payload;
        yield call(api.post, '/admin/pickup-points', pointData);
        yield put(createPickupPointSuccess());
        toast.success('Titik jemput berhasil ditambahkan.');
        yield put(fetchPickupPointsRequest());
        closeModal();
    } catch (error) {
        yield put(createPickupPointFailure(error.response?.data?.message || 'Gagal menambah titik jemput.'));
    }
}

function* handleUpdatePickupPoint(action) {
    try {
        const { pointId, pointData, closeModal } = action.payload;
        yield call(api.put, `/admin/pickup-points/${pointId}`, pointData);
        yield put(updatePickupPointSuccess());
        toast.success('Titik jemput berhasil diperbarui.');
        yield put(fetchPickupPointsRequest());
        closeModal();
    } catch (error) {
        yield put(updatePickupPointFailure(error.response?.data?.message || 'Gagal memperbarui titik jemput.'));
    }
}

function* handleDeletePickupPoint(action) {
    try {
        const { pointId } = action.payload;
        yield call(api.delete, `/admin/pickup-points/${pointId}`);
        yield put(deletePickupPointSuccess());
        toast.success('Titik jemput berhasil dihapus.');
        yield put(fetchPickupPointsRequest());
    } catch (error) {
        yield put(deletePickupPointFailure(error.response?.data?.message || 'Gagal menghapus titik jemput.'));
    }
}

function* handleFetchAllPayouts() {
    try {
        const response = yield call(api.get, '/admin/payouts');
        yield put(fetchAllPayoutsSuccess(response.data.data));
    } catch (error) {
        yield put(fetchAllPayoutsFailure(error.response?.data?.message || 'Gagal mengambil data pencairan.'));
    }
}

function* handleProcessPayout(action) {
    try {
        const { payoutId, status, notes } = action.payload;
        yield call(api.post, `/admin/payouts/${payoutId}/process`, { status, notes });
        yield put(processPayoutSuccess());
        toast.success('Status pencairan berhasil diproses.');
        yield put(fetchAllPayoutsRequest());
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Gagal memproses pencairan.';
        yield put(processPayoutFailure(errorMessage));
        toast.error(errorMessage);
    }
}

function* handleFetchDashboardSummary() {
    try {
        const response = yield call(api.get, '/admin/dashboard/summary');
        yield put(fetchDashboardSummarySuccess(response.data.data));
    } catch (error) {
        yield put(fetchDashboardSummaryFailure(error.response?.data?.message || 'Gagal mengambil ringkasan dasbor.'));
    }
}

function* handleFetchPlatformFee() {
    try {
        const response = yield call(api.get, '/admin/settings/fee');
        yield put(fetchPlatformFeeSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPlatformFeeFailure(error.response?.data?.message || 'Gagal memuat fee.'));
    }
}

function* handleUpdatePlatformFee(action) {
    try {
        const { fee, onSuccess } = action.payload;
        yield call(api.post, '/admin/settings/fee', { percentage: fee });
        yield put(updatePlatformFeeSuccess());
        toast.success("Persentase fee berhasil diperbarui.");
        if (onSuccess) onSuccess();
    } catch (error) {
        const msg = error.response?.data?.message || 'Gagal memperbarui fee.';
        yield put(updatePlatformFeeFailure(msg));
        toast.error(msg);
    }
}

function* adminSaga() {
    yield takeLatest(fetchPartnersRequest.type, handleFetchPartners);
    yield takeLatest(verifyPartnerRequest.type, handleVerifyPartner);
    yield takeLatest(fetchPartnerDetailRequest.type, handleFetchPartnerDetail);
    yield takeLatest(fetchPickupPointsRequest.type, handleFetchPickupPoints);
    yield takeLatest(createPickupPointRequest.type, handleCreatePickupPoint);
    yield takeLatest(updatePickupPointRequest.type, handleUpdatePickupPoint);
    yield takeLatest(deletePickupPointRequest.type, handleDeletePickupPoint);
    yield takeLatest(fetchAllPayoutsRequest.type, handleFetchAllPayouts);
    yield takeLatest(processPayoutRequest.type, handleProcessPayout);
    yield takeLatest(fetchDashboardSummaryRequest.type, handleFetchDashboardSummary);
    yield takeLatest(fetchPlatformFeeRequest.type, handleFetchPlatformFee);
    yield takeLatest(updatePlatformFeeRequest.type, handleUpdatePlatformFee);
}

export default adminSaga;