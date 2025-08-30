ye0 => {
  Object.defineProperty(ye0, "__esModule", {
    value: true
  });
  ye0.performanceTimestampProvider = undefined;
  ye0.performanceTimestampProvider = {
    now: function () {
      return (ye0.performanceTimestampProvider.delegate || performance).now();
    },
    delegate: undefined
  };
}