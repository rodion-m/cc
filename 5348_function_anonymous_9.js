A => {
    this.setState(B => {
      if (!B.focusables.some(Z => Z?.id === A)) {
        return B;
      }
      return {
        activeFocusId: A
      };
    });
  }