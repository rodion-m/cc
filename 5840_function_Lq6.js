function Lq6() {
  return async (A, B) => {
    let Q = globalThis.fetch;
    let Z;
    if (B?.method === "POST" && B.body) {
      try {
        let Y = JSON.parse(B.body);
        let I = {};
        Object.keys(Y).forEach(W => {
          if (!["tools", "system", "messages"].includes(W)) {
            I[W] = Y[W];
          }
        });
        if ("tools" in Y) {
          I.tools = Y.tools;
        }
        if ("system" in Y) {
          I.system = Y.system;
        }
        if ("messages" in Y) {
          I.messages = Y.messages;
        }
        Z = new Date().toISOString();
        M1().mkdirSync(Sj1(iB(), "dump-prompts", i2()));
        M1().writeFileSync(Sj1(iB(), "dump-prompts", i2(), `${Z}.json`), JSON.stringify(I, null, 2), {
          encoding: "utf-8",
          flush: true
        });
      } catch (Y) {}
    }
    let G = await Q(A, B);
    if (Z && G.ok) {
      try {
        let Y = G.clone();
        if (Y.headers.get("content-type")?.includes("text/event-stream") && Y.body) {
          let J = Y.body.getReader();
          let X = new TextDecoder();
          let F = "";
          try {
            while (true) {
              let {
                done: H,
                value: z
              } = await J.read();
              if (H) {
                break;
              }
              F += X.decode(z, {
                stream: true
              });
            }
          } finally {
            J.releaseLock();
          }
          let V = F.split(`

`).filter(Boolean);
          let K = [];
          for (let H of V) {
            let z = H.split(`
`);
            for (let D of z) {
              if (D.startsWith("data: ")) {
                let C = D.slice(6);
                if (C !== "[DONE]") {
                  try {
                    K.push(JSON.parse(C));
                  } catch {}
                }
              }
            }
          }
          M1().writeFileSync(Sj1(iB(), "dump-prompts", i2(), `${Z}-response.json`), JSON.stringify({
            stream: true,
            chunks: K
          }, null, 2), {
            encoding: "utf-8",
            flush: true
          });
        } else {
          let J = await Y.json();
          M1().writeFileSync(Sj1(iB(), "dump-prompts", i2(), `${Z}-response.json`), JSON.stringify(J, null, 2), {
            encoding: "utf-8",
            flush: true
          });
        }
      } catch (Y) {}
    }
    return G;
  };
}