A => {
    let B = A.focusables.findIndex(Q => {
      return Q.id === A.activeFocusId;
    });
    for (let Q = B + 1; Q < A.focusables.length; Q++) {
      let Z = A.focusables[Q];
      if (Z?.isActive) {
        return Z.id;
      }
    }
    return;
  }