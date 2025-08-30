function ucB() {
  let [, A] = k9();
  let B = Sg1.useCallback(async () => {
    try {
      let {
        enabled: Q,
        disabled: Z
      } = await YS();
      let [G, Y] = await Promise.all([BW1(), c11(), th1()]);
      A(I => ({
        ...I,
        plugins: {
          enabled: Q,
          disabled: Z,
          commands: G,
          agents: Y
        }
      }));
      x1(`Loaded plugins - Enabled: ${Q.length}, Disabled: ${Z.length}, Commands: ${G.length}, Agents: ${Y.length}`);
    } catch (Q) {
      x1(`Error loading plugins: ${Q}`);
      A(Z => ({
        ...Z,
        plugins: {
          enabled: [],
          disabled: [],
          commands: [],
          agents: []
        }
      }));
    }
  }, [A]);
  Sg1.useEffect(() => {
    if (process.env.ENABLE_PLUGINS) {
      B();
    } else {
      A(Q => ({
        ...Q,
        plugins: {
          enabled: [],
          disabled: [],
          commands: [],
          agents: []
        }
      }));
    }
  }, [B, A]);
  return {
    refreshPlugins: B
  };
}