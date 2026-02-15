import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Context & Navigation
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import TabNavigator from './src/navigation/TabNavigator';

// Screens
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import RecipeDetailScreen from './src/screens/home/RecipeDetailScreen'; 
import RecipeFormScreen from './src/screens/admin/RecipeFormScreen';
import ManageRecipesScreen from './src/screens/admin/ManageRecipesScreen';
import ManageUsersScreen from './src/screens/admin/ManageUsersScreen'; // Baru
import UserFormScreen from './src/screens/admin/UserFormScreen'; // Baru

const Stack = createNativeStackNavigator();

function AppContent() {
    const { userToken, userRole, isLoading } = useContext(AuthContext);

    if (isLoading) return null;

    return (
        <Stack.Navigator 
            screenOptions={{ 
                headerShown: false,
                animation: 'slide_from_right'
            }}
        >
            {userToken == null ? (
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </>
            ) : (
                <>
                    <Stack.Screen name="Main">
                        {props => <TabNavigator {...props} userRole={userRole} />}
                    </Stack.Screen>

                    <Stack.Screen 
                        name="RecipeDetail" 
                        component={RecipeDetailScreen} 
                        options={{ animation: 'fade_from_bottom' }} 
                    />

                    {/* ADMIN STACK - Kelola Resep */}
                    <Stack.Screen name="RecipeForm" component={RecipeFormScreen} />
                    <Stack.Screen name="ManageRecipes" component={ManageRecipesScreen} />

                    {/* ADMIN STACK - Kelola User */}
                    <Stack.Screen name="ManageUsers" component={ManageUsersScreen} />
                    <Stack.Screen name="UserForm" component={UserFormScreen} />
                </>
            )}
        </Stack.Navigator>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
                <NavigationContainer>
                    <AppContent />
                </NavigationContainer>
            </AuthProvider>
        </SafeAreaProvider>
    );
}