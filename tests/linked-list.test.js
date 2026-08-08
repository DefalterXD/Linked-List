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

describe('Prepend method with the empty list', () => {
    const list = new LinkedList();

    list.prepend("cow");

    test('Return all the values from the list with prepend method with one value', () => {
        expect(list.toString()).toBe('( cow ) -> null');
    });
});


describe('Prepend method with the populated list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    list.prepend("cow");

    test('Return all the values from the list with prepend method', () => {
        expect(list.toString()).toBe('( cow ) -> ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null');
    });
});

describe('How many nodes in the populated list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    list.prepend("cow");

    test('Return the size of all the values from linked list', () => {
        expect(list.size()).toBe(7);
    });
});

describe('How many nodes in the empty list', () => {
    const list = new LinkedList();

    test('Return the size of the empty list', () => {
        expect(list.size()).toBe(0);
    });
});

describe('Get the head value of the linked list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    test('Return the head value of the populated list', () => {
        expect(list.head()).toBe('dog');
    });
});

describe('Get the head value of the linked list', () => {
    const list = new LinkedList();

    test('Return the head value of the empty list', () => {
        expect(list.head()).toBe(undefined);
    });
});

describe('Get the tail value of the linked list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    test('Return the tail value of the populated list', () => {
        expect(list.tail()).toBe('turtle');
    });
});

describe('Get the tail value of the linked list', () => {
    const list = new LinkedList();

    test('Return the tail value of the empty list', () => {
        expect(list.tail()).toBe(undefined);
    });
});

