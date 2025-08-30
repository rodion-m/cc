function qN() {
  let {
    servers: A
  } = sG("user");
  let {
    servers: B
  } = sG("project");
  let {
    servers: Q
  } = sG("local");
  let Z = {};
  for (let [Y, I] of Object.entries(B)) {
    if (Sz1(Y) === "approved") {
      Z[Y] = I;
    }
  }
  let G = Object.assign({}, A, Z, Q);
  J1("tengu_mcp_servers", {
    global: Object.keys(A).length,
    project: Object.keys(Z).length,
    user: Object.keys(Q).length
  });
  return G;
}