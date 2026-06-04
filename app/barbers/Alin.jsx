import { StyleSheet, Text, View, Pressable, Image, ScrollView } from 'react-native'
import { router, Stack } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'

const Alin = () => {

  const workPhotos = [
    require('../../assets/img/Alin1.jpeg'),
    require('../../assets/img/Alin2.jpeg'),
    require('../../assets/img/Alin3.jpeg'),
    require('../../assets/img/Alin4.jpeg'),
  ]
  return (
    <>
      {/* Custom header that works with the tab bar */}
      <Stack.Screen 
        options={{
          headerShown: true,
          headerTitle: 'Alin Profile',
          headerStyle: { backgroundColor: '#161616' },
          headerTintColor: '#ECDBBA',
          headerLeft: () => (
            <Pressable onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color="#ECDBBA" />
            </Pressable>
          ),
          headerRight: () => (
            <Pressable onPress={() => router.push('/(dashboard)/home')}>
              <Ionicons name="home" size={24} color="#ECDBBA" />
            </Pressable>
          )
        }}
      />
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
        <Image 
          source={require('../../assets/img/Alin.jpeg')} 
          style={styles.profileImage}
        />
        <Text style={styles.name}>Alin</Text>
        <Text style={styles.title}>Barber at A&M Barbershop</Text>
        <Text style={styles.textAlin}>✂️ With 10+ years of experience, Alin brings skill, style, and passion to every cut. Known for his sharp fades and attention to detail, he’s the heart of A&M Barbershop.</Text>

        <Text style={styles.sectionTitle}>Alin's Work</Text>
        <View style = {styles.photoGrid}>
          {workPhotos.map((photo, index) => (
              <View key={index} style = {styles.gridItem}>
                <Image source={photo} style = {styles.workImage} /> 
              </View>
          ))}
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
    </>
  )
}

export default Alin

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#161616',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    alignItems: 'center',
    paddingTop: 20,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#C84B31',
  },
  name: {
    color: '#C84B31', 
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  title: {
    color: '#ECDBBA', 
    fontSize: 18,
    marginBottom: 30,
  },
  floatButton: {
    position: 'absolute',
    bottom: 80, // Position above tab bar
    right: 20,
    backgroundColor: '#ECDBBA',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  textAlin: {
    color: '#ECDBBA',
    fontSize: 18,
    textAlign: 'justify',
    paddingHorizontal: 20,
    marginBottom: 30,
    backgroundColor: '#2D4263',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 8,
    borderLeftColor: '#C84B31',
    width: '90%',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ECDBBA',
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#C84B31',
    paddingLeft: 10,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  gridItem: {
    width: '48%',
    aspectRatio: 1,
    marginBottom: 10,
  },
  workImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#C84B31',
  },
})