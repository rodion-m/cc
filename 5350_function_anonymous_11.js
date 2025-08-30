() => {
    this.setState(A => {
      let B = A.focusables.findLast(Z => Z.isActive)?.id;
      return {
        activeFocusId: this.findPreviousFocusable(A) ?? B
      };
    });
  }