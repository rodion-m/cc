function lmB(A) {
  cmB.useEffect(() => {
    if (!A.length) {
      return;
    }
    let B = JH(A);
    if (B) {
      B.client.setNotificationHandler(BO5, async Q => {
        let {
          eventName: Z,
          eventData: G
        } = Q.params;
        J1(`tengu_ide_${Z}`, G);
      });
    }
  }, [A]);
}