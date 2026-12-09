import { Weapon } from "../components/weapons.js"

export class Player extends Phaser.GameObjects.Container {
  #shipEngineThruster
  #shipEngine
  #ship
  #body
  #speed = 100;
  #weapon;


  constructor (scene, x, y) {
    super(scene, x, y)

    this.#shipEngineThruster = scene.add.sprite(0, 0, 'ship_engine_thruster');
    this.#shipEngine = scene.add.image(0, 0, 'ship_engine');
    this.#ship = scene.add.image(0, 0, 'ship');

    this.#weapon = new Weapon(scene)

    this.add([this.#shipEngineThruster, this.#shipEngine, this.#ship])
    scene.add.existing(this);

    this.setSize(48, 48)
    scene.physics.add.existing(this)
    this.#body =/** @type {Phaser.Physics.Arcade.Body} */ 
    (this.body);

    this.#shipEngineThruster.play('idle');
    this.#body.setCollideWorldBounds(true)
  }

  update (time, cursorKeys) {
    let arrowLeft = cursorKeys.left;
    let arrowRight = cursorKeys.right;
    let space = cursorKeys.space;

    if (arrowLeft.isDown && arrowRight.isUp) {
      this.#body.setVelocityX(-this.#speed);
    } else if (arrowRight.isDown && arrowLeft.isUp) {
      this.#body.setVelocityX(this.#speed);
    } else {
      this.#body.setVelocityX(0);
    }

    if(space.isDown) {
      this.#weapon.shootWeapon(time, this.x, this.y - 10)
    }

    this.#weapon.update()
  }

}