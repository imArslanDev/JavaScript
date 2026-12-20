console.log("Global Execution Context starts");

var globalVariable = "I am a global variable";

console.log(globalVariable);
globalFunction();

console.log("Global Execution Context ends");

var globalFunction = function () {
  console.log("Inside global function");
}

// Ab Error Ayega BCZ GEC me globalFunction ki value memory ma Undeifend ha so jab undeifned ko call koge to ye eror ayega: globalFunction is not a function