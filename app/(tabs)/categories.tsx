import Button from "@/components/Button";
import TextInput from "@/components/TextInput";
import { TTransaction } from "@/types";
import { deleteCategory } from "@/utils/database";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { v7 as uuid } from "uuid";

export default function HomeScreen() {
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState<TTransaction[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const getCategories = async () => {
    try {
      const categoriesStr = await AsyncStorage.getItem("categories");
      if (categoriesStr) {
        setCategories(JSON.parse(categoriesStr));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (categoryId: string) => {
    if (await deleteCategory(categoryId)) {
      getCategories();
    }
  };

  const handleSave = async () => {
    try {
      let data = [{ id: uuid(), name: category }];
      const currentData = await AsyncStorage.getItem("categories");
      if (currentData != null) {
        const currentDataArr = JSON.parse(currentData);
        data = data.concat(currentDataArr);
      }
      await AsyncStorage.setItem("categories", JSON.stringify(data));
      setCategory("");
      getCategories();
    } catch (error) {
      console.error(error);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={{ justifyContent: "center", gap: 12, padding: 12 }}>
          <TextInput
            placeholder="Category"
            keyboardType="default"
            value={category}
            onChangeText={(text) => {
              setCategory(text);
            }}
          />
          <Button onPress={handleSave}>Save</Button>
        </View>
        <ScrollView>
          <View style={{ gap: 12, padding: 12 }}>
            {categories.map(({ id, name }) => {
              return (
                <View
                  style={{
                    padding: 12,
                    backgroundColor: "lightgray",
                    borderRadius: 10,
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                  key={id}
                >
                  <Text>{name}</Text>
                  <Button
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.3)",
                      aspectRatio: "1 / 1",
                      paddingVertical: 12,
                      paddingHorizontal: 12,
                    }}
                    onPress={() => {
                      handleDelete(id);
                    }}
                  >
                    <FontAwesome6 name="trash-can" size={16} color="black" />
                  </Button>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
