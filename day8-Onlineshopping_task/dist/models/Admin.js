"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email, productStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }
    displayRole() {
        console.log(this.name + " is an Admin");
    }
    addProduct(product) {
        let products = this.productStorage.getAllItems();
        let existingProduct = products.find(p => p.getProductId() === product.getProductId());
        if (existingProduct) {
            console.log("Product already exists");
            return;
        }
        this.productStorage.addItem(product);
        console.log(product.getProductName() + " added successfully");
    }
    updateProduct(productId, price) {
        let products = this.productStorage.getAllItems();
        let product = products.find(p => p.getProductId() === productId);
        if (product) {
            if (product.setPrice(price)) {
                console.log("Product updated successfully");
            }
        }
        else {
            console.log("Product not found");
        }
    }
    deleteProduct(productId) {
        let products = this.productStorage.getAllItems();
        let index = products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            this.productStorage.removeItem(index);
            console.log("Product deleted successfully");
        }
        else {
            console.log("Product not found");
        }
    }
}
exports.Admin = Admin;
