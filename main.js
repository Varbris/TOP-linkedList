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

  traversing(node) {
    let temp = node;
    while (temp.nextNode !== null) {
      temp = temp.nextNode;
    }
    return temp;
  }

  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      current = this.traversing(current);
      current.nextNode = newNode;
    }
  }
}

const element1 = new Node("jiraffe");
const element2 = new Node("elephant");
element1.nextNode = element2;

const myLinkList = new LinkedList(element1);
myLinkList.append("maung");
