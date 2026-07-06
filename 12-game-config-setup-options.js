// ========== [game config] background color ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/forgotten-worlds.png');
        this.load.image('ball', 'assets/sprites/shinyball.png');
    }

    create ()
    {
        //  This just injects an image into the div background, so you can see the transparency working.
        const div = document.getElementById('phaser-example');

        div.style.background = 'url(assets/demoscene/multi-color-raster.png)';

        console.log(this.sys.renderer);
        console.log(this.cameras.main);

        this.add.image(400, 600, 'pic').setOrigin(0.5, 1);

        const ball = this.add.image(400, 100, 'ball');

        this.tweens.add({
            targets: ball,
            y: 600,
            ease: 'Sine.inOut',
            yoyo: true,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: 'rgba(100,0,0,0)',
    transparent: true,
    clearBeforeRender: false,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] banner colors ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        var text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            'Game Title: ' + game.config.gameTitle
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    //  Open the Dev Tools
    //  The text in the banner will be in white on a neon pink background.
    //  The colors at the start of the background array define the blocks
    //  at the beginning of the banner
    title: 'Shock and Awesome',
    banner: {
        text: '#ffffff',
        background: [
            '#fff200',
            '#38f0e8',
            '#00bff3',
            '#ec008c'
        ],
        hidePhaser: true
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] clear before render ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        const image1 = this.add.image(100, 80, 'fish', 0);
        const image2 = this.add.image(100, 180, 'fish', 1);
        const image3 = this.add.image(100, 280, 'fish', 2);
        const image4 = this.add.image(100, 380, 'fish', 1);
        const image5 = this.add.image(100, 480, 'fish', 0);

        const tween = this.tweens.add({
            targets: [ image1, image2, image3, image4, image5 ],
            x: 700,
            duration: 4000,
            ease: 'Sine.easeInOut',
            flipX: true,
            yoyo: true,
            repeat: -1,
            delay: function (target, key, value, targetIndex)
            {
                return targetIndex * 1000;
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    clearBeforeRender: false,
    preserveDrawingBuffer: true,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] custom canvas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');
    }
}


const myCustomCanvas = document.createElement('canvas');

myCustomCanvas.id = 'myCustomCanvas';
myCustomCanvas.style = 'border: 8px solid red';

document.body.appendChild(myCustomCanvas);

// const myCustomContext = myCustomCanvas.getContext('2d');

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    canvas: document.getElementById('myCustomCanvas'),
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] custom webgl canvas ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image("pic", "assets/pics/baal-loader.png");
    }

    create() {
        this.add.image(400, 300, "pic");
    }
}

const contextCreationConfig = {
    alpha: false,
    depth: false,
    antialias: true,
    premultipliedAlpha: true,
    stencil: true,
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: false,
    powerPreference: "default",
};

const myCustomCanvas = document.createElement("canvas");
const myCustomContext = myCustomCanvas.getContext(
    "webgl",
    contextCreationConfig
);

myCustomCanvas.id = "myCustomCanvas";
myCustomCanvas.style = "border: 8px solid green";

document.body.appendChild(myCustomCanvas);

const config = {
    type: Phaser.WEBGL,
    parent: "phaser-example",
    width: 800,
    height: 600,
    canvas: myCustomCanvas,
    context: myCustomContext,
    scene: Example,
};

const game = new Phaser.Game(config);


// ========== [game config] custom webgl2 canvas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');
    }
}

const contextCreationConfig = {
    alpha: false,
    depth: false,
    antialias: true,
    premultipliedAlpha: true,
    stencil: true,
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: false,
    powerPreference: 'default'
};

const myCustomCanvas = document.createElement('canvas');
const myCustomContext = myCustomCanvas.getContext('webgl2', contextCreationConfig);

myCustomCanvas.id = 'myCustomCanvas';
myCustomCanvas.style = 'border: 8px solid green';

document.body.appendChild(myCustomCanvas);

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    canvas: myCustomCanvas,
    context: myCustomContext,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] game destroy with multi scenes ==========
class Background extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'background', active: true });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/bw-face.png');
        this.load.image('arrow', 'assets/sprites/longarrow.png');
    }

    create ()
    {
        this.face = this.add.image(400, 300, 'face');

        this.arrow = this.add.image(300, 300, 'arrow').setOrigin(0, 0.5);

        this.input.on('pointerdown', function () {

            this.sys.game.destroy(true);

            document.addEventListener('mousedown', function newGame () {

                game = new Phaser.Game(config);

                document.removeEventListener('mousedown', newGame);

            });

        }, this);
    }

    update (time, delta)
    {
        this.arrow.rotation += 0.01;

    }
}

class Demo extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'demo', active: true });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('arrow', 'assets/sprites/longarrow.png');
    }

    create ()
    {
        this.arrow = this.add.image(400, 300, 'arrow').setOrigin(0, 0.5);
    }

    update ()
    {
        this.arrow.rotation += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: [ Background, Demo ]
};

let game = new Phaser.Game(config);


// ========== [game config] game destroy ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');

        var chtholly = this.add.image(400, 500, 'sukasuka-chtholly');

        this.tweens.add({
            targets: chtholly,
            y: Math.random() * 600,
            x: Math.random() * 200,
            ease: 'Sine.easeInOut',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });

        this.input.on('pointerdown', function () {

            this.sys.game.destroy(true);

            document.addEventListener('mousedown', function newGame () {

                game = new Phaser.Game(config);

                document.removeEventListener('mousedown', newGame);

            });

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game config] game rng ==========
class Example extends Phaser.Scene
{
    seed = 1419463258969;

    create ()
    {
        console.log(`RNG: ${Phaser.Math.RND.state()}`);

        const text = this.add.text(80, 80, '', { font: '16px Courier', fill: '#ffffff' });

        //  Every time you reload the page you should get the same values back again
        //  because the RNG was seeded in the Game Config with the same seed value.
        //  Adjust the seed for different results. Remove it for random results.

        const shuffleTest = [ 'A', 'B', 'C', 'D', 'E', 'F', 'G' ];

        this.input.on('pointerdown', () => {

            text.setText([
                'RNG',
                '---',
                `Seed: ${this.seed}`,
                '',
                `Between 0 and 50: ${Phaser.Math.RND.between(0, 50)}`,
                `Between 0 and 1: ${Phaser.Math.RND.realInRange(0, 1)}`,
                `Normal: ${Phaser.Math.RND.normal()}`,
                `UUID: ${Phaser.Math.RND.uuid()}`,
                `Angle: ${Phaser.Math.RND.angle()}`,
                `Shuffle: ${Phaser.Math.RND.shuffle(shuffleTest).join(' ')}`
            ]);

            console.log(`RNG: ${Phaser.Math.RND.state()}`);

        });

        text.setText([
            'RNG',
            '---',
            `Seed: ${this.seed}`,
            '',
            `Between 0 and 50: ${Phaser.Math.RND.between(0, 50)}`,
            `Between 0 and 1: ${Phaser.Math.RND.realInRange(0, 1)}`,
            `Normal: ${Phaser.Math.RND.normal()}`,
            `UUID: ${Phaser.Math.RND.uuid()}`,
            `Angle: ${Phaser.Math.RND.angle()}`,
            `Shuffle: ${Phaser.Math.RND.shuffle(shuffleTest).join(' ')}`
        ]);

        console.log(`RNG: ${Phaser.Math.RND.state()}`);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    seed: '!rnd,1,0.2889960983302444,0.9171234022360295,0.7489350214600563',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] game title ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        this.add.text(80, 560, `Game Title: ${game.config.gameTitle}`, { font: '16px Courier', fill: '#ffffff' });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  The title of your game will appear in the banner text
    title: 'Shock and Awesome'
};

const game = new Phaser.Game(config);


// ========== [game config] game url ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        const text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            `Game Title: ${game.config.gameTitle}`,
            `URL: ${game.config.gameURL}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  The URL of your game will be a link at the end of the banner text
    title: 'Shock and Awesome',
    url: 'http://shockandawe.io'
};

const game = new Phaser.Game(config);


// ========== [game config] game version ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        const text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            `Game Title: ${game.config.gameTitle}`,
            `Version: ${game.config.gameVersion}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  The version of your game appears after the title in the banner
    title: 'Shock and Awesome',
    version: '1.2b'
};

const game = new Phaser.Game(config);


// ========== [game config] headless renderer ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        const pic = this.add.image(400, 300, 'pic');

        this.tweens.add({
            targets: pic,
            angle: 360,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.HEADLESS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] hide banner ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools and notice how there is no banner printed
    //  when the game loads. Change this value to 'true' to see the
    //  default banner.
    banner: false
};

const game = new Phaser.Game(config);


// ========== [game config] hide phaser from banner ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        const text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            `Game Title: ${game.config.gameTitle}`,
            `Version: ${game.config.gameVersion}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  Notice that it no longer says Phaser, or the Phaser version, in the banner
    banner: {
        hidePhaser: true
    }
};

const game = new Phaser.Game(config);


// ========== [game config] multiple game instances ==========
// Game 1
class Example1 extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');

        const chtholly = this.add.image(400, 500, 'sukasuka-chtholly').setInteractive();

        const tween = this.tweens.add({
            targets: chtholly,
            y: 600,
            ease: 'Sine.easeInOut',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });

        chtholly.on('pointerdown', function () {

            if (tween.isPlaying())
            {
                tween.pause();
            }
            else
            {
                tween.resume();
            }

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ Example1 ]
};

const game1 = new Phaser.Game(config);


// Game 2
class Example2 extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');

        const chtholly = this.add.image(400, 500, 'sukasuka-chtholly').setInteractive();

        const tween = this.tweens.add({
            targets: chtholly,
            x: 200,
            ease: 'Sine.easeInOut',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });

        chtholly.on('pointerdown', function () {

            if (tween.isPlaying())
            {
                tween.pause();
            }
            else
            {
                tween.resume();
            }

        });
    }
}

const config2 = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ Example2 ]
};

const game2 = new Phaser.Game(config2);


// ========== [game config] pixel art mode ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.iter = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('toy', 'assets/pics/shocktroopers-toy.png');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-classic.png', 'assets/fonts/bitmap/atari-classic.xml');
        this.load.spritesheet('veg', 'assets/sprites/fruitnveg32wh37.png', { frameWidth: 32, frameHeight: 37 });
        this.load.image('mushroom', 'assets/sprites/mine.png');
        this.load.tilemapTiledJSON('map1', 'assets/tilemaps/maps/super-mario.json');
        this.load.image('tiles1', 'assets/tilemaps/tiles/super-mario.png');
    }

    create ()
    {
        this.tilesprite = this.add.tileSprite(400, 300, 800, 600, 'mushroom');

        const map1 = this.make.tilemap({ key: 'map1' });
        const tileset1 = map1.addTilesetImage('SuperMarioBros-World1-1', 'tiles1');
        const layer1 = map1.createLayer('World1', tileset1, 0, 64).setScale(2);

        this.add.image(0, 600, 'toy').setOrigin(0, 1).setScale(2);

        this.add.text(400, 8, 'Phaser 3 pixelArt: true', { font: '16px Courier', fill: '#00ff00' }).setOrigin(0.5, 0).setScale(3);

        this.add.particles(400, 300, 'veg', {
            frame: 0,
            speed: 100,
            frequency: 300,
            lifespan: 4000
        }).setScale(4);

        this.add.bitmapText(400, 128, 'atari', 'PHASER').setOrigin(0.5).setScale(2);
    }

    update ()
    {
        this.tilesprite.tileScaleX = Math.max(2, Math.sin(this.iter) * 8);
        this.tilesprite.tileScaleY = Math.max(2, Math.sin(this.iter) * 8);

        this.iter += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] round pixels ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/atari-fujilogo.png');
        this.load.image('sprite', 'assets/sprites/mushroom16x16.png');
        this.load.image('bik', 'assets/sprites/bikkuriman.png');
    }

    create ()
    {
        const a = this.add.image(400, 150, 'bik');

        const b = this.add.image(400, 300, 'pic');

        const c = this.add.image(100, 300, 'sprite').setScale(10);

        const d = this.add.image(700, 300, 'sprite').setScale(10);

        let aligned = true;

        const left = this.add.text(10, 10, 'Left 0.5px', { font: '16px Courier' });
        const right = this.add.text(680, 10, 'Right 0.5px', { font: '16px Courier' });

        left.setInteractive();
        right.setInteractive();

        left.on('pointerdown', () => {

            this.cameras.main.zoom += 1;

            console.log(this.cameras.main.zoom);

            // this.cameras.main.scrollX += 0.5;
            // console.log(this.cameras.main.scrollX);

        });

        right.on('pointerdown', () => {

            this.cameras.main.zoom -= 0.5;

            console.log(this.cameras.main.zoom);

            // this.cameras.main.scrollX -= 0.5;
            // console.log(this.cameras.main.scrollX);

        });

        this.input.on('pointerdown', (pointer) => {

            if (pointer.y < 200)
            {
                return;
            }

            aligned = !aligned;

            a.x += (aligned) ? 0.5 : -0.5;
            b.x += (aligned) ? 0.5 : -0.5;
            c.x += (aligned) ? 0.5 : -0.5;
            d.x += (aligned) ? 0.5 : -0.5;

            a.y += (aligned) ? 0.25 : -0.25;
            b.y += (aligned) ? 0.25 : -0.25;
            c.y += (aligned) ? 0.25 : -0.25;
            d.y += (aligned) ? 0.25 : -0.25;

        });

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    roundPixels: true,
    pixelArt: true,
    backgroundColor: '#000099',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] transparent ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/forgotten-worlds.png');
    }

    create ()
    {
        //  This just injects an image into the div background, so you can see the transparency working.
        const div = document.getElementById('phaser-example');

        div.style.background = 'url(assets/demoscene/multi-color-raster.png)';

        this.add.image(400, 600, 'pic').setOrigin(0.5, 1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    transparent: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] background color ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/forgotten-worlds.png');
        this.load.image('ball', 'assets/sprites/shinyball.png');
    }

    create ()
    {
        //  This just injects an image into the div background, so you can see the transparency working.
        const div = document.getElementById('phaser-example');

        div.style.background = 'url(assets/demoscene/multi-color-raster.png)';

        console.log(this.sys.renderer);
        console.log(this.cameras.main);

        this.add.image(400, 600, 'pic').setOrigin(0.5, 1);

        const ball = this.add.image(400, 100, 'ball');

        this.tweens.add({
            targets: ball,
            y: 600,
            ease: 'Sine.inOut',
            yoyo: true,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: 'rgba(100,0,0,0)',
    transparent: true,
    clearBeforeRender: false,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] banner colors ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        var text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            'Game Title: ' + game.config.gameTitle
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    //  Open the Dev Tools
    //  The text in the banner will be in white on a neon pink background.
    //  The colors at the start of the background array define the blocks
    //  at the beginning of the banner
    title: 'Shock and Awesome',
    banner: {
        text: '#ffffff',
        background: [
            '#fff200',
            '#38f0e8',
            '#00bff3',
            '#ec008c'
        ],
        hidePhaser: true
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] clear before render ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        const image1 = this.add.image(100, 80, 'fish', 0);
        const image2 = this.add.image(100, 180, 'fish', 1);
        const image3 = this.add.image(100, 280, 'fish', 2);
        const image4 = this.add.image(100, 380, 'fish', 1);
        const image5 = this.add.image(100, 480, 'fish', 0);

        const tween = this.tweens.add({
            targets: [ image1, image2, image3, image4, image5 ],
            x: 700,
            duration: 4000,
            ease: 'Sine.easeInOut',
            flipX: true,
            yoyo: true,
            repeat: -1,
            delay: function (target, key, value, targetIndex)
            {
                return targetIndex * 1000;
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    clearBeforeRender: false,
    preserveDrawingBuffer: true,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] custom canvas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');
    }
}


const myCustomCanvas = document.createElement('canvas');

myCustomCanvas.id = 'myCustomCanvas';
myCustomCanvas.style = 'border: 8px solid red';

document.body.appendChild(myCustomCanvas);

// const myCustomContext = myCustomCanvas.getContext('2d');

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    canvas: document.getElementById('myCustomCanvas'),
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] custom webgl canvas ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image("pic", "assets/pics/baal-loader.png");
    }

    create() {
        this.add.image(400, 300, "pic");
    }
}

const contextCreationConfig = {
    alpha: false,
    depth: false,
    antialias: true,
    premultipliedAlpha: true,
    stencil: true,
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: false,
    powerPreference: "default",
};

const myCustomCanvas = document.createElement("canvas");
const myCustomContext = myCustomCanvas.getContext(
    "webgl",
    contextCreationConfig
);

myCustomCanvas.id = "myCustomCanvas";
myCustomCanvas.style = "border: 8px solid green";

document.body.appendChild(myCustomCanvas);

const config = {
    type: Phaser.WEBGL,
    parent: "phaser-example",
    width: 800,
    height: 600,
    canvas: myCustomCanvas,
    context: myCustomContext,
    scene: Example,
};

const game = new Phaser.Game(config);


// ========== [game config] custom webgl2 canvas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');
    }
}

const contextCreationConfig = {
    alpha: false,
    depth: false,
    antialias: true,
    premultipliedAlpha: true,
    stencil: true,
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: false,
    powerPreference: 'default'
};

const myCustomCanvas = document.createElement('canvas');
const myCustomContext = myCustomCanvas.getContext('webgl2', contextCreationConfig);

myCustomCanvas.id = 'myCustomCanvas';
myCustomCanvas.style = 'border: 8px solid green';

document.body.appendChild(myCustomCanvas);

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    canvas: myCustomCanvas,
    context: myCustomContext,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] game destroy with multi scenes ==========
class Background extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'background', active: true });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/bw-face.png');
        this.load.image('arrow', 'assets/sprites/longarrow.png');
    }

    create ()
    {
        this.face = this.add.image(400, 300, 'face');

        this.arrow = this.add.image(300, 300, 'arrow').setOrigin(0, 0.5);

        this.input.on('pointerdown', function () {

            this.sys.game.destroy(true);

            document.addEventListener('mousedown', function newGame () {

                game = new Phaser.Game(config);

                document.removeEventListener('mousedown', newGame);

            });

        }, this);
    }

    update (time, delta)
    {
        this.arrow.rotation += 0.01;

    }
}

class Demo extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'demo', active: true });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('arrow', 'assets/sprites/longarrow.png');
    }

    create ()
    {
        this.arrow = this.add.image(400, 300, 'arrow').setOrigin(0, 0.5);
    }

    update ()
    {
        this.arrow.rotation += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: [ Background, Demo ]
};

let game = new Phaser.Game(config);


// ========== [game config] game destroy ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');

        var chtholly = this.add.image(400, 500, 'sukasuka-chtholly');

        this.tweens.add({
            targets: chtholly,
            y: Math.random() * 600,
            x: Math.random() * 200,
            ease: 'Sine.easeInOut',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });

        this.input.on('pointerdown', function () {

            this.sys.game.destroy(true);

            document.addEventListener('mousedown', function newGame () {

                game = new Phaser.Game(config);

                document.removeEventListener('mousedown', newGame);

            });

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game config] game rng ==========
class Example extends Phaser.Scene
{
    seed = 1419463258969;

    create ()
    {
        console.log(`RNG: ${Phaser.Math.RND.state()}`);

        const text = this.add.text(80, 80, '', { font: '16px Courier', fill: '#ffffff' });

        //  Every time you reload the page you should get the same values back again
        //  because the RNG was seeded in the Game Config with the same seed value.
        //  Adjust the seed for different results. Remove it for random results.

        const shuffleTest = [ 'A', 'B', 'C', 'D', 'E', 'F', 'G' ];

        this.input.on('pointerdown', () => {

            text.setText([
                'RNG',
                '---',
                `Seed: ${this.seed}`,
                '',
                `Between 0 and 50: ${Phaser.Math.RND.between(0, 50)}`,
                `Between 0 and 1: ${Phaser.Math.RND.realInRange(0, 1)}`,
                `Normal: ${Phaser.Math.RND.normal()}`,
                `UUID: ${Phaser.Math.RND.uuid()}`,
                `Angle: ${Phaser.Math.RND.angle()}`,
                `Shuffle: ${Phaser.Math.RND.shuffle(shuffleTest).join(' ')}`
            ]);

            console.log(`RNG: ${Phaser.Math.RND.state()}`);

        });

        text.setText([
            'RNG',
            '---',
            `Seed: ${this.seed}`,
            '',
            `Between 0 and 50: ${Phaser.Math.RND.between(0, 50)}`,
            `Between 0 and 1: ${Phaser.Math.RND.realInRange(0, 1)}`,
            `Normal: ${Phaser.Math.RND.normal()}`,
            `UUID: ${Phaser.Math.RND.uuid()}`,
            `Angle: ${Phaser.Math.RND.angle()}`,
            `Shuffle: ${Phaser.Math.RND.shuffle(shuffleTest).join(' ')}`
        ]);

        console.log(`RNG: ${Phaser.Math.RND.state()}`);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    seed: '!rnd,1,0.2889960983302444,0.9171234022360295,0.7489350214600563',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] game title ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        this.add.text(80, 560, `Game Title: ${game.config.gameTitle}`, { font: '16px Courier', fill: '#ffffff' });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  The title of your game will appear in the banner text
    title: 'Shock and Awesome'
};

const game = new Phaser.Game(config);


// ========== [game config] game url ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        const text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            `Game Title: ${game.config.gameTitle}`,
            `URL: ${game.config.gameURL}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  The URL of your game will be a link at the end of the banner text
    title: 'Shock and Awesome',
    url: 'http://shockandawe.io'
};

const game = new Phaser.Game(config);


// ========== [game config] game version ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        const text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            `Game Title: ${game.config.gameTitle}`,
            `Version: ${game.config.gameVersion}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  The version of your game appears after the title in the banner
    title: 'Shock and Awesome',
    version: '1.2b'
};

const game = new Phaser.Game(config);


// ========== [game config] headless renderer ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        const pic = this.add.image(400, 300, 'pic');

        this.tweens.add({
            targets: pic,
            angle: 360,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.HEADLESS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] hide banner ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools and notice how there is no banner printed
    //  when the game loads. Change this value to 'true' to see the
    //  default banner.
    banner: false
};

const game = new Phaser.Game(config);


// ========== [game config] hide phaser from banner ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/baal-loader.png');
    }

    create ()
    {
        this.add.image(400, 300, 'pic');

        const text = this.add.text(80, 550, '', { font: '16px Courier', fill: '#ffffff' });

        text.setText([
            `Game Title: ${game.config.gameTitle}`,
            `Version: ${game.config.gameVersion}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,

    //  Open the Dev Tools
    //  Notice that it no longer says Phaser, or the Phaser version, in the banner
    banner: {
        hidePhaser: true
    }
};

const game = new Phaser.Game(config);


// ========== [game config] multiple game instances ==========
// Game 1
class Example1 extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');

        const chtholly = this.add.image(400, 500, 'sukasuka-chtholly').setInteractive();

        const tween = this.tweens.add({
            targets: chtholly,
            y: 600,
            ease: 'Sine.easeInOut',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });

        chtholly.on('pointerdown', function () {

            if (tween.isPlaying())
            {
                tween.pause();
            }
            else
            {
                tween.resume();
            }

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ Example1 ]
};

const game1 = new Phaser.Game(config);


// Game 2
class Example2 extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');

        const chtholly = this.add.image(400, 500, 'sukasuka-chtholly').setInteractive();

        const tween = this.tweens.add({
            targets: chtholly,
            x: 200,
            ease: 'Sine.easeInOut',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });

        chtholly.on('pointerdown', function () {

            if (tween.isPlaying())
            {
                tween.pause();
            }
            else
            {
                tween.resume();
            }

        });
    }
}

const config2 = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ Example2 ]
};

const game2 = new Phaser.Game(config2);


// ========== [game config] pixel art mode ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.iter = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('toy', 'assets/pics/shocktroopers-toy.png');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-classic.png', 'assets/fonts/bitmap/atari-classic.xml');
        this.load.spritesheet('veg', 'assets/sprites/fruitnveg32wh37.png', { frameWidth: 32, frameHeight: 37 });
        this.load.image('mushroom', 'assets/sprites/mine.png');
        this.load.tilemapTiledJSON('map1', 'assets/tilemaps/maps/super-mario.json');
        this.load.image('tiles1', 'assets/tilemaps/tiles/super-mario.png');
    }

    create ()
    {
        this.tilesprite = this.add.tileSprite(400, 300, 800, 600, 'mushroom');

        const map1 = this.make.tilemap({ key: 'map1' });
        const tileset1 = map1.addTilesetImage('SuperMarioBros-World1-1', 'tiles1');
        const layer1 = map1.createLayer('World1', tileset1, 0, 64).setScale(2);

        this.add.image(0, 600, 'toy').setOrigin(0, 1).setScale(2);

        this.add.text(400, 8, 'Phaser 3 pixelArt: true', { font: '16px Courier', fill: '#00ff00' }).setOrigin(0.5, 0).setScale(3);

        this.add.particles(400, 300, 'veg', {
            frame: 0,
            speed: 100,
            frequency: 300,
            lifespan: 4000
        }).setScale(4);

        this.add.bitmapText(400, 128, 'atari', 'PHASER').setOrigin(0.5).setScale(2);
    }

    update ()
    {
        this.tilesprite.tileScaleX = Math.max(2, Math.sin(this.iter) * 8);
        this.tilesprite.tileScaleY = Math.max(2, Math.sin(this.iter) * 8);

        this.iter += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] round pixels ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/atari-fujilogo.png');
        this.load.image('sprite', 'assets/sprites/mushroom16x16.png');
        this.load.image('bik', 'assets/sprites/bikkuriman.png');
    }

    create ()
    {
        const a = this.add.image(400, 150, 'bik');

        const b = this.add.image(400, 300, 'pic');

        const c = this.add.image(100, 300, 'sprite').setScale(10);

        const d = this.add.image(700, 300, 'sprite').setScale(10);

        let aligned = true;

        const left = this.add.text(10, 10, 'Left 0.5px', { font: '16px Courier' });
        const right = this.add.text(680, 10, 'Right 0.5px', { font: '16px Courier' });

        left.setInteractive();
        right.setInteractive();

        left.on('pointerdown', () => {

            this.cameras.main.zoom += 1;

            console.log(this.cameras.main.zoom);

            // this.cameras.main.scrollX += 0.5;
            // console.log(this.cameras.main.scrollX);

        });

        right.on('pointerdown', () => {

            this.cameras.main.zoom -= 0.5;

            console.log(this.cameras.main.zoom);

            // this.cameras.main.scrollX -= 0.5;
            // console.log(this.cameras.main.scrollX);

        });

        this.input.on('pointerdown', (pointer) => {

            if (pointer.y < 200)
            {
                return;
            }

            aligned = !aligned;

            a.x += (aligned) ? 0.5 : -0.5;
            b.x += (aligned) ? 0.5 : -0.5;
            c.x += (aligned) ? 0.5 : -0.5;
            d.x += (aligned) ? 0.5 : -0.5;

            a.y += (aligned) ? 0.25 : -0.25;
            b.y += (aligned) ? 0.25 : -0.25;
            c.y += (aligned) ? 0.25 : -0.25;
            d.y += (aligned) ? 0.25 : -0.25;

        });

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    roundPixels: true,
    pixelArt: true,
    backgroundColor: '#000099',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game config] transparent ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/forgotten-worlds.png');
    }

    create ()
    {
        //  This just injects an image into the div background, so you can see the transparency working.
        const div = document.getElementById('phaser-example');

        div.style.background = 'url(assets/demoscene/multi-color-raster.png)';

        this.add.image(400, 600, 'pic').setOrigin(0.5, 1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    transparent: true,
    scene: Example
};

const game = new Phaser.Game(config);


