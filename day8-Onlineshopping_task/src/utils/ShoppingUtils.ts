export namespace ShoppingUtils {

    let orderNumber: number = 1000;

    export function calculateDiscount(
        price: number, discount: number
    ): number {

        return price - (price * discount / 100);
    }

    export function calculateTotal(
        price: number, quantity: number
    ): number {

        return price * quantity;
    }

    export function generateOrderId(): string {

        orderNumber++;

        return "ORD" + orderNumber;
    }
}