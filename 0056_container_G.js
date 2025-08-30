class G {
      constructor() {
        this.rules = [];
        this.multiRegexes = [];
        this.count = 0;
        this.lastIndex = 0;
        this.regexIndex = 0;
      }
      getMatcher(W) {
        if (this.multiRegexes[W]) {
          return this.multiRegexes[W];
        }
        let J = new Z();
        this.rules.slice(W).forEach(([X, F]) => J.addRule(X, F));
        J.compile();
        this.multiRegexes[W] = J;
        return J;
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      addRule(W, J) {
        this.rules.push([W, J]);
        if (J.type === "begin") {
          this.count++;
        }
      }
      exec(W) {
        let J = this.getMatcher(this.regexIndex);
        J.lastIndex = this.lastIndex;
        let X = J.exec(W);
        if (this.resumingScanAtSamePosition()) {
          if (X && X.index === this.lastIndex) ;else {
            let F = this.getMatcher(0);
            F.lastIndex = this.lastIndex + 1;
            X = F.exec(W);
          }
        }
        if (X) {
          this.regexIndex += X.position + 1;
          if (this.regexIndex === this.count) {
            this.considerAll();
          }
        }
        return X;
      }
    }