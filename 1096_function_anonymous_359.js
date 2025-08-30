pe0 => {
  Object.defineProperty(pe0, "__esModule", {
    value: true
  });
  pe0.dateTimestampProvider = undefined;
  pe0.dateTimestampProvider = {
    now: function () {
      return (pe0.dateTimestampProvider.delegate || Date).now();
    },
    delegate: undefined
  };
}