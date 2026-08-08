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

}
