abstract class Restaurant {
    restaurantName: string;

    constructor(restaurantName: string) {
        this.restaurantName = restaurantName;
    }

    abstract prepareFood(): void;
}

class PizzaRestaurant extends Restaurant {
    pizzaType: string;

    constructor(restaurantName: string, pizzaType: string) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Pizza:", this.pizzaType);
    }
}

class BiryaniRestaurant extends Restaurant {
    biryaniType: string;

    constructor(restaurantName: string, biryaniType: string) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Biryani:", this.biryaniType);
    }
}

class BurgerRestaurant extends Restaurant {
    burgerType: string;

    constructor(restaurantName: string, burgerType: string) {
        super(restaurantName);
        this.burgerType = burgerType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Burger:", this.burgerType);
    }
}

class Customer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    placeOrder(restaurant: Restaurant): void {
        console.log("Customer ID:", this.customerId);
        console.log("Customer Name:", this.name);
        restaurant.prepareFood();
    }
}

let customer = new Customer(101, "Sai");

let pizza = new PizzaRestaurant("Dominos", "Cheese Pizza");

let biryani = new BiryaniRestaurant("Paradise", "Chicken Biryani");

let burger = new BurgerRestaurant("Burger King", "Veg Burger");

customer.placeOrder(pizza);
customer.placeOrder(biryani);
customer.placeOrder(burger);
