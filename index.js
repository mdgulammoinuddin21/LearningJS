const employee1 = {
    name: "Moinuddin",
    age: 23
};

const employee2 = {
    name: "Rahul",
    age: 25
};

function display(city, country) {
    console.log(this.name);
    console.log(this.age);
    console.log(city, country);
}

//call(), apply(), bind()
display.call(employee1, "BBSR", "India");
display.apply(employee2, ["CTC", "India"]);
const newDisplay = display.bind(employee1);

newDisplay("Delhi", "India");

// employee1.display = display;

// employee1.display();



const employees = [
    { id: 1, name: "Moinuddin", salary: 30000},
    { id: 2, name: "Rahul", salary: 50000},
    { id: 3, name: "Amit", salary: 25000},
    { id: 4, name: "John", salary: 60000},
    { id: 5, name: "Kiran", salary: 40000}
];

// 1. forEach()
employees.forEach(employee => {
    console.log(employee.name, employee.salary);
});

// 2. map()
const names = employees.map(employee => employee.name);
console.log(names);

// 3. filter()
const filteredEmployees = employees.filter(
    employee => employee.salary > 35000
);
console.log(filteredEmployees);

// 4. reduce()
const totalSalary = employees.reduce(
    (acc, employee) => acc + employee.salary, 0
);
console.log("Total Salary: ", totalSalary);
