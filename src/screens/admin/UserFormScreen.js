import React, { useState } from 'react';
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
import api from '../../services/api';
import { ChevronLeft, Save, User, Mail, Phone, MapPin, Lock } from 'lucide-react-native';

const UserFormScreen = ({ route, navigation }) => {
    const { editUser } = route.params || {};
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: editUser?.name || '',
        username: editUser?.username || '',
        email: editUser?.email || '',
        password: '', // Kosongkan saat edit untuk keamanan
        role: editUser?.role || 'user',
        phone: editUser?.phone || '',
        address: editUser?.address || ''
    });

    const handleSave = async () => {
        if (!formData.name || !formData.email || (!editUser && !formData.password)) {
            return Alert.alert("Ups!", "Nama, Email, dan Password wajib diisi.");
        }

        setLoading(true);
        try {
            if (editUser) {
                // UPDATE USER [cite: 2025-06-27]
                await api.put(`/users/${editUser._id}`, formData);
                Alert.alert("Sukses", "Data pengguna berhasil diperbarui.");
            } else {
                // CREATE USER [cite: 2025-06-27]
                await api.post('/users', formData);
                Alert.alert("Sukses", "Pengguna baru berhasil dibuat.");
            }
            navigation.goBack();
        } catch (err) {
            Alert.alert("Gagal", err.response?.data?.message || "Terjadi kesalahan server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color={colors.textBlack} size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{editUser ? 'Edit User' : 'Tambah User'}</Text>
                <TouchableOpacity onPress={handleSave} disabled={loading}>
                    {loading ? <ActivityIndicator color={colors.primaryRed} /> : <Save color={colors.primaryRed} size={24} />}
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <Text style={globalStyles.inputLabel}>Nama Lengkap</Text>
                <TextInput 
                    style={globalStyles.authInput} 
                    value={formData.name} 
                    onChangeText={(v) => setFormData({...formData, name: v})}
                    placeholder="Masukkan nama lengkap"
                />

                <Text style={globalStyles.inputLabel}>Username</Text>
                <TextInput 
                    style={globalStyles.authInput} 
                    value={formData.username} 
                    onChangeText={(v) => setFormData({...formData, username: v})}
                    autoCapitalize="none"
                    placeholder="Pilih username"
                />

                <Text style={globalStyles.inputLabel}>Email</Text>
                <TextInput 
                    style={globalStyles.authInput} 
                    value={formData.email} 
                    onChangeText={(v) => setFormData({...formData, email: v})}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholder="nama@email.com"
                />

                {!editUser && (
                    <>
                        <Text style={globalStyles.inputLabel}>Password</Text>
                        <TextInput 
                            style={globalStyles.authInput} 
                            secureTextEntry 
                            onChangeText={(v) => setFormData({...formData, password: v})}
                            placeholder="Buat password aman"
                        />
                    </>
                )}

                <Text style={globalStyles.inputLabel}>Pilih Role</Text>
                <View style={styles.roleContainer}>
                    {['user', 'admin'].map((r) => (
                        <TouchableOpacity 
                            key={r} 
                            style={[styles.roleChip, formData.role === r && styles.roleChipActive]}
                            onPress={() => setFormData({...formData, role: r})}
                        >
                            <Text style={[styles.roleChipText, formData.role === r && styles.roleChipTextActive]}>
                                {r.toUpperCase()}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={globalStyles.inputLabel}>Nomor Telepon</Text>
                <TextInput 
                    style={globalStyles.authInput} 
                    value={formData.phone} 
                    onChangeText={(v) => setFormData({...formData, phone: v})}
                    keyboardType="phone-pad"
                    placeholder="0812..."
                />

                <Text style={globalStyles.inputLabel}>Alamat</Text>
                <TextInput 
                    style={[globalStyles.authInput, { height: 100, textAlignVertical: 'top' }]} 
                    value={formData.address} 
                    onChangeText={(v) => setFormData({...formData, address: v})}
                    multiline
                    placeholder="Alamat lengkap"
                />

                <TouchableOpacity style={[globalStyles.mainButton, { marginTop: 30, marginBottom: 50 }]} onPress={handleSave}>
                    <Text style={globalStyles.buttonText}>{editUser ? 'Simpan Perubahan' : 'Buat User'}</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: colors.lightGray },
    headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textBlack },
    container: { padding: 25 },
    roleContainer: { flexDirection: 'row', marginBottom: 20 },
    roleChip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 15, backgroundColor: colors.lightGray, marginRight: 10 },
    roleChipActive: { backgroundColor: colors.secondaryBlue },
    roleChipText: { fontSize: 12, fontWeight: '700', color: colors.textBlack },
    roleChipTextActive: { color: '#FFF' }
});

export default UserFormScreen;