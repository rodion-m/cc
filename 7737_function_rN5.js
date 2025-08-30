async function rN5(A, B, Q, Z, G, Y, I) {
  J1("tengu_input_bash", {});
  Y(true);
  let W = sA({
    content: NM({
      inputString: `<bash-input>${A}</bash-input>`,
      precedingInputBlocks: B
    }),
    autocheckpoint: I
  });
  G({
    jsx: vd.createElement(gh1, {
      input: A,
      progress: null
    }),
    shouldHidePromptInput: false
  });
  try {
    let J = {
      ...Z,
      setToolJSX: () => {}
    };
    let X = yQ.call({
      command: A
    }, J);
    let F;
    G({
      jsx: vd.createElement(gh1, {
        input: A,
        progress: null
      }),
      shouldHidePromptInput: false,
      showSpinner: false
    });
    for await (let K of X) {
      if (K.type === "progress") {
        G({
          jsx: vd.createElement(gh1, {
            input: A,
            progress: K.data
          }),
          shouldHidePromptInput: false,
          showSpinner: false
        });
      } else if (K.type === "result") {
        F = K.data;
      }
    }
    if (!F) {
      throw new Error("No result received from bash command");
    }
    let V = F.stderr;
    if (gj1(Z.getToolPermissionContext())) {
      V = hj1(V);
    }
    return {
      messages: [SS(), W, ...Q, sA({
        content: `<bash-stdout>${F.stdout}</bash-stdout><bash-stderr>${V}</bash-stderr>`
      })],
      shouldQuery: false
    };
  } catch (J) {
    if (J instanceof VN) {
      if (J.interrupted) {
        return {
          messages: [SS(), W, sA({
            content: ge
          }), ...Q],
          shouldQuery: false
        };
      }
      return {
        messages: [SS(), W, ...Q, sA({
          content: `<bash-stdout>${J.stdout}</bash-stdout><bash-stderr>${J.stderr}</bash-stderr>`
        })],
        shouldQuery: false
      };
    }
    return {
      messages: [SS(), W, ...Q, sA({
        content: `<bash-stderr>Command failed: ${J instanceof Error ? J.message : String(J)}</bash-stderr>`
      })],
      shouldQuery: false
    };
  } finally {
    G(null);
  }
}