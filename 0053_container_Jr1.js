class Jr1 {
    constructor() {
      this.rootNode = {
        children: []
      };
      this.stack = [this.rootNode];
    }
    get top() {
      return this.stack[this.stack.length - 1];
    }
    get root() {
      return this.rootNode;
    }
    add(A) {
      this.top.children.push(A);
    }
    openNode(A) {
      let B = {
        kind: A,
        children: []
      };
      this.add(B);
      this.stack.push(B);
    }
    closeNode() {
      if (this.stack.length > 1) {
        return this.stack.pop();
      }
      return;
    }
    closeAllNodes() {
      while (this.closeNode());
    }
    toJSON() {
      return JSON.stringify(this.rootNode, null, 4);
    }
    walk(A) {
      return this.constructor._walk(A, this.rootNode);
    }
    static _walk(A, B) {
      if (typeof B === "string") {
        A.addText(B);
      } else if (B.children) {
        A.openNode(B);
        B.children.forEach(Q => this._walk(A, Q));
        A.closeNode(B);
      }
      return A;
    }
    static _collapse(A) {
      if (typeof A === "string") {
        return;
      }
      if (!A.children) {
        return;
      }
      if (A.children.every(B => typeof B === "string")) {
        A.children = [A.children.join("")];
      } else {
        A.children.forEach(B => {
          Jr1._collapse(B);
        });
      }
    }
  }