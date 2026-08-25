// Eco Score & Gamification state engine (No Emojis)
const EcoScoreEngine = {
  STORAGE_KEY: 'greenlife_completed_challenges',

  getCompletedChallenges() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  isCompleted(challengeId) {
    return this.getCompletedChallenges().includes(challengeId);
  },

  toggleChallenge(challengeId) {
    let completed = this.getCompletedChallenges();
    if (completed.includes(challengeId)) {
      completed = completed.filter(id => id !== challengeId);
    } else {
      completed.push(challengeId);
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(completed));
    return this.calculateTotalScore();
  },

  calculateTotalScore() {
    const completedIds = this.getCompletedChallenges();
    let total = 50; // Base score for new user
    completedIds.forEach(id => {
      const item = DataManager.getChallengeById(id);
      if (item) total += item.points;
    });
    return total;
  },

  getLevel(score) {
    if (score >= 200) return { name: "Eco Guardian", max: 300 };
    if (score >= 100) return { name: "Eco Champion", max: 200 };
    if (score >= 70) return { name: "Eco Advocate", max: 100 };
    return { name: "Eco Explorer", max: 70 };
  }
};
