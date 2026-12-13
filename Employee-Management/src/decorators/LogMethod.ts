export function LogMethod(target: object, key: string, descriptor: PropertyDescriptor){
    let originalMethod=descriptor.value;
    descriptor.value=function(...args: any[]){
        console.log("Method name: "+ key);
        console.log("Method execution started");
        let result=originalMethod.apply(this,args);
        console.log("Method execution commpiled");
        return result;
    };
}