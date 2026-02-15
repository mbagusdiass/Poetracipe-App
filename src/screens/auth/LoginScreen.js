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
// Menggunakan SafeAreaView dari library terbaru untuk menghindari deprecation
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext'; 
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';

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
                login(res.data.token, res.data.user.role);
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
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.illustrationSection}>
                        <Image 
                            source={{ uri: 'https://img.freepik.com/free-vector/chef-concept-illustration_114360-3103.jpg' }} 
                            style={styles.image}
                            resizeMode="contain"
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

                        {/* Menghilangkan spasi antar komponen di luar tag Text */}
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
    illustrationSection: { height: 280, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
    image: { width: '80%', height: '80%' },
    formSection: { paddingHorizontal: 30 },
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