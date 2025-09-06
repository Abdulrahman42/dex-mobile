import CardHistory from "@/components/organisms/CardHistory";
import Header from "@/components/organisms/Header";
import { usePrematch } from "@/hooks/usePrematch";
import { FlatList, View } from "react-native";

export default function History() {
  const { dataPrematch } = usePrematch();
console.log(dataPrematch);
  return (
    <View className="flex-1 bg-gray-2">
      <Header />
      <FlatList
        data={dataPrematch}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardHistory data={item} />}
        // ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
