export class Weapon {
  #bullets
  #nextShoot = 0;
  #cooldown = 100;
  constructor (scene) {
    this.#bullets = scene.physics.add.group({
      defaultKey: 'bullet',
      maxSize: 5
    })
  }

  /** Fire from a weapon check the time and cooldown */
  shootWeapon (time, x, y) {
    if(time >= this.#nextShoot) {
      this.shootBullet(x , y)
      this.#nextShoot = time + this.#cooldown;
    }
  }


  /** Take one bullet from the pool(or make a new one if there are less than #bullets.maxSize);
  if all are active then, do not shoot, 
  if there is some inactive turn it on on x,y and send him up
  */
  shootBullet (x, y) {
    const bullet = this.#bullets.get(x, y);
    if (!bullet) return;

    bullet.enableBody(true, x, y, true, true);
    bullet.play('idle_bullet');
    bullet.setVelocityY(-600)
  }

  /** Check if bullet is active and off screen 
  if true set it as inactive and remove bullet from screen 
  */
  update () {
    for (const bullet of this.#bullets.children) {
      if (bullet.active && bullet.y < -16) {
        bullet.disableBody(true, true)
      }
    }
  }
}