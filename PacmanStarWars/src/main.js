import Phaser from 'phaser';

import Boot from './scenes/Boot';
import Preloader from './scenes/Preloader';
import MainMenu from './scenes/MainMenu';
import GameScene from './scenes/Game';
import GameOver from './scenes/GameOver';
import Settings from './scenes/Settings';

const config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.FIT,
        parent: 'game-container',
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 800, // flexible, or 448 (classic pacman * scale)
        height: 600
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        Boot,
        Preloader,
        MainMenu,
        Settings,
        GameScene,
        GameOver
    ]
};

const game = new Phaser.Game(config);

export default game;
