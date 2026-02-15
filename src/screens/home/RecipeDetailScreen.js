import React, { useState, useEffect, useContext } from 'react';
import { 
    View, 
    Text, 
    ScrollView, 
    TouchableOpacity, 
    StyleSheet, 
    Dimensions, 
    ActivityIndicator, 
    Alert 
} from 'react-native';
// PERBAIKAN: Gunakan SafeAreaView dari library terbaru
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { Clock, Users, Flame, ChevronLeft, Edit3, Trash2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const RecipeDetailScreen = ({ route, navigation }) => {
    const { recipeId } = route.params; 
    const { userRole } = useContext(AuthContext);
    
    const [recipeData, setRecipeData] = useState(null);
    const [detailData, setDetailData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('ingredients');

    const player = useVideoPlayer(recipeData?.videoUrl, (p) => {
        p.loop = true;
        p.play();
    });

    useEffect(() => {
        fetchRecipeDetail();
    }, []);

    const fetchRecipeDetail = async () => {
        try {
            const res = await api.get(`/recipes/${recipeId}`);
            // Sinkronisasi dengan struktur objek backend [cite: 2025-06-27]
            setRecipeData(res.data.recipe); 
            setDetailData(res.data.detail);
        } catch (err) {
            console.error("Fetch Error:", err);
            Alert.alert("Error", "Gagal mengambil data dari server.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = () => {
        Alert.alert(
            "Hapus Resep",
            "Apakah Anda yakin ingin menghapus resep ini?",
            [
                { text: "Batal", style: "cancel" },
                { 
                    text: "Hapus", 
                    style: "destructive", 
                    onPress: async () => {
                        try {
                            await api.delete(`/recipes/${recipeId}`);
                            navigation.goBack();
                        } catch (e) {
                            Alert.alert("Gagal", "Tidak dapat menghapus resep.");
                        }
                    } 
                }
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={colors.primaryRed} />
            </View>
        );
    }

    return (
        // Menggunakan SafeAreaView dengan edges sesuai kebutuhan layout video
        <SafeAreaView style={globalStyles.safeArea} edges={['bottom', 'left', 'right']}>
            {/* VIDEO SECTION */}
            <View style={styles.videoContainer}>
                <VideoView
                    style={styles.video}
                    player={player}
                    nativeControls={true}
                    fullscreenOptions={{ variant: 'allow' }}
                />
                
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFF" size={24} />
                </TouchableOpacity>

                {userRole === 'admin' && (
                    <View style={styles.adminOverlay}>
                        <TouchableOpacity 
                            style={styles.adminIconBtn}
                            onPress={() => navigation.navigate('RecipeForm', { 
                                editRecipe: recipeData, 
                                editDetail: detailData 
                            })}
                        >
                            <Edit3 color="#FFF" size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[styles.adminIconBtn, {backgroundColor: colors.primaryRed}]}
                            onPress={handleDelete}
                        >
                            <Trash2 color="#FFF" size={20} />
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.infoSection}>
                    <Text style={styles.categoryBadge}>{recipeData?.categoryId?.name || 'Kategori'}</Text>
                    <Text style={styles.title}>{recipeData?.title}</Text>
                    
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Clock size={18} color={colors.primaryRed} />
                            <Text style={styles.statText}>{detailData?.cookingTime || '30 Mnt'}</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Users size={18} color={colors.primaryRed} />
                            <Text style={styles.statText}>{detailData?.portion || '2'} Porsi</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Flame size={18} color={colors.primaryRed} />
                            <Text style={styles.statText}>Easy</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.tabContainer}>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'ingredients' && styles.activeTab]} 
                        onPress={() => setActiveTab('ingredients')}
                    >
                        <Text style={[styles.tabText, activeTab === 'ingredients' && styles.activeTabText]}>Bahan-Bahan</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'instructions' && styles.activeTab]} 
                        onPress={() => setActiveTab('instructions')}
                    >
                        <Text style={[styles.tabText, activeTab === 'instructions' && styles.activeTabText]}>Cara Masak</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.tabContentContainer}>
                    {activeTab === 'ingredients' ? (
                        detailData?.ingredients?.map((item, index) => (
                            <View key={index} style={styles.ingredientItem}>
                                <View style={styles.bullet} />
                                <Text style={styles.contentText}>{item}</Text>
                            </View>
                        ))
                    ) : (
                        detailData?.instructions?.map((step, index) => (
                            <View key={index} style={styles.instructionStep}>
                                <View style={styles.stepNumber}>
                                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                                </View>
                                <View style={styles.stepTextWrapper}>
                                    <Text style={styles.contentText}>{step}</Text>
                                </View>
                            </View>
                        ))
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    videoContainer: { width: width, height: 280, backgroundColor: '#000' },
    video: { width: '100%', height: '100%' },
    backButton: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 12 },
    adminOverlay: { position: 'absolute', top: 50, right: 20, flexDirection: 'row' },
    adminIconBtn: { backgroundColor: colors.secondaryBlue, padding: 10, borderRadius: 12, marginLeft: 10 },
    
    scrollContent: { paddingBottom: 50 },
    infoSection: { padding: 25 },
    categoryBadge: { color: colors.primaryRed, fontWeight: '800', fontSize: 12, textTransform: 'uppercase', marginBottom: 8 },
    title: { fontSize: 28, fontWeight: '900', color: colors.textBlack, letterSpacing: -0.5 },
    
    statsRow: { flexDirection: 'row', marginTop: 20, justifyContent: 'space-between' },
    statItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.lightGray, padding: 10, borderRadius: 15, width: '31%', justifyContent: 'center' },
    statText: { marginLeft: 6, fontSize: 11, fontWeight: '700', color: colors.textBlack },
    
    tabContainer: { flexDirection: 'row', paddingHorizontal: 25, marginTop: 10 },
    tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: colors.lightGray },
    activeTab: { borderBottomColor: colors.primaryRed },
    tabText: { fontSize: 16, fontWeight: '600', color: colors.textGray },
    activeTabText: { color: colors.primaryRed },

    tabContentContainer: { paddingHorizontal: 25, marginTop: 25 },
    ingredientItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
    bullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primaryRed, marginRight: 15 },
    
    instructionStep: { flexDirection: 'row', marginBottom: 25 },
    stepNumber: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.secondaryBlue, justifyContent: 'center', alignItems: 'center', marginRight: 15, marginTop: 2 },
    stepNumberText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
    stepTextWrapper: { flex: 1 },
    contentText: { fontSize: 16, color: colors.textBlack, lineHeight: 26 }
});

export default RecipeDetailScreen;