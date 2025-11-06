import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { authAdmin } from './slice';
import { Navigate } from 'react-router-dom';

export default function AuthPage() {
    const error = useSelector((state) => state.authReducer.error);
    const data = useSelector((state) => state.authReducer.data);
    const [user, setUser] = useState({
        taiKhoan: "",
        matKhau: "",
    });
    const dispatch = useDispatch();

    if (data) {
        // redirect to DashBoard Page 
        return <Navigate to="/admin/dashboard" />
    }

    const handleOnChange = (event) => {
        const { name, value } = event.target;
        setUser({
            ...user,
            [name]: value,
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(authAdmin(user));
    }
    return (
        <>
            {error &&
                (
                    <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                        <span className="font-medium">
                            {error.response.data.content}
                        </span>
                    </div>

                )}
            <form
                onSubmit={handleSubmit}
                className="max-w-sm mt-10 mx-auto">
                <div className="mb-5">
                    <label
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Tai khoan</label>
                    <input
                        onChange={handleOnChange}
                        name='taiKhoan'
                        type="text"
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" required />
                </div>
                <div className="mb-5">
                    <label
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Mat khau</label>
                    <input
                        onChange={handleOnChange}
                        name='matKhau'
                        type="password"
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                </div>
                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
            </form>
        </>


    )
}
