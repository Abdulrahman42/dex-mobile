import Header from "@/components/organisms/Header";
import OrderActive from "@/components/organisms/OrderActive";
import ReportSection from "@/components/organisms/ReportSection";
import { usePrematch } from "@/hooks/usePrematch";
import { View } from "react-native";

export default function Index() {
  const { dataPrematch } = usePrematch();

  return (
    <View className="flex-1 bg-gray-2">
      <Header />
      {dataPrematch.length > 0 && dataPrematch[0].status !== "Completed" && (
        <OrderActive />
      )}
      <ReportSection />
    </View>
  );
}
