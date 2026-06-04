import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';

const Home = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/img/logo.jpeg')} 
        style={styles.image}
      />
      
      <Text style={styles.title}>Welcome to A&M Barbershop!</Text>
      
      
      <Link href="/(auth)/login" asChild>
        <Pressable style={styles.link}>
          <Text style={styles.linkText}>Login Page</Text>
        </Pressable>
      </Link>
      
      <Link href="/(auth)/register" asChild>
        <Pressable style={styles.link}>
          <Text style={styles.linkText}>Register Page</Text>
        </Pressable>
      </Link>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#161616',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECDBBA',
    marginBottom: 30,
    textAlign: 'center',
  },
  link: {
    backgroundColor: '#C84B31',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    maxWidth: 300,
    marginBottom: 15,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 18,
    color: '#ECDBBA',
    fontWeight: '500',
  },
  image: {
    width: '100%',
    height: 400,
    maxWidth: 400,
    borderRadius: 18,
    marginBottom: 30,
    resizeMode: 'contain',
  }
});