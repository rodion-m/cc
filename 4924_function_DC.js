function DC(A, B = false) {
  if (!A) {
    return;
  }
  let Q = new Date(A * 1000);
  let Z = new Date();
  let G = Q.getMinutes();
  if ((Q.getTime() - Z.getTime()) / 3600000 > 24) {
    let J = {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: G === 0 ? undefined : "2-digit",
      hour12: true
    };
    if (Q.getFullYear() !== Z.getFullYear()) {
      J.year = "numeric";
    }
    return Q.toLocaleString("en-US", J).replace(/ ([AP]M)/i, (F, V) => V.toLowerCase()) + (B ? ` (${Intl.DateTimeFormat().resolvedOptions().timeZone})` : "");
  }
  let I = Q.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: G === 0 ? undefined : "2-digit",
    hour12: true
  });
  let W = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return I.replace(/ ([AP]M)/i, (J, X) => X.toLowerCase()) + (B ? ` (${W})` : "");
}