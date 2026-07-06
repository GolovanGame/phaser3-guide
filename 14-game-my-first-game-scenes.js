// ========== [games > my first game > scenes] Boot ==========
export class Boot extends Phaser.Scene
{
    constructor ()
    {
        super('Boot');
    }

    preload ()
    {
        //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
        //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.

        this.load.image('background', 'assets/bg.png');
    }

    create ()
    {
        this.scene.start('Preloader');
    }
}


// ========== [games > my first game > scenes] Game ==========
import { Player } from '../gameObjects/Player.js';
import { Star } from '../gameObjects/Star.js';
import { Bomb } from '../gameObjects/Bomb.js';
import { Platform } from '../gameObjects/Platform.js';
import { MysteryBox } from '../gameObjects/MysteryBox.js';
import { TreasureBox } from '../gameObjects/TreasureBox.js';
import { Coin } from '../gameObjects/Coin.js';
import { Key } from '../gameObjects/Key.js';
import { Score } from '../gameObjects/Score.js';
import { Chick } from '../gameObjects/Chick.js';
import { Hamster } from '../gameObjects/Hamster.js';
import { Cake } from '../gameObjects/Cake.js';
import { Exit } from '../gameObjects/Exit.js';
import ANIMATION_KEYS from '../animationKeys.js';
import SPRITE_KEYS from '../spriteKeys.js';
import AUDIO_KEYS from '../audioKeys.js';

export class Game extends Phaser.Scene
{
    constructor()
    {
        super('Game');
    }

    preload ()
    {
        this.load.image(SPRITE_KEYS.SKY, 'assets/images/clouds.png');
        this.load.image(SPRITE_KEYS.GROUND, 'assets/images/platform.png');
        this.load.image(SPRITE_KEYS.BOMB, 'assets/images/bomb.png');
        this.load.spritesheet(SPRITE_KEYS.FANTASY_TILES, 'assets/images/fantasy-tiles.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet(SPRITE_KEYS.DUDE, 'assets/images/dude.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet(SPRITE_KEYS.CAKE, 'assets/images/cakewalk.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet(SPRITE_KEYS.CHICK, 'assets/images/chick.png', { frameWidth: 16, frameHeight: 18 });
        this.load.spritesheet(SPRITE_KEYS.HAMSTER, 'assets/images/humstar.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        this.initVariables();
        this.initGameUi();
        this.initBackgrounds();
        this.initCamera();

        this.interactive = this.add.group();
        this.interactiveSolid = this.add.group();
        this.exits = this.add.group();
        this.platforms = this.add.group();
        this.sensors = this.add.group();

        //  Here we create the ground.
        //  Scale it to fit the width of the game (the original sprite is 400x32 in size)
        this.platforms.add(new Platform(this, 0, 536, 39, 2));
        this.platforms.add(new Platform(this, 1248, 568, 15));
        this.platforms.add(new Platform(this, 1024, 408, 3));
        this.platforms.add(new Platform(this, 800, 408, 3));
        this.platforms.add(new Platform(this, 480, 440, 3));
        this.platforms.add(new Platform(this, 576, 344, 3));
        this.platforms.add(new Platform(this, 64, 224, 8));
        this.platforms.add(new Platform(this, 750, 240, 13));
        this.platforms.add(new Platform(this, 544, 96));
        this.platforms.add(new Platform(this, 376, 224, 1, 3));
        this.platforms.add(new Platform(this, 376, 96));
        this.platforms.add(new Platform(this, 1376, 408));
        this.platforms.add(new Platform(this, 1248, 312));
        this.platforms.add(new Platform(this, 1484, 312));
        this.platforms.add(new Platform(this, 1376, 224));

        // The player and its settings
        this.initPlayer();
        this.initAnimations();

        //  Input Events
        this.cursors = this.input.keyboard.createCursorKeys();

        //  Some stars to collect, 12 in total, evenly spaced 70 pixels apart along the x axis
        this.stars = this.add.group();

        // add 12 stars to the group
        for (let i = 0; i < 12; i++)
        {
            //  Create a star inside of the 'stars' group
            const star = new Star(this, 12 + (i * 192), 0);
            this.stars.add(star);
        }

        this.enemies = this.add.group();

        //  Collide the player and the stars with the platforms
        this.physics.add.overlap(this.player, this.interactive, this.interact);
        this.physics.add.collider(this.player, this.interactiveSolid, this.interact);
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.overlap(this.player, this.exits, this.exitLevel, null, this);

        this.physics.add.collider(this.stars, this.platforms);
        this.physics.add.collider(this.enemies, this.platforms);
        this.physics.add.collider(this.enemies, this.interactiveSolid);
        this.physics.add.overlap(this.sensors, this.platforms);
        this.physics.add.overlap(this.sensors, this.interactiveSolid);

        //  Checks to see if the player overlaps with any of the stars, if he does call the collectStar function
        this.physics.add.overlap(this.player, this.stars, this.collectStar, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.hitBomb, null, this);
        
        this.addMysteryBoxes();
        this.addTreasureBoxes();
        this.addExit();
        this.addEnemies();
    }

    update ()
    {
        if (this.gameOver)
        {
            return;
        }

        if (this.cursors.left.isDown)
        {
            this.player.moveLeft();
        }
        else if (this.cursors.right.isDown)
        {
            this.player.moveRight()
        }
        else
        {
            this.player.idle();
        }

        if (this.cursors.up.isDown)
        {
            this.player.jump();
        }
    }

    initVariables ()
    {
        this.gameOver = false;
        this.cursors = undefined;
        this.sensors = undefined;
        this.platforms = undefined;
        this.interactive = undefined;
        this.interactiveSolid = undefined;
        this.enemies = undefined;
        this.stars = undefined;
        this.player = undefined;
        this.exits = undefined;
        this.gameUiScene = undefined;
    }

    initGameUi ()
    {
        this.scene.launch('GameUi');
        this.gameUiScene = this.scene.get('GameUi');
    }

    initBackgrounds ()
    {
        for (let i = 0; i < 2; i++)
        {
            this.add.image(i * this.scale.width, 0, 'sky').setOrigin(0);
        }
    }

    initCamera ()
    {
        const worldWidth = this.scale.width * 2;
        const worldHeight = this.scale.height;

        this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);
        this.physics.world.setBounds(0, -200, worldWidth, worldHeight + 200);
    }

    initPlayer ()
    {
        this.player = new Player(this, 100, 450);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    }

    initAnimations ()
    {
        this.anims.create({
            key: ANIMATION_KEYS.COIN_SPIN,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.FANTASY_TILES, { start: 42, end: 47 }),
            frameRate: 12,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.PLAYER_LEFT,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.DUDE, { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.PLAYER_IDLE,
            frames: [ { key: SPRITE_KEYS.DUDE, frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: ANIMATION_KEYS.PLAYER_RIGHT,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.DUDE, { start: 5, end: 8 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.CHICK_WALK,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.CHICK),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.CAKE_WALK,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.CAKE, { frames: [ 4, 3, 2, 1, 0 ] }),
            frameRate: 8,
            repeat: -1
        });
    }

    interact (gameObject, interactObject)
    {
        interactObject.activate(gameObject);
    }

    collectStar (player, star)
    {
        star.collect();

        //  Add and update the score
        this.addScore(star.x, star.y, 10);

        if (this.stars.countActive(true) === 0)
        {
            //  A new batch of stars to collect
            this.stars.children.iterate(child =>
            {

                child.reset();

            });
        }
    }

    addBomb ()
    {
        const x = (this.player.x < 400) ? Phaser.Math.Between(400, 800) : Phaser.Math.Between(0, 400);

        const bomb = new Bomb(this, x, 16);
        this.enemies.add(bomb);
    }

    addMysteryBoxes ()
    {
        this.interactiveSolid.add(new MysteryBox(this, 352, 408));
        this.interactiveSolid.add(new MysteryBox(this, 384, 408));

        this.interactiveSolid.add(new MysteryBox(this, 448, 312));
        this.interactiveSolid.add(new MysteryBox(this, 480, 312));
    }

    addTreasureBoxes ()
    {
        this.interactive.add(new TreasureBox(this, 672, 504));
    }

    addEnemies ()
    {
        this.enemies.add(new Chick(this, 320, 502));
        this.enemies.add(new Chick(this, 1550, 536));
        this.enemies.add(new Chick(this, 1450, 536));

        this.enemies.add(new Cake(this, 900, 518));
        this.enemies.add(new Cake(this, 660, 328));
        this.enemies.add(new Cake(this, 144, 208));
    }

    addSensor(x, y, width, height)
    {
        const sensor = this.physics.add.image(x, y);
        sensor.body.setSize(width, height);
        sensor.body.setAllowGravity(false);

        this.sensors.add(sensor);

        return sensor;
    }

    sensorOverlap (sensor, platform)
    {
        console.log(platform.body.touching);
    }

    addCoin (x, y)
    {
        new Coin(this, x, y);
    }

    addKey (x, y)
    {
        new Key(this, x, y);
        this.gameUiScene.updateKeys(1);
    }

    addScore (x, y, points)
    {
        new Score(this, x, y, points);
        this.gameUiScene.updateScore(points);
    }

    addExit ()
    {
        this.exits.add(new Exit(this, 1376, 192));
    }

    exitLevel (player, exit)
    {
        if (this.gameUiScene.getKeys() > 0)
        {
            this.gameOver = true;
            this.gameUiScene.updateKeys(-1);
            player.idle();

            this.gameUiScene.playAudio(AUDIO_KEYS.WIN);

            // restart scene after 2 seconds
            this.time.delayedCall(2000, () =>
            {
                this.scene.restart();
            });
        }
    }

    hitBomb (player, bomb)
    {
        this.physics.pause();

        player.setTint(0xff0000);

        player.idle();

        this.gameOver = true;
    }
}


// ========== [games > my first game > scenes] GameOver ==========
export class GameOver extends Phaser.Scene
{
    constructor ()
    {
        super('GameOver');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0xff0000);

        this.add.image(512, 384, 'background').setAlpha(0.5);

        this.add.text(512, 384, 'Game Over', {
            fontFamily: 'Arial Black', fontSize: 64, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('MainMenu');

        });
    }
}


// ========== [games > my first game > scenes] GameUi ==========
import AUDIO_KEYS from '../audioKeys.js';
import SPRITE_KEYS from '../spriteKeys.js';

export class GameUi extends Phaser.Scene
{
    constructor()
    {
        super('GameUi');
    }

    preload ()
    {
        this.load.bitmapFont(SPRITE_KEYS.FONT_NOKIA16, 'assets/fonts/nokia16.png', 'assets/fonts/nokia16.xml');
        this.load.bitmapFont(SPRITE_KEYS.FONT_NOKIA, 'assets/fonts/nokia.png', 'assets/fonts/nokia.xml');

        this.load.audio(AUDIO_KEYS.PLAYER_STEP, 'assets/audio/step.ogg');
        this.load.audio(AUDIO_KEYS.PLAYER_JUMP, 'assets/audio/jump.mp3');
        this.load.audio(AUDIO_KEYS.COIN, 'assets/audio/coin.ogg');
        this.load.audio(AUDIO_KEYS.KEY, 'assets/audio/key.ogg');
        this.load.audio(AUDIO_KEYS.STAR, 'assets/audio/star.ogg');
        this.load.audio(AUDIO_KEYS.WIN, 'assets/audio/win.mp3');
    }

    create ()
    {
        this.initVariables();

        const background = this.add.graphics();
        // set a fill and line style
        background.fillStyle(0x000000);
        background.fillRect(0, 0, this.scale.width, 40);

        this.scoreText = this.add.bitmapText(10, 4, SPRITE_KEYS.FONT_NOKIA, 'Score: 0');
        this.keyText = this.add.bitmapText(this.scale.width - 75, 4, SPRITE_KEYS.FONT_NOKIA, `x ${this.keys}`);

        //  Grab a reference to the Game Scene
        const gameScene = this.scene.get('Game');

        //  Listen for events from it
        // gameScene.events.on('updateScore', function (points) 
        // {
        //     this.score += points;
        //     this.scoreText.text = `Score: ${this.score}`;
        // }, this);

        // //  Listen for events from it
        // gameScene.events.on('updateKeys', function (keys) 
        // {
        //     this.keys += keys;
        //     this.keyText.text = `x ${this.keys}`;
        // }, this);

        const keyIcon = this.add.image(this.scale.width - 100, 20, SPRITE_KEYS.FANTASY_TILES, 51);

        this.initAudio();
    }

    initVariables ()
    {
        this.scoreText = undefined;
        this.keyText = undefined;

        this.score = 0;
        this.keys = 0;

        this.audio = {};
    }

    initAudio ()
    {
        for (let key in AUDIO_KEYS)
        {
            this.audio[ AUDIO_KEYS[ key ] ] = this.sound.add(AUDIO_KEYS[ key ]);
        }
    }

    playAudio (key, overlap = true)
    {
        if (!overlap && this.audio[ key ].isPlaying) return;

        this.audio[ key ].play();
    }

    updateScore (points) 
    {
        this.score += points;
        this.scoreText.text = `Score: ${this.score}`;
    };

    updateKeys (keys)
    {
        console.log(keys);
        this.keys += keys;
        this.keyText.text = `x ${this.keys}`;
    }

    getKeys ()
    {
        return this.keys;
    }
}


// ========== [games > my first game > scenes] MainMenu ==========
export class MainMenu extends Phaser.Scene
{
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        this.add.image(512, 384, 'background');

        this.add.image(512, 300, 'logo');

        this.add.text(512, 460, 'Main Menu', {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('Game');

        });
    }
}


// ========== [games > my first game > scenes] Preloader ==========
export class Preloader extends Phaser.Scene
{
    constructor ()
    {
        super('Preloader');
    }

    init ()
    {
        //  We loaded this image in our Boot Scene, so we can display it here
        this.add.image(512, 384, 'background');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512-230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });
    }

    preload ()
    {
        //  Load the assets for the game - Replace with your own assets
        this.load.setPath('assets');

        this.load.image('logo', 'logo.png');
    }

    create ()
    {
        //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
        //  For example, you can define global animations here, so we can use them in other scenes.

        //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
        // this.scene.start('MainMenu');
        this.scene.start('Game');
    }
}


// ========== [games > my first game > scenes] Boot ==========
export class Boot extends Phaser.Scene
{
    constructor ()
    {
        super('Boot');
    }

    preload ()
    {
        //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
        //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.

        this.load.image('background', 'assets/bg.png');
    }

    create ()
    {
        this.scene.start('Preloader');
    }
}


// ========== [games > my first game > scenes] Game ==========
import { Player } from '../gameObjects/Player.js';
import { Star } from '../gameObjects/Star.js';
import { Bomb } from '../gameObjects/Bomb.js';
import { Platform } from '../gameObjects/Platform.js';
import { MysteryBox } from '../gameObjects/MysteryBox.js';
import { TreasureBox } from '../gameObjects/TreasureBox.js';
import { Coin } from '../gameObjects/Coin.js';
import { Key } from '../gameObjects/Key.js';
import { Score } from '../gameObjects/Score.js';
import { Chick } from '../gameObjects/Chick.js';
import { Hamster } from '../gameObjects/Hamster.js';
import { Cake } from '../gameObjects/Cake.js';
import { Exit } from '../gameObjects/Exit.js';
import ANIMATION_KEYS from '../animationKeys.js';
import SPRITE_KEYS from '../spriteKeys.js';
import AUDIO_KEYS from '../audioKeys.js';

export class Game extends Phaser.Scene
{
    constructor()
    {
        super('Game');
    }

    preload ()
    {
        this.load.image(SPRITE_KEYS.SKY, 'assets/images/clouds.png');
        this.load.image(SPRITE_KEYS.GROUND, 'assets/images/platform.png');
        this.load.image(SPRITE_KEYS.BOMB, 'assets/images/bomb.png');
        this.load.spritesheet(SPRITE_KEYS.FANTASY_TILES, 'assets/images/fantasy-tiles.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet(SPRITE_KEYS.DUDE, 'assets/images/dude.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet(SPRITE_KEYS.CAKE, 'assets/images/cakewalk.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet(SPRITE_KEYS.CHICK, 'assets/images/chick.png', { frameWidth: 16, frameHeight: 18 });
        this.load.spritesheet(SPRITE_KEYS.HAMSTER, 'assets/images/humstar.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        this.initVariables();
        this.initGameUi();
        this.initBackgrounds();
        this.initCamera();

        this.interactive = this.add.group();
        this.interactiveSolid = this.add.group();
        this.exits = this.add.group();
        this.platforms = this.add.group();
        this.sensors = this.add.group();

        //  Here we create the ground.
        //  Scale it to fit the width of the game (the original sprite is 400x32 in size)
        this.platforms.add(new Platform(this, 0, 536, 39, 2));
        this.platforms.add(new Platform(this, 1248, 568, 15));
        this.platforms.add(new Platform(this, 1024, 408, 3));
        this.platforms.add(new Platform(this, 800, 408, 3));
        this.platforms.add(new Platform(this, 480, 440, 3));
        this.platforms.add(new Platform(this, 576, 344, 3));
        this.platforms.add(new Platform(this, 64, 224, 8));
        this.platforms.add(new Platform(this, 750, 240, 13));
        this.platforms.add(new Platform(this, 544, 96));
        this.platforms.add(new Platform(this, 376, 224, 1, 3));
        this.platforms.add(new Platform(this, 376, 96));
        this.platforms.add(new Platform(this, 1376, 408));
        this.platforms.add(new Platform(this, 1248, 312));
        this.platforms.add(new Platform(this, 1484, 312));
        this.platforms.add(new Platform(this, 1376, 224));

        // The player and its settings
        this.initPlayer();
        this.initAnimations();

        //  Input Events
        this.cursors = this.input.keyboard.createCursorKeys();

        //  Some stars to collect, 12 in total, evenly spaced 70 pixels apart along the x axis
        this.stars = this.add.group();

        // add 12 stars to the group
        for (let i = 0; i < 12; i++)
        {
            //  Create a star inside of the 'stars' group
            const star = new Star(this, 12 + (i * 192), 0);
            this.stars.add(star);
        }

        this.enemies = this.add.group();

        //  Collide the player and the stars with the platforms
        this.physics.add.overlap(this.player, this.interactive, this.interact);
        this.physics.add.collider(this.player, this.interactiveSolid, this.interact);
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.overlap(this.player, this.exits, this.exitLevel, null, this);

        this.physics.add.collider(this.stars, this.platforms);
        this.physics.add.collider(this.enemies, this.platforms);
        this.physics.add.collider(this.enemies, this.interactiveSolid);
        this.physics.add.overlap(this.sensors, this.platforms);
        this.physics.add.overlap(this.sensors, this.interactiveSolid);

        //  Checks to see if the player overlaps with any of the stars, if he does call the collectStar function
        this.physics.add.overlap(this.player, this.stars, this.collectStar, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.hitBomb, null, this);
        
        this.addMysteryBoxes();
        this.addTreasureBoxes();
        this.addExit();
        this.addEnemies();
    }

    update ()
    {
        if (this.gameOver)
        {
            return;
        }

        if (this.cursors.left.isDown)
        {
            this.player.moveLeft();
        }
        else if (this.cursors.right.isDown)
        {
            this.player.moveRight()
        }
        else
        {
            this.player.idle();
        }

        if (this.cursors.up.isDown)
        {
            this.player.jump();
        }
    }

    initVariables ()
    {
        this.gameOver = false;
        this.cursors = undefined;
        this.sensors = undefined;
        this.platforms = undefined;
        this.interactive = undefined;
        this.interactiveSolid = undefined;
        this.enemies = undefined;
        this.stars = undefined;
        this.player = undefined;
        this.exits = undefined;
        this.gameUiScene = undefined;
    }

    initGameUi ()
    {
        this.scene.launch('GameUi');
        this.gameUiScene = this.scene.get('GameUi');
    }

    initBackgrounds ()
    {
        for (let i = 0; i < 2; i++)
        {
            this.add.image(i * this.scale.width, 0, 'sky').setOrigin(0);
        }
    }

    initCamera ()
    {
        const worldWidth = this.scale.width * 2;
        const worldHeight = this.scale.height;

        this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);
        this.physics.world.setBounds(0, -200, worldWidth, worldHeight + 200);
    }

    initPlayer ()
    {
        this.player = new Player(this, 100, 450);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    }

    initAnimations ()
    {
        this.anims.create({
            key: ANIMATION_KEYS.COIN_SPIN,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.FANTASY_TILES, { start: 42, end: 47 }),
            frameRate: 12,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.PLAYER_LEFT,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.DUDE, { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.PLAYER_IDLE,
            frames: [ { key: SPRITE_KEYS.DUDE, frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: ANIMATION_KEYS.PLAYER_RIGHT,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.DUDE, { start: 5, end: 8 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.CHICK_WALK,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.CHICK),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: ANIMATION_KEYS.CAKE_WALK,
            frames: this.anims.generateFrameNumbers(SPRITE_KEYS.CAKE, { frames: [ 4, 3, 2, 1, 0 ] }),
            frameRate: 8,
            repeat: -1
        });
    }

    interact (gameObject, interactObject)
    {
        interactObject.activate(gameObject);
    }

    collectStar (player, star)
    {
        star.collect();

        //  Add and update the score
        this.addScore(star.x, star.y, 10);

        if (this.stars.countActive(true) === 0)
        {
            //  A new batch of stars to collect
            this.stars.children.iterate(child =>
            {

                child.reset();

            });
        }
    }

    addBomb ()
    {
        const x = (this.player.x < 400) ? Phaser.Math.Between(400, 800) : Phaser.Math.Between(0, 400);

        const bomb = new Bomb(this, x, 16);
        this.enemies.add(bomb);
    }

    addMysteryBoxes ()
    {
        this.interactiveSolid.add(new MysteryBox(this, 352, 408));
        this.interactiveSolid.add(new MysteryBox(this, 384, 408));

        this.interactiveSolid.add(new MysteryBox(this, 448, 312));
        this.interactiveSolid.add(new MysteryBox(this, 480, 312));
    }

    addTreasureBoxes ()
    {
        this.interactive.add(new TreasureBox(this, 672, 504));
    }

    addEnemies ()
    {
        this.enemies.add(new Chick(this, 320, 502));
        this.enemies.add(new Chick(this, 1550, 536));
        this.enemies.add(new Chick(this, 1450, 536));

        this.enemies.add(new Cake(this, 900, 518));
        this.enemies.add(new Cake(this, 660, 328));
        this.enemies.add(new Cake(this, 144, 208));
    }

    addSensor(x, y, width, height)
    {
        const sensor = this.physics.add.image(x, y);
        sensor.body.setSize(width, height);
        sensor.body.setAllowGravity(false);

        this.sensors.add(sensor);

        return sensor;
    }

    sensorOverlap (sensor, platform)
    {
        console.log(platform.body.touching);
    }

    addCoin (x, y)
    {
        new Coin(this, x, y);
    }

    addKey (x, y)
    {
        new Key(this, x, y);
        this.gameUiScene.updateKeys(1);
    }

    addScore (x, y, points)
    {
        new Score(this, x, y, points);
        this.gameUiScene.updateScore(points);
    }

    addExit ()
    {
        this.exits.add(new Exit(this, 1376, 192));
    }

    exitLevel (player, exit)
    {
        if (this.gameUiScene.getKeys() > 0)
        {
            this.gameOver = true;
            this.gameUiScene.updateKeys(-1);
            player.idle();

            this.gameUiScene.playAudio(AUDIO_KEYS.WIN);

            // restart scene after 2 seconds
            this.time.delayedCall(2000, () =>
            {
                this.scene.restart();
            });
        }
    }

    hitBomb (player, bomb)
    {
        this.physics.pause();

        player.setTint(0xff0000);

        player.idle();

        this.gameOver = true;
    }
}


// ========== [games > my first game > scenes] GameOver ==========
export class GameOver extends Phaser.Scene
{
    constructor ()
    {
        super('GameOver');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0xff0000);

        this.add.image(512, 384, 'background').setAlpha(0.5);

        this.add.text(512, 384, 'Game Over', {
            fontFamily: 'Arial Black', fontSize: 64, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('MainMenu');

        });
    }
}


// ========== [games > my first game > scenes] GameUi ==========
import AUDIO_KEYS from '../audioKeys.js';
import SPRITE_KEYS from '../spriteKeys.js';

export class GameUi extends Phaser.Scene
{
    constructor()
    {
        super('GameUi');
    }

    preload ()
    {
        this.load.bitmapFont(SPRITE_KEYS.FONT_NOKIA16, 'assets/fonts/nokia16.png', 'assets/fonts/nokia16.xml');
        this.load.bitmapFont(SPRITE_KEYS.FONT_NOKIA, 'assets/fonts/nokia.png', 'assets/fonts/nokia.xml');

        this.load.audio(AUDIO_KEYS.PLAYER_STEP, 'assets/audio/step.ogg');
        this.load.audio(AUDIO_KEYS.PLAYER_JUMP, 'assets/audio/jump.mp3');
        this.load.audio(AUDIO_KEYS.COIN, 'assets/audio/coin.ogg');
        this.load.audio(AUDIO_KEYS.KEY, 'assets/audio/key.ogg');
        this.load.audio(AUDIO_KEYS.STAR, 'assets/audio/star.ogg');
        this.load.audio(AUDIO_KEYS.WIN, 'assets/audio/win.mp3');
    }

    create ()
    {
        this.initVariables();

        const background = this.add.graphics();
        // set a fill and line style
        background.fillStyle(0x000000);
        background.fillRect(0, 0, this.scale.width, 40);

        this.scoreText = this.add.bitmapText(10, 4, SPRITE_KEYS.FONT_NOKIA, 'Score: 0');
        this.keyText = this.add.bitmapText(this.scale.width - 75, 4, SPRITE_KEYS.FONT_NOKIA, `x ${this.keys}`);

        //  Grab a reference to the Game Scene
        const gameScene = this.scene.get('Game');

        //  Listen for events from it
        // gameScene.events.on('updateScore', function (points) 
        // {
        //     this.score += points;
        //     this.scoreText.text = `Score: ${this.score}`;
        // }, this);

        // //  Listen for events from it
        // gameScene.events.on('updateKeys', function (keys) 
        // {
        //     this.keys += keys;
        //     this.keyText.text = `x ${this.keys}`;
        // }, this);

        const keyIcon = this.add.image(this.scale.width - 100, 20, SPRITE_KEYS.FANTASY_TILES, 51);

        this.initAudio();
    }

    initVariables ()
    {
        this.scoreText = undefined;
        this.keyText = undefined;

        this.score = 0;
        this.keys = 0;

        this.audio = {};
    }

    initAudio ()
    {
        for (let key in AUDIO_KEYS)
        {
            this.audio[ AUDIO_KEYS[ key ] ] = this.sound.add(AUDIO_KEYS[ key ]);
        }
    }

    playAudio (key, overlap = true)
    {
        if (!overlap && this.audio[ key ].isPlaying) return;

        this.audio[ key ].play();
    }

    updateScore (points) 
    {
        this.score += points;
        this.scoreText.text = `Score: ${this.score}`;
    };

    updateKeys (keys)
    {
        console.log(keys);
        this.keys += keys;
        this.keyText.text = `x ${this.keys}`;
    }

    getKeys ()
    {
        return this.keys;
    }
}


// ========== [games > my first game > scenes] MainMenu ==========
export class MainMenu extends Phaser.Scene
{
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        this.add.image(512, 384, 'background');

        this.add.image(512, 300, 'logo');

        this.add.text(512, 460, 'Main Menu', {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('Game');

        });
    }
}


// ========== [games > my first game > scenes] Preloader ==========
export class Preloader extends Phaser.Scene
{
    constructor ()
    {
        super('Preloader');
    }

    init ()
    {
        //  We loaded this image in our Boot Scene, so we can display it here
        this.add.image(512, 384, 'background');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512-230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });
    }

    preload ()
    {
        //  Load the assets for the game - Replace with your own assets
        this.load.setPath('assets');

        this.load.image('logo', 'logo.png');
    }

    create ()
    {
        //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
        //  For example, you can define global animations here, so we can use them in other scenes.

        //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
        // this.scene.start('MainMenu');
        this.scene.start('Game');
    }
}


