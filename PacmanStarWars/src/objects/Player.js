import { GameObjects } from 'phaser';

export default class Player extends GameObjects.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.lives = 3;
        this.speed = 150;
        this.nextDirection = null;
        this.currentDirection = null;
    }

    move(direction) {
        this.nextDirection = direction;
    }

    update() {
        // Movement logic will be handled in GameScene to ensure grid alignment
        // but we can store state here.
    }
}
