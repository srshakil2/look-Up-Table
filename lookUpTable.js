// lookUpTable.js is order of O(1) time complexity. It takes less run time.

const peoples = [
  { id: 1, name: "Rahim", old: 25, gender: "male" },
  { id: 2, name: "Karim", old: 30, gender: "male" },
  { id: 3, name: "Rina", old: 22, gender: "female" },
  { id: 4, name: "Mina", old: 28, gender: "female" },
  { id: 5, name: "Sabbir", old: 27, gender: "male" },
  { id: 6, name: "Tania", old: 24, gender: "female" },
];

const lookUpTable = peoples.reduce((acc, person) => {
  acc[person.id] = person;
  return acc;
}, {});
console.log(lookUpTable[4]); // O(1) time complexity. It takes less run time.

let allPerson = [];
for (let people in lookUpTable) {
  allPerson.push(lookUpTable[people]);
}
console.log(allPerson); // O(n) time complexity. It takes more run time.
