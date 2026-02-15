import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, Platform, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // Gunakan insets untuk posisi presisi
import { Home, Search, User, LayoutGrid } from 'lucide-react-native';
import { colors } from '../../assets/css/globalStyles';

// Import Screens
import HomeScreen from '../screens/home/HomeScreen';
import SearchScreen from '../screens/search/SearchScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import AdminDashboard from '../screens/admin/AdminDashboard';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

const TabNavigator = ({ userRole }) => {
    // Mengambil data area aman layar
    const insets = useSafeAreaInsets();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarActiveTintColor: colors.primaryRed,
                tabBarInactiveTintColor: colors.textGray,
                // Mengatur gaya tab bar secara dinamis berdasarkan insets
                tabBarStyle: [
                    styles.tabBar, 
                    { 
                        bottom: Platform.OS === 'ios' ? insets.bottom : 15,
                        height: 60 // Sedikit dipertebal dari 40 agar ikon tidak sesak
                    }
                ],
            }}
        >
            <Tab.Screen name="Home" component={HomeScreen} 
                options={{ tabBarIcon: ({ color, focused }) => (
                    <View style={styles.iconWrapper}>
                        <Home color={color} size={24} strokeWidth={focused ? 2.5 : 2} />
                        {focused && <View style={styles.indicator} />}
                    </View>
                )}} 
            />
            
            <Tab.Screen name="Search" component={SearchScreen} 
                options={{ tabBarIcon: ({ color, focused }) => (
                    <View style={styles.iconWrapper}>
                        <Search color={color} size={24} strokeWidth={focused ? 2.5 : 2} />
                        {focused && <View style={styles.indicator} />}
                    </View>
                )}} 
            />

            {userRole === 'admin' && (
                <Tab.Screen name="Admin" component={AdminDashboard} 
                    options={{ tabBarIcon: ({ color, focused }) => (
                        <View style={styles.iconWrapper}>
                            <LayoutGrid color={color} size={24} strokeWidth={focused ? 2.5 : 2} />
                            {focused && <View style={styles.indicator} />}
                        </View>
                    )}} 
                />
            )}

            <Tab.Screen name="Profile" component={ProfileScreen} 
                options={{ tabBarIcon: ({ color, focused }) => (
                    <View style={styles.iconWrapper}>
                        <User color={color} size={24} strokeWidth={focused ? 2.5 : 2} />
                        {focused && <View style={styles.indicator} />}
                    </View>
                )}} 
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        // Lebar kapsul disesuaikan agar proporsional di berbagai layar
        marginHorizontal: width * 0.15, 
        backgroundColor: colors.secondaryBlue,
        borderRadius: 30, 
        borderTopWidth: 0,
        
        // Shadow premium
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,

        // Memastikan tidak ada padding tambahan yang mengganggu posisi ikon
        paddingBottom: 0, 
    },
    iconWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%', 
        width: 50,
    },
    indicator: {
        position: 'absolute',
        bottom: 8, 
        width: 5,
        height: 5,
        borderRadius: 2.5,
        backgroundColor: colors.primaryRed,
    }
});

export default TabNavigator;