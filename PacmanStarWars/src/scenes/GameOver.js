import { Scene } from 'phaser';

export default class GameOver extends Scene {
    constructor() {
        super('GameOver');
    }

    create(data) {
        this.add.text(400, 200, 'GAME OVER', { fontSize: '64px', fill: '#f00' }).setOrigin(0.5);
        this.add.text(400, 300, 'Score: ' + (data.score || 0), { fontSize: '32px', fill: '#fff' }).setOrigin(0.5);

        const restartButton = this.add.text(400, 400, 'Restart', { fontSize: '32px', fill: '#0f0' })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerdown', () => {
                this.scene.start('MainMenu');
            });
    }
}
