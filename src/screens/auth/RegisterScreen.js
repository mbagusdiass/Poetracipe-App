import React, { useState, useContext } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    ScrollView, 
    StyleSheet, 
    Alert,
    ActivityIndicator 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import { AuthContext } from '../../context/AuthContext';
import { User, Mail, Lock, Phone, MapPin, ChevronLeft } from 'lucide-react-native';

const RegisterScreen = ({ navigation }) => {
    const { register } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const handleRegister = async () => {
        if (!name || !email || !password || !username) {
            return Alert.alert("Error", "Mohon lengkapi data wajib.");
        }
        
        setLoading(true);
        const success = await register(name, username, email, password, address, phone);
        setLoading(false);
        
        if (success) {
            Alert.alert("Sukses", "Registrasi berhasil! Silakan login.");
            navigation.navigate('Login');
        }
    };

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={colors.textBlack} size={28} />
                </TouchableOpacity>

                <Text style={globalStyles.headerText}>Daftar Akun</Text>
                <Text style={styles.subTitle}>Mulai petualangan kulinermu bersama Poetracipe.</Text>

                <View style={styles.form}>
                    <Text style={globalStyles.inputLabel}>Nama Lengkap</Text>
                    <TextInput style={globalStyles.authInput} placeholder="Chef Juna" value={name} onChangeText={setName} />

                    <Text style={globalStyles.inputLabel}>Username</Text>
                    <TextInput style={globalStyles.authInput} placeholder="chef_juna" autoCapitalize="none" value={username} onChangeText={setUsername} />

                    <Text style={globalStyles.inputLabel}>Email</Text>
                    <TextInput style={globalStyles.authInput} placeholder="juna@email.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

                    <Text style={globalStyles.inputLabel}>Password</Text>
                    <TextInput style={globalStyles.authInput} placeholder="******" secureTextEntry value={password} onChangeText={setPassword} />

                    <Text style={globalStyles.inputLabel}>Nomor Telepon</Text>
                    <TextInput style={globalStyles.authInput} placeholder="08123456789" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

                    <Text style={globalStyles.inputLabel}>Alamat</Text>
                    <TextInput style={[globalStyles.authInput, { height: 80 }]} placeholder="Jakarta, Indonesia" multiline value={address} onChangeText={setAddress} />

                    <TouchableOpacity 
                        style={[globalStyles.mainButton, { marginTop: 20 }]} 
                        onPress={handleRegister}
                        disabled={loading}
                    >
                        {loading ? <ActivityIndicator color="#FFF" /> : <Text style={globalStyles.buttonText}>Daftar Sekarang</Text>}
                    </TouchableOpacity>

                    <View style={styles.footer}>
                        <Text style={{ color: colors.textGray }}>Sudah punya akun? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={{ color: colors.primaryRed, fontWeight: 'bold' }}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 25 },
    backBtn: { marginBottom: 20 },
    subTitle: { color: colors.textGray, fontSize: 14, marginBottom: 30, lineHeight: 20 },
    form: { width: '100%' },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30, marginBottom: 50 }
});

export default RegisterScreen;