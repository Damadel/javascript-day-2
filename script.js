// function showMassage() {
//   alert("hello , world");
// }
// showMassage();

// function sayHi() {
//   alert("Hi");
// }
// sayHi();
// sayHi();
// sayHi();

// function sayHi(n) {
//   alert("Hi " + n);
// }

// sayHi("Abdullahi");
// sayHi("Ali");
// sayHi("Sara");


// ==================================================================================================

// Function that checks access for ONE person
function checkAccess(age, hasID, hasPaid) {
  if (age < 18) {
    console.log("Too young");
  } else if (!hasID) {
    console.log("ID required");
  } else if (!hasPaid) {
    console.log("Payment required");
  } else {
    console.log("Access granted");
  }
}

// Loop to check MULTIPLE people
for (let i = 1; i <= 4; i++) {
  console.log("Checking user " + i + ":");

  if (i === 1) {
    checkAccess(16, true, true);   // underage
  } else if (i === 2) {
    checkAccess(25, false, true);  // no ID
  } else if (i === 3) {
    checkAccess(30, true, false);  // not paid
  } else if (i === 4) {
    checkAccess(22, true, true);   // full access
  }

  console.log("");
}

