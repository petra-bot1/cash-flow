import Screen from "@/components/Screen";
import { TAccount, TTransaction } from "@/types";
import {
  deleteTransaction,
  getAccounts,
  getTransaction,
  updateTransaction,
} from "@/utils/database";
import { Picker } from "@react-native-picker/picker";
import { useGlobalSearchParams, useRouter } from "expo-router";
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

const TransactionEditScreen = () => {
  const { transactionId } = useGlobalSearchParams<{ transactionId: string }>();
  const [transaction, setTransaction] = useState<TTransaction>();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [accounts, setAccounts] = useState<TAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState("");
  const router = useRouter();

  const handleSave = async () => {
    try {
      let data = {
        id: transaction!.id,
        name,
        amount: parseInt(amount),
        type,
        account: {
          id: selectedAccount,
          name: accounts.find(({ id }) => {
            return id === selectedAccount;
          })!.name,
        },
        date: Date.now(),
        category:"",
      };

      if (await updateTransaction(data)) {
        router.navigate("/");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    try {
      if (await deleteTransaction(transaction!.id)) {
        router.navigate("/");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    (async () => {
      setAccounts(await getAccounts());
    })();

    if (transaction) {
      setName(transaction.name);
      setAmount(transaction.amount.toString());
      setType(transaction.type);
      setSelectedAccount(transaction.account.id);
    } else {
      (async () => {
        setTransaction(await getTransaction(transactionId));
      })();
    }
  }, [transactionId, transaction]);

  return (
    <Screen>
      {transaction && (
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
            <Button title="Delete" onPress={handleDelete} />
          </View>
        </ScrollView>
      )}
    </Screen>
  );
};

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

export default TransactionEditScreen;
