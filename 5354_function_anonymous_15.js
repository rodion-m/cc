A => {
    this.setState(B => ({
      activeFocusId: B.activeFocusId === A ? undefined : B.activeFocusId,
      focusables: B.focusables.map(Q => {
        if (Q.id !== A) {
          return Q;
        }
        return {
          id: A,
          isActive: false
        };
      })
    }));
  }