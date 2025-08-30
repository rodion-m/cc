async call(A, B) {
    try {
      if (o2()) {
        let Z = ZZ();
        if (Z?.accessToken) {
          let G = await V91(Z.accessToken);
          if (G?.organization?.organization_type === "claude_max" && G?.organization?.rate_limit_tier === "default_claude_max_20x") {
            setTimeout(() => {
              A("You are already on the highest Max subscription plan. For additional usage, run /login to switch to an API usage-billed account.");
            }, 0);
            return null;
          }
        }
      }
      await pU("https://claude.ai/upgrade/max");
      return YW1.createElement(AO0, {
        startingMessage: "Starting new login following /upgrade. Exit with Ctrl-C to use existing account.",
        onDone: (Z, G) => {
          kY1(YW1.createElement(R01, {
            model: G
          }));
          B.onChangeAPIKey();
          A(Z ? "Login successful" : "Login interrupted");
        }
      });
    } catch (Q) {
      w1(Q);
      setTimeout(() => {
        A("Failed to open browser. Please visit https://claude.ai/upgrade/max to upgrade.");
      }, 0);
    }
    return null;
  }