import { formatDate } from "@/helper/formatDate";
import { PrematchCardType } from "@/type/prematch";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { Text, TouchableOpacity, View } from "react-native";
type CardHistoryProps = {
  data: PrematchCardType;
};
export default function CardHistory({ data }: CardHistoryProps) {
  return (
    <TouchableOpacity className="flex-1 bg-white rounded-md mx-4 mt-4 h-[172px] p-4">
      <View className="flex-row items-center justify-start">
        <Text className="text-565656 font-semibold text-base">
          {data?.origin}
        </Text>
        <AntDesign name="arrowright" size={20} className="px-2" color="black" />
        <Text className="text-black font-semibold text-base">
          {data?.destination}
        </Text>
      </View>
      <View className="flex-row items-center justify-start mt-2">
        <FontAwesome6 name="truck-fast" size={14} color="#565656" />
        <Text className="text-gray-3 mx-2">{data?.vehicle.vehicleNumber}</Text>
        <Text className="text-gray-3">
          {data.vehicle?.brand}/{data.vehicle?.model} {data.vehicle?.modelYear}
        </Text>
      </View>
      <View className="flex-row items-center justify-start mt-2">
        <Octicons name="gear" size={14} color="#565656" />
        <Text className="text-gray-3 mx-2">{data.fleetType}</Text>
      </View>
      <View className="flex-row items-center justify-start mt-2">
        <MaterialCommunityIcons
          name="office-building"
          size={14}
          color="#565656"
        />
        <Text className="text-gray-3 mx-2">{data.customer}</Text>
      </View>
      <View className="border border-t border-gray-1 my-3"></View>
      <View className="flex-row justify-between">
        <Text className="text-gray-3 ">Order ID: {data.code}</Text>
        <Text className="text-gray-3 ">{formatDate(data?.orderDate)}</Text>
      </View>
    </TouchableOpacity>
  );
}
