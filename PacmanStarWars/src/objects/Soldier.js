import { GameObjects, Math as PhaserMath } from 'phaser';

export default class Soldier extends GameObjects.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.startPosition = { x, y };
        this.baseSpeed = 100;
        this.isFrightened = false;
        this.lastDecisionTile = null;
    }

    update(time, delta) {
        // Simple random movement or chase logic
        // For now, let's just move in minimal directions.
        // This will be driven by the Game scene update loop or internal timer.
    }
}
