class Node {
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

export class LinkedList {

    #currNodeRef = null;

    append(value) {
        const newNode = new Node(value);
        if (this.Head === undefined) {
            this.#currNodeRef = newNode;
            this.Head = this.#currNodeRef;
        } else {
            this.#currNodeRef.nextNode = newNode;
            this.#currNodeRef = newNode;
        }
    }

    prepend(value) {
        const newNode = new Node(value);
        if (this.Head === undefined) {
            this.#currNodeRef = newNode;
            this.Head = this.#currNodeRef;
        } else {
            newNode.nextNode = this.Head;
            this.Head = newNode;
        }
    }

    toString() {
        const fullString = [];
        let currNode = this.Head;

        if (currNode === undefined || currNode === null) {
            return undefined;
        }

        while (currNode.nextNode !== null) {
            fullString.push(`( ${currNode.value} )`);
            currNode = currNode.nextNode;
        }

        fullString.push(`( ${currNode.value} )`);
        fullString.push('null');
        return fullString.join(' -> ');
    }

    size() {
        let counter = 1;
        let currNode = this.Head;

        if (currNode === undefined) {
            return 0;
        }

        while (currNode.nextNode !== null) {
            counter++;
            currNode = currNode.nextNode;
        }

        return counter;
    }

    head() {
        let currNode = this.Head;

        if (currNode === undefined) {
            return undefined;
        }

        return currNode.value;
    }

    tail() {
        let currNode = this.Head;

        if (currNode === undefined) {
            return undefined;
        }

        while (currNode.nextNode !== null) {
            currNode = currNode.nextNode;
        }

        return currNode.value;
    }

    at(index) {
        let counter = 0;
        let currNode = this.Head;

        while (currNode.nextNode !== null) {
            if (counter === index) return currNode.value;
            counter++;
            currNode = currNode.nextNode;
        }

        if (counter === index) return currNode.value;

    }

    pop() {
        let index = this.size() - 1;
        let value = null;
        let currNode = this.Head;

        if (currNode === undefined) {
            return undefined;
        }

        if (index === 0) {
            value = currNode.value;
            this.Head = null;
            return value;
        }

        while (--index) {
            currNode = currNode.nextNode;
        }

        value = currNode.nextNode.value;

        currNode.nextNode = null;

        return value;

    }

    contains(value) {
        let currNode = this.Head;

        while (currNode.nextNode !== null) {
            if (currNode.value === value) return true;
            currNode = currNode.nextNode;
        }
        if (currNode.value === value) return true;

        return false;
    }

    findIndex(value) {
        let currNode = this.Head;
        let count = 0;
        while (currNode.nextNode !== null) {
            if (currNode.value === value) return count;
            count++;
            currNode = currNode.nextNode;
        }
        if (currNode.value === value) return count;

        return -1;
    }

    insertAt(index, ...values) {
        let currNode = this.Head;
        let count = 0;

        if (index < 0 || index > this.size()) throw new RangeError;

        let copyListOfValues = {};
        values.forEach((value, index) => {
            const newNode = new Node(value);
            if (index === 0) {
                copyListOfValues = newNode;
            } else {
                let traverseList = copyListOfValues;
                while (traverseList.nextNode !== null) {
                    traverseList = traverseList.nextNode;
                }
                traverseList.nextNode = newNode;
            }
        });

        if (index === 0) {
            let traverseList = copyListOfValues;
            while (traverseList.nextNode !== null) {
                traverseList = traverseList.nextNode;
            }
            if (this.Head === undefined) {
                this.Head = copyListOfValues;
            } else {
                traverseList.nextNode = this.Head;
                this.Head = copyListOfValues;
            }
            return;
        }

        while (currNode.nextNode !== null) {
            count++;
            if (index === count) {
                let traverseList = copyListOfValues;
                while (traverseList.nextNode !== null) {
                    traverseList = traverseList.nextNode;
                }
                traverseList.nextNode = currNode.nextNode;
                currNode.nextNode = copyListOfValues;
                break;
            }
            currNode = currNode.nextNode;
        }
    }

    removeAt(index) {
        let currNode = this.Head;
        if (index < 0 || index >= this.size()) throw new RangeError;

        if (index === 0) {
            if (currNode !== null) {
                currNode = currNode.nextNode;
                this.Head = currNode;
            }    
            return;
        }

        while (--index) {
            if (currNode.nextNode !== null) {
                currNode = currNode.nextNode;
            }
        }

        currNode.nextNode = currNode.nextNode.nextNode;

    }
}
