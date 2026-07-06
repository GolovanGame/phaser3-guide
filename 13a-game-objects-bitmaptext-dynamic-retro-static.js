// ========== [game objects > bitmaptext > dynamic] canvas text ==========
let controls;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const sf = 1 / 16;

        for (var i = 0; i < 16; i++)
        {
            this.add.dynamicBitmapText(200, 300, 'ice', 'Phaser 3', 128).setScrollFactor(sf * i);
        }

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.03,
            drag: 0.0005,
            maxSpeed: 0.5
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    roundPixels: true,
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] display callback index effect ==========
const rainbowColor = [0xFF5757, 0xE8A241, 0x97FF7F, 0x52BFFF, 0x995DE8];
let rainbowColorIdx = 0;
let rainbowColorOffset = 0;
let delay = 0;
let rainbowWave = 0;

let jiggleText;
let rainbowText;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        jiggleText = this.add.dynamicBitmapText(32, 100, 'desyrel', 'It\'s cold outside,\nthere\'s no kind of atmosphere', 64);

        rainbowText = this.add.dynamicBitmapText(32, 400, 'desyrel', 'HELLO WORLD', 96);

        jiggleText.setDisplayCallback(this.textCallback);

        rainbowText.setDisplayCallback(this.rainbowCallback);
    }

    update()
    {
        rainbowColorIdx = 0;

        if (delay++ === 6)
        {
            rainbowColorOffset = (rainbowColorOffset + 1) % (rainbowColor.length);
            delay = 0;
        }
    }

    rainbowCallback(data)
    {
        data.color = rainbowColor[(rainbowColorOffset + rainbowColorIdx) % rainbowColor.length];
        rainbowColorIdx = (rainbowColorIdx + 1) % (rainbowColor.length);
        data.y = Math.cos(rainbowWave + rainbowColorIdx) * 10;
        rainbowWave += 0.01;

        return data;
    }

    //  data = { color: color, index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }
    textCallback (data)
    {
        if (data.index >= 5 && data.index <= 8)
        {
            data.x = Phaser.Math.Between(data.x - 2, data.x + 2);
            data.y = Phaser.Math.Between(data.y - 4, data.y + 4);
        }

        return data;
    }

}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] display callback rotation effect ==========
var scale = { r: -Math.PI };
//  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        // var text = this.add.bitmapText(60, 200, 'hyper', 'Hello World!', 128);
        // var text = this.add.bitmapText(60, 200, 'atari', 'Hello\nWorld!', 128);
        const text = this.add.dynamicBitmapText(60, 60, 'gothic', 'Hello\nWorld!', 128);
        text.setDisplayCallback(this.textCallback);

        const text2 = this.add.dynamicBitmapText(560, 60, 'ice', 'Hello\nWorld!', 128);
        text2.setDisplayCallback(this.textCallback);

        const text3 = this.add.dynamicBitmapText(100, 460, 'hyper', 'Terminator', 200);
        text3.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: scale,
            duration: 2000,
            r: Math.PI,
            ease: 'Linear',
            repeat: -1
        });
    }

    textCallback (data)
    {
        data.rotation = scale.r;
        // data.rotation = Phaser.Math.Between(-0.02, 0.02);
        // data.rotation = 1.570;

        return data;
    }

}
const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] display callback scale effect ==========
const scale = { i: -64, x: 16, y: -16 };
//  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');

    }

    create ()
    {
        const text = this.add.dynamicBitmapText(60, 200, 'desyrel', 'Hello World!', 64);

        text.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: scale,
            duration: 1000,
            i: 64,
            x: -16,
            y: 16,
            ease: 'Linear',
            repeat: -1,
            yoyo: true
        });
    }

    textCallback (data)
    {
        data.y += scale.y * data.index;

        // if (data.index % 2)
        // {
        //     data.y += scale.x;
        // }
        // else
        // {
        //     data.y += scale.y;
        // }

        return data;
    }
}
const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);



// ========== [game objects > bitmaptext > dynamic] display callback wibble effect ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create()
    {
        var text = this.add.dynamicBitmapText(60, 200, 'desyrel', 'HELLO WORLD!', 64);

        text.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: text,
            duration: 2000,
            delay: 2000,
            scaleX: 2,
            scaleY: 2,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    //  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }
    textCallback (data)
    {
        data.x = Phaser.Math.Between(data.x - 2, data.x + 2);
        data.y = Phaser.Math.Between(data.y - 4, data.y + 4);

        return data;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] text follow path ==========
let t = 0;
let path;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        path = new Phaser.Curves.Path(1500, 500);

        path.lineTo(700, 500);
        path.splineTo([ 745, 256, 550, 145, 300, 250, 260, 450, 50, 500 ]);
        path.lineTo(-100, 500);

        const text = this.add.dynamicBitmapText(0, 0, 'desyrel', 'Phaser 3', 64);

        text.setDisplayCallback(this.positionOnPath);

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0xffffff, 1);

        path.draw(graphics, 128);
    }

    update()
    {
        t += 0.001;

        if (t >= (1 - 0.24))
        {
            t = 0;
        }
    }

    //  data = { color: color, index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }
    positionOnPath (data)
    {
        var pathVector = path.getPoint(t + ((6 - data.index) * 0.04));

        if (pathVector)
        {
            data.x = pathVector.x;
            data.y = pathVector.y;
        }

        return data;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] tinted text ==========
let i = 0;
let hsv = [];

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        hsv = Phaser.Display.Color.HSVColorWheel();

        const tintedText = this.add.dynamicBitmapText(32, 64, 'ice', '- Phaser III -', 128);
        tintedText.setDisplayCallback(this.textCallback);
    }

    textCallback (data)
    {
        data.tint.topLeft = hsv[Math.floor(i)].color;
        data.tint.topRight = hsv[359 - Math.floor(i)].color;
        data.tint.bottomLeft = hsv[359 - Math.floor(i)].color;
        data.tint.bottomRight = hsv[Math.floor(i)].color;

        i += 0.05;

        if (i >= hsv.length)
        {
            i = 0;
        }

        return data;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] vertical scroller ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.scroller;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('neuro', 'assets/pics/neuromancer.jpg');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const content = [
            "",
            "",
            "",
            "",
            "The sky above the port was the color of television, tuned to a dead channel.",
            "`It's not like I'm using,' Case heard someone say, as he shouldered his way ",
            "through the crowd around the door of the Chat. `It's like my body's developed",
            "this massive drug deficiency.' It was a Sprawl voice and a Sprawl joke.",
            "The Chatsubo was a bar for professional expatriates; you could drink there for",
            "a week and never hear two words in Japanese.",
            "",
            "Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray",
            "of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of",
            "East European steel and brown decay. Case found a place at the bar, between the",
            "unlikely tan on one of Lonny Zone's whores and the crisp naval uniform of a tall",
            "African whose cheekbones were ridged with precise rows of tribal scars. `Wage was",
            "in here early, with two joeboys,' Ratz said, shoving a draft across the bar with",
            "his good hand. `Maybe some business with you, Case?'",
            "",
            "Case shrugged. The girl to his right giggled and nudged him.",
            "The bartender's smile widened. His ugliness was the stuff of legend. In an age of",
            "affordable beauty, there was something heraldic about his lack of it. The antique",
            "arm whined as he reached for another mug.",
            "",
            "",
            "From Neuromancer by William Gibson"
        ];

        this.add.image(512, 0, 'neuro').setOrigin(0.5, 0);

        this.scroller = this.add.dynamicBitmapText(16, 600, 'desyrel', content, 24);
        this.scroller.setSize(1024, 300);
    }

    update (time, delta)
    {
        this.scroller.scrollY += 0.03 * delta;

        if (this.scroller.scrollY > 2100)
        {
            this.scroller.scrollY = 0;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    _backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text 1 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.value = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
    }

    create ()
    {
        var config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.bitmapText(0, 200, 'knighthawks', 'PHASER 3');

        this.dynamic.setScale(3);
    }

    update ()
    {
        this.dynamic.text = 'PHASER 3\nVER ' + this.value.toFixed(2);
        this.value += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text 2 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
        this.value = 0;
    }

    create ()
    {
        var config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.bitmapText(0, 200, 'knighthawks', 'PHASER 3');

        this.dynamic.setScale(3);
    }

    update ()
    {
        this.dynamic.text = 'VER ' + this.value.toFixed(2);
        this.value += 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text mega scroll ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('171', 'assets/fonts/retro/171.png');
        this.load.image('rain', 'assets/pics/shadow-of-the-beast2-karamoon.png');
        this.load.image('contra', 'assets/pics/contra2.png');
    }

    create ()
    {
        this.add.image(0, 0, 'rain').setOrigin(0).setScale(2);

        const config = {
            image: '171',
            width: 16,
            height: 18,
            chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ| 0123456789*#!@:.,\\?-+=^$£()\'',
            charsPerRow: 19,
            spacing: { x: 0, y: 1 }
        };

        this.cache.bitmapFont.add('171', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.scrollers = this.add.group();

        for (let i = 0; i < 20; i++)
        {
            const t = this.add.dynamicBitmapText(0, i * 40, '171', '                                 PHASER 3 IS IN THE HOUSE ... WELCOME TO THIS BITMAP TEXT SCROLLER DEMO, SHOWING OFF A NICE NEW FEATURE!!! AND WRAPP........');

            t.setSize(640, 18);

            t.setScale(2);

            this.scrollers.add(t);
        }

        this.add.image(640, 800, 'contra').setOrigin(0.5, 1).setScale(2);
    }

    update (time, delta)
    {
        this.scrollers.children.forEach(function (child, index) {

            child.scrollX += 2.5 + Math.sin((0.01 * index) * delta);

            if (child.scrollX > 2800)
            {
                child.scrollX = -200;
            }

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 640 * 2,
    height: 400 * 2,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text scroll callback ==========
let s = {
    y: -32
};

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
        this.load.image('1984', 'assets/pics/1984-nocooper-space.png');
        this.load.image('contra', 'assets/pics/contra1.png');
    }

    create ()
    {
        this.add.image(0, 0, '1984').setOrigin(0).setScale(2);

        const config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.dynamicBitmapText(0, 100, 'knighthawks', '             PHASER 3 IS IN THE HOUSE');

        this.dynamic.setSize(320, 100);
        this.dynamic.setScale(2);
        this.dynamic.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: s,
            duration: 500,
            y: 32,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.add.image(640, 400, 'contra').setOrigin(1).setScale(2);
    }

    //  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY, data: Object }
    textCallback (data)
    {
        data.y += 32 + s.y * Math.sin(data.index);

        return data;
    }


    update (time, delta)
    {
        this.dynamic.scrollX += 0.15 * delta;

        if (this.dynamic.scrollX > 1300)
        {
            this.dynamic.scrollX = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 640,
    height: 480,
    scene: Example
};

const game = new Phaser.Game(config);



// ========== [game objects > bitmaptext > retro font] retro text scroll ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
        this.load.image('rain', 'assets/pics/thalion-rain.png');
        this.load.image('contra', 'assets/pics/contra1.png');
    }

    create ()
    {
        this.add.image(0, 0, 'rain').setOrigin(0).setScale(4);

        const config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.dynamicBitmapText(0, 0, 'knighthawks', '               PHASER 3 IS IN THE HOUSE');

        this.dynamic.setScale(4);

        this.tweens.add({
            targets: this.dynamic,
            duration: 4000,
            y: 175*4,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.add.image(1280, 800, 'contra').setOrigin(1).setScale(4);
    }

    update (time, delta)
    {
        this.dynamic.scrollX += 0.15 * delta;

        if (this.dynamic.scrollX > 1300)
        {
            this.dynamic.scrollX = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 1280,
    height: 800,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] scrolling retro text ==========
let i = 0;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('neuromancer', 'assets/pics/case.jpg');
        this.load.image('knighthawks', 'assets/fonts/retro/knighthawks-font.png');
    }

    create ()
    {
        var prose = [
            "The sky above the port was the color of television, tuned to a dead channel.",
            "'It's not like I'm using,' Case heard someone say, as he shouldered his way",
            "through the crowd around the door of the Chat. 'It's like my body's developed",
            "this massive drug deficiency.' It was a Sprawl voice and a Sprawl joke.",
            "The Chatsubo was a bar for professional expatriates; you could drink there for",
            "a week and never hear two words in Japanese.",
            "Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray",
            "of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of",
            "East European steel and brown decay. Case found a place at the bar, between the",
            "unlikely tan on one of Lonny Zone's whores and the crisp naval uniform of a tall",
            "African whose cheekbones were ridged with precise rows of tribal scars. 'Wage was",
            "in here early, with two joeboys,' Ratz said, shoving a draft across the bar with",
            "his good hand. 'Maybe some business with you, Case?'",
            "Case shrugged. The girl to his right giggled and nudged him.",
            "The bartender's smile widened. His ugliness was the stuff of legend. In an age of",
            "affordable beauty, there was something heraldic about his lack of it. The antique",
            "arm whined as he reached for another mug.",
            "   -----------   From Neuromancer by William Gibson                             "
        ];

        this.content = prose.join(' ').toUpperCase();

        var config = {
            image: 'knighthawks',
            width: 32,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET2,
            charsPerRow: 10
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.add.image(400, 300, 'neuromancer').setAlpha(0.3);

        this.dynamic = this.add.dynamicBitmapText(0, 190, 'knighthawks', '  ---------------------   ');
        this.dynamic.setScale(4);
    }

    update ()
    {
        this.dynamic.scrollX += 4;

        if (this.dynamic.scrollX >= 32)
        {
            //  Remove first character
            var current = this.dynamic.text.substr(1);

            //  Add next character from the string
            current = current.concat(this.content[i]);

            i++;

            if (i === this.content.length)
            {
                i = 0;
            }

            //  Set it
            this.dynamic.setText(current);

            //  Reset scroller
            this.dynamic.scrollX = this.dynamic.scrollX % 32;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] tinted retro text ==========
let i = 0;
let hsv = [];

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
    }

    create ()
    {
        hsv = Phaser.Display.Color.HSVColorWheel();

        const config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        const text = this.add.dynamicBitmapText(0, 300, 'knighthawks', 'PHASER 3').setScale(4);

        text.setDisplayCallback(this.textCallback);
    }

    textCallback (data)
    {
        data.tint.topLeft = hsv[Math.floor(i)].color;
        data.tint.topRight = hsv[359 - Math.floor(i)].color;
        data.tint.bottomLeft = hsv[359 - Math.floor(i)].color;
        data.tint.bottomRight = hsv[Math.floor(i)].color;

        i += 0.1;

        if (i >= hsv.length)
        {
            i = 0;
        }

        return data;
    }

}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext blend mode ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('z2', 'assets/pics/zero-two.png');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        this.add.image(400, 300, 'z2');

        const text = this.add.bitmapText(64, 200, 'ice', 'Zero Two', 32);

        text.setBlendMode(Phaser.BlendModes.ADD);

        this.tweens.add({
            targets: text,
            duration: 4000,
            scaleX: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: text,
            duration: 3000,
            scaleY: 8,
            ease: 'Cubic.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext origin and scale ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(0, 0, 'ice', 'Phaser 3\nBitmap Text\nOrigin and Scale', 48, 1);

        text.setOrigin(0.5, 0.5);
        text.setPosition(400, 300);
        text.setScale(-2, 2);

        const bounds = text.getTextBounds();

        const debug = this.add.graphics();

        debug.lineStyle(1, 0x00ff00);
        debug.strokeRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);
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


// ========== [game objects > bitmaptext > static] bitmaptext rotation ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        let i = 0;
        const films = [ 'Aliens', 'Terminator', 'Star Wars', 'The Thing', 'Red Dawn', 'Commando', 'Terminator 2', 'Robocop', 'Batman', 'Street Fighter', 'Back to the Future' ];

        const text = this.add.bitmapText(400, 300, 'ice', films[i], 96).setOrigin(0.5);

        this.tweens.add({
            targets: text,
            duration: 2000,
            angle: 360,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.input.on('pointerdown', function () {

            i++;

            if (i === films.length)
            {
                i = 0;
            }

            text.setText(films[i]);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);



// ========== [game objects > bitmaptext > static] bitmaptext scale ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(100, 100, 'ice', 'Terminator', 32);

        this.tweens.add({
            targets: text,
            duration: 4000,
            scaleX: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: text,
            duration: 3000,
            scaleY: 8,
            ease: 'Cubic.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext-atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('fontatlas', 'assets/atlas/bitmap-fonts-debug.png', 'assets/atlas/bitmap-fonts.json');

        //  The XML data for the fonts in the atlas
        this.load.xml('atariXML', 'assets/fonts/bitmap/atari-sunset.xml');
        this.load.xml('azoXML', 'assets/fonts/bitmap/azo-fire.xml');
        this.load.xml('hyperdriveXML', 'assets/fonts/bitmap/hyperdrive.xml');
        this.load.xml('topazXML', 'assets/fonts/bitmap/topaz-fill.xml');
    }

    create ()
    {
        //  Create a new Bitmap Text in the Cache from the given atlas frame and XML data
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font1', 'fontatlas', 'hyperdrive', 'hyperdriveXML');
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font2', 'fontatlas', 'azo-fire', 'azoXML');
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font3', 'fontatlas', 'atari-sunset', 'atariXML');
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font4', 'fontatlas', 'topaz-fill', 'topazXML');

        const str = '()WTRPyxv^}{';

        this.add.bitmapText(0, 100, 'font1', str);
        this.add.bitmapText(0, 200, 'font2', str);
        this.add.bitmapText(0, 300, 'font3', str);
        this.add.bitmapText(0, 400, 'font4', str);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext-canvas ==========
let value = 0;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('desyrelPink', 'assets/fonts/bitmap/desyrel-pink.png', 'assets/fonts/bitmap/desyrel-pink.xml');
    }

    create ()
    {
        this.dynamic1 = this.add.bitmapText(0, 0, 'desyrel', 'hello world', 8);

        this.tweens.add({
            targets: this.dynamic1,
            duration: 2000,
            fontSize: 128,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.dynamic2 = this.add.bitmapText(0, 200, 'desyrelPink', 'hello world', 32);

        this.tweens.add({
            targets: this.dynamic2,
            duration: 2000,
            scaleX: 6,
            scaleY: 4,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    update ()
    {
        this.dynamic1.text = 'Value: ' + value.toFixed(2);
        this.dynamic2.text = 'Value: ' + value.toFixed(2);

        value += 0.01;
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext ==========
let value = 0;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('desyrel-pink', 'assets/fonts/bitmap/desyrel-pink.png', 'assets/fonts/bitmap/desyrel-pink.xml');
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.xml');
    }

    create ()
    {
        const b = this.add.bitmapText(0, 0, 'desyrel', 16.34);

        this.add.bitmapText(0, 200, 'desyrel-pink', 'Excepteur sint occaecat\ncupidatat non proident');
        this.add.bitmapText(0, 400, 'shortStack', 'Phaser BitmapText');
        this.dynamic = this.add.bitmapText(0, 500, 'desyrel', '');
    }

    update ()
    {
        this.dynamic.text = 'value: ' + value.toFixed(2);
        value += 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] change font size ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/gem.png', 'assets/fonts/bitmap/gem.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'atari', '', 16)
            .setOrigin(0.5)
            .setCenterAlign()
            .setInteractive();

        text.setText([
            'Phaser 3',
            'BitmapText',
            'Click to change size'
        ]);

        this.input.on('pointerup', function () {

            text.setFontSize(text.fontSize + 2);
            text.setOrigin(0.5);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] change font ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'atari', '', 38)
            .setInteractive()
            .setOrigin(0.5)
            .setCenterAlign();

        text.setText([
            'Phaser 3',
            'BitmapText',
            'Click to change Font'
        ]);

        const fonts = [ 'atari', 'desyrel', 'ice', 'gothic', 'hyper' ];
        let currentFont = 0;

        this.input.on(Phaser.Input.Events.POINTER_DOWN, function () {
            currentFont++;
            text.setFont(fonts[currentFont % fonts.length]);
        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] drop shadow ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(64, 64, 'ice', 'Drop Shadows', 128);

        text.setDropShadow(4, 4, 0x000000);

        const text2 = this.add.bitmapText(64, 264, 'ice', 'Drop Shadows', 128);

        text2.setDropShadow(4, 6, 0xff00ff, 0.7);

        const text3 = this.add.bitmapText(64, 464, 'ice', 'Drop Shadows', 128);

        text3.setDropShadow(0, 8, 0x000000, 0.2);
    }
}

const config = {
    type: Phaser.WEBGL,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] get bitmaptext bounds ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'ice', 'Phaser 3\nBitmap Text\nGet Bounds', 48, 1);

        text.setOrigin(0.5, 0.5);
        // text.setAngle(10);
        text.setScale(1.25);

        const bounds = text.getBounds();

        const debug = this.add.graphics();

        debug.lineStyle(1, 0x00ff00);
        debug.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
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


// ========== [game objects > bitmaptext > static] get text size multiline ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(32, 100, 'hyper', 'Arkanoid\nRevenge of Doh', 96);
        const graphics = this.add.graphics(0, 0);
        const bounds = text.getTextBounds();

        graphics.lineStyle(1, 0x00FF00, 1.0);
        graphics.strokeRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] get text size scaled ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.string = 'Phaser 3\nBitmapText\nScaling\nwith bounds';
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
    }

    create ()
    {

        this.text = this.add.bitmapText(0, 0, 'atari', this.string)
            .setFontSize(32);

        this.graphics = this.add.graphics({ x: 0, y: 0, lineStyle: { thickness: 1, color: 0xffff00, alpha: 1 } });

        this.tweens.add({
            targets: this.text,
            duration: 4000,
            scaleX: 2,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: this.text,
            duration: 2000,
            scaleY: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    update ()
    {
        this.text.setText(this.string + '\nScale X: ' + this.text.scaleX.toFixed(4));

        const bounds = this.text.getTextBounds();

        this.graphics.clear();
        this.graphics.strokeRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] get text size ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        this.graphics = this.add.graphics({ x: 0, y: 0, fillStyle: { color: 0xff00ff, alpha: 1 } });

        const text1 = this.add.bitmapText(0, 0, 'atari', 'Welcome!', 70);
        const text2 = this.add.bitmapText(0, 160, 'gothic', 'Welcome!', 40);
        const text3 = this.add.bitmapText(0, 300, 'hyper', 'Terminator 2', 128);

        this.bounds1 = text1.getTextBounds(true);
        this.bounds2 = text2.getTextBounds(true);
        this.bounds3 = text3.getTextBounds(true);
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.fillRect(this.bounds1.global.x, this.bounds1.global.y, this.bounds1.global.width, this.bounds1.global.height);
        this.graphics.fillRect(this.bounds2.global.x, this.bounds2.global.y, this.bounds2.global.width, this.bounds2.global.height);
        this.graphics.fillRect(this.bounds3.global.x, this.bounds3.global.y, this.bounds3.global.width, this.bounds3.global.height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] large-text ==========
var largeText = null;
var bunny = null;
var vx = 4;
var vy = 4;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.text('loremipsum', 'assets/text/loremipsum.txt');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        largeText = this.add.bitmapText(0, 0, 'desyrel', game.cache.text.get('loremipsum'));
        bunny = this.add.sprite(0, 0, 'bunny');
        bunny.originX = 0;
        bunny.originY = 0;
    }

    update ()
    {
        largeText.y -= 0.3;
        bunny.x += vx;
        bunny.y += vy;

        if (bunny.x + bunny.width > 1024)
        {
            vx *= -1;
            bunny.x = 1024 - bunny.width;
        }
        else if (bunny.x < 0)
        {
            bunny.x = 0;
            vx *= -1;
        }
        if (bunny.y + bunny.height > 768)
        {
            vy *= -1;
            bunny.y = 768 - bunny.height;
        }
        else if (bunny.y < 0)
        {
            bunny.y = 0;
            vy *= -1;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] max width change content ==========
let goodText, badText;
const message = "Look at this beautiful text!";

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel-pink', 'assets/fonts/bitmap/desyrel-pink.png', 'assets/fonts/bitmap/desyrel-pink.xml');
    }

    create ()
    {
        goodText = this.add.bitmapText(50, 50, 'desyrel-pink', '', 24);
        badText = this.add.bitmapText(50, 100, 'desyrel-pink', '', 24);
        badText.setMaxWidth(500);
    }

    update ()
    {
        for (const t of [goodText, badText]) {
            if (t.text.length < message.length) {
            const nextChar = message[t.text.length];
            t.setText(t.text + nextChar);
            // uncomment the next line to workaround the bug
            // t._bounds.maxWidth--;
          }
        }
    }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'phaser-example',
  scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] max width ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const text = "The sky above the port was the color of television, tuned to a dead channel. `It's not like I'm using,' Case heard someone say, as he shouldered his way through the crowd around the door of the Chat. `It's like my body's developed this massive drug deficiency.' It was a Sprawl voice and a Sprawl joke.";

        const b = this.add.bitmapText(0, 0, 'desyrel', text, 32).setMaxWidth(700);

        const g = this.add.graphics();

        this.tweens.add({
            targets: b,
            maxWidth: 400,
            ease: 'power1',
            duration: 5000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            repeatDelay: 1000,
            onUpdate: function ()
            {
                g.clear();
                g.fillStyle(0x00ff00, 1);
                g.fillRect(b.maxWidth, 0, 2, 600);
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] multi line alignment ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'atari', '', 40).setOrigin(0.5).setRightAlign();

        text.setText([
            'Atari 520 ST',
            'Atari 1040 STE',
            'Atari Falcon 030',
            'Atari Jaguar',
            'Atari Lynx'
        ]);

        // var graphics = this.add.graphics();

        // graphics.fillStyle(0xff0000, 0.5);

        // var bounds = text.getTextBounds();

        // graphics.fillRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);

        // graphics.fillRect(0, 0, bounds.lines.lengths[0], 40);
        // graphics.fillRect(0, 41, bounds.lines.lengths[1], 40);
        // graphics.fillRect(0, 82, bounds.lines.lengths[2], 40);
        // graphics.fillRect(0, 123, bounds.lines.lengths[3], 40);
        // graphics.fillRect(0, 164, bounds.lines.lengths[4], 40);
    }

    update ()
    {

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] multi line ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const dynamic1 = this.add.bitmapText(0, 0, 'desyrel', 'welcome to the jungle\nwe got fun and games');
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] origin and scale ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const text1 = this.add.bitmapText(400, 100, 'desyrel', 'Hello World', 70);

        text1.setOrigin(0.5);
        text1.setScale(1, 1);

        const text2 = this.add.bitmapText(400, 300, 'desyrel', 'Hello World', 70);

        text2.setOrigin(0.5);
        text2.setScale(0.5, 0.5);

        const text3 = this.add.bitmapText(400, 500, 'desyrel', 'Hello World', 70);

        text3.setOrigin(0.5);
        text3.setScale(0.25, 0.25);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] padding ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        //  Normal font
        this.load.bitmapFont('chiller', 'assets/fonts/bitmap/chiller.png', 'assets/fonts/bitmap/chiller.xml');

        //  Trimmed Atlas version
        this.load.atlas('fontatlas', 'assets/atlas/chiller.png', 'assets/atlas/chiller.json');
        this.load.xml('chillerXML', 'assets/fonts/bitmap/chiller.xml');
    }

    create ()
    {
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'chiller2', 'fontatlas', 'chiller.png', 'chillerXML');

        this.add.bitmapText(32, 64, 'chiller', '$ Lorem ipsum sit amet');

        //  The texture atlas version
        this.add.bitmapText(32, 64, 'chiller2', '$ Lorem ipsum sit amet');
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] text origin ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        const graphics = this.add.graphics({ x: 0, y: 0, fillStyle: { color: 0xff00ff, alpha: 0.6 }, lineStyle: { color: 0x00ff00 } });

        const text1 = this.add.bitmapText(400, 0, 'gothic', 'Phaser 3', 70).setOrigin(0);
        const text2 = this.add.bitmapText(400, 200, 'gothic', 'Phaser 3', 70).setOrigin(0.5);
        const text3 = this.add.bitmapText(400, 400, 'gothic', 'Phaser 3', 70).setOrigin(1);

        const bounds1 = text1.getTextBounds();
        const bounds2 = text2.getTextBounds();
        const bounds3 = text3.getTextBounds();

        graphics.lineBetween(400, 0, 400, 600);

        graphics.fillRect(bounds1.global.x, bounds1.global.y, bounds1.global.width, bounds1.global.height);
        graphics.fillRect(bounds2.global.x, bounds2.global.y, bounds2.global.width, bounds2.global.height);
        graphics.fillRect(bounds3.global.x, bounds3.global.y, bounds3.global.width, bounds3.global.height);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene:  [ Example ]
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] tinted text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const noTintText = this.add.bitmapText(64, 64, 'ice', 'Phaser III\nTinted Text', 128);
        const tintedText = this.add.bitmapText(64, 400, 'ice', 'Phaser III\nTinted Text', 128);

        tintedText.setTint(0xff00ff, 0xffff00, 0x00ff00, 0xff0000);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] width and height ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
    }

    create ()
    {
        this.string = 'Phaser 3\nBitmapText\nScaling\nwith bounds';

        this.text = this.add.bitmapText(0, 0, 'atari', this.string).setFontSize(32);

        this.graphics = this.add.graphics({ x: 0, y: 0, lineStyle: { thickness: 1, color: 0xffff00, alpha: 1 } });

        this.tweens.add({
            targets: this.text,
            duration: 4000,
            scaleX: 2,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: this.text,
            duration: 2000,
            scaleY: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    update ()
    {
        this.text.setText(this.string + '\nScale X: ' + this.text.scaleX.toFixed(4));
        this.graphics.clear();
        this.graphics.strokeRect(this.text.x, this.text.y, this.text.width, this.text.height);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] canvas text ==========
let controls;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const sf = 1 / 16;

        for (var i = 0; i < 16; i++)
        {
            this.add.dynamicBitmapText(200, 300, 'ice', 'Phaser 3', 128).setScrollFactor(sf * i);
        }

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.03,
            drag: 0.0005,
            maxSpeed: 0.5
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    roundPixels: true,
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] display callback index effect ==========
const rainbowColor = [0xFF5757, 0xE8A241, 0x97FF7F, 0x52BFFF, 0x995DE8];
let rainbowColorIdx = 0;
let rainbowColorOffset = 0;
let delay = 0;
let rainbowWave = 0;

let jiggleText;
let rainbowText;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        jiggleText = this.add.dynamicBitmapText(32, 100, 'desyrel', 'It\'s cold outside,\nthere\'s no kind of atmosphere', 64);

        rainbowText = this.add.dynamicBitmapText(32, 400, 'desyrel', 'HELLO WORLD', 96);

        jiggleText.setDisplayCallback(this.textCallback);

        rainbowText.setDisplayCallback(this.rainbowCallback);
    }

    update()
    {
        rainbowColorIdx = 0;

        if (delay++ === 6)
        {
            rainbowColorOffset = (rainbowColorOffset + 1) % (rainbowColor.length);
            delay = 0;
        }
    }

    rainbowCallback(data)
    {
        data.color = rainbowColor[(rainbowColorOffset + rainbowColorIdx) % rainbowColor.length];
        rainbowColorIdx = (rainbowColorIdx + 1) % (rainbowColor.length);
        data.y = Math.cos(rainbowWave + rainbowColorIdx) * 10;
        rainbowWave += 0.01;

        return data;
    }

    //  data = { color: color, index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }
    textCallback (data)
    {
        if (data.index >= 5 && data.index <= 8)
        {
            data.x = Phaser.Math.Between(data.x - 2, data.x + 2);
            data.y = Phaser.Math.Between(data.y - 4, data.y + 4);
        }

        return data;
    }

}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] display callback rotation effect ==========
var scale = { r: -Math.PI };
//  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        // var text = this.add.bitmapText(60, 200, 'hyper', 'Hello World!', 128);
        // var text = this.add.bitmapText(60, 200, 'atari', 'Hello\nWorld!', 128);
        const text = this.add.dynamicBitmapText(60, 60, 'gothic', 'Hello\nWorld!', 128);
        text.setDisplayCallback(this.textCallback);

        const text2 = this.add.dynamicBitmapText(560, 60, 'ice', 'Hello\nWorld!', 128);
        text2.setDisplayCallback(this.textCallback);

        const text3 = this.add.dynamicBitmapText(100, 460, 'hyper', 'Terminator', 200);
        text3.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: scale,
            duration: 2000,
            r: Math.PI,
            ease: 'Linear',
            repeat: -1
        });
    }

    textCallback (data)
    {
        data.rotation = scale.r;
        // data.rotation = Phaser.Math.Between(-0.02, 0.02);
        // data.rotation = 1.570;

        return data;
    }

}
const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] display callback scale effect ==========
const scale = { i: -64, x: 16, y: -16 };
//  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');

    }

    create ()
    {
        const text = this.add.dynamicBitmapText(60, 200, 'desyrel', 'Hello World!', 64);

        text.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: scale,
            duration: 1000,
            i: 64,
            x: -16,
            y: 16,
            ease: 'Linear',
            repeat: -1,
            yoyo: true
        });
    }

    textCallback (data)
    {
        data.y += scale.y * data.index;

        // if (data.index % 2)
        // {
        //     data.y += scale.x;
        // }
        // else
        // {
        //     data.y += scale.y;
        // }

        return data;
    }
}
const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);



// ========== [game objects > bitmaptext > dynamic] display callback wibble effect ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create()
    {
        var text = this.add.dynamicBitmapText(60, 200, 'desyrel', 'HELLO WORLD!', 64);

        text.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: text,
            duration: 2000,
            delay: 2000,
            scaleX: 2,
            scaleY: 2,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    //  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }
    textCallback (data)
    {
        data.x = Phaser.Math.Between(data.x - 2, data.x + 2);
        data.y = Phaser.Math.Between(data.y - 4, data.y + 4);

        return data;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] text follow path ==========
let t = 0;
let path;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        path = new Phaser.Curves.Path(1500, 500);

        path.lineTo(700, 500);
        path.splineTo([ 745, 256, 550, 145, 300, 250, 260, 450, 50, 500 ]);
        path.lineTo(-100, 500);

        const text = this.add.dynamicBitmapText(0, 0, 'desyrel', 'Phaser 3', 64);

        text.setDisplayCallback(this.positionOnPath);

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0xffffff, 1);

        path.draw(graphics, 128);
    }

    update()
    {
        t += 0.001;

        if (t >= (1 - 0.24))
        {
            t = 0;
        }
    }

    //  data = { color: color, index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY }
    positionOnPath (data)
    {
        var pathVector = path.getPoint(t + ((6 - data.index) * 0.04));

        if (pathVector)
        {
            data.x = pathVector.x;
            data.y = pathVector.y;
        }

        return data;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};


const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] tinted text ==========
let i = 0;
let hsv = [];

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        hsv = Phaser.Display.Color.HSVColorWheel();

        const tintedText = this.add.dynamicBitmapText(32, 64, 'ice', '- Phaser III -', 128);
        tintedText.setDisplayCallback(this.textCallback);
    }

    textCallback (data)
    {
        data.tint.topLeft = hsv[Math.floor(i)].color;
        data.tint.topRight = hsv[359 - Math.floor(i)].color;
        data.tint.bottomLeft = hsv[359 - Math.floor(i)].color;
        data.tint.bottomRight = hsv[Math.floor(i)].color;

        i += 0.05;

        if (i >= hsv.length)
        {
            i = 0;
        }

        return data;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > dynamic] vertical scroller ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.scroller;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('neuro', 'assets/pics/neuromancer.jpg');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const content = [
            "",
            "",
            "",
            "",
            "The sky above the port was the color of television, tuned to a dead channel.",
            "`It's not like I'm using,' Case heard someone say, as he shouldered his way ",
            "through the crowd around the door of the Chat. `It's like my body's developed",
            "this massive drug deficiency.' It was a Sprawl voice and a Sprawl joke.",
            "The Chatsubo was a bar for professional expatriates; you could drink there for",
            "a week and never hear two words in Japanese.",
            "",
            "Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray",
            "of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of",
            "East European steel and brown decay. Case found a place at the bar, between the",
            "unlikely tan on one of Lonny Zone's whores and the crisp naval uniform of a tall",
            "African whose cheekbones were ridged with precise rows of tribal scars. `Wage was",
            "in here early, with two joeboys,' Ratz said, shoving a draft across the bar with",
            "his good hand. `Maybe some business with you, Case?'",
            "",
            "Case shrugged. The girl to his right giggled and nudged him.",
            "The bartender's smile widened. His ugliness was the stuff of legend. In an age of",
            "affordable beauty, there was something heraldic about his lack of it. The antique",
            "arm whined as he reached for another mug.",
            "",
            "",
            "From Neuromancer by William Gibson"
        ];

        this.add.image(512, 0, 'neuro').setOrigin(0.5, 0);

        this.scroller = this.add.dynamicBitmapText(16, 600, 'desyrel', content, 24);
        this.scroller.setSize(1024, 300);
    }

    update (time, delta)
    {
        this.scroller.scrollY += 0.03 * delta;

        if (this.scroller.scrollY > 2100)
        {
            this.scroller.scrollY = 0;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    _backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text 1 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.value = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
    }

    create ()
    {
        var config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.bitmapText(0, 200, 'knighthawks', 'PHASER 3');

        this.dynamic.setScale(3);
    }

    update ()
    {
        this.dynamic.text = 'PHASER 3\nVER ' + this.value.toFixed(2);
        this.value += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text 2 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
        this.value = 0;
    }

    create ()
    {
        var config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.bitmapText(0, 200, 'knighthawks', 'PHASER 3');

        this.dynamic.setScale(3);
    }

    update ()
    {
        this.dynamic.text = 'VER ' + this.value.toFixed(2);
        this.value += 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text mega scroll ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('171', 'assets/fonts/retro/171.png');
        this.load.image('rain', 'assets/pics/shadow-of-the-beast2-karamoon.png');
        this.load.image('contra', 'assets/pics/contra2.png');
    }

    create ()
    {
        this.add.image(0, 0, 'rain').setOrigin(0).setScale(2);

        const config = {
            image: '171',
            width: 16,
            height: 18,
            chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ| 0123456789*#!@:.,\\?-+=^$£()\'',
            charsPerRow: 19,
            spacing: { x: 0, y: 1 }
        };

        this.cache.bitmapFont.add('171', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.scrollers = this.add.group();

        for (let i = 0; i < 20; i++)
        {
            const t = this.add.dynamicBitmapText(0, i * 40, '171', '                                 PHASER 3 IS IN THE HOUSE ... WELCOME TO THIS BITMAP TEXT SCROLLER DEMO, SHOWING OFF A NICE NEW FEATURE!!! AND WRAPP........');

            t.setSize(640, 18);

            t.setScale(2);

            this.scrollers.add(t);
        }

        this.add.image(640, 800, 'contra').setOrigin(0.5, 1).setScale(2);
    }

    update (time, delta)
    {
        this.scrollers.children.forEach(function (child, index) {

            child.scrollX += 2.5 + Math.sin((0.01 * index) * delta);

            if (child.scrollX > 2800)
            {
                child.scrollX = -200;
            }

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 640 * 2,
    height: 400 * 2,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] retro text scroll callback ==========
let s = {
    y: -32
};

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
        this.load.image('1984', 'assets/pics/1984-nocooper-space.png');
        this.load.image('contra', 'assets/pics/contra1.png');
    }

    create ()
    {
        this.add.image(0, 0, '1984').setOrigin(0).setScale(2);

        const config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.dynamicBitmapText(0, 100, 'knighthawks', '             PHASER 3 IS IN THE HOUSE');

        this.dynamic.setSize(320, 100);
        this.dynamic.setScale(2);
        this.dynamic.setDisplayCallback(this.textCallback);

        this.tweens.add({
            targets: s,
            duration: 500,
            y: 32,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.add.image(640, 400, 'contra').setOrigin(1).setScale(2);
    }

    //  data = { index: index, charCode: charCode, x: x, y: y, scaleX: scaleX, scaleY: scaleY, data: Object }
    textCallback (data)
    {
        data.y += 32 + s.y * Math.sin(data.index);

        return data;
    }


    update (time, delta)
    {
        this.dynamic.scrollX += 0.15 * delta;

        if (this.dynamic.scrollX > 1300)
        {
            this.dynamic.scrollX = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 640,
    height: 480,
    scene: Example
};

const game = new Phaser.Game(config);



// ========== [game objects > bitmaptext > retro font] retro text scroll ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
        this.load.image('rain', 'assets/pics/thalion-rain.png');
        this.load.image('contra', 'assets/pics/contra1.png');
    }

    create ()
    {
        this.add.image(0, 0, 'rain').setOrigin(0).setScale(4);

        const config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.dynamic = this.add.dynamicBitmapText(0, 0, 'knighthawks', '               PHASER 3 IS IN THE HOUSE');

        this.dynamic.setScale(4);

        this.tweens.add({
            targets: this.dynamic,
            duration: 4000,
            y: 175*4,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.add.image(1280, 800, 'contra').setOrigin(1).setScale(4);
    }

    update (time, delta)
    {
        this.dynamic.scrollX += 0.15 * delta;

        if (this.dynamic.scrollX > 1300)
        {
            this.dynamic.scrollX = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 1280,
    height: 800,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] scrolling retro text ==========
let i = 0;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('neuromancer', 'assets/pics/case.jpg');
        this.load.image('knighthawks', 'assets/fonts/retro/knighthawks-font.png');
    }

    create ()
    {
        var prose = [
            "The sky above the port was the color of television, tuned to a dead channel.",
            "'It's not like I'm using,' Case heard someone say, as he shouldered his way",
            "through the crowd around the door of the Chat. 'It's like my body's developed",
            "this massive drug deficiency.' It was a Sprawl voice and a Sprawl joke.",
            "The Chatsubo was a bar for professional expatriates; you could drink there for",
            "a week and never hear two words in Japanese.",
            "Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray",
            "of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of",
            "East European steel and brown decay. Case found a place at the bar, between the",
            "unlikely tan on one of Lonny Zone's whores and the crisp naval uniform of a tall",
            "African whose cheekbones were ridged with precise rows of tribal scars. 'Wage was",
            "in here early, with two joeboys,' Ratz said, shoving a draft across the bar with",
            "his good hand. 'Maybe some business with you, Case?'",
            "Case shrugged. The girl to his right giggled and nudged him.",
            "The bartender's smile widened. His ugliness was the stuff of legend. In an age of",
            "affordable beauty, there was something heraldic about his lack of it. The antique",
            "arm whined as he reached for another mug.",
            "   -----------   From Neuromancer by William Gibson                             "
        ];

        this.content = prose.join(' ').toUpperCase();

        var config = {
            image: 'knighthawks',
            width: 32,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET2,
            charsPerRow: 10
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        this.add.image(400, 300, 'neuromancer').setAlpha(0.3);

        this.dynamic = this.add.dynamicBitmapText(0, 190, 'knighthawks', '  ---------------------   ');
        this.dynamic.setScale(4);
    }

    update ()
    {
        this.dynamic.scrollX += 4;

        if (this.dynamic.scrollX >= 32)
        {
            //  Remove first character
            var current = this.dynamic.text.substr(1);

            //  Add next character from the string
            current = current.concat(this.content[i]);

            i++;

            if (i === this.content.length)
            {
                i = 0;
            }

            //  Set it
            this.dynamic.setText(current);

            //  Reset scroller
            this.dynamic.scrollX = this.dynamic.scrollX % 32;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > retro font] tinted retro text ==========
let i = 0;
let hsv = [];

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('knighthawks', 'assets/fonts/retro/knight3.png');
    }

    create ()
    {
        hsv = Phaser.Display.Color.HSVColorWheel();

        const config = {
            image: 'knighthawks',
            width: 31,
            height: 25,
            chars: Phaser.GameObjects.RetroFont.TEXT_SET6,
            charsPerRow: 10,
            spacing: { x: 1, y: 1 }
        };

        this.cache.bitmapFont.add('knighthawks', Phaser.GameObjects.RetroFont.Parse(this, config));

        const text = this.add.dynamicBitmapText(0, 300, 'knighthawks', 'PHASER 3').setScale(4);

        text.setDisplayCallback(this.textCallback);
    }

    textCallback (data)
    {
        data.tint.topLeft = hsv[Math.floor(i)].color;
        data.tint.topRight = hsv[359 - Math.floor(i)].color;
        data.tint.bottomLeft = hsv[359 - Math.floor(i)].color;
        data.tint.bottomRight = hsv[Math.floor(i)].color;

        i += 0.1;

        if (i >= hsv.length)
        {
            i = 0;
        }

        return data;
    }

}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext blend mode ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('z2', 'assets/pics/zero-two.png');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        this.add.image(400, 300, 'z2');

        const text = this.add.bitmapText(64, 200, 'ice', 'Zero Two', 32);

        text.setBlendMode(Phaser.BlendModes.ADD);

        this.tweens.add({
            targets: text,
            duration: 4000,
            scaleX: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: text,
            duration: 3000,
            scaleY: 8,
            ease: 'Cubic.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext origin and scale ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(0, 0, 'ice', 'Phaser 3\nBitmap Text\nOrigin and Scale', 48, 1);

        text.setOrigin(0.5, 0.5);
        text.setPosition(400, 300);
        text.setScale(-2, 2);

        const bounds = text.getTextBounds();

        const debug = this.add.graphics();

        debug.lineStyle(1, 0x00ff00);
        debug.strokeRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);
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


// ========== [game objects > bitmaptext > static] bitmaptext rotation ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        let i = 0;
        const films = [ 'Aliens', 'Terminator', 'Star Wars', 'The Thing', 'Red Dawn', 'Commando', 'Terminator 2', 'Robocop', 'Batman', 'Street Fighter', 'Back to the Future' ];

        const text = this.add.bitmapText(400, 300, 'ice', films[i], 96).setOrigin(0.5);

        this.tweens.add({
            targets: text,
            duration: 2000,
            angle: 360,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.input.on('pointerdown', function () {

            i++;

            if (i === films.length)
            {
                i = 0;
            }

            text.setText(films[i]);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);



// ========== [game objects > bitmaptext > static] bitmaptext scale ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(100, 100, 'ice', 'Terminator', 32);

        this.tweens.add({
            targets: text,
            duration: 4000,
            scaleX: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: text,
            duration: 3000,
            scaleY: 8,
            ease: 'Cubic.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext-atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('fontatlas', 'assets/atlas/bitmap-fonts-debug.png', 'assets/atlas/bitmap-fonts.json');

        //  The XML data for the fonts in the atlas
        this.load.xml('atariXML', 'assets/fonts/bitmap/atari-sunset.xml');
        this.load.xml('azoXML', 'assets/fonts/bitmap/azo-fire.xml');
        this.load.xml('hyperdriveXML', 'assets/fonts/bitmap/hyperdrive.xml');
        this.load.xml('topazXML', 'assets/fonts/bitmap/topaz-fill.xml');
    }

    create ()
    {
        //  Create a new Bitmap Text in the Cache from the given atlas frame and XML data
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font1', 'fontatlas', 'hyperdrive', 'hyperdriveXML');
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font2', 'fontatlas', 'azo-fire', 'azoXML');
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font3', 'fontatlas', 'atari-sunset', 'atariXML');
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'font4', 'fontatlas', 'topaz-fill', 'topazXML');

        const str = '()WTRPyxv^}{';

        this.add.bitmapText(0, 100, 'font1', str);
        this.add.bitmapText(0, 200, 'font2', str);
        this.add.bitmapText(0, 300, 'font3', str);
        this.add.bitmapText(0, 400, 'font4', str);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext-canvas ==========
let value = 0;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('desyrelPink', 'assets/fonts/bitmap/desyrel-pink.png', 'assets/fonts/bitmap/desyrel-pink.xml');
    }

    create ()
    {
        this.dynamic1 = this.add.bitmapText(0, 0, 'desyrel', 'hello world', 8);

        this.tweens.add({
            targets: this.dynamic1,
            duration: 2000,
            fontSize: 128,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.dynamic2 = this.add.bitmapText(0, 200, 'desyrelPink', 'hello world', 32);

        this.tweens.add({
            targets: this.dynamic2,
            duration: 2000,
            scaleX: 6,
            scaleY: 4,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    update ()
    {
        this.dynamic1.text = 'Value: ' + value.toFixed(2);
        this.dynamic2.text = 'Value: ' + value.toFixed(2);

        value += 0.01;
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] bitmaptext ==========
let value = 0;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('desyrel-pink', 'assets/fonts/bitmap/desyrel-pink.png', 'assets/fonts/bitmap/desyrel-pink.xml');
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.xml');
    }

    create ()
    {
        const b = this.add.bitmapText(0, 0, 'desyrel', 16.34);

        this.add.bitmapText(0, 200, 'desyrel-pink', 'Excepteur sint occaecat\ncupidatat non proident');
        this.add.bitmapText(0, 400, 'shortStack', 'Phaser BitmapText');
        this.dynamic = this.add.bitmapText(0, 500, 'desyrel', '');
    }

    update ()
    {
        this.dynamic.text = 'value: ' + value.toFixed(2);
        value += 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] change font size ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/gem.png', 'assets/fonts/bitmap/gem.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'atari', '', 16)
            .setOrigin(0.5)
            .setCenterAlign()
            .setInteractive();

        text.setText([
            'Phaser 3',
            'BitmapText',
            'Click to change size'
        ]);

        this.input.on('pointerup', function () {

            text.setFontSize(text.fontSize + 2);
            text.setOrigin(0.5);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] change font ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'atari', '', 38)
            .setInteractive()
            .setOrigin(0.5)
            .setCenterAlign();

        text.setText([
            'Phaser 3',
            'BitmapText',
            'Click to change Font'
        ]);

        const fonts = [ 'atari', 'desyrel', 'ice', 'gothic', 'hyper' ];
        let currentFont = 0;

        this.input.on(Phaser.Input.Events.POINTER_DOWN, function () {
            currentFont++;
            text.setFont(fonts[currentFont % fonts.length]);
        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] drop shadow ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(64, 64, 'ice', 'Drop Shadows', 128);

        text.setDropShadow(4, 4, 0x000000);

        const text2 = this.add.bitmapText(64, 264, 'ice', 'Drop Shadows', 128);

        text2.setDropShadow(4, 6, 0xff00ff, 0.7);

        const text3 = this.add.bitmapText(64, 464, 'ice', 'Drop Shadows', 128);

        text3.setDropShadow(0, 8, 0x000000, 0.2);
    }
}

const config = {
    type: Phaser.WEBGL,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] get bitmaptext bounds ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'ice', 'Phaser 3\nBitmap Text\nGet Bounds', 48, 1);

        text.setOrigin(0.5, 0.5);
        // text.setAngle(10);
        text.setScale(1.25);

        const bounds = text.getBounds();

        const debug = this.add.graphics();

        debug.lineStyle(1, 0x00ff00);
        debug.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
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


// ========== [game objects > bitmaptext > static] get text size multiline ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(32, 100, 'hyper', 'Arkanoid\nRevenge of Doh', 96);
        const graphics = this.add.graphics(0, 0);
        const bounds = text.getTextBounds();

        graphics.lineStyle(1, 0x00FF00, 1.0);
        graphics.strokeRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] get text size scaled ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
        this.string = 'Phaser 3\nBitmapText\nScaling\nwith bounds';
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
    }

    create ()
    {

        this.text = this.add.bitmapText(0, 0, 'atari', this.string)
            .setFontSize(32);

        this.graphics = this.add.graphics({ x: 0, y: 0, lineStyle: { thickness: 1, color: 0xffff00, alpha: 1 } });

        this.tweens.add({
            targets: this.text,
            duration: 4000,
            scaleX: 2,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: this.text,
            duration: 2000,
            scaleY: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    update ()
    {
        this.text.setText(this.string + '\nScale X: ' + this.text.scaleX.toFixed(4));

        const bounds = this.text.getTextBounds();

        this.graphics.clear();
        this.graphics.strokeRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] get text size ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        this.graphics = this.add.graphics({ x: 0, y: 0, fillStyle: { color: 0xff00ff, alpha: 1 } });

        const text1 = this.add.bitmapText(0, 0, 'atari', 'Welcome!', 70);
        const text2 = this.add.bitmapText(0, 160, 'gothic', 'Welcome!', 40);
        const text3 = this.add.bitmapText(0, 300, 'hyper', 'Terminator 2', 128);

        this.bounds1 = text1.getTextBounds(true);
        this.bounds2 = text2.getTextBounds(true);
        this.bounds3 = text3.getTextBounds(true);
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.fillRect(this.bounds1.global.x, this.bounds1.global.y, this.bounds1.global.width, this.bounds1.global.height);
        this.graphics.fillRect(this.bounds2.global.x, this.bounds2.global.y, this.bounds2.global.width, this.bounds2.global.height);
        this.graphics.fillRect(this.bounds3.global.x, this.bounds3.global.y, this.bounds3.global.width, this.bounds3.global.height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] large-text ==========
var largeText = null;
var bunny = null;
var vx = 4;
var vy = 4;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.text('loremipsum', 'assets/text/loremipsum.txt');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        largeText = this.add.bitmapText(0, 0, 'desyrel', game.cache.text.get('loremipsum'));
        bunny = this.add.sprite(0, 0, 'bunny');
        bunny.originX = 0;
        bunny.originY = 0;
    }

    update ()
    {
        largeText.y -= 0.3;
        bunny.x += vx;
        bunny.y += vy;

        if (bunny.x + bunny.width > 1024)
        {
            vx *= -1;
            bunny.x = 1024 - bunny.width;
        }
        else if (bunny.x < 0)
        {
            bunny.x = 0;
            vx *= -1;
        }
        if (bunny.y + bunny.height > 768)
        {
            vy *= -1;
            bunny.y = 768 - bunny.height;
        }
        else if (bunny.y < 0)
        {
            bunny.y = 0;
            vy *= -1;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] max width change content ==========
let goodText, badText;
const message = "Look at this beautiful text!";

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel-pink', 'assets/fonts/bitmap/desyrel-pink.png', 'assets/fonts/bitmap/desyrel-pink.xml');
    }

    create ()
    {
        goodText = this.add.bitmapText(50, 50, 'desyrel-pink', '', 24);
        badText = this.add.bitmapText(50, 100, 'desyrel-pink', '', 24);
        badText.setMaxWidth(500);
    }

    update ()
    {
        for (const t of [goodText, badText]) {
            if (t.text.length < message.length) {
            const nextChar = message[t.text.length];
            t.setText(t.text + nextChar);
            // uncomment the next line to workaround the bug
            // t._bounds.maxWidth--;
          }
        }
    }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'phaser-example',
  scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] max width ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const text = "The sky above the port was the color of television, tuned to a dead channel. `It's not like I'm using,' Case heard someone say, as he shouldered his way through the crowd around the door of the Chat. `It's like my body's developed this massive drug deficiency.' It was a Sprawl voice and a Sprawl joke.";

        const b = this.add.bitmapText(0, 0, 'desyrel', text, 32).setMaxWidth(700);

        const g = this.add.graphics();

        this.tweens.add({
            targets: b,
            maxWidth: 400,
            ease: 'power1',
            duration: 5000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            repeatDelay: 1000,
            onUpdate: function ()
            {
                g.clear();
                g.fillStyle(0x00ff00, 1);
                g.fillRect(b.maxWidth, 0, 2, 600);
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] multi line alignment ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
    }

    create ()
    {
        const text = this.add.bitmapText(400, 300, 'atari', '', 40).setOrigin(0.5).setRightAlign();

        text.setText([
            'Atari 520 ST',
            'Atari 1040 STE',
            'Atari Falcon 030',
            'Atari Jaguar',
            'Atari Lynx'
        ]);

        // var graphics = this.add.graphics();

        // graphics.fillStyle(0xff0000, 0.5);

        // var bounds = text.getTextBounds();

        // graphics.fillRect(bounds.global.x, bounds.global.y, bounds.global.width, bounds.global.height);

        // graphics.fillRect(0, 0, bounds.lines.lengths[0], 40);
        // graphics.fillRect(0, 41, bounds.lines.lengths[1], 40);
        // graphics.fillRect(0, 82, bounds.lines.lengths[2], 40);
        // graphics.fillRect(0, 123, bounds.lines.lengths[3], 40);
        // graphics.fillRect(0, 164, bounds.lines.lengths[4], 40);
    }

    update ()
    {

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] multi line ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const dynamic1 = this.add.bitmapText(0, 0, 'desyrel', 'welcome to the jungle\nwe got fun and games');
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] origin and scale ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        const text1 = this.add.bitmapText(400, 100, 'desyrel', 'Hello World', 70);

        text1.setOrigin(0.5);
        text1.setScale(1, 1);

        const text2 = this.add.bitmapText(400, 300, 'desyrel', 'Hello World', 70);

        text2.setOrigin(0.5);
        text2.setScale(0.5, 0.5);

        const text3 = this.add.bitmapText(400, 500, 'desyrel', 'Hello World', 70);

        text3.setOrigin(0.5);
        text3.setScale(0.25, 0.25);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] padding ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        //  Normal font
        this.load.bitmapFont('chiller', 'assets/fonts/bitmap/chiller.png', 'assets/fonts/bitmap/chiller.xml');

        //  Trimmed Atlas version
        this.load.atlas('fontatlas', 'assets/atlas/chiller.png', 'assets/atlas/chiller.json');
        this.load.xml('chillerXML', 'assets/fonts/bitmap/chiller.xml');
    }

    create ()
    {
        Phaser.GameObjects.BitmapText.ParseFromAtlas(this, 'chiller2', 'fontatlas', 'chiller.png', 'chillerXML');

        this.add.bitmapText(32, 64, 'chiller', '$ Lorem ipsum sit amet');

        //  The texture atlas version
        this.add.bitmapText(32, 64, 'chiller2', '$ Lorem ipsum sit amet');
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] text origin ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('gothic', 'assets/fonts/bitmap/gothic.png', 'assets/fonts/bitmap/gothic.xml');
        this.load.bitmapFont('hyper', 'assets/fonts/bitmap/hyperdrive.png', 'assets/fonts/bitmap/hyperdrive.xml');
    }

    create ()
    {
        const graphics = this.add.graphics({ x: 0, y: 0, fillStyle: { color: 0xff00ff, alpha: 0.6 }, lineStyle: { color: 0x00ff00 } });

        const text1 = this.add.bitmapText(400, 0, 'gothic', 'Phaser 3', 70).setOrigin(0);
        const text2 = this.add.bitmapText(400, 200, 'gothic', 'Phaser 3', 70).setOrigin(0.5);
        const text3 = this.add.bitmapText(400, 400, 'gothic', 'Phaser 3', 70).setOrigin(1);

        const bounds1 = text1.getTextBounds();
        const bounds2 = text2.getTextBounds();
        const bounds3 = text3.getTextBounds();

        graphics.lineBetween(400, 0, 400, 600);

        graphics.fillRect(bounds1.global.x, bounds1.global.y, bounds1.global.width, bounds1.global.height);
        graphics.fillRect(bounds2.global.x, bounds2.global.y, bounds2.global.width, bounds2.global.height);
        graphics.fillRect(bounds3.global.x, bounds3.global.y, bounds3.global.width, bounds3.global.height);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene:  [ Example ]
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] tinted text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('ice', 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        const noTintText = this.add.bitmapText(64, 64, 'ice', 'Phaser III\nTinted Text', 128);
        const tintedText = this.add.bitmapText(64, 400, 'ice', 'Phaser III\nTinted Text', 128);

        tintedText.setTint(0xff00ff, 0xffff00, 0x00ff00, 0xff0000);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > bitmaptext > static] width and height ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('atari', 'assets/fonts/bitmap/atari-smooth.png', 'assets/fonts/bitmap/atari-smooth.xml');
    }

    create ()
    {
        this.string = 'Phaser 3\nBitmapText\nScaling\nwith bounds';

        this.text = this.add.bitmapText(0, 0, 'atari', this.string).setFontSize(32);

        this.graphics = this.add.graphics({ x: 0, y: 0, lineStyle: { thickness: 1, color: 0xffff00, alpha: 1 } });

        this.tweens.add({
            targets: this.text,
            duration: 4000,
            scaleX: 2,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });

        this.tweens.add({
            targets: this.text,
            duration: 2000,
            scaleY: 4,
            ease: 'Quad.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    update ()
    {
        this.text.setText(this.string + '\nScale X: ' + this.text.scaleX.toFixed(4));
        this.graphics.clear();
        this.graphics.strokeRect(this.text.x, this.text.y, this.text.width, this.text.height);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};


const game = new Phaser.Game(config);


