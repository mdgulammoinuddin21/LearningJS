
const employees = [
    {
        id: 1,
        name: "Moinuddin",
        age: 23,
        salary: 30000,
        department: "IT",
        skills: ["Java", "Spring Boot"]
    },
    {
        id: 2,
        name: "Rahul",
        age: 25,
        salary: 50000,
        department: "HR",
        skills: ["Communication", "Management"]
    },
    {
        id: 3,
        name: "Amit",
        age: 22,
        salary: 25000,
        department: "IT",
        skills: ["JavaScript", "React"]
    },
    {
        id: 4,
        name: "John",
        age: 28,
        salary: 60000,
        department: "Finance",
        skills: ["Excel", "Accounting"]
    },
    {
        id: 5,
        name: "Kiran",
        age: 24,
        salary: 40000,
        department: "IT",
        skills: ["Node.js", "MongoDB"]
    }
];


// 1. find() - Find an employee by ID

const employee = employees.find(emp => emp.id === 3);

console.log("Employee with ID 3:");
console.log(employee);


// 2. some() - Check if at least one employee earns more than 50000

const hasHighSalary = employees.some(emp => emp.salary > 50000);

console.log("\nHas employee earning more than 50000?");
console.log(hasHighSalary);


// 3. every() - Check if all employees are older than 18

const allAdults = employees.every(emp => emp.age > 18);

console.log("\nAre all employees older than 18?");
console.log(allAdults);


// 4. flat() - Flatten a nested array

const departmentGroups = [
    ["Moinuddin", "Amit"],
    ["Rahul", "John"],
    ["Kiran"]
];

const allNames = departmentGroups.flat();

console.log("\nAll employee names:");
console.log(allNames);


// 5. flatMap() - Extract all employee skills into one array

const allSkills = employees.flatMap(emp => emp.skills);

console.log("\nAll employee skills:");
console.log(allSkills);


// 6. sort() - Sort employees by salary (ascending)

const sortedEmployees = employees.toSorted((a, b) => {
    return a.salary - b.salary;
});

console.log("\nEmployees sorted by salary:");
console.log(sortedEmployees);
