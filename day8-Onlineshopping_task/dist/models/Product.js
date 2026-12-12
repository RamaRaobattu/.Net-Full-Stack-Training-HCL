"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }
    getProductId() {
        return this.productId;
    }
    setProductId(productId) {
        this.productId = productId;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(productName) {
        this.productName = productName;
    }
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (price >= 0) {
            this.price = price;
            return true;
        }
        else {
            console.log("Price cannot be negative");
            return false;
        }
    }
    displayProduct() {
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price:", this.price);
    }
}
exports.Product = Product;
