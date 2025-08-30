async (j, l, u) => {
      z = l;
      H = Date.now();
      let o = C(u);
      RY0(o, Y.querySource);
      b = o.max_tokens;
      return j.beta.messages.stream(o, {
        signal: G
      });
    }