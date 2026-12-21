export function LogMethod(
    target: object,
    key: string,
    descriptor: PropertyDescriptor
): void {

    const originalMethod = descriptor.value;

    descriptor.value = function (...args: unknown[]) {

        console.log("Method Name: " + key);
        console.log("Method Executed: " + key);

        return originalMethod.apply(this, args);
    };
}