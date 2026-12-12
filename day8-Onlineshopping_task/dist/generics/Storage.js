"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        if (!Number.isInteger(index) ||
            index < 0 || index >= this.items.length) {
            throw new Error("Invalid index");
        }
        return this.items[index];
    }
    getAllItems() {
        return this.items.slice();
    }
    removeItem(index) {
        if (Number.isInteger(index) &&
            index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
        }
    }
}
exports.Storage = Storage;
