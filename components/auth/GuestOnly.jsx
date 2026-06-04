import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";


const GuestOnly = ({ children }) => {
    const { user, authChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (authChecked && user!== null) {
            router.replace("(dashboard)/home"); // Redirect to home if user is authenticated
        }
    }, [authChecked, user, router]);

    // If user is authenticated, redirect to home
    if (authChecked && user !== null) {
        return (
            <ActivityIndicator size= 'large' color='#346751' style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#161616' }} />
        )
    }

    // If not authenticated, render the children
    return (
        <>
            {children}
        </>
    );
}

export default GuestOnly;