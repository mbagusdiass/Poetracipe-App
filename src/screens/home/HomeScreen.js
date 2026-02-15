import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';
import { Play, Clock, Users, Flame } from 'lucide-react-native';

const HomeScreen = ({ navigation }) => {
    const [recipes, setRecipes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        try {
            const [recipeRes, catRes] = await Promise.all([
                api.get('/recipes'),
                api.get('/categories')
            ]);
            setRecipes(recipeRes.data);
            setCategories(catRes.data.data || []); 
        } catch (error) {
            console.error("Gagal mengambil data:", error);
        } finally {
            setLoading(false);
        }
    };

    const renderRecipeCard = ({ item }) => (
        <TouchableOpacity 
            activeOpacity={0.9}
            style={[globalStyles.cardRecipe, { padding: 0, overflow: 'hidden' }]}
            onPress={() => navigation.navigate('RecipeDetail', { recipeId: item._id })}
        >
            <View>
                <Image source={{ uri: item.thumbnail || 'https://via.placeholder.com/300' }} style={styles.cardImage} />
                <View style={styles.badgeKategori}>
                    <Text style={styles.badgeText}>{item.categoryId?.name || 'Umum'}</Text>
                </View>
            </View>

            <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <View style={styles.cardStats}>
                    <View style={styles.statGroup}>
                        <Clock size={14} color={colors.secondaryBlue} />
                        {/* Data dari hasil $lookup detail */}
                        <Text style={styles.statLabelText}>{item.detail?.cookingTime || '30 mnt'}</Text>
                    </View>
                    <View style={styles.statGroup}>
                        <Users size={14} color={colors.secondaryBlue} />
                        <Text style={styles.statLabelText}>
                            {item.detail?.portion ? `${item.detail.portion} Porsi` : '2 Porsi'}
                        </Text>
                    </View>
                    <View style={styles.watchBtn}>
                        <Play size={10} color={colors.primaryRed} fill={colors.primaryRed} />
                        <Text style={styles.watchText}>Tonton</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    if (loading) return <View style={styles.loader}><ActivityIndicator size="large" color={colors.primaryRed} /></View>;

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <FlatList
                data={recipes}
                keyExtractor={(item) => item._id}
                renderItem={renderRecipeCard}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View style={styles.headerContainer}>
                        <View style={styles.headerRow}>
                            <View><Text style={styles.subGreeting}>Halo, Chef!</Text><Text style={globalStyles.headerText}>Poetracipe</Text></View>
                            <View style={styles.iconCircle}><Flame color={colors.primaryRed} size={24} /></View>
                        </View>
                        <Text style={styles.sectionHeader}>Inspirasi Menu</Text>
                        <FlatList
                            horizontal
                            data={categories}
                            keyExtractor={(item) => item._id}
                            renderItem={({ item }) => (
                                <TouchableOpacity style={styles.catItem}>
                                    <View style={styles.catImageWrapper}>
                                        {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.catImage} />}
                                    </View>
                                    <Text style={styles.catLabel} numberOfLines={1}>{item.name}</Text>
                                </TouchableOpacity>
                            )}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.catListContent}
                        />
                        <Text style={styles.populerHeader}>Resep Terpopuler</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
    listContainer: { padding: 20, paddingBottom: 100 },
    headerContainer: { marginBottom: 10 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    subGreeting: { fontSize: 14, color: colors.secondaryBlue, fontWeight: '600' },
    iconCircle: { backgroundColor: colors.lightGray, padding: 10, borderRadius: 15 },
    sectionHeader: { fontSize: 18, fontWeight: '800', marginTop: 20, color: colors.textBlack },
    populerHeader: { fontSize: 18, fontWeight: '800', marginTop: 25, color: colors.textBlack },
    catListContent: { paddingVertical: 15 },
    catItem: { marginRight: 20, alignItems: 'center', width: 70 },
    catImageWrapper: { width: 70, height: 70, borderRadius: 20, backgroundColor: colors.lightGray, overflow: 'hidden', elevation: 3 },
    catImage: { width: '100%', height: '100%' },
    catLabel: { fontSize: 11, fontWeight: '700', color: colors.secondaryBlue, marginTop: 8, textAlign: 'center' },
    cardImage: { width: '100%', height: 200 },
    badgeKategori: { position: 'absolute', top: 15, left: 15, backgroundColor: colors.primaryRed, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
    cardBody: { padding: 15 },
    cardTitle: { fontSize: 20, fontWeight: '800', color: colors.textBlack, marginBottom: 8 },
    cardStats: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    statGroup: { flexDirection: 'row', alignItems: 'center' },
    statLabelText: { marginLeft: 4, color: colors.textGray, fontSize: 12 },
    watchBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.lightGray, padding: 6, borderRadius: 8 },
    watchText: { marginLeft: 5, color: colors.primaryRed, fontWeight: 'bold', fontSize: 10 }
});

export default HomeScreen;