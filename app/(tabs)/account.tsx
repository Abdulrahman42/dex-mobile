import AccountAction from "@/components/organisms/AccountAction";
import Header from "@/components/organisms/Header";
import ReportSection from "@/components/organisms/ReportSection";
import { View } from "react-native";

export default function Account() {
  return (
    <View>
      <Header />
      <ReportSection />
      <AccountAction/>
    </View>
  );
}
