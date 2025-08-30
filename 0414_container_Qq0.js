class Qq0 {
    constructor() {
      this.channelChildren = new nm.OrderedMap();
      this.subchannelChildren = new nm.OrderedMap();
      this.socketChildren = new nm.OrderedMap();
      this.trackerMap = {
        channel: this.channelChildren,
        subchannel: this.subchannelChildren,
        socket: this.socketChildren
      };
    }
    refChild(A) {
      let B = this.trackerMap[A.kind];
      let Q = B.find(A.id);
      if (Q.equals(B.end())) {
        B.setElement(A.id, {
          ref: A,
          count: 1
        }, Q);
      } else {
        Q.pointer[1].count += 1;
      }
    }
    unrefChild(A) {
      let B = this.trackerMap[A.kind];
      let Q = B.getElementByKey(A.id);
      if (Q !== undefined) {
        Q.count -= 1;
        if (Q.count === 0) {
          B.eraseElementByKey(A.id);
        }
      }
    }
    getChildLists() {
      return {
        channels: this.channelChildren,
        subchannels: this.subchannelChildren,
        sockets: this.socketChildren
      };
    }
  }