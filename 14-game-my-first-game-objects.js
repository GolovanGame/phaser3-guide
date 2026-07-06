// ========== [games > my first game > gameObjects] Bomb ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Bomb extends Phaser.Physics.Arcade.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 62);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setSize(18, 18);
        this.setBounce(1);
        this.setCollideWorldBounds(true);
        this.setVelocity(Phaser.Math.Between(-200, 200), 20);
        this.setAngularVelocity(Phaser.Math.Between(-10, 10) * 10)
    }
}

// ========== [games > my first game > gameObjects] Cake ==========
import ANIMATION_KEYS from "../animationKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Cake extends Phaser.Physics.Arcade.Sprite
{
    moveVelocity = 50;
    direction = -1;
    sensorSize = 10;
    groundSensor;
    groundOffset;

    constructor(scene, x, y, direction = -1)
    {
        super(scene, x, y, SPRITE_KEYS.CAKE);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setDepth(100);

        this.anims.play(ANIMATION_KEYS.CAKE_WALK, true);
        this.groundOffset = { x: this.body.halfWidth + (this.sensorSize * 0.5), y: this.body.halfHeight + (this.sensorSize * 0.5) };
        this.groundSensor = scene.addSensor(x - this.groundOffset.x, y + this.groundOffset.y, this.sensorSize, this.sensorSize);
        this.setDirection(direction);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        if (this.direction === -1)
        {
            this.moveLeft();
        }
        else
        {
            this.moveRight();
        }
    }

    setDirection (direction)
    {
        this.direction = direction || this.direction * -1;

        const sensorPosition = { x: this.x + (this.direction * this.groundOffset.x), y: this.y + this.groundOffset.y };
        this.groundSensor.body.reset(sensorPosition.x, sensorPosition.y);
    }

    moveLeft ()
    {
        const sensorPosition = { x: this.x - this.groundOffset.x, y: this.y + this.groundOffset.y };

        this.setVelocityX(-this.moveVelocity);
        this.groundSensor.setVelocityX(-this.moveVelocity);
        this.flipX = true;

        if (this.groundSensor.body.touching.none && !this.groundSensor.body.wasTouching.none)
        {
            this.setDirection();
        }
    }

    moveRight ()
    {
        const sensorPosition = { x: this.x + this.groundOffset.x, y: this.y + this.groundOffset.y };

        this.setVelocityX(this.moveVelocity);
        this.groundSensor.setVelocityX(this.moveVelocity);

        this.flipX = false;

        if (this.groundSensor.body.touching.none && !this.groundSensor.body.wasTouching.none)
        {
            this.setDirection();
        }
    }
}

// ========== [games > my first game > gameObjects] Chick ==========
import ANIMATION_KEYS from "../animationKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Chick extends Phaser.Physics.Arcade.Sprite
{
    jumpVelocity = -520;
    jumpTimer = 2000;
    moveVelocity = 220;
    timer = 0;
    direction = -1;

    constructor(scene, x, y, direction = -1)
    {
        super(scene, x, y, SPRITE_KEYS.CHICK);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true, 0, 0, true);
        this.setDepth(100);
        this.setDirection(direction);
        this.anims.play(ANIMATION_KEYS.CHICK_WALK, true);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        this.timer += delta;

        if (this.timer > this.jumpTimer)
        {
            this.jump();
            this.timer -= this.jumpTimer;
        }

        if (this.direction === -1)
        {
            this.moveLeft();
        }
        else
        {
            this.moveRight();
        }
    }

    setDirection (direction)
    {
        this.direction = direction || this.direction * -1;
    }

    moveLeft ()
    {
        this.setVelocityX(-this.moveVelocity);

        this.flipX = true;

        if (this.body.touching.left || this.body.blocked.left)
        {
            this.setDirection();
        }
    }

    moveRight ()
    {
        this.setVelocityX(this.moveVelocity);

        this.flipX = false;

        if (this.body.touching.right || this.body.blocked.right)
        {
            this.setDirection();
        }
    }

    jump ()
    {
        if (this.body.touching.down) this.setVelocityY(this.jumpVelocity);
    }
}

// ========== [games > my first game > gameObjects] Coin ==========
import ANIMATION_KEYS from "../animationKeys.js";
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Coin extends Phaser.GameObjects.Sprite
{
    moveY = 96;
    gameUiScene;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 52);

        scene.add.existing(this);
        
        scene.tweens.add({
            targets: this,
            y: y - this.moveY,
            duration: 300,
            ease: 'Quad.easeOut',
            yoyo: true,
            onComplete: () => {
                this.destroy();
                scene.addScore(this.x, this.y, 100);
            }
        });

        this.play(ANIMATION_KEYS.COIN_SPIN);
        this.gameUiScene = scene.scene.get('GameUi');
        this.gameUiScene.playAudio(AUDIO_KEYS.COIN);
    }
}

// ========== [games > my first game > gameObjects] Exit ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Exit extends Phaser.Physics.Arcade.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 31);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true);
    }
}

// ========== [games > my first game > gameObjects] Hamster ==========
import ANIMATION_KEYS from "../animationKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Hamster extends Phaser.Physics.Arcade.Sprite
{
    jumpVelocity = -520;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.HAMSTER);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setDepth(100);
    }

    moveLeft()
    {
        this.setVelocityX(-160);

        this.anims.play(ANIMATION_KEYS.PLAYER_LEFT, true);
    }

    moveRight()
    {
        this.setVelocityX(160);

        this.anims.play(ANIMATION_KEYS.PLAYER_RIGHT, true);
    }

    idle()
    {
        this.setVelocityX(0);

        this.anims.play(ANIMATION_KEYS.PLAYER_IDLE);
    }

    jump()
    {
        if (this.body.touching.down) this.setVelocityY(this.jumpVelocity);
    }
}

// ========== [games > my first game > gameObjects] Key ==========
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Key extends Phaser.GameObjects.Sprite
{
    moveY = 32;
    gameUiScene;

    constructor(scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 51);

        scene.add.existing(this);

        scene.tweens.add({
            targets: this,
            y: y - this.moveY,
            duration: 500,
            ease: 'Quad.easeOut',
            hold: 500,
            onComplete: () =>
            {
                this.destroy();
            }
        });

        this.gameUiScene = scene.scene.get('GameUi');
        this.gameUiScene.playAudio(AUDIO_KEYS.KEY);
    }
}

// ========== [games > my first game > gameObjects] MysteryBox ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class MysteryBox extends Phaser.Physics.Arcade.Sprite
{
    isActivated = false;
    moveY = 16;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 52);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true);
    }

    activate(gameObject)
    {
        if (this.isActivated || !this.body.touching.down || !gameObject.isPlayer || gameObject.y < this.y) return;

        this.isActivated = true;
        this.setTint(0x666666);
        this.scene.addCoin(this.x + (this.width*0.5), this.y - this.height + (this.height*0.5));

        this.scene.tweens.add({
            targets: this,
            y: this.y - this.moveY,
            duration: 100,
            ease: 'Quad.easeOut',
            yoyo: true,
        });
    }
}

// ========== [games > my first game > gameObjects] Platform ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Platform extends Phaser.Physics.Arcade.Sprite
{
    constructor(scene, x, y, width = 1, height = 1, outer = true)
    {
        const tileWidth = 32;
        const tileHeight = 32;
        const tileHalfWidth = tileWidth * 0.5;
        const tileHalfHeight = tileHeight * 0.5;

        const spriteWidth = width * tileWidth;
        const spriteHeight = height * tileHeight;
        const name = `platform${width}x${height}`;
        let texture;

        if (!scene.textures.exists(name))
        {
            texture = scene.textures.addDynamicTexture(name, spriteWidth, spriteHeight);

            if (width === 1 && height === 1)
            {
                texture.stamp(SPRITE_KEYS.FANTASY_TILES, 6, tileHalfWidth, tileHalfHeight);
            }
            else if (width === 1)
            {
                const topId = 3;
                const midId = 11;
                const bottomId = 19;

                for (let y = 0; y < height; y++)
                {
                    const id = y === 0 ? topId : y === height - 1 ? bottomId : midId;
                    texture.stamp(SPRITE_KEYS.FANTASY_TILES, id, tileHalfWidth, (y * tileHeight) + tileHalfHeight);
                }
            }
            else if (height === 1)
            {
                const leftId = 20;
                const midId = 21;
                const rightId = 22;

                for (let x = 0; x < width; x++)
                {
                    const id = x === 0 ? leftId : x === width - 1 ? rightId : midId;
                    texture.stamp(SPRITE_KEYS.FANTASY_TILES, id, (x * tileWidth) + tileHalfWidth, tileHalfHeight);
                }
            }
            else
            {
                const topId = [0, 1, 2];
                const midId = [8, 9, 10];
                const bottomId = [16, 17, 18];

                for (let y = 0; y < height; y++)
                {
                    for (let x = 0; x < width; x++)
                    {
                        const xId = x === 0 ? 0 : x === width - 1 ? 2 : 1;
                        const id = y === 0 ? topId[xId] : y === height - 1 ? bottomId[xId] : midId[xId];
                        texture.stamp(SPRITE_KEYS.FANTASY_TILES, id, (x * tileWidth) + tileHalfWidth, (y * tileHeight) + tileHalfHeight);
                    }
                }
            }
        }

        super(scene, x, y, name);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true); // setting to true makes it static
    }
}

// ========== [games > my first game > gameObjects] Player ==========
import ANIMATION_KEYS from "../animationKeys.js";
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Player extends Phaser.Physics.Arcade.Sprite
{
    jumpVelocity = -520;
    moveVelocity = 200;
    gameUiScene;
    isPlayer = true;

    constructor(scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.DUDE);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.gameUiScene = scene.scene.get('GameUi');
        this.setCollideWorldBounds(true);
        this.setDepth(100);
    }

    moveLeft ()
    {
        this.setVelocityX(-this.moveVelocity);

        this.anims.play(ANIMATION_KEYS.PLAYER_LEFT, true);
        if (this.body.touching.down) this.gameUiScene.playAudio(AUDIO_KEYS.PLAYER_STEP, false);
    }

    moveRight ()
    {
        this.setVelocityX(this.moveVelocity);

        this.anims.play(ANIMATION_KEYS.PLAYER_RIGHT, true);
        if (this.body.touching.down) this.gameUiScene.playAudio(AUDIO_KEYS.PLAYER_STEP, false);
    }

    idle ()
    {
        this.setVelocityX(0);

        this.anims.play(ANIMATION_KEYS.PLAYER_IDLE);
    }

    jump ()
    {
        if (this.body.touching.down) 
        {
            this.setVelocityY(this.jumpVelocity);
            this.gameUiScene.playAudio(AUDIO_KEYS.PLAYER_JUMP);
        }
    }
}

// ========== [games > my first game > gameObjects] Score ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Score extends Phaser.GameObjects.BitmapText
{
    moveY = 96;

    constructor (scene, x, y, points)
    {
        super(scene, x, y, SPRITE_KEYS.FONT_NOKIA16, points);

        this.setOrigin(0.5);
        scene.add.existing(this);
        
        scene.tweens.add({
            targets: this,
            y: y - this.moveY,
            duration: 1000,
            ease: 'Quad.easeOut',
            onComplete: () => {
                this.destroy();
            }
        });
    }
}

// ========== [games > my first game > gameObjects] Star ==========
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Star extends Phaser.Physics.Arcade.Sprite
{
    gameUiScene;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 54);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setSize(24, 20);
        this.setCollideWorldBounds(true);
        this.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
        this.gameUiScene = scene.scene.get('GameUi');
    }

    collect()
    {
        this.disableBody(true, true);
        this.gameUiScene.playAudio(AUDIO_KEYS.STAR);
    }

    reset()
    {
        this.enableBody(true, this.x, 0, true, true);
    }
}

// ========== [games > my first game > gameObjects] TreasureBox ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class TreasureBox extends Phaser.Physics.Arcade.Sprite
{
    isActivated = false;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 49);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true);
    }

    activate()
    {
        if (this.isActivated) return;

        this.isActivated = true;
        this.setFrame(50);
        this.scene.addKey(this.x + (this.width*0.5), this.y + (this.height*0.5));
    }
}

// ========== [games > my first game > gameObjects] Bomb ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Bomb extends Phaser.Physics.Arcade.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 62);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setSize(18, 18);
        this.setBounce(1);
        this.setCollideWorldBounds(true);
        this.setVelocity(Phaser.Math.Between(-200, 200), 20);
        this.setAngularVelocity(Phaser.Math.Between(-10, 10) * 10)
    }
}

// ========== [games > my first game > gameObjects] Cake ==========
import ANIMATION_KEYS from "../animationKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Cake extends Phaser.Physics.Arcade.Sprite
{
    moveVelocity = 50;
    direction = -1;
    sensorSize = 10;
    groundSensor;
    groundOffset;

    constructor(scene, x, y, direction = -1)
    {
        super(scene, x, y, SPRITE_KEYS.CAKE);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setDepth(100);

        this.anims.play(ANIMATION_KEYS.CAKE_WALK, true);
        this.groundOffset = { x: this.body.halfWidth + (this.sensorSize * 0.5), y: this.body.halfHeight + (this.sensorSize * 0.5) };
        this.groundSensor = scene.addSensor(x - this.groundOffset.x, y + this.groundOffset.y, this.sensorSize, this.sensorSize);
        this.setDirection(direction);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        if (this.direction === -1)
        {
            this.moveLeft();
        }
        else
        {
            this.moveRight();
        }
    }

    setDirection (direction)
    {
        this.direction = direction || this.direction * -1;

        const sensorPosition = { x: this.x + (this.direction * this.groundOffset.x), y: this.y + this.groundOffset.y };
        this.groundSensor.body.reset(sensorPosition.x, sensorPosition.y);
    }

    moveLeft ()
    {
        const sensorPosition = { x: this.x - this.groundOffset.x, y: this.y + this.groundOffset.y };

        this.setVelocityX(-this.moveVelocity);
        this.groundSensor.setVelocityX(-this.moveVelocity);
        this.flipX = true;

        if (this.groundSensor.body.touching.none && !this.groundSensor.body.wasTouching.none)
        {
            this.setDirection();
        }
    }

    moveRight ()
    {
        const sensorPosition = { x: this.x + this.groundOffset.x, y: this.y + this.groundOffset.y };

        this.setVelocityX(this.moveVelocity);
        this.groundSensor.setVelocityX(this.moveVelocity);

        this.flipX = false;

        if (this.groundSensor.body.touching.none && !this.groundSensor.body.wasTouching.none)
        {
            this.setDirection();
        }
    }
}

// ========== [games > my first game > gameObjects] Chick ==========
import ANIMATION_KEYS from "../animationKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Chick extends Phaser.Physics.Arcade.Sprite
{
    jumpVelocity = -520;
    jumpTimer = 2000;
    moveVelocity = 220;
    timer = 0;
    direction = -1;

    constructor(scene, x, y, direction = -1)
    {
        super(scene, x, y, SPRITE_KEYS.CHICK);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true, 0, 0, true);
        this.setDepth(100);
        this.setDirection(direction);
        this.anims.play(ANIMATION_KEYS.CHICK_WALK, true);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        this.timer += delta;

        if (this.timer > this.jumpTimer)
        {
            this.jump();
            this.timer -= this.jumpTimer;
        }

        if (this.direction === -1)
        {
            this.moveLeft();
        }
        else
        {
            this.moveRight();
        }
    }

    setDirection (direction)
    {
        this.direction = direction || this.direction * -1;
    }

    moveLeft ()
    {
        this.setVelocityX(-this.moveVelocity);

        this.flipX = true;

        if (this.body.touching.left || this.body.blocked.left)
        {
            this.setDirection();
        }
    }

    moveRight ()
    {
        this.setVelocityX(this.moveVelocity);

        this.flipX = false;

        if (this.body.touching.right || this.body.blocked.right)
        {
            this.setDirection();
        }
    }

    jump ()
    {
        if (this.body.touching.down) this.setVelocityY(this.jumpVelocity);
    }
}

// ========== [games > my first game > gameObjects] Coin ==========
import ANIMATION_KEYS from "../animationKeys.js";
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Coin extends Phaser.GameObjects.Sprite
{
    moveY = 96;
    gameUiScene;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 52);

        scene.add.existing(this);
        
        scene.tweens.add({
            targets: this,
            y: y - this.moveY,
            duration: 300,
            ease: 'Quad.easeOut',
            yoyo: true,
            onComplete: () => {
                this.destroy();
                scene.addScore(this.x, this.y, 100);
            }
        });

        this.play(ANIMATION_KEYS.COIN_SPIN);
        this.gameUiScene = scene.scene.get('GameUi');
        this.gameUiScene.playAudio(AUDIO_KEYS.COIN);
    }
}

// ========== [games > my first game > gameObjects] Exit ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Exit extends Phaser.Physics.Arcade.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 31);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true);
    }
}

// ========== [games > my first game > gameObjects] Hamster ==========
import ANIMATION_KEYS from "../animationKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Hamster extends Phaser.Physics.Arcade.Sprite
{
    jumpVelocity = -520;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.HAMSTER);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setDepth(100);
    }

    moveLeft()
    {
        this.setVelocityX(-160);

        this.anims.play(ANIMATION_KEYS.PLAYER_LEFT, true);
    }

    moveRight()
    {
        this.setVelocityX(160);

        this.anims.play(ANIMATION_KEYS.PLAYER_RIGHT, true);
    }

    idle()
    {
        this.setVelocityX(0);

        this.anims.play(ANIMATION_KEYS.PLAYER_IDLE);
    }

    jump()
    {
        if (this.body.touching.down) this.setVelocityY(this.jumpVelocity);
    }
}

// ========== [games > my first game > gameObjects] Key ==========
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Key extends Phaser.GameObjects.Sprite
{
    moveY = 32;
    gameUiScene;

    constructor(scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 51);

        scene.add.existing(this);

        scene.tweens.add({
            targets: this,
            y: y - this.moveY,
            duration: 500,
            ease: 'Quad.easeOut',
            hold: 500,
            onComplete: () =>
            {
                this.destroy();
            }
        });

        this.gameUiScene = scene.scene.get('GameUi');
        this.gameUiScene.playAudio(AUDIO_KEYS.KEY);
    }
}

// ========== [games > my first game > gameObjects] MysteryBox ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class MysteryBox extends Phaser.Physics.Arcade.Sprite
{
    isActivated = false;
    moveY = 16;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 52);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true);
    }

    activate(gameObject)
    {
        if (this.isActivated || !this.body.touching.down || !gameObject.isPlayer || gameObject.y < this.y) return;

        this.isActivated = true;
        this.setTint(0x666666);
        this.scene.addCoin(this.x + (this.width*0.5), this.y - this.height + (this.height*0.5));

        this.scene.tweens.add({
            targets: this,
            y: this.y - this.moveY,
            duration: 100,
            ease: 'Quad.easeOut',
            yoyo: true,
        });
    }
}

// ========== [games > my first game > gameObjects] Platform ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Platform extends Phaser.Physics.Arcade.Sprite
{
    constructor(scene, x, y, width = 1, height = 1, outer = true)
    {
        const tileWidth = 32;
        const tileHeight = 32;
        const tileHalfWidth = tileWidth * 0.5;
        const tileHalfHeight = tileHeight * 0.5;

        const spriteWidth = width * tileWidth;
        const spriteHeight = height * tileHeight;
        const name = `platform${width}x${height}`;
        let texture;

        if (!scene.textures.exists(name))
        {
            texture = scene.textures.addDynamicTexture(name, spriteWidth, spriteHeight);

            if (width === 1 && height === 1)
            {
                texture.stamp(SPRITE_KEYS.FANTASY_TILES, 6, tileHalfWidth, tileHalfHeight);
            }
            else if (width === 1)
            {
                const topId = 3;
                const midId = 11;
                const bottomId = 19;

                for (let y = 0; y < height; y++)
                {
                    const id = y === 0 ? topId : y === height - 1 ? bottomId : midId;
                    texture.stamp(SPRITE_KEYS.FANTASY_TILES, id, tileHalfWidth, (y * tileHeight) + tileHalfHeight);
                }
            }
            else if (height === 1)
            {
                const leftId = 20;
                const midId = 21;
                const rightId = 22;

                for (let x = 0; x < width; x++)
                {
                    const id = x === 0 ? leftId : x === width - 1 ? rightId : midId;
                    texture.stamp(SPRITE_KEYS.FANTASY_TILES, id, (x * tileWidth) + tileHalfWidth, tileHalfHeight);
                }
            }
            else
            {
                const topId = [0, 1, 2];
                const midId = [8, 9, 10];
                const bottomId = [16, 17, 18];

                for (let y = 0; y < height; y++)
                {
                    for (let x = 0; x < width; x++)
                    {
                        const xId = x === 0 ? 0 : x === width - 1 ? 2 : 1;
                        const id = y === 0 ? topId[xId] : y === height - 1 ? bottomId[xId] : midId[xId];
                        texture.stamp(SPRITE_KEYS.FANTASY_TILES, id, (x * tileWidth) + tileHalfWidth, (y * tileHeight) + tileHalfHeight);
                    }
                }
            }
        }

        super(scene, x, y, name);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true); // setting to true makes it static
    }
}

// ========== [games > my first game > gameObjects] Player ==========
import ANIMATION_KEYS from "../animationKeys.js";
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Player extends Phaser.Physics.Arcade.Sprite
{
    jumpVelocity = -520;
    moveVelocity = 200;
    gameUiScene;
    isPlayer = true;

    constructor(scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.DUDE);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.gameUiScene = scene.scene.get('GameUi');
        this.setCollideWorldBounds(true);
        this.setDepth(100);
    }

    moveLeft ()
    {
        this.setVelocityX(-this.moveVelocity);

        this.anims.play(ANIMATION_KEYS.PLAYER_LEFT, true);
        if (this.body.touching.down) this.gameUiScene.playAudio(AUDIO_KEYS.PLAYER_STEP, false);
    }

    moveRight ()
    {
        this.setVelocityX(this.moveVelocity);

        this.anims.play(ANIMATION_KEYS.PLAYER_RIGHT, true);
        if (this.body.touching.down) this.gameUiScene.playAudio(AUDIO_KEYS.PLAYER_STEP, false);
    }

    idle ()
    {
        this.setVelocityX(0);

        this.anims.play(ANIMATION_KEYS.PLAYER_IDLE);
    }

    jump ()
    {
        if (this.body.touching.down) 
        {
            this.setVelocityY(this.jumpVelocity);
            this.gameUiScene.playAudio(AUDIO_KEYS.PLAYER_JUMP);
        }
    }
}

// ========== [games > my first game > gameObjects] Score ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class Score extends Phaser.GameObjects.BitmapText
{
    moveY = 96;

    constructor (scene, x, y, points)
    {
        super(scene, x, y, SPRITE_KEYS.FONT_NOKIA16, points);

        this.setOrigin(0.5);
        scene.add.existing(this);
        
        scene.tweens.add({
            targets: this,
            y: y - this.moveY,
            duration: 1000,
            ease: 'Quad.easeOut',
            onComplete: () => {
                this.destroy();
            }
        });
    }
}

// ========== [games > my first game > gameObjects] Star ==========
import AUDIO_KEYS from "../audioKeys.js";
import SPRITE_KEYS from "../spriteKeys.js";

export class Star extends Phaser.Physics.Arcade.Sprite
{
    gameUiScene;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 54);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setSize(24, 20);
        this.setCollideWorldBounds(true);
        this.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
        this.gameUiScene = scene.scene.get('GameUi');
    }

    collect()
    {
        this.disableBody(true, true);
        this.gameUiScene.playAudio(AUDIO_KEYS.STAR);
    }

    reset()
    {
        this.enableBody(true, this.x, 0, true, true);
    }
}

// ========== [games > my first game > gameObjects] TreasureBox ==========
import SPRITE_KEYS from "../spriteKeys.js";

export class TreasureBox extends Phaser.Physics.Arcade.Sprite
{
    isActivated = false;

    constructor (scene, x, y)
    {
        super(scene, x, y, SPRITE_KEYS.FANTASY_TILES, 49);

        this.setOrigin(0, 0);
        scene.add.existing(this);
        scene.physics.add.existing(this, true);
    }

    activate()
    {
        if (this.isActivated) return;

        this.isActivated = true;
        this.setFrame(50);
        this.scene.addKey(this.x + (this.width*0.5), this.y + (this.height*0.5));
    }
}

