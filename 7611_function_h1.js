function _h1({
  showIfAlreadyViewed: A,
  location: B,
  onDone: Q
}) {
  let [Z, G] = BB.useState(null);
  let [Y, I] = BB.useState(null);
  let W = I2();
  BB.useEffect(() => {
    async function F() {
      let [V, K] = await Promise.all([H01(), xv()]);
      I(K);
      let H = KgB(V, K, A);
      G(H);
      if (!H) {
        Q("skip_rendering");
        return;
      }
      LM0();
      J1("tengu_grove_policy_viewed", {
        location: B,
        dismissable: K?.notice_is_grace_period
      });
    }
    F();
  }, [A, B, Q]);
  if (Z === null) {
    return null;
  }
  if (!Z) {
    return null;
  }
  async function J(F) {
    switch (F) {
      case "accept_opt_in":
        {
          await Vf1(true);
          J1("tengu_grove_policy_submitted", {
            state: true,
            dismissable: Y?.notice_is_grace_period
          });
          break;
        }
      case "accept_opt_out":
        {
          await Vf1(false);
          J1("tengu_grove_policy_submitted", {
            state: false,
            dismissable: Y?.notice_is_grace_period
          });
          break;
        }
      case "defer":
        J1("tengu_grove_policy_dismissed", {
          state: true
        });
        break;
      case "escape":
        J1("tengu_grove_policy_escaped", {});
        break;
    }
    Q(F);
  }
  let X = Y?.domain_excluded ? [{
    label: "Accept terms • Help improve Claude: OFF (for emails with your domain)",
    value: "accept_opt_out"
  }] : [{
    label: "Accept terms • Help improve Claude: ON",
    value: "accept_opt_in"
  }, {
    label: "Accept terms • Help improve Claude: OFF",
    value: "accept_opt_out"
  }];
  return BB.default.createElement(BB.default.Fragment, null, BB.default.createElement(k, {
    flexDirection: "column",
    width: 100,
    gap: 1,
    paddingTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    borderStyle: "round",
    borderColor: "professionalBlue"
  }, BB.default.createElement(k, {
    flexDirection: "row"
  }, BB.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    flexGrow: 1
  }, BB.default.createElement(k, {
    flexDirection: "column"
  }, BB.default.createElement(O, {
    bold: true,
    color: "professionalBlue"
  }, "Updates to Consumer Terms and Policies"), Y?.notice_is_grace_period ? BB.default.createElement(O, null, "An update to our Consumer Terms and Privacy Policy will take effect on ", BB.default.createElement(O, {
    bold: true
  }, "September 28, 2025"), ". You can accept the updated terms today.") : BB.default.createElement(O, null, "We’re updating our Consumer Terms and Privacy Policy")), BB.default.createElement(k, {
    flexDirection: "column"
  }, BB.default.createElement(O, null, "What's changing?"), BB.default.createElement(k, {
    paddingLeft: 1
  }, BB.default.createElement(O, null, BB.default.createElement(O, null, "• "), BB.default.createElement(O, {
    bold: true
  }, "You can help improve Claude "), BB.default.createElement(O, null, "— Allow the use of your chats and coding sessions to train and improve Anthropic AI models. Change anytime in your Privacy Settings (", BB.default.createElement(D5, {
    url: "https://claude.ai/settings/data-privacy-controls"
  }), ")."))), BB.default.createElement(k, {
    paddingLeft: 1
  }, BB.default.createElement(O, null, BB.default.createElement(O, null, "• "), BB.default.createElement(O, {
    bold: true
  }, "Updates to data retention "), BB.default.createElement(O, null, "— To help us improve our AI models and safety protections, we're extending data retention to 5 years.")))), BB.default.createElement(O, null, "Learn more (", BB.default.createElement(D5, {
    url: "https://www.anthropic.com/news/updates-to-our-consumer-terms"
  }), ") or read the updated Consumer Terms (", BB.default.createElement(D5, {
    url: "https://anthropic.com/legal/terms"
  }), ") and Privacy Policy (", BB.default.createElement(D5, {
    url: "https://anthropic.com/legal/privacy"
  }), ")")), BB.default.createElement(k, {
    flexShrink: 0
  }, BB.default.createElement(O, {
    color: "professionalBlue"
  }, UN5))), BB.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "professionalBlue"
  }, BB.default.createElement(k, {
    flexDirection: "column"
  }, BB.default.createElement(O, {
    bold: true
  }, "Please select how you'd like to continue"), BB.default.createElement(O, null, "Your choice takes effect immediately upon confirmation.")), BB.default.createElement(SA, {
    options: [...X, ...(Y?.notice_is_grace_period ? [{
      label: "Not now",
      value: "defer"
    }] : [])],
    onChange: F => J(F),
    onCancel: () => {
      if (Y?.notice_is_grace_period) {
        J("defer");
        return;
      }
      J("escape");
    }
  }))), BB.default.createElement(k, {
    marginLeft: 1
  }, BB.default.createElement(O, {
    dimColor: true
  }, W.pending ? BB.default.createElement(BB.default.Fragment, null, "Press ", W.keyName, " again to exit") : BB.default.createElement(BB.default.Fragment, null, "Enter to confirm · Esc to exit"))));
}