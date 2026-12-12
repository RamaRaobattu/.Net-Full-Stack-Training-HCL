import { User } from "./User";
import { Product } from "./Product";
import { Storage } from "../generics/Storage";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
    orderId: string;
    customerId: number;
    productName: string;
    quantity: number;
    couponCode: string;
    total: number;
}

export class Customer extends User {

    private productStorage: Storage<Product>;
    private orderStorage: Storage<Order>;

    constructor(
        userId: number,
        name: string,
        email: string,
        productStorage: Storage<Product>,
        orderStorage: Storage<Order>
    ) {
        super(userId, name, email);
        this.productStorage = productStorage;
        this.orderStorage = orderStorage;
    }

    override displayRole(): void {
        console.log(this.name + " is a Customer");
    }

    viewProducts(): void {
        let products = this.productStorage.getAllItems();

        console.log("Available Products:");

        for (let product of products) {
            product.displayProduct();
            console.log("--------------------");
        }
    }

    // Method Overloading

    placeOrder(productName: string): void;

    placeOrder(productName: string, quantity: number): void;

    placeOrder(productName: string, quantity: number, couponCode: string): void;

    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode: string = ""
    ): void {

        let products = this.productStorage.getAllItems();

        let product = products.find(
            p => p.getProductName() === productName
        );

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
            price = ShoppingUtils.calculateDiscount(price, 10);
        } else if (couponCode !== "") {
            console.log("Invalid coupon code");
            return;
        }

        let order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
            customerId: this.userId,
            productName: productName,
            quantity: quantity,
            couponCode: couponCode,
            total: ShoppingUtils.calculateTotal(price, quantity)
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