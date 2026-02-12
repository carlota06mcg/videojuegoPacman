import { Scene } from 'phaser';

export default class MainMenu extends Scene {
    constructor() {
        super('MainMenu');
    }

    create() {
        this.add.text(400, 100, 'Star Wars: Jedi Run', { fontSize: '40px', fill: '#fff' }).setOrigin(0.5);

        // Play start sound
        this.sound.play('start', { volume: 0.5 });

        // Character Selection
        this.add.text(400, 200, 'Select Character:', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);

        const anakinBtn = this.add.text(300, 250, 'Anakin', { fontSize: '24px', fill: '#0ff' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => {
                this.selectCharacter('anakin', anakinBtn, ahsokaBtn);
                this.sound.play('anakin_select');
            });

        const ahsokaBtn = this.add.text(500, 250, 'Ahsoka', { fontSize: '24px', fill: '#aaa' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => {
                this.selectCharacter('ahsoka', ahsokaBtn, anakinBtn);
                this.sound.play('ahsoka_select');
            });

        // Default selection
        this.selectedChar = 'anakin';
        this.registry.set('character', 'anakin');
        anakinBtn.setStyle({ fill: '#0ff' });

        const startButton = this.add.text(400, 400, 'START GAME', { fontSize: '32px', fill: '#0f0' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => {
                this.sound.stopAll();
                this.scene.start('Game');
            });

        const settingsButton = this.add.text(400, 500, 'Settings', { fontSize: '24px', fill: '#ff0' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => this.scene.start('Settings'));
    }

    selectCharacter(char, selectedBtn, otherBtn) {
        this.selectedChar = char;
        this.registry.set('character', char);
        selectedBtn.setStyle({ fill: '#0ff' });
        otherBtn.setStyle({ fill: '#aaa' });
    }
}
