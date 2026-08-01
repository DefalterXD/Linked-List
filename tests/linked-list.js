class Node {
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

export class LinkedList {

    #currNodeRef = null;


    toString() {
        const fullString = [];
        let currNode = this.Head;

        if (currNode === undefined) {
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
