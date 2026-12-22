// First price is the lifetime milestone. Later purchases spend the available balance.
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
  }
};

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

  get power() {
    return this.effect('power') * this.effect('satellite');
  }

  get rate() {
    return (this.effect('auto') + this.effect('server')) * this.effect('satellite');
  }

  unlocked(key) {
    return Object.hasOwn(upgrades, key) && this.total >= upgrades[key].price[0];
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
    if (this.levels.combo) this.hits = (this.hits + 1) % 5;
    const multiplier = this.hits === 0 ? this.effect('combo') : 1;
    return this.earn(this.power * multiplier + (shift ? 10 : 0));
  }

  tick(ms) {
    // Accumulate fractional bans, independent of frame rate.
    const amount = this.remainder + this.rate * integer(ms);
    this.remainder = amount % 1000;
    return this.earn(Math.floor(amount / 1000));
  }
}
