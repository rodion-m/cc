W0A => {
  Object.defineProperty(W0A, "__esModule", {
    value: true
  });
  W0A.executeSchedule = undefined;
  function ogQ(A, B, Q, Z = 0, G = false) {
    var Y = B.schedule(function () {
      Q();
      if (G) {
        A.add(this.schedule(null, Z));
      } else {
        this.unsubscribe();
      }
    }, Z);
    A.add(Y);
    if (!G) {
      return Y;
    }
  }
  W0A.executeSchedule = ogQ;
}