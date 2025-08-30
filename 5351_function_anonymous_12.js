(A, {
    autoFocus: B
  }) => {
    this.setState(Q => {
      let Z = Q.activeFocusId;
      if (!Z && B) {
        Z = A;
      }
      return {
        activeFocusId: Z,
        focusables: [...Q.focusables, {
          id: A,
          isActive: true
        }]
      };
    });
  }