// ========== [filters > quantize] quantize gradient ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(640, 50, 'Original gradient').setOrigin(0.5);
        const gradient1 = this.add.gradient({
            bands: {
                colorStart: 0xff0000,
                colorEnd: 0xff0001,
                colorSpace: 2
            }
        }, 640, 150, 1280, 128);

        this.add.text(640, 250, 'Quantized gradient').setOrigin(0.5);
        const gradient2 = this.add.gradient({
            bands: {
                colorStart: 0xff0000,
                colorEnd: 0xff0001,
                colorSpace: 2
            }
        }, 640, 350, 1280, 128);
        gradient2.enableFilters().filters.internal.addQuantize({
            steps: [ 8, 2, 2, 2 ],
            mode: 1 // HSVA
        });

        this.add.text(640, 450, 'Quantized gradient with dither').setOrigin(0.5);
        const gradient3 = this.add.gradient({
            bands: {
                colorStart: 0xff0000,
                colorEnd: 0xff0001,
                colorSpace: 2
            }
        }, 640, 550, 1280, 128);
        gradient3.enableFilters().filters.internal.addQuantize({
            steps: [ 8, 2, 2, 2 ],
            mode: 1, // HSVA
            dither: true
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [filters > quantize] quantize image ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('anime-market', 'assets/pics/anime-market.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'anime-market').setScale(2);
        const quantize = this.image.enableFilters().filters.external.addQuantize({
            steps: [ 8, 4, 4, 1 ],
            mode: 1, // HSVA
            dither: true
        });

        const toggleQuantize = this.add.text(32, 32, 'Toggle quantization', { fontSize: 24 });
        const toggleColorSpace = this.add.text(32, 64, 'Toggle color space (HSV/RGB)', { fontSize: 24 });
        const toggleDither = this.add.text(32, 96, 'Toggle dither', { fontSize: 24 });
        const toggleSteps = this.add.text(32, 128, 'Toggle steps (more/less)', { fontSize: 24 });
        const status = this.add.text(32, 670, 'Status', { fontSize: 24 });

        let steps = 'low';
        const resetSteps = () => {
            switch (quantize.mode)
            {
                case 0:
                {
                    // RGB
                    quantize.steps = steps === 'low' ? [ 4, 4, 4, 1 ] : [ 8, 8, 8, 1 ]
                    break;
                }
                case 1:
                {
                    // HSV
                    quantize.steps = steps === 'low' ? [ 8, 4, 4, 1 ] : [ 16, 8, 8, 1 ]
                    break;
                }
            }
        };

        const updateStatus = () => {
            if (!quantize.active)
            {
                status.text = 'Quantize OFF';
                return;
            }
            status.text = `Color space ${quantize.mode === 0 ? 'RGB' : 'HSV'}, dither ${quantize.dither ? 'ON' : 'OFF'}, steps ${quantize.steps}`;
        };
        updateStatus();

        toggleQuantize.setInteractive().on('pointerdown', () => {
            quantize.active = !quantize.active;
            updateStatus();
        });
        toggleColorSpace.setInteractive().on('pointerdown', () => {
            quantize.mode = quantize.mode === 1 ? 0 : 1;
            resetSteps();
            updateStatus();
        });
        toggleDither.setInteractive().on('pointerdown', () => {
            quantize.dither = !quantize.dither;
            updateStatus();
        });
        toggleSteps.setInteractive().on('pointerdown', () => {
            steps = steps === 'low' ? 'high' : 'low';
            resetSteps();
            updateStatus();
        });
    }

    update (time, delta)
    {
        this.image.x = 16 * Math.sin(time / 765) + 640;
        this.image.y = 16 * Math.sin(time / 1000) + 512;
        this.image.rotation = 0.005 * Math.sin(time / 881);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [filters > quantize] quantize gradient ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(640, 50, 'Original gradient').setOrigin(0.5);
        const gradient1 = this.add.gradient({
            bands: {
                colorStart: 0xff0000,
                colorEnd: 0xff0001,
                colorSpace: 2
            }
        }, 640, 150, 1280, 128);

        this.add.text(640, 250, 'Quantized gradient').setOrigin(0.5);
        const gradient2 = this.add.gradient({
            bands: {
                colorStart: 0xff0000,
                colorEnd: 0xff0001,
                colorSpace: 2
            }
        }, 640, 350, 1280, 128);
        gradient2.enableFilters().filters.internal.addQuantize({
            steps: [ 8, 2, 2, 2 ],
            mode: 1 // HSVA
        });

        this.add.text(640, 450, 'Quantized gradient with dither').setOrigin(0.5);
        const gradient3 = this.add.gradient({
            bands: {
                colorStart: 0xff0000,
                colorEnd: 0xff0001,
                colorSpace: 2
            }
        }, 640, 550, 1280, 128);
        gradient3.enableFilters().filters.internal.addQuantize({
            steps: [ 8, 2, 2, 2 ],
            mode: 1, // HSVA
            dither: true
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [filters > quantize] quantize image ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('anime-market', 'assets/pics/anime-market.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'anime-market').setScale(2);
        const quantize = this.image.enableFilters().filters.external.addQuantize({
            steps: [ 8, 4, 4, 1 ],
            mode: 1, // HSVA
            dither: true
        });

        const toggleQuantize = this.add.text(32, 32, 'Toggle quantization', { fontSize: 24 });
        const toggleColorSpace = this.add.text(32, 64, 'Toggle color space (HSV/RGB)', { fontSize: 24 });
        const toggleDither = this.add.text(32, 96, 'Toggle dither', { fontSize: 24 });
        const toggleSteps = this.add.text(32, 128, 'Toggle steps (more/less)', { fontSize: 24 });
        const status = this.add.text(32, 670, 'Status', { fontSize: 24 });

        let steps = 'low';
        const resetSteps = () => {
            switch (quantize.mode)
            {
                case 0:
                {
                    // RGB
                    quantize.steps = steps === 'low' ? [ 4, 4, 4, 1 ] : [ 8, 8, 8, 1 ]
                    break;
                }
                case 1:
                {
                    // HSV
                    quantize.steps = steps === 'low' ? [ 8, 4, 4, 1 ] : [ 16, 8, 8, 1 ]
                    break;
                }
            }
        };

        const updateStatus = () => {
            if (!quantize.active)
            {
                status.text = 'Quantize OFF';
                return;
            }
            status.text = `Color space ${quantize.mode === 0 ? 'RGB' : 'HSV'}, dither ${quantize.dither ? 'ON' : 'OFF'}, steps ${quantize.steps}`;
        };
        updateStatus();

        toggleQuantize.setInteractive().on('pointerdown', () => {
            quantize.active = !quantize.active;
            updateStatus();
        });
        toggleColorSpace.setInteractive().on('pointerdown', () => {
            quantize.mode = quantize.mode === 1 ? 0 : 1;
            resetSteps();
            updateStatus();
        });
        toggleDither.setInteractive().on('pointerdown', () => {
            quantize.dither = !quantize.dither;
            updateStatus();
        });
        toggleSteps.setInteractive().on('pointerdown', () => {
            steps = steps === 'low' ? 'high' : 'low';
            resetSteps();
            updateStatus();
        });
    }

    update (time, delta)
    {
        this.image.x = 16 * Math.sin(time / 765) + 640;
        this.image.y = 16 * Math.sin(time / 1000) + 512;
        this.image.rotation = 0.005 * Math.sin(time / 881);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


