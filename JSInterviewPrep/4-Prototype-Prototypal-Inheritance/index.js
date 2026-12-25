// In JS everything is an Object

// Section 1
// const person1 = {
//   fName: "HM",
//   lName: "Arslan",
//   getFullName() {
//     return `${this.fName} ${this.lName}`
//   }
// }

// const person2 = {
//   fName: "HM",
//   lName: "Arslan",
//   getFullName() {
//     return `${this.fName} ${this.lName}`
//   }
// }

// This is actualty Violation of DRY Priniciple Below is the Better Solution Object.create()

// Section 2
const person1 = {
  fName: "HM",
  lName: "Arslan",
  getFullName() {
    return `${this.fName} ${this.lName}`
  }
}

const person2 = Object.create(person1)
console.log("Person 1:", person1)
console.log("Person 2:", person2)
console.log(person2.getFullName())


// BCZ Person2 __proto__ refrencing to Person1 so I can do this
// Person2 Ko use krta hua Person1 ki value change
person2.__proto__.fName = "Hack"
console.log(person1.fName)

// Section 3

let myName = "HM Arslan"
console.log(myName);
console.log(myName.__proto__) // It Points to String Class