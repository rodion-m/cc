u$B => {
  Object.defineProperty(u$B, "__esModule", {
    value: true
  });
  u$B.registerAdminService = r65;
  u$B.addAdminServicesToServer = o65;
  var g$B = [];
  function r65(A, B) {
    g$B.push({
      getServiceDefinition: A,
      getHandlers: B
    });
  }
  function o65(A) {
    for (let {
      getServiceDefinition: B,
      getHandlers: Q
    } of g$B) {
      A.addService(B(), Q());
    }
  }
}