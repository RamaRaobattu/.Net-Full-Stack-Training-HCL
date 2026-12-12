export class Storage<T> {

    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    getItem(index: number): T {

        if (!Number.isInteger(index) ||
            index < 0 || index >= this.items.length) {
            throw new Error("Invalid index");
        }

        return this.items[index];
    }

    getAllItems(): T[] {
        return this.items.slice();
    }

    removeItem(index: number): void {

        if (Number.isInteger(index) &&
            index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
        }
    }
}