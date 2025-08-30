async getAllTranscripts() {
    await this.loadAllSessions();
    let A = [...this.messages.values()];
    let B = new Set(A.map(Q => Q.parentUuid));
    return A.filter(Q => !B.has(Q.uuid)).map(Q => this.getTranscript(Q)).filter(Q => Q.length);
  }