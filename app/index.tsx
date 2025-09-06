import FormLogin from "@/components/organisms/FormLogin";
import { IMAGES } from "@/constants/images";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import {
  Image,
  ImageBackground,
  Keyboard,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
export default function Index() {
  const router = useRouter();

  const { isLogin, hydrated } = useAuthStore();

  useEffect(() => {
    if (hydrated && isLogin) {
      router.replace("/(tabs)");
    }
  }, [hydrated, isLogin, router]);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      extraScrollHeight={175}
      className="bg-white">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1 py-20 px-6">
          <ImageBackground
            source={IMAGES.pattern}
            className="bg-cover bg-center h-[257px] w-full"
            resizeMode="cover">
            <View className="flex-col items-start mt-20">
              <Image
                source={require("../assets/images/logo.png")}
                className="h-14 -ml-20"
                resizeMode="contain"
              />
              <Text className="text-[32px] font-bold mt-8">
                Selamat datang di TRUCKKING Driver
              </Text>
              <Text className="text-base text-gray-1 mt-3">
                Masukan email dan kata sandi anda
              </Text>
            </View>
          </ImageBackground>
          <FormLogin />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
}
