// ========== [game objects > rope] animated rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-grave.png');
        this.load.spritesheet('skeleton', 'assets/rope/skeleton.png', { frameWidth: 1580 / 2, frameHeight: 932 / 2 });
    }

    create ()
    {
        this.bg = this.add.tileSprite(400, 100, 2000, 1143, 'bg');

        this.anims.create({
            key: 'skeletonRun',
            repeat: -1,
            frameRate: 10,
            frames: this.anims.generateFrameNumbers('skeleton', { start: 0, end: 7 }),
        });

        //  Ropes support animations in the same way that Sprites do.
        //  There are some limitations - the main one being that they do not support custom offsets.
        //  But on the whole, you can animation a Rope just like you would a Sprite, for some neat effects.
        this.rope = this.add.rope(400, 350, 'skeleton', 0, 12, false);

        this.rope.play('skeletonRun');
    }

    update ()
    {
        this.bg.tilePositionX += 2;

        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 12;
            }
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d002d',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] draw rope gradient ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.ropes = [];
        this.count = 0;
    }

    preload ()
    {
        this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-chalk.jpg');
        this.load.image('block', 'assets/rope/6x6.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const debug = this.add.graphics().fillStyle(0xffffff);

        const distance = 6;
        const prev = new Phaser.Math.Vector2();

        const hsl = Phaser.Display.Color.HSVColorWheel();

        let colorIndex = 0;
        let points = [];
        let colors = [];

        this.input.on('pointerdown', (pointer) => {

            points = [];
            colors = [];
            colorIndex = 0;

            prev.x = pointer.x;
            prev.y = pointer.y;
    
            points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));
            colors.push(hsl[0].color);

            debug.fillStyle(hsl[0].color);
            debug.fillRect(pointer.x - 1, pointer.y - 1, 3, 3);
    
        });
  
        this.input.on('pointermove', (pointer) => {

            if (pointer.isDown)
            {
                const x = pointer.x;
                const y = pointer.y;
    
                if (Phaser.Math.Distance.Between(x, y, prev.x, prev.y) > distance)
                {
                    prev.x = x;
                    prev.y = y;
    
                    points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));
                    colors.push(hsl[colorIndex].color);
    
                    debug.fillStyle(hsl[colorIndex].color);
                    debug.fillRect(pointer.x, pointer.y, 2, 2);

                    colorIndex = Phaser.Math.Wrap(colorIndex + 2, 0, 359);
                }
            }
    
        });
    
        this.input.on('pointerup', () => {

            debug.clear();

            const rope = this.add.rope(0, 0, 'block', null, points, true, colors);

            this.ropes.push(rope);

        });

        this.add.text(10, 10, 'Draw with the mouse', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1).setDepth(1);
    }

    update ()
    {
        this.count += 0.5;

        this.ropes.forEach((rope) => {

            let points = rope.points;

            for (let i = 0; i < points.length; i++)
            {
                points[i].x += Math.cos(i * 0.5 + this.count);
            }
    
            rope.setDirty();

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

let game = new Phaser.Game(config);


// ========== [game objects > rope] draw rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.ropes = [];
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pipe1', 'assets/rope/pipe1.png');
        this.load.image('pipe2', 'assets/rope/pipe2.png');
        this.load.image('pipe3', 'assets/rope/pipe3.png');
        this.load.image('pipe4', 'assets/rope/phaser3-logo.png');
    }

    create ()
    {
        const debug = this.add.graphics().fillStyle(0xffffff);

        const distance = 10;
        const prev = new Phaser.Math.Vector2();

        let pipe = 1;
        let points = [];

        this.input.on('pointerdown', (pointer) => {

            points = [];

            prev.x = pointer.x;
            prev.y = pointer.y;
    
            points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));

            debug.fillRect(pointer.x, pointer.y, 2, 2);
    
        });
  
        this.input.on('pointermove', (pointer) => {

            if (pointer.isDown)
            {
                const x = pointer.x;
                const y = pointer.y;
    
                if (Phaser.Math.Distance.Between(x, y, prev.x, prev.y) > distance)
                {
                    prev.x = x;
                    prev.y = y;
    
                    points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));
    
                    debug.fillRect(pointer.x, pointer.y, 2, 2);
                }
            }
    
        });
    
        this.input.on('pointerup', (pointer) => {

            debug.clear();

            const rope = this.add.rope(0, 0, 'pipe' + pipe, null, points);

            this.ropes.push(rope);

            pipe++;

            if (pipe === 5)
            {
                pipe = 1;
            }

        });

        this.add.text(10, 10, 'Draw with the mouse', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1).setDepth(1);
    }

    update ()
    {
        this.count += 0.1;

        this.ropes.forEach((rope) => {

            let points = rope.points;

            for (let i = 0; i < points.length; i++)
            {
                if (rope.horizontal)
                {
                    points[i].y += Math.sin(i * 0.15 + this.count) * 2;
                }
                else
                {
                    points[i].x += Math.sin(i * 0.25 + this.count) * 2;
                }
            }
    
            rope.setDirty();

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

let game = new Phaser.Game(config);


// ========== [game objects > rope] flip rope xy ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-woof.png');
        this.load.image('dog', 'assets/rope/doggo.png');
        this.load.atlas('ui', 'assets/rope/ui-icons.png', 'assets/rope/ui-icons.json');
    }

    create ()
    {
        this.add.tileSprite(400, 300, 800, 600, 'bg');

        this.add.text(10, 10, 'Click the arrows to flip', { font: '16px Courier', fill: '#000000' }).setShadow(1, 1, '#ffffff');

        const rope = this.add.rope(400, 300, 'dog', null, 12);

        const hFlip = this.add.image(80, 600-64, 'ui', 'forward-pink').setInteractive();
        const vFlip = this.add.image(800-70, 600-80, 'ui', 'forward-pink').setAngle(-90).setInteractive();

        hFlip.on('pointerdown', () => {

            rope.toggleFlipX();

        });

        vFlip.on('pointerdown', () => {

            rope.toggleFlipY();

        });

        this.rope = rope;
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.5 + this.count) * 10;
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] horizontal rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-red.png');
        this.load.image('banner', 'assets/rope/fade-one.png');
    }

    create ()
    {
        this.add.image(512, 300, 'bg');

        //  This creates a Rope Game Object.
        //  The value 20 instructs the Rope to split itself into 20 segments.
        //  The rope will be split horizontally, with the vertices arranged in a horizontal strip.

        //  The minimum number of segments you can have are 1, which is the same as a quad.
        //  The rope will use the defined texture to determine its width. The texture will not
        //  repeat should the Rope be shorter / longer, it will instead stretch (or shrink)
        this.rope = this.add.rope(400, 300, 'banner', null, 20);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.5 + this.count) * 16;
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] rope as a mask ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dragonball', 'assets/rope/dragonball.png');
        this.load.image('mha', 'assets/rope/mha.jpg');
    }

    create ()
    {
        const rope = this.add.rope(400, 300, 'dragonball', null, 8, false);

        this.rope = rope;

        const bg = this.add.image(300, 300, 'mha');

        bg.enableFilters().filters.external.addMask(rope);

        this.tweens.add({
            targets: bg,
            x: 500,
            ease: 'sine.inOut',
            yoyo: true,
            duration: 2000,
            repeat: -1
        });

        this.add.text(10, 10, 'Using a Rope as a mask', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 20;
            }
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] rope with a mask ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('patchouli', 'assets/rope/patchouli.png');
        this.load.image('wwy', 'assets/rope/weathering-with-you.jpg');
    }

    create ()
    {
        const rope = this.add.rope(400, 300, 'wwy', null, 16).setScale(0.7);

        const mask = this.make.image({ x: 200, y: 300, key: 'patchouli' }, false);

        rope.enableFilters().filters.external.addMask(mask);

        this.rope = rope;

        this.tweens.add({
            targets: mask,
            x: 600,
            ease: 'sine.inOut',
            yoyo: true,
            duration: 2000,
            repeat: -1
        });

        this.add.text(10, 10, 'A Rope with a mask', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 20;
            }
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] rope with shader texture ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.glsl('bundle', 'assets/rope/bundle6.glsl.js');
    }

    create ()
    {
        //  Create our Shader
        const shader = this.add.shader('RayTracer', 0, 0, 700, 500);

        //  Set it to render to a texture
        shader.setRenderToTexture('shaderTexture');

        //  Create our Rope, using the shader texture
        const rope = this.add.rope(400, 300, 'shaderTexture', null, 16);

        //  Some shaders require us to flipY, like this one:
        rope.setFlipY(true);

        this.rope = rope;

        this.add.text(10, 10, 'Rope using a Shader for a texture', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 10;
            }
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] single alpha rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/underwater.jpg');
        this.load.image('snake', 'assets/rope/snake.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg').setScale(1.1);

        this.rope = this.add.rope(400, 300, 'snake', null, 64);

        //  You can set the alpha of a Rope just like any other Game Object
        //  You can also set the alpha for each vertice in the Rope.
        //  If you do that, this alpha value is multiplied with the vertice alpha.

        this.tweens.add({
            targets: this.rope,
            alpha: 0.1,
            ease: 'sine.inout',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.15 + this.count) * 24;
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] split alpha rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-neon.png');
        this.load.image('snake', 'assets/rope/batman-logo.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.rope = this.add.rope(400, 300, 'snake', null, 64);

        //  By providing 2 values to the `setAlphas` function
        //  we can set the alpha across the whole Rope from top to bottom:
        this.rope.setAlphas(1, 0.3);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.15 + this.count) * 20;
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] vertex tint rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.hsl;
        this.count = 0;
        this.colorCount = 0;
        this.ropes = [];
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-geo-grey.jpg');
        this.load.image('glassblock', 'assets/rope/glassblock.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const hsl = Phaser.Display.Color.HSVColorWheel();

        const rope1 = this.add.rope(400, 150, 'glassblock', null, 32);
        
        //  Here we'll modify the Rope.colors array to use the HSV color values:

        for (let i = 0; i < rope1.colors.length; i++)
        {
            rope1.colors[i] = hsl[Math.floor(hsl.length / rope1.colors.length) * i].color;
        }

        const rope2 = this.add.rope(400, 300, 'glassblock', null, 32);
        
        //  In this Rope, each vertex will have a random color from the HSV color wheel:

        for (let i = 0; i < rope2.colors.length; i++)
        {
            rope2.colors[i] = Phaser.Utils.Array.GetRandom(hsl).color;
        }

        const rope3 = this.add.rope(400, 450, 'glassblock', null, 32);
        
        //  This Rope is updated in the `update` method, to cycle the color values through it:

        for (let i = 0; i < rope3.colors.length; i++)
        {
            rope3.colors[i] = hsl[i].color;
        }

        this.ropes.push(rope1, rope2, rope3);

        this.hsl = hsl;
    }

    update ()
    {
        this.count += 0.1;
        this.colorCount++;

        //  Color cycle rope3
        const rope3 = this.ropes[2];

        for (let i = 0; i < rope3.colors.length; i++)
        {
            let colorIndex = Phaser.Math.Wrap(this.colorCount + i, 0, this.hsl.length);

            rope3.colors[i] = this.hsl[colorIndex].color;
        }

        this.ropes.forEach((rope) => {

            let points = rope.points;

            for (let i = 0; i < points.length; i++)
            {
                points[i].y = Math.sin(i * 0.15 + this.count) * 24;
            }
    
            rope.setDirty();
    
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] vertical rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-meadow.png');
        this.load.image('pikachu', 'assets/rope/pikachu.png');
    }

    create ()
    {
        this.add.image(400, 240, 'bg').setScale(0.8);

        //  This creates a Rope Game Object.
        //  The value 16 instructs the Rope to split itself into 16 segments.
        //  The boolean value 'false' defines the Rope segments as being vertically aligned, rather than horizontally.
        this.rope = this.add.rope(450, 300, 'pikachu', null, 16, false);

        //  You could also call this method instead:
        
        // this.rope.setVertical(16);

        //  However, it will recalculate all of the point, color and alpha data, so if you can set it in the constructor
        //  instead, it makes much more sense.
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].x = Math.sin(i * 0.3 + this.count) * 16;
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] animated rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-grave.png');
        this.load.spritesheet('skeleton', 'assets/rope/skeleton.png', { frameWidth: 1580 / 2, frameHeight: 932 / 2 });
    }

    create ()
    {
        this.bg = this.add.tileSprite(400, 100, 2000, 1143, 'bg');

        this.anims.create({
            key: 'skeletonRun',
            repeat: -1,
            frameRate: 10,
            frames: this.anims.generateFrameNumbers('skeleton', { start: 0, end: 7 }),
        });

        //  Ropes support animations in the same way that Sprites do.
        //  There are some limitations - the main one being that they do not support custom offsets.
        //  But on the whole, you can animation a Rope just like you would a Sprite, for some neat effects.
        this.rope = this.add.rope(400, 350, 'skeleton', 0, 12, false);

        this.rope.play('skeletonRun');
    }

    update ()
    {
        this.bg.tilePositionX += 2;

        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 12;
            }
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d002d',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] draw rope gradient ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.ropes = [];
        this.count = 0;
    }

    preload ()
    {
        this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-chalk.jpg');
        this.load.image('block', 'assets/rope/6x6.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const debug = this.add.graphics().fillStyle(0xffffff);

        const distance = 6;
        const prev = new Phaser.Math.Vector2();

        const hsl = Phaser.Display.Color.HSVColorWheel();

        let colorIndex = 0;
        let points = [];
        let colors = [];

        this.input.on('pointerdown', (pointer) => {

            points = [];
            colors = [];
            colorIndex = 0;

            prev.x = pointer.x;
            prev.y = pointer.y;
    
            points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));
            colors.push(hsl[0].color);

            debug.fillStyle(hsl[0].color);
            debug.fillRect(pointer.x - 1, pointer.y - 1, 3, 3);
    
        });
  
        this.input.on('pointermove', (pointer) => {

            if (pointer.isDown)
            {
                const x = pointer.x;
                const y = pointer.y;
    
                if (Phaser.Math.Distance.Between(x, y, prev.x, prev.y) > distance)
                {
                    prev.x = x;
                    prev.y = y;
    
                    points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));
                    colors.push(hsl[colorIndex].color);
    
                    debug.fillStyle(hsl[colorIndex].color);
                    debug.fillRect(pointer.x, pointer.y, 2, 2);

                    colorIndex = Phaser.Math.Wrap(colorIndex + 2, 0, 359);
                }
            }
    
        });
    
        this.input.on('pointerup', () => {

            debug.clear();

            const rope = this.add.rope(0, 0, 'block', null, points, true, colors);

            this.ropes.push(rope);

        });

        this.add.text(10, 10, 'Draw with the mouse', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1).setDepth(1);
    }

    update ()
    {
        this.count += 0.5;

        this.ropes.forEach((rope) => {

            let points = rope.points;

            for (let i = 0; i < points.length; i++)
            {
                points[i].x += Math.cos(i * 0.5 + this.count);
            }
    
            rope.setDirty();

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

let game = new Phaser.Game(config);


// ========== [game objects > rope] draw rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.ropes = [];
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pipe1', 'assets/rope/pipe1.png');
        this.load.image('pipe2', 'assets/rope/pipe2.png');
        this.load.image('pipe3', 'assets/rope/pipe3.png');
        this.load.image('pipe4', 'assets/rope/phaser3-logo.png');
    }

    create ()
    {
        const debug = this.add.graphics().fillStyle(0xffffff);

        const distance = 10;
        const prev = new Phaser.Math.Vector2();

        let pipe = 1;
        let points = [];

        this.input.on('pointerdown', (pointer) => {

            points = [];

            prev.x = pointer.x;
            prev.y = pointer.y;
    
            points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));

            debug.fillRect(pointer.x, pointer.y, 2, 2);
    
        });
  
        this.input.on('pointermove', (pointer) => {

            if (pointer.isDown)
            {
                const x = pointer.x;
                const y = pointer.y;
    
                if (Phaser.Math.Distance.Between(x, y, prev.x, prev.y) > distance)
                {
                    prev.x = x;
                    prev.y = y;
    
                    points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));
    
                    debug.fillRect(pointer.x, pointer.y, 2, 2);
                }
            }
    
        });
    
        this.input.on('pointerup', (pointer) => {

            debug.clear();

            const rope = this.add.rope(0, 0, 'pipe' + pipe, null, points);

            this.ropes.push(rope);

            pipe++;

            if (pipe === 5)
            {
                pipe = 1;
            }

        });

        this.add.text(10, 10, 'Draw with the mouse', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1).setDepth(1);
    }

    update ()
    {
        this.count += 0.1;

        this.ropes.forEach((rope) => {

            let points = rope.points;

            for (let i = 0; i < points.length; i++)
            {
                if (rope.horizontal)
                {
                    points[i].y += Math.sin(i * 0.15 + this.count) * 2;
                }
                else
                {
                    points[i].x += Math.sin(i * 0.25 + this.count) * 2;
                }
            }
    
            rope.setDirty();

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

let game = new Phaser.Game(config);


// ========== [game objects > rope] flip rope xy ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-woof.png');
        this.load.image('dog', 'assets/rope/doggo.png');
        this.load.atlas('ui', 'assets/rope/ui-icons.png', 'assets/rope/ui-icons.json');
    }

    create ()
    {
        this.add.tileSprite(400, 300, 800, 600, 'bg');

        this.add.text(10, 10, 'Click the arrows to flip', { font: '16px Courier', fill: '#000000' }).setShadow(1, 1, '#ffffff');

        const rope = this.add.rope(400, 300, 'dog', null, 12);

        const hFlip = this.add.image(80, 600-64, 'ui', 'forward-pink').setInteractive();
        const vFlip = this.add.image(800-70, 600-80, 'ui', 'forward-pink').setAngle(-90).setInteractive();

        hFlip.on('pointerdown', () => {

            rope.toggleFlipX();

        });

        vFlip.on('pointerdown', () => {

            rope.toggleFlipY();

        });

        this.rope = rope;
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.5 + this.count) * 10;
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] horizontal rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-red.png');
        this.load.image('banner', 'assets/rope/fade-one.png');
    }

    create ()
    {
        this.add.image(512, 300, 'bg');

        //  This creates a Rope Game Object.
        //  The value 20 instructs the Rope to split itself into 20 segments.
        //  The rope will be split horizontally, with the vertices arranged in a horizontal strip.

        //  The minimum number of segments you can have are 1, which is the same as a quad.
        //  The rope will use the defined texture to determine its width. The texture will not
        //  repeat should the Rope be shorter / longer, it will instead stretch (or shrink)
        this.rope = this.add.rope(400, 300, 'banner', null, 20);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.5 + this.count) * 16;
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] rope as a mask ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dragonball', 'assets/rope/dragonball.png');
        this.load.image('mha', 'assets/rope/mha.jpg');
    }

    create ()
    {
        const rope = this.add.rope(400, 300, 'dragonball', null, 8, false);

        this.rope = rope;

        const bg = this.add.image(300, 300, 'mha');

        bg.enableFilters().filters.external.addMask(rope);

        this.tweens.add({
            targets: bg,
            x: 500,
            ease: 'sine.inOut',
            yoyo: true,
            duration: 2000,
            repeat: -1
        });

        this.add.text(10, 10, 'Using a Rope as a mask', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 20;
            }
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] rope with a mask ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('patchouli', 'assets/rope/patchouli.png');
        this.load.image('wwy', 'assets/rope/weathering-with-you.jpg');
    }

    create ()
    {
        const rope = this.add.rope(400, 300, 'wwy', null, 16).setScale(0.7);

        const mask = this.make.image({ x: 200, y: 300, key: 'patchouli' }, false);

        rope.enableFilters().filters.external.addMask(mask);

        this.rope = rope;

        this.tweens.add({
            targets: mask,
            x: 600,
            ease: 'sine.inOut',
            yoyo: true,
            duration: 2000,
            repeat: -1
        });

        this.add.text(10, 10, 'A Rope with a mask', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 20;
            }
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] rope with shader texture ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.glsl('bundle', 'assets/rope/bundle6.glsl.js');
    }

    create ()
    {
        //  Create our Shader
        const shader = this.add.shader('RayTracer', 0, 0, 700, 500);

        //  Set it to render to a texture
        shader.setRenderToTexture('shaderTexture');

        //  Create our Rope, using the shader texture
        const rope = this.add.rope(400, 300, 'shaderTexture', null, 16);

        //  Some shaders require us to flipY, like this one:
        rope.setFlipY(true);

        this.rope = rope;

        this.add.text(10, 10, 'Rope using a Shader for a texture', { font: '16px Courier', fill: '#ffffff' }).setShadow(1, 1);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            if (this.rope.horizontal)
            {
                points[i].y = Math.sin(i * 0.5 + this.count) * 10;
            }
            else
            {
                points[i].x = Math.sin(i * 0.5 + this.count) * 10;
            }
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


// ========== [game objects > rope] single alpha rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/underwater.jpg');
        this.load.image('snake', 'assets/rope/snake.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg').setScale(1.1);

        this.rope = this.add.rope(400, 300, 'snake', null, 64);

        //  You can set the alpha of a Rope just like any other Game Object
        //  You can also set the alpha for each vertice in the Rope.
        //  If you do that, this alpha value is multiplied with the vertice alpha.

        this.tweens.add({
            targets: this.rope,
            alpha: 0.1,
            ease: 'sine.inout',
            duration: 2000,
            yoyo: true,
            repeat: -1
        });
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.15 + this.count) * 24;
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] split alpha rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-neon.png');
        this.load.image('snake', 'assets/rope/batman-logo.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.rope = this.add.rope(400, 300, 'snake', null, 64);

        //  By providing 2 values to the `setAlphas` function
        //  we can set the alpha across the whole Rope from top to bottom:
        this.rope.setAlphas(1, 0.3);
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].y = Math.sin(i * 0.15 + this.count) * 20;
        }

        this.rope.setDirty();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] vertex tint rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.hsl;
        this.count = 0;
        this.colorCount = 0;
        this.ropes = [];
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-geo-grey.jpg');
        this.load.image('glassblock', 'assets/rope/glassblock.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const hsl = Phaser.Display.Color.HSVColorWheel();

        const rope1 = this.add.rope(400, 150, 'glassblock', null, 32);
        
        //  Here we'll modify the Rope.colors array to use the HSV color values:

        for (let i = 0; i < rope1.colors.length; i++)
        {
            rope1.colors[i] = hsl[Math.floor(hsl.length / rope1.colors.length) * i].color;
        }

        const rope2 = this.add.rope(400, 300, 'glassblock', null, 32);
        
        //  In this Rope, each vertex will have a random color from the HSV color wheel:

        for (let i = 0; i < rope2.colors.length; i++)
        {
            rope2.colors[i] = Phaser.Utils.Array.GetRandom(hsl).color;
        }

        const rope3 = this.add.rope(400, 450, 'glassblock', null, 32);
        
        //  This Rope is updated in the `update` method, to cycle the color values through it:

        for (let i = 0; i < rope3.colors.length; i++)
        {
            rope3.colors[i] = hsl[i].color;
        }

        this.ropes.push(rope1, rope2, rope3);

        this.hsl = hsl;
    }

    update ()
    {
        this.count += 0.1;
        this.colorCount++;

        //  Color cycle rope3
        const rope3 = this.ropes[2];

        for (let i = 0; i < rope3.colors.length; i++)
        {
            let colorIndex = Phaser.Math.Wrap(this.colorCount + i, 0, this.hsl.length);

            rope3.colors[i] = this.hsl[colorIndex].color;
        }

        this.ropes.forEach((rope) => {

            let points = rope.points;

            for (let i = 0; i < points.length; i++)
            {
                points[i].y = Math.sin(i * 0.15 + this.count) * 24;
            }
    
            rope.setDirty();
    
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000088',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > rope] vertical rope ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rope;
        this.count = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/rope/background-meadow.png');
        this.load.image('pikachu', 'assets/rope/pikachu.png');
    }

    create ()
    {
        this.add.image(400, 240, 'bg').setScale(0.8);

        //  This creates a Rope Game Object.
        //  The value 16 instructs the Rope to split itself into 16 segments.
        //  The boolean value 'false' defines the Rope segments as being vertically aligned, rather than horizontally.
        this.rope = this.add.rope(450, 300, 'pikachu', null, 16, false);

        //  You could also call this method instead:
        
        // this.rope.setVertical(16);

        //  However, it will recalculate all of the point, color and alpha data, so if you can set it in the constructor
        //  instead, it makes much more sense.
    }

    update ()
    {
        this.count += 0.1;

        let points = this.rope.points;

        for (let i = 0; i < points.length; i++)
        {
            points[i].x = Math.sin(i * 0.3 + this.count) * 16;
        }

        this.rope.setDirty();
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

let game = new Phaser.Game(config);


