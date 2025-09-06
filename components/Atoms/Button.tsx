import { Text, TouchableOpacity, View } from "react-native";

type ButttoProps = {
  label: string;
  handleClick: () => void;
  className?: string
  colorText?: string
};
  
export default function Button({ label, handleClick, className, colorText = "text-white" }: ButttoProps) {
  return (
    <TouchableOpacity onPress={handleClick} className={`bg-blue-1 h-14 px-4 flex items-center justify-center rounded-full ${className}`}>
      <View className="w-full flex items-center justify-center rounded-full">
        <Text className={`${colorText} text-xl font-bold`}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}
