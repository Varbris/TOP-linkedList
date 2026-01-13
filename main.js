class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor(head = null) {
    this.head = head;
  }

  traversing() {
    let temp = this.head;
    while (temp !== null) {
      console.log(temp);
      temp = temp.nextNode;
    }
  }

  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.nextNode !== null) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
  }
}

const element1 = new Node("jiraffe");
const element2 = new Node("elephant");
element1.nextNode = element2;

const myLinkList = new LinkedList(element1);
myLinkList.append("maung");
console.log(myLinkList.traversing());
