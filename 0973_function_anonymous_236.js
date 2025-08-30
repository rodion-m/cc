(fl0, dj) => {
  Object.defineProperty(fl0, "__esModule", {
    value: true
  });
  var Nf = EA();
  var bqQ = [() => {
    return new (Nf.dynamicRequire(dj, "./apollo").Apollo)();
  }, () => {
    return new (Nf.dynamicRequire(dj, "./apollo").Apollo)({
      useNestjs: true
    });
  }, () => {
    return new (Nf.dynamicRequire(dj, "./graphql").GraphQL)();
  }, () => {
    return new (Nf.dynamicRequire(dj, "./mongo").Mongo)();
  }, () => {
    return new (Nf.dynamicRequire(dj, "./mongo").Mongo)({
      mongoose: true
    });
  }, () => {
    return new (Nf.dynamicRequire(dj, "./mysql").Mysql)();
  }, () => {
    return new (Nf.dynamicRequire(dj, "./postgres").Postgres)();
  }];
  fl0.lazyLoadedNodePerformanceMonitoringIntegrations = bqQ;
}