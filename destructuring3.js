const person1 = {
  firstName: 'shiva',
  lastName: 'Sirikonda',
  age: 23,
  job: "software developer",
};

const person2 = {
  firstName: 'kumar',
  lastName: 'varma',
  age: 34
};

const {firstName, lastName, age, job="Unemployed"} = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);