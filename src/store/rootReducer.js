import { combineReducers } from '@reduxjs/toolkit';
import authReducer, { logout } from './auth/authSlice';
import mitraReducer from './mitra/mitraSlice';
import adminReducer from './admin/adminSlice';

const appReducer = combineReducers({
    auth: authReducer,
    mitra: mitraReducer,
    admin: adminReducer,
});

const rootReducer = (state, action) => {
    if (action.type === logout.type) {
        return appReducer(undefined, action);
    }

    return appReducer(state, action);
};

export default rootReducer;