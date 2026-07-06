// ========== [game objects > blitter] benchmark test 1 ==========

let total;
let blitter;
let text;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        total = 250;
        blitter = this.add.blitter(0, 0, 'atlas', 'chunk');
        text = this.add.text(10, 10, 'Total: 250', { font: '64px Courier', fill: '#00ff00' });

        for (var i = 0; i < 250; ++i)
        {
            blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(0, 764));
        }
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 250; ++i)
            {
                blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(0, 764));
            }

            total += 250;

            text.setText('Total: ' + total);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] benchmark test 2 ==========
let total;
let blitter;
let text;
let frames = [];

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/atlas/isoblocks.png', 'assets/atlas/isoblocks.json');
    }

    create ()
    {
        frames = this.textures.get('blocks').getFrameNames();

        total = 230;
        blitter = this.add.blitter(0, 0, 'blocks', 'block-000');
        text = this.add.text(10, 0, 'Total: 230', { font: '16px Courier', fill: '#00ff00' });

        for (var i = 0; i < 230; i++)
        {
            blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(16, 760), frames[i]);
        }
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 230; i++)
            {
                blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(16, 760), frames[i]);
            }

            total += 230;

            text.setText('Total: ' + total);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    batchSize: 8000,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] benchmark test 3 ==========
let blitter;
let gravity = 0.5;
let idx = 1;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/tests/fruit/veg.png', 'assets/tests/fruit/veg.json');
        this.numbers = [];
        this.iter = 0;
    }

    launch () {
        let frame = 'veg01';
        idx++;

        if (idx === 38)
        {
            idx = 1;
        }

        if (idx < 10)
        {
            frame = 'veg0' + idx.toString();
        }
        else
        {
            frame = 'veg' + idx.toString();
        }

        const bob = blitter.create(0, 0, frame);

        bob.data.vx = Math.random() * 10;
        bob.data.vy = Math.random() * 10;
        bob.data.bounce = 0.8 + (Math.random() * 0.3);
    }

    create ()
    {
        this.numbers.push(this.add.image(32 + 0 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 1 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 2 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 3 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 4 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 5 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 6 * 50, 742, 'atlas', '0'));

        blitter = this.add.blitter(0, 0, 'atlas');

        for (var i = 0; i < 100; ++i)
        {
            this.launch();
        }

        this.updateDigits();
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 250; ++i)
            {
                this.launch();
            }

            this.updateDigits();
        }

        for (var index = 0, length = blitter.children.list.length; index < length; ++index)
        {
            var bob = blitter.children.list[index];

            bob.data.vy += gravity;

            bob.y += bob.data.vy;
            bob.x += bob.data.vx;

            if (bob.x > 1024)
            {
                bob.x = 1024;
                bob.data.vx *= -bob.data.bounce;
            }
            else if (bob.x < 0)
            {
                bob.x = 0;
                bob.data.vx *= -bob.data.bounce;
            }

            if (bob.y > 684)
            {
                bob.y = 684;
                bob.data.vy *= -bob.data.bounce;
            }
        }

        // this.cameras.main.scrollX = Math.sin(this.iter) * 200;
        // this.iter += 0.01;
    }

    updateDigits ()
    {
        const len = Phaser.Utils.String.Pad(blitter.children.list.length.toString(), 7, '0', 1);

        this.numbers[0].setFrame(len[0]);
        this.numbers[1].setFrame(len[1]);
        this.numbers[2].setFrame(len[2]);
        this.numbers[3].setFrame(len[3]);
        this.numbers[4].setFrame(len[4]);
        this.numbers[5].setFrame(len[5]);
        this.numbers[6].setFrame(len[6]);
    }

}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] blitter alpha ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'atari');

        //  Change the alpha of each Bob as its created

        blitter.create(0, 0).setAlpha(1);

        blitter.create(200, 50).setAlpha(0.8);

        blitter.create(400, 100).setAlpha(0.5);

        blitter.create(600, 150).setAlpha(0.2);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] blitter camera test canvas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('bobs', 'assets/sprites/bobs-by-cleathley.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'bobs');

        //  Create a load of bobs aligned in a grid
        for (let y = 0; y < 30; y++)
        {
            for (let x = 0; x < 30; x++)
            {
                blitter.create(x * 32, y * 32, Phaser.Math.Between(0, 399));
            }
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
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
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
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] blitter camera test ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('bobs', 'assets/sprites/bobs-by-cleathley.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'bobs');

        //  Create a load of bobs aligned in a grid
        for (let y = 0; y < 100; y++)
        {
            for (let x = 0; x < 100; x++)
            {
                blitter.create(x * 32, y * 32, Phaser.Math.Between(0, 399));
            }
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
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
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


// ========== [game objects > blitter] blitter global alpha ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'atari');

        blitter.setAlpha(0.5);

        blitter.create(0, 0);

        blitter.create(200, 50).setAlpha(0.5);

        blitter.create(400, 100);

        blitter.create(600, 150);
    }

    update ()
    {

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] bob frame object ==========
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
        const blitter = this.add.blitter(100, 200, 'atlas');

        const frameAtari = this.textures.getFrame('atlas', 'atari400');
        const frameBunny = this.textures.getFrame('atlas', 'bunny');
        const frameCokecan = this.textures.getFrame('atlas', 'cokecan');
        const frameFloppy = this.textures.getFrame('atlas', 'copy-that-floppy');
        const frameHotdog = this.textures.getFrame('atlas', 'hotdog');

        blitter.create(0, 0, frameAtari);
        blitter.create(100, 0, frameBunny);
        blitter.create(200, 0, frameCokecan);
        blitter.create(300, 0, frameFloppy);
        blitter.create(400, 0, frameHotdog);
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


// ========== [game objects > blitter] bobs using a multi atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.multiatlas('megaset', 'assets/loader-tests/texture-packer-multi-atlas.json', 'assets/loader-tests/');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'megaset');

        //  Create some bobs, all using different frames from the same atlas texture.
        //  Note that the x/y coordinates are relative to the blitter position.

        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 1024);
            const y = Phaser.Math.Between(0, 768);

            blitter.create(x, y, frames[i]);
        }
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


// ========== [game objects > blitter] canvas benchmark 1 ==========

let blitter;
let gravity = 0.5;
let idx = 1;
let frame = 'veg01';
let numbers = [];
let iter = 0;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/tests/fruit/veg.png', 'assets/tests/fruit/veg.json');
    }

    create ()
    {
        numbers.push(this.add.image(32 + 0 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 1 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 2 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 3 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 4 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 5 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 6 * 50, 742, 'atlas', '0'));

        blitter = this.add.blitter(0, 0, 'atlas');

        for (var i = 0; i < 50; ++i)
        {
            this.launch();
        }

        this.updateDigits();
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 50; ++i)
            {
                this.launch();
            }

            this.updateDigits();
        }

        for (var index = 0, length = blitter.children.list.length; index < length; ++index)
        {
            var bob = blitter.children.list[index];

            bob.data.vy += gravity;

            bob.y += bob.data.vy;
            bob.x += bob.data.vx;

            if (bob.x > 1024)
            {
                bob.x = 1024;
                bob.data.vx *= -bob.data.bounce;
            }
            else if (bob.x < 0)
            {
                bob.x = 0;
                bob.data.vx *= -bob.data.bounce;
            }

            if (bob.y > 684)
            {
                bob.y = 684;
                bob.data.vy *= -bob.data.bounce;
            }
        }

        // this.cameras.main.scrollX = Math.sin(iter) * 200;
        // iter += 0.01;
    }

    launch ()
    {
        idx++;

        if (idx === 38)
        {
            idx = 1;
        }

        if (idx < 10)
        {
            frame = 'veg0' + idx.toString();
        }
        else
        {
            frame = 'veg' + idx.toString();
        }

        var bob = blitter.create(0, 0, frame);

        bob.data.vx = Math.random() * 10;
        bob.data.vy = Math.random() * 10;
        bob.data.bounce = 0.8 + (Math.random() * 0.3);
    }

    updateDigits ()
    {
        var len = Phaser.Utils.String.Pad(blitter.children.list.length.toString(), 7, '0', 1);

        numbers[0].setFrame(len[0]);
        numbers[1].setFrame(len[1]);
        numbers[2].setFrame(len[2]);
        numbers[3].setFrame(len[3]);
        numbers[4].setFrame(len[4]);
        numbers[5].setFrame(len[5]);
        numbers[6].setFrame(len[6]);
    }

}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] create from callback ==========
class Example extends Phaser.Scene
{
    t = 16;
    i = 0;
    y = 0;
    x = 0;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ball', 'assets/demoscene/blue_ball.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'ball');

        blitter.createFromCallback(this.placeBob.bind(this), this.t * 7);
    }

    placeBob (bob)
    {
        if (this.i % 16 === 0)
        {
            this.x += 96;
            this.y = 0;
        }

        this.y += 32;

        bob.x = this.x + (Math.sin(this.y) * 16);
        bob.y = this.y;

        this.i++;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] multiple atlas frame bobs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        const blitter = this.add.blitter(100, 200, 'atlas');

        //  Create some bobs, all using different frames from the same atlas texture.
        //  Note that the x/y coordinates are relative to the blitter position.

        blitter.create(0, 0, 'atari400');
        blitter.create(100, 0, 'bunny').setFlipX();
        blitter.create(200, 0, 'cokecan');
        blitter.create(300, 0, 'copy-that-floppy');
        blitter.create(400, 0, 'hotdog');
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


// ========== [game objects > blitter] multiple bobs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('atari', 'assets/sprites/atari130xe.png');

    }

    create ()
    {

        const blitter = this.add.blitter(0, 0, 'atari');

        blitter.create(0, 0);
        blitter.create(200, 50);
        blitter.create(400, 100);
        blitter.create(600, 150);

    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] single atlas frame bob ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');

    }

    create ()
    {

        const blitter = this.add.blitter(0, 0, 'atlas', 'hotdog');

        const bob = blitter.create(100, 100);

    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] single image bob ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'atari');

        const bob = blitter.create(100, 100);

        console.log(blitter.children);
        console.log(blitter.getRenderList());
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] tween test 1 ==========
class Example extends Phaser.Scene
{
    numbers = [];
    frame = 'veg01';
    idx = 1;
    blitter;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/tests/fruit/veg.png', 'assets/tests/fruit/veg.json');
    }

    create ()
    {
        this.numbers.push(this.add.image(32 + 0 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 1 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 2 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 3 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 4 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 5 * 50, 742, 'atlas', '0'));

        this.blitter = this.add.blitter(0, 0, 'atlas');

        for (let i = 0; i < 32; i++)
        {
            this.launch(i);
        }
        
        this.updateDigits();
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (let i = 0; i < 32; i++)
            {
                this.launch(i);
            }

            this.updateDigits();
        }
    }

    launch (i)
    {
        this.idx++;

        if (this.idx === 38)
        {
            this.idx = 1;
        }

        if (this.idx < 10)
        {
            this.frame = `veg0${this.idx.toString()}`;
        }
        else
        {
            this.frame = `veg${this.idx.toString()}`;
        }

        const bob = this.blitter.create(i * 32, 0, this.frame);

        this.tweens.add({
            targets: bob,
            duration: 2000,
            y: 650,
            delay: Math.random() * 2,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    updateDigits ()
    {
        const len = Phaser.Utils.String.Pad(this.blitter.children.list.length.toString(), 6, '0', 1);

        this.numbers[0].setFrame(len[0]);
        this.numbers[1].setFrame(len[1]);
        this.numbers[2].setFrame(len[2]);
        this.numbers[3].setFrame(len[3]);
        this.numbers[4].setFrame(len[4]);
        this.numbers[5].setFrame(len[5]);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] twist scroller ==========


const fNoop =  0, // No effect
fSin1 =  1, // Sine 1
fSin2 =  2, // Sine 2
fBce1 =  3, // Bounce 1
fBce2 =  4, // Bounce 2
fRot1 =  5, // Rotate slow
fRot2 =  6, // Rotate quick
fCyld =  7, // Cylinder
fTria =  8, // Triangle
fGrow =  9; // Pack/Unpack

const colrY =  0, // Yellow
colrB =  1, // Blue
colrP =  2, // Purple
flgDE =  3, // Germany
flgFR =  4, // France
flgBE =  5, // Belgium
flgGB =  6, // Great-Britain
flgSE =  7, // Sweden
flgNL =  8, // Netherlands
flgSC =  9, // Scotland
flgES = 10, // Spain
flgAU = 11, // Australia
flgPT = 12, // Portugal
flgCH = 13, // Switzerland
flgLU = 14; // Luxembourg

// Scrolltext
let text = [
[fNoop, colrY, 0, 'phaser 3'],
[fSin1, colrB, 0, 'phaser 3'],
[fSin2, colrP, 0, 'phaser 3'],
[fBce1, colrY, 0, 'phaser 3'],
[fBce2, colrB, 0, 'phaser 3'],
[fRot1, colrP, 0, 'phaser 3'],
[fRot2, colrY, 0, 'phaser 3'],
[fCyld, colrB, 0, 'phaser 3'],
[fTria, colrP, 0, 'phaser 3'],
[fGrow, colrY, 0, 'phaser 3'],

[fSin1, colrB, 0, 'ohhh the new blitter object'],
[fRot1, colrY, 0, 'can do some really cool stuff'],
[fBce1, colrP, 0, 'don\'t you think so?'],
[fCyld, colrY, 0, 'Let\'s do the twist again!'],
[fTria, colrB, 0, 'A demo masterminded by Alien.'],
[fSin2, colrP, 0, 'Would you like to see some more bobs? Ok:'],
[fRot2, colrY, 0, '# ## ### ######'],
[fGrow, colrP, 0, 'You just saw 384 masked 3-bitplane bobs per VBL...'],
[fRot1, colrY, 0, 'Anyway, let\'s have some greetings now.'],
[fTria, colrP, 0, 'First the megagreetings. They go to:'],
[fTria, flgDE, 0, 'Delta Force'],
[fGrow, flgFR, 0, 'Legacy'],
[fGrow, flgFR, 0, 'Overlanders'],
[fCyld, flgFR, 0, 'Poltergeist'],
[fSin2, flgDE, 0, 'TEX'],
[fGrow, flgFR, 1, 'Vegetables.'],
[fNoop, colrB, 0, 'Normal greetings go to:'],
[fNoop, flgFR, 0, '1984    ABCS 85'],
[fTria, flgDE, 0, 'ACF'],
[fTria, flgFR, 0, 'Mathias Agopian'],
[fRot1, flgFR, 0, 'Alcatraz'],
[fSin1, flgDE, 0, 'BMT'],
[fSin1, flgFR, 0, 'DNT Crew'],
[fGrow, flgBE, 1, 'Dr. Satan'],
[fNoop, flgGB, 0, 'Dynamic Duo'],
[fCyld, flgSE, 0, 'Electra'],
[fTria, flgGB, 0, 'Electronic Images'],
[fSin2, flgFR, 0, 'Equinox'],
[fGrow, flgNL, 0, 'Eternal'],
[fRot2, flgSC, 0, 'Fingerbobs'],
[fBce2, flgSE, 0, 'Flexible Front'],
[fBce2, flgNL, 0, 'Galtan 6'],
[fBce1, flgFR, 0, 'Laurent Z.'],
[fBce1, flgBE, 0, 'Lem and Nic'],
[fTria, flgFR, 0, 'Mad Vision'],
[fGrow, flgFR, 0, 'MCoder'],
[fRot2, flgFR, 0, 'Naos'],
[fBce2, flgGB, 0, 'Neil of Cor Blimey'],
[fCyld, flgDE, 0, 'Newline'],
[fCyld, flgFR, 0, 'Next    NGC'],
[fBce1, flgSE, 0, 'Omega    Phalanx'],
[fBce1, flgFR, 0, 'Prism    Quartex'],
[fGrow, flgES, 1, 'Red Devil'],
[fNoop, flgDE, 0, 'The Respectables'],
[fSin1, flgGB, 0, 'Ripped Off'],
[fRot2, flgAU, 0, 'Sewer Software'],
[fTria, flgFR, 0, 'Silents'],
[fBce1, flgPT, 0, 'Paulo Simoes'],
[fCyld, flgCH, 0, 'Spreadpoint'],
[fNoop, flgFR, 0, 'ST Magazine'],
[fNoop, flgNL, 0, 'ST News'],
[fNoop, flgDE, 0, 'Sven Meyer'],
[fBce2, flgSE, 0, 'Sync'],
[fBce1, flgSE, 0, 'TCB'],
[fGrow, flgCH, 0, 'TDA'],
[fGrow, flgGB, 0, 'TLB'],
[fGrow, flgDE, 0, 'TNT-Crew'],
[fSin2, flgDE, 0, 'TOS Magazin'],
[fSin2, flgFR, 0, 'Tsunoo Rhilty'],
[fRot2, flgDE, 0, 'TVI'],
[fGrow, flgLU, 0, 'ULM'],
[fGrow, flgFR, 0, 'Undead'],
[fCyld, flgGB, 0, 'XXX International'],
[fCyld, flgFR, 0, 'Yoda'],
[fCyld, flgFR, 0, 'Zarathoustra.'],
[fNoop, colrP, 0, 'Alien\'s special greetings are flying over to:'],
[fSin2, flgFR, 0, 'Atm    Alain Hurtig    Nicolas Chouckroun'],
[fTria, flgDE, 0, 'Flix    Big Alec'],
[fSin1, flgGB, 0, 'Manikin'],
[fSin1, flgNL, 0, 'Digital Insanity'],
[fSin2, flgFR, 0, 'Fury'],
[fGrow, flgLU, 0, 'Gunstick'],
[fRot2, flgFR, 0, 'Dbug II'],
[fTria, flgDE, 0, 'ES    Gogo'],
[fGrow, flgSE, 0, 'Tanis'],
[fRot1, flgFR, 0, 'Gordon    Thomas Landspurg'],
[fBce1, flgGB, 0, 'Kreator    4mat'],
[fTria, flgFR, 0, 'Moby    Audio Monster'],
[fNoop, colrP, 0, 'Douglas Adams and Rodney Matthews.    Now a little comment about ripping...'],
[fSin1, colrY, 0, 'ST Connexion\'s policy is the following:'],
[fGrow, colrP, 0, 'All our code is copyrighted and may not be re-used in any program or modified in any way whatsoever.'],
[fNoop, colrB, 0, 'It is also illegal to distribute it under any form other than that in which it was released:'],
[fSin2, colrP, 0, 'Delta Force\'s Punish Your Machine Demo.'],
[fNoop, colrY, 0, 'If you wonder why we have such a strict policy, it is because some commercial lamers helped themselves to parts of our code, as well as inumerable groups.'],
[fSin1, colrP, 0, 'Some hints about the 4-bit hardware scroller coming up...    In January 1991, I (Alien) got my 4-bit hardware-scroller to work.'],
[fSin2, colrP, 0, 'It allows you to move the whole screen left and right by increments of 4 pixels. The source has been published in my series of articles about overscan in ST Magazine, a French publication.'],
[fTria, colrY, 0, 'As this technique is brand-new, it may not work on some Atari ST\'s. If it doesn\'t work on yours, please contact us.'],
[fBce2, colrB, 0, 'Time to grab a pen..........    To obtain 4 bit hardware scrolling on an ST, you have to switch to midrez after the passage to hirez used to free the left border, and then wait 0,4,8,12 cycles before switching back to lowrez.'],
[fNoop, colrP, 0, 'This affects the way the shifter works, and delays the displaying of the picture by a multiple of 500 nanoseconds, which results in an effective shift in the picture...'],
[fSin2, colrY, 0, 'Note the method described here does not work on some STE\'s.   Time is up, so let\'s cut the crap:'],
[fRot1, colrB, 0, 'According to Vickers of Legacy sitting next to us, you\'ve been reading this text for over an hour...'],
[fCyld, colrP, 0, 'But the original version was over 10 kb long, ensuring 4 hours of pleasant reading!'],
[fGrow, colrY, 0, 'See you in the next St Connexion Production, scheduled to be released within the next 2 years!                                 '],
],
frame,
letters,
structure,
text_num  = -1,
callback  = null,
tile      = null,
counter   = -1,
first     = 0,
iteration = null,
skip      = false,
posy,
blitter   = null;

class Example extends Phaser.Scene
{
    constructor ()
    {
        scanFont;
        super({
            key: 'Example',
        });
        this.scanFont = scanFont
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('font', 'assets/tests/twist/bob-font.png');
        this.load.atlas('bobs', 'assets/tests/twist/bobs.png', 'assets/tests/twist/bobs.json');
    }

    create ()
    {
        this.scanFont();

        blitter = this.add.blitter(0, 0, 'bobs');

        frame = this.textures.getFrame('bobs', 'bob2');
    }

    generateStructure (text)
    {
        let letter;
        let c = 0;
        structure = []

        // Spaces before the text
        for (let i = 0 ; i < 34 ; i++) {
            structure[c++] = [];
        }

        // Run through the text
        for (let x = 0 ; x < text.length ; x++) {
            letter = letters[text.toUpperCase().charCodeAt(x) - 32];
            for (let i = 0 ; i < letter.length ; i++) {
                structure[c++] = letter[i];
            }
            // Add a spacer column (except for # character)
            if (text.toUpperCase().charCodeAt(x) != 35) {
                structure[c++] = [];
            }
        }

        // Spaces after the text
        for (var i = 0 ; i < 26 ; i++) {
            structure[c++] = [];
        }
    }

    drawFont (position, increment, callback, tile)
    {
        blitter.clear();

        const mid = 140;

        for (let x = 0 ; x <= 26 ; x++)
        {
            const col = structure[position + x];

            for (let y = 0 ; y < 16 ; y++)
            {
                if (col[y] === 1)
                {
                    switch (callback)
                    {
                        // Sine
                        case fSin1: posy = mid + 30 * Math.sin((x + iteration) / 8) + (y - 8) * 10; break;
                        case fSin2: posy = mid + 30 * Math.sin((x + iteration) / 6) + (y - 8) * 10; break;

                        // Bounce
                        case fBce1: posy = mid + 20 - 40 * Math.abs(Math.sin((x + iteration) / 8.75)) + (y - 8) * 10; break;
                        case fBce2: posy = mid + 20 - 40 * Math.abs(Math.sin((x + iteration) / 17.5)) + (y - 8) * 10; break;

                        // Rotate
                        case fRot1: posy = mid + ((y - 8) * 10) * Math.sin((x + iteration) / 8); break;
                        case fRot2: posy = mid + ((y - 8) * 10) * Math.sin((x + iteration) / 5); break;

                        // Cylinder
                        case fCyld: posy = mid + 100 * Math.sin((x + y + iteration) / 8.75); break;

                        // Triangular
                        case fTria: posy = mid + 10 * Math.abs((((x + iteration) / 8) % 12) - 6) - 30 + ((y - 8) * 10); break;

                        // Pack/Unpack
                        case fGrow: posy = mid + (y - 8) * (10 + 3 * Math.sin((x + iteration) / 10)); break;

                        // No effect
                        default:    posy = mid + (y - 8) * 10; break;
                    }
                    blitter.create(x * 32 - increment * 8, Math.round(posy) * 2, frame);
                }
            }
        }
    }

    update ()
    {
        // Load next scroller
        if (text_num < 0 || counter < 0)
        {
            first++;
            text_num++;

            if (text_num == text.length)
            {
                text_num = 0;
            }

            callback  = text[text_num][0];
            tile      = text[text_num][1];
            this.generateStructure(text[text_num][3]);
            counter   = (structure.length - 26) * 4 - 1;
            iteration = 0;

            frame = this.textures.getFrame('bobs', 'bob' + (tile + 1).toString());
        }

        // Draw 4-bit scroller
        this.drawFont(Math.floor(iteration / 4), iteration % 4, callback, tile);

        // Next iteration
        counter--;
        iteration++;
    }
}


const config = {
type: Phaser.AUTO,
width: 821,
height: 552,
parent: 'phaser-example',
scene: Example
};
const game = new Phaser.Game(config);


function scanFont ()
{
    var font_canvas = Phaser.Display.Canvas.CanvasPool.create(this, 120, 102);

    var ctx = font_canvas.getContext('2d');

    ctx.drawImage(this.textures.get('font').source[0].image, 0, 0);
    var imageData = ctx.getImageData(0, 0, font_canvas.width, font_canvas.height);

    letters = [];

    for (var y = 0 ; y < 6 ; y++) {
        for (var x = 0 ; x < 10 ; x++) {
            var letter = [];
            for (var i = 0 ; i < 12 ; i++) {
                var col = [], tot = 0;
                for (var j = 0 ; j < 17 ; j++) {
                    var index = ((y * 17 + j) * imageData.width + (x * 12 + i)) * 4;
                    col[j] = (imageData.data[index] > 0) ? 1 : 0;
                    tot += col[j];
                }
                if (tot > 0) letter[i] = col; else continue;
            }
            // Space
            if (x == 0 && y == 0) {
                for (var i = 0 ; i < 8 ; i++) {
                    letter[i] = [];
                }
            }
            letters[y * 10 + x] = letter;
        }
    }
}

/*
* +================================================================================+
* | A CODEF/HTML5 remake of the screen "Let's Do The Twist Again" by ST Connexion, |
* | released in the Punish Your Machine demo by Delta Force (Atari ST, 1991)       |
* |                                                                                |
* | It was the first (and only one?) demo featuring 4-bit syncscroller, that       |
* | allowed to shift the screen by increments of 4 pixels, whereas a "classic"     |
* | syncscroller had a 16 px accuracy.                                             |
* |                                                                                |
* | Alien of ST Connexion did a series of articles about overscan in ST Magazine,  |
* | a French publication, that were partially translated in Alive diskmag.         |
* |                                                                                |
* | http://demozoo.org/productions/123966/                                         |
* +--------------------------------------------------------------------------------+
* | Music mod.art by Noise/Celtic :                                                |
* |   http://janeway.exotica.org.uk/release.php?id=33713                           |
* | Which is a cover of Fallen Angel by Mysterious Art :                           |
* |   http://www.discogs.com/Mysterious-Art-Omen.../master/91953                   |
* +================================================================================+
* | Copyleft 2015 by Dyno <dyno@aldabase.com>                                      |
* +================================================================================+
*/


// ========== [game objects > blitter] benchmark test 1 ==========

let total;
let blitter;
let text;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        total = 250;
        blitter = this.add.blitter(0, 0, 'atlas', 'chunk');
        text = this.add.text(10, 10, 'Total: 250', { font: '64px Courier', fill: '#00ff00' });

        for (var i = 0; i < 250; ++i)
        {
            blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(0, 764));
        }
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 250; ++i)
            {
                blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(0, 764));
            }

            total += 250;

            text.setText('Total: ' + total);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] benchmark test 2 ==========
let total;
let blitter;
let text;
let frames = [];

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/atlas/isoblocks.png', 'assets/atlas/isoblocks.json');
    }

    create ()
    {
        frames = this.textures.get('blocks').getFrameNames();

        total = 230;
        blitter = this.add.blitter(0, 0, 'blocks', 'block-000');
        text = this.add.text(10, 0, 'Total: 230', { font: '16px Courier', fill: '#00ff00' });

        for (var i = 0; i < 230; i++)
        {
            blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(16, 760), frames[i]);
        }
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 230; i++)
            {
                blitter.create(Phaser.Math.Between(0, 1020), Phaser.Math.Between(16, 760), frames[i]);
            }

            total += 230;

            text.setText('Total: ' + total);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    batchSize: 8000,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] benchmark test 3 ==========
let blitter;
let gravity = 0.5;
let idx = 1;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/tests/fruit/veg.png', 'assets/tests/fruit/veg.json');
        this.numbers = [];
        this.iter = 0;
    }

    launch () {
        let frame = 'veg01';
        idx++;

        if (idx === 38)
        {
            idx = 1;
        }

        if (idx < 10)
        {
            frame = 'veg0' + idx.toString();
        }
        else
        {
            frame = 'veg' + idx.toString();
        }

        const bob = blitter.create(0, 0, frame);

        bob.data.vx = Math.random() * 10;
        bob.data.vy = Math.random() * 10;
        bob.data.bounce = 0.8 + (Math.random() * 0.3);
    }

    create ()
    {
        this.numbers.push(this.add.image(32 + 0 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 1 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 2 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 3 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 4 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 5 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 6 * 50, 742, 'atlas', '0'));

        blitter = this.add.blitter(0, 0, 'atlas');

        for (var i = 0; i < 100; ++i)
        {
            this.launch();
        }

        this.updateDigits();
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 250; ++i)
            {
                this.launch();
            }

            this.updateDigits();
        }

        for (var index = 0, length = blitter.children.list.length; index < length; ++index)
        {
            var bob = blitter.children.list[index];

            bob.data.vy += gravity;

            bob.y += bob.data.vy;
            bob.x += bob.data.vx;

            if (bob.x > 1024)
            {
                bob.x = 1024;
                bob.data.vx *= -bob.data.bounce;
            }
            else if (bob.x < 0)
            {
                bob.x = 0;
                bob.data.vx *= -bob.data.bounce;
            }

            if (bob.y > 684)
            {
                bob.y = 684;
                bob.data.vy *= -bob.data.bounce;
            }
        }

        // this.cameras.main.scrollX = Math.sin(this.iter) * 200;
        // this.iter += 0.01;
    }

    updateDigits ()
    {
        const len = Phaser.Utils.String.Pad(blitter.children.list.length.toString(), 7, '0', 1);

        this.numbers[0].setFrame(len[0]);
        this.numbers[1].setFrame(len[1]);
        this.numbers[2].setFrame(len[2]);
        this.numbers[3].setFrame(len[3]);
        this.numbers[4].setFrame(len[4]);
        this.numbers[5].setFrame(len[5]);
        this.numbers[6].setFrame(len[6]);
    }

}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] blitter alpha ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'atari');

        //  Change the alpha of each Bob as its created

        blitter.create(0, 0).setAlpha(1);

        blitter.create(200, 50).setAlpha(0.8);

        blitter.create(400, 100).setAlpha(0.5);

        blitter.create(600, 150).setAlpha(0.2);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] blitter camera test canvas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('bobs', 'assets/sprites/bobs-by-cleathley.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'bobs');

        //  Create a load of bobs aligned in a grid
        for (let y = 0; y < 30; y++)
        {
            for (let x = 0; x < 30; x++)
            {
                blitter.create(x * 32, y * 32, Phaser.Math.Between(0, 399));
            }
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
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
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
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] blitter camera test ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('bobs', 'assets/sprites/bobs-by-cleathley.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'bobs');

        //  Create a load of bobs aligned in a grid
        for (let y = 0; y < 100; y++)
        {
            for (let x = 0; x < 100; x++)
            {
                blitter.create(x * 32, y * 32, Phaser.Math.Between(0, 399));
            }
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
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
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


// ========== [game objects > blitter] blitter global alpha ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'atari');

        blitter.setAlpha(0.5);

        blitter.create(0, 0);

        blitter.create(200, 50).setAlpha(0.5);

        blitter.create(400, 100);

        blitter.create(600, 150);
    }

    update ()
    {

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] bob frame object ==========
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
        const blitter = this.add.blitter(100, 200, 'atlas');

        const frameAtari = this.textures.getFrame('atlas', 'atari400');
        const frameBunny = this.textures.getFrame('atlas', 'bunny');
        const frameCokecan = this.textures.getFrame('atlas', 'cokecan');
        const frameFloppy = this.textures.getFrame('atlas', 'copy-that-floppy');
        const frameHotdog = this.textures.getFrame('atlas', 'hotdog');

        blitter.create(0, 0, frameAtari);
        blitter.create(100, 0, frameBunny);
        blitter.create(200, 0, frameCokecan);
        blitter.create(300, 0, frameFloppy);
        blitter.create(400, 0, frameHotdog);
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


// ========== [game objects > blitter] bobs using a multi atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.multiatlas('megaset', 'assets/loader-tests/texture-packer-multi-atlas.json', 'assets/loader-tests/');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'megaset');

        //  Create some bobs, all using different frames from the same atlas texture.
        //  Note that the x/y coordinates are relative to the blitter position.

        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 1024);
            const y = Phaser.Math.Between(0, 768);

            blitter.create(x, y, frames[i]);
        }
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


// ========== [game objects > blitter] canvas benchmark 1 ==========

let blitter;
let gravity = 0.5;
let idx = 1;
let frame = 'veg01';
let numbers = [];
let iter = 0;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/tests/fruit/veg.png', 'assets/tests/fruit/veg.json');
    }

    create ()
    {
        numbers.push(this.add.image(32 + 0 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 1 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 2 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 3 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 4 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 5 * 50, 742, 'atlas', '0'));
        numbers.push(this.add.image(32 + 6 * 50, 742, 'atlas', '0'));

        blitter = this.add.blitter(0, 0, 'atlas');

        for (var i = 0; i < 50; ++i)
        {
            this.launch();
        }

        this.updateDigits();
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (var i = 0; i < 50; ++i)
            {
                this.launch();
            }

            this.updateDigits();
        }

        for (var index = 0, length = blitter.children.list.length; index < length; ++index)
        {
            var bob = blitter.children.list[index];

            bob.data.vy += gravity;

            bob.y += bob.data.vy;
            bob.x += bob.data.vx;

            if (bob.x > 1024)
            {
                bob.x = 1024;
                bob.data.vx *= -bob.data.bounce;
            }
            else if (bob.x < 0)
            {
                bob.x = 0;
                bob.data.vx *= -bob.data.bounce;
            }

            if (bob.y > 684)
            {
                bob.y = 684;
                bob.data.vy *= -bob.data.bounce;
            }
        }

        // this.cameras.main.scrollX = Math.sin(iter) * 200;
        // iter += 0.01;
    }

    launch ()
    {
        idx++;

        if (idx === 38)
        {
            idx = 1;
        }

        if (idx < 10)
        {
            frame = 'veg0' + idx.toString();
        }
        else
        {
            frame = 'veg' + idx.toString();
        }

        var bob = blitter.create(0, 0, frame);

        bob.data.vx = Math.random() * 10;
        bob.data.vy = Math.random() * 10;
        bob.data.bounce = 0.8 + (Math.random() * 0.3);
    }

    updateDigits ()
    {
        var len = Phaser.Utils.String.Pad(blitter.children.list.length.toString(), 7, '0', 1);

        numbers[0].setFrame(len[0]);
        numbers[1].setFrame(len[1]);
        numbers[2].setFrame(len[2]);
        numbers[3].setFrame(len[3]);
        numbers[4].setFrame(len[4]);
        numbers[5].setFrame(len[5]);
        numbers[6].setFrame(len[6]);
    }

}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] create from callback ==========
class Example extends Phaser.Scene
{
    t = 16;
    i = 0;
    y = 0;
    x = 0;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ball', 'assets/demoscene/blue_ball.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'ball');

        blitter.createFromCallback(this.placeBob.bind(this), this.t * 7);
    }

    placeBob (bob)
    {
        if (this.i % 16 === 0)
        {
            this.x += 96;
            this.y = 0;
        }

        this.y += 32;

        bob.x = this.x + (Math.sin(this.y) * 16);
        bob.y = this.y;

        this.i++;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] multiple atlas frame bobs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        const blitter = this.add.blitter(100, 200, 'atlas');

        //  Create some bobs, all using different frames from the same atlas texture.
        //  Note that the x/y coordinates are relative to the blitter position.

        blitter.create(0, 0, 'atari400');
        blitter.create(100, 0, 'bunny').setFlipX();
        blitter.create(200, 0, 'cokecan');
        blitter.create(300, 0, 'copy-that-floppy');
        blitter.create(400, 0, 'hotdog');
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


// ========== [game objects > blitter] multiple bobs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('atari', 'assets/sprites/atari130xe.png');

    }

    create ()
    {

        const blitter = this.add.blitter(0, 0, 'atari');

        blitter.create(0, 0);
        blitter.create(200, 50);
        blitter.create(400, 100);
        blitter.create(600, 150);

    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] single atlas frame bob ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');

    }

    create ()
    {

        const blitter = this.add.blitter(0, 0, 'atlas', 'hotdog');

        const bob = blitter.create(100, 100);

    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] single image bob ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        const blitter = this.add.blitter(0, 0, 'atari');

        const bob = blitter.create(100, 100);

        console.log(blitter.children);
        console.log(blitter.getRenderList());
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] tween test 1 ==========
class Example extends Phaser.Scene
{
    numbers = [];
    frame = 'veg01';
    idx = 1;
    blitter;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/tests/fruit/veg.png', 'assets/tests/fruit/veg.json');
    }

    create ()
    {
        this.numbers.push(this.add.image(32 + 0 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 1 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 2 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 3 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 4 * 50, 742, 'atlas', '0'));
        this.numbers.push(this.add.image(32 + 5 * 50, 742, 'atlas', '0'));

        this.blitter = this.add.blitter(0, 0, 'atlas');

        for (let i = 0; i < 32; i++)
        {
            this.launch(i);
        }
        
        this.updateDigits();
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (let i = 0; i < 32; i++)
            {
                this.launch(i);
            }

            this.updateDigits();
        }
    }

    launch (i)
    {
        this.idx++;

        if (this.idx === 38)
        {
            this.idx = 1;
        }

        if (this.idx < 10)
        {
            this.frame = `veg0${this.idx.toString()}`;
        }
        else
        {
            this.frame = `veg${this.idx.toString()}`;
        }

        const bob = this.blitter.create(i * 32, 0, this.frame);

        this.tweens.add({
            targets: bob,
            duration: 2000,
            y: 650,
            delay: Math.random() * 2,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });
    }

    updateDigits ()
    {
        const len = Phaser.Utils.String.Pad(this.blitter.children.list.length.toString(), 6, '0', 1);

        this.numbers[0].setFrame(len[0]);
        this.numbers[1].setFrame(len[1]);
        this.numbers[2].setFrame(len[2]);
        this.numbers[3].setFrame(len[3]);
        this.numbers[4].setFrame(len[4]);
        this.numbers[5].setFrame(len[5]);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > blitter] twist scroller ==========


const fNoop =  0, // No effect
fSin1 =  1, // Sine 1
fSin2 =  2, // Sine 2
fBce1 =  3, // Bounce 1
fBce2 =  4, // Bounce 2
fRot1 =  5, // Rotate slow
fRot2 =  6, // Rotate quick
fCyld =  7, // Cylinder
fTria =  8, // Triangle
fGrow =  9; // Pack/Unpack

const colrY =  0, // Yellow
colrB =  1, // Blue
colrP =  2, // Purple
flgDE =  3, // Germany
flgFR =  4, // France
flgBE =  5, // Belgium
flgGB =  6, // Great-Britain
flgSE =  7, // Sweden
flgNL =  8, // Netherlands
flgSC =  9, // Scotland
flgES = 10, // Spain
flgAU = 11, // Australia
flgPT = 12, // Portugal
flgCH = 13, // Switzerland
flgLU = 14; // Luxembourg

// Scrolltext
let text = [
[fNoop, colrY, 0, 'phaser 3'],
[fSin1, colrB, 0, 'phaser 3'],
[fSin2, colrP, 0, 'phaser 3'],
[fBce1, colrY, 0, 'phaser 3'],
[fBce2, colrB, 0, 'phaser 3'],
[fRot1, colrP, 0, 'phaser 3'],
[fRot2, colrY, 0, 'phaser 3'],
[fCyld, colrB, 0, 'phaser 3'],
[fTria, colrP, 0, 'phaser 3'],
[fGrow, colrY, 0, 'phaser 3'],

[fSin1, colrB, 0, 'ohhh the new blitter object'],
[fRot1, colrY, 0, 'can do some really cool stuff'],
[fBce1, colrP, 0, 'don\'t you think so?'],
[fCyld, colrY, 0, 'Let\'s do the twist again!'],
[fTria, colrB, 0, 'A demo masterminded by Alien.'],
[fSin2, colrP, 0, 'Would you like to see some more bobs? Ok:'],
[fRot2, colrY, 0, '# ## ### ######'],
[fGrow, colrP, 0, 'You just saw 384 masked 3-bitplane bobs per VBL...'],
[fRot1, colrY, 0, 'Anyway, let\'s have some greetings now.'],
[fTria, colrP, 0, 'First the megagreetings. They go to:'],
[fTria, flgDE, 0, 'Delta Force'],
[fGrow, flgFR, 0, 'Legacy'],
[fGrow, flgFR, 0, 'Overlanders'],
[fCyld, flgFR, 0, 'Poltergeist'],
[fSin2, flgDE, 0, 'TEX'],
[fGrow, flgFR, 1, 'Vegetables.'],
[fNoop, colrB, 0, 'Normal greetings go to:'],
[fNoop, flgFR, 0, '1984    ABCS 85'],
[fTria, flgDE, 0, 'ACF'],
[fTria, flgFR, 0, 'Mathias Agopian'],
[fRot1, flgFR, 0, 'Alcatraz'],
[fSin1, flgDE, 0, 'BMT'],
[fSin1, flgFR, 0, 'DNT Crew'],
[fGrow, flgBE, 1, 'Dr. Satan'],
[fNoop, flgGB, 0, 'Dynamic Duo'],
[fCyld, flgSE, 0, 'Electra'],
[fTria, flgGB, 0, 'Electronic Images'],
[fSin2, flgFR, 0, 'Equinox'],
[fGrow, flgNL, 0, 'Eternal'],
[fRot2, flgSC, 0, 'Fingerbobs'],
[fBce2, flgSE, 0, 'Flexible Front'],
[fBce2, flgNL, 0, 'Galtan 6'],
[fBce1, flgFR, 0, 'Laurent Z.'],
[fBce1, flgBE, 0, 'Lem and Nic'],
[fTria, flgFR, 0, 'Mad Vision'],
[fGrow, flgFR, 0, 'MCoder'],
[fRot2, flgFR, 0, 'Naos'],
[fBce2, flgGB, 0, 'Neil of Cor Blimey'],
[fCyld, flgDE, 0, 'Newline'],
[fCyld, flgFR, 0, 'Next    NGC'],
[fBce1, flgSE, 0, 'Omega    Phalanx'],
[fBce1, flgFR, 0, 'Prism    Quartex'],
[fGrow, flgES, 1, 'Red Devil'],
[fNoop, flgDE, 0, 'The Respectables'],
[fSin1, flgGB, 0, 'Ripped Off'],
[fRot2, flgAU, 0, 'Sewer Software'],
[fTria, flgFR, 0, 'Silents'],
[fBce1, flgPT, 0, 'Paulo Simoes'],
[fCyld, flgCH, 0, 'Spreadpoint'],
[fNoop, flgFR, 0, 'ST Magazine'],
[fNoop, flgNL, 0, 'ST News'],
[fNoop, flgDE, 0, 'Sven Meyer'],
[fBce2, flgSE, 0, 'Sync'],
[fBce1, flgSE, 0, 'TCB'],
[fGrow, flgCH, 0, 'TDA'],
[fGrow, flgGB, 0, 'TLB'],
[fGrow, flgDE, 0, 'TNT-Crew'],
[fSin2, flgDE, 0, 'TOS Magazin'],
[fSin2, flgFR, 0, 'Tsunoo Rhilty'],
[fRot2, flgDE, 0, 'TVI'],
[fGrow, flgLU, 0, 'ULM'],
[fGrow, flgFR, 0, 'Undead'],
[fCyld, flgGB, 0, 'XXX International'],
[fCyld, flgFR, 0, 'Yoda'],
[fCyld, flgFR, 0, 'Zarathoustra.'],
[fNoop, colrP, 0, 'Alien\'s special greetings are flying over to:'],
[fSin2, flgFR, 0, 'Atm    Alain Hurtig    Nicolas Chouckroun'],
[fTria, flgDE, 0, 'Flix    Big Alec'],
[fSin1, flgGB, 0, 'Manikin'],
[fSin1, flgNL, 0, 'Digital Insanity'],
[fSin2, flgFR, 0, 'Fury'],
[fGrow, flgLU, 0, 'Gunstick'],
[fRot2, flgFR, 0, 'Dbug II'],
[fTria, flgDE, 0, 'ES    Gogo'],
[fGrow, flgSE, 0, 'Tanis'],
[fRot1, flgFR, 0, 'Gordon    Thomas Landspurg'],
[fBce1, flgGB, 0, 'Kreator    4mat'],
[fTria, flgFR, 0, 'Moby    Audio Monster'],
[fNoop, colrP, 0, 'Douglas Adams and Rodney Matthews.    Now a little comment about ripping...'],
[fSin1, colrY, 0, 'ST Connexion\'s policy is the following:'],
[fGrow, colrP, 0, 'All our code is copyrighted and may not be re-used in any program or modified in any way whatsoever.'],
[fNoop, colrB, 0, 'It is also illegal to distribute it under any form other than that in which it was released:'],
[fSin2, colrP, 0, 'Delta Force\'s Punish Your Machine Demo.'],
[fNoop, colrY, 0, 'If you wonder why we have such a strict policy, it is because some commercial lamers helped themselves to parts of our code, as well as inumerable groups.'],
[fSin1, colrP, 0, 'Some hints about the 4-bit hardware scroller coming up...    In January 1991, I (Alien) got my 4-bit hardware-scroller to work.'],
[fSin2, colrP, 0, 'It allows you to move the whole screen left and right by increments of 4 pixels. The source has been published in my series of articles about overscan in ST Magazine, a French publication.'],
[fTria, colrY, 0, 'As this technique is brand-new, it may not work on some Atari ST\'s. If it doesn\'t work on yours, please contact us.'],
[fBce2, colrB, 0, 'Time to grab a pen..........    To obtain 4 bit hardware scrolling on an ST, you have to switch to midrez after the passage to hirez used to free the left border, and then wait 0,4,8,12 cycles before switching back to lowrez.'],
[fNoop, colrP, 0, 'This affects the way the shifter works, and delays the displaying of the picture by a multiple of 500 nanoseconds, which results in an effective shift in the picture...'],
[fSin2, colrY, 0, 'Note the method described here does not work on some STE\'s.   Time is up, so let\'s cut the crap:'],
[fRot1, colrB, 0, 'According to Vickers of Legacy sitting next to us, you\'ve been reading this text for over an hour...'],
[fCyld, colrP, 0, 'But the original version was over 10 kb long, ensuring 4 hours of pleasant reading!'],
[fGrow, colrY, 0, 'See you in the next St Connexion Production, scheduled to be released within the next 2 years!                                 '],
],
frame,
letters,
structure,
text_num  = -1,
callback  = null,
tile      = null,
counter   = -1,
first     = 0,
iteration = null,
skip      = false,
posy,
blitter   = null;

class Example extends Phaser.Scene
{
    constructor ()
    {
        scanFont;
        super({
            key: 'Example',
        });
        this.scanFont = scanFont
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('font', 'assets/tests/twist/bob-font.png');
        this.load.atlas('bobs', 'assets/tests/twist/bobs.png', 'assets/tests/twist/bobs.json');
    }

    create ()
    {
        this.scanFont();

        blitter = this.add.blitter(0, 0, 'bobs');

        frame = this.textures.getFrame('bobs', 'bob2');
    }

    generateStructure (text)
    {
        let letter;
        let c = 0;
        structure = []

        // Spaces before the text
        for (let i = 0 ; i < 34 ; i++) {
            structure[c++] = [];
        }

        // Run through the text
        for (let x = 0 ; x < text.length ; x++) {
            letter = letters[text.toUpperCase().charCodeAt(x) - 32];
            for (let i = 0 ; i < letter.length ; i++) {
                structure[c++] = letter[i];
            }
            // Add a spacer column (except for # character)
            if (text.toUpperCase().charCodeAt(x) != 35) {
                structure[c++] = [];
            }
        }

        // Spaces after the text
        for (var i = 0 ; i < 26 ; i++) {
            structure[c++] = [];
        }
    }

    drawFont (position, increment, callback, tile)
    {
        blitter.clear();

        const mid = 140;

        for (let x = 0 ; x <= 26 ; x++)
        {
            const col = structure[position + x];

            for (let y = 0 ; y < 16 ; y++)
            {
                if (col[y] === 1)
                {
                    switch (callback)
                    {
                        // Sine
                        case fSin1: posy = mid + 30 * Math.sin((x + iteration) / 8) + (y - 8) * 10; break;
                        case fSin2: posy = mid + 30 * Math.sin((x + iteration) / 6) + (y - 8) * 10; break;

                        // Bounce
                        case fBce1: posy = mid + 20 - 40 * Math.abs(Math.sin((x + iteration) / 8.75)) + (y - 8) * 10; break;
                        case fBce2: posy = mid + 20 - 40 * Math.abs(Math.sin((x + iteration) / 17.5)) + (y - 8) * 10; break;

                        // Rotate
                        case fRot1: posy = mid + ((y - 8) * 10) * Math.sin((x + iteration) / 8); break;
                        case fRot2: posy = mid + ((y - 8) * 10) * Math.sin((x + iteration) / 5); break;

                        // Cylinder
                        case fCyld: posy = mid + 100 * Math.sin((x + y + iteration) / 8.75); break;

                        // Triangular
                        case fTria: posy = mid + 10 * Math.abs((((x + iteration) / 8) % 12) - 6) - 30 + ((y - 8) * 10); break;

                        // Pack/Unpack
                        case fGrow: posy = mid + (y - 8) * (10 + 3 * Math.sin((x + iteration) / 10)); break;

                        // No effect
                        default:    posy = mid + (y - 8) * 10; break;
                    }
                    blitter.create(x * 32 - increment * 8, Math.round(posy) * 2, frame);
                }
            }
        }
    }

    update ()
    {
        // Load next scroller
        if (text_num < 0 || counter < 0)
        {
            first++;
            text_num++;

            if (text_num == text.length)
            {
                text_num = 0;
            }

            callback  = text[text_num][0];
            tile      = text[text_num][1];
            this.generateStructure(text[text_num][3]);
            counter   = (structure.length - 26) * 4 - 1;
            iteration = 0;

            frame = this.textures.getFrame('bobs', 'bob' + (tile + 1).toString());
        }

        // Draw 4-bit scroller
        this.drawFont(Math.floor(iteration / 4), iteration % 4, callback, tile);

        // Next iteration
        counter--;
        iteration++;
    }
}


const config = {
type: Phaser.AUTO,
width: 821,
height: 552,
parent: 'phaser-example',
scene: Example
};
const game = new Phaser.Game(config);


function scanFont ()
{
    var font_canvas = Phaser.Display.Canvas.CanvasPool.create(this, 120, 102);

    var ctx = font_canvas.getContext('2d');

    ctx.drawImage(this.textures.get('font').source[0].image, 0, 0);
    var imageData = ctx.getImageData(0, 0, font_canvas.width, font_canvas.height);

    letters = [];

    for (var y = 0 ; y < 6 ; y++) {
        for (var x = 0 ; x < 10 ; x++) {
            var letter = [];
            for (var i = 0 ; i < 12 ; i++) {
                var col = [], tot = 0;
                for (var j = 0 ; j < 17 ; j++) {
                    var index = ((y * 17 + j) * imageData.width + (x * 12 + i)) * 4;
                    col[j] = (imageData.data[index] > 0) ? 1 : 0;
                    tot += col[j];
                }
                if (tot > 0) letter[i] = col; else continue;
            }
            // Space
            if (x == 0 && y == 0) {
                for (var i = 0 ; i < 8 ; i++) {
                    letter[i] = [];
                }
            }
            letters[y * 10 + x] = letter;
        }
    }
}

/*
* +================================================================================+
* | A CODEF/HTML5 remake of the screen "Let's Do The Twist Again" by ST Connexion, |
* | released in the Punish Your Machine demo by Delta Force (Atari ST, 1991)       |
* |                                                                                |
* | It was the first (and only one?) demo featuring 4-bit syncscroller, that       |
* | allowed to shift the screen by increments of 4 pixels, whereas a "classic"     |
* | syncscroller had a 16 px accuracy.                                             |
* |                                                                                |
* | Alien of ST Connexion did a series of articles about overscan in ST Magazine,  |
* | a French publication, that were partially translated in Alive diskmag.         |
* |                                                                                |
* | http://demozoo.org/productions/123966/                                         |
* +--------------------------------------------------------------------------------+
* | Music mod.art by Noise/Celtic :                                                |
* |   http://janeway.exotica.org.uk/release.php?id=33713                           |
* | Which is a cover of Fallen Angel by Mysterious Art :                           |
* |   http://www.discogs.com/Mysterious-Art-Omen.../master/91953                   |
* +================================================================================+
* | Copyleft 2015 by Dyno <dyno@aldabase.com>                                      |
* +================================================================================+
*/


