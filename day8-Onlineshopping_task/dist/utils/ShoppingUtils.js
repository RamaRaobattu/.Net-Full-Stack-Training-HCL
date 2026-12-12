"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    let orderNumber = 1000;
    function calculateDiscount(price, discount) {
        return price - (price * discount / 100);
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        orderNumber++;
        return "ORD" + orderNumber;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
