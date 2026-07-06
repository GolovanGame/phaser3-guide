// ========== [loader > image] load image from object ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image({
            key: 'taikodrummaster',
            url: 'assets/pics/taikodrummaster.jpg'
        });
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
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


// ========== [loader > image] load image on click ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('buttonBG', 'assets/sprites/button-bg.png');
        this.load.image('buttonText', 'assets/sprites/button-text.png');
    }

    create ()
    {
        const bg = this.add.image(0, 0, 'buttonBG').setInteractive();
        const text = this.add.image(0, 0, 'buttonText');

        const container = this.add.container(400, 300, [ bg, text ]);

        bg.once('pointerup', this.loadImage, this);
    }

    loadImage ()
    {
        this.load.once('complete', this.addSprites, this);

        this.load.image('pic', 'assets/pics/turkey-1985086.jpg');
        this.load.image('titan', 'assets/pics/titan-mech.png');

        this.load.start();
    }

    addSprites ()
    {
        this.add.image(400, 300, 'pic');
        this.add.image(400, 300, 'titan');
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


// ========== [loader > image] load image ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');

        // this.load.path = 'assets/pics/';

        // this.load.image([
        //     { key: 'sukasuka-chtholly' },
        //     { key: 'taikodrummaster', extension: 'jpg' }
        // ]);

        // this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');

        // this.load.image({ key: 'taikodrummaster', file: 'assets/pics/taikodrummaster.jpg' });

        // this.load.image({ key: 'taikodrummaster', file: 'assets/pics/taikodrummaster.jpg' });

        // this.load.image({ key: 'sukasuka-chtholly' });

        //  Default extension is png, so specify a new one:
        // this.load.image({ key: 'taikodrummaster', extension: 'jpg' });
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(400, 500, 'sukasuka-chtholly');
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


// ========== [loader > image] load normal map from object ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image({
            key: 'robot',
            url: 'assets/pics/equality-by-ragnarok.png',
            normalMap: 'assets/normal-maps/equality-by-ragnarok_n.png'
        });
    }

    create ()
    {
        const robot = this.add.image(-300, 0, 'robot').setOrigin(0);

        //  The following just displays the normal map on-screen, so you can see that it loaded properly

        const canvasTexture = this.textures.createCanvas('normalMap', 400, 600);

        canvasTexture.context.drawImage(robot.texture.getDataSourceImage(), -300, 0);

        canvasTexture.refresh();

        const robotMap = this.add.image(400, 0, 'normalMap').setOrigin(0);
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


// ========== [loader > image] load normal map with light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image({
            key: 'robot',
            url: 'assets/pics/equality-by-ragnarok.png',
            normalMap: 'assets/normal-maps/equality-by-ragnarok_n.png'
        });
    }

    create ()
    {
        this.add.image(-300, 0, 'robot').setOrigin(0).setLighting(true);

        const light = this.lights.addLight(0, 0, 200);

        this.lights.enable().setAmbientColor(0x555555);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > image] load normal map ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('robot', [ 'assets/pics/equality-by-ragnarok.png', 'assets/normal-maps/equality-by-ragnarok_n.png' ]);
    }

    create ()
    {
        const robot = this.add.image(-300, 0, 'robot').setOrigin(0);

        //  The following just displays the normal map on-screen, so you can see that it loaded properly

        const canvasTexture = this.textures.createCanvas('normalMap', 400, 600);

        canvasTexture.context.drawImage(robot.texture.getDataSourceImage(), -300, 0);

        canvasTexture.refresh();

        const robotMap = this.add.image(400, 0, 'normalMap').setOrigin(0);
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


// ========== [loader > image] load webp ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('background', 'assets/tests/background.webp');
    }

    create ()
    {
        this.add.image(400, 300, 'background');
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


// ========== [loader > image] load image from object ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image({
            key: 'taikodrummaster',
            url: 'assets/pics/taikodrummaster.jpg'
        });
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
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


// ========== [loader > image] load image on click ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('buttonBG', 'assets/sprites/button-bg.png');
        this.load.image('buttonText', 'assets/sprites/button-text.png');
    }

    create ()
    {
        const bg = this.add.image(0, 0, 'buttonBG').setInteractive();
        const text = this.add.image(0, 0, 'buttonText');

        const container = this.add.container(400, 300, [ bg, text ]);

        bg.once('pointerup', this.loadImage, this);
    }

    loadImage ()
    {
        this.load.once('complete', this.addSprites, this);

        this.load.image('pic', 'assets/pics/turkey-1985086.jpg');
        this.load.image('titan', 'assets/pics/titan-mech.png');

        this.load.start();
    }

    addSprites ()
    {
        this.add.image(400, 300, 'pic');
        this.add.image(400, 300, 'titan');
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


// ========== [loader > image] load image ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');

        // this.load.path = 'assets/pics/';

        // this.load.image([
        //     { key: 'sukasuka-chtholly' },
        //     { key: 'taikodrummaster', extension: 'jpg' }
        // ]);

        // this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');

        // this.load.image({ key: 'taikodrummaster', file: 'assets/pics/taikodrummaster.jpg' });

        // this.load.image({ key: 'taikodrummaster', file: 'assets/pics/taikodrummaster.jpg' });

        // this.load.image({ key: 'sukasuka-chtholly' });

        //  Default extension is png, so specify a new one:
        // this.load.image({ key: 'taikodrummaster', extension: 'jpg' });
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(400, 500, 'sukasuka-chtholly');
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


// ========== [loader > image] load normal map from object ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image({
            key: 'robot',
            url: 'assets/pics/equality-by-ragnarok.png',
            normalMap: 'assets/normal-maps/equality-by-ragnarok_n.png'
        });
    }

    create ()
    {
        const robot = this.add.image(-300, 0, 'robot').setOrigin(0);

        //  The following just displays the normal map on-screen, so you can see that it loaded properly

        const canvasTexture = this.textures.createCanvas('normalMap', 400, 600);

        canvasTexture.context.drawImage(robot.texture.getDataSourceImage(), -300, 0);

        canvasTexture.refresh();

        const robotMap = this.add.image(400, 0, 'normalMap').setOrigin(0);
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


// ========== [loader > image] load normal map with light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image({
            key: 'robot',
            url: 'assets/pics/equality-by-ragnarok.png',
            normalMap: 'assets/normal-maps/equality-by-ragnarok_n.png'
        });
    }

    create ()
    {
        this.add.image(-300, 0, 'robot').setOrigin(0).setLighting(true);

        const light = this.lights.addLight(0, 0, 200);

        this.lights.enable().setAmbientColor(0x555555);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > image] load normal map ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('robot', [ 'assets/pics/equality-by-ragnarok.png', 'assets/normal-maps/equality-by-ragnarok_n.png' ]);
    }

    create ()
    {
        const robot = this.add.image(-300, 0, 'robot').setOrigin(0);

        //  The following just displays the normal map on-screen, so you can see that it loaded properly

        const canvasTexture = this.textures.createCanvas('normalMap', 400, 600);

        canvasTexture.context.drawImage(robot.texture.getDataSourceImage(), -300, 0);

        canvasTexture.refresh();

        const robotMap = this.add.image(400, 0, 'normalMap').setOrigin(0);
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


// ========== [loader > image] load webp ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('background', 'assets/tests/background.webp');
    }

    create ()
    {
        this.add.image(400, 300, 'background');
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


