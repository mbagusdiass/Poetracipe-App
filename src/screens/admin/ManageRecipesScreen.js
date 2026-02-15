import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    FlatList, 
    Image, 
    TouchableOpacity, 
    StyleSheet, 
    ActivityIndicator, 
    Alert,
    Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';
import { ChevronLeft, Edit3, Trash2, Plus, Clock, Users } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ManageRecipesScreen = ({ navigation }) => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    // Gunakan useFocusEffect agar data refresh setiap kali admin kembali ke sini
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadRecipes();
        });
        return unsubscribe;
    }, [navigation]);

    const loadRecipes = async () => {
        try {
            const res = await api.get('/recipes');
            setRecipes(res.data);
        } catch (err) {
            Alert.alert("Error", "Gagal memuat resep.");
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = (id) => {
        Alert.alert("Hapus Resep?", "Data yang dihapus tidak bisa dikembalikan.", [
            { text: "Batal", style: "cancel" },
            { text: "Hapus", style: "destructive", onPress: () => deleteRecipe(id) }
        ]);
    };

    const deleteRecipe = async (id) => {
        try {
            await api.delete(`/recipes/${id}`);
            setRecipes(recipes.filter(r => r._id !== id));
            Alert.alert("Sukses", "Resep berhasil dihapus.");
        } catch (err) {
            Alert.alert("Gagal", "Resep gagal dihapus.");
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.recipeItem}>
            <Image 
                source={{ uri: item.thumbnail || 'https://via.placeholder.com/150' }} 
                style={styles.thumb} 
            />
            <View style={styles.recipeDetails}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.catText}>{item.categoryId?.name || 'Umum'}</Text>
                
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Clock size={12} color={colors.textGray} />
                        <Text style={styles.statText}>{item.detail?.cookingTime || '30m'}</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Users size={12} color={colors.textGray} />
                        <Text style={styles.statText}>{item.detail?.portion || '2'} Porsi</Text>
                    </View>
                </View>
            </View>
            
            <View style={styles.actionColumn}>
                <TouchableOpacity 
                    style={styles.editBtn} 
                    onPress={() => navigation.navigate('RecipeForm', { editData: item })}
                >
                    <Edit3 color={colors.secondaryBlue} size={18} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.delBtn} onPress={() => confirmDelete(item._id)}>
                    <Trash2 color={colors.primaryRed} size={18} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            {/* Header dengan Tombol Tambah */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={colors.textBlack} size={28} />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>Kelola Menu</Text>
                    <Text style={styles.headerSub}>{recipes.length} Total Resep</Text>
                </View>
                {/* Tombol Tambah di Pojok Kanan Atas [cite: 2025-06-27] */}
                <TouchableOpacity 
                    style={styles.addBtnHeader} 
                    onPress={() => navigation.navigate('RecipeForm')}
                >
                    <Plus color="#FFF" size={20} />
                    <Text style={styles.addBtnText}>Baru</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View style={styles.centerLoader}>
                    <ActivityIndicator color={colors.primaryRed} size="large" />
                </View>
            ) : (
                <FlatList
                    data={recipes}
                    keyExtractor={(item) => item._id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyBox}>
                            <Text style={styles.emptyText}>Belum ada resep. Tambahkan yang pertama!</Text>
                        </View>
                    }
                />
            )}

            {/* Floating Action Button (Opsional untuk akses cepat tambah) */}
            <TouchableOpacity 
                style={styles.fab} 
                onPress={() => navigation.navigate('RecipeForm')}
                activeOpacity={0.8}
            >
                <Plus color="#FFF" size={30} />
            </TouchableOpacity>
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
    backBtn: { marginRight: 15 },
    headerTitle: { fontSize: 22, fontWeight: '800', color: colors.textBlack },
    headerSub: { fontSize: 12, color: colors.textGray, fontWeight: '600' },
    addBtnHeader: { 
        backgroundColor: colors.primaryRed, 
        flexDirection: 'row', 
        paddingHorizontal: 12, 
        paddingVertical: 8, 
        borderRadius: 12,
        alignItems: 'center'
    },
    addBtnText: { color: '#FFF', fontWeight: 'bold', marginLeft: 4, fontSize: 14 },
    
    listContent: { padding: 20, paddingBottom: 100 },
    recipeItem: { 
        flexDirection: 'row', 
        backgroundColor: '#FFF', 
        padding: 12, 
        borderRadius: 20, 
        marginBottom: 15, 
        alignItems: 'center', 
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10
    },
    thumb: { width: 80, height: 80, borderRadius: 15 },
    recipeDetails: { flex: 1, marginLeft: 15, justifyContent: 'center' },
    title: { fontSize: 16, fontWeight: '800', color: colors.textBlack },
    catText: { fontSize: 12, color: colors.primaryRed, fontWeight: '700', marginTop: 2 },
    statsRow: { flexDirection: 'row', marginTop: 8 },
    statItem: { flexDirection: 'row', alignItems: 'center', marginRight: 12 },
    statText: { fontSize: 11, color: colors.textGray, marginLeft: 4, fontWeight: '600' },
    
    actionColumn: { justifyContent: 'space-between', height: 80 },
    editBtn: { padding: 8, backgroundColor: colors.lightGray, borderRadius: 10 },
    delBtn: { padding: 8, backgroundColor: '#FFE5E5', borderRadius: 10 },
    
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        backgroundColor: colors.primaryRed,
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 5
    },
    centerLoader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyBox: { alignItems: 'center', marginTop: 50 },
    emptyText: { color: colors.textGray, fontWeight: '500' }
});

export default ManageRecipesScreen;