A => {
    this.setState(B => ({
      focusables: B.focusables.map(Q => {
        if (Q.id !== A) {
          return Q;
        }
        return {
          id: A,
          isActive: true
        };
      })
    }));
  }