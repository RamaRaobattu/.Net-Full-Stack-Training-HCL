"use strict";
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
class Student extends Person {
    rollNo;
    constructor(name, age, rollNo) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass() {
        console.log("Roll Number:", this.rollNo);
        console.log(this.name + " is attending class");
    }
}
class Teacher extends Person {
    subject;
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log(this.name + " is teaching " + this.subject);
    }
}
class ResearchStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, researchTopic) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        console.log("Conducting research on:", this.researchTopic);
    }
    submitThesis() {
        console.log(this.name + " submitted the thesis");
    }
}
let person = new Person("Ramesh", 40);
person.displayDetails();
let student = new Student("Ram", 21, 101);
student.displayDetails();
student.attendClass();
let teacher = new Teacher("Suresh", 35, "TypeScript");
teacher.displayDetails();
teacher.teach();
let researcher = new ResearchStudent("Sai", 23, 102, "Artificial Intelligence");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();
