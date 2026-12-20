// Reverse list

// Guiding question
// How do you track the next node before overwriting the current link?


// ANS

// First; how do we even represent a linked list?
// We use OOP.

// The "this" keyword represent the object that is created using this objetct
class Node {
    constructor(data) {
        this.data = data; //The value in the node
        this.next = null; //the "pointer"
    }
}

class LinkedList {
    constructor(){
        this.head = null;
    }
    // adds a node to the end of th list
    append(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while(current.next !== null){
            current = current.next;
        }
        current.next = newNode;
    }

    print() {
        let current = this.head;
        let result = [];
        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }
        console.log(result.join(" -> ")) 
    }
}


const list = new LinkedList();

list.append(4);
list.append(5);
list.append(3);
list.append(2);
list.append(8);
list.print()