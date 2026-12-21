const requiredProperties = new Map<object, string[]>();

export function Required(target: object, key: string): void {

    const properties = requiredProperties.get(target) || [];

    properties.push(key);

    requiredProperties.set(target, properties);
}

export function validate(obj: object): boolean {

    const properties =
        requiredProperties.get(Object.getPrototypeOf(obj)) || [];

    let isValid = true;

    for (const key of properties) {

        const value = (obj as Record<string, unknown>)[key];

        if (value === undefined || value === null || value === "") {

            console.log("Validation Failed: " + key + " is required");

            isValid = false;

        } else {

            console.log("Validation Successful: " + key);

        }
    }

    return isValid;
}