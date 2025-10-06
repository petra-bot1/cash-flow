// const users = [
//   { age: 24, name: "Fauzan" },
//   { age: 20, name: "Azmi" },
//   { age: 14, name: "Petra" },
// ];

// const user = users.find((item) => {
//   return item.age === 10;
// });

// user?.name;

// const adults = users.filter((user) => {
//   return user.age >= 17;
// });

// const birthday = new Date(Date.now());
// birthday.toLocaleString("id-ID");

// const pertama = () => {
//   return {
//     satu: 1,
//     dua: "dua",
//   };
// };

// const kedua = new Promise(() => {});

// // Asyncronous
// fetch("https://google.com");
// fetch("https://youtube.com");
// console.log("Data selesai diambil");

const prom = await(
  new Promise<string>((resolve, reject) => {
    resolve("");
  })
);

const hello = (param: any): boolean => {
  return false;
};

function hai(param: any): boolean {
  return true;
}

const pertama = <T>(): T => {
  return {} as T;
};

const p1 = pertama<{ name: string }>();
p1.name;
// p1.age;

interface T2 {
  name: string;
  age: number;
}

const p2 = pertama<T2>();
p2.name;
p2.age;
