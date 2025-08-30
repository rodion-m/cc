_addObject(A, B) {
    let Q = {
      i: B,
      $: {}
    };
    this.keys.forEach((Z, G) => {
      let Y = Z.getFn ? Z.getFn(A) : this.getFn(A, Z.path);
      if (!ED(Y)) {
        return;
      }
      if (vS(Y)) {
        let I = [];
        let W = [{
          nestedArrIndex: -1,
          value: Y
        }];
        while (W.length) {
          let {
            nestedArrIndex: J,
            value: X
          } = W.pop();
          if (!ED(X)) {
            continue;
          }
          if (UO(X) && !PT0(X)) {
            let F = {
              v: X,
              i: J,
              n: this.norm.get(X)
            };
            I.push(F);
          } else if (vS(X)) {
            X.forEach((F, V) => {
              W.push({
                nestedArrIndex: V,
                value: F
              });
            });
          }
        }
        Q.$[G] = I;
      } else if (UO(Y) && !PT0(Y)) {
        let I = {
          v: Y,
          n: this.norm.get(Y)
        };
        Q.$[G] = I;
      }
    });
    this.records.push(Q);
  }