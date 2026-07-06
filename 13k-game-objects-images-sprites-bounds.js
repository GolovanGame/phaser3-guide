// ========== [game objects > images] blend test ==========
class Example extends Phaser.Scene
{
    image1;
    image0;
    t = 0;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('p0', 'assets/particles/red.png');
        this.load.image('p1', 'assets/particles/yellow.png');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const bunny = this.add.image(400, 300, 'bunny');
        this.image0 = this.add.image(400 - 15, 300, 'p0');
        this.image1 = this.add.image(400 + 15, 300, 'p1');
        this.image0.blendMode = 'ADD';
        this.image1.blendMode = 'ADD';
    }

    update ()
    {
        this.image0.y = this.image1.y = 300 + Math.sin(this.t) * 100;
        this.t += 0.01;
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


// ========== [game objects > images] custom game object ==========
class EnemyRobot extends Phaser.GameObjects.Sprite {

    constructor (scene, x, y)
    {
        super(scene, x, y);

        this.setTexture('contra');
        this.setScale(2);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        this.rotation += 0.01;
    }

}

let config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: {
        init: init,
        preload: preload,
        create: create
    }
};

let game = new Phaser.Game(config);

function init ()
{
    Phaser.GameObjects.GameObjectFactory.register('robot', function (x, y)
    {
        let sprite = new EnemyRobot(this.scene, x, y);

        this.displayList.add(sprite);
        this.updateList.add(sprite);

        return sprite;
    });
}

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('contra', 'assets/pics/contra3.png');
}

function create ()
{
    this.add.robot(200, 200);
    this.add.robot(400, 300);
    this.add.robot(600, 400);
}


// ========== [game objects > images] custom image class ES6 ==========
class EnemyRobot extends Phaser.GameObjects.Image {

    constructor (scene, x, y)
    {
        super(scene, x, y);

        this.setTexture('contra');
        this.setPosition(x, y);
        this.setScale(2);
    }

}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('contra', 'assets/pics/contra3.png');
}

function create ()
{
    this.children.add(new EnemyRobot(this, 264, 250));
    this.children.add(new EnemyRobot(this, 464, 350));
    this.children.add(new EnemyRobot(this, 664, 450));
}


// ========== [game objects > images] custom image class ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('contra', 'assets/pics/contra3.png');
    }

    create ()
    {
        this.children.add(new EnemyRobot(this, 264, 250));
        this.children.add(new EnemyRobot(this, 464, 350));
        this.children.add(new EnemyRobot(this, 664, 450));
    }
}

class EnemyRobot extends Phaser.GameObjects.Image
{
    constructor (scene, x, y)
    {
        super(scene);

        this.setTexture('contra');
        this.setPosition(x, y);
        this.setScale(2);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] destroy an image ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');

        this.input.once('pointerdown', () =>
        {

            console.log('nuked');

            this.image.destroy();

            this.image = null;

        });
    }

    update ()
    {
        if (this.image)
        {
            this.image.rotation += 0.01;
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


// ========== [game objects > images] flip ==========
class Example extends Phaser.Scene
{
    iter = 0;
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');

        this.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => this.image.flipX = !this.image.flipX
        });

        this.time.addEvent({
            delay: 2000,
            loop: true,
            callback: () => this.image.flipY = !this.image.flipY
        });
    }

    update ()
    {
        this.image.scaleX = Math.sin(this.iter);
        this.image.scaleY = Math.cos(this.iter);
        this.image.rotation = this.iter;
        this.image.x = 400 + Math.sin(this.iter * 10) * 200;
        this.iter += 0.001;
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] get bounds ==========
class Example extends Phaser.Scene
{
    rect;
    bottomRight;
    bottomLeft;
    topRight;
    topLeft;
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
        this.load.image('ball', 'assets/sprites/blue_ball.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');
        this.topLeft = this.add.image(400,300, 'ball');
        this.topRight = this.add.image(400,300, 'ball');
        this.bottomLeft = this.add.image(400,300, 'ball');
        this.bottomRight = this.add.image(400,300, 'ball');

        this.image.setScale(0.5,0.5);

        this.rect = this.image.getBounds();

        this.topLeft.setPosition(this.rect.x,this.rect.y);
        this.topRight.setPosition(this.rect.x + this.rect.width, this.rect.y);
        this.bottomLeft.setPosition(this.rect.x, this.rect.y + this.rect.height);
        this.bottomRight.setPosition(this.rect.x + this.rect.width, this.rect.y + this.rect.height);

    }

    update ()
    {
        this.image.rotation += 0.01;

        this.rect = this.image.getBounds();

        this.topLeft.setPosition(this.rect.x,this.rect.y);
        this.topRight.setPosition(this.rect.x + this.rect.width,this.rect.y);
        this.bottomLeft.setPosition(this.rect.x,this.rect.y + this.rect.height);
        this.bottomRight.setPosition(this.rect.x + this.rect.width,this.rect.y + this.rect.height);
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

// var line;
const game = new Phaser.Game(config);


// ========== [game objects > images] image alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const bunny = this.add.image(400, 300, 'bunny');

        bunny.alpha = 0.5;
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


// ========== [game objects > images] image bounds ==========
class Example extends Phaser.Scene
{
    graphics;
    bounds3;
    bounds2;
    bounds1;
    image3;
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
        this.load.image('disk', 'assets/sprites/copy-that-floppy.png');
        this.load.image('tetris', 'assets/sprites/tetrisblock1.png');
    }

    create ()
    {
        this.image1 = this.add.image(700, 200, 'eye');
        this.image2 = this.add.image(180, 180, 'tetris');
        this.image3 = this.add.image(400, 500, 'disk');

        this.image1.setOrigin(1);
        this.image2.setOrigin(0);
        this.image3.setOrigin(0.5);

        this.image3.setScale(0.5);

        this.graphics = this.add.graphics();

        this.bounds1 = this.image1.getBounds();
        this.bounds2 = this.image2.getBounds();
        this.bounds3 = this.image3.getBounds();

        this.tweens.add({

            targets: this.image3,
            duration: 2000,
            scaleX: 2,
            scaleY: 2,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true

        });
    }

    update ()
    {
        this.image1.rotation += 0.013;
        this.image2.rotation += 0.015;
        this.image3.rotation -= 0.010;

        this.bounds1 = this.image1.getBounds();
        this.bounds2 = this.image2.getBounds();
        this.bounds3 = this.image3.getBounds();

        this.graphics.clear();

        this.graphics.lineStyle(1, 0xff0000);
        this.graphics.strokeRectShape(this.bounds1);

        this.graphics.lineStyle(1, 0xffff00);
        this.graphics.strokeRectShape(this.bounds2);

        this.graphics.lineStyle(1, 0x00ff00);
        this.graphics.strokeRectShape(this.bounds3);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] image edge points ==========
class Example extends Phaser.Scene
{
    graphics;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
    }

    create ()
    {
        this.image1 = this.add.image(400, 300, 'logo');

        this.image1.setScale(0.5);

        this.tweens.add({

            targets: this.image1,
            duration: 2000,
            scaleX: 2,
            scaleY: 4,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true

        });

        this.graphics = this.add.graphics();
    }

    update ()
    {
        this.graphics.clear();

        const topLeft = this.image1.getTopLeft();

        this.graphics.fillStyle(0x00ff00, 1);
        this.graphics.fillRect(topLeft.x, topLeft.y, 6, 6);

        const topCenter = this.image1.getTopCenter();

        this.graphics.fillStyle(0xf0ff0f, 1);
        this.graphics.fillRect(topCenter.x, topCenter.y, 6, 6);

        const topRight = this.image1.getTopRight();

        this.graphics.fillStyle(0xff0000, 1);
        this.graphics.fillRect(topRight.x, topRight.y, 6, 6);

        const leftCenter = this.image1.getLeftCenter();

        this.graphics.fillStyle(0xff00ff, 1);
        this.graphics.fillRect(leftCenter.x, leftCenter.y, 6, 6);

        const rightCenter = this.image1.getRightCenter();

        this.graphics.fillStyle(0x00ff00, 1);
        this.graphics.fillRect(rightCenter.x, rightCenter.y, 6, 6);

        const bottomLeft = this.image1.getBottomLeft();

        this.graphics.fillStyle(0xff00ff, 1);
        this.graphics.fillRect(bottomLeft.x, bottomLeft.y, 6, 6);

        const bottomCenter = this.image1.getBottomCenter();

        this.graphics.fillStyle(0x00fff0, 1);
        this.graphics.fillRect(bottomCenter.x, bottomCenter.y, 6, 6);

        const bottomRight = this.image1.getBottomRight();

        this.graphics.fillStyle(0x0000ff, 1);
        this.graphics.fillRect(bottomRight.x, bottomRight.y, 6, 6);

        this.image1.rotation += 0.013;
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


// ========== [game objects > images] image offset ==========
class Example extends Phaser.Scene
{
    image3;
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('tetris', 'assets/sprites/tetrisblock1.png');

    }

    create ()
    {

        this.image1 = this.add.image(500, 200, 'eye');
        this.image2 = this.add.image(180, 150, 'tetris');
        this.image3 = this.add.image(400, 300, 'bunny');

    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] image rotation ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'logo');
    }

    update ()
    {
        this.image.rotation += 0.01;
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


// ========== [game objects > images] make image from config ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('atari', 'assets/sprites/atari400.png');
        this.load.image('logo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        //  Implicit values
        const config1 = {
            key: 'bunny',
            x: 400,
            y: 300
        };

        //  Implicit values
        const config2 = {
            key: 'bunny',
            x: 400,
            y: 300,
            flipX: true,
            flipY: true
        };

        //  An array means 'pick one element at random'
        const config3 = {
            key: [ 'bunny', 'atari', 'logo' ],
            x: 400,
            y: 300
        };

        //  randInt means pick a random integer between the min and max values given
        const config4 = {
            key: 'atari',
            x: { randInt: [ 0, 800 ] },
            y: 300
        };

        //  randFloat means pick a random float between the min and max values given
        const config5 = {
            key: 'logo',
            x: 400,
            y: 300,
            alpha: { randFloat: [ 0.1, 1 ] }
        };

        //  If the property is a function it will invoke it and use the result as the value
        const config6 = {
            key: 'atari',
            x: 400,
            y: function ()
            {
                return 100 + Math.random() * 500;
            }
        };

        //  An example using randFloat to set the scale of a Sprite
        const config7 = {
            key: 'logo',
            x: 400,
            y: 300,
            scale: { randFloat: [ 0.2, 2 ] }
        };

        //  An example using randFloat to set independent x and y scale values
        const config8 = {
            key: 'logo',
            x: 400,
            y: 300,
            scale: { x: { randFloat: [ 0.2, 2 ] }, y: { randFloat: [ 1.5, 3 ] } }
        };

        this.make.image(config8);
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


// ========== [game objects > images] multiple alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        const image1 = this.add.image(300, 300, 'pixel').setAlpha(1);
        const image2 = this.add.image(400, 300, 'pixel').setAlpha(0.75);
        const image3 = this.add.image(500, 300, 'pixel').setAlpha(0.5);

        console.log(image1.alpha);
        console.log(image2.alpha);
        console.log(image3.alpha);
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


// ========== [game objects > images] multiple image rotation ==========
class Example extends Phaser.Scene
{
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('arrow', 'assets/sprites/arrow.png');

    }

    create ()
    {

        this.image1 = this.add.image(300, 300, 'arrow');
        this.image2 = this.add.image(400, 300, 'arrow');

        this.image1.name = 'bill';
        this.image2.name = 'ben';

    }

    update ()
    {

        this.image1.rotation += 0.01;
        this.image2.rotation -= 0.01;

    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] single image ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');
    }

    update ()
    {
        this.image.rotation += 0.01;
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


// ========== [game objects > images] blend test ==========
class Example extends Phaser.Scene
{
    image1;
    image0;
    t = 0;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('p0', 'assets/particles/red.png');
        this.load.image('p1', 'assets/particles/yellow.png');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const bunny = this.add.image(400, 300, 'bunny');
        this.image0 = this.add.image(400 - 15, 300, 'p0');
        this.image1 = this.add.image(400 + 15, 300, 'p1');
        this.image0.blendMode = 'ADD';
        this.image1.blendMode = 'ADD';
    }

    update ()
    {
        this.image0.y = this.image1.y = 300 + Math.sin(this.t) * 100;
        this.t += 0.01;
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


// ========== [game objects > images] custom game object ==========
class EnemyRobot extends Phaser.GameObjects.Sprite {

    constructor (scene, x, y)
    {
        super(scene, x, y);

        this.setTexture('contra');
        this.setScale(2);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        this.rotation += 0.01;
    }

}

let config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: {
        init: init,
        preload: preload,
        create: create
    }
};

let game = new Phaser.Game(config);

function init ()
{
    Phaser.GameObjects.GameObjectFactory.register('robot', function (x, y)
    {
        let sprite = new EnemyRobot(this.scene, x, y);

        this.displayList.add(sprite);
        this.updateList.add(sprite);

        return sprite;
    });
}

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('contra', 'assets/pics/contra3.png');
}

function create ()
{
    this.add.robot(200, 200);
    this.add.robot(400, 300);
    this.add.robot(600, 400);
}


// ========== [game objects > images] custom image class ES6 ==========
class EnemyRobot extends Phaser.GameObjects.Image {

    constructor (scene, x, y)
    {
        super(scene, x, y);

        this.setTexture('contra');
        this.setPosition(x, y);
        this.setScale(2);
    }

}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('contra', 'assets/pics/contra3.png');
}

function create ()
{
    this.children.add(new EnemyRobot(this, 264, 250));
    this.children.add(new EnemyRobot(this, 464, 350));
    this.children.add(new EnemyRobot(this, 664, 450));
}


// ========== [game objects > images] custom image class ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('contra', 'assets/pics/contra3.png');
    }

    create ()
    {
        this.children.add(new EnemyRobot(this, 264, 250));
        this.children.add(new EnemyRobot(this, 464, 350));
        this.children.add(new EnemyRobot(this, 664, 450));
    }
}

class EnemyRobot extends Phaser.GameObjects.Image
{
    constructor (scene, x, y)
    {
        super(scene);

        this.setTexture('contra');
        this.setPosition(x, y);
        this.setScale(2);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] destroy an image ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');

        this.input.once('pointerdown', () =>
        {

            console.log('nuked');

            this.image.destroy();

            this.image = null;

        });
    }

    update ()
    {
        if (this.image)
        {
            this.image.rotation += 0.01;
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


// ========== [game objects > images] flip ==========
class Example extends Phaser.Scene
{
    iter = 0;
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');

        this.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => this.image.flipX = !this.image.flipX
        });

        this.time.addEvent({
            delay: 2000,
            loop: true,
            callback: () => this.image.flipY = !this.image.flipY
        });
    }

    update ()
    {
        this.image.scaleX = Math.sin(this.iter);
        this.image.scaleY = Math.cos(this.iter);
        this.image.rotation = this.iter;
        this.image.x = 400 + Math.sin(this.iter * 10) * 200;
        this.iter += 0.001;
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] get bounds ==========
class Example extends Phaser.Scene
{
    rect;
    bottomRight;
    bottomLeft;
    topRight;
    topLeft;
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
        this.load.image('ball', 'assets/sprites/blue_ball.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');
        this.topLeft = this.add.image(400,300, 'ball');
        this.topRight = this.add.image(400,300, 'ball');
        this.bottomLeft = this.add.image(400,300, 'ball');
        this.bottomRight = this.add.image(400,300, 'ball');

        this.image.setScale(0.5,0.5);

        this.rect = this.image.getBounds();

        this.topLeft.setPosition(this.rect.x,this.rect.y);
        this.topRight.setPosition(this.rect.x + this.rect.width, this.rect.y);
        this.bottomLeft.setPosition(this.rect.x, this.rect.y + this.rect.height);
        this.bottomRight.setPosition(this.rect.x + this.rect.width, this.rect.y + this.rect.height);

    }

    update ()
    {
        this.image.rotation += 0.01;

        this.rect = this.image.getBounds();

        this.topLeft.setPosition(this.rect.x,this.rect.y);
        this.topRight.setPosition(this.rect.x + this.rect.width,this.rect.y);
        this.bottomLeft.setPosition(this.rect.x,this.rect.y + this.rect.height);
        this.bottomRight.setPosition(this.rect.x + this.rect.width,this.rect.y + this.rect.height);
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

// var line;
const game = new Phaser.Game(config);


// ========== [game objects > images] image alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const bunny = this.add.image(400, 300, 'bunny');

        bunny.alpha = 0.5;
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


// ========== [game objects > images] image bounds ==========
class Example extends Phaser.Scene
{
    graphics;
    bounds3;
    bounds2;
    bounds1;
    image3;
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
        this.load.image('disk', 'assets/sprites/copy-that-floppy.png');
        this.load.image('tetris', 'assets/sprites/tetrisblock1.png');
    }

    create ()
    {
        this.image1 = this.add.image(700, 200, 'eye');
        this.image2 = this.add.image(180, 180, 'tetris');
        this.image3 = this.add.image(400, 500, 'disk');

        this.image1.setOrigin(1);
        this.image2.setOrigin(0);
        this.image3.setOrigin(0.5);

        this.image3.setScale(0.5);

        this.graphics = this.add.graphics();

        this.bounds1 = this.image1.getBounds();
        this.bounds2 = this.image2.getBounds();
        this.bounds3 = this.image3.getBounds();

        this.tweens.add({

            targets: this.image3,
            duration: 2000,
            scaleX: 2,
            scaleY: 2,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true

        });
    }

    update ()
    {
        this.image1.rotation += 0.013;
        this.image2.rotation += 0.015;
        this.image3.rotation -= 0.010;

        this.bounds1 = this.image1.getBounds();
        this.bounds2 = this.image2.getBounds();
        this.bounds3 = this.image3.getBounds();

        this.graphics.clear();

        this.graphics.lineStyle(1, 0xff0000);
        this.graphics.strokeRectShape(this.bounds1);

        this.graphics.lineStyle(1, 0xffff00);
        this.graphics.strokeRectShape(this.bounds2);

        this.graphics.lineStyle(1, 0x00ff00);
        this.graphics.strokeRectShape(this.bounds3);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] image edge points ==========
class Example extends Phaser.Scene
{
    graphics;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
    }

    create ()
    {
        this.image1 = this.add.image(400, 300, 'logo');

        this.image1.setScale(0.5);

        this.tweens.add({

            targets: this.image1,
            duration: 2000,
            scaleX: 2,
            scaleY: 4,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true

        });

        this.graphics = this.add.graphics();
    }

    update ()
    {
        this.graphics.clear();

        const topLeft = this.image1.getTopLeft();

        this.graphics.fillStyle(0x00ff00, 1);
        this.graphics.fillRect(topLeft.x, topLeft.y, 6, 6);

        const topCenter = this.image1.getTopCenter();

        this.graphics.fillStyle(0xf0ff0f, 1);
        this.graphics.fillRect(topCenter.x, topCenter.y, 6, 6);

        const topRight = this.image1.getTopRight();

        this.graphics.fillStyle(0xff0000, 1);
        this.graphics.fillRect(topRight.x, topRight.y, 6, 6);

        const leftCenter = this.image1.getLeftCenter();

        this.graphics.fillStyle(0xff00ff, 1);
        this.graphics.fillRect(leftCenter.x, leftCenter.y, 6, 6);

        const rightCenter = this.image1.getRightCenter();

        this.graphics.fillStyle(0x00ff00, 1);
        this.graphics.fillRect(rightCenter.x, rightCenter.y, 6, 6);

        const bottomLeft = this.image1.getBottomLeft();

        this.graphics.fillStyle(0xff00ff, 1);
        this.graphics.fillRect(bottomLeft.x, bottomLeft.y, 6, 6);

        const bottomCenter = this.image1.getBottomCenter();

        this.graphics.fillStyle(0x00fff0, 1);
        this.graphics.fillRect(bottomCenter.x, bottomCenter.y, 6, 6);

        const bottomRight = this.image1.getBottomRight();

        this.graphics.fillStyle(0x0000ff, 1);
        this.graphics.fillRect(bottomRight.x, bottomRight.y, 6, 6);

        this.image1.rotation += 0.013;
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


// ========== [game objects > images] image offset ==========
class Example extends Phaser.Scene
{
    image3;
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('tetris', 'assets/sprites/tetrisblock1.png');

    }

    create ()
    {

        this.image1 = this.add.image(500, 200, 'eye');
        this.image2 = this.add.image(180, 150, 'tetris');
        this.image3 = this.add.image(400, 300, 'bunny');

    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] image rotation ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'logo');
    }

    update ()
    {
        this.image.rotation += 0.01;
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


// ========== [game objects > images] make image from config ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('atari', 'assets/sprites/atari400.png');
        this.load.image('logo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        //  Implicit values
        const config1 = {
            key: 'bunny',
            x: 400,
            y: 300
        };

        //  Implicit values
        const config2 = {
            key: 'bunny',
            x: 400,
            y: 300,
            flipX: true,
            flipY: true
        };

        //  An array means 'pick one element at random'
        const config3 = {
            key: [ 'bunny', 'atari', 'logo' ],
            x: 400,
            y: 300
        };

        //  randInt means pick a random integer between the min and max values given
        const config4 = {
            key: 'atari',
            x: { randInt: [ 0, 800 ] },
            y: 300
        };

        //  randFloat means pick a random float between the min and max values given
        const config5 = {
            key: 'logo',
            x: 400,
            y: 300,
            alpha: { randFloat: [ 0.1, 1 ] }
        };

        //  If the property is a function it will invoke it and use the result as the value
        const config6 = {
            key: 'atari',
            x: 400,
            y: function ()
            {
                return 100 + Math.random() * 500;
            }
        };

        //  An example using randFloat to set the scale of a Sprite
        const config7 = {
            key: 'logo',
            x: 400,
            y: 300,
            scale: { randFloat: [ 0.2, 2 ] }
        };

        //  An example using randFloat to set independent x and y scale values
        const config8 = {
            key: 'logo',
            x: 400,
            y: 300,
            scale: { x: { randFloat: [ 0.2, 2 ] }, y: { randFloat: [ 1.5, 3 ] } }
        };

        this.make.image(config8);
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


// ========== [game objects > images] multiple alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pixel', 'assets/sprites/16x16.png');
    }

    create ()
    {
        const image1 = this.add.image(300, 300, 'pixel').setAlpha(1);
        const image2 = this.add.image(400, 300, 'pixel').setAlpha(0.75);
        const image3 = this.add.image(500, 300, 'pixel').setAlpha(0.5);

        console.log(image1.alpha);
        console.log(image2.alpha);
        console.log(image3.alpha);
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


// ========== [game objects > images] multiple image rotation ==========
class Example extends Phaser.Scene
{
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('arrow', 'assets/sprites/arrow.png');

    }

    create ()
    {

        this.image1 = this.add.image(300, 300, 'arrow');
        this.image2 = this.add.image(400, 300, 'arrow');

        this.image1.name = 'bill';
        this.image2.name = 'ben';

    }

    update ()
    {

        this.image1.rotation += 0.01;
        this.image2.rotation -= 0.01;

    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > images] single image ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');
    }

    update ()
    {
        this.image.rotation += 0.01;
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


