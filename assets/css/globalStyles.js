import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const colors = {
    primaryRed: '#FF002B', 
    secondaryBlue: '#001D3D',  
    accentBlue: '#003566',
    bgWhite: '#FFFFFF',
    textBlack: '#000814',
    textGray: '#8D99AE',
    lightGray: '#F1F3F5',
};

export const globalStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.bgWhite,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: colors.bgWhite,
    },
    cardRecipe: {
        backgroundColor: colors.bgWhite,
        borderRadius: 24,
        marginBottom: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.12,
        shadowRadius: 20,
        elevation: 8,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    headerText: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.textBlack,
        letterSpacing: -1,
    },
    mainButton: {
        backgroundColor: colors.primaryRed,
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: colors.primaryRed,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
});