// 1.Task: Array Filtering and Mapping
const people = [
  {
    name: "Alice",
    age: 25,
    gender: "female",
  },
  {
    name: "Bob",
    age: 30,
    gender: "male",
  },
  {
    name: "Charlie",
    age: 35,
    gender: "male",
  },
  {
    name: "Diana",
    age: 40,
    gender: "female",
  },
  {
    name: "Eve",
    age: 45,
    gender: "female",
  },
];

const filterPeople = (list) => {
  let onlyMens = [];
  const allMens = list.filter((p) => p.gender === "male");
  allMens.map((m) => onlyMens.push(m.name));
  return onlyMens.toString();
};

// console.log(filterPeople(people))




//************ */ 2.Task: Object Manipulation
const books = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
  },
  {
    title: "You Don’t Know JS",
    author: "Kyle Simpson",
    year: 2015,
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    year: 1999,
  },
  {
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    year: 2008,
  },
];

const AllBooks = (books) => {
  return books.map((b) => b.title);
};

// console.log(AllBooks(books))




//************* */ 3.Task: Function Composition

const square = (num) => num * num;

const double = (num) => num * 2;

const addFive = (num) => num + 5;

const composedFunction = (num) => {
  return addFive(double(square(num)));
};

// console.log(composedFunction(2));




//************ */ 4.Task: Sorting Objects
const cars = [
  { make: "Toyota", model: "Corolla", year: 2015 },
  { make: "BMW", model: "X5", year: 2020 },
  { make: "Honda", model: "Civic", year: 2010 },
  { make: "Tesla", model: "Model 3", year: 2023 },
];

const sortYear = (List) => {
  return List.sort((a, b) => a.year - b.year);
};

// console.log(sortYear(cars));




//*********** */ 5.Task: Find and Modify

const peopleList = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 },
];

const updateAgeByName = (list, personName, newAge) => {
  const person = list.find((p) => p.name === personName);

  if (person) {
    person.age = newAge;
  }

  return list;
};

// console.log(updateAgeByName(peopleList, "Bob", 32));




//********** */ 6.Task: Array Reduction

const numbers = [1, 2, 3, 4, 5, 6, 8, 10];

const sumNumbers = (arr) => {
  return arr.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
};

// console.log(sumNumbers(numbers)); 




//********* */ 7. Task: Leap Year Checker

const isLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};

// console.log(isLeapYear(2020));
// console.log(isLeapYear(1900)); 
// console.log(isLeapYear(2000)); 
// console.log(isLeapYear(2023)); 




//********* */ 8. Task: Unique Values

const numbersArray = [1, 2, 3, 4, 4, 5, 6, 6, 2];

const getUniqueNumbers = (arr) => {
  return [...new Set(arr)];
};

// console.log(getUniqueNumbers(numbersArray)); 




//**************** */ 09.Task: Advanced Sorting

const students = [
  { name: "Alice", grades: [80, 90, 85] },
  { name: "Bob", grades: [70, 75, 72] },
  { name: "Charlie", grades: [95, 92, 90] },
  { name: "Diana", grades: [88, 84, 86] }
];

const sortByAverageGrade = (students) => {
  return students.sort((a, b) => {
    const avgA =
      a.grades.reduce((sum, g) => sum + g, 0) / a.grades.length;

    const avgB =
      b.grades.reduce((sum, g) => sum + g, 0) / b.grades.length;
    return avgB - avgA; 
  });
};

// console.log(sortByAverageGrade(students));





//****************** */ 10. Task: Functional Programming - Reduce

const items = [
  { name: "Pen", quantity: 2, price: 10 },
  { name: "Notebook", quantity: 3, price: 50 },
  { name: "Pencil", quantity: 5, price: 5 }
];

const calculateTotalValue = (list) => {
  return list.reduce((total, item) => {
    return total + item.quantity * item.price;
  }, 0);
};

// console.log(calculateTotalValue(items)); 
