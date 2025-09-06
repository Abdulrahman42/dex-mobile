import { useAuthStore } from "@/store/authStore";
import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  const isLogin = useAuthStore((state) => state.isLogin);

  return (
    <Stack>
      <Stack.Protected guard={!isLogin}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="forget-password" options={{ title: "Kembali" }} />
      </Stack.Protected>
      <Stack.Protected guard={isLogin}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
