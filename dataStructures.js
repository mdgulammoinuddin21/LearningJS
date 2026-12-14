const employees = new Map();

employees.set(101, "Rahul");
employees.set(102, "Priya");

console.log(employees.get(101)); // Rahul
console.log(employees.has(102)); // true
console.log(employees.size);     // 2

const skills = new Set();

skills.add("Java");
skills.add("JavaScript");
skills.add("Java"); // Duplicate ignored

console.log(skills);      // {"Java", "JavaScript"}
console.log(skills.size); // 2

const employee = { name: "Rahul" };

const metadata = new WeakMap();
metadata.set(employee, { salary: 30000 });

console.log(metadata.get(employee));
// { salary: 30000 }

const employee2 = { name: "Rahul" };
const emp = {name: "Rahul"};

const processedEmployees = new WeakSet();
processedEmployees.add(employee2);

console.log(processedEmployees.has(emp)); // false, b'coz it checks the reference not the content