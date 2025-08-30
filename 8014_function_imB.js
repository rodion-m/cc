function imB({
  filePath: A,
  toolPermissionContext: B,
  operationType: Q = "write"
}) {
  let Z = [{
    label: "Yes",
    option: {
      type: "accept-once"
    }
  }];
  let G = j$(A, B);
  let Y;
  let I = o1.bold.dim(`(${WV.displayText})`);
  if (G) {
    if (Q === "read") {
      Y = "Yes, during this session";
    } else {
      Y = `Yes, allow all edits during this session ${I}`;
    }
  } else {
    let W = Oy(A);
    let J = ZO5(W) || "this directory";
    if (Q === "read") {
      Y = `Yes, allow reading from ${o1.bold(`${J}/`)} during this session`;
    } else {
      Y = `Yes, allow all edits in ${o1.bold(`${J}/`)} during this session ${I}`;
    }
  }
  Z.push({
    label: Y,
    option: {
      type: "accept-session"
    }
  });
  Z.push({
    label: `No, and tell Claude what to do differently (${o1.bold.dim("esc")})`,
    option: {
      type: "reject"
    }
  });
  return Z;
}