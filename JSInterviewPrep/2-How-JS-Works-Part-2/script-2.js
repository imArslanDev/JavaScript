console.log("Start of script 2");

setTimeout(() => {
  console.log("This is from the Task Queue (setTimeout)");
}, 0);

Promise.resolve().then(() => {
  console.log("This is from the Microtask Queue (Promise)");
});

console.log("End of script");


// Example of Microtask Starvation Concept
function starveMicrotasks(count = 0) {
  if (count > 5) return; // Safe demo cap (remove to actually starve)
  console.log("Microtask iteration:", count);

  Promise.resolve().then(() => {
    starveMicrotasks(count + 1);
  });
}

starveMicrotasks();

// Jab pehla Promise resolve hota hai, to wo agla microtask queue mein daal deta hai.
// Agar ye chain infinite ho jaye (har microtask naya microtask schedule karta rahe),
// to Event Loop kabhi Microtask Queue ko completely empty nahi kar payega.
// Is wajah se Task Queue (setTimeout, UI events) aur browser rendering forever wait
// karti rehti hai — is concept ko Microtask Starvation kehte hain.
