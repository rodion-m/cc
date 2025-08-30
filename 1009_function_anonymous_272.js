mi0 => {
  Object.defineProperty(mi0, "__esModule", {
    value: true
  });
  var NRQ = Tf();
  var LRQ = hi0();
  var MRQ = ui0();
  function ORQ() {
    if (NRQ.NODE_VERSION.major >= 14) {
      MRQ.setHooksAsyncContextStrategy();
    } else {
      LRQ.setDomainAsyncContextStrategy();
    }
  }
  mi0.setNodeAsyncContextStrategy = ORQ;
}