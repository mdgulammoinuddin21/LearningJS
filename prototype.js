function Employee(name) {
    this.name = name;
}

const employee1 = new Employee("Moinuddin");

console.log(Employee.prototype);
console.log(Object.getPrototypeOf(employee1) === Employee.prototype);
console.log(Object.getPrototypeOf(Employee.prototype) === Object.prototype);