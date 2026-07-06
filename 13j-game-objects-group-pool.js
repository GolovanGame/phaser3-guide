// ========== [game objects > group] create child ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaser', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const group = this.add.group();

        //  Create a Sprite via the group.

        //  The Sprite is added to the Scene display list, and to the group, at the same time.

        group.create(400, 300, 'phaser');

        //  The above is a short-cut for:
        //  var sprite = this.add.sprite(400, 300, 'phaser');
        //  group.add(sprite);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create invaders ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('invader1', 'assets/tests/invaders/invader1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('invader2', 'assets/tests/invaders/invader2.png', { frameWidth: 44, frameHeight: 32 });
        this.load.spritesheet('invader3', 'assets/tests/invaders/invader3.png', { frameWidth: 48, frameHeight: 32 });
    }

    create ()
    {
        const invader1 = this.add.group({ key: 'invader1', frame: 0, repeat: 13, setXY: { x: 32, y: 100, stepX: 40 } });

        const invader2 = this.add.group([
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148, stepX: 52 } },
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148 + 48, stepX: 52 } }
        ]);

        const invader3 = this.add.group([
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96, stepX: 58 } },
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96 + 48, stepX: 58 } }
        ]);

        Phaser.Actions.IncX(invader1.getChildren(), 100);
        Phaser.Actions.IncX(invader2.getChildren(), 100);
        Phaser.Actions.IncX(invader3.getChildren(), 100);

        Phaser.Actions.SetTint(invader1.getChildren(), 0xff0000);
        Phaser.Actions.SetTint(invader2.getChildren(), 0x00ff00);
        Phaser.Actions.SetTint(invader3.getChildren(), 0x00ffff);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create multiple keys ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
        this.load.spritesheet('veg', 'assets/sprites/fruitnveg32wh37.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        const group = this.add.group();

        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4] });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], repeat: 1 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2], frameQuantity: 3 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2], frameQuantity: 2, repeat: 1 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], randomKey: true });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], randomFrame: true });
        group.createMultiple({ key: [ 'diamonds', 'veg' ], frame: [ 0,1,2,3,4 ], randomFrame: true, frameQuantity: 2 });

        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], randomKey: true, frameQuantity: 2 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], yoyo: true });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2], frameQuantity: 2, yoyo: true });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3], repeat: 4, max: 15 });

        Phaser.Actions.SetXY(group.getChildren(), 32, 100, 32);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create multiple ==========
class Example extends Phaser.Scene
{
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        this.group = this.add.group();

        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4] });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], repeat: 1 });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], frameQuantity: 4 });
        this.group.createMultiple({ key: 'diamonds', frame: [ 0,1,2,3,4 ], frameQuantity: 2, repeat: 1 });

        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], randomFrame: true });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], randomFrame: true, frameQuantity: 2 });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], yoyo: true });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], frameQuantity: 2, yoyo: true });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], repeat: 4, max: 12 });

        Phaser.Actions.SetXY(this.group.getChildren(), 32, 100, 32);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] destroy child ==========
class Example extends Phaser.Scene
{
    text;
    i = 0;
    hsv;
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('invader', 'assets/tests/invaders/invader3.png', { frameWidth: 48, frameHeight: 32 });
    }

    create ()
    {
        this.hsv = Phaser.Display.Color.HSVColorWheel();

        //  Create some invaders
        this.group = this.add.group({ key: 'invader', frame: 0, repeat: 53 });

        //  And some debug text
        this.text = this.add.text(10, 10, 'Invaders: 54', { font: '16px Courier', fill: '#00ff00' });

        const invaders = this.group.getChildren();

        //  Align them in a grid
        Phaser.Actions.GridAlign(this.group.getChildren(), { width: 9, cellWidth: 58, cellHeight: 48, x: 132, y: 148 });

        //  On each click, kill a sprite
        this.input.on('pointerup', event =>
        {

            //  Get a random sprite from the local array
            const invader = Phaser.Utils.Array.RemoveRandomElement(invaders);

            if (invader)
            {
                //  Then destroy it. This will fire a 'destroy' event that the Group will hear
                //  and then it'll automatically remove itself from the Group.
                invader.destroy();
            }

            console.log(this.group.getChildren());

        }, this);
    }

    update ()
    {
        this.text.setText(`Invaders: ${this.group.getLength()}`);

        const tint = this.hsv[this.i];

        Phaser.Actions.SetTint(this.group.getChildren(), tint.color);

        this.i++;

        if (this.i === this.hsv.length)
        {
            this.i = 0;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] multiple adds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  We can pass in multiple config objects to a Group
        //  and it will create the children in turn.

        const group = this.add.group([
            {
                key: 'diamonds',
                frame: [ 0, 1, 2, 3, 4 ],
                setXY:
                {
                    x: 100,
                    y: 100,
                    stepX: 64,
                    stepY: 64
                }
            },
            {
                key: 'diamonds',
                frame: [ 0, 1, 2, 3, 4 ],
                setXY:
                {
                    x: 356,
                    y: 100,
                    stepX: -64,
                    stepY: 64
                }
            }
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] random frame ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('bobs', 'assets/sprites/bobs-by-cleathley.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        //  This will create a Group with 400 children.
        //  Each child will use the 'bobs' texture and a random frame number between 0 and 399 (inclusive)
        //  Change 'randomFrame' to false to see the difference it makes

        const group = this.make.group({
            key: 'bobs',
            frame: Phaser.Utils.Array.NumberArray(0, 399),
            randomFrame: true,
            gridAlign: {
                x: 16,
                y: 16,
                width: 25,
                height: 25,
                cellWidth: 32,
                cellHeight: 32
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


// ========== [game objects > group] set rotation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bar', 'assets/sprites/flectrum.png');
    }

    create ()
    {
        const group = this.add.group({
            key: 'bar',
            repeat: 32,
            setXY: { x: 400, y: 300 },
            setRotation: { value: 0, step: 0.06 },
            setScale: { x: 6 }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set scale ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bar', 'assets/sprites/flectrum.png');
    }

    create ()
    {
        const group = this.add.group({
            key: 'bar',
            frameQuantity: 32,
            setXY: { x: 400, y: 300 },
            setRotation: { value: 0, step: 0.1 },
            setScale: { x: 1, y: 2, stepY: 0.1 }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set x ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  Create 5 sprites in our group  (one per frame)

        //  Use the setXY object to set the positions on them all to be x: 100 + 64px spacing (the stepX value) by 100.

        const group = this.add.group({
            key: 'diamonds',
            frame: [ 0, 1, 2, 3, 4 ],
            setXY:
            {
                x: 100,
                y: 100,
                stepX: 64
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set xy ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  Create 5 sprites in our group (one per frame)

        //  Use the setXY object to set the positions on them all to be 100 x 100 + 64px spacing (the stepX/Y values)

        const group = this.add.group({
            key: 'diamonds',
            frame: [ 0, 1, 2, 3, 4 ],
            setXY:
            {
                x: 100,
                y: 100,
                stepX: 64,
                stepY: 64
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set y ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  Create 5 sprites in our group (one per frame)

        //  Use the setXY object to set the positions on them all to be 100 x 100 + 64px Y spacing (the stepY value)

        const group = this.add.group({
            key: 'diamonds',
            frame: [ 0, 1, 2, 3, 4 ],
            setXY:
            {
                x: 100,
                y: 100,
                stepY: 64
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] shuffle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaser', 'assets/sprites/phaser.png');
        this.load.image('atari', 'assets/sprites/atari400.png');
        this.load.image('bikku', 'assets/sprites/bikkuriman.png');
        this.load.image('block', 'assets/sprites/block.png');
        this.load.image('can', 'assets/sprites/cokecan.png');
    }

    create ()
    {
        const group = this.add.group();

        group.create(230, 200, 'atari');
        group.create(400, 200, 'phaser');
        group.create(480, 200, 'bikku');
        group.create(540, 200, 'block');
        group.create(600, 200, 'can');

        this.input.on('pointerdown', pointer =>
        {

            //  Shuffle the children
            const children = Phaser.Actions.Shuffle(group.getChildren());

            //  Assign their new depth based on their position within the Group

            for (let i = 0; i < children.length; i++)
            {
                children[i].setDepth(i);
            }

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] sprite pool ==========
class Example extends Phaser.Scene
{
    captionTextFormat =
        `Total:    %1
        Max:      %2
        Active:   %3
        Inactive: %4
        Used:     %5
        Free:     %6
        Full:     %7`;

    captionStyle = {
        fill: '#7fdbff',
        fontFamily: 'monospace',
        lineSpacing: 4
    };

    caption;
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('space', 'assets/skies/space.jpg');
        this.load.spritesheet('alien', 'assets/tests/invaders/invader1.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        this.anims.create({
            key: 'creep',
            frames: this.anims.generateFrameNumbers('alien', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });

        this.add.image(400, 300, 'space');

        this.group = this.add.group({
            defaultKey: 'alien',
            maxSize: 100,
            createCallback: function (alien)
            {
                alien.setName(`alien${this.getLength()}`);
                console.log('Created', alien.name);
            },
            removeCallback: function (alien)
            {
                console.log('Removed', alien.name);
            }
        });

        // You could also fill the group first:
        // group.createMultiple({
        //     active: false,
        //     key: group.defaultKey,
        //     repeat: group.maxSize - 1
        // });

        this.caption = this.add.text(16, 16, '', this.captionStyle);

        this.time.addEvent({
            delay: 100,
            loop: true,
            callback: () => this.addAlien()
        });
    }

    update ()
    {
        Phaser.Actions.IncY(this.group.getChildren(), 1);

        this.group.children.forEach(alien =>
        {
            if (alien.y > 600)
            {
                this.group.killAndHide(alien);
            }
        });

        this.caption.setText(Phaser.Utils.String.Format(this.captionTextFormat, [
            this.group.getLength(),
            this.group.maxSize,
            this.group.countActive(true),
            this.group.countActive(false),
            this.group.getTotalUsed(),
            this.group.getTotalFree(),
            this.group.isFull()
        ]));
    }

    activateAlien (alien)
    {
        alien
            .setActive(true)
            .setVisible(true)
            .setTint(Phaser.Display.Color.RandomRGB().color)
            .play('creep');
    }

    addAlien ()
    {
        // Random position above screen
        const x = Phaser.Math.Between(250, 800);
        const y = Phaser.Math.Between(-64, 0);

        // Find first inactive sprite in group or add new sprite, and set position
        const alien = this.group.get(x, y);

        // None free or already at maximum amount of sprites in group
        if (!alien) { return; }

        this.activateAlien(alien);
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


// ========== [game objects > group] swirl ==========
class Example extends Phaser.Scene
{
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bar', 'assets/sprites/flectrum.png');
    }

    create ()
    {
        this.group = this.add.group({ key: 'bar', frameQuantity: 32, setXY: { x: 400, y: 300 }, setScale: { x: 2, y: 6 } });
    }

    update ()
    {
        Phaser.Actions.Rotate(this.group.getChildren(), 0.005, 0.0005);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create child ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaser', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const group = this.add.group();

        //  Create a Sprite via the group.

        //  The Sprite is added to the Scene display list, and to the group, at the same time.

        group.create(400, 300, 'phaser');

        //  The above is a short-cut for:
        //  var sprite = this.add.sprite(400, 300, 'phaser');
        //  group.add(sprite);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create invaders ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('invader1', 'assets/tests/invaders/invader1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('invader2', 'assets/tests/invaders/invader2.png', { frameWidth: 44, frameHeight: 32 });
        this.load.spritesheet('invader3', 'assets/tests/invaders/invader3.png', { frameWidth: 48, frameHeight: 32 });
    }

    create ()
    {
        const invader1 = this.add.group({ key: 'invader1', frame: 0, repeat: 13, setXY: { x: 32, y: 100, stepX: 40 } });

        const invader2 = this.add.group([
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148, stepX: 52 } },
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148 + 48, stepX: 52 } }
        ]);

        const invader3 = this.add.group([
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96, stepX: 58 } },
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96 + 48, stepX: 58 } }
        ]);

        Phaser.Actions.IncX(invader1.getChildren(), 100);
        Phaser.Actions.IncX(invader2.getChildren(), 100);
        Phaser.Actions.IncX(invader3.getChildren(), 100);

        Phaser.Actions.SetTint(invader1.getChildren(), 0xff0000);
        Phaser.Actions.SetTint(invader2.getChildren(), 0x00ff00);
        Phaser.Actions.SetTint(invader3.getChildren(), 0x00ffff);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create multiple keys ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
        this.load.spritesheet('veg', 'assets/sprites/fruitnveg32wh37.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        const group = this.add.group();

        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4] });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], repeat: 1 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2], frameQuantity: 3 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2], frameQuantity: 2, repeat: 1 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], randomKey: true });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], randomFrame: true });
        group.createMultiple({ key: [ 'diamonds', 'veg' ], frame: [ 0,1,2,3,4 ], randomFrame: true, frameQuantity: 2 });

        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], randomKey: true, frameQuantity: 2 });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3,4], yoyo: true });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2], frameQuantity: 2, yoyo: true });
        // group.createMultiple({ key: ['diamonds', 'veg'], frame: [0,1,2,3], repeat: 4, max: 15 });

        Phaser.Actions.SetXY(group.getChildren(), 32, 100, 32);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] create multiple ==========
class Example extends Phaser.Scene
{
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        this.group = this.add.group();

        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4] });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], repeat: 1 });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], frameQuantity: 4 });
        this.group.createMultiple({ key: 'diamonds', frame: [ 0,1,2,3,4 ], frameQuantity: 2, repeat: 1 });

        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], randomFrame: true });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], randomFrame: true, frameQuantity: 2 });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], yoyo: true });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], frameQuantity: 2, yoyo: true });
        // group.createMultiple({ key: 'diamonds', frame: [0,1,2,3,4], repeat: 4, max: 12 });

        Phaser.Actions.SetXY(this.group.getChildren(), 32, 100, 32);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] destroy child ==========
class Example extends Phaser.Scene
{
    text;
    i = 0;
    hsv;
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('invader', 'assets/tests/invaders/invader3.png', { frameWidth: 48, frameHeight: 32 });
    }

    create ()
    {
        this.hsv = Phaser.Display.Color.HSVColorWheel();

        //  Create some invaders
        this.group = this.add.group({ key: 'invader', frame: 0, repeat: 53 });

        //  And some debug text
        this.text = this.add.text(10, 10, 'Invaders: 54', { font: '16px Courier', fill: '#00ff00' });

        const invaders = this.group.getChildren();

        //  Align them in a grid
        Phaser.Actions.GridAlign(this.group.getChildren(), { width: 9, cellWidth: 58, cellHeight: 48, x: 132, y: 148 });

        //  On each click, kill a sprite
        this.input.on('pointerup', event =>
        {

            //  Get a random sprite from the local array
            const invader = Phaser.Utils.Array.RemoveRandomElement(invaders);

            if (invader)
            {
                //  Then destroy it. This will fire a 'destroy' event that the Group will hear
                //  and then it'll automatically remove itself from the Group.
                invader.destroy();
            }

            console.log(this.group.getChildren());

        }, this);
    }

    update ()
    {
        this.text.setText(`Invaders: ${this.group.getLength()}`);

        const tint = this.hsv[this.i];

        Phaser.Actions.SetTint(this.group.getChildren(), tint.color);

        this.i++;

        if (this.i === this.hsv.length)
        {
            this.i = 0;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] multiple adds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  We can pass in multiple config objects to a Group
        //  and it will create the children in turn.

        const group = this.add.group([
            {
                key: 'diamonds',
                frame: [ 0, 1, 2, 3, 4 ],
                setXY:
                {
                    x: 100,
                    y: 100,
                    stepX: 64,
                    stepY: 64
                }
            },
            {
                key: 'diamonds',
                frame: [ 0, 1, 2, 3, 4 ],
                setXY:
                {
                    x: 356,
                    y: 100,
                    stepX: -64,
                    stepY: 64
                }
            }
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] random frame ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('bobs', 'assets/sprites/bobs-by-cleathley.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        //  This will create a Group with 400 children.
        //  Each child will use the 'bobs' texture and a random frame number between 0 and 399 (inclusive)
        //  Change 'randomFrame' to false to see the difference it makes

        const group = this.make.group({
            key: 'bobs',
            frame: Phaser.Utils.Array.NumberArray(0, 399),
            randomFrame: true,
            gridAlign: {
                x: 16,
                y: 16,
                width: 25,
                height: 25,
                cellWidth: 32,
                cellHeight: 32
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


// ========== [game objects > group] set rotation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bar', 'assets/sprites/flectrum.png');
    }

    create ()
    {
        const group = this.add.group({
            key: 'bar',
            repeat: 32,
            setXY: { x: 400, y: 300 },
            setRotation: { value: 0, step: 0.06 },
            setScale: { x: 6 }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set scale ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bar', 'assets/sprites/flectrum.png');
    }

    create ()
    {
        const group = this.add.group({
            key: 'bar',
            frameQuantity: 32,
            setXY: { x: 400, y: 300 },
            setRotation: { value: 0, step: 0.1 },
            setScale: { x: 1, y: 2, stepY: 0.1 }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set x ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  Create 5 sprites in our group  (one per frame)

        //  Use the setXY object to set the positions on them all to be x: 100 + 64px spacing (the stepX value) by 100.

        const group = this.add.group({
            key: 'diamonds',
            frame: [ 0, 1, 2, 3, 4 ],
            setXY:
            {
                x: 100,
                y: 100,
                stepX: 64
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set xy ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  Create 5 sprites in our group (one per frame)

        //  Use the setXY object to set the positions on them all to be 100 x 100 + 64px spacing (the stepX/Y values)

        const group = this.add.group({
            key: 'diamonds',
            frame: [ 0, 1, 2, 3, 4 ],
            setXY:
            {
                x: 100,
                y: 100,
                stepX: 64,
                stepY: 64
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] set y ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        //  Create 5 sprites in our group (one per frame)

        //  Use the setXY object to set the positions on them all to be 100 x 100 + 64px Y spacing (the stepY value)

        const group = this.add.group({
            key: 'diamonds',
            frame: [ 0, 1, 2, 3, 4 ],
            setXY:
            {
                x: 100,
                y: 100,
                stepY: 64
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] shuffle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaser', 'assets/sprites/phaser.png');
        this.load.image('atari', 'assets/sprites/atari400.png');
        this.load.image('bikku', 'assets/sprites/bikkuriman.png');
        this.load.image('block', 'assets/sprites/block.png');
        this.load.image('can', 'assets/sprites/cokecan.png');
    }

    create ()
    {
        const group = this.add.group();

        group.create(230, 200, 'atari');
        group.create(400, 200, 'phaser');
        group.create(480, 200, 'bikku');
        group.create(540, 200, 'block');
        group.create(600, 200, 'can');

        this.input.on('pointerdown', pointer =>
        {

            //  Shuffle the children
            const children = Phaser.Actions.Shuffle(group.getChildren());

            //  Assign their new depth based on their position within the Group

            for (let i = 0; i < children.length; i++)
            {
                children[i].setDepth(i);
            }

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > group] sprite pool ==========
class Example extends Phaser.Scene
{
    captionTextFormat =
        `Total:    %1
        Max:      %2
        Active:   %3
        Inactive: %4
        Used:     %5
        Free:     %6
        Full:     %7`;

    captionStyle = {
        fill: '#7fdbff',
        fontFamily: 'monospace',
        lineSpacing: 4
    };

    caption;
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('space', 'assets/skies/space.jpg');
        this.load.spritesheet('alien', 'assets/tests/invaders/invader1.png', { frameWidth: 32, frameHeight: 32 });
    }

    create ()
    {
        this.anims.create({
            key: 'creep',
            frames: this.anims.generateFrameNumbers('alien', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });

        this.add.image(400, 300, 'space');

        this.group = this.add.group({
            defaultKey: 'alien',
            maxSize: 100,
            createCallback: function (alien)
            {
                alien.setName(`alien${this.getLength()}`);
                console.log('Created', alien.name);
            },
            removeCallback: function (alien)
            {
                console.log('Removed', alien.name);
            }
        });

        // You could also fill the group first:
        // group.createMultiple({
        //     active: false,
        //     key: group.defaultKey,
        //     repeat: group.maxSize - 1
        // });

        this.caption = this.add.text(16, 16, '', this.captionStyle);

        this.time.addEvent({
            delay: 100,
            loop: true,
            callback: () => this.addAlien()
        });
    }

    update ()
    {
        Phaser.Actions.IncY(this.group.getChildren(), 1);

        this.group.children.forEach(alien =>
        {
            if (alien.y > 600)
            {
                this.group.killAndHide(alien);
            }
        });

        this.caption.setText(Phaser.Utils.String.Format(this.captionTextFormat, [
            this.group.getLength(),
            this.group.maxSize,
            this.group.countActive(true),
            this.group.countActive(false),
            this.group.getTotalUsed(),
            this.group.getTotalFree(),
            this.group.isFull()
        ]));
    }

    activateAlien (alien)
    {
        alien
            .setActive(true)
            .setVisible(true)
            .setTint(Phaser.Display.Color.RandomRGB().color)
            .play('creep');
    }

    addAlien ()
    {
        // Random position above screen
        const x = Phaser.Math.Between(250, 800);
        const y = Phaser.Math.Between(-64, 0);

        // Find first inactive sprite in group or add new sprite, and set position
        const alien = this.group.get(x, y);

        // None free or already at maximum amount of sprites in group
        if (!alien) { return; }

        this.activateAlien(alien);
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


// ========== [game objects > group] swirl ==========
class Example extends Phaser.Scene
{
    group;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bar', 'assets/sprites/flectrum.png');
    }

    create ()
    {
        this.group = this.add.group({ key: 'bar', frameQuantity: 32, setXY: { x: 400, y: 300 }, setScale: { x: 2, y: 6 } });
    }

    update ()
    {
        Phaser.Actions.Rotate(this.group.getChildren(), 0.005, 0.0005);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


