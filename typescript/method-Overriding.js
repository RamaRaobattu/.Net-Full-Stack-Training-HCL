"use strict";
class Restaurant {
    restaurantName;
    constructor(restaurantName) {
        this.restaurantName = restaurantName;
    }
}
class PizzaRestaurant extends Restaurant {
    pizzaType;
    constructor(restaurantName, pizzaType) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    prepareFood() {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Pizza:", this.pizzaType);
    }
}
class BiryaniRestaurant extends Restaurant {
    biryaniType;
    constructor(restaurantName, biryaniType) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    prepareFood() {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Biryani:", this.biryaniType);
    }
}
class BurgerRestaurant extends Restaurant {
    burgerType;
    constructor(restaurantName, burgerType) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    prepareFood() {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Burger:", this.burgerType);
    }
}
class Customer {
    customerId;
    name;
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    placeOrder(restaurant) {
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
