let config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 960,
  mode: Phaser.Scale.FIT,
  autoCenter: Phaser.Scale.CENTER_BOTH,
  scene: {
      preload: preload,
      create: create,
      update: update
  }
};

let game = new Phaser.Game(config);

function preload ()
{
}

function create ()
{
  this.add.text(0, 0, 'Hello World');
}

function update ()
{
}