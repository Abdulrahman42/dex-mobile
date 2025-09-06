import { useAuth } from "@/hooks/useAuth";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Text, TouchableOpacity, View } from "react-native";
export default function AccountAction() {
  const { logout } = useAuth();

  return (
    <View className="mt-6 bg-white">
      <Text className="text-xl p-2 mx-3 font-semibold">Pengaturan akun</Text>
      <View className="flex-row items-center justify-between m-3 p-2">
        <View className="flex-row">
          <MaterialCommunityIcons
            name="shield-account-variant-outline"
            size={24}
            color="black"
          />
          <Text className="text-black ml-3 text-base">Keamanan akun</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="black" />
      </View>
      <View className="border border-t border-gray-1"></View>
      <TouchableOpacity onPress={logout}>
        <View className="flex-row items-center justify-between m-3 p-2">
          <View className="flex-row">
            <Ionicons name="exit-outline" size={24} color="#D91B1B" />
            <Text className="text-red-1 ml-3 text-base">Logout</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="black" />
        </View>
      </TouchableOpacity>
    </View>
  );
}
