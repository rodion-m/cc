async (o, m, S) => {
        z = m;
        let a = C(S);
        RY0(a, Y.querySource);
        b = a.max_tokens;
        return await o.beta.messages.create({
          ...a,
          model: o61(a.model),
          max_tokens: Math.min(a.max_tokens, vb6)
        });
      }