// Unless specified, the first price is also the lifetime milestone.
export const MEGA_UNLOCK = 500_000;
export const upgrades = {
  power: {
    price: [10, 40, 120, 300, 900, 2500, 8000, 25000, 80000, 250000, 800000],
    effect: [1, 2, 5, 10, 20, 50, 100, 250, 500, 1000, 2500, 5000]
  },
  auto: {
    price: [50, 150, 450, 1200, 3500, 10000, 30000, 90000, 270000, 810000],
    effect: [0, 1, 3, 8, 20, 50, 125, 300, 750, 1800, 4200]
  },
  combo: {
    price: [250, 2000, 12000, 100000, 1000000],
    effect: [1, 3, 5, 10, 20, 40]
  },
  server: {
    price: [1000, 4000, 16000, 64000, 256000, 1024000, 4096000],
    effect: [0, 25, 100, 400, 1600, 6400, 25600, 102400]
  },
  satellite: {
    price: [5000, 50000, 500000, 5000000, 50000000],
    effect: [1, 2, 4, 8, 16, 32]
  },
  turbo: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [150_000, 20_000_000, 600_000_000, 18_000_000_000],
    effect: [1, 2, 8, 40, 200]
  },
  network: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [200_000, 40_000_000, 1_500_000_000, 36_000_000_000],
    effect: [1, 2, 3, 4, 5]
  },
  pulse: {
    group: 'mega', unlock: MEGA_UNLOCK,
    price: [350_000, 80_000_000, 3_000_000_000, 60_000_000_000],
    effect: [0, 1, 2, 3, 4]
  },
  mars: {
    group: 'bases', unlock: 10_000_000,
    price: [4_000_000, 60_000_000, 400_000_000, 2_000_000_000],
    effect: [0, 40_000, 120_000, 300_000, 600_000]
  },
  saturn: {
    group: 'bases', unlock: 750_000_000,
    price: [300_000_000, 2_500_000_000, 12_000_000_000, 50_000_000_000],
    effect: [0, 480_000, 1_200_000, 2_500_000, 5_000_000]
  },
  neptune: {
    group: 'bases', unlock: 20_000_000_000,
    price: [9_000_000_000, 40_000_000_000, 150_000_000_000, 500_000_000_000],
    effect: [0, 3_000_000, 7_000_000, 14_000_000, 25_000_000]
  }
};

export const planets = Object.keys(upgrades).filter(key => upgrades[key].group === 'bases');
export const milestone = key => upgrades[key].unlock ?? upgrades[key].price[0];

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
  }

  effect(key) {
    return upgrades[key].effect[this.levels[key]];
  }

  get clickMultiplier() {
    return this.effect('satellite') * this.effect('turbo');
  }

  get power() {
    return this.effect('power') * this.clickMultiplier;
  }

  get autoMultiplier() {
    return this.effect('satellite') * this.effect('network');
  }

  get baseRate() {
    return planets.reduce((sum, key) => sum + this.effect(key), 0) * this.autoMultiplier;
  }

  get rate() {
    return (this.effect('auto') + this.effect('server')) * this.autoMultiplier + this.baseRate;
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
    this.balance -= this.price(key);
    this.levels[key]++;
    return true;
  }

  earn(amount) {
    const gained = Math.min(amount, Number.MAX_SAFE_INTEGER - this.total);
    this.total += gained;
    this.balance += gained;
    return gained;
  }

  ban(shift = false) {
    if (this.tracksHits) this.hits = (this.hits + 1) % 5;
    const fifth = this.tracksHits && this.hits === 0;
    const manual = this.power * (fifth ? this.effect('combo') : 1);
    const pulse = fifth ? this.rate * this.effect('pulse') : 0;
    return this.earn(manual + pulse + (shift ? 10 : 0));
  }

  tick(ms) {
    // Rate × four hours in milliseconds can exceed the safe integer range.
    const elapsed = integer(ms);
    const rate = this.rate;
    const fraction = this.remainder + rate * (elapsed % 1000);
    this.remainder = fraction % 1000;
    return this.earn(rate * Math.floor(elapsed / 1000) + Math.floor(fraction / 1000));
  }
}
