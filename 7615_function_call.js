async call(A) {
    if (!(await z01())) {
      A(DgB);
      return null;
    }
    let [Q, Z] = await Promise.all([H01(), xv()]);
    if (Q === null) {
      A(DgB);
      return null;
    }
    async function G(I) {
      if (I === "escape" || I === "defer") {
        A();
        return;
      }
      await Y();
    }
    async function Y() {
      let I = await H01();
      if (I === null) {
        A();
        return;
      }
      let W = I.grove_enabled ? "true" : "false";
      A(`"Help improve Claude" set to ${W}.`);
      if (Q !== null && Q.grove_enabled !== null && Q.grove_enabled !== I.grove_enabled) {
        J1("tengu_grove_policy_toggled", {
          state: I.grove_enabled,
          location: "settings"
        });
      }
    }
    if (Q.grove_enabled !== null) {
      return uI1.createElement(HgB, {
        settings: Q,
        domainExcluded: Z?.domain_excluded,
        onDone: Y
      });
    }
    return uI1.createElement(_h1, {
      showIfAlreadyViewed: true,
      onDone: G,
      location: "settings"
    });
  }