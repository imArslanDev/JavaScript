console.log("Start of script 2");

setTimeout(() => {
    console.log("This is from the Task Queue (setTimeout)");
}, 0);

Promise.resolve().then(() => {
    console.log("This is from the Microtask Queue (Promise)");
});

console.log("End of script");