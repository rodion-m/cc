(ke8, $t2) => {
  var DM6 = DM();
  class Et2 extends DM6 {
    constructor(A, B) {
      super(A);
      this.onItemPop = B.onItemPop;
    }
    _getOverriddenMethods(A, B) {
      return {
        pop() {
          A.onItemPop(this.current);
          B.pop.call(this);
        },
        popAllUpToHtmlElement() {
          for (let Q = this.stackTop; Q > 0; Q--) {
            A.onItemPop(this.items[Q]);
          }
          B.popAllUpToHtmlElement.call(this);
        },
        remove(Q) {
          A.onItemPop(this.current);
          B.remove.call(this, Q);
        }
      };
    }
  }
  $t2.exports = Et2;
}