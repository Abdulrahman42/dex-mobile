import { IMAGES } from "@/constants/images";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ImageBackground, Text, View } from "react-native";
import Button from "../Atoms/Button";
export default function ReportSection() {
  return (
    <View className="">
      <ImageBackground
        source={IMAGES.bgReport}
        className="bg-cover bg-center h-[170px] w-full"
        resizeMode="stretch">
        <View className="flex-col items-start px-4">
          <View className="flex-row items-center mt-6">
            <View className="w-8 h-8 rounded-full bg-blue-2 flex items-center justify-center">
              <MaterialCommunityIcons name="bullhorn-outline" size={20} color="#2792E0" />
            </View>
            <Text className="text-xl font-bold ml-4">Laporkan masalah</Text>
          </View>
          <Text className="text-base text-black mt-3">
            Ada masalah di jalan? Laporkan langsung ke admin Dejavu Express
            untuk penanganan lebih lanjut.
          </Text>
          <View className="flex-row mt-3">
            <View className="flex-row items-center mr-4 w-auto">
              <Button
                label={"Buat Laporan"}
                handleClick={() => {}}
                className="h-9 px-6 w-max"
              />
            </View>
            <View className="flex-row items-center w-max">
              <Button
                label={"Hubungi admin"}
                handleClick={() => {}}
                className="bg-white border border-blue-1 text-blue-1 h-9 px-6 w-max"
                colorText="text-blue-1"
              />
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
