import { Scene } from 'phaser';
import Player from '../objects/Player';
import Soldier from '../objects/Soldier';

export default class Game extends Scene {
    constructor() {
        super('Game');
    }

    create() {
        // Map Configuration 
        // 1: Wall, 0: Dot, 2: Power, 3: Empty, 4: Player Spawn, 5: Enemy Spawn
        this.levelData = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 2, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1],
            [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 5, 0, 0, 0, 1, 0, 0, 0, 5, 0, 1],
            [1, 1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
            [1, 0, 0, 1, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
            [1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1],
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
            [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ];

        this.tileSize = 32;
        this.mapOffset = { x: 80, y: 60 };

        this.walls = this.physics.add.staticGroup();
        this.dots = this.physics.add.staticGroup();
        this.powerPills = this.physics.add.staticGroup();

        let playerSpawn = { x: 100, y: 100 };
        this.enemies = this.physics.add.group();

        // Build Level
        for (let y = 0; y < this.levelData.length; y++) {
            for (let x = 0; x < this.levelData[y].length; x++) {
                const posX = x * this.tileSize + this.mapOffset.x + 16;
                const posY = y * this.tileSize + this.mapOffset.y + 16;
                const tile = this.levelData[y][x];

                if (tile === 1) {
                    this.walls.create(posX, posY, 'wall');
                } else if (tile === 0) {
                    this.dots.create(posX, posY, 'dot');
                } else if (tile === 2) {
                    this.powerPills.create(posX, posY, 'powerPill');
                } else if (tile === 4) {
                    playerSpawn = { x: posX, y: posY };
                } else if (tile === 5) {
                    const count = this.enemies.getLength();
                    let enemyType = (count === 0) ? 'stormtrooper' : 'darthmaul';

                    const enemy = new Soldier(this, posX, posY, enemyType);
                    this.enemies.add(enemy);
                    enemy.startPosition = { x: posX, y: posY };

                    if (enemyType === 'darthmaul') {
                        enemy.setScale(0.08);
                        enemy.baseSpeed = 130;
                        enemy.body.setOffset(296, 380);
                    } else { // stormtrooper
                        enemy.setScale(0.4);
                        enemy.baseSpeed = 100;
                        enemy.body.setOffset(22, 90);
                    }

                    enemy.body.setCollideWorldBounds(true);
                    enemy.body.setSize(24, 24);
                    enemy.setDepth(10);
                }
            }
        }

        this.respawnPoint = playerSpawn;

        // Character Selection
        const selectedChar = this.registry.get('character') || 'anakin';
        const charTexture = (selectedChar === 'ahsoka') ? 'ahsoka' : 'anakin_sprites';

        this.player = new Player(this, playerSpawn.x, playerSpawn.y, charTexture);

        if (selectedChar === 'ahsoka') {
            this.player.setScale(0.1);
            this.player.body.setSize(200, 320);
            this.player.body.setOffset(15, 11);
            this.player.setDepth(20);

            if (!this.anims.exists('ahsoka_walk')) {
                this.anims.create({
                    key: 'ahsoka_walk',
                    frames: this.anims.generateFrameNumbers('ahsoka', { start: 0, end: 1 }),
                    frameRate: 5, // Slower for 2 frames
                    repeat: -1
                });
            }
            this.player.play('ahsoka_walk');
        } else { // anakin
            this.player.setScale(0.08);
            this.player.body.setSize(250, 400);
            this.player.body.setOffset(65, 300);
            this.player.setDepth(20);

            if (!this.anims.exists('anakin_walk')) {
                this.anims.create({
                    key: 'anakin_walk',
                    frames: this.anims.generateFrameNumbers('anakin_sprites', { start: 0, end: 3 }),
                    frameRate: 10,
                    repeat: -1
                });
            }
            this.player.play('anakin_walk');
        }

        this.player.body.setCollideWorldBounds(true);
        this.player.setDepth(20); // Player on top

        // Set depths for groups
        this.walls.setDepth(5, true);
        this.dots.setDepth(1, true);
        this.powerPills.setDepth(1, true);
        this.enemies.setDepth(10, true); // Enemies above dots, below player

        // Remove physical colliders for walls (we use grid logic now)
        // this.physics.add.collider(this.player, this.walls);
        // this.physics.add.collider(this.enemies, this.walls);

        this.physics.add.overlap(this.player, this.dots, this.eatDot, null, this);
        this.physics.add.overlap(this.player, this.powerPills, this.eatPowerPill, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.hitEnemy, null, this);

        // Controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.virtualInput = { left: false, right: false, up: false, down: false };

        // UI
        this.score = 0;
        this.scoreText = this.add.text(20, 20, 'Score: 0', { fontSize: '24px', fill: '#fff' }).setDepth(100);
        this.credits = this.registry.get('credits') || 0;
        this.creditsText = this.add.text(20, 50, 'Credits: ' + this.credits, { fontSize: '24px', fill: '#ffd700' }).setDepth(100);
        this.lives = 3;
        this.livesText = this.add.text(20, 80, 'Lives: ' + this.lives, { fontSize: '24px', fill: '#f00' }).setDepth(100);

        // Shop Button (hidden by default)
        this.shopBtn = this.add.text(700, 50, 'Buy Life (3 Cr)', { fontSize: '16px', fill: '#0f0', backgroundColor: '#333' })
            .setOrigin(0.5)
            .setDepth(200)
            .setInteractive()
            .setVisible(false)
            .on('pointerdown', (pointer, x, y, event) => {
                event.stopPropagation();
                this.buyLife();
            });

        this.createMobileControls();
        this.gameOver = false;

        this.currentDirection = null;
        this.nextDirection = null;

        // Background Music
        this.music = this.sound.add('backgroundmusic', { loop: true, volume: 0.5 });
        this.music.play();
    }

    update() {
        if (this.gameOver || !this.player.active) return;

        const speed = 150;
        const body = this.player.body;

        const left = this.cursors.left.isDown || this.virtualInput.left;
        const right = this.cursors.right.isDown || this.virtualInput.right;
        const up = this.cursors.up.isDown || this.virtualInput.up;
        const down = this.cursors.down.isDown || this.virtualInput.down;

        // 1. Buffer next direction input
        if (left) this.nextDirection = 'left';
        else if (right) this.nextDirection = 'right';
        else if (up) this.nextDirection = 'up';
        else if (down) this.nextDirection = 'down';

        // 2. Handle Instant Reversal (Pac-Man feel)
        if (this.nextDirection && this.nextDirection === this.getOppositeDir(this.currentDirection)) {
            this.currentDirection = this.nextDirection;
            this.nextDirection = null;
            this.applyVelocity(body, this.currentDirection, speed);
        }

        // 3. Grid Navigation Logic (Turning at intersections)
        const gridX = Math.floor((this.player.x - this.mapOffset.x) / this.tileSize);
        const gridY = Math.floor((this.player.y - this.mapOffset.y) / this.tileSize);
        const centerX = gridX * this.tileSize + this.mapOffset.x + 16;
        const centerY = gridY * this.tileSize + this.mapOffset.y + 16;
        const threshold = 6; // Slightly larger for better detection

        const distToCenter = Phaser.Math.Distance.Between(this.player.x, this.player.y, centerX, centerY);

        if (distToCenter < threshold) {
            // A. If we are stopped and a valid direction is pressed, start moving immediately
            if (!this.currentDirection || (body.velocity.x === 0 && body.velocity.y === 0)) {
                if (this.nextDirection && this.canMoveInDir(gridX, gridY, this.nextDirection)) {
                    this.player.setPosition(centerX, centerY);
                    this.currentDirection = this.nextDirection;
                    this.nextDirection = null;
                    this.applyVelocity(body, this.currentDirection, speed);
                }
            }
            // B. At center: Check if we should turn to buffered nextDirection
            else if (this.nextDirection && this.nextDirection !== this.currentDirection) {
                if (this.canMoveInDir(gridX, gridY, this.nextDirection)) {
                    this.player.setPosition(centerX, centerY);
                    this.currentDirection = this.nextDirection;
                    this.nextDirection = null;
                    this.applyVelocity(body, this.currentDirection, speed);
                }
            }

            // C. Stop if hitting a wall in front
            if (this.currentDirection && !this.canMoveInDir(gridX, gridY, this.currentDirection)) {
                this.player.setPosition(centerX, centerY);
                body.setVelocity(0);
                this.currentDirection = null;
            }
        }

        // D. Re-apply velocity every frame to ensure persistence against overlaps
        if (this.currentDirection && (body.velocity.x === 0 && body.velocity.y === 0)) {
            this.applyVelocity(body, this.currentDirection, speed);
        }

        // Flip logic
        if (this.currentDirection === 'left') this.player.setFlipX(true);
        else if (this.currentDirection === 'right') this.player.setFlipX(false);
        this.player.angle = 0;

        // Enemy Logic
        this.enemies.getChildren().forEach(enemy => {
            if (enemy.active) {
                this.moveEnemy(enemy);
            }
        });
    }

    moveEnemy(enemy) {
        if (this.gameOver) return;

        const speed = enemy.isFrightened ? (enemy.baseSpeed || 100) * 0.6 : (enemy.baseSpeed || 100);
        const body = enemy.body;

        // 1. Convert world position to grid position
        const gridX = Math.floor((enemy.x - this.mapOffset.x) / this.tileSize);
        const gridY = Math.floor((enemy.y - this.mapOffset.y) / this.tileSize);

        // 2. Identify the center of the current tile
        const centerX = gridX * this.tileSize + this.mapOffset.x + 16;
        const centerY = gridY * this.tileSize + this.mapOffset.y + 16;

        // 3. Make a decision ONLY when reaching a new tile center
        const threshold = 6;
        const distToCenter = Phaser.Math.Distance.Between(enemy.x, enemy.y, centerX, centerY);

        if (distToCenter < threshold) {
            // Only make a new decision if this is a different tile than the last decision
            if (!enemy.lastDecisionTile || enemy.lastDecisionTile.x !== gridX || enemy.lastDecisionTile.y !== gridY) {

                // Snap to center for perfect alignment
                enemy.setPosition(centerX, centerY);
                enemy.lastDecisionTile = { x: gridX, y: gridY };

                const validDirs = this.getValidDirections(gridX, gridY);

                // Pac-Man AI: Don't reverse direction unless it's the only option
                const currentDir = this.getDirFromVelocity(body.velocity);
                const filteredDirs = validDirs.filter(d => d !== this.getOppositeDir(currentDir));
                const choices = filteredDirs.length > 0 ? filteredDirs : validDirs;

                // Targeting logic
                let targetX = this.player.x;
                let targetY = this.player.y;

                if (enemy.isFrightened) {
                    targetX = (gridX < 10) ? 800 : 0;
                    targetY = (gridY < 8) ? 600 : 0;
                }

                let bestDir = choices[0];
                let minDist = Infinity;

                choices.forEach(dir => {
                    const nextGrid = this.getNextGridPos(gridX, gridY, dir);
                    const nextWorldX = nextGrid.x * this.tileSize + this.mapOffset.x + 16;
                    const nextWorldY = nextGrid.y * this.tileSize + this.mapOffset.y + 16;

                    const dist = Phaser.Math.Distance.Between(nextWorldX, nextWorldY, targetX, targetY);
                    if (dist < minDist) {
                        minDist = dist;
                        bestDir = dir;
                    }
                });

                if (bestDir) {
                    this.applyVelocity(body, bestDir, speed);
                }
            }
        }

        // Emergency kickstart if stopped
        if (body.velocity.x === 0 && body.velocity.y === 0) {
            const validDirs = this.getValidDirections(gridX, gridY);
            if (validDirs.length > 0) {
                this.applyVelocity(body, validDirs[0], speed);
            }
        }
    }

    getValidDirections(x, y) {
        const dirs = ['left', 'right', 'up', 'down'];
        return dirs.filter(dir => {
            const next = this.getNextGridPos(x, y, dir);
            // Check boundaries
            if (next.y < 0 || next.y >= this.levelData.length || next.x < 0 || next.x >= this.levelData[0].length) return false;
            // Check wall (1 is wall)
            return this.levelData[next.y][next.x] !== 1;
        });
    }

    getNextGridPos(x, y, dir) {
        if (dir === 'left') return { x: x - 1, y: y };
        if (dir === 'right') return { x: x + 1, y: y };
        if (dir === 'up') return { x: x, y: y - 1 };
        if (dir === 'down') return { x: x, y: y + 1 };
        return { x, y };
    }

    getDirFromVelocity(vel) {
        if (vel.x < 0) return 'left';
        if (vel.x > 0) return 'right';
        if (vel.y < 0) return 'up';
        if (vel.y > 0) return 'down';
        return null;
    }

    getOppositeDir(dir) {
        const opposites = { left: 'right', right: 'left', up: 'down', down: 'up' };
        return opposites[dir] || null;
    }

    applyVelocity(body, dir, speed) {
        body.setVelocity(0);
        if (dir === 'left') body.setVelocityX(-speed);
        else if (dir === 'right') body.setVelocityX(speed);
        else if (dir === 'up') body.setVelocityY(-speed);
        else if (dir === 'down') body.setVelocityY(speed);
    }

    canMoveInDir(x, y, dir) {
        const next = this.getNextGridPos(x, y, dir);
        if (next.y < 0 || next.y >= this.levelData.length || next.x < 0 || next.x >= this.levelData[0].length) return false;
        return this.levelData[next.y][next.x] !== 1;
    }
    eatDot(player, dot) {
        dot.disableBody(true, true);
        this.score += 10;
        this.scoreText.setText('Score: ' + this.score);

        this.checkWinCondition();
    }

    checkWinCondition() {
        const remaining = this.dots.countActive(true) + this.powerPills.countActive(true);
        if (remaining === 0) {
            this.handleWin();
        }
    }

    handleWin() {
        if (this.gameOver) return;
        this.gameOver = true;
        this.physics.pause();
        this.player.setTint(0x00ff00);

        // Award Credit
        this.credits += 1;
        this.registry.set('credits', this.credits);
        this.creditsText.setText('Credits: ' + this.credits);

        const winText = this.add.text(400, 300, 'MAY THE FORCE BE WITH YOU!\n+1 Credit Earned', {
            fontSize: '32px',
            fill: '#0f0',
            align: 'center',
            backgroundColor: '#000',
            padding: { x: 20, y: 20 }
        }).setOrigin(0.5).setDepth(1000);

        const continueText = this.add.text(400, 400, 'Click anywhere else to Continue', { fontSize: '24px', fill: '#fff' })
            .setOrigin(0.5)
            .setDepth(1000);

        this.updateShopVisibility();

        this.input.once('pointerdown', (pointer) => {
            // Only restart if we didn't click the shop button
            // shopBtn bounds check is a bit manual here, but since it's a small UI we can rely on stopPropagation above
            this.scene.restart();
        });
    }

    updateShopVisibility() {
        if (this.shopBtn) {
            // Wait, I should probably just show it when game is over and won.
            // Let's stick to the logic: only on victory screen.
            this.shopBtn.setVisible(this.gameOver && this.credits >= 3 && this.physics.world.isPaused);
        }
    }

    eatPowerPill(player, pill) {
        pill.disableBody(true, true);
        this.score += 50;
        this.scoreText.setText('Score: ' + this.score);

        // Play Red Orb Sound
        this.sound.play('redorb');

        this.enemies.getChildren().forEach(enemy => {
            enemy.isFrightened = true;
            enemy.setTint(0x0000ff);
        });

        this.time.delayedCall(5000, () => {
            this.enemies.getChildren().forEach(enemy => {
                enemy.isFrightened = false;
                enemy.clearTint();
            });
        });

        this.checkWinCondition();
    }

    hitEnemy(player, enemy) {
        if (this.gameOver || this.player.isInvincible) return;

        // If enemy is frightened, the player simply passes through (no interaction)
        if (enemy.isFrightened) {
            return;
        }

        // Pause purely for visual effect
        this.physics.pause();
        this.player.setTint(0xff0000);

        this.time.delayedCall(1000, () => {
            this.physics.resume();
            this.player.clearTint();

            this.lives--;
            this.livesText.setText('Lives: ' + this.lives);

            if (this.lives <= 0) {
                this.physics.pause();
                this.player.setTint(0xff0000);
                this.gameOver = true;
                this.registry.set('credits', 0);

                // Stop Music and Play Game Over sound
                this.sound.stopAll();
                this.sound.play('losinggame');

                this.time.delayedCall(1000, () => {
                    this.scene.start('GameOver', { score: this.score });
                });
            } else {
                // Play Dying sound
                this.sound.play('dyingsoundeffect');
                this.respawnPlayer();
            }
        });
    }

    respawnPlayer() {
        this.player.isInvincible = true;
        this.player.alpha = 0.5;

        if (this.respawnPoint) {
            this.player.setPosition(this.respawnPoint.x, this.respawnPoint.y);
        } else {
            this.player.setPosition(100, 100);
        }
        this.player.body.setVelocity(0);
        this.currentDirection = null;
        this.nextDirection = null;

        this.enemies.getChildren().forEach(enemy => {
            if (enemy.startPosition) {
                enemy.setPosition(enemy.startPosition.x, enemy.startPosition.y);
                enemy.body.setVelocity(0);
            }
        });

        this.time.delayedCall(2000, () => {
            this.player.isInvincible = false;
            this.player.alpha = 1;
        });
    }

    buyLife() {
        if (this.credits >= 3) {
            this.credits -= 3;
            this.lives++;
            this.registry.set('credits', this.credits);
            this.creditsText.setText('Credits: ' + this.credits);
            this.livesText.setText('Lives: ' + this.lives);
            this.updateShopVisibility();
        }
    }

    createMobileControls() {
        this.add.rectangle(50, 500, 60, 60, 0x666666, 0.5)
            .setInteractive()
            .on('pointerdown', () => { this.virtualInput.left = true; })
            .on('pointerup', () => { this.virtualInput.left = false; });

        this.add.rectangle(150, 500, 60, 60, 0x666666, 0.5)
            .setInteractive()
            .on('pointerdown', () => { this.virtualInput.right = true; })
            .on('pointerup', () => { this.virtualInput.right = false; });

        this.add.rectangle(100, 440, 60, 60, 0x666666, 0.5)
            .setInteractive()
            .on('pointerdown', () => { this.virtualInput.up = true; })
            .on('pointerup', () => { this.virtualInput.up = false; });

        this.add.rectangle(100, 560, 60, 60, 0x666666, 0.5)
            .setInteractive()
            .on('pointerdown', () => { this.virtualInput.down = true; })
            .on('pointerup', () => { this.virtualInput.down = false; });
    }
}
