import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { useUser } from "../../hooks/useUser";


import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
    const{logout, user} = useUser();

    return (
        <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
            <Image 
                source={require('../../assets/img/logo.jpeg')} 
                style={styles.image}
            />
            <Text style={styles.text}>Welcome, {user?.name || "Guest"}!</Text>
            <Text style={styles.text}>Email: {user?.email}</Text>
            <Text style={styles.logout} onPress={logout}>Logout</Text>    
            <View style={styles.promoBox}>
                <Text style={styles.promoText}>🔥 Today's Special: Classic Cut + Beard for 40RON</Text>
                <Text style={styles.bookNow} onPress={() => navigation.navigate('Booking')}>
                Book Now
                </Text>
            </View>      
        </View>
        </ScrollView>
        </SafeAreaView>

    )
}

export default Home;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#161616',
    },
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        backgroundColor: '#161616',
    },
    text: {
        color: '#ECDBBA',
        fontSize: 24,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#C84B31',
        marginBottom: 30,
        textAlign: 'center',
        marginTop: 20,
    },
    logout: {
        color: '#ECDBBA',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 20,
        backgroundColor: '#C84B31',
        padding: 10,
        borderRadius: 8,
    },
    image: {
        widht: 300,
        height: 300,
        marginBottom: 50,
    },
    promoBox: {
        backgroundColor: '#2D4263',
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
      },
      promoText: {
        color: '#ECDBBA',
        fontSize: 15,
        marginBottom: 10,
      },
      bookNow: {
        color: '#ECDBBA',
        backgroundColor: '#C84B31', // Accent color
        padding: 10,
        borderRadius: 8,
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 15,
      },

});