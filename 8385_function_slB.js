async function slB() {
  let {
    servers: A
  } = sG("project");
  let B = Object.keys(A).filter(Q => Sz1(Q) === "pending");
  if (B.length === 0) {
    return;
  }
  await new Promise(Q => {
    let Z = () => {
      process.stdout.write("[2J[3J[H", () => {
        Q();
      });
    };
    if (B.length === 1 && B[0] !== undefined) {
      let G = K5(OW1.default.createElement(h7, null, OW1.default.createElement(alB, {
        serverName: B[0],
        onDone: () => {
          G.unmount?.();
          Z();
        }
      })), {
        exitOnCtrlC: false
      });
    } else {
      let G = K5(OW1.default.createElement(h7, null, OW1.default.createElement(nlB, {
        serverNames: B,
        onDone: () => {
          G.unmount?.();
          Z();
        }
      })), {
        exitOnCtrlC: false
      });
    }
  });
}