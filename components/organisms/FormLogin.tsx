import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TouchableWithoutFeedback, View } from "react-native";
import Button from "../Atoms/Button";
import Input from "../Atoms/Input";

export default function FormLogin() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { login, loading } = useAuth();

  const handleLogin = async () => {
    try {
      if (email === "" || password === "") {
        return null;
      }
      await login(email, password);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };
  
  return (
    <View className="flex-1 justify-start items-start mt-8">
      <View className="mb-4 w-full">
        <Input
          value={email}
          label="Email"
          placeholder="Email"
          handleChange={(text) => setEmail(text)}
        />
      </View>
      <View className="mb-4 w-full">
        <Input
          value={password}
          label="Kata Sandi"
          placeholder="Sandi"
          icon={true}
          handleChange={(text) => setPassword(text)}
        />
      </View>
      <View className="flex-row justify-end items-end mb-6 w-full">
        <TouchableWithoutFeedback
          onPress={() => router.push("./forget-password")}>
          <Text className="text-blue-1 text-base text-bold">
            Lupa kata sandi?
          </Text>
        </TouchableWithoutFeedback>
      </View>
      <Button
        label={loading ? "Loading..." : "Log In"}
        handleClick={handleLogin}
        className="w-full"
      />
    </View>
  );
}
