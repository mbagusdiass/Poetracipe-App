import React, { useState, useContext } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    Image, 
    ScrollView, 
    StyleSheet, 
    KeyboardAvoidingView, 
    Platform, 
    Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext'; 
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';

// --- CATATAN PENTING ---
// Gantilah background.avif menjadi background.jpg atau background.webp di folder assets kamu!
// React Native standar TIDAK mendukung format .avif secara default.
const BackgroundImg = require('../../../assets/background.jpg'); 

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        if (!email || !password) {
            return Alert.alert("Ups!", "Tolong isi email dan password kamu ya.");
        }

        try {
            const res = await api.post('/auth/login', { email, password });
            
            if (res.data.token) {
                // PERBAIKAN: Menambahkan argumen ke-3 (res.data.user) agar Profil bisa tampil [cite: 2025-06-27]
                login(res.data.token, res.data.user.role, res.data.user);
            }
        } catch (err) {
            console.log(err);
            Alert.alert(
                "Login Gagal", 
                err.response?.data?.message || "Koneksi ke server bermasalah."
            );
        }
    };

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
                style={{ flex: 1 }}
            >
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
                    <View style={styles.illustrationSection}>
                        <Image 
                            source={BackgroundImg}
                            style={styles.image}
                            resizeMode="cover" // Diubah ke cover agar lebih estetis
                        />
                    </View>

                    <View style={styles.formSection}>
                        <Text style={styles.welcomeText}>Login</Text>
                        
                        <Text style={globalStyles.inputLabel}>Email</Text>
                        <TextInput 
                            placeholder="Masukkan email anda" 
                            style={globalStyles.authInput}
                            onChangeText={(text) => setEmail(text)}
                            value={email}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />

                        <Text style={globalStyles.inputLabel}>Password</Text>
                        <TextInput 
                            placeholder="Masukkan password anda" 
                            style={globalStyles.authInput}
                            secureTextEntry
                            onChangeText={(text) => setPassword(text)}
                            value={password}
                        />

                        <TouchableOpacity 
                            style={globalStyles.mainButton} 
                            onPress={handleLogin}
                        >
                            <Text style={globalStyles.buttonText}>Masuk Sekarang</Text>
                        </TouchableOpacity>

                        <View style={styles.footerRow}>
                            <Text style={styles.footerTextNormal}>Belum punya akun?</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                                <Text style={styles.footerTextBold}>Sign Up</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    illustrationSection: { 
        width: '100%',
        height: 250, // Memberikan tinggi tetap
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: colors.lightGray, // Fallback jika gambar gagal muat
        overflow: 'hidden'
    },
    image: { 
        width: '100%', 
        height: '100%' 
    },
    formSection: { paddingHorizontal: 30, marginTop: 20 },
    welcomeText: { fontSize: 32, fontWeight: '900', color: colors.textBlack, marginBottom: 25 },
    footerRow: { 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center', 
        marginTop: 25,
        marginBottom: 40 
    },
    footerTextNormal: { color: colors.textGray, fontSize: 14, marginRight: 5 },
    footerTextBold: { color: colors.primaryRed, fontWeight: '700', fontSize: 14 }
});

export default LoginScreen;