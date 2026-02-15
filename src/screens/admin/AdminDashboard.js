import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    ScrollView, 
    Dimensions, 
    ActivityIndicator 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';
import { 
    PlusCircle, 
    LayoutGrid, 
    Users, 
    ChefHat, 
    TrendingUp, 
    Settings 
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const AdminDashboard = ({ navigation }) => {
    const [counts, setCounts] = useState({ recipes: 0, users: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Refresh statistik setiap kali screen mendapatkan fokus [cite: 2025-06-27]
        const unsubscribe = navigation.addListener('focus', () => {
            fetchStats();
        });
        return unsubscribe;
    }, [navigation]);

    const fetchStats = async () => {
        try {
            // Mengambil data resep dan user secara bersamaan [cite: 2025-06-27]
            const [recipeRes, userRes] = await Promise.all([
                api.get('/recipes'),
                api.get('/users') // Memanggil endpoint manajemen user baru [cite: 2025-06-27]
            ]);

            setCounts({
                recipes: recipeRes.data.length,
                users: userRes.data.data.length // Mengambil total user dari database [cite: 2025-06-27]
            });
        } catch (err) {
            console.error("Gagal mengambil statistik:", err);
        } finally {
            setLoading(false);
        }
    };

    const stats = [
        { id: 1, label: 'Resep', count: counts.recipes.toString(), Icon: ChefHat, color: colors.primaryRed },
        { id: 2, label: 'User', count: counts.users.toString(), Icon: Users, color: colors.secondaryBlue },
    ];

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
                
                {/* Header Dashboard */}
                <View style={styles.header}>
                    <Text style={styles.greeting}>Panel Kendali</Text>
                    <Text style={globalStyles.headerText}>Admin Dashboard</Text>
                </View>

                {/* Quick Stats Cards */}
                <View style={styles.statsRow}>
                    {loading ? (
                        <ActivityIndicator color={colors.primaryRed} style={{ flex: 1 }} />
                    ) : (
                        stats.map((item) => (
                            <View key={item.id} style={styles.statCard}>
                                <View style={[styles.iconCircle, { backgroundColor: item.color + '15' }]}>
                                    <item.Icon color={item.color} size={24} />
                                </View>
                                <Text style={styles.statCount}>{item.count}</Text>
                                <Text style={styles.statLabel}>{item.label}</Text>
                            </View>
                        ))
                    )}
                </View>

                {/* Management Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Pengelolaan Utama</Text>
                </View>
                
                <View style={styles.menuGrid}>
                    <TouchableOpacity 
                        style={styles.menuItem} 
                        onPress={() => navigation.navigate('RecipeForm')}
                    >
                        <View style={[styles.menuIconBox, { backgroundColor: colors.primaryRed }]}>
                            <PlusCircle color="#FFF" size={28} />
                        </View>
                        <Text style={styles.menuText}>Tambah Resep</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.menuItem} 
                        onPress={() => navigation.navigate('ManageRecipes')}
                    >
                        <View style={[styles.menuIconBox, { backgroundColor: colors.secondaryBlue }]}>
                            <LayoutGrid color="#FFF" size={28} />
                        </View>
                        <Text style={styles.menuText}>Kelola Menu</Text>
                    </TouchableOpacity>

                    {/* Tombol Kelola User Terhubung ke Database [cite: 2025-06-27] */}
                    <TouchableOpacity 
                        style={styles.menuItem} 
                        onPress={() => navigation.navigate('ManageUsers')}
                    >
                        <View style={[styles.menuIconBox, { backgroundColor: '#FFB703' }]}>
                            <Users color="#FFF" size={28} />
                        </View>
                        <Text style={styles.menuText}>Kelola User</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.menuItem} 
                        onPress={() => {}}
                    >
                        <View style={[styles.menuIconBox, { backgroundColor: '#8D99AE' }]}>
                            <Settings color="#FFF" size={28} />
                        </View>
                        <Text style={styles.menuText}>Pengaturan</Text>
                    </TouchableOpacity>
                </View>

                {/* Activity Insight Card */}
                <View style={styles.insightCard}>
                    <View style={styles.insightIconWrapper}>
                        <TrendingUp color={colors.primaryRed} size={20} />
                    </View>
                    <View style={styles.insightTextWrapper}>
                        <Text style={styles.insightText}>
                            Sistem terpantau normal. {counts.recipes} resep dan {counts.users} pengguna aktif.
                        </Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 25, paddingBottom: 120 },
    header: { marginBottom: 30 },
    greeting: { fontSize: 16, color: colors.textGray, fontWeight: '600' },
    
    statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
    statCard: { 
        backgroundColor: '#FFF', 
        width: (width - 70) / 2, 
        padding: 20, 
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 5,
        alignItems: 'center'
    },
    iconCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
    statCount: { fontSize: 22, fontWeight: '900', color: colors.textBlack },
    statLabel: { fontSize: 12, color: colors.textGray, fontWeight: '600', marginTop: 2 },

    sectionHeader: { marginBottom: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.textBlack },
    
    menuGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    menuItem: { 
        backgroundColor: '#FFF', 
        width: (width - 70) / 2, 
        padding: 20, 
        borderRadius: 24, 
        marginBottom: 20,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3
    },
    menuIconBox: { width: 60, height: 60, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    menuText: { fontSize: 14, fontWeight: '700', color: colors.textBlack },

    insightCard: { 
        backgroundColor: colors.lightGray, 
        padding: 20, 
        borderRadius: 20, 
        flexDirection: 'row', 
        alignItems: 'center',
        marginTop: 10
    },
    insightIconWrapper: { marginRight: 15 },
    insightTextWrapper: { flex: 1 },
    insightText: { fontSize: 13, color: colors.secondaryBlue, lineHeight: 18, fontWeight: '500' }
});

export default AdminDashboard;