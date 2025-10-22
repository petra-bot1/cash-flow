import { TTransaction } from "@/types";
import { getCategories } from "@/utils/database";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { BarChart, barDataItem } from "react-native-gifted-charts";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<TTransaction[]>([]);
  const [barData, setBarData] = useState<barDataItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  useEffect(() => {
    const getTransactions = async () => {
      try {
        const transactionsStr = await AsyncStorage.getItem("transactions");
        if (transactionsStr) {
          const transactions = JSON.parse(transactionsStr) as TTransaction[];
          // setTransactions();
          let dataBar = transactions.map(({ amount, category }) => ({
            amount,
            category,
          }));
          let groupDataBar: { amount: number; category: string }[] = [];
          let categoriesMap: any = {};

          dataBar.forEach((item) => {
            const index = groupDataBar.findIndex((gdbItem) => {
              gdbItem.category === item.category;
            });
            if (index === -1) {
              groupDataBar.push(item);
            } else {
              groupDataBar[index].amount = item.amount;
            }
          });

          const categories = await getCategories();

          categories.forEach((item) => {
            categoriesMap = { ...categoriesMap, [item.id]: item.name };
          });

          setBarData(
            dataBar.map<barDataItem>((item) => ({
              value: item.amount,
              label: categoriesMap[item.category],
            }))
          );
        }
      } catch (error) {
        console.error(error);
      }
    };

    getTransactions();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={{ padding: 12 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 25,
                  textAlign: "center",
                }}
              >
                Chart
              </Text>
            </View>
            <View>
              <BarChart
                barWidth={22}
                noOfSections={3}
                barBorderRadius={4}
                frontColor="lightgray"
                data={barData}
                yAxisThickness={0}
                xAxisThickness={0}
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
