import Input from "@/components/Atoms/Input";
import { Keyboard, Text, TouchableWithoutFeedback, View } from "react-native";

export default function ForgetPassword() {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="bg-white flex-1 px-6 py-8">
        <Text className="text-xl font-semibold">Masukan email anda</Text>
        <View className="flex-1 justify-start items-start mt-8">
          <View className="mb-4 w-full">
            <Input label="Email" placeholder="Email" />
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
