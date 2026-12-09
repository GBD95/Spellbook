import { Player } from "./objects/player.js";
import { EnemySmall } from "./objects/enemy_small.js";

class GameScene extends Phaser.Scene {
  constructor () {
    super( {key: "GameScene"})
  }

  preload (){
    this.load.pack('assets', 'assets/data/assets.json');
    
  }

  create (){
    this.cursorKeys = this.input.keyboard.createCursorKeys();
    this.anims.create({
      key: 'idle',
      frames: this.anims.generateFrameNumbers('ship_engine_thruster', {start: 0, end: 2}),
      frameRate: 5,
      repeat: -1
    })
    this.anims.create({
      key: 'idle_bullet',
      frames: this.anims.generateFrameNumbers('bullet', {start: 0, end: 3}),
      frameRate: 5,
      repeat: -1
    })
    this.player = new Player(this, this.scale.width / 2, this.scale.height - 50)
    this.enemy_small = new EnemySmall(this, this.scale.width / 2, 100) 
  }

  update (time){
    this.player.update(time, this.cursorKeys)
    this.enemy_small.update(time)
  }
  
}


/** @type {Phaser.Types.Core.GameConfig} */
let config = {
  type: Phaser.AUTO,
  pixelArt: true,
  scale: {
    parent: "game-container",
    width: 450,
    height: 640,
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { 
        y: 0, 
        x: 0 },
      debug: false,
    },
  },
  scene: [GameScene]
};

let game = new Phaser.Game(config);