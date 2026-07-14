/*
Design and implement a simple singly linked list using basic building blocks like nodes and references (or pointers). The goal is to:

Define a node with a value and a pointer to the next node.
Create individual nodes and link them together to form a list.
Traverse the list from the head and print each node’s value.
*/


// /////////////////////////Function approach////////////////////////

// 1. Define a node with a value and a pointer to the next node.
// function Node(val){
//     this.val=val
//     this.next=null
// }

// // 2. Define head and size of the linked list
// function LinkedList(){
//     this.head=null
//     this.size=0
// }

// // 3. Create individual node
// const node1 = new Node(10)
// const node2 = new Node(20)
// const node3 = new Node(30)

// // 4. Link the above nodes together to form a list
// node1.next=node2
// node2.next=node3

// // 5. Set head of linked list to first node
// const list = new LinkedList()
// list.head=node1
// list.size=3

// // 6. Travers the list using a loop and print each node's value
// let currentNode = list.head
// while(currentNode){
//     console.log(currentNode.val)
//     currentNode = currentNode.next;
// }


// /////////////////////////Class approach////////////////////////
class Node{
    constructor(val){
        this.val=val
        this.next=null
    }
}

class LinkedList{
    constructor(){
        this.head=null
        this.size=0
    }

    append(val){
        const newNode = new Node(val)

        if(!this.head){
            this.head = newNode
            this.size++
            return
        }

        let currentNode = this.head
        while(currentNode.next){
            currentNode = currentNode.next
        }

        currentNode.next = newNode
        this.size++
    }

    prepend(val){
        const newNode = new Node(val)
        newNode.next = this.head
        this.head = newNode
        this.size++
    }

    removeByValue(val){
        if(!this.head){
            return false
        }

        if(this.head.val === val){
            this.head = this.head.next
            this.size--
            return true
        }

        let currentNode = this.head
        while(currentNode.next && currentNode.next.val !== val){
            currentNode = currentNode.next
        }

        if(!currentNode.next){
            return false
        }

        currentNode.next = currentNode.next.next
        this.size--
        return true
    }

    isEmpty(){
        return this.size === 0
    }

    print(){
        let currentNode = this.head
        while(currentNode){
            console.log(currentNode.val)
            currentNode = currentNode.next
        }
    }

    toArray(){
        const values = []
        let currentNode = this.head

        while(currentNode){
            values.push(currentNode.val)
            currentNode = currentNode.next
        }

        return values
    }
}

const list = new LinkedList()
list.append(10)
list.append(20)
list.append(30)

list.print()
console.log("Size:", list.size)
console.log("As array:", list.toArray())

