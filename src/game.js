import { ARSENAL, STORAGE_KEY } from "./config.js";
import { SoundEngine } from "./audio.js";
import { HumanoidWarrior } from "./entities.js";

export class TacticalBoxGame {
  constructor() {
    this.audio = new SoundEngine();
    this.slotIndex = 0;
    this.hp = 100;
    this.wave = 1;
    this.score = 0;
    this.isNight = false;
    this.enemies = [
      new HumanoidWarrior(1, "Askar", 100),
      new HumanoidWarrior(2, "Snayper", 80),
      new HumanoidWarrior(3, "Boss", 320, true)
    ];
    this.loadSave();
  }

  loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      this.score = Number(data.score) || 0;
      this.wave = Number(data.wave) || 1;
    } catch (_) {}
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ score: this.score, wave: this.wave }));
    } catch (_) {}
  }

  renderHotbar() {
    const el = document.getElementById("hotbar");
    if (!el) return;
    el.innerHTML = ARSENAL.map((item, i) =>
      `<div class="slot ${i === this.slotIndex ? "active" : ""}"><strong>${i + 1}</strong><span>${item.name}</span></div>`
    ).join("");
  }

  renderStats() {
    const el = document.getElementById("stats");
    if (!el) return;
    const alive = this.enemies.filter((e) => e.alive).length;
    const mode = this.isNight ? "Tun" : "Kun";
    el.textContent = `HP: ${this.hp} | To'lqin: ${this.wave} | Dushman: ${alive} | Ball: ${this.score} | ${mode}`;
  }

  attack() {
    this.audio.ensure();
    const weapon = ARSENAL[this.slotIndex];
    this.audio.playShot(weapon.id === "sniper" ? 130 : 280);
    const target = this.enemies.find((e) => e.alive);
    if (target && weapon.damage > 0) {
      target.takeDamage(weapon.damage, weapon.id === "sniper");
      this.score += weapon.damage;
      if (!target.alive) this.score += target.isBoss ? 250 : 50;
      this.save();
    }
    this.renderStats();
  }

  bindEvents() {
    this.renderHotbar();
    this.renderStats();

    const startBtn = document.getElementById("startBtn");
    const overlay = document.getElementById("overlay");
    startBtn?.addEventListener("click", () => {
      this.audio.ensure();
      if (overlay) overlay.style.display = "none";
    });

    window.addEventListener("keydown", (e) => {
      if (e.key >= "1" && e.key <= "8") {
        this.slotIndex = Number(e.key) - 1;
        this.renderHotbar();
      } else if (e.key.toLowerCase() === "n") {
        this.isNight = !this.isNight;
        document.body.style.background = this.isNight ? "#05070c" : "#0d1117";
        this.renderStats();
      } else if (e.key === " ") {
        this.attack();
      }
    });

    window.addEventListener("mousedown", (e) => {
      if (e.button === 0 && overlay?.style.display === "none") {
        this.attack();
      }
    });
  }
}
