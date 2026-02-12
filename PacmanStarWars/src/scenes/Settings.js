import { Scene } from 'phaser';

export default class Settings extends Scene {
    constructor() {
        super('Settings');
    }

    create() {
        this.add.text(400, 100, 'SETTINGS', { fontSize: '40px', fill: '#fff' }).setOrigin(0.5);

        const backButton = this.add.text(400, 500, 'Back', { fontSize: '24px', fill: '#f00' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => this.scene.start('MainMenu'));

        // Toggle Fullscreen
        const fullscreenText = this.scale.isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen';
        const fullscreenBtn = this.add.text(400, 300, fullscreenText, { fontSize: '24px', fill: '#0ff' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => {
                if (this.scale.isFullscreen) {
                    this.scale.stopFullscreen();
                    fullscreenBtn.setText('Enter Fullscreen');
                } else {
                    this.scale.startFullscreen();
                    fullscreenBtn.setText('Exit Fullscreen');
                }
            });
    }
}
