// Unless specified, the first price is also the milestone for this run.
export const MEGA_UNLOCK = 500_000;
export const EMPLOYEE_GOAL = 100_000_000;
const protocolGoals = [EMPLOYEE_GOAL, 1e9, 1e10, 1e11, 1e12, 1e13];
export const boosts = {
  dns: { unlock: 1000, multiplier: 5, duration: 30_000, cooldown: 120_000 },
  runet: { unlock: MEGA_UNLOCK, multiplier: 3, duration: 300_000, cooldown: 600_000 }
};
// Keep the opening identical to the first edition. Later prices and the
// additional planetary levels extend the route to BANMASTER.
export const upgrades = {
  power: {
    price: [10, 40, 120, 300, 900, 2500, 8000, 25000, 80000, 250000, 1_000_000],
    effect: [1, 2, 5, 10, 20, 50, 100, 250, 500, 1000, 2500, 5000]
  },
  auto: {
    price: [50, 150, 450, 1200, 3500, 10000, 30000, 90000, 270000, 1_000_000],
    effect: [0, 1, 3, 8, 20, 50, 125, 300, 750, 1800, 4200]
  },
  combo: {
    price: [250, 2000, 12000, 100000, 1_500_000],
    effect: [1, 3, 5, 10, 20, 40]
  },
  server: {
    price: [1000, 4000, 16000, 64000, 256000, 1_500_000, 6_000_000],
    effect: [0, 25, 100, 400, 1600, 6400, 25600, 102400]
  },
  satellite: {
    price: [5000, 50000, 625000, 8_000_000, 85_000_000],
    effect: [1, 2, 4, 8, 16, 32]
  },
  squads: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [10, 20, 40, 80],
    effect: [0, 100, 80, 50, 1] // Seconds between individual radio bans.
  },
  turbo: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [150_000, 30_000_000, 1_000_000_000, 30_000_000_000],
    effect: [1, 2, 8, 40, 200]
  },
  network: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [200_000, 60_000_000, 2_500_000_000, 60_000_000_000],
    effect: [1, 2, 3, 4, 5]
  },
  pulse: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [350_000, 120_000_000, 5_000_000_000, 100_000_000_000],
    effect: [0, 1, 2, 3, 4]
  },
  mars: {
    group: 'bases', unlock: 10_000_000,
    price: [5_000_000, 90_000_000, 650_000_000, 3_000_000_000, 10_000_000_000],
    effect: [0, 40_000, 120_000, 300_000, 600_000, 800_000]
  },
  saturn: {
    group: 'bases', unlock: 750_000_000,
    price: [450_000_000, 4_000_000_000, 20_000_000_000, 80_000_000_000, 160_000_000_000],
    effect: [0, 480_000, 1_200_000, 2_500_000, 5_000_000, 6_500_000]
  },
  neptune: {
    group: 'bases', unlock: 20_000_000_000,
    price: [15_000_000_000, 65_000_000_000, 220_000_000_000, 440_000_000_000, 810_000_000_000],
    effect: [0, 3_000_000, 7_000_000, 14_000_000, 25_000_000, 35_000_000]
  }
};

const upgradeKeys = Object.keys(upgrades);
export const planets = upgradeKeys.filter(key => upgrades[key].group === 'bases');
export const milestone = key => upgrades[key].unlock ?? upgrades[key].price[0];

const achievements = {
  first: g => g.total >= 1,
  auto: g => g.levels.auto > 0,
  mega: g => g.total >= MEGA_UNLOCK,
  double: g => g.activeMs('dns') && g.activeMs('runet'),
  mars: g => g.levels.mars > 0,
  employee: g => g.total >= EMPLOYEE_GOAL,
  solar: g => planets.every(key => g.levels[key] > 0),
  protocol: g => g.protocol > 0,
  banmaster: g => g.remainingLevels === 0
};
export const awardKeys = Object.keys(achievements);

const integer = (n, max = Number.MAX_SAFE_INTEGER) =>
  Number.isSafeInteger(n) && n >= 0 && n <= max ? n : 0;

export class Game {
  constructor(saved = {}) {
    this.total = integer(saved?.total);
    this.balance = integer(saved?.balance, this.total);
    this.levels = {};
    for (const [key, item] of Object.entries(upgrades)) {
      this.levels[key] = this.unlocked(key) ? integer(saved?.levels?.[key], item.price.length) : 0;
    }
    this.hits = integer(saved?.hits, 4);
    this.remainder = integer(saved?.remainder, 999);
    this.radioElapsed = integer(saved?.radioElapsed, Math.max(0, this.radioInterval - 1));
    this.protocol = integer(saved?.protocol, protocolGoals.length);
    this.pastBans = integer(saved?.pastBans);
    // Each timer includes both the active effect and the subsequent cooldown.
    this.timers = {};
    for (const [key, boost] of Object.entries(boosts)) {
      this.timers[key] = integer(saved?.timers?.[key], boost.duration + boost.cooldown);
    }
    this.awards = Array.isArray(saved?.awards)
      ? [...new Set(saved.awards.filter(key => awardKeys.includes(key)))] : [];
    this.collect();
    if (!this.remainingLevels) this.restart();
  }

  collect() {
    for (const key of awardKeys) {
      if (!this.awards.includes(key) && achievements[key](this)) this.awards.push(key);
    }
  }

  get permanent() {
    return 2 ** this.protocol;
  }

  get remainingLevels() {
    return upgradeKeys.reduce((sum, key) => sum + upgrades[key].price.length - this.levels[key], 0);
  }

  get nextProtocol() {
    return protocolGoals[this.protocol] ?? null;
  }

  restart() {
    // Completing a run always starts another, even at the permanent bonus cap.
    if (this.remainingLevels && (!this.nextProtocol || this.total < this.nextProtocol)) return false;
    Object.assign(this, new Game({
      protocol: Math.min(this.protocol + 1, protocolGoals.length),
      pastBans: Math.min(this.pastBans + this.total, Number.MAX_SAFE_INTEGER),
      awards: this.awards
    }));
    return true;
  }

  activeMs(key) {
    return Math.max(0, this.timers[key] - boosts[key].cooldown);
  }

  canBoost(key) {
    return Object.hasOwn(boosts, key) && this.total >= boosts[key].unlock &&
      !this.timers[key] && (key !== 'runet' || this.autoRate > 0);
  }

  startBoost(key) {
    if (!this.canBoost(key)) return false;
    this.timers[key] = boosts[key].duration + boosts[key].cooldown;
    this.collect();
    return true;
  }

  effect(key) {
    return upgrades[key].effect[this.levels[key]];
  }

  get clickMultiplier() {
    const factor = this.activeMs('dns') ? boosts.dns.multiplier : 1;
    return this.effect('satellite') * this.effect('turbo') * this.permanent * factor;
  }

  get power() {
    return this.effect('power') * this.clickMultiplier;
  }

  get autoMultiplier() {
    const factor = this.activeMs('runet') ? boosts.runet.multiplier : 1;
    return this.effect('satellite') * this.effect('network') * this.permanent * factor;
  }

  get baseRate() {
    return planets.reduce((sum, key) => sum + this.effect(key), 0) * this.autoMultiplier;
  }

  get autoRate() {
    return (this.effect('auto') + this.effect('server')) * this.autoMultiplier + this.baseRate;
  }

  get radioInterval() {
    return this.effect('squads') * 1000;
  }

  get rate() {
    return this.autoRate + (this.radioInterval ? 1000 / this.radioInterval : 0);
  }

  get tracksHits() {
    return this.levels.combo > 0 || this.levels.pulse > 0;
  }

  unlocked(key) {
    return Object.hasOwn(upgrades, key) && this.total >= milestone(key);
  }

  price(key) {
    return upgrades[key].price[this.levels[key]] ?? null;
  }

  canBuy(key) {
    if (!this.unlocked(key)) return false;
    const cost = this.price(key);
    return cost !== null && this.balance >= cost;
  }

  buy(key) {
    if (!this.canBuy(key)) return false;
    const interval = this.radioInterval;
    this.balance -= this.price(key);
    this.levels[key]++;
    if (key === 'squads' && interval) {
      this.radioElapsed = Math.floor(this.radioElapsed * this.radioInterval / interval);
    }
    this.collect();
    if (!this.remainingLevels) this.restart();
    return true;
  }

  earn(amount) {
    const gained = Math.min(amount, Number.MAX_SAFE_INTEGER - this.total);
    this.total += gained;
    this.balance += gained;
    if (gained) this.collect();
    return gained;
  }

  ban(shift = false) {
    if (this.tracksHits) this.hits = (this.hits + 1) % 5;
    const fifth = this.tracksHits && this.hits === 0;
    const manual = this.power * (fifth ? this.effect('combo') : 1);
    const pulse = fifth ? this.autoRate * this.effect('pulse') : 0;
    return this.earn(manual + pulse + (shift ? 10 : 0));
  }

  tick(ms) {
    const elapsed = integer(ms);
    const boosted = Math.min(elapsed, this.activeMs('runet'));
    const normalRate = boosted ? this.autoRate / boosts.runet.multiplier : this.autoRate;
    // Radios add one whole ban per transmission, outside boosts and multipliers.
    let radioBans = 0;
    if (this.radioInterval) {
      const radioTime = this.radioElapsed + elapsed;
      radioBans = Math.floor(radioTime / this.radioInterval);
      this.radioElapsed = radioTime % this.radioInterval;
    }
    // An offline interval can span expiry. Count only the overlap at the bonus rate.
    const weighted = elapsed + boosted * (boosts.runet.multiplier - 1);
    for (const key of Object.keys(boosts)) {
      this.timers[key] = Math.max(0, this.timers[key] - elapsed);
    }
    // Rate × four hours in milliseconds can exceed the safe integer range.
    const fraction = this.remainder + normalRate * (weighted % 1000);
    this.remainder = fraction % 1000;
    return this.earn(normalRate * Math.floor(weighted / 1000) + Math.floor(fraction / 1000) + radioBans);
  }
}
