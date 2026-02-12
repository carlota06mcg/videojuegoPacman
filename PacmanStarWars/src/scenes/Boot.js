import { Scene } from 'phaser';

export default class Boot extends Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        // Load any initial assets here (e.g. loading bar)
    }

    create() {
        this.scene.start('Preloader');
    }
}
