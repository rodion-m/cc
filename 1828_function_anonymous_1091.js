(d$8, rtA) => {
  var AG4 = ww1();
  rtA.exports = A => {
    return B => {
      return function Q(Z, G) {
        return B(Z, new AG4({
          ...Z,
          retryOptions: {
            ...A,
            ...Z.retryOptions
          }
        }, {
          handler: G,
          dispatch: B
        }));
      };
    };
  };
}