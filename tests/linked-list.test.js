import { LinkedList } from "./linked-list.js";

describe('Values in the empty list to see', () => {
    const list = new LinkedList();

    test('Get undefined if the list is undefined', () => {
        expect(list.toString()).toBe(undefined);
    });
});

describe('Linked list appended values to see', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    test('Return all the values from the list', () => {
        expect(list.toString()).toBe('( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null');
    });
});

