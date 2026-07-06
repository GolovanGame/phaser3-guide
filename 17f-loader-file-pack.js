// ========== [loader > file pack] load file pack from json ==========
class Example extends Phaser.Scene
{
    FilePackObject = {
        test1: {
            files: [
                {
                    type: 'image',
                    key: 'taikodrummaster',
                    url: 'assets/pics/taikodrummaster.jpg'
                },
                {
                    type: 'image',
                    key: 'sukasuka-chtholly',
                    url: 'assets/pics/sukasuka-chtholly.png'
                }
            ]
        },
        test2: {
            prefix: 'TEST2.',
            path: 'assets/pics',
            defaultType: 'image',
            files: [
                {
                    key: 'donuts',
                    extension: 'jpg'
                },
                {
                    key: 'ayu'
                }
            ]
        },
        meta: {
            generated: '1401380327373',
            app: 'Phaser 3 Asset Packer',
            url: 'https://phaser.io',
            version: '1.0',
            copyright: 'Photon Storm Ltd. 2018'
        }
    };

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', this.FilePackObject);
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


// ========== [loader > file pack] load file pack test 2 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', 'assets/loader-tests/pack1.json', 'test2');
    }

    create ()
    {
        this.add.image(400, 300, 'TEST2.donuts');
        this.add.image(500, 300, 'TEST2.ayu');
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


// ========== [loader > file pack] load file pack test 3 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', 'assets/loader-tests/pack1.json');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(900, 300, 'TEST2.donuts');
        this.add.image(400, 500, 'sukasuka-chtholly');
        this.add.image(180, 300, 'TEST2.ayu');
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


// ========== [loader > file pack] load file pack test 4 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        //  This pack will load pack3.json as well
        this.load.pack('pack1', 'assets/loader-tests/pack2.json');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(400, 500, 'sukasuka-chtholly');
        this.add.image(200, 300, 'makoto');
        this.add.image(400, 400, 'nayuki');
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


// ========== [loader > file pack] load file pack test 5 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack', 'assets/loader-tests/pack4.json');
    }

    create ()
    {
        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 1024);
            const y = Phaser.Math.Between(0, 768);

            this.add.image(x, y, 'megaset', frames[i]);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > file pack] load file pack ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', 'assets/loader-tests/pack1.json', 'test1');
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


// ========== [loader > file pack] load file pack from json ==========
class Example extends Phaser.Scene
{
    FilePackObject = {
        test1: {
            files: [
                {
                    type: 'image',
                    key: 'taikodrummaster',
                    url: 'assets/pics/taikodrummaster.jpg'
                },
                {
                    type: 'image',
                    key: 'sukasuka-chtholly',
                    url: 'assets/pics/sukasuka-chtholly.png'
                }
            ]
        },
        test2: {
            prefix: 'TEST2.',
            path: 'assets/pics',
            defaultType: 'image',
            files: [
                {
                    key: 'donuts',
                    extension: 'jpg'
                },
                {
                    key: 'ayu'
                }
            ]
        },
        meta: {
            generated: '1401380327373',
            app: 'Phaser 3 Asset Packer',
            url: 'https://phaser.io',
            version: '1.0',
            copyright: 'Photon Storm Ltd. 2018'
        }
    };

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', this.FilePackObject);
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


// ========== [loader > file pack] load file pack test 2 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', 'assets/loader-tests/pack1.json', 'test2');
    }

    create ()
    {
        this.add.image(400, 300, 'TEST2.donuts');
        this.add.image(500, 300, 'TEST2.ayu');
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


// ========== [loader > file pack] load file pack test 3 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', 'assets/loader-tests/pack1.json');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(900, 300, 'TEST2.donuts');
        this.add.image(400, 500, 'sukasuka-chtholly');
        this.add.image(180, 300, 'TEST2.ayu');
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


// ========== [loader > file pack] load file pack test 4 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        //  This pack will load pack3.json as well
        this.load.pack('pack1', 'assets/loader-tests/pack2.json');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(400, 500, 'sukasuka-chtholly');
        this.add.image(200, 300, 'makoto');
        this.add.image(400, 400, 'nayuki');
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


// ========== [loader > file pack] load file pack test 5 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack', 'assets/loader-tests/pack4.json');
    }

    create ()
    {
        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 1024);
            const y = Phaser.Math.Between(0, 768);

            this.add.image(x, y, 'megaset', frames[i]);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > file pack] load file pack ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.pack('pack1', 'assets/loader-tests/pack1.json', 'test1');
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


