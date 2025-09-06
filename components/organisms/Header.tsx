import { IMAGES } from "@/constants/images";
import { useAuthStore } from "@/store/authStore";
import {
  Image,
  ImageBackground,
  Text,
  View
} from "react-native";

export default function Header() {
  const { user } = useAuthStore();

  return (
    <ImageBackground
      source={IMAGES.bgHeader}
      className="bg-cover bg-center h-auto w-full"
      resizeMode="cover">
      <View className="px-4 pt-20 pb-6 flex-row justify-between items-center ">
        <View className="flex-row items-center">
          <Image
            source={IMAGES.person}
            className="w-12 h-12 rounded-full mr-3"
          />
          <View>
            <Text className="text-white text-lg font-bold">{user?.name}</Text>
            <Text className="text-white text-sm">
              Driver PT. Dejavu Express
            </Text>
          </View>
        </View>
        {/* <TouchableOpacity>
          <View className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
            <FontAwesome name="bell" size={24} color="#2792E0" />
          </View>
        </TouchableOpacity> */}
      </View>
    </ImageBackground>
  );
}
