// ========== [transform] angle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grid', 'assets/pics/debug-grid-1920x1920.png');
        this.load.image('arrow', 'assets/sprites/arrow.png');
    }

    create ()
    {
        //  Angle uses degrees instead of radians

        for (let a = 0; a <= 360; a += 45)
        {
            const frame = this.add.image(40 + a * 2, 300, 'arrow').setAngle(a);

            //  You can also do: frame.angle = degrees;
        }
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


// ========== [transform] display size ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('frame', 'assets/pics/scrollframe.png');
        this.load.image('pic', 'assets/pics/cougar-face-of-nature.png');
    }

    create ()
    {
        this.add.image(0, 0, 'frame').setOrigin(0);

        //  setDisplaySize will adjust the scale of an image to make it fit the given pixel dimensions:

        this.add.image(32, 32, 'pic').setOrigin(0).setDisplaySize(352, 240);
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


// ========== [transform] flip x ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/cougar-face-of-nature.png');
    }

    create ()
    {
        //  Default non-flipped image
        this.add.image(250, 164, 'pic');

        //  Flipped via a call to setFlipX
        this.add.image(250, 464, 'pic').setFlipX(true);

        const image = this.add.image(650, 164, 'pic');

        //  Flipped via setting the flipX property
        image.flipX = true;

        const image2 = this.add.image(650, 464, 'pic');

        this.input.on('pointerdown', () =>
        {

            //  Flipped via a call to toggleFlipX
            image2.toggleFlipX();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform] flip y ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/cougar-face-of-nature.png');
    }

    create ()
    {
        //  Default non-flipped image
        this.add.image(250, 164, 'pic');

        //  Flipped via a call to setFlipY
        this.add.image(250, 464, 'pic').setFlipY(true);

        const image = this.add.image(650, 164, 'pic');

        //  Flipped via setting the flipY property
        image.flipY = true;

        const image2 = this.add.image(650, 464, 'pic');

        this.input.on('pointerdown', () =>
        {

            //  Flipped via a call to toggleFlipX
            image2.toggleFlipY();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform] originX ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/sprites/mana_card.png');
        this.load.atlas('atlas', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create ()
    {
        //  Graphics background with lines on

        const graphics = this.add.graphics();

        //  Change originX to 1 so sprites are right-aligned

        this.add.image(200, 200, 'atlas', 'mana_card').setOrigin(1, 0.5);
        this.add.image(200, 400, 'card').setOrigin(1, 0.5);

        //   By default the origin is set to 0.5 (the center of the image)

        this.add.image(400, 200, 'atlas', 'mana_card');
        this.add.image(400, 400, 'card');

        //  Change originX to 0 so sprites are left-aligned

        this.add.image(600, 200, 'atlas', 'mana_card').setOrigin(0, 0.5);
        this.add.image(600, 400, 'card').setOrigin(0, 0.5);

        //  Draw the alignment lines to our Graphics object

        graphics.lineStyle(2, 0x00ff00, 1);

        graphics.beginPath();

        graphics.moveTo(200, 0);
        graphics.lineTo(200, 600);

        graphics.moveTo(400, 0);
        graphics.lineTo(400, 600);

        graphics.moveTo(600, 0);
        graphics.lineTo(600, 600);

        graphics.strokePath();

        graphics.closePath();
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


// ========== [transform] originXY ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ball', 'assets/sprites/shinyball.png');
    }

    create ()
    {
        //  Graphics background with lines on

        const graphics = this.add.graphics();

        this.add.image(200, 100, 'ball').setOrigin(0, 0);
        this.add.image(400, 100, 'ball').setOrigin(0, 0.5);
        this.add.image(600, 100, 'ball').setOrigin(0, 1);

        this.add.image(200, 200, 'ball').setOrigin(0, 0);
        this.add.image(400, 200, 'ball').setOrigin(0.5, 0);
        this.add.image(600, 200, 'ball').setOrigin(1, 0);

        this.add.image(200, 300, 'ball').setOrigin(0, 0);
        this.add.image(400, 300, 'ball').setOrigin(0.5, 0.5);
        this.add.image(600, 300, 'ball').setOrigin(1, 1);

        this.add.image(200, 400, 'ball').setOrigin(1, 0);
        this.add.image(400, 400, 'ball').setOrigin(1, 0.25);
        this.add.image(600, 400, 'ball').setOrigin(1, 0.5);

        this.add.image(200, 500, 'ball').setOrigin(0.25, 1);
        this.add.image(400, 500, 'ball').setOrigin(0.5, 0.25);
        this.add.image(600, 500, 'ball').setOrigin(0.75, 0.5);

        //  Draw the alignment lines to our Graphics object

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.beginPath();

        //  Vertical lines

        graphics.moveTo(200, 0);
        graphics.lineTo(200, 600);

        graphics.moveTo(400, 0);
        graphics.lineTo(400, 600);

        graphics.moveTo(600, 0);
        graphics.lineTo(600, 600);

        //  Horizontal lines

        graphics.moveTo(0, 100);
        graphics.lineTo(800, 100);

        graphics.moveTo(0, 200);
        graphics.lineTo(800, 200);

        graphics.moveTo(0, 300);
        graphics.lineTo(800, 300);

        graphics.moveTo(0, 400);
        graphics.lineTo(800, 400);

        graphics.moveTo(0, 500);
        graphics.lineTo(800, 500);

        graphics.strokePath();

        graphics.closePath();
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


// ========== [transform] originY ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/sprites/mana_card.png');
        this.load.atlas('atlas', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create ()
    {
        //  Graphics background with lines on

        const graphics = this.add.graphics();

        //  Change originY to 1 so sprites are top-aligned

        this.add.image(100, 100, 'atlas', 'mana_card').setOrigin(0.5, 0);
        this.add.image(200, 100, 'card').setOrigin(0.5, 0);

        //   By default the origin is set to 0.5 (the center of the image)

        this.add.image(350, 300, 'atlas', 'mana_card');
        this.add.image(450, 300, 'card');

        //  Change originX to 0 so sprites are left-aligned

        this.add.image(600, 500, 'atlas', 'mana_card').setOrigin(0.5, 1);
        this.add.image(700, 500, 'card').setOrigin(0.5, 1);

        //  Draw the alignment lines to our Graphics object

        graphics.lineStyle(2, 0x00ff00, 1);

        graphics.beginPath();

        graphics.moveTo(0, 100);
        graphics.lineTo(800, 100);

        graphics.moveTo(0, 300);
        graphics.lineTo(800, 300);

        graphics.moveTo(0, 500);
        graphics.lineTo(800, 500);

        graphics.strokePath();

        graphics.closePath();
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


// ========== [transform] position ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grid', 'assets/pics/debug-grid-1920x1920.png');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.add.image(0, 0, 'grid').setOrigin(0);

        //  Images are positioned at x,y based on the center of the image

        const x = 320;
        const y = 100;

        this.add.image(x, y, 'atari');

        //  You can also use the x and y properties:

        const image2 = this.add.image(0, 0, 'atari');

        image2.x = 640;
        image2.y = 200;

        //  Or the setPosition method, which allows for chaining:

        this.add.image(0, 0, 'atari').setPosition(320, 320);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform] rotation and origin ==========
class Example extends Phaser.Scene
{
    image4;
    image3;
    image2;
    image1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grid', 'assets/pics/debug-grid-1920x1920.png');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.add.image(0, 0, 'grid').setOrigin(0);

        this.image1 = this.add.image(200, 320, 'atari'); // default origin is 0.5 = the center
        this.image2 = this.add.image(400, 320, 'atari').setOrigin(0);
        this.image3 = this.add.image(600, 320, 'atari').setOrigin(0.25, 0.75);
        this.image4 = this.add.image(800, 320, 'atari').setOrigin(1);
    }

    update ()
    {
        this.image1.rotation += 0.01;
        this.image2.rotation += 0.01;
        this.image3.rotation += 0.01;
        this.image4.rotation += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform] rotation ==========
class Example extends Phaser.Scene
{
    singleImage;
    atlasFrame;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

        this.load.image('atari', 'assets/sprites/atari130xe.png');
        this.load.atlas('atlas', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');

    }

    create ()
    {

        this.atlasFrame = this.add.image(300, 100, 'atlas', 'dragonwiz');
        this.singleImage = this.add.image(300, 300, 'atari');

    }

    update ()
    {

        this.atlasFrame.rotation += 0.01;
        this.singleImage.rotation += 0.01;

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform] scaleX ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        //  setScale sets the x and y scale values (1 = no scale)
        this.add.image(400, 100, 'atari').setScale(0.5, 1);

        this.add.image(400, 300, 'atari').setScale(2, 1);

        const image2 = this.add.image(400, 500, 'atari');

        //  You can also set the scale via the scaleX property:
        image2.scaleX = 2.5;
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


// ========== [transform] scaleXY ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        //  setScale sets the x and y scale values
        this.add.image(100, 300, 'atari').setScale(0.5, 0.2);

        //  If you just provide one value then both x and y are set to it
        this.add.image(400, 300, 'atari').setScale(2);

        const image2 = this.add.image(800, 300, 'atari');

        //  You can also set the scale via the scaleX and scaleY properties:
        image2.scaleX = 0.5;
        image2.scaleY = 4.5;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 1024,
    height: 600,
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform] scaleY ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        //  setScale sets the x and y scale values (1 = no scale)
        this.add.image(100, 300, 'atari').setScale(1, 0.5);

        this.add.image(400, 300, 'atari').setScale(1, 2);
        
        const image2 = this.add.image(700, 300, 'atari');

        //  You can also set the scale via the scaleY property:
        image2.scaleY = 4.5;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 1024,
    height: 600,
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [transform > _wip] has point ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    },
    width: 800,
    height: 600
};

var game = new Phaser.Game(config);

var image0;
var image1;
var image2;
var image3;
var image4;
var camera0;
var mainCamera;

var mouse = { x: 0, y: 0 };

function preload() {

    this.load.image('atari', 'assets/sprites/atari130xe.png');

}

function create() {

    image0 = this.add.image(0, 0, 'atari');
    image1 = this.add.image(100, 108, 'atari');
    image2 = this.add.image(100, 108, 'atari');
    image3 = this.add.image(100, 108, 'atari');
    image4 = this.add.image(100, 108, 'atari');

    image0.transform.add(image1.transform);
    image1.transform.add(image2.transform);
    image2.transform.add(image3.transform);
    image3.transform.add(image4.transform);

    document.getElementsByTagName('canvas')[0].onmousemove = function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    };

    mainCamera = this.cameras.main;
    camera0 = this.cameras.add(0, 300, 200, 200);
    mainCamera.x = 200;
}

function update()
{
    // main camera
    if (image0.transform.hasPoint(mouse.x, mouse.y, mainCamera))
    {
        console.log('point over image0 on mainCamera');
    }
     if (image1.transform.hasPoint(mouse.x, mouse.y, mainCamera))
    {
        console.log('point over image1 on mainCamera');
    }
     if (image2.transform.hasPoint(mouse.x, mouse.y, mainCamera))
    {
        console.log('point over image2 on mainCamera');
    }
     if (image3.transform.hasPoint(mouse.x, mouse.y, mainCamera))
    {
        console.log('point over image3 on mainCamera');
    }
     if (image4.transform.hasPoint(mouse.x, mouse.y, mainCamera))
    {
        console.log('point over image4 on mainCamera');
    }

    // second camera
    if (image0.transform.hasPoint(mouse.x, mouse.y, camera0))
    {
        console.log('point over image0 on camera0');
    }
     if (image1.transform.hasPoint(mouse.x, mouse.y, camera0))
    {
        console.log('point over image1 on camera0');
    }
     if (image2.transform.hasPoint(mouse.x, mouse.y, camera0))
    {
        console.log('point over image2 on camera0');
    }
     if (image3.transform.hasPoint(mouse.x, mouse.y, camera0))
    {
        console.log('point over image3 on camera0');
    }
     if (image4.transform.hasPoint(mouse.x, mouse.y, camera0))
    {
        console.log('point over image4 on camera0');
    }
}




// ========== [transform > _wip] ik test ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    },
    width: 1024,
    height: 768
};

var game = new Phaser.Game(config);

function preload() {

    this.load.image('saw', 'assets/sprites/saw.png');

}

var images = [];
var factor = 0;

function addIKDemo(parent, scene)
{
    var lastImage = parent;
    images.push(lastImage);
    for (var i = 0; i < 10; ++i)
    {
        var newImage = scene.add.image(64, 0, 'saw');
        lastImage.transform.add(newImage.transform);
        lastImage = newImage;
        images.push(lastImage);
    }
}

function create() {
    for (var i = 0; i < 100; ++i)
    {
        var rootImage = this.add.image(Math.random() * 1024, Math.random() * 768, 'saw');
        addIKDemo(rootImage, this);
    }
}

function update()
{
    for (var i = 0, l = images.length; i < l; ++i)
    {
        images[i].transform.rotation += 0.01;
        images[i].transform.scaleX = Math.min(0.2 + Math.abs(Math.sin(factor * 0.1)), 1);
        images[i].transform.scaleY = images[i].transform.scaleX;
    }
    factor += 0.01;
}


// ========== [transform > _wip] position update ==========
var config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

var atlasFrame;
var singleImage;

function preload() {

    this.load.image('atari', 'assets/sprites/atari130xe.png');
    this.load.atlas('atlas', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');

}

function create() {

    atlasFrame = this.add.image(0, 0, 'atlas', 'dragonwiz');
    singleImage = this.add.image(200, 0, 'atari');

}

function update() {

    singleImage.x += 4;

    if (singleImage.x > this.game.config.width)
    {
        singleImage.x = 0;
        singleImage.y += 64;
    }

    atlasFrame.x += 4;

    if (atlasFrame.x > this.game.config.width)
    {
        atlasFrame.x = 0;
        atlasFrame.y += 64;
    }

}


// ========== [transform > _wip] scale update ==========
var config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
       update: update
     }
};

var game = new Phaser.Game(config);

var atlasFrame;
var singleImage;
var d = 0;

function preload() {

    this.load.image('atari', 'assets/sprites/atari130xe.png');
    this.load.atlas('atlas', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');

}

function create() {

    atlasFrame = this.add.image(0, 0, 'atlas', 'dragonwiz');
    singleImage = this.add.image(0, 400, 'atari');

    atlasFrame.scale = 0;
    singleImage.scale = 0;

}

function update() {

    if (d === 0)
    {
        atlasFrame.scale += 0.01;
        singleImage.scale += 0.01;

        if (singleImage.scale >= 4)
        {
            d = 1;
        }
    }
    else
    {
        atlasFrame.scale -= 0.01;
        singleImage.scale -= 0.01;

        if (singleImage.scale <= 0)
        {
            d = 0;
        }
    }

}


