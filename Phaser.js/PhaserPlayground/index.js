'use strict'

/** @type {Phaser.Types.Core.GameConfig} */
const gameConfig = {
  type: Phaser.AUTO,
  scale: {
    parent: 'game-container',
    width: 1280,
    height: 720,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    mode: Phaser.Scale.FIT
  },
  backgroundColor: '#cccccc',
  scene: {
      init,
      preload,
      create,
      update
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 1200 },
      debug: true
    }
  }
};

let counter = 0;

function init () {
this.rectSpeed = 200;
this.shadowDogSpeed = 200;
this.shadowDogJump = 600;
this.rollSpeed = 400;
this.isRolling = false;
this.isJumping = false;
this.isFalling = false;
this.facing = 1;
this.bulletSpeed = 700;
this.canShoot = true;
}

function preload () {
  this.load.image('background', 'assets/background.png');
  this.load.image('jar', 'assets/jar.png');
  this.load.image('bullet', 'assets/jar.png');
  this.load.spritesheet('shadow_dog', 'assets/shadow_dog.png', 
  {
    frameWidth: 573, 
    frameHeight: 523
  });
}

function registerAnims (scene) {
  scene.anims.create({
    key: 'run',
    frames: scene.anims.generateFrameNumbers('shadow_dog', {start: 36, end: 36 + 9 - 1}),
    frameRate: 20,
    repeat: -1
  })

  scene.anims.create({
    key: 'idle',
    frames: scene.anims.generateFrameNumbers('shadow_dog', {start: 0, end: 0 + 7 - 1}),
    frameRate: 20,
    repeat: -1
  })

  scene.anims.create({
    key: 'crouch',
    frames: scene.anims.generateFrameNumbers('shadow_dog', {start: 5 * 12, end: (5 * 12) + 5 - 1}),
    frameRate: 20,
    repeat: -1
  })

  scene.anims.create({
    key: 'roll',
    frames: scene.anims.generateFrameNumbers('shadow_dog', {start: 6 * 12, end: (6 * 12) + 7 - 1}),
    frameRate: 20,
    repeat: 0
  })

  scene.anims.create({
    key: 'jump',
    frames: scene.anims.generateFrameNumbers('shadow_dog', {start: 1 * 12, end: (1 * 12) + 7 - 1}),
    frameRate: 20,
    repeat: -1
  })

  scene.anims.create({
    key: 'fall',
    frames: scene.anims.generateFrameNumbers('shadow_dog', {start: 2 * 12, end: (2 * 12) + 7 - 1}),
    frameRate: 20,
    repeat: -1
  })
}

function create () {
  let background = this.add.image(this.scale.width / 2, this.scale.height / 2, 'background');

  // this.midRect = this.add.rectangle(0, 0, 50, 50, 0x00ff00)
  // this.midRect.setOrigin(0, 0);
  
  // this.add.circle(this.scale.width / 2 , this.scale.height / 2, 50, 0xff0000)
  // this.text = this.add.text(this.scale.width / 2 , this.scale.height / 2, 'Nesto', 
  //   {
  //     backgroundColor: '',
  //     color: '#000'
  //   })
  // this.text.setOrigin(0.5, 0.5)


  // let topLeftRect = this.add.rectangle(0, 0, 50, 50, 0xff0000)
  // topLeftRect.setOrigin(0, 0)

  // let topRightRect = this.add.rectangle(this.scale.width, 0, 50, 50, 0xff0000)
  // topRightRect.setOrigin(1, 0)

  // let bottomRightRect = this.add.rectangle(this.scale.width, this.scale.height, 50, 50, 0xff0000)
  // bottomRightRect.setOrigin(1, 1)
  
  // let bottomLeftRext = this.add.rectangle(0, this.scale.height, 50, 50, 0xff0000)
  // bottomLeftRext.setOrigin(0, 1)

  // let jar = this.add.image(this.scale.width / 2, this.scale.height / 2, "jar")
  // jar.setFlipY(true);
  // jar.setDisplaySize(this.scale.width, this.scale.height)
  // jar.setScale(2, 2)
  // jar.setTint(0xff0000);
  // jar.clearTint();

  registerAnims(this)

  this.box = this.add.rectangle(0, this.scale.height, 500, 150, 0x203738)
  this.physics.add.existing(this.box, true)

  this.shadow_dog = this.physics.add.sprite(this.scale.width / 2, this.scale.height / 2, "shadow_dog");
  this.shadow_dog.setDisplaySize(120, 120)
  this.shadow_dog.setOrigin(0.5, 1);
  this.shadow_dog.play('idle')
  this.shadow_dog.setCollideWorldBounds(true)
  this.shadow_dog.body.setSize(350, 470)

  this.keys = this.input.keyboard.addKeys("W,A,S,D,E,Q,SPACE");
  this.shoot = this.input.keyboard.addKey();

  /// PHYSICS

  // this.shadow_dog.setOffset(10, 0)

  this.jars = this.physics.add.group({
    key: 'jar',
    maxSize: 6,
    repeat: 5,
    setXY: { x: 100, y: 0, stepX: 200 },
    bounceY: 1,
    collideWorldBounds: true,
    setScale: { x: 0.2, y: 0.2 },
  })

  this.bullets = this.physics.add.group({
    defaultKey: 'jar',
    maxSize: 10,
  })

  this.physics.add.collider(this.box, this.shadow_dog);
  this.physics.add.collider(this.jars, this.jars);
  this.physics.add.collider(this.jars, this.box)

  this.score = 0;
  this.scoreText = this.add.text(16, 16, 'Score = 0', {
    fontSize: '24px',
    color: '#ffffff'
  })

  this.physics.add.overlap(this.shadow_dog, this.jars, (dog, jar) => {
    jar.disableBody(true, true);
    this.score += 1;
    this.scoreText.setText('Score: ' + this.score);

    let randomNum = Math.floor(Math.random() * this.scale.width);
    jar.enableBody(true, randomNum, 0, true, true);
  })

  this.physics.add.overlap(this.bullets, this.jars, (bullet, jar) => {
    bullet.disableBody(true, true);
    jar.disableBody(true, true);
  })

}



function update (time, delta) {
  // this.midRect.x += this.rectSpeed * (delta / 1000)

  const input = readInput(this);
  startAction(this, input);
  if (input.shoot) fireBullet(this);

  
  recycleBullets(this);
  const state = decideState(this, input);
  applyMovement(this, input, state)
  applyVisuals(this, state)

}

function readInput (scene) {
  return {
    left: scene.keys.A.isDown,
    right: scene.keys.D.isDown,
    crouch: scene.keys.S.isDown,
    jump: Phaser.Input.Keyboard.JustDown(scene.keys.W),
    rollLeft: Phaser.Input.Keyboard.JustDown(scene.keys.Q),
    rollRight: Phaser.Input.Keyboard.JustDown(scene.keys.E),
    shoot: Phaser.Input.Keyboard.JustDown(scene.keys.SPACE),
  }
}

function startAction (scene, input) {
  if (input.jump && scene.shadow_dog.body.blocked.down) {
    scene.shadow_dog.setVelocityY(-scene.shadowDogJump)
  }

  if (( input.rollLeft || input.rollRight) && !scene.isRolling) {
    scene.isRolling = true
    scene.facing = input.rollLeft ? -1 : 1

    scene.shadow_dog.once('animationcomplete-roll', () => {
      scene.isRolling = false;
    });
  }
}

function decideState (scene, input) {
  const body = scene.shadow_dog.body;
  const onGround = body.blocked.down;

  if (scene.isRolling) {
    return 'roll'
  }

  if (!onGround && body.velocity.y <0) {
    return 'jump'
  }

  if (!onGround) {
    return "fall"
  }

  if (input.crouch) {
    return 'crouch'
  }

  if (input.left || input.right) {
    return 'run'
  }

  return 'idle';
}

function applyMovement (scene, input, state) {
  if (state === 'roll') {
    scene.shadow_dog.setVelocityX(scene.rollSpeed * scene.facing);
    return;
  }

  if (state === 'crouch') {
    scene.shadow_dog.setVelocityX(0);
    return;
  }

  if (input.left) {
    scene.facing = -1;
    scene.shadow_dog.setVelocityX(-scene.shadowDogSpeed);
  } else if (input.right) {
    scene.facing = 1;
    scene.shadow_dog.setVelocityX(scene.shadowDogSpeed);
  } else {
    scene.shadow_dog.setVelocityX(0);
  }
}

function applyVisuals (scene, state) {
  scene.shadow_dog.play(state, true);
  scene.shadow_dog.setFlipX(scene.facing === -1);
}

function applyRecoil (scene, state) {

}

function fireBullet (scene) {
  if(!scene.canShoot) return

  const x = scene.shadow_dog.x + (scene.facing * 40);
  const y = scene.shadow_dog.y - 40;



  const bullet = scene.bullets.get(x, y);
  if(!bullet) return;

  scene.tweens.add ({
    targets: scene.shadow_dog,
    x: scene.shadow_dog.x - scene.facing * 20,
    yoyo: true,
    duration: 60
  })

  bullet.enableBody(true, x, y, true, true);
  bullet.setScale(0.05);
  bullet.body.setAllowGravity(false);
  bullet.setVelocityX(scene.bulletSpeed * scene.facing);
  scene.canShoot = false;
  scene.time.delayedCall(300, () => { scene.canShoot = true; });
}

function recycleBullets (scene) {
  scene.bullets.getChildren().forEach(b => {
    if (!b || !b.active) return;
    if (b.x < 0 || b.x > scene.scale.width) {
      b.disableBody(true, true);
    }
  });
}

let game = new Phaser.Game(gameConfig);