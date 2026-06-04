
import { Stack } from 'expo-router';
import { UserProvider } from '/Users/andreicodreanu/am_barbershop/contexts/UserContext.jsx'; 
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <UserProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#FFF1CA' }, 
        }} 
        >
            <Stack.Screen name="index" options={{ title: 'Home' }} />
            <Stack.Screen name="login" options={{ title: 'Login' }} />
            <Stack.Screen name="register" options={{ title: 'Register' }} />
        </Stack>
    </UserProvider>
  );
}
