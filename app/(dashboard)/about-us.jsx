import { View, Text, Image, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutUs() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Meet Our Barbers</Text>

        <Link href="/barbers/Alin" asChild>
          <Pressable style={styles.profileCard}>
            <Image source={require('../../assets/img/Alin.jpeg')} style={styles.image} />
            <Text style={styles.name}>Alin</Text>
          </Pressable>
        </Link>

        <Link href="/barbers/Michel" asChild>
          <Pressable style={styles.profileCard}>
            <Image source={require('../../assets/img/Michel.jpeg')} style={styles.image} />
            <Text style={styles.name}>Michel</Text>
          </Pressable>
        </Link>

        <Text style={styles.heading}>Our Mission</Text>
        <Text style={styles.missionText}>
         💈 At A&M Barbershop, we strive to provide the best grooming experience with a personal touch. Our team is dedicated to making you look and feel your best.
        </Text>

        {/* Why Choose Us Section */}
        <Text style={styles.subheading}>Why Choose Us?</Text>
        <Text style={styles.paragraph}>
        ✅ Experienced and friendly barbers{'\n'}
        ✅ Premium products and tools{'\n'}
        ✅ Comfortable, clean environment{'\n'}
        ✅ Personalized style consultations
        </Text>

        {/* Booking Call to Action */}
        <Link href="/(dashboard)/booking" asChild>
          <Pressable style={styles.ctaContainer}>
            <Text style={styles. ctaText}>
              Ready for your next look?{'\n'}
              <Text style={styles.ctaHighlight}>Discover the A&M Difference!</Text>
            </Text>
          </Pressable>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#161616' },
  container: { 
    padding: 20, 
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C84B31',
    marginBottom: 20,
    textAlign: 'justify',
    alignContent: 'center',
    marginTop: 20,
  },
  subheading: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ECDBBA',
    marginTop: 15,
    marginBottom: 8,
    textAlign: 'justify',
    alignContent: 'center',
  },
  missionText: {
    color: '#ECDBBA',
    fontSize: 18,
    textAlign: 'justify',
    marginBottom: 15,
    alignContent: 'center',
    backgroundColor: '#2D4263',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 8,
    borderLeftColor: '#C84B31',
  },
  paragraph: {
    color: '#D3C6AA',
    fontSize: 18,
    textAlign: 'justify',
    marginBottom: 12,
    lineHeight: 30,
    alignContent: 'center',
  },
  callToAction: {
    marginTop: 25,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C84B31',
    textAlign: 'center',
  },
  profileCard: {
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: '#2b2b2b',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    width: '90%',
    elevation: 3,
    transform: [{ scale: 1 }],
  },
  ctaContainer: {
    marginTop: 25,
    backgroundColor: '#2D4263',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    borderLeftWidth: 8,
    borderLeftColor: '#C84B31',
  },
  ctaText: {
    color: '#ECDBBA',
    fontSize: 20,
    textAlign: 'center',
    lineHeight: 30,
  },
  ctaHighlight: {
    fontWeight: 'bold',
    color: '#C84B31',
    fontSize: 22,
  },
  image: { width: 200, height: 200, borderRadius: 100, borderWidth: 3, borderColor: '#C84B31' },
  name: { fontSize: 24, fontWeight: '600', marginTop: 10, color: '#ECDBBA' },
});
