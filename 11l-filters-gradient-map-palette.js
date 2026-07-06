// ========== [filters > gradient map] gradient map ==========
class Example extends Phaser.Scene
{
    pic;
    gradientMap;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/skies/deep-space.jpg');
    }

    create ()
    {
        this.pic = this.add.image(640, 360, 'pic').setScale(3);
        this.gradientMap = this.pic.enableFilters().filters.internal.addGradientMap({
            ramp: [
                {
                    colorStart: 0x0080a0,
                    colorEnd: 0x402040,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x402040,
                    colorEnd: 0x808020,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x808020,
                    colorEnd: 0x80a040,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x80a040,
                    colorEnd: 0x80a0a0,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x80a0a0,
                    colorEnd: 0x000000,
                    colorSpace: 1
                },
            ]
        });
    }

    update (time, delta)
    {
        this.pic.rotation = time / 7654;
        this.gradientMap.alpha = 0.5 + 0.5 * Math.cos(time / 1000);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    backgroundColor: '#2d3440',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > gradient map] palette swap with gradient map ==========
class Example extends Phaser.Scene
{
    original;
    swapped;
    gradientMap;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sprite', 'assets/sprites/shmup-boom.png');
    }

    create ()
    {
        this.original = this.add.image(320, 360, 'sprite').setScale(16);
        this.swapped = this.add.image(960, 360, 'sprite').setScale(16);

        // Map the colors to a gradient.
        // You can define several bands based on image value,
        // and assign different colors to do palette swapping,
        // if the source image has values that fit this approach.
        this.gradientMap = this.swapped.enableFilters().filters.internal.addGradientMap({
            ramp: {
                colorStart: 0x010000,
                colorEnd: 0xfffeff,
                colorSpace: 2
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    parent: 'phaser-example',
    smoothPixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > gradient map] gradient map ==========
class Example extends Phaser.Scene
{
    pic;
    gradientMap;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/skies/deep-space.jpg');
    }

    create ()
    {
        this.pic = this.add.image(640, 360, 'pic').setScale(3);
        this.gradientMap = this.pic.enableFilters().filters.internal.addGradientMap({
            ramp: [
                {
                    colorStart: 0x0080a0,
                    colorEnd: 0x402040,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x402040,
                    colorEnd: 0x808020,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x808020,
                    colorEnd: 0x80a040,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x80a040,
                    colorEnd: 0x80a0a0,
                    colorSpace: 1,
                    size: 0.06
                },
                {
                    colorStart: 0x80a0a0,
                    colorEnd: 0x000000,
                    colorSpace: 1
                },
            ]
        });
    }

    update (time, delta)
    {
        this.pic.rotation = time / 7654;
        this.gradientMap.alpha = 0.5 + 0.5 * Math.cos(time / 1000);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    backgroundColor: '#2d3440',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > gradient map] palette swap with gradient map ==========
class Example extends Phaser.Scene
{
    original;
    swapped;
    gradientMap;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sprite', 'assets/sprites/shmup-boom.png');
    }

    create ()
    {
        this.original = this.add.image(320, 360, 'sprite').setScale(16);
        this.swapped = this.add.image(960, 360, 'sprite').setScale(16);

        // Map the colors to a gradient.
        // You can define several bands based on image value,
        // and assign different colors to do palette swapping,
        // if the source image has values that fit this approach.
        this.gradientMap = this.swapped.enableFilters().filters.internal.addGradientMap({
            ramp: {
                colorStart: 0x010000,
                colorEnd: 0xfffeff,
                colorSpace: 2
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    parent: 'phaser-example',
    smoothPixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


