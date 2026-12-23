// 1. Object Literals = WE Use {} in Object Literals
// const person1 = {
//   fName: "HM",
//   lName: "Arslan",
//   contact: "012345",
//   getName: function () {
//     return "Arslan";
//   },
//   getContact() {},
// };

// const person2 = {
//   fName: "Jhon",
//   lName: "Doe",
//   contact: "0123456789",
//   getName: function () {
//     return "Jhon";
//   },
// };

// const person3 = {
//   fName: "Jane",
//   lName: "Doe",
//   contact: "012345",
//   getName: function () {
//     return "Jhon";
//   },
// };

// 2. Constructor Function
// For Normal Fucntions we use: camelCase = myName
// For Constructor Functions we use: PascalCase = MyName
/*
function Person(fName, lName, contact) {
  this.fName = fName;
  this.lName = lName;
  this.contact = contact;

  this.getName = function () {
    console.log(this.fName, this.lName);
  };
}

const person1 = new Person("HM", "Arslan", 123456789);
const person2 = new Person("Jhon", "Doe", 222111888);
const person3 = new Person("Jane", "Doe", 444222999);

console.log(person1);
person1.getName();
person2.getName();
person3.getName();
*/

// 3. Class Keyword
class Person {
  // Constructor is Responsible for the Base Initilization
  constructor(fName, lName, contact) {
    this.fName = fName;
    this.lName = lName;
    this.contact = contact;
  }
  // Your Can Define your remaining Blue Print here.
  getName = function () {
    console.log(this.fName, this.lName);
  };

  getContact = function () {
    console.log(this.contact)
  };
}

const person1 = new Person("HM", "Arslan", 123456789);
const person2 = new Person("Jhon", "Doe", 222111888);
const person3 = new Person("Jane", "Doe", 444222999);

console.log(person1);
person1.getContact()
person2.getName()
