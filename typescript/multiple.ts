interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    makeCall(): void {
        console.log(this.brand + " is making a call");
    }

    takePhoto(): void {
        console.log(this.brand + " is taking a photo");
    }

    recordVideo(): void {
        console.log(this.brand + " is recording a video");
    }

    playMusic(): void {
        console.log(this.brand + " is playing music");
    }

    stopMusic(): void {
        console.log(this.brand + " stopped playing music");
    }
}

let phone = new SmartPhone("iQOO");

phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();


/*
interface Printable {
    printReceipt(): void;
}

interface Refundable {
    processRefund(): void;
}

class Payment implements Printable, Refundable {
    amount: number;
    transactionId: string;

    constructor(amount: number, transactionId: string) {
        this.amount = amount;
        this.transactionId = transactionId;
    }

    makePayment(): void {
        console.log("Payment Successful");
        console.log("Amount:", this.amount);
    }

    printReceipt(): void {
        console.log("Transaction ID:", this.transactionId);
        console.log("Paid Amount:", this.amount);
    }

    processRefund(): void {
        console.log("Refund processed for:", this.amount);
    }
}

let payment = new Payment(2500, "TXN101");

payment.makePayment();
payment.printReceipt();
payment.processRefund();

*/
