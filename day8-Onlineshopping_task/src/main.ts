import { User } from "./models/User";
import { Customer, Order } from "./models/Customer";
import { Admin } from "./models/Admin";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

console.log("===== ONLINE SHOPPING MANAGEMENT SYSTEM =====");

// Generic Storage

let productStorage = new Storage<Product>();
let customerStorage = new Storage<Customer>();
let orderStorage = new Storage<Order>();

// Creating Admin and Customer Objects

let admin = new Admin(
    101, "Ram", "ram@gmail.com", productStorage
);

let customer = new Customer(
    102, "Sai", "sai@gmail.com", productStorage, orderStorage
);

customerStorage.addItem(customer);

// Abstraction and Runtime Polymorphism

console.log("\n===== USER ROLES =====");

let users: User[] = [admin, customer];

for (let user of users) {
    user.login();
    user.displayRole();
}

// Creating Products

let product1 = new Product(1, "Laptop", 50000);
let product2 = new Product(2, "Mobile", 20000);
let product3 = new Product(3, "Keyboard", 1500);

// Adding Products

console.log("\n===== ADD PRODUCTS =====");

admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);

// Updating Product

console.log("\n===== UPDATE PRODUCT =====");

admin.updateProduct(1, 45000);

// Deleting Product

console.log("\n===== DELETE PRODUCT =====");

admin.deleteProduct(3);

// Encapsulation

console.log("\n===== ENCAPSULATION =====");

product1.setPrice(-500);

console.log("Current Price:", product1.getPrice());

// Customer Viewing Products

console.log("\n===== VIEW PRODUCTS =====");

customer.viewProducts();

// Method Overloading

console.log("\n===== ORDER WITH ONE ARGUMENT =====");

customer.placeOrder("Laptop");

console.log("\n===== ORDER WITH TWO ARGUMENTS =====");

customer.placeOrder("Mobile", 2);

console.log("\n===== ORDER WITH THREE ARGUMENTS =====");

customer.placeOrder("Laptop", 2, "SAVE10");

// Namespace

console.log("\n===== SHOPPING UTILITIES =====");

let discountedPrice = ShoppingUtils.calculateDiscount(50000, 10);

console.log("Discounted Price:", discountedPrice);

let total = ShoppingUtils.calculateTotal(discountedPrice, 2);

console.log("Total Amount:", total);

// Generic Product Storage

console.log("\n===== PRODUCT STORAGE =====");

productStorage.getItem(0).displayProduct();

console.log("Total Products:", productStorage.getAllItems().length);

// Generic Customer Storage

console.log("\n===== CUSTOMER STORAGE =====");

customerStorage.getItem(0).displayRole();

console.log("Total Customers:", customerStorage.getAllItems().length);

// Generic Order Storage

console.log("\n===== ORDER STORAGE =====");

console.log(orderStorage.getAllItems());

console.log("Total Orders:", orderStorage.getAllItems().length);

// Access Specifiers

console.log("\n===== ACCESS SPECIFIERS =====");

// Public property
console.log("User ID:", customer.userId);

// Private property - Cannot access outside the class
// console.log(product1.price);

// Protected property - Cannot access outside the class
// and its subclasses
// console.log(customer.name);

console.log("\n===== APPLICATION COMPLETED =====");