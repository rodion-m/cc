function A(B, Q, Z, G, Y) {
    var I = B.lastComponent;
    if (I && !Y.oneChangePerToken && I.added === Q && I.removed === Z) {
      return {
        oldPos: B.oldPos + G,
        lastComponent: {
          count: I.count + 1,
          added: Q,
          removed: Z,
          previousComponent: I.previousComponent
        }
      };
    } else {
      return {
        oldPos: B.oldPos + G,
        lastComponent: {
          count: 1,
          added: Q,
          removed: Z,
          previousComponent: I
        }
      };
    }
  }