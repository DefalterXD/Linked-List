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

describe('Get the value of the given index', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    test('Return the value of the given index 3', () => {
        expect(list.at(3)).toBe('hamster');
    });
    test('Return the value of the given index 0', () => {
        expect(list.at(0)).toBe('dog');
    });
    test('Return the value of the given index 1', () => {
        expect(list.at(1)).toBe('cat');
    });
    test('Return the value of the given index 5', () => {
        expect(list.at(5)).toBe('turtle');
    });
});

describe('Get the value of the given index which out of bounds', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    test('Return the value of undefined if the index is not found', () => {
        expect(list.at(11)).toBe(undefined);
    });
});

describe('Pop the tail value of the linked list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");


    test('Return the value with the applied pop', () => {
        expect(list.pop()).toBe('turtle');
        expect(list.toString()).toBe('( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> null');
    });

    test('Return the values with the applied pop', () => {
        expect(list.pop()).toBe('snake');
        expect(list.pop()).toBe('hamster');
        expect(list.toString()).toBe('( dog ) -> ( cat ) -> ( parrot ) -> null');
    });

    test('Return the values with the applied pop', () => {
        expect(list.pop()).toBe('parrot');
        expect(list.pop()).toBe('cat');
        expect(list.toString()).toBe('( dog ) -> null');
    });

    test('Return the value with the applied pop and empty the list', () => {
        expect(list.pop()).toBe('dog');
        expect(list.toString()).toBe(undefined);
    });
});

describe('Contains the value in the list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");


    test('Return true when the value is contained', () => {
        expect(list.contains('turtle')).toBe(true);
        expect(list.contains('cat')).toBe(true);
        expect(list.contains('hamster')).toBe(true);
    });

    test('Return false when the value is not contained', () => {
        expect(list.contains('owl')).toBe(false);
        expect(list.contains('bat')).toBe(false);
        expect(list.contains('tiger')).toBe(false);
    });
});

describe('Find index of the contained value in the list', () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("hamster");
    list.append("turtle");

    test('Return index when the value is contained', () => {
        expect(list.findIndex('turtle')).toBe(6);
        expect(list.findIndex('cat')).toBe(1);
        expect(list.findIndex('hamster')).toBe(3);
    });

    test('Return index when the value is not contained', () => {
        expect(list.findIndex('owl')).toBe(-1);
        expect(list.findIndex('bat')).toBe(-1);
        expect(list.findIndex('tiger')).toBe(-1);
    });
});

