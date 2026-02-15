import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    FlatList, 
    StyleSheet, 
    ActivityIndicator, 
    TouchableOpacity, 
    Alert,
    Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';
import { ChevronLeft, User, Mail, ShieldCheck, Trash2, UserCog, Plus } from 'lucide-react-native';

const ManageUsersScreen = ({ navigation }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Refresh data setiap kali admin kembali ke layar ini [cite: 2025-06-27]
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            fetchUsers();
        });
        return unsubscribe;
    }, [navigation]);

    const fetchUsers = async () => {
        try {
            // Memanggil endpoint backend yang baru kita buat [cite: 2025-06-27]
            const res = await api.get('/users'); 
            setUsers(res.data.data || []);
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Gagal mengambil daftar pengguna.");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = (id, name) => {
        Alert.alert(
            "Hapus Pengguna",
            `Apakah Anda yakin ingin menghapus akun ${name}?`,
            [
                { text: "Batal", style: "cancel" },
                { 
                    text: "Hapus", 
                    style: "destructive", 
                    onPress: async () => {
                        try {
                            await api.delete(`/users/${id}`);
                            setUsers(users.filter(u => u._id !== id));
                            Alert.alert("Sukses", "Pengguna berhasil dihapus.");
                        } catch (e) {
                            Alert.alert("Gagal", e.response?.data?.message || "Gagal menghapus user.");
                        }
                    } 
                }
            ]
        );
    };

    const renderUserItem = ({ item }) => (
        <View style={styles.userCard}>
            <View style={styles.avatarBox}>
                <User color={colors.secondaryBlue} size={24} />
            </View>
            <View style={styles.userInfo}>
                <Text style={styles.userName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.emailRow}>
                    <Mail size={12} color={colors.textGray} />
                    <Text style={styles.userEmail} numberOfLines={1}>{item.email}</Text>
                </View>
                <View style={[
                    styles.roleBadge, 
                    { backgroundColor: item.role === 'admin' ? colors.primaryRed : colors.secondaryBlue }
                ]}>
                    <Text style={styles.roleText}>{item.role}</Text>
                </View>
            </View>
            <View style={styles.actionRow}>
                <TouchableOpacity 
                    style={styles.actionBtn} 
                    onPress={() => navigation.navigate('UserForm', { editUser: item })}
                >
                    <UserCog color={colors.secondaryBlue} size={20} />
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.actionBtn, {backgroundColor: '#FFE5E5'}]} 
                    onPress={() => handleDeleteUser(item._id, item.name)}
                >
                    <Trash2 color={colors.primaryRed} size={20} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color={colors.textBlack} size={28} />
                </TouchableOpacity>
                <View style={{ flex: 1, marginLeft: 15 }}>
                    <Text style={styles.headerTitle}>Kelola User</Text>
                    <Text style={styles.headerSub}>{users.length} Total Pengguna</Text>
                </View>
                <TouchableOpacity 
                    style={styles.addBtn} 
                    onPress={() => navigation.navigate('UserForm')}
                >
                    <Plus color="#FFF" size={20} />
                </TouchableOpacity>
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primaryRed} />
                </View>
            ) : (
                <FlatList
                    data={users}
                    keyExtractor={(item) => item._id}
                    renderItem={renderUserItem}
                    contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.center}>
                            <Text style={{ color: colors.textGray }}>Belum ada user terdaftar.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    header: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingHorizontal: 20, 
        paddingVertical: 15, 
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: colors.lightGray 
    },
    headerTitle: { fontSize: 22, fontWeight: '800', color: colors.textBlack },
    headerSub: { fontSize: 12, color: colors.textGray, fontWeight: '600' },
    addBtn: { 
        backgroundColor: colors.primaryRed, 
        padding: 8, 
        borderRadius: 12,
        elevation: 2 
    },
    userCard: { 
        flexDirection: 'row', 
        backgroundColor: '#FFF', 
        padding: 15, 
        borderRadius: 20, 
        marginBottom: 15, 
        alignItems: 'center', 
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10
    },
    avatarBox: { 
        width: 50, 
        height: 50, 
        borderRadius: 25, 
        backgroundColor: colors.lightGray, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    userInfo: { flex: 1, marginLeft: 15 },
    userName: { fontSize: 16, fontWeight: '800', color: colors.textBlack },
    emailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    userEmail: { fontSize: 12, color: colors.textGray, marginLeft: 5 },
    roleBadge: { 
        alignSelf: 'flex-start', 
        paddingHorizontal: 10, 
        paddingVertical: 4, 
        borderRadius: 10, 
        marginTop: 8 
    },
    roleText: { color: '#FFF', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
    actionRow: { flexDirection: 'row' },
    actionBtn: { 
        padding: 10, 
        backgroundColor: colors.lightGray, 
        borderRadius: 12, 
        marginLeft: 8 
    },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 }
});

export default ManageUsersScreen;