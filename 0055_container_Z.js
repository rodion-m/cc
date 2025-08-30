class Z {
      constructor() {
        this.matchIndexes = {};
        this.regexes = [];
        this.matchAt = 1;
        this.position = 0;
      }
      addRule(W, J) {
        J.position = this.position++;
        this.matchIndexes[this.matchAt] = J;
        this.regexes.push([J, W]);
        this.matchAt += _99(W) + 1;
      }
      compile() {
        if (this.regexes.length === 0) {
          this.exec = () => null;
        }
        let W = this.regexes.map(J => J[1]);
        this.matcherRe = Q(b99(W), true);
        this.lastIndex = 0;
      }
      exec(W) {
        this.matcherRe.lastIndex = this.lastIndex;
        let J = this.matcherRe.exec(W);
        if (!J) {
          return null;
        }
        let X = J.findIndex((V, K) => K > 0 && V !== undefined);
        let F = this.matchIndexes[X];
        J.splice(0, X);
        return Object.assign(J, F);
      }
    }