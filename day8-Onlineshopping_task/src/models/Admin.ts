import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {

    private productStorage: Storage<Product>;

    constructor(
        userId: number,
        name: string,
        email: string,
        productStorage: Storage<Product>
    ) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }

    override displayRole(): void {
        console.log(this.name + " is an Admin");
    }

    addProduct(product: Product): void {

        let products = this.productStorage.getAllItems();

        let existingProduct = products.find(
            p => p.getProductId() === product.getProductId()
        );

        if (existingProduct) {
            console.log("Product already exists");
            return;
        }

        this.productStorage.addItem(product);

        console.log(product.getProductName() + " added successfully");
    }

    updateProduct(productId: number, price: number): void {

        let products = this.productStorage.getAllItems();

        let product = products.find(
            p => p.getProductId() === productId
        );

        if (product) {
            if (product.setPrice(price)) {
                console.log("Product updated successfully");
            }
        } else {
            console.log("Product not found");
        }
    }

    deleteProduct(productId: number): void {

        let products = this.productStorage.getAllItems();

        let index = products.findIndex(
            p => p.getProductId() === productId
        );

        if (index !== -1) {
            this.productStorage.removeItem(index);
            console.log("Product deleted successfully");
        } else {
            console.log("Product not found");
        }
    }
}