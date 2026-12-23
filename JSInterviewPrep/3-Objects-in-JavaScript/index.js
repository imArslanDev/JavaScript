// Object Literals = WE Use {} in Object Literals
const person1 = {
  fName: "HM",
  lName: "Arslan",
  contact: "012345",
  getName: function () {
    return "Arslan"
  },
  getContact() {}
}


const person2 = {
  fName: "Jhon",
  lName: "Doe",
  contact: "0123456789",
  getName: function () {
    return "Jhon"
  }
}

const person3 = {
  fName: "Jane",
  lName: "Doe",
  contact: "012345",
  getName: function () {
    return "Jhon"
  }
}

console.log(person2.getName())