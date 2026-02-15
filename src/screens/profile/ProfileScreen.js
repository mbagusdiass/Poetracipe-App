import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import { LogOut, User as UserIcon, Mail, MapPin, ChevronRight, Phone } from 'lucide-react-native';

const ProfileScreen = () => {
    const { logout, userRole, userData } = useContext(AuthContext); // Ambil userData

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header Profile */}
                <View style={styles.headerProfile}>
                    <View style={styles.avatarCircle}>
                        <UserIcon color="#fff" size={50} />
                    </View>
                    <Text style={styles.userName}>{userData?.name || 'Chef Poetra'}</Text>
                    
                    <View style={[
                        styles.roleBadge, 
                        { backgroundColor: userRole === 'admin' ? colors.primaryRed : colors.secondaryBlue }
                    ]}>
                        <Text style={styles.roleText}>{userRole}</Text>
                    </View>
                </View>

                {/* Info & Settings List */}
                <View style={styles.infoContainer}>
                    <Text style={styles.sectionTitle}>Informasi Akun</Text>
                    
                    <View style={styles.infoItem}>
                        <View style={styles.iconBox}>
                            <Mail color={colors.secondaryBlue} size={20} />
                        </View>
                        <View style={styles.textWrapper}>
                            <Text style={styles.infoLabel}>Email</Text>
                            <Text style={styles.infoValue}>{userData?.email || '-'}</Text>
                        </View>
                    </View>

                    <View style={styles.infoItem}>
                        <View style={styles.iconBox}>
                            <Phone color={colors.secondaryBlue} size={20} />
                        </View>
                        <View style={styles.textWrapper}>
                            <Text style={styles.infoLabel}>Telepon</Text>
                            <Text style={styles.infoValue}>{userData?.phone || '-'}</Text>
                        </View>
                    </View>

                    <View style={styles.infoItem}>
                        <View style={styles.iconBox}>
                            <MapPin color={colors.secondaryBlue} size={20} />
                        </View>
                        <View style={styles.textWrapper}>
                            <Text style={styles.infoLabel}>Alamat</Text>
                            <Text style={styles.infoValue}>{userData?.address || 'Jakarta, Indonesia'}</Text>
                        </View>
                    </View>

                    <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Pengaturan</Text>
                    
                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.iconBox}>
                            <UserIcon color={colors.secondaryBlue} size={20} />
                        </View>
                        <Text style={styles.menuText}>Ubah Profil</Text>
                        <ChevronRight color={colors.textGray} size={20} />
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.logoutButton} 
                        onPress={logout}
                    >
                        <LogOut color="#fff" size={20} style={styles.logoutIcon} />
                        <Text style={globalStyles.buttonText}>Keluar Akun</Text>
                    </TouchableOpacity>

                    <View style={styles.footerVersion}>
                        <Text style={styles.versionText}>Poetracipe v1.0.0</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    headerProfile: { 
        alignItems: 'center', 
        paddingVertical: 40, 
        backgroundColor: colors.lightGray + '50',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30
    },
    avatarCircle: { 
        width: 100, 
        height: 100, 
        borderRadius: 50, 
        backgroundColor: colors.secondaryBlue, 
        justifyContent: 'center', 
        alignItems: 'center',
        marginBottom: 15,
        elevation: 10,
        shadowColor: colors.secondaryBlue,
        shadowOpacity: 0.3,
        shadowRadius: 10
    },
    userName: { fontSize: 24, fontWeight: '900', color: colors.textBlack },
    roleBadge: { 
        paddingHorizontal: 15, 
        paddingVertical: 5, 
        borderRadius: 20, 
        marginTop: 10 
    },
    roleText: { color: '#fff', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
    
    infoContainer: { padding: 25 },
    sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.textGray, marginBottom: 20, textTransform: 'uppercase', letterSpacing: 1 },
    
    infoItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    iconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.lightGray, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    textWrapper: { flex: 1 },
    infoLabel: { fontSize: 12, color: colors.textGray, fontWeight: '600' },
    infoValue: { fontSize: 16, color: colors.textBlack, fontWeight: '700' },

    menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.lightGray + '30', padding: 15, borderRadius: 16, marginBottom: 15 },
    menuText: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.textBlack },

    logoutButton: { 
        backgroundColor: colors.primaryRed, 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        marginTop: 30,
        elevation: 5
    },
    logoutIcon: { marginRight: 10 },
    footerVersion: { alignItems: 'center', marginTop: 40, marginBottom: 20 },
    versionText: { color: colors.textGray, fontSize: 12, fontWeight: '600' }
});

export default ProfileScreen;