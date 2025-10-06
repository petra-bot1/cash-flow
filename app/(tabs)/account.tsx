import Button from "@/components/Button";
import { TAccount } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { v7 as uuid } from "uuid";

export default function AccountScreen() {
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const [accounts, setAccounts] = useState<TAccount[]>([]);

  useEffect(() => {
    const getAccounts = async () => {
      try {
        const accountsStr = await AsyncStorage.getItem("accounts");
        if (accountsStr) setAccounts(JSON.parse(accountsStr));
      } catch (error) {
        console.error(error);
      }
    };

    getAccounts();
  }, []);

  const handleSave = async () => {
    try {
      let data = [{ id: uuid(), name, balance: parseInt(balance) }];
      const currentData = await AsyncStorage.getItem("accounts");
      if (currentData != null) {
        const currentDataArr = JSON.parse(currentData);
        data = data.concat(currentDataArr);
      }
      await AsyncStorage.setItem("accounts", JSON.stringify(data));
      setName("");
      setBalance("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <View style={{ padding: 12 }}>
            <Text
              style={{ fontWeight: "bold", fontSize: 25, textAlign: "center" }}
            >
              Accounts
            </Text>

            <View style={{ marginTop: 12, gap: 12 }}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Account Name"
                keyboardType="default"
                style={styles.input}
              />
              <TextInput
                placeholder="Balance"
                keyboardType="numeric"
                style={styles.input}
                value={balance}
                onChangeText={setBalance}
              />

              <Button onPress={handleSave}>Save</Button>
            </View>

            <View style={{ marginTop: 12, gap: 8 }}>
              {accounts.map((account) => (
                <View
                  key={account.id}
                  style={{
                    backgroundColor: "lightgray",
                    borderRadius: 12,
                    padding: 8,
                  }}
                >
                  <Text>{account.name}</Text>
                  <Text>{account.balance}</Text>
                </View>
              ))}
            </View>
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
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
  },
});
