let savedResolve, savedReject;

const myPromise = new Promise((resolve, reject) => {
  savedResolve = resolve;
  savedReject = reject;
});

myPromise
  .then((value) => console.log("Promise Resolved: ", value))
  .catch((err) => console.log("Promise Rejected: ", err));

  setTimeout(() => {
    savedReject("Kono akata error hoye gese");
  }, 3000);
  
  savedResolve("He he etai bastob");