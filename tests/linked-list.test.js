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

describe('Insert values at the specific index', () => {

    const list1 = new LinkedList();

    list1.append("1");
    list1.append("2");
    list1.append("3");

    const list2 = new LinkedList();

    list2.append("1");
    list2.append("2");
    list2.append("3");

    const list3 = new LinkedList();

    list3.append("1");
    list3.append("2");
    list3.append("3");

    test('Return values with inserted new ones at the specific index 1', () => {
        list1.insertAt(1, 10, 11);
        expect(list1.toString()).toBe('( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null')
    });

    test('Return values with inserted new ones at the specific index 2', () => {
        list1.insertAt(2, 10, 11, 13, 14, 15);
        expect(list1.toString()).toBe('( 1 ) -> ( 10 ) -> ( 10 ) -> ( 11 ) -> ( 13 ) -> ( 14 ) -> ( 15 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null')
    });

    test('Return values with inserted new ones at the specific index 0', () => {
        list2.insertAt(0, 10, 11);
        expect(list2.toString()).toBe('( 10 ) -> ( 11 ) -> ( 1 ) -> ( 2 ) -> ( 3 ) -> null')
    });

    test('Return values with inserted new ones at the specific index 0', () => {
        list3.insertAt(0, 10, 11, 13, 15);
        expect(list3.toString()).toBe('( 10 ) -> ( 11 ) -> ( 13 ) -> ( 15 ) -> ( 1 ) -> ( 2 ) -> ( 3 ) -> null')
    });

    test('Return values with inserted new ones at the specific index 6', () => {
        list3.insertAt(6, 10, 11, 13, 15);
        expect(list3.toString()).toBe('( 10 ) -> ( 11 ) -> ( 13 ) -> ( 15 ) -> ( 1 ) -> ( 2 ) -> ( 10 ) -> ( 11 ) -> ( 13 ) -> ( 15 ) -> ( 3 ) -> null')
    });

});

describe('Insert values at the specific index in empty list', () => {
    const list = new LinkedList();

    test('Return RangeError when tried to insert into non-existence index in the list', () => {
        expect(() => list.insertAt(1, 10, 11)).toThrow(RangeError);
    });

    test('Return undefined on empty list after throw of insertAt', () => {
        expect(list.toString()).toBe(undefined);
    });

    test('Insert values into empty list', () => {
        list.insertAt(0, 10, 11)
        expect(list.toString()).toBe('( 10 ) -> ( 11 ) -> null');
    });

    test('Insert values into list', () => {
        list.insertAt(1, 12, 13)
        expect(list.toString()).toBe('( 10 ) -> ( 12 ) -> ( 13 ) -> ( 11 ) -> null');
    });

});

describe('Return out of range thrown error', () => {
    const list = new LinkedList();

    list.append("1");
    list.append("2");
    list.append("3");

    test('Return rangeError when tried to insert into non-existence index in the list', () => {
        expect(() => list.insertAt(15, 10, 11)).toThrow(RangeError);
        expect(() => list.insertAt(-1, 10, 11)).toThrow(RangeError);
    });

});

describe('Remove value at the specific index in the list', () => {

    const list1 = new LinkedList();

    list1.append("1");
    list1.append("2");
    list1.append("3");

    const list2 = new LinkedList();

    list2.append("1");
    list2.append("2");
    list2.append("3");

    const list3 = new LinkedList();

    list3.append("1");
    list3.append("2");
    list3.append("3");

    const list4 = new LinkedList();

    list4.append("1");
    list4.append("2");
    list4.append("3");
    list4.append("4");

    const list5 = new LinkedList();

    list5.append("1");
    list5.append("2");
    list5.append("3");
    list5.append("4");

    const list6 = new LinkedList();

    list6.append("1");

    const list7 = new LinkedList();

    test('Return values after removed specific node at the start in the list', () => {
        list1.removeAt(0);
        expect(list1.toString()).toBe('( 2 ) -> ( 3 ) -> null');
    });

    test('Return values after removed specific node in the middle of the list', () => {
        list2.removeAt(1);
        expect(list2.toString()).toBe('( 1 ) -> ( 3 ) -> null');
    });

    test('Return values after removed specific node in the end of the list', () => {
        list3.removeAt(2);
        expect(list3.toString()).toBe('( 1 ) -> ( 2 ) -> null');
    });

    test('Return values after removed specific node in the middle of the four items list', () => {
        list4.removeAt(2);
        expect(list4.toString()).toBe('( 1 ) -> ( 2 ) -> ( 4 ) -> null');
    });

    test('Return RangeError if index out of range', () => {
        expect(() => list5.removeAt(4)).toThrow(RangeError);
        expect(() => list5.removeAt(5)).toThrow(RangeError);
        expect(() => list5.removeAt(-1)).toThrow(RangeError);
    });

    test('Return unchanged list after invoked removeAt method', () => {
        expect(list5.toString()).toBe('( 1 ) -> ( 2 ) -> ( 3 ) -> ( 4 ) -> null');
    });

    test('Return undefined if removed list with one item', () => {
        list6.removeAt(0);
        expect(list6.toString()).toBe(undefined);
    });

     test('No mutations on an empty list after removeAt', () => {
        expect(() => list7.removeAt(0)).toThrow(RangeError);
        expect(list7.toString()).toBe(undefined);
    });
});
