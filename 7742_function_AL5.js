async function AL5(A, B, Q, Z, G, Y, I, W) {
  let J = sv(A, Z.options.commands);
  try {
    switch (J.type) {
      case "local-jsx":
        return new Promise(X => {
          J.call((F, V) => {
            Q(null);
            if (V?.skipMessage) {
              X({
                messages: [],
                shouldQuery: false,
                skipHistory: true,
                command: J
              });
              return;
            }
            X({
              messages: [sA({
                content: NM({
                  inputString: QT0(J, B),
                  precedingInputBlocks: G
                }),
                autocheckpoint: I
              }), F ? sA({
                content: `<local-command-stdout>${F}</local-command-stdout>`
              }) : sA({
                content: `<local-command-stdout>${XH}</local-command-stdout>`
              })],
              shouldQuery: false,
              command: J
            });
          }, Z, B).then(F => {
            if (Z.options.isNonInteractiveSession) {
              X({
                messages: [],
                shouldQuery: false,
                skipHistory: true,
                command: J
              });
              return;
            }
            Q({
              jsx: F,
              shouldHidePromptInput: true,
              showSpinner: false,
              isLocalJSXCommand: false
            });
          });
        });
      case "local":
        {
          let X = sA({
            content: NM({
              inputString: QT0(J, B),
              precedingInputBlocks: G
            }),
            autocheckpoint: I
          });
          try {
            let F = await J.call(B, Z);
            process.stdout.write("[?25l");
            return {
              messages: [X, sA({
                content: `<local-command-stdout>${F}</local-command-stdout>`
              })],
              shouldQuery: false,
              command: J
            };
          } catch (F) {
            w1(F);
            return {
              messages: [X, sA({
                content: `<local-command-stderr>${String(F)}</local-command-stderr>`
              })],
              shouldQuery: false,
              command: J
            };
          }
        }
      case "prompt":
        try {
          return await KuB(J, B, Z, G, Y, I);
        } catch (X) {
          return {
            messages: [sA({
              content: NM({
                inputString: QT0(J, B),
                precedingInputBlocks: G
              }),
              autocheckpoint: I
            }), sA({
              content: `<local-command-stderr>${String(X)}</local-command-stderr>`
            })],
            shouldQuery: false,
            command: J
          };
        }
    }
  } catch (X) {
    if (X instanceof FN) {
      return {
        messages: [sA({
          content: NM({
            inputString: X.message,
            precedingInputBlocks: G
          }),
          autocheckpoint: I
        })],
        shouldQuery: false,
        command: J
      };
    }
    throw X;
  }
}