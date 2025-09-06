import { IMAGES } from "@/constants/images";
import { formatDate } from "@/helper/formatDate";
import { usePrematch } from "@/hooks/usePrematch";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
export default function OrderActive() {
  const { dataPrematch } = usePrematch();

  return (
    <View className="p-4 bg-white">
      <ImageBackground
        source={IMAGES.pattern}
        className=" h-auto bg-right-bottom w-full"
        resizeMode="contain">
        <Text className="text-lg font-bold">Pengiriman berlangsung</Text>
        <TouchableOpacity>
          <View className="mt-2 flex-row">
            <Image
              source={IMAGES.fleet}
              className="w-[54px] h-[54px] rounded-full mr-3"
            />
            <View className="flex-1">
              <View className="flex-row items-center">
                <Octicons name="dot-fill" size={14} color="#2792E0" />
                <Text className="text-blue-1 ml-2">
                  {dataPrematch[0]?.status}
                </Text>
              </View>
              <View className="flex-row items-center justify-start">
                <Text className="text-565656 font-semibold text-base">
                  {dataPrematch[0]?.origin}
                </Text>
                <AntDesign
                  name="arrowright"
                  size={20}
                  className="px-2"
                  color="black"
                />
                <Text className="text-black font-semibold text-base">
                  {dataPrematch[0]?.destination}
                </Text>
              </View>
            </View>
            <View className="flex-row">
              <Ionicons name="chevron-forward" size={18} color="black" />
            </View>
          </View>
        </TouchableOpacity>
        <View className="bg-gray-4 h-max p-4 rounded-md">
          <View className="flex-row items-center justify-start mt-2">
            <FontAwesome6 name="truck-fast" size={14} color="#565656" />
            <Text className="text-gray-3 mx-2">
              {dataPrematch[0]?.vehicle.vehicleNumber}
            </Text>
            <Text className="text-gray-3">
              {dataPrematch[0].vehicle?.brand}/{dataPrematch[0].vehicle?.model}{" "}
              {dataPrematch[0].vehicle?.modelYear}
            </Text>
          </View>
          <View className="flex-row items-center justify-start mt-2">
            <Octicons name="gear" size={14} color="#565656" />
            <Text className="text-gray-3 mx-2">
              {dataPrematch[0].fleetType}
            </Text>
          </View>
          <View className="flex-row items-center justify-start mt-2">
            <MaterialCommunityIcons
              name="office-building"
              size={14}
              color="#565656"
            />
            <Text className="text-gray-3 mx-2">{dataPrematch[0].customer}</Text>
          </View>
          <View className="mt-2 flex-row">
            <Text className="font-semibold">Tanggal berangkat: </Text>
            <Text className="font-normal">
              {formatDate(dataPrematch[0].orderDate)}
            </Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
