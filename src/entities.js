export class HumanoidWarrior {
  constructor(id, role = "Askar", hp = 100, isBoss = false) {
    this.id = id;
    this.role = role;
    this.hp = hp;
    this.maxHp = hp;
    this.isBoss = isBoss;
    this.alive = true;
    this.x = (Math.random() - 0.5) * 30;
    this.z = (Math.random() - 0.5) * 30;
  }
  takeDamage(amount, headshot = false) {
    const finalDmg = headshot ? amount * 2 : amount;
    this.hp -= finalDmg;
    if (this.hp <= 0) {
      this.hp = 0;
      this.alive = false;
    }
    return finalDmg;
  }
}
