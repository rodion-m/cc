async function Md(A = false, B, Q = false) {
  if (!A && !(await dv())) {
    return {
      latestVersion: null,
      wasUpdated: false
    };
  }
  let Z = await VO0(B);
  let G = await kU5(B, Q);
  if (!G) {
    return {
      latestVersion: null,
      wasUpdated: false,
      lockFailed: true
    };
  }
  if (Z || G) {
    let Y = V0();
    if (Y.installMethod !== "native") {
      PA({
        ...Y,
        installMethod: "native"
      });
      x1("Native installer: Set installMethod to \"native\"");
    }
  }
  return {
    latestVersion: Z,
    wasUpdated: G,
    lockFailed: false
  };
}