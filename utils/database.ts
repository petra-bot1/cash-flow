import { TAccount, TCategory, TTransaction } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const getAccounts = async () => {
  try {
    const accountsStr = await AsyncStorage.getItem("accounts");
    if (accountsStr) {
      const accounts = JSON.parse(accountsStr) as TAccount[];
      return accounts;
    } else {
      throw new Error("Accounts not found");
    }
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getTransaction = async (transactionId: string) => {
  try {
    const transactionsStr = await AsyncStorage.getItem("transactions");

    if (transactionsStr) {
      const transactions = JSON.parse(transactionsStr) as TTransaction[];
      const result = transactions.find((item) => {
        return item.id === transactionId;
      });
      if (result) {
        return result;
      } else {
        throw new Error("Transaction not found");
      }
    }
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export const updateTransaction = async (transaction: TTransaction) => {
  try {
    const transactionsStr = await AsyncStorage.getItem("transactions");

    if (transactionsStr) {
      const transactions = JSON.parse(transactionsStr) as TTransaction[];
      const updatedTransactions = transactions.map((item) => {
        if (item.id != transaction.id) return item;

        return transaction;
      });
      await AsyncStorage.setItem(
        "transactions",
        JSON.stringify(updatedTransactions)
      );
      return true;
    } else {
      throw new Error("Transactions not found");
    }
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const deleteTransaction = async (transactionId: string) => {
  try {
    const transactionStr = await AsyncStorage.getItem("transactions");

    if (transactionStr) {
      const transactions = JSON.parse(transactionStr) as TTransaction[];
      const filteredTransactions = transactions.filter((item) => {
        return item.id !== transactionId;
      });

      await AsyncStorage.setItem(
        "transactions",
        JSON.stringify(filteredTransactions)
      );

      return true;
    }
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const updateBalance = async (
  accountId: string,
  type: "income" | "expense",
  amount: number
) => {
  try {
    const accountsStr = await AsyncStorage.getItem("accounts");

    if (accountsStr) {
      const accounts = JSON.parse(accountsStr) as TAccount[];
      const updatedAccounts = accounts.map((item) => {
        if (item.id !== accountId) return item;

        return {
          ...item,
          balance:
            type === "income" ? item.balance + amount : item.balance - amount,
        };
      });

      console.log(accountId);
      console.log(updatedAccounts);

      await AsyncStorage.setItem("accounts", JSON.stringify(updatedAccounts));

      return true;
    } else {
      throw new Error("Account not found");
    }
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const deleteCategory = async (categoryId: string) => {
  try {
    const categoriesStr = await AsyncStorage.getItem("categories");

    if (categoriesStr) {
      const categories = JSON.parse(categoriesStr) as TCategory[];
      const filteredCategories = categories.filter((item) => {
        return item.id !== categoryId;
      });

      await AsyncStorage.setItem(
        "categories",
        JSON.stringify(filteredCategories)
      );

      return true;
    }
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const getCategories = async () => {
  try {
    const categoriesStr = await AsyncStorage.getItem("categories");
    if (categoriesStr) {
      const categories = JSON.parse(categoriesStr) as TCategory[];
      return categories;
    } else {
      throw new Error("Categories not found");
    }
  } catch (error) {
    console.error(error);
    return [];
  }
};

