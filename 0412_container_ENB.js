class ENB {
    constructor() {
      this.events = [];
      this.creationTimestamp = new Date();
      this.eventsLogged = 0;
    }
    addTrace() {}
    getTraceMessage() {
      return {
        creation_timestamp: gM(this.creationTimestamp),
        num_events_logged: this.eventsLogged,
        events: []
      };
    }
  }