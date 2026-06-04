import { StyleSheet, Text, View, Pressable, Image, ScrollView } from 'react-native'
import { router, Stack } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'

const Michel = () => {

  const workPhotos = [
    require('../../assets/img/Michel1.jpeg'),
    require('../../assets/img/Michel2.jpeg'),
    require('../../assets/img/Michel3.jpeg'),
    require('../../assets/img/Michel4.jpg.webp'),
  ]
  return (
    <>
      {/* Custom header that works with the tab bar */}
      <Stack.Screen 
        options={{
          headerShown: true,
          headerTitle: 'Michel Profile',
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
              source={require('../../assets/img/Michel.jpeg')} 
              style={styles.profileImage}
            />
            <Text style={styles.name}>Michel</Text>
            <Text style={styles.title}>Barber at A&M Barbershop</Text>
            <Text style={styles.textMichel}>✂️ With 4+ years of experience, Michel delivers sharp, modern cuts with meticulous attention to detail. Specializing in textured crops and beard sculpting, he brings fresh energy to every appointment. </Text>

            <Text style={styles.sectionTitle}>Michel's Work</Text>
            <View style={styles.photoGrid}>
              {workPhotos.map((photo, index) => (
                  <View key={index} style={styles.gridItem}>
                    <Image source={photo} style={styles.workImage} /> 
                  </View>
              ))}
              </View>
          </View>
      </ScrollView>
      </SafeAreaView>
    </>
  )
}

export default Michel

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
  textMichel: {
    color: '#ECDBBA',
    fontSize: 18,
    textAlign: 'justify',
    marginBottom: 30,
    paddingHorizontal: 20,
    backgroundColor: '#2D4263',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 8,
    borderLeftColor: '#C84B31',
    width: '90%', 
  },
  sectionTitle: {
    color: '#ECDBBA',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#C84B31',
    paddingLeft: 10,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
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