"use strict";
class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
        console.log("Balance:", this.balance);
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
            console.log("Balance:", this.balance);
        }
        else {
            console.log("Insufficient Balance");
        }
    }
}
class SavingsAccount extends BankAccount {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    calculateInterest() {
        let interest = this.balance * this.interestRate / 100;
        console.log("Interest:", interest);
    }
}
class CurrentAccount extends BankAccount {
    overdraftLimit;
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    checkOverdraft() {
        console.log("Overdraft Limit:", this.overdraftLimit);
        console.log("Available Amount:", this.balance + this.overdraftLimit);
    }
}
let account = new BankAccount(1001, 10000);
account.deposit(2000);
account.withdraw(1000);
let savings = new SavingsAccount(1002, 20000, 5);
savings.deposit(5000);
savings.withdraw(2000);
savings.calculateInterest();
let current = new CurrentAccount(1003, 30000, 10000);
current.deposit(5000);
current.withdraw(10000);
current.checkOverdraft();
