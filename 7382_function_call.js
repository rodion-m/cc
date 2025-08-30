async call(A, B, Q) {
    J1("tengu_ext_ide_command", {});
    let {
      options: {
        dynamicMcpConfig: Z
      },
      onChangeDynamicMcpConfig: G
    } = B;
    let Y = await uZ1(true);
    if (Y.length === 0 && B.onInstallIDEExtension && !sI()) {
      let F = vk1();
      let V = K => {
        if (B.onInstallIDEExtension) {
          B.onInstallIDEExtension(K);
          if (lU(K)) {
            A(`Installed plugin to ${o1.bold(wM(K))}
Please ${o1.bold("restart your IDE")} completely for it to take effect`);
          } else {
            A(`Installed extension to ${o1.bold(wM(K))}`);
          }
        }
      };
      if (F.length > 1) {
        return $9.default.createElement(fD5, {
          runningIDEs: F,
          onSelectIDE: V,
          onDone: () => {
            A("No IDE selected.");
          }
        });
      } else if (F.length === 1) {
        let K = F[0];
        return $9.default.createElement(() => {
          $9.useEffect(() => {
            V(K);
          }, []);
          return null;
        }, null);
      }
    }
    let I = Y.filter(F => F.isValid);
    let W = Y.filter(F => !F.isValid);
    let J = await bD5(I, Z);
    return $9.default.createElement(vD5, {
      availableIDEs: I,
      unavailableIDEs: W,
      selectedIDE: J,
      onClose: () => A(),
      onSelect: async F => {
        try {
          if (!G) {
            A("Error connecting to IDE.");
            return;
          }
          let V = {
            ...(Z || {})
          };
          if (J) {
            delete V.ide;
          }
          if (!F) {
            A(J ? `Disconnected from ${J.name}.` : "No IDE selected.");
          } else {
            let K = F.url;
            V.ide = {
              type: K.startsWith("ws:") ? "ws-ide" : "sse-ide",
              url: K,
              ideName: F.name,
              authToken: F.authToken,
              ideRunningInWindows: F.ideRunningInWindows,
              scope: "dynamic"
            };
            A(`Connected to ${F.name}.`);
          }
          G(V);
        } catch (V) {
          A("Error connecting to IDE.");
        }
      }
    });
  }