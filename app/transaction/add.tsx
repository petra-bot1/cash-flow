import { getAccounts, updateBalance } from "@/utils/database";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import { useEffect, useState } from "react";
import {
    Button,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { v7 as uuid } from "uuid";
import { TAccount } from "../types";

export default function TransactionAddScreen() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [accounts, setAccounts] = useState<TAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState("");

  const handleSave = async () => {
    try {
      let data = [
        {
          id: uuid(),
          name,
          amount: parseInt(amount),
          type,
          account: {
            id: selectedAccount,
            name: accounts.find(({ id }) => {
              return id === selectedAccount;
            })?.name,
          },
          date: Date.now(),
        },
      ];
      const currentData = await AsyncStorage.getItem("transactions");
      if (currentData != null) {
        const currentDataArr = JSON.parse(currentData);
        data = data.concat(currentDataArr);
      }
      await AsyncStorage.setItem("transactions", JSON.stringify(data));
      await updateBalance(selectedAccount, type, parseInt(amount));
      setName("");
      setAmount("");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    (async () => {
      const accounts = await getAccounts();
      setAccounts(accounts);
      if (accounts.length !== 0) {
        setSelectedAccount(accounts[0].id);
      }
    })();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <View style={styles.container}>
            <View
              style={{
                borderWidth: 1,
                borderRadius: 10,
                flexDirection: "row",
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  flex: 1,
                  paddingVertical: 6,
                  backgroundColor: type === "income" ? "green" : "white",
                }}
              >
                <Pressable onPress={() => setType("income")}>
                  <Text style={{ textAlign: "center" }}>Income</Text>
                </Pressable>
              </View>
              <View
                style={{
                  flex: 1,
                  paddingVertical: 6,
                  backgroundColor: type === "expense" ? "red" : "white",
                }}
              >
                <Pressable onPress={() => setType("expense")}>
                  <Text style={{ textAlign: "center" }}>Expense</Text>
                </Pressable>
              </View>
            </View>

            <View style={{ gap: 8 }}>
              <TextInput
                style={styles.input}
                placeholder="Name"
                keyboardType="default"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                }}
              />
              <TextInput
                style={styles.input}
                placeholder="Amount"
                keyboardType="numeric"
                value={amount}
                onChangeText={(text) => {
                  setAmount(text);
                }}
              />
            </View>

            <View style={{ borderWidth: 1, borderRadius: 10 }}>
              <Picker
                selectedValue={selectedAccount}
                onValueChange={(id) => {
                  setSelectedAccount(id);
                }}
              >
                {accounts.map(({ id, name }) => {
                  return <Picker.Item label={name} value={id} key={id} />;
                })}
              </Picker>
            </View>

            <Button title="Save" onPress={handleSave} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    gap: 12,
  },
  input: {
    height: 40,
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,
  },
});
