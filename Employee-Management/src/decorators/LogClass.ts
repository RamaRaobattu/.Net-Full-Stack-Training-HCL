export function LogClass(target : Function){
    console.log("Class decorator is executed");
    console.log("class Name: "+ target.name);
}