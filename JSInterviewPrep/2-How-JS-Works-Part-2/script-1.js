console.log("Start of a Script");

// setTimeout(() => {
//   console.log("This is form the Task Queue (setTimeOut)");
// }, 0);

setTimeout(() => {
  console.log("A")
}, 0);

setTimeout(() => {
  console.log("B")
}, 0);

setTimeout(() => {
  console.log("C")
}, 2 * 1000);

console.log("End of Script");
console.log("Bye Bye")