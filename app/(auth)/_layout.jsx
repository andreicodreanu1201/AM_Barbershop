import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useUser } from "../../hooks/useUser";
import GuestOnly from "../../components/auth/GuestOnly";

<StatusBar style="light" />

export default function AuthLayout() {
    const { user } = useUser();
    console.log("AuthLayout user:", user);
    return (
        <GuestOnly>
            
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#161616' },
                }} 
                />
        </GuestOnly>
    )
}