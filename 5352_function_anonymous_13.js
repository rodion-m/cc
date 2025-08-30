A => {
    this.setState(B => ({
      activeFocusId: B.activeFocusId === A ? undefined : B.activeFocusId,
      focusables: B.focusables.filter(Q => {
        return Q.id !== A;
      })
    }));
  }