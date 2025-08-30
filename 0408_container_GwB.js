class GwB extends Yw0 {
    constructor(A, B) {
      super(A, B);
    }
    start(A, B) {
      var Q;
      let G = false;
      let Y = {
        onReceiveMetadata: ((Q = B?.onReceiveMetadata) === null || Q === undefined ? undefined : Q.bind(B)) ?? (I => {}),
        onReceiveMessage: I => {
          var W;
          G = true;
          if ((W = B?.onReceiveMessage) !== null && W !== undefined) {
            W.call(B, I);
          }
        },
        onReceiveStatus: I => {
          var W;
          var J;
          if (!G) {
            if ((W = B?.onReceiveMessage) !== null && W !== undefined) {
              W.call(B, null);
            }
          }
          if ((J = B?.onReceiveStatus) !== null && J !== undefined) {
            J.call(B, I);
          }
        }
      };
      super.start(A, Y);
      this.call.startRead();
    }
  }