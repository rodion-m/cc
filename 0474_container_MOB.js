class MOB {
    constructor(A, B) {
      this.wrappedPicker = A;
      this.countCalls = B;
    }
    pick(A) {
      let B = this.wrappedPicker.pick(A);
      if (B.pickResultType === qI5.PickResultType.COMPLETE) {
        let Q = B.subchannel;
        let Z = Q.getMapEntry();
        if (Z) {
          let G = B.onCallEnded;
          if (this.countCalls) {
            G = Y => {
              var I;
              if (Y === wOB.Status.OK) {
                Z.counter.addSuccess();
              } else {
                Z.counter.addFailure();
              }
              if ((I = B.onCallEnded) !== null && I !== undefined) {
                I.call(B, Y);
              }
            };
          }
          return Object.assign(Object.assign({}, B), {
            subchannel: Q.getWrappedSubchannel(),
            onCallEnded: G
          });
        } else {
          return Object.assign(Object.assign({}, B), {
            subchannel: Q.getWrappedSubchannel()
          });
        }
      } else {
        return B;
      }
    }
  }