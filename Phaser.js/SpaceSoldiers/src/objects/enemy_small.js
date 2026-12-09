export class EnemySmall extends Phaser.GameObjects.Container {
  #enemyEngine
  #enemy
  #body
  #speed = 50;
  #weapon;
  #canvasWidth
  #angle = 0;


  constructor (scene, x, y) {
    super(scene, x, y)

    this.#enemyEngine = scene.add.sprite(0, 0, 'enemy_small_engine');
    this.#enemy = scene.add.image(0, 0, 'enemy_small');

    this.#canvasWidth = scene.scale.width

    this.add([this.#enemyEngine, this.#enemy])
    scene.add.existing(this);

    this.setSize(64, 64)
    this.setAngle(180)
    scene.physics.add.existing(this)
    this.#body =/** @type {Phaser.Physics.Arcade.Body} */ 
    (this.body);

    this.#enemyEngine.play('idle');
    this.#body.setCollideWorldBounds(false)
  }

  update (time) {
    
    this.#body.setVelocityY(this.#speed)

  }
}