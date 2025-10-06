import Button from "@/components/Button";
import { TTransaction } from "@/types";
import Entypo from '@expo/vector-icons/Entypo';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


export default function HomeScreen() {
  const [transactions, setTransactions] = useState<TTransaction[]>([]);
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
        if (transactionsStr) setTransactions(JSON.parse(transactionsStr));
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

              <Button
                onPress={() => {
                  router.navigate("/transaction/add");
                }}
                style={{ borderRadius: 100, aspectRatio: "1/1" }}
              >
                <Entypo name="plus" size={24} color="black" />
              </Button>
            </View>
            <View style={{ marginTop: 12, gap: 8 }}>
              {transactions.map((transaction) => (
                <Pressable
                  onPress={() =>
                    router.navigate({
                      pathname: "/transaction/[transactionId]/edit",
                      params: {
                        transactionId: transaction.id,
                      },
                    })
                  }
                  key={transaction.id}
                >
                  <View
                    key={transaction.id}
                    style={{
                      backgroundColor: "lightgray",
                      borderRadius: 12,
                      padding: 8,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                      }}
                    >
                      <Text
                        style={{
                          flex: 1,
                        }}
                      >
                        {transaction.name}
                      </Text>
                      <Text
                        style={{
                          textAlign: "right",
                          color:
                            transaction.type === "income" ? "green" : "red",
                        }}
                      >
                        Rp {transaction.amount.toLocaleString("en-US")}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ flex: 1 }}>
                        {transaction.account.name}
                      </Text>
                      <Text style={{ textAlign: "right" }}>
                        {new Date(transaction.date).toLocaleString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        })}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
