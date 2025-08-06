"use strict";
let firstName = "john";
let lastName = "doe";
firstName = firstName[0].toUpperCase() + firstName.substring(1);
lastName = lastName[0].toUpperCase() + lastName.substring(1);
let fullName = firstName + " " + lastName;
console.log(fullName);
