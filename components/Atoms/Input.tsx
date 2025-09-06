import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
type InputProps = {
  value: string;
  label: string;
  placeholder: string;
  icon?: boolean;
  handleChange: (text: string) => void;
};
export default function Input({
  value,
  label,
  placeholder,
  icon,
  handleChange,
}: InputProps) {
  const [secure, setSecure] = useState(false);
  return (
    <View className="flex-col justify-start w-full">
      <Text className="text-sm font-normal mb-2 text-gray-1">{label}</Text>
      <View className="w-full h-12 border flex-row items-center border-gray-300 rounded-lg pl-2 pr-6 text-base">
        <TextInput
          value={value}
          placeholder={placeholder}
          secureTextEntry={secure}
          className="w-full h-12 text-base"
          onChangeText={handleChange}
        />
        {icon && (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            {secure ? (
              <Ionicons name="eye-off-outline" size={14} color="text-gray-1" />
            ) : (
              <Ionicons name="eye-outline" size={14} color="text-gray-1" />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
