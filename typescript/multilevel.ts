class Person{
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name=name;
        this.age=age;
    }
    displayPerson(): void{
        console.log("name " + this.name);
        console.log("age " + this.age);
    }
}
class Student extends Person{
    rollnumber: number;
    course: string;
    constructor(name: string, age: number, rollnumber: number, course: string){
        super(name, age);
        this.rollnumber=rollnumber;
        this.course=course;
    }
    attendClass(): void{
        console.log("roll number : "+ this.rollnumber);
        console.log(this.name + " is attending " + this.course + " class");
        
    }
}
class GraduateStudent extends Student{
    researchTopic: string;
    constructor(name: string, age: number, rollnumber: number, course: string, researchTopic: string){
        super(name, age, rollnumber, course);
        this.researchTopic=researchTopic;
    }
    submitThesis(): void{
        console.log(this.name + " is submitting thesis on " + this.researchTopic);
    }
    publishPaper(): void{
        console.log(this.name + " is publishing paper on " + this.researchTopic);
    }
}
let  person = new Person("Ram", 21);
person.displayPerson();
let student = new Student("Sai", 21, 27, "TypeScript");
student.displayPerson();
student.attendClass();
let G = new GraduateStudent("Ram", 21, 101, "Computer Science", "Artificial Intelligence");
G.submitThesis();
G.publishPaper();
