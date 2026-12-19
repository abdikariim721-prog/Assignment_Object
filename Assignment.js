// Q1. Create a Student Object
let student1 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "A"
};
console.log(student1);
// Q2. Create a Car Object (Dot Notation)
let car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};
console.log(car.brand);
console.log(car.model);
// Q3. Create a Book Object (Bracket Notation)
let book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};
console.log(book["title"]);
console.log(book["author"]);
// Q4. Change Student Age and Grade
let student2 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
student2.age = 21;
student2.grade = "A";
console.log(student2);
// Q5. Change City Using Bracket Notation
let customer1 = {
    name: "Hodan",
    phone: "061-000-000-0",
    city: "Mogadishu"
};
customer1["city"] = "Hargeisa";
console.log(customer1);
// Q6. Add New Properties
let student3 = {
    name: "Amina",
    major: "Data Science"
};
student3.nationality = "Somali";
student3["phoneNumber"] = "0615555555";
console.log(student3);
// Q7. Add a greet() Method
let student4 = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",

    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
student4.greet();
// Q8. Bank Account with showBalance()
let bankAccount = {
    holderName: "Mohamed",
    balance: 2500,

    showBalance: function() {
        console.log("Holder Name: " + this.holderName);
        console.log("Balance: " + this.balance);
    }
};
bankAccount.showBalance();
// Q9. Product calculateTotal() Method
let product1 = {
    name: "Laptop",
    price: 750,
    quantity: 10,

    calculateTotal: function() {
        return this.price * this.quantity;
    }
};
console.log("Total: " + product1.calculateTotal());
// Q10. Employee Object Using for...in Loop
let employee1 = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};
for (let key in employee1) {
    console.log(key + ": " + employee1[key]);
}
// Q11. Object.keys()
let student5 = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};
console.log(Object.keys(student5));
// Q12. Object.values()
let student6 = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};
console.log(Object.values(student6));
// Q13. Object.entries()
let product2 = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};
console.log(Object.entries(product2));
// Q14. Student Object with Courses Array
let student7 = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};

console.log("Student Name: " + student7.name);
console.log("Courses: " + student7.courses);
console.log(student7.courses);
// Q15. Employee Object with Skills Array
let employee2 = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log("Employee Name: " + employee2.name);
console.log("Skills: " + employee2.skills);
console.log(employee2.skills);
// Q16. Restaurant Object with Menu Array
let restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log("Restaurant: " + restaurant.name);
console.log("First Menu: " + restaurant.menu[0]);
console.log("Last Menu: " + restaurant.menu[3]);
// Q17. Add and Change Courses
let student8 = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
};
student8.courses.push("NLP");
student8.courses[3] = "SQL";
console.log(student8);
// Q18. Nested Address Object
let student9 = {
    name: "Abdullahi",

    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};
console.log("Name: " + student9.name);
console.log("City: " + student9.address.city);
// Q19. Nested Account Object
let customer2 = {
    name: "Khadra",

    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};
console.log("Customer Name: " + customer2.name);
console.log("Account Balance: " + customer2.account.balance);
// Q20. Nested Contact Object
let employee3 = {
    name: "Hassan",
    position: "IT Manager",

    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};
employee3.contact.phone = "0615555555";
console.log(employee3.contact);
// Q21. Student Object with Array and Nested Object
let student10 = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],

    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};
console.log("Name: " + student10.name);
console.log("Second Course: " + student10.courses[1]);
console.log("City: " + student10.address.city);
// Q22. Product Object with Features and Supplier
let product3 = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],

    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};
console.log("Product Name: " + product3.name);
console.log("Features:");
console.log(product3.features);
console.log("Supplier Name: " + product3.supplier.name);
// Q23. Student Constructor Function
function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

let student11 = new Student("Ali", 20, "Computer Science");
let student12 = new Student("Amina", 22, "Data Science");

console.log(student11);
console.log(student12);

console.log("Student 1 Name: " + student11.name);
console.log("Student 1 Age: " + student11.age);
console.log("Student 1 Major: " + student11.major);

console.log("Student 2 Name: " + student12.name);
console.log("Student 2 Age: " + student12.age);
console.log("Student 2 Major: " + student12.major);
// Q24. Create a Car Class
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log("Brand: " + this.brand);
        console.log("Year: " + this.year);
    }
}

let car1 = new Car("Toyota", 2022);
let car2 = new Car("BMW", 2024);

car1.showInfo();
car2.showInfo();
// Q25. Working with JSON (parse and stringify)
let jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

let student13 = JSON.parse(jsonData);

console.log("Student Name: " + student13.name);
console.log("Courses:");
console.log(student13.courses);

student13.university = "Jamhuriya University";

let updatedJSON = JSON.stringify(student13);

console.log("Updated JSON:");
console.log(updatedJSON);