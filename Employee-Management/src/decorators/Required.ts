const requiredProperties: string[] = [];
export function Required(target: object, key: string){
    requiredProperties.push(key);

}
export function validate(employee: any): boolean{
    let isValid: boolean=true;
    for(let key of requiredProperties){
        if(
            employee[key]===undefined || 
            employee[key]===null ||
            employee[key]=== ""

        ){
            console.log(key + "  is required");
            isValid=false;
        }
    }
    if(isValid){
        console.log("Employee validation sucessful");
    }
    return isValid;
}