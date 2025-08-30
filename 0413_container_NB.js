class $NB {
    constructor() {
      this.events = [];
      this.eventsLogged = 0;
      this.creationTimestamp = new Date();
    }
    addTrace(A, B, Q) {
      let Z = new Date();
      this.events.push({
        description: B,
        severity: A,
        timestamp: Z,
        childChannel: Q?.kind === "channel" ? Q : undefined,
        childSubchannel: Q?.kind === "subchannel" ? Q : undefined
      });
      if (this.events.length >= zNB * 2) {
        this.events = this.events.slice(zNB);
      }
      this.eventsLogged += 1;
    }
    getTraceMessage() {
      return {
        creation_timestamp: gM(this.creationTimestamp),
        num_events_logged: this.eventsLogged,
        events: this.events.map(A => {
          return {
            description: A.description,
            severity: A.severity,
            timestamp: gM(A.timestamp),
            channel_ref: A.childChannel ? ew0(A.childChannel) : null,
            subchannel_ref: A.childSubchannel ? Aq0(A.childSubchannel) : null
          };
        })
      };
    }
  }