import { LinkedList } from "./linked-list.js";

describe('Values in the empty list to see', () => {
    const list = new LinkedList();

    test('Get undefined if the list is undefined', () => {
        expect(list.toString()).toBe(undefined);
    });
});

