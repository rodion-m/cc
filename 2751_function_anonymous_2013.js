_NB => {
  Object.defineProperty(_NB, "__esModule", {
    value: true
  });
  _NB.GRPC_NODE_USE_ALTERNATIVE_RESOLVER = undefined;
  _NB.GRPC_NODE_USE_ALTERNATIVE_RESOLVER = (process.env.GRPC_NODE_USE_ALTERNATIVE_RESOLVER ?? "false") === "true";
}