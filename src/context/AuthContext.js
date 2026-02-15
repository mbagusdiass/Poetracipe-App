import React, { createContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Alert } from 'react-native';
import api from '../services/api'; // Pastikan path ke axios instance kamu benar

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [userToken, setUserToken] = useState(null);
    const [userRole, setUserRole] = useState(null);
    const [userData, setUserData] = useState(null); // Menyimpan objek user lengkap
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadStoredData();
    }, []);
    const loadStoredData = async () => {
        try {
            const token = await SecureStore.getItemAsync('userToken');
            const role = await SecureStore.getItemAsync('userRole');
            const userJson = await SecureStore.getItemAsync('userData');
            
            if (token) {
                setUserToken(token);
                setUserRole(role);
                if (userJson) setUserData(JSON.parse(userJson)); 
            }
        } catch (e) {
            console.log("Gagal memuat data auth", e);
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Fungsi Register untuk mengirim data ke backend
     */
    const register = async (name, username, email, password, address, phone) => {
        try {
            const res = await api.post('/auth/register', { 
                name, 
                username, 
                email, 
                password, 
                address, 
                phone 
            });
            
            if (res.data) {
                return true; // Berhasil, beri tahu UI untuk lanjut
            }
        } catch (error) {
            console.log("Register Error:", error.response?.data || error.message);
            Alert.alert(
                "Gagal Registrasi", 
                error.response?.data?.message || "Terjadi kesalahan pada server."
            );
            return false; // Gagal, beri tahu UI untuk stop loading
        }
    };

    /**
     * Fungsi Login untuk menyimpan token dan data user
     */
    const login = async (token, role, user) => {
        try {
            setUserToken(token);
            setUserRole(role);
            setUserData(user);

            // Simpan ke SecureStore agar tetap login saat aplikasi ditutup
            await SecureStore.setItemAsync('userToken', token);
            await SecureStore.setItemAsync('userRole', role);
            await SecureStore.setItemAsync('userData', JSON.stringify(user));
        } catch (e) {
            console.log("Gagal menyimpan data login", e);
        }
    };

    /**
     * Fungsi Logout untuk membersihkan semua data
     */
    const logout = async () => {
        try {
            setUserToken(null);
            setUserRole(null);
            setUserData(null);

            await SecureStore.deleteItemAsync('userToken');
            await SecureStore.deleteItemAsync('userRole');
            await SecureStore.deleteItemAsync('userData');
        } catch (e) {
            console.log("Gagal menghapus data login", e);
        }
    };

    return (
        <AuthContext.Provider value={{ 
            login, 
            logout, 
            register, 
            userToken, 
            userRole, 
            userData, 
            isLoading 
        }}>
            {children}
        </AuthContext.Provider>
    );
};