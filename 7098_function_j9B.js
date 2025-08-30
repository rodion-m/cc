function j9B() {
  let A = process.listeners("warning");
  if (j_1 && A.includes(j_1)) {
    return;
  }
  if (Cm() !== "development") {
    process.removeAllListeners("warning");
  }
  j_1 = B => {
    try {
      let Q = `${B.name}: ${B.message.slice(0, 50)}`;
      let Z = S9B.get(Q) || 0;
      S9B.set(Q, Z + 1);
      let G = Cf6(B);
      J1("tengu_node_warning", {
        is_internal: G ? 1 : 0,
        occurrence_count: Z + 1,
        classname: B.name,
        ...false
      });
      if (process.env.CLAUDE_DEBUG === "true") {
        zA(`${G ? "[Internal Warning]" : "[Warning]"} ${B.toString()}`);
      }
    } catch {}
  };
  process.on("warning", j_1);
}