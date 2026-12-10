"use strict";
class SmartPhone {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    makeCall() {
        console.log(this.brand + " is making a call");
    }
    takePhoto() {
        console.log(this.brand + " is taking a photo");
    }
    recordVideo() {
        console.log(this.brand + " is recording a video");
    }
    playMusic() {
        console.log(this.brand + " is playing music");
    }
    stopMusic() {
        console.log(this.brand + " stopped playing music");
    }
}
let phone = new SmartPhone("iQOO");
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
