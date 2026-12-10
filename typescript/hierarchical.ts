class BankAccount {
    accountNumber: number;
    balance: number;

    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log("Deposited:", amount);
        console.log("Balance:", this.balance);
    }

    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
            console.log("Balance:", this.balance);
        } else {
            console.log("Insufficient Balance");
        }
    }
}

class SavingsAccount extends BankAccount {
    interestRate: number;

    constructor(accountNumber: number, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    calculateInterest(): void {
        let interest = this.balance * this.interestRate / 100;
        console.log("Interest:", interest);
    }
}

class CurrentAccount extends BankAccount {
    overdraftLimit: number;

    constructor(accountNumber: number, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    checkOverdraft(): void {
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
