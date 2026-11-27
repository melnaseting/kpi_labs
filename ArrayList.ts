class ArrayList<T> implements Iterable<T> {
    private items: T[] = [];

    constructor(items?: Iterable<T>) {
        if (items) {
            for (const item of items) {
                this.addLast(item);
            }
        }
    }

    get size(): number {
        return this.items.length
    }

    first(): T | undefined {
        return this.items[0];
    }

    last(): T | undefined {
        return this.items[this.items.length - 1]
    }

    at(index: number): T | undefined {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            return undefined
        }
        return this.items[index]
    }

    addFirst(value: T): void {
        this.items.unshift(value);
    }

    addLast(value: T): void {
        this.items.push(value);
    }

    insert(index: number, ...values: T[]): void {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            throw new RangeError(`Index ${index} is out of range`);
        }
        this.items.splice(index, 0, ...values)
    }

    set(index: number, value: T):void{
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            throw new RangeError(`Index ${index} is out of range`);
        }
        this.items[index] = value;
    }

    removeAt(index: number): T | undefined {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            return undefined;
        }
        const removed = this.items.splice(index, 1);
        return removed[0];
    }

    remove(value: T): boolean {
        const index = this.items.indexOf(value);
        if (index === -1) return false;
        this.items.splice(index, 1);
        return true;
    }

    clear(): void {
        this.items = [];
    }

    clone(): ArrayList<T> {
        return new ArrayList(this);
    }
    
    *[Symbol.iterator](): Iterator<T> {
        for (const item of this.items) {
            yield item;
        }
    }
}
}