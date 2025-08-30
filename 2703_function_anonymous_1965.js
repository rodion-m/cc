z$B => {
  Object.defineProperty(z$B, "__esModule", {
    value: true
  });
  z$B.ChildLoadBalancerHandler = undefined;
  var $65 = dm();
  var w65 = ZE();
  var q65 = "child_load_balancer_helper";
  class H$B {
    constructor(A) {
      this.channelControlHelper = A;
      this.currentChild = null;
      this.pendingChild = null;
      this.latestConfig = null;
      this.ChildPolicyHelper = class {
        constructor(B) {
          this.parent = B;
          this.child = null;
        }
        createSubchannel(B, Q) {
          return this.parent.channelControlHelper.createSubchannel(B, Q);
        }
        updateState(B, Q, Z) {
          var G;
          if (this.calledByPendingChild()) {
            if (B === w65.ConnectivityState.CONNECTING) {
              return;
            }
            if ((G = this.parent.currentChild) !== null && G !== undefined) {
              G.destroy();
            }
            this.parent.currentChild = this.parent.pendingChild;
            this.parent.pendingChild = null;
          } else if (!this.calledByCurrentChild()) {
            return;
          }
          this.parent.channelControlHelper.updateState(B, Q, Z);
        }
        requestReresolution() {
          let Q = this.parent.pendingChild ?? this.parent.currentChild;
          if (this.child === Q) {
            this.parent.channelControlHelper.requestReresolution();
          }
        }
        setChild(B) {
          this.child = B;
        }
        addChannelzChild(B) {
          this.parent.channelControlHelper.addChannelzChild(B);
        }
        removeChannelzChild(B) {
          this.parent.channelControlHelper.removeChannelzChild(B);
        }
        calledByPendingChild() {
          return this.child === this.parent.pendingChild;
        }
        calledByCurrentChild() {
          return this.child === this.parent.currentChild;
        }
      };
    }
    configUpdateRequiresNewPolicyInstance(A, B) {
      return A.getLoadBalancerName() !== B.getLoadBalancerName();
    }
    updateAddressList(A, B, Q) {
      let Z;
      if (this.currentChild === null || this.latestConfig === null || this.configUpdateRequiresNewPolicyInstance(this.latestConfig, B)) {
        let G = new this.ChildPolicyHelper(this);
        let Y = $65.createLoadBalancer(B, G);
        G.setChild(Y);
        if (this.currentChild === null) {
          this.currentChild = Y;
          Z = this.currentChild;
        } else {
          if (this.pendingChild) {
            this.pendingChild.destroy();
          }
          this.pendingChild = Y;
          Z = this.pendingChild;
        }
      } else if (this.pendingChild === null) {
        Z = this.currentChild;
      } else {
        Z = this.pendingChild;
      }
      this.latestConfig = B;
      Z.updateAddressList(A, B, Q);
    }
    exitIdle() {
      if (this.currentChild) {
        this.currentChild.exitIdle();
        if (this.pendingChild) {
          this.pendingChild.exitIdle();
        }
      }
    }
    resetBackoff() {
      if (this.currentChild) {
        this.currentChild.resetBackoff();
        if (this.pendingChild) {
          this.pendingChild.resetBackoff();
        }
      }
    }
    destroy() {
      if (this.currentChild) {
        this.currentChild.destroy();
        this.currentChild = null;
      }
      if (this.pendingChild) {
        this.pendingChild.destroy();
        this.pendingChild = null;
      }
    }
    getTypeName() {
      return q65;
    }
  }
  z$B.ChildLoadBalancerHandler = H$B;
}