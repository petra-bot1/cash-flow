const pertama = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("pertama");
      resolve();
    }, 1000);
  });
};

const kedua = () => {
  console.log("kedua");
};

(async () => {
  await pertama();
  kedua();
})();
