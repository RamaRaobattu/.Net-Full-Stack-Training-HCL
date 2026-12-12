"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email, productStorage, orderStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
        this.orderStorage = orderStorage;
    }
    displayRole() {
        console.log(this.name + " is a Customer");
    }
    viewProducts() {
        let products = this.productStorage.getAllItems();
        console.log("Available Products:");
        for (let product of products) {
            product.displayProduct();
            console.log("--------------------");
        }
    }
    placeOrder(productName, quantity = 1, couponCode = "") {
        let products = this.productStorage.getAllItems();
        let product = products.find(p => p.getProductName() === productName);
        if (!product) {
            console.log("Product not found");
            return;
        }
        if (quantity <= 0 || !Number.isInteger(quantity)) {
            console.log("Invalid quantity");
            return;
        }
        let price = product.getPrice();
        if (couponCode === "SAVE10") {
            price = ShoppingUtils_1.ShoppingUtils.calculateDiscount(price, 10);
        }
        else if (couponCode !== "") {
            console.log("Invalid coupon code");
            return;
        }
        let order = {
            orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
            customerId: this.userId,
            productName: productName,
            quantity: quantity,
            couponCode: couponCode,
            total: ShoppingUtils_1.ShoppingUtils.calculateTotal(price, quantity)
        };
        this.orderStorage.addItem(order);
        console.log("Order ID:", order.orderId);
        console.log("Customer Name:", this.name);
        console.log("Product Name:", order.productName);
        console.log("Quantity:", order.quantity);
        if (couponCode !== "") {
            console.log("Coupon Code:", order.couponCode);
        }
        console.log("Total Amount:", order.total);
        console.log("Order placed successfully");
    }
}
exports.Customer = Customer;
