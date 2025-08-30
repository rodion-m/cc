function XL5(A, B, Q) {
  let Z = [];
  let G = "";
  let Y = true;
  for (let I of A) {
    if (I.type === "server_tool_use") {
      if (Y) {
        Y = false;
        if (G.trim().length > 0) {
          Z.push(G.trim());
        }
        G = "";
      }
      continue;
    }
    if (I.type === "web_search_tool_result") {
      if (!Array.isArray(I.content)) {
        let J = `Web search error: ${I.content.error_code}`;
        w1(new Error(J));
        Z.push(J);
        continue;
      }
      let W = I.content.map(J => ({
        title: J.title,
        url: J.url
      }));
      Z.push({
        tool_use_id: I.tool_use_id,
        content: W
      });
    }
    if (I.type === "text") {
      if (Y) {
        G += I.text;
      } else {
        Y = true;
        G = I.text;
      }
    }
  }
  if (G.length) {
    Z.push(G.trim());
  }
  return {
    query: B,
    results: Z,
    durationSeconds: Q
  };
}