const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

allStudents = [...sectionA, ...sectionB, "Faith"];
console.log("AllStudent:" ,allStudent);

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};
const { brand, model, owner: { name, age } } = car;
console.log(brand, model, name, age);

const grades = [75, 80, 90];

const updatedGrades = grades.map(grade => grade + 5);
console.log(updatedGrades);
