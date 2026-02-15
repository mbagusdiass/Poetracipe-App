import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    ScrollView, 
    TouchableOpacity, 
    StyleSheet, 
    Alert, 
    ActivityIndicator, 
    Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; 
import * as ImagePicker from 'expo-image-picker';
import { colors, globalStyles } from '../../../assets/css/globalStyles';
import api from '../../services/api';
import { ChevronLeft, Plus, Trash2, Save, Image as ImageIcon, Video as VideoIcon } from 'lucide-react-native';

const RecipeFormScreen = ({ route, navigation }) => {
    const { editRecipe, editDetail } = route.params || {};
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);

    const [title, setTitle] = useState(editRecipe?.title || '');
    const [thumbnail, setThumbnail] = useState(editRecipe?.thumbnail || null);
    const [video, setVideo] = useState(editRecipe?.videoUrl || null);
    const [categoryId, setCategoryId] = useState(editRecipe?.categoryId?._id || '');
    const [ingredients, setIngredients] = useState(editDetail?.ingredients || ['']);
    const [instructions, setInstructions] = useState(editDetail?.instructions || ['']);
    const [portion, setPortion] = useState(editDetail?.portion?.toString() || '2');
    const [cookingTime, setCookingTime] = useState(editDetail?.cookingTime || '30 Menit');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await api.get('/categories');
            if (res.data && res.data.success && Array.isArray(res.data.data)) {
                setCategories(res.data.data);
            }
        } catch (err) {
            console.error("Gagal load kategori:", err);
        }
    };

    const pickMedia = async (type) => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            return Alert.alert("Izin Ditolak", "Butuh akses galeri untuk mengunggah media.");
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            // PERBAIKAN: Menggunakan array untuk mediaTypes sesuai warning SDK terbaru
            mediaTypes: type === 'video' 
                ? [ImagePicker.MediaTypeOptions.Videos] 
                : [ImagePicker.MediaTypeOptions.Images],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            if (type === 'video') setVideo(result.assets[0].uri);
            else setThumbnail(result.assets[0].uri);
        }
    };

    const addField = (type) => {
        if (type === 'ing') setIngredients([...ingredients, '']);
        else setInstructions([...instructions, '']);
    };

    const removeField = (type, index) => {
        if (type === 'ing') {
            const newArr = [...ingredients];
            newArr.splice(index, 1);
            setIngredients(newArr);
        } else {
            const newArr = [...instructions];
            newArr.splice(index, 1);
            setInstructions(newArr);
        }
    };

    const handleSave = async () => {
        if (!title || !categoryId) return Alert.alert("Error", "Judul dan Kategori wajib diisi!");
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('categoryId', categoryId);
            formData.append('portion', portion);
            formData.append('cookingTime', cookingTime);
            formData.append('ingredients', JSON.stringify(ingredients));
            formData.append('instructions', JSON.stringify(instructions));

            if (thumbnail && thumbnail.startsWith('file://')) {
                formData.append('thumbnail', { uri: thumbnail, name: 'thumb.jpg', type: 'image/jpeg' });
            }
            if (video && video.startsWith('file://')) {
                formData.append('video', { uri: video, name: 'video.mp4', type: 'video/mp4' });
            }

            const config = { headers: { 'Content-Type': 'multipart/form-data' } };
            if (editRecipe) {
                await api.put(`/recipes/${editRecipe._id}`, formData, config);
            } else {
                await api.post('/recipes', formData, config);
            }
            navigation.goBack();
        } catch (err) {
            Alert.alert("Error", "Gagal menyimpan data.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['bottom', 'left', 'right']}>
            {/* Header: Dirapatkan untuk menghindari error text strings */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Main')}><ChevronLeft color={colors.textBlack} size={28} /></TouchableOpacity>
                <Text style={styles.headerTitle}>{editRecipe ? 'Edit Resep' : 'Tambah Resep'}</Text>
                <TouchableOpacity onPress={handleSave} disabled={loading}>{loading ? <ActivityIndicator color={colors.primaryRed} /> : <Save color={colors.primaryRed} size={24} />}</TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.mediaRow}>
                    <TouchableOpacity style={styles.mediaBox} onPress={() => pickMedia('image')}>
                        {thumbnail ? <Image source={{ uri: thumbnail }} style={styles.preview} /> : <ImageIcon color={colors.textGray} size={30} />}
                        <Text style={styles.mediaLabel}>Thumbnail</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.mediaBox} onPress={() => pickMedia('video')}>
                        {video ? <View style={[styles.preview, styles.videoPlaceholder]}><VideoIcon color="#FFF" /></View> : <VideoIcon color={colors.textGray} size={30} />}
                        <Text style={styles.mediaLabel}>Video</Text>
                    </TouchableOpacity>
                </View>

                <Text style={globalStyles.inputLabel}>Judul Resep</Text>
                <TextInput placeholder="Nama masakan" style={globalStyles.authInput} value={title} onChangeText={setTitle} />

                <Text style={globalStyles.inputLabel}>Pilih Kategori</Text>
                <View style={styles.categoryContainer}>
                    {categories.length > 0 ? categories.map((cat) => (
                        <TouchableOpacity key={cat._id} style={[styles.catChip, categoryId === cat._id && styles.catChipActive]} onPress={() => setCategoryId(cat._id)}>
                            <Text style={{ color: categoryId === cat._id ? '#FFF' : colors.textBlack, fontSize: 12, fontWeight: '600' }}>{cat.name}</Text>
                        </TouchableOpacity>
                    )) : (
                        <View style={styles.loadingCatWrapper}>
                            <ActivityIndicator size="small" color={colors.primaryRed} />
                            <Text style={styles.loadingCatText}>Sedang menyelaraskan data...</Text>
                        </View>
                    )}
                </View>

                <View style={styles.row}>
                    <View style={{flex: 1, marginRight: 10}}>
                        <Text style={globalStyles.inputLabel}>Porsi</Text>
                        <TextInput style={globalStyles.authInput} value={portion} onChangeText={setPortion} keyboardType="numeric" />
                    </View>
                    <View style={{flex: 1}}>
                        <Text style={globalStyles.inputLabel}>Waktu Masak</Text>
                        <TextInput style={globalStyles.authInput} value={cookingTime} onChangeText={setCookingTime} />
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Bahan-Bahan</Text>
                    <TouchableOpacity style={styles.addButton} onPress={() => addField('ing')}><Plus color="#FFF" size={18} /></TouchableOpacity>
                </View>
                {ingredients.map((item, index) => (
                    <View key={`ing-${index}`} style={styles.dynamicRow}>
                        <TextInput placeholder={`Bahan ke-${index + 1}`} style={[globalStyles.authInput, {flex: 1, marginBottom: 10}]} value={item} onChangeText={(text) => {
                            const newArr = [...ingredients];
                            newArr[index] = text;
                            setIngredients(newArr);
                        }} />
                        <TouchableOpacity onPress={() => removeField('ing', index)} style={styles.deleteBtn}><Trash2 color="#FFF" size={16} /></TouchableOpacity>
                    </View>
                ))}

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Langkah Memasak</Text>
                    <TouchableOpacity style={styles.addButton} onPress={() => addField('ins')}><Plus color="#FFF" size={18} /></TouchableOpacity>
                </View>
                {instructions.map((item, index) => (
                    <View key={`ins-${index}`} style={styles.dynamicRow}>
                        <TextInput placeholder={`Langkah ke-${index + 1}`} style={[globalStyles.authInput, {flex: 1, marginBottom: 10}]} multiline value={item} onChangeText={(text) => {
                            const newArr = [...instructions];
                            newArr[index] = text;
                            setInstructions(newArr);
                        }} />
                        <TouchableOpacity onPress={() => removeField('ins', index)} style={styles.deleteBtn}><Trash2 color="#FFF" size={16} /></TouchableOpacity>
                    </View>
                ))}

                <TouchableOpacity style={[globalStyles.mainButton, {marginTop: 20, marginBottom: 60}]} onPress={handleSave}>
                    <Text style={globalStyles.buttonText}>{editRecipe ? 'Simpan Perubahan' : 'Terbitkan Resep'}</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: colors.lightGray },
    headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textBlack },
    container: { padding: 25 },
    mediaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
    mediaBox: { width: '48%', height: 130, backgroundColor: colors.lightGray, borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: colors.textGray, overflow: 'hidden' },
    preview: { width: '100%', height: '100%' },
    videoPlaceholder: { backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
    mediaLabel: { marginTop: 8, fontSize: 12, fontWeight: '700', color: colors.textGray },
    categoryContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20, marginTop: 5 },
    catChip: { paddingHorizontal: 15, paddingVertical: 10, backgroundColor: colors.lightGray, borderRadius: 20, marginRight: 10, marginBottom: 10 },
    catChipActive: { backgroundColor: colors.primaryRed },
    loadingCatWrapper: { paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
    loadingCatText: { color: colors.textGray, fontSize: 12, marginLeft: 10 },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.secondaryBlue },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, marginTop: 15 },
    addButton: { backgroundColor: colors.primaryRed, padding: 6, borderRadius: 8 },
    row: { flexDirection: 'row' },
    dynamicRow: { flexDirection: 'row', alignItems: 'center' },
    deleteBtn: { backgroundColor: colors.primaryRed, padding: 12, borderRadius: 12, marginLeft: 10, marginBottom: 10 }
});

export default RecipeFormScreen;