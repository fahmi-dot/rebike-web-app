import { combineReducers } from '@reduxjs/toolkit';
import authReducer, { logout } from './auth/authSlice';
import mitraReducer from './mitra/mitraSlice';
import adminReducer from './admin/adminSlice';
import publicReducer from './public/publicSlice';
import customerReducer from './customer/customerSlice';

const appReducer = combineReducers({
    auth: authReducer,
    mitra: mitraReducer,
    admin: adminReducer,
    public: publicReducer,
    customer: customerReducer,
});

const rootReducer = (state, action) => {
    if (action.type === logout.type) {
        return appReducer(undefined, action);
    }
    return appReducer(state, action);
};

export default rootReducer;