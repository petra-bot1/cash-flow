export type TAccount = {
  id: string;
  name: string;
  balance: number;
};

export type TTransaction = {
  id: string;
  name: string;
  amount: number;
  account: Omit<TAccount, "balance">;
  type: "income" | "expense";
  date: number;
  category: string;
};

export type TCategory = {
  id: string;
  name: string;
};

type TDB = {
  accounts: TAccount[];
  transactions: TTransaction[];
};
