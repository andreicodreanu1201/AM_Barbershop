import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import UserOnly from "../../components/auth/UserOnly";
import { StatusBar} from "expo-status-bar";

<StatusBar style="light" />


const DashboardLayout = () => {
    return (
        <UserOnly>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#ECDBBA',
                    tabBarStyle: { backgroundColor: '#161616' },
                    tabBarLabelStyle: { fontSize: 12 },
                }}
            >
                <Tabs.Screen
                    name="home"
                    options={{
                        title: 'Home',
                        tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={24} color={color} />,
                    }}
                />
                <Tabs.Screen
                    name="about-us"
                    options={{
                        title: 'About Us',
                        tabBarIcon: ({ color }) => <Ionicons name="information-circle-outline" size={24} color={color} />,
                    }}
                />   
            </Tabs>
        </UserOnly>
    );
}

export default DashboardLayout;