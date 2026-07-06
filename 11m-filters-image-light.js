// ========== [filters > image light] image light animated environment ==========
class Example extends Phaser.Scene
{
    background;
    backgroundLight;
    environmentSky;
    environmentTrees;
    environmentCompositeTexture;
    environmentCompositeImage;
    redbubble;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/textures/alien-metal.jpg');
        this.load.image('bg_n', 'assets/textures/alien-metal-n.jpg');
        this.load.image('spider', 'assets/normal-maps/spider.png');
        this.load.image('spider_n', 'assets/normal-maps/spider_n.png');
        this.load.image('ms3-sky', 'assets/skies/ms3-sky.png');
        this.load.image('ms3-trees', 'assets/skies/ms3-trees.png');
        this.load.image('redbubble', 'assets/particles/redbubble.png');
    }

    create ()
    {
        this.environmentSky = this.add.tileSprite(0, 0, 1280, 444, 'ms3-sky').setTileScale(1.5).setOrigin(0).setVisible(false);
        this.environmentTrees = this.add.tileSprite(0, 400, 1280, 320, 'ms3-trees').setOrigin(0).setVisible(false);
        this.redbubble = this.add.image(640, 128, 'redbubble').setScale(2);

        this.environmentCompositeTexture = this.textures.addDynamicTexture('environmentComposite', 1280, 720);
        this.environmentCompositeImage = this.add.image(0, 0, 'environmentComposite').setOrigin(0);

        this.spider = this.add.image(640, 360, 'spider').enableFilters();
        this.spiderLight = this.spider.filters.internal.addImageLight({
            environmentMap: 'environmentComposite',
            normalMap: 'spider_n',
            colorFactor: [ 2, 2, 2 ],
            modelRotationSource: this.spider
        });
    }

    update (time, delta)
    {
        this.environmentSky.tilePositionX = time / 60;
        this.environmentTrees.tilePositionX = time / 20;
        this.redbubble.setPosition(512 * Math.cos(time / 1000) + 640, 256 * Math.sin(time / 1000) + 360);
        this.environmentCompositeTexture.draw(this.environmentSky).draw(this.environmentTrees).draw(this.redbubble).render();

        this.spider.setRotation(0.2 * Math.sin(time/3000));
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


// ========== [filters > image light] image light from pictures ==========
class Example extends Phaser.Scene
{
    background;
    backgroundLight;
    spider;
    spiderLight;
    environmentIndex;
    environmentPreview;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('stones', 'assets/normal-maps/stones.png');
        this.load.image('stones_n', 'assets/normal-maps/stones_n.png');
        this.load.image('spider', 'assets/normal-maps/spider.png');
        this.load.image('spider_n', 'assets/normal-maps/spider_n.png');

        // A series of images to provide light to the scene.
        // Only the NOIRLab image is a true panorama,
        // but the others all work great with a default view.
        this.load.image('environment1', 'assets/pics/town-wreck.jpg');
        this.load.image('environment2', 'assets/pics/turkey-1985086.jpg');
        this.load.image('environment3', 'assets/pics/undersea.jpg');
        this.load.image('environment4', 'assets/skies/chrome.png');
        this.load.image('environment5', 'assets/skies/fire.png');
        this.load.image('environment6', 'assets/skies/spookysky.jpg');
        this.load.image('environment7', 'assets/panorama-360/KPNO-Drone-360-2-CC2-by-NOIRLab.jpg');
    }

    create ()
    {
        this.background = this.add.image(640, 360, 'stones').enableFilters().setScale(1.5);
        this.backgroundLight = this.background.filters.internal.addImageLight({
            environmentMap: 'environment3',
            normalMap: 'stones_n',
            colorFactor: [ 1.5, 1.5, 1.5 ]
        });

        this.spider = this.add.image(320, 480, 'spider').enableFilters().setRotation(1).setScale(0.5);
        this.spiderLight = this.spider.filters.internal.addImageLight({
            environmentMap: 'environment3',
            normalMap: 'spider_n',
            colorFactor: [ 2, 2, 2 ],
            modelRotationSource: this.spider
        });

        this.add.text(640, 48, 'Click to change light image', { fontSize: 24 }).setOrigin(0.5);

        this.environmentPreview = this.add.image(1100, 600, 'environment3').setScale(0.2);

        this.environmentIndex = 3;

        this.input.on('pointerdown', () => {
            this.environmentIndex++;
            if (this.environmentIndex > 7) { this.environmentIndex = 1; }
            const texture = `environment${this.environmentIndex}`;
            this.backgroundLight.setEnvironmentMap(texture);
            this.spiderLight.setEnvironmentMap(texture);
            this.environmentPreview.setTexture(texture);
        });
    }

    update (time, delta)
    {
        const angle = time / 3000;
        this.spider.setPosition(128 * Math.cos(angle) + 300, 128 * Math.sin(angle) + 500)
        .setRotation(angle);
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


// ========== [filters > image light] image light orbs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('orb-n', 'assets/normal-maps/orb-256.png');

        // For viewing at any angle, a 360 degree panorama with 180 degree height is ideal.
        // You can acquire many such assets from Adobe Stock or other sources.
        this.load.image('environment', 'assets/panorama-360/KPNO-Drone-360-2-CC2-by-NOIRLab.jpg');
    }

    create ()
    {
        const background = this.add.gradient({
            start: { x: 0, y: 1 },
            shape: { x: 0, y: -1 },
            bands: {
                colorStart: 0x2d3440,
                colorEnd: 0x204070
            },
        }, 640, 360, 1280, 720);

        // Create an object as the base for a PanoramaBlur.
        const envBlurSource = this.add.image(0, 0, 'environment').setOrigin(0);
        const envW = envBlurSource.width;
        const envH = envBlurSource.height;
        const panoramaBlur = envBlurSource.enableFilters().filters.internal.addPanoramaBlur({
            samplesX: envW / 16, // Be careful: more samples are much more costly!
            samplexY: envH / 16,
            power: 2 // Emphasise sun over darker areas.
        });

        // Render panorama at blur 1...
        const envTexture1 = this.textures.addDynamicTexture('environment-blur-1', envW, envH);
        envTexture1.draw(envBlurSource).render();

        // ... and at blur 0.5...
        const envTexture2 = this.textures.addDynamicTexture('environment-blur-0.5', envW, envH);
        panoramaBlur.power = 1.5;
        panoramaBlur.radius = 0.5;
        envTexture2.draw(envBlurSource).render();

        // ... and at blur 0.25...
        const envTexture3 = this.textures.addDynamicTexture('environment-blur-0.25', envW, envH);
        panoramaBlur.power = 1.25;
        panoramaBlur.radius = 0.25;
        envTexture3.draw(envBlurSource).render();

        // ... and at blur 0.125...
        const envTexture4 = this.textures.addDynamicTexture('environment-blur-0.125', envW, envH);
        panoramaBlur.power = 1.125;
        panoramaBlur.radius = 0.125;
        envTexture4.draw(envBlurSource).render();

        // ... and at blur 0.0625...
        const envTexture5 = this.textures.addDynamicTexture('environment-blur-0.0625', envW, envH);
        panoramaBlur.power = 1.0625;
        panoramaBlur.radius = 0.0625;
        envTexture5.draw(envBlurSource).render();

        // Remove blur source because blurs are costly per-frame.
        envBlurSource.destroy();

        // Draw an orb for reuse.
        const orb = this.add.rectangle(0, 0, 256, 256, 0xffffff);
        orb.enableFilters().filters.internal.addMask('orb-n');
        const orbTexture = this.textures.addDynamicTexture('orb', 256, 256);
        orbTexture.draw(orb, 128, 128).render();
        orb.destroy();

        // Light a series of orbs with the panorama at different roughness levels.
        const orb1 = this.add.image(200, 200, 'orb');
        this.orb1LightImage = orb1.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-1',
            normalMap: 'orb-n'
        });

        const orb2 = this.add.image(640, 200, 'orb');
        this.orb2LightImage = orb2.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.5',
            normalMap: 'orb-n'
        });

        const orb3 = this.add.image(1080, 200, 'orb');
        this.orb3LightImage = orb3.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.25',
            normalMap: 'orb-n'
        });

        const orb4 = this.add.image(200, 520, 'orb');
        this.orb4LightImage = orb4.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.125',
            normalMap: 'orb-n'
        });

        const orb5 = this.add.image(640, 520, 'orb');
        this.orb5LightImage = orb5.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.0625',
            normalMap: 'orb-n'
        });

        const orb6 = this.add.image(1080, 520, 'orb');
        this.orb6LightImage = orb6.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment', // Unfiltered environment.
            normalMap: 'orb-n'
        });
    }

    update (time, delta)
    {
        const filters = [
            this.orb1LightImage,
            this.orb2LightImage,
            this.orb3LightImage,
            this.orb4LightImage,
            this.orb5LightImage,
            this.orb6LightImage
        ];
        for (const filter of filters)
        {
            filter.viewMatrix
            .identity() // Reset matrix
            .rotateY(time / 5000) // Look left/right
            .rotateX(0.5 * Math.sin(time / 1765)); // Look up/down
        }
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


// ========== [filters > image light] image light smoothness ==========
class Example extends Phaser.Scene
{
    background;
    backgroundLight;
    spider;
    spiderLight;
    environmentImage;
    environmentImageBlur;
    panoramaBlurTexture;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/textures/alien-metal.jpg');
        this.load.image('bg_n', 'assets/textures/alien-metal-n.jpg');
        this.load.image('spider', 'assets/normal-maps/spider.png');
        this.load.image('spider_n', 'assets/normal-maps/spider_n.png');
        this.load.image('environment', 'assets/panorama-360/KPNO-Drone-360-2-CC2-by-NOIRLab.jpg');
    }

    create ()
    {
        this.environmentImage = this.add.image(0, 0, 'environment').setOrigin(0).setVisible(false);
        this.environmentImageBlur = this.environmentImage.enableFilters().filters.internal.addPanoramaBlur({
            power: 2
        });
        this.environmentImageBlur.active = false;
        this.panoramaBlurTexture = this.textures.addDynamicTexture('environmentBlur', this.environmentImage.width, this.environmentImage.height);
        this.panoramaBlurTexture.draw(this.environmentImage).render();

        this.background = this.add.image(640, 360, 'bg').enableFilters().setScale(1.5);
        this.backgroundLight = this.background.filters.internal.addImageLight({
            environmentMap: 'environmentBlur',
            normalMap: 'bg_n',
            colorFactor: [ 1.5, 1.5, 1.5 ]
        });

        this.spider = this.add.image(320, 480, 'spider').enableFilters().setRotation(1).setScale(0.5);
        this.spiderLight = this.spider.filters.internal.addImageLight({
            environmentMap: 'environmentBlur',
            normalMap: 'spider_n',
            colorFactor: [ 2, 2, 2 ],
            modelRotationSource: this.spider
        });

        this.add.text(640, 48, 'Click to toggle light image smoothing', { fontSize: 24 }).setOrigin(0.5);

        this.input.on('pointerdown', () => {
            this.environmentImageBlur.active = !this.environmentImageBlur.active;
            this.panoramaBlurTexture.draw(this.environmentImage).render();
        });
    }

    update (time, delta)
    {
        const angle = time / 3000;
        this.spider.setPosition(128 * Math.cos(angle) + 300, 128 * Math.sin(angle) + 500)
        .setRotation(angle);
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


// ========== [filters > image light] image light animated environment ==========
class Example extends Phaser.Scene
{
    background;
    backgroundLight;
    environmentSky;
    environmentTrees;
    environmentCompositeTexture;
    environmentCompositeImage;
    redbubble;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/textures/alien-metal.jpg');
        this.load.image('bg_n', 'assets/textures/alien-metal-n.jpg');
        this.load.image('spider', 'assets/normal-maps/spider.png');
        this.load.image('spider_n', 'assets/normal-maps/spider_n.png');
        this.load.image('ms3-sky', 'assets/skies/ms3-sky.png');
        this.load.image('ms3-trees', 'assets/skies/ms3-trees.png');
        this.load.image('redbubble', 'assets/particles/redbubble.png');
    }

    create ()
    {
        this.environmentSky = this.add.tileSprite(0, 0, 1280, 444, 'ms3-sky').setTileScale(1.5).setOrigin(0).setVisible(false);
        this.environmentTrees = this.add.tileSprite(0, 400, 1280, 320, 'ms3-trees').setOrigin(0).setVisible(false);
        this.redbubble = this.add.image(640, 128, 'redbubble').setScale(2);

        this.environmentCompositeTexture = this.textures.addDynamicTexture('environmentComposite', 1280, 720);
        this.environmentCompositeImage = this.add.image(0, 0, 'environmentComposite').setOrigin(0);

        this.spider = this.add.image(640, 360, 'spider').enableFilters();
        this.spiderLight = this.spider.filters.internal.addImageLight({
            environmentMap: 'environmentComposite',
            normalMap: 'spider_n',
            colorFactor: [ 2, 2, 2 ],
            modelRotationSource: this.spider
        });
    }

    update (time, delta)
    {
        this.environmentSky.tilePositionX = time / 60;
        this.environmentTrees.tilePositionX = time / 20;
        this.redbubble.setPosition(512 * Math.cos(time / 1000) + 640, 256 * Math.sin(time / 1000) + 360);
        this.environmentCompositeTexture.draw(this.environmentSky).draw(this.environmentTrees).draw(this.redbubble).render();

        this.spider.setRotation(0.2 * Math.sin(time/3000));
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


// ========== [filters > image light] image light from pictures ==========
class Example extends Phaser.Scene
{
    background;
    backgroundLight;
    spider;
    spiderLight;
    environmentIndex;
    environmentPreview;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('stones', 'assets/normal-maps/stones.png');
        this.load.image('stones_n', 'assets/normal-maps/stones_n.png');
        this.load.image('spider', 'assets/normal-maps/spider.png');
        this.load.image('spider_n', 'assets/normal-maps/spider_n.png');

        // A series of images to provide light to the scene.
        // Only the NOIRLab image is a true panorama,
        // but the others all work great with a default view.
        this.load.image('environment1', 'assets/pics/town-wreck.jpg');
        this.load.image('environment2', 'assets/pics/turkey-1985086.jpg');
        this.load.image('environment3', 'assets/pics/undersea.jpg');
        this.load.image('environment4', 'assets/skies/chrome.png');
        this.load.image('environment5', 'assets/skies/fire.png');
        this.load.image('environment6', 'assets/skies/spookysky.jpg');
        this.load.image('environment7', 'assets/panorama-360/KPNO-Drone-360-2-CC2-by-NOIRLab.jpg');
    }

    create ()
    {
        this.background = this.add.image(640, 360, 'stones').enableFilters().setScale(1.5);
        this.backgroundLight = this.background.filters.internal.addImageLight({
            environmentMap: 'environment3',
            normalMap: 'stones_n',
            colorFactor: [ 1.5, 1.5, 1.5 ]
        });

        this.spider = this.add.image(320, 480, 'spider').enableFilters().setRotation(1).setScale(0.5);
        this.spiderLight = this.spider.filters.internal.addImageLight({
            environmentMap: 'environment3',
            normalMap: 'spider_n',
            colorFactor: [ 2, 2, 2 ],
            modelRotationSource: this.spider
        });

        this.add.text(640, 48, 'Click to change light image', { fontSize: 24 }).setOrigin(0.5);

        this.environmentPreview = this.add.image(1100, 600, 'environment3').setScale(0.2);

        this.environmentIndex = 3;

        this.input.on('pointerdown', () => {
            this.environmentIndex++;
            if (this.environmentIndex > 7) { this.environmentIndex = 1; }
            const texture = `environment${this.environmentIndex}`;
            this.backgroundLight.setEnvironmentMap(texture);
            this.spiderLight.setEnvironmentMap(texture);
            this.environmentPreview.setTexture(texture);
        });
    }

    update (time, delta)
    {
        const angle = time / 3000;
        this.spider.setPosition(128 * Math.cos(angle) + 300, 128 * Math.sin(angle) + 500)
        .setRotation(angle);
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


// ========== [filters > image light] image light orbs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('orb-n', 'assets/normal-maps/orb-256.png');

        // For viewing at any angle, a 360 degree panorama with 180 degree height is ideal.
        // You can acquire many such assets from Adobe Stock or other sources.
        this.load.image('environment', 'assets/panorama-360/KPNO-Drone-360-2-CC2-by-NOIRLab.jpg');
    }

    create ()
    {
        const background = this.add.gradient({
            start: { x: 0, y: 1 },
            shape: { x: 0, y: -1 },
            bands: {
                colorStart: 0x2d3440,
                colorEnd: 0x204070
            },
        }, 640, 360, 1280, 720);

        // Create an object as the base for a PanoramaBlur.
        const envBlurSource = this.add.image(0, 0, 'environment').setOrigin(0);
        const envW = envBlurSource.width;
        const envH = envBlurSource.height;
        const panoramaBlur = envBlurSource.enableFilters().filters.internal.addPanoramaBlur({
            samplesX: envW / 16, // Be careful: more samples are much more costly!
            samplexY: envH / 16,
            power: 2 // Emphasise sun over darker areas.
        });

        // Render panorama at blur 1...
        const envTexture1 = this.textures.addDynamicTexture('environment-blur-1', envW, envH);
        envTexture1.draw(envBlurSource).render();

        // ... and at blur 0.5...
        const envTexture2 = this.textures.addDynamicTexture('environment-blur-0.5', envW, envH);
        panoramaBlur.power = 1.5;
        panoramaBlur.radius = 0.5;
        envTexture2.draw(envBlurSource).render();

        // ... and at blur 0.25...
        const envTexture3 = this.textures.addDynamicTexture('environment-blur-0.25', envW, envH);
        panoramaBlur.power = 1.25;
        panoramaBlur.radius = 0.25;
        envTexture3.draw(envBlurSource).render();

        // ... and at blur 0.125...
        const envTexture4 = this.textures.addDynamicTexture('environment-blur-0.125', envW, envH);
        panoramaBlur.power = 1.125;
        panoramaBlur.radius = 0.125;
        envTexture4.draw(envBlurSource).render();

        // ... and at blur 0.0625...
        const envTexture5 = this.textures.addDynamicTexture('environment-blur-0.0625', envW, envH);
        panoramaBlur.power = 1.0625;
        panoramaBlur.radius = 0.0625;
        envTexture5.draw(envBlurSource).render();

        // Remove blur source because blurs are costly per-frame.
        envBlurSource.destroy();

        // Draw an orb for reuse.
        const orb = this.add.rectangle(0, 0, 256, 256, 0xffffff);
        orb.enableFilters().filters.internal.addMask('orb-n');
        const orbTexture = this.textures.addDynamicTexture('orb', 256, 256);
        orbTexture.draw(orb, 128, 128).render();
        orb.destroy();

        // Light a series of orbs with the panorama at different roughness levels.
        const orb1 = this.add.image(200, 200, 'orb');
        this.orb1LightImage = orb1.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-1',
            normalMap: 'orb-n'
        });

        const orb2 = this.add.image(640, 200, 'orb');
        this.orb2LightImage = orb2.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.5',
            normalMap: 'orb-n'
        });

        const orb3 = this.add.image(1080, 200, 'orb');
        this.orb3LightImage = orb3.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.25',
            normalMap: 'orb-n'
        });

        const orb4 = this.add.image(200, 520, 'orb');
        this.orb4LightImage = orb4.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.125',
            normalMap: 'orb-n'
        });

        const orb5 = this.add.image(640, 520, 'orb');
        this.orb5LightImage = orb5.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment-blur-0.0625',
            normalMap: 'orb-n'
        });

        const orb6 = this.add.image(1080, 520, 'orb');
        this.orb6LightImage = orb6.enableFilters().filters.internal.addImageLight({
            environmentMap: 'environment', // Unfiltered environment.
            normalMap: 'orb-n'
        });
    }

    update (time, delta)
    {
        const filters = [
            this.orb1LightImage,
            this.orb2LightImage,
            this.orb3LightImage,
            this.orb4LightImage,
            this.orb5LightImage,
            this.orb6LightImage
        ];
        for (const filter of filters)
        {
            filter.viewMatrix
            .identity() // Reset matrix
            .rotateY(time / 5000) // Look left/right
            .rotateX(0.5 * Math.sin(time / 1765)); // Look up/down
        }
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


// ========== [filters > image light] image light smoothness ==========
class Example extends Phaser.Scene
{
    background;
    backgroundLight;
    spider;
    spiderLight;
    environmentImage;
    environmentImageBlur;
    panoramaBlurTexture;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/textures/alien-metal.jpg');
        this.load.image('bg_n', 'assets/textures/alien-metal-n.jpg');
        this.load.image('spider', 'assets/normal-maps/spider.png');
        this.load.image('spider_n', 'assets/normal-maps/spider_n.png');
        this.load.image('environment', 'assets/panorama-360/KPNO-Drone-360-2-CC2-by-NOIRLab.jpg');
    }

    create ()
    {
        this.environmentImage = this.add.image(0, 0, 'environment').setOrigin(0).setVisible(false);
        this.environmentImageBlur = this.environmentImage.enableFilters().filters.internal.addPanoramaBlur({
            power: 2
        });
        this.environmentImageBlur.active = false;
        this.panoramaBlurTexture = this.textures.addDynamicTexture('environmentBlur', this.environmentImage.width, this.environmentImage.height);
        this.panoramaBlurTexture.draw(this.environmentImage).render();

        this.background = this.add.image(640, 360, 'bg').enableFilters().setScale(1.5);
        this.backgroundLight = this.background.filters.internal.addImageLight({
            environmentMap: 'environmentBlur',
            normalMap: 'bg_n',
            colorFactor: [ 1.5, 1.5, 1.5 ]
        });

        this.spider = this.add.image(320, 480, 'spider').enableFilters().setRotation(1).setScale(0.5);
        this.spiderLight = this.spider.filters.internal.addImageLight({
            environmentMap: 'environmentBlur',
            normalMap: 'spider_n',
            colorFactor: [ 2, 2, 2 ],
            modelRotationSource: this.spider
        });

        this.add.text(640, 48, 'Click to toggle light image smoothing', { fontSize: 24 }).setOrigin(0.5);

        this.input.on('pointerdown', () => {
            this.environmentImageBlur.active = !this.environmentImageBlur.active;
            this.panoramaBlurTexture.draw(this.environmentImage).render();
        });
    }

    update (time, delta)
    {
        const angle = time / 3000;
        this.spider.setPosition(128 * Math.cos(angle) + 300, 128 * Math.sin(angle) + 500)
        .setRotation(angle);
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


