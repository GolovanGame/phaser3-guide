// ========== [display > tint] atlas frame tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        this.image1 = this.add.image(400, 150, 'atlas', 'atari400');
        this.image2 = this.add.image(400, 400, 'atlas', 'hotdog');

        //  Set the tint like this (topLeft, topRight, bottomLeft, bottomRight)
        this.image1.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        this.image2.setTint(0x0000ff, 0xff0000, 0xff00ff, 0xffff00);
    }

    update ()
    {
        this.image1.rotation -= 0.02;
        this.image2.rotation += 0.02;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [display > tint] corner tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        //  top left, top right, bottom left, bottom right

        //  Different colors per corner, blended together
        this.add.image(400, 300, 'pixel').setScale(16).setTint(0xff0000, 0x00ff00, 0x0000ff, 0xff0000);

        //  Vertical tint from top to bottom (red on the top, blue on the bottom)
        // this.add.image(400, 300, 'pixel').setScale(16).setTint(0xff0000, 0xff0000, 0x0000ff, 0x0000ff);

        //  Horizontal tint from left to right (red on the left, blue on the right)
        // this.add.image(400, 300, 'pixel').setScale(16).setTint(0xff0000, 0x0000ff, 0xff0000, 0x0000ff);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] multiple images ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        this.add.image(300, 300, 'pixel').setTint(0xff0000);
        this.add.image(400, 300, 'pixel').setTint(0x00ff00);
        this.add.image(500, 300, 'pixel').setTint(0x0000ff);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] per vertex tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/bw-face.png');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();
        const image = this.add.image(400, 300, 'face');

        image.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        this.input.on('pointerdown', function (pointer) {

            const a = Phaser.Math.Between(0, 359);
            const b = Phaser.Math.Between(0, 359);
            const c = Phaser.Math.Between(0, 359);
            const d = Phaser.Math.Between(0, 359);

            image.setTint(hsv[a].color, hsv[b].color, hsv[c].color, hsv[d].color);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] pixel wave ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic.png');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        const source = this.textures.get('sonic').source[0].image;
        const canvas = this.textures.createCanvas('pad', 38, 42).source[0].image;
        const ctx = canvas.getContext('2d');

        ctx.drawImage(source, 0, 0);

        const imageData = ctx.getImageData(0, 0, 38, 42);

        let x = 0;
        let y = 0;
        const color = new Phaser.Display.Color();

        for (var i = 0; i < imageData.data.length; i += 4)
        {
            const r = imageData.data[i];
            const g = imageData.data[i + 1];
            const b = imageData.data[i + 2];
            const a = imageData.data[i + 3];

            if (a > 0)
            {
                // var startX = 1024/2;
                // var startY = 800;

                const startX = Phaser.Math.Between(0, 1024);
                const startY = Phaser.Math.Between(0, 768);

                const dx = 200 + x * 16;
                const dy = 64 + y * 16;

                const image = this.add.image(startX, startY, 'pixel').setScale(0);

                color.setTo(r, g, b, a);

                image.setTint(color.color);

                this.tweens.add({

                    targets: image,
                    duration: 2000,
                    x: dx,
                    y: dy,
                    scaleX: 1,
                    scaleY: 1,
                    angle: 360,
                    delay: i / 1.5,
                    yoyo: true,
                    repeat: -1,
                    repeatDelay: 6000,
                    hold: 6000

                });
            }

            x++;

            if (x === 38)
            {
                x = 0;
                y++;
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    backgroundColor: '#1a1a1a',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] rainbow text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.i = 0;
    }

    create ()
    {
        this.hsv = Phaser.Display.Color.HSVColorWheel();

        //  Rainbow Text
        this.text1 = this.add.text(50, 100, 'Rainbow Text', { font: "74px Arial Black", fill: "#fff" });
        this.text1.setStroke('#00f', 16);
        this.text1.setShadow(2, 2, "#333333", 2, true, true);

        //  Rainbow Stroke
        this.text2 = this.add.text(50, 300, 'Rainbow Stroke', { font: "74px Arial Black", fill: "#000" });
        this.text2.setStroke('#fff', 16);
        this.text2.setShadow(2, 2, "#333333", 2, true, true);
    }

    update ()
    {
        const top = this.hsv[this.i].color;
        const bottom = this.hsv[359 - this.i].color;

        this.text1.setTint(top, top, bottom, bottom);
        this.text2.setTint(top, bottom, top, bottom);

        this.i++;

        if (this.i === 360)
        {
            this.i = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] rasters ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        //  Red raster
        this.add.image(400, 150-32, 'pixel').setDisplaySize(800, 64).setTint(0x000000, 0x000000, 0xff0000, 0xff0000);
        this.add.image(400, 150+32, 'pixel').setDisplaySize(800, 64).setTint(0xff0000, 0xff0000, 0x000000, 0x000000);

        //  Green raster
        this.add.image(400, 300-32, 'pixel').setDisplaySize(800, 64).setTint(0x000000, 0x000000, 0x00ff00, 0x00ff00);
        this.add.image(400, 300+32, 'pixel').setDisplaySize(800, 64).setTint(0x00ff00, 0x00ff00, 0x000000, 0x000000);

        //  Blue raster
        this.add.image(400, 450-32, 'pixel').setDisplaySize(800, 64).setTint(0x000000, 0x000000, 0x0000ff, 0x0000ff);
        this.add.image(400, 450+32, 'pixel').setDisplaySize(800, 64).setTint(0x0000ff, 0x0000ff, 0x000000, 0x000000);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] single color tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/bw-face.png');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();

        const image = this.add.image(400, 300, 'face');

        // image.setTint(0xff00ff);
        image.setTint(0xff0000);
        // image.setTint(0x00ff00);
        // image.setTint(0x0000ff);

        this.input.on('pointerdown', function (pointer) {

            const i = Phaser.Math.Between(0, 359);

            image.setTint(hsv[i].color);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] text tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const text1 = this.add.text(100, 100, 'Phaser Text with Tint');
        text1.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        const text2 = this.add.text(100, 200, 'Phaser Text with Tint', { font: '64px Arial' });
        text2.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        const text3 = this.add.text(100, 400, 'Phaser Text with Tint Fill', { font: '64px Arial' });
        text3.setTint(0xff00ff, 0xff00ff, 0x0000ff, 0x0000ff).setTintMode(Phaser.TintModes.FILL);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene:  [ Example ]
};

const game = new Phaser.Game(config);


// ========== [display > tint] tile sprite tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.tilesprites = [];
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        const frames = ['atari400', 'bunny', 'cokecan', 'copy-that-floppy', 'hotdog'];

        for (let i = 0; i < frames.length; ++i)
        {
            this.tilesprites[i] = this.add.tileSprite(i * 160, 0, 160, 600, 'atlas', frames[i]);
            this.tilesprites[i].setOrigin(0)
            this.tilesprites[i].setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);
        }
    }

    update ()
    {
        let x = 1;

        for (var i = 0; i < this.tilesprites.length; ++i)
        {
            this.tilesprites[i].tilePositionX += x;
            this.tilesprites[i].tilePositionY += x;
            x *= -1;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint and alpha ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/swirl1.jpg');
        this.load.image('morty', 'assets/pics/morty.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const image1 = this.add.image(200, 300, 'morty');
        const image2 = this.add.image(400, 300, 'morty');
        const image3 = this.add.image(600, 300, 'morty');

        image2.setTint(0xff0000);
        image2.setAlpha(0.5);

        // image3.setTint(0xff0000, 0xff0000, 0xffff00, 0xffff00).setTintMode(Phaser.TintModes.FILL);
        // image3.setTint(0xff0000).setTintMode(Phaser.TintModes.FILL);
        image3.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
        image3.setAlpha(0.5);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint fill effect ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/particles/glass.png');
    }

    create ()
    {
        //  top left, top right, bottom left, bottom right

        //  Different colors per corner, blended together
        this.add.image(200, 300, 'mushroom');
        this.add.image(400, 300, 'mushroom').setTint(0xff00ff);
        this.add.image(600, 300, 'mushroom').setTint(0xff00ff).setTintMode(Phaser.TintModes.FILL);

        //  Vertical tint from top to bottom (red on the top, blue on the bottom)
        // this.add.image(400, 300, 'mushroom').setScale(16).setTint(0xff0000, 0xff0000, 0x0000ff, 0x0000ff);

        //  Horizontal tint from left to right (red on the left, blue on the right)
        // this.add.image(400, 300, 'mushroom').setScale(16).setTint(0xff0000, 0x0000ff, 0xff0000, 0x0000ff);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint fill ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        const image1 = this.add.image(140, 300, 'lulu').setScale(2).setInteractive({ pixelPerfect: true });
        const image2 = this.add.image(140 + 260, 300, 'lulu').setScale(2).setInteractive({ pixelPerfect: true });
        const image3 = this.add.image(140 + 260 + 260, 300, 'lulu').setScale(2).setInteractive({ pixelPerfect: true });

        this.add.text(20, 20).setColor('#ffffff').setText('Click sprites to toggle tint mode');

        this.add.text(30, 500).setColor('#ffffff').setText('Single Tint Fill');
        this.add.text(290, 500).setColor('#ffffff').setText('Multi Tint Fill');
        this.add.text(550, 500).setColor('#ffffff').setText('Multiply Tint');

        image1.on('pointerdown', function () {

            if (this.isTinted)
            {
                this.clearTint();
            }
            else
            {
                this.setTintMode(Phaser.TintModes.FILL);
            }

        });

        image2.on('pointerdown', function () {

            if (this.isTinted)
            {
                this.clearTint();
            }
            else
            {
                this.setTint(0xffff00, 0xffff00, 0xff0000, 0xff0000).setTintMode(Phaser.TintModes.FILL);
            }

        });

        image3.on('pointerdown', function () {

            if (this.isTinted)
            {
                this.clearTint();
            }
            else
            {
                this.setTint(0xff00ff, 0xff0000, 0x00ff00, 0x0000ff);
            }

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#222288',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint modes ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        const setWhite = this.add.image(64, 64, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL);

        const setBlack = this.add.image(64, 64 * 2, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL)
        .setTint(0x000000);

        const setHot = this.add.image(64, 64 * 3, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL)
        .setTint(0xffcc88, 0xffcc88, 0xcc4444, 0xcc4444);

        const setRGB = this.add.image(64, 64 * 4, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL)
        .setTint(0xffffff, 0xff0000, 0x00ff00, 0x0000ff);

        const setMultiply = this.add.text(64, 64 * 5, 'MULTIPLY')
        .setInteractive();

        const setFill = this.add.text(64, 64 * 5.5, 'FILL')
        .setInteractive();

        const setAdd = this.add.text(64, 64 * 6, 'ADD')
        .setInteractive();

        const setScreen = this.add.text(64, 64 * 6.5, 'SCREEN')
        .setInteractive();

        const setOverlay = this.add.text(64, 64 * 7, 'OVERLAY')
        .setInteractive();

        const setHardLight = this.add.text(64, 64 * 7.5, 'HARD_LIGHT')
        .setInteractive();

        const texts = [ setMultiply, setFill, setAdd, setScreen, setOverlay, setHardLight ];

        const demo = this.add.image(500, 320, 'lulu')
        .setScale(3);

        setWhite.on('pointerdown', () => {
            demo.setTint(0xffffff);
        });
        setBlack.on('pointerdown', () => {
            demo.setTint(0x000000);
        });
        setHot.on('pointerdown', () => {
            demo.setTint(0xffcc88, 0xffcc88, 0xcc4444, 0xcc4444);
        });
        setRGB.on('pointerdown', () => {
            demo.setTint(0xffffff, 0xff0000, 0x00ff00, 0x0000ff);
        });
        setMultiply.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.MULTIPLY);
        });
        setFill.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.FILL);
        });
        setAdd.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.ADD);
        });
        setScreen.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.SCREEN);
        });
        setOverlay.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.OVERLAY);
        });
        setHardLight.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.HARD_LIGHT);
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#222288',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tween tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/rick-and-morty-by-sawuinhaff-da64e7y.png');
    }

    create ()
    {
        const image = this.add.image(400, 300, 'face');

        this.tweens.addCounter({
            from: 255,
            to: 0,
            duration: 5000,
            onUpdate: function (tween)
            {
                const value = Math.floor(tween.getValue());

                image.setTint(Phaser.Display.Color.GetColor(value, value, value));
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] atlas frame tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        this.image1 = this.add.image(400, 150, 'atlas', 'atari400');
        this.image2 = this.add.image(400, 400, 'atlas', 'hotdog');

        //  Set the tint like this (topLeft, topRight, bottomLeft, bottomRight)
        this.image1.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        this.image2.setTint(0x0000ff, 0xff0000, 0xff00ff, 0xffff00);
    }

    update ()
    {
        this.image1.rotation -= 0.02;
        this.image2.rotation += 0.02;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [display > tint] corner tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        //  top left, top right, bottom left, bottom right

        //  Different colors per corner, blended together
        this.add.image(400, 300, 'pixel').setScale(16).setTint(0xff0000, 0x00ff00, 0x0000ff, 0xff0000);

        //  Vertical tint from top to bottom (red on the top, blue on the bottom)
        // this.add.image(400, 300, 'pixel').setScale(16).setTint(0xff0000, 0xff0000, 0x0000ff, 0x0000ff);

        //  Horizontal tint from left to right (red on the left, blue on the right)
        // this.add.image(400, 300, 'pixel').setScale(16).setTint(0xff0000, 0x0000ff, 0xff0000, 0x0000ff);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] multiple images ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        this.add.image(300, 300, 'pixel').setTint(0xff0000);
        this.add.image(400, 300, 'pixel').setTint(0x00ff00);
        this.add.image(500, 300, 'pixel').setTint(0x0000ff);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] per vertex tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/bw-face.png');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();
        const image = this.add.image(400, 300, 'face');

        image.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        this.input.on('pointerdown', function (pointer) {

            const a = Phaser.Math.Between(0, 359);
            const b = Phaser.Math.Between(0, 359);
            const c = Phaser.Math.Between(0, 359);
            const d = Phaser.Math.Between(0, 359);

            image.setTint(hsv[a].color, hsv[b].color, hsv[c].color, hsv[d].color);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] pixel wave ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic.png');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        const source = this.textures.get('sonic').source[0].image;
        const canvas = this.textures.createCanvas('pad', 38, 42).source[0].image;
        const ctx = canvas.getContext('2d');

        ctx.drawImage(source, 0, 0);

        const imageData = ctx.getImageData(0, 0, 38, 42);

        let x = 0;
        let y = 0;
        const color = new Phaser.Display.Color();

        for (var i = 0; i < imageData.data.length; i += 4)
        {
            const r = imageData.data[i];
            const g = imageData.data[i + 1];
            const b = imageData.data[i + 2];
            const a = imageData.data[i + 3];

            if (a > 0)
            {
                // var startX = 1024/2;
                // var startY = 800;

                const startX = Phaser.Math.Between(0, 1024);
                const startY = Phaser.Math.Between(0, 768);

                const dx = 200 + x * 16;
                const dy = 64 + y * 16;

                const image = this.add.image(startX, startY, 'pixel').setScale(0);

                color.setTo(r, g, b, a);

                image.setTint(color.color);

                this.tweens.add({

                    targets: image,
                    duration: 2000,
                    x: dx,
                    y: dy,
                    scaleX: 1,
                    scaleY: 1,
                    angle: 360,
                    delay: i / 1.5,
                    yoyo: true,
                    repeat: -1,
                    repeatDelay: 6000,
                    hold: 6000

                });
            }

            x++;

            if (x === 38)
            {
                x = 0;
                y++;
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    backgroundColor: '#1a1a1a',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] rainbow text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.i = 0;
    }

    create ()
    {
        this.hsv = Phaser.Display.Color.HSVColorWheel();

        //  Rainbow Text
        this.text1 = this.add.text(50, 100, 'Rainbow Text', { font: "74px Arial Black", fill: "#fff" });
        this.text1.setStroke('#00f', 16);
        this.text1.setShadow(2, 2, "#333333", 2, true, true);

        //  Rainbow Stroke
        this.text2 = this.add.text(50, 300, 'Rainbow Stroke', { font: "74px Arial Black", fill: "#000" });
        this.text2.setStroke('#fff', 16);
        this.text2.setShadow(2, 2, "#333333", 2, true, true);
    }

    update ()
    {
        const top = this.hsv[this.i].color;
        const bottom = this.hsv[359 - this.i].color;

        this.text1.setTint(top, top, bottom, bottom);
        this.text2.setTint(top, bottom, top, bottom);

        this.i++;

        if (this.i === 360)
        {
            this.i = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] rasters ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        //  Red raster
        this.add.image(400, 150-32, 'pixel').setDisplaySize(800, 64).setTint(0x000000, 0x000000, 0xff0000, 0xff0000);
        this.add.image(400, 150+32, 'pixel').setDisplaySize(800, 64).setTint(0xff0000, 0xff0000, 0x000000, 0x000000);

        //  Green raster
        this.add.image(400, 300-32, 'pixel').setDisplaySize(800, 64).setTint(0x000000, 0x000000, 0x00ff00, 0x00ff00);
        this.add.image(400, 300+32, 'pixel').setDisplaySize(800, 64).setTint(0x00ff00, 0x00ff00, 0x000000, 0x000000);

        //  Blue raster
        this.add.image(400, 450-32, 'pixel').setDisplaySize(800, 64).setTint(0x000000, 0x000000, 0x0000ff, 0x0000ff);
        this.add.image(400, 450+32, 'pixel').setDisplaySize(800, 64).setTint(0x0000ff, 0x0000ff, 0x000000, 0x000000);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] single color tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/bw-face.png');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();

        const image = this.add.image(400, 300, 'face');

        // image.setTint(0xff00ff);
        image.setTint(0xff0000);
        // image.setTint(0x00ff00);
        // image.setTint(0x0000ff);

        this.input.on('pointerdown', function (pointer) {

            const i = Phaser.Math.Between(0, 359);

            image.setTint(hsv[i].color);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] text tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const text1 = this.add.text(100, 100, 'Phaser Text with Tint');
        text1.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        const text2 = this.add.text(100, 200, 'Phaser Text with Tint', { font: '64px Arial' });
        text2.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        const text3 = this.add.text(100, 400, 'Phaser Text with Tint Fill', { font: '64px Arial' });
        text3.setTint(0xff00ff, 0xff00ff, 0x0000ff, 0x0000ff).setTintMode(Phaser.TintModes.FILL);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene:  [ Example ]
};

const game = new Phaser.Game(config);


// ========== [display > tint] tile sprite tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.tilesprites = [];
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        const frames = ['atari400', 'bunny', 'cokecan', 'copy-that-floppy', 'hotdog'];

        for (let i = 0; i < frames.length; ++i)
        {
            this.tilesprites[i] = this.add.tileSprite(i * 160, 0, 160, 600, 'atlas', frames[i]);
            this.tilesprites[i].setOrigin(0)
            this.tilesprites[i].setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);
        }
    }

    update ()
    {
        let x = 1;

        for (var i = 0; i < this.tilesprites.length; ++i)
        {
            this.tilesprites[i].tilePositionX += x;
            this.tilesprites[i].tilePositionY += x;
            x *= -1;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint and alpha ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/swirl1.jpg');
        this.load.image('morty', 'assets/pics/morty.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const image1 = this.add.image(200, 300, 'morty');
        const image2 = this.add.image(400, 300, 'morty');
        const image3 = this.add.image(600, 300, 'morty');

        image2.setTint(0xff0000);
        image2.setAlpha(0.5);

        // image3.setTint(0xff0000, 0xff0000, 0xffff00, 0xffff00).setTintMode(Phaser.TintModes.FILL);
        // image3.setTint(0xff0000).setTintMode(Phaser.TintModes.FILL);
        image3.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
        image3.setAlpha(0.5);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint fill effect ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/particles/glass.png');
    }

    create ()
    {
        //  top left, top right, bottom left, bottom right

        //  Different colors per corner, blended together
        this.add.image(200, 300, 'mushroom');
        this.add.image(400, 300, 'mushroom').setTint(0xff00ff);
        this.add.image(600, 300, 'mushroom').setTint(0xff00ff).setTintMode(Phaser.TintModes.FILL);

        //  Vertical tint from top to bottom (red on the top, blue on the bottom)
        // this.add.image(400, 300, 'mushroom').setScale(16).setTint(0xff0000, 0xff0000, 0x0000ff, 0x0000ff);

        //  Horizontal tint from left to right (red on the left, blue on the right)
        // this.add.image(400, 300, 'mushroom').setScale(16).setTint(0xff0000, 0x0000ff, 0xff0000, 0x0000ff);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint fill ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        const image1 = this.add.image(140, 300, 'lulu').setScale(2).setInteractive({ pixelPerfect: true });
        const image2 = this.add.image(140 + 260, 300, 'lulu').setScale(2).setInteractive({ pixelPerfect: true });
        const image3 = this.add.image(140 + 260 + 260, 300, 'lulu').setScale(2).setInteractive({ pixelPerfect: true });

        this.add.text(20, 20).setColor('#ffffff').setText('Click sprites to toggle tint mode');

        this.add.text(30, 500).setColor('#ffffff').setText('Single Tint Fill');
        this.add.text(290, 500).setColor('#ffffff').setText('Multi Tint Fill');
        this.add.text(550, 500).setColor('#ffffff').setText('Multiply Tint');

        image1.on('pointerdown', function () {

            if (this.isTinted)
            {
                this.clearTint();
            }
            else
            {
                this.setTintMode(Phaser.TintModes.FILL);
            }

        });

        image2.on('pointerdown', function () {

            if (this.isTinted)
            {
                this.clearTint();
            }
            else
            {
                this.setTint(0xffff00, 0xffff00, 0xff0000, 0xff0000).setTintMode(Phaser.TintModes.FILL);
            }

        });

        image3.on('pointerdown', function () {

            if (this.isTinted)
            {
                this.clearTint();
            }
            else
            {
                this.setTint(0xff00ff, 0xff0000, 0x00ff00, 0x0000ff);
            }

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#222288',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tint modes ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        const setWhite = this.add.image(64, 64, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL);

        const setBlack = this.add.image(64, 64 * 2, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL)
        .setTint(0x000000);

        const setHot = this.add.image(64, 64 * 3, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL)
        .setTint(0xffcc88, 0xffcc88, 0xcc4444, 0xcc4444);

        const setRGB = this.add.image(64, 64 * 4, 'lulu')
        .setScale(1/4)
        .setInteractive({ pixelPerfect: true })
        .setTintMode(Phaser.TintModes.FILL)
        .setTint(0xffffff, 0xff0000, 0x00ff00, 0x0000ff);

        const setMultiply = this.add.text(64, 64 * 5, 'MULTIPLY')
        .setInteractive();

        const setFill = this.add.text(64, 64 * 5.5, 'FILL')
        .setInteractive();

        const setAdd = this.add.text(64, 64 * 6, 'ADD')
        .setInteractive();

        const setScreen = this.add.text(64, 64 * 6.5, 'SCREEN')
        .setInteractive();

        const setOverlay = this.add.text(64, 64 * 7, 'OVERLAY')
        .setInteractive();

        const setHardLight = this.add.text(64, 64 * 7.5, 'HARD_LIGHT')
        .setInteractive();

        const texts = [ setMultiply, setFill, setAdd, setScreen, setOverlay, setHardLight ];

        const demo = this.add.image(500, 320, 'lulu')
        .setScale(3);

        setWhite.on('pointerdown', () => {
            demo.setTint(0xffffff);
        });
        setBlack.on('pointerdown', () => {
            demo.setTint(0x000000);
        });
        setHot.on('pointerdown', () => {
            demo.setTint(0xffcc88, 0xffcc88, 0xcc4444, 0xcc4444);
        });
        setRGB.on('pointerdown', () => {
            demo.setTint(0xffffff, 0xff0000, 0x00ff00, 0x0000ff);
        });
        setMultiply.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.MULTIPLY);
        });
        setFill.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.FILL);
        });
        setAdd.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.ADD);
        });
        setScreen.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.SCREEN);
        });
        setOverlay.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.OVERLAY);
        });
        setHardLight.on('pointerdown', function () {
            texts.forEach(text => text.clearTint());
            this.setTint(0xffff00);
            demo.setTintMode(Phaser.TintModes.HARD_LIGHT);
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#222288',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > tint] tween tint ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('face', 'assets/pics/rick-and-morty-by-sawuinhaff-da64e7y.png');
    }

    create ()
    {
        const image = this.add.image(400, 300, 'face');

        this.tweens.addCounter({
            from: 255,
            to: 0,
            duration: 5000,
            onUpdate: function (tween)
            {
                const value = Math.floor(tween.getValue());

                image.setTint(Phaser.Display.Color.GetColor(value, value, value));
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


