import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

const UserOnly = ({ children }) => {
  const { user, authChecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (authChecked && user === null) {
      router.replace("/(auth)/login");
    }
  }, [authChecked, user, router]);

  if (authChecked && user === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#161616' }}>
        <ActivityIndicator size="large" color="#346751" />
      </View>
    );
  }

  return <>{children}</>;
};

export default UserOnly;
