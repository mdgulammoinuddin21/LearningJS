
const employees = [
    {
        id: 101,
        name: "Moinuddin",
        age: 23,
        salary: 40000,
        department: "IT",
        address: {
            city: "Hyderabad",
            country: "India"
        }
    },
    {
        id: 102,
        name: "Rahul",
        age: 25,
        salary: 50000,
        department: "HR",
        address: {
            city: "Bangalore",
            country: "India"
        }
    },
    {
        id: 103,
        name: "Amit",
        age: 22,
        salary: 35000,
        department: "IT",
        address: {
            city: "Chennai",
            country: "India"
        }
    }
];

// 1. Object.keys()
// Get all property names of the first employee

console.log("1. OBJECT KEYS");

const keys = Object.keys(employees[0]);

console.log(keys);


// 2. Object.values()
// Get all property values of the first employee

console.log("\n2. OBJECT VALUES");

const values = Object.values(employees[0]);

console.log(values);


// 3. Object.entries()
// Get key-value pairs of the first employee

console.log("\n3. OBJECT ENTRIES");

const entries = Object.entries(employees[0]);

console.log(entries);


// Iterate over entries

for (const [key, value] of entries) {
    console.log(`${key}:`, value);
}


// 4. Object.assign()
// Add additional information to an employee

console.log("\n4. OBJECT ASSIGN");

const additionalInfo = {
    experience: "2 years",
    skills: ["Java", "Spring Boot", "React"]
};

const updatedEmployee = Object.assign(
    {},
    employees[0],
    additionalInfo
);

console.log("Original:", employees[0]);
console.log("Updated:", updatedEmployee);


// 5. SHALLOW COPY

console.log("\n5. SHALLOW COPY");

const shallowCopy = { ...employees[0] };

// Modify outer property
shallowCopy.name = "John";

// Modify nested property
shallowCopy.address.city = "Mumbai";

console.log("Original:", employees[0]);
console.log("Shallow Copy:", shallowCopy);


// 6. DEEP COPY

console.log("\n6. DEEP COPY");

const deepCopy = structuredClone(employees[1]);

// Modify outer property
deepCopy.name = "Kiran";

// Modify nested property
deepCopy.address.city = "Delhi";

console.log("Original:", employees[1]);
console.log("Deep Copy:", deepCopy);
