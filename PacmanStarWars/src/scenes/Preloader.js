import { Scene } from 'phaser';

export default class Preloader extends Scene {
    constructor() {
        super('Preloader');
    }

    preload() {
        // Load all game assets here
        this.load.setPath('assets');

        // Anakin (spritesheet)
        // Anakin (spritesheet - width 1536/4 = 384, height 1024)
        this.load.spritesheet('anakin_sprites', 'images/anakin_spritesheet.png', { frameWidth: 384, frameHeight: 1024 });

        // Stormtrooper (Static Image)
        this.load.image('stormtrooper', 'images/stormtrooper.png');

        // Darth Maul (Static Image)
        this.load.image('darthmaul', 'images/darthmaul.png');

        // Ahsoka (Spritesheet - 922x331, 2 frames)
        this.load.spritesheet('ahsoka', 'images/ahsokaspritesheet.png', { frameWidth: 461, frameHeight: 331 });

        // Sounds
        this.load.audio('ahsoka_select', 'sounds/ahsoka_select.mp3');
        this.load.audio('anakin_select', 'sounds/anakin_select.mp3');
        this.load.audio('backgroundmusic', 'sounds/backgroundmusic.mp3');
        this.load.audio('dyingsoundeffect', 'sounds/dyingsoundeffect.mp3');
        this.load.audio('losinggame', 'sounds/losinggame.mp3');
        this.load.audio('redorb', 'sounds/redorb.mp3');
        this.load.audio('start', 'sounds/start.mp3');
    }

    create() {
        // Generate Textures programmatically
        this.generateTextures();
        this.scene.start('MainMenu');
    }

    generateTextures() {
        // Wall Tile
        const graphics = this.make.graphics();
        graphics.fillStyle(0x0000ff, 1); // Blue walls
        graphics.fillRect(0, 0, 32, 32);
        graphics.lineStyle(2, 0x00ffff, 1); // Neon outline
        graphics.strokeRect(0, 0, 32, 32);
        graphics.generateTexture('wall', 32, 32);
        graphics.clear();

        // Floor/Dot Tile (transparent with small dot)
        graphics.fillStyle(0xffffff, 1); // White dot
        graphics.fillCircle(16, 16, 4);
        graphics.generateTexture('dot', 32, 32);
        graphics.clear();

        // Power Pellet
        graphics.fillStyle(0xff0000, 1); // Red force power
        graphics.fillCircle(16, 16, 8);
        graphics.generateTexture('powerPill', 32, 32);
        graphics.clear();

    }
}
