import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';
import { Search as SearchIcon, X, Clock, Users } from 'lucide-react-native';

const SearchScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (text) => {
        setSearchQuery(text);
        if (text.length > 2) {
            setLoading(true);
            try {
                const res = await api.get(`/recipes?search=${text}`);
                setResults(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        } else {
            setResults([]);
        }
    };

    const renderResultItem = ({ item }) => (
        <TouchableOpacity 
            style={styles.resultCard} 
            onPress={() => navigation.navigate('RecipeDetail', { recipeId: item._id })}
        >
            <Image source={{ uri: item.thumbnail }} style={styles.resultImage} />
            <View style={styles.resultInfo}>
                <Text style={styles.resultTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.resultCat}>{item.categoryId?.name}</Text>
                <View style={styles.resultStats}>
                    <Clock size={12} color={colors.textGray} />
                    <Text style={styles.statText}>{item.detail?.cookingTime || '30 m'}</Text>
                    <View style={{ width: 10 }} />
                    <Users size={12} color={colors.textGray} />
                    <Text style={styles.statText}>{item.detail?.portion || '2'} Porsi</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top']}>
            <View style={styles.searchHeader}>
                <View style={styles.searchWrapper}>
                    <SearchIcon color={colors.secondaryBlue} size={20} />
                    <TextInput
                        placeholder="Cari resep favoritmu..."
                        style={styles.input}
                        value={searchQuery}
                        onChangeText={handleSearch}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => handleSearch('')}><X color={colors.textGray} size={20} /></TouchableOpacity>
                    )}
                </View>
            </View>

            {loading ? (
                <View style={styles.center}><ActivityIndicator color={colors.primaryRed} /></View>
            ) : (
                <FlatList
                    data={results}
                    keyExtractor={(item) => item._id}
                    renderItem={renderResultItem}
                    contentContainerStyle={{ padding: 20 }}
                    ListEmptyComponent={
                        <View style={styles.center}>
                            <Text style={{ color: colors.textGray }}>
                                {searchQuery.length > 2 ? "Resep tidak ditemukan" : "Ketik minimal 3 huruf untuk mencari"}
                            </Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    searchHeader: { padding: 20, backgroundColor: '#FFF' },
    searchWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.lightGray, borderRadius: 12, paddingHorizontal: 15 },
    input: { flex: 1, paddingVertical: 12, paddingHorizontal: 10, color: colors.textBlack, fontSize: 16 },
    resultCard: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 15, marginBottom: 15, overflow: 'hidden', elevation: 2 },
    resultImage: { width: 100, height: 100 },
    resultInfo: { flex: 1, padding: 12, justifyContent: 'center' },
    resultTitle: { fontSize: 16, fontWeight: 'bold', color: colors.textBlack },
    resultCat: { fontSize: 12, color: colors.primaryRed, marginTop: 2, fontWeight: '600' },
    resultStats: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    statText: { fontSize: 11, color: colors.textGray, marginLeft: 5 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 }
});

export default SearchScreen;