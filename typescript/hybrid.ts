class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {
    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }

    attendClass(): void {
        console.log("Roll Number:", this.rollNo);
        console.log(this.name + " is attending class");
    }
}

class Teacher extends Person {
    subject: string;

    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }

    teach(): void {
        console.log(this.name + " is teaching " + this.subject);
    }
}

interface Researcher {
    conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
    researchTopic: string;

    constructor(name: string, age: number, rollNo: number, researchTopic: string) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }

    conductResearch(): void {
        console.log("Conducting research on:", this.researchTopic);
    }

    submitThesis(): void {
        console.log(this.name + " submitted the thesis");
    }
}

let person = new Person("Ramesh", 40);
person.displayDetails();

let student = new Student("Ram", 21, 101);
student.displayDetails();
student.attendClass();

let teacher = new Teacher("Suresh", 35, "TypeScript");
teacher.displayDetails();
teacher.teach();

let researcher = new ResearchStudent( 
    "Sai", 23, 102, "Artificial Intelligence"
);

researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();
export {};

/*
class User {
    userId: number;
    name: string;

    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }

    login(): void {
        console.log(this.name + " logged in");
    }

    logout(): void {
        console.log(this.name + " logged out");
    }
}

class Customer extends User {

    constructor(userId: number, name: string) {
        super(userId, name);
    }

    placeOrder(): void {
        console.log(this.name + " placed an order");
    }

    viewOrders(): void {
        console.log(this.name + " is viewing orders");
    }
}

class Seller extends User {

    constructor(userId: number, name: string) {
        super(userId, name);
    }

    addProduct(): void {
        console.log(this.name + " added a product");
    }

    manageProducts(): void {
        console.log(this.name + " is managing products");
    }
}

class PremiumCustomer extends Customer {
    discount: number;

    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }

    applyDiscount(): void {
        console.log("Discount Applied:", this.discount + "%");
    }
}

interface Payable {
    makePayment(): void;
}

class PremiumBuyer extends PremiumCustomer implements Payable {
    membership: string;

    constructor(userId: number, name: string, discount: number, membership: string) {
        super(userId, name, discount);
        this.membership = membership;
    }

    buyProduct(): void {
        console.log(this.name + " purchased a product");
        console.log("Membership:", this.membership);
    }

    makePayment(): void {
        console.log("Payment Successful");
    }
}

let user = new User(101, "Ram");
user.login();
user.logout();

let customer = new Customer(102, "Ravi");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

let seller = new Seller(103, "Suresh");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();

let premium = new PremiumCustomer(104, "Basha", 10);
premium.login();
premium.applyDiscount();
premium.logout();

let buyer = new PremiumBuyer(105, "Sai", 20, "Gold");

buyer.login();
buyer.placeOrder();
buyer.viewOrders();
buyer.applyDiscount();
buyer.buyProduct();
buyer.makePayment();
buyer.logout();

*/
