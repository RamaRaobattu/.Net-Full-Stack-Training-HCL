"use strict";
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log("name " + this.name);
        console.log("age " + this.age);
    }
}
class Student extends Person {
    rollnumber;
    course;
    constructor(name, age, rollnumber, course) {
        super(name, age);
        this.rollnumber = rollnumber;
        this.course = course;
    }
    attendClass() {
        console.log("roll number : " + this.rollnumber);
        console.log(this.name + " is attending " + this.course + " class");
    }
}
class GraduateStudent extends Student {
    researchTopic;
    constructor(name, age, rollnumber, course, researchTopic) {
        super(name, age, rollnumber, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log(this.name + " is submitting thesis on " + this.researchTopic);
    }
    publishPaper() {
        console.log(this.name + " is publishing paper on " + this.researchTopic);
    }
}
let person = new Person("Ram", 21);
person.displayPerson();
let student = new Student("Sai", 21, 27, "TypeScript");
student.displayPerson();
student.attendClass();
let G = new GraduateStudent("Ram", 21, 101, "Computer Science", "Artificial Intelligence");
G.submitThesis();
G.publishPaper();
