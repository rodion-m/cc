class x11 {
    constructor(A) {
      this.shuffleAddressList = A;
    }
    getLoadBalancerName() {
      return UY1;
    }
    toJsonObject() {
      return {
        [UY1]: {
          shuffleAddressList: this.shuffleAddressList
        }
      };
    }
    getShuffleAddressList() {
      return this.shuffleAddressList;
    }
    static createFromJson(A) {
      if ("shuffleAddressList" in A && typeof A.shuffleAddressList !== "boolean") {
        throw new Error("pick_first config field shuffleAddressList must be a boolean if provided");
      }
      return new x11(A.shuffleAddressList === true);
    }
  }