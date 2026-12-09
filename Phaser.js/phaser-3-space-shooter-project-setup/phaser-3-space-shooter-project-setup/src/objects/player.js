import { KeyboardInputComponent } from "../components/input/keyboard-input-component.js";

export class Player extends Phaser.GameObjects.Container{
  #keyboardInputComponent;
  #shipSprite;
  #shipEngineSprite;
  #shipEngineThrusterSpite;


  constructor(scene) {
    super(scene, scene.scale.width / 2, scene.scale.height - 32, []);

    this.scene.add.existing(this)

    this.#shipSprite = scene.add.sprite(0, 0, 'ship');
    this.#shipEngineSprite = scene.add.sprite(0, 5, 'ship_engine');
    this.#shipEngineThrusterSpite = scene.add.sprite(0, 7, 'ship_engine_thruster');
    this.#shipEngineThrusterSpite.play('ship_engine_thruster');
    this.add([this.#shipEngineThrusterSpite, this.#shipEngineSprite, this.#shipSprite])

    this.#keyboardInputComponent = new KeyboardInputComponent(this.scene);
    this.scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this);

    this.once(Phaser.GameObjects.Events.DESTROY, () => {
      this.scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this);
    }, this)
  }

  update (ts, dt ) {
    this.#keyboardInputComponent.update();
    console.log(this.#keyboardInputComponent.downIsDown)
  }
}