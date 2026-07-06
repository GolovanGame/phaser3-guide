// ========== [filters > normal tools] normal tools facing power ==========
class Example extends Phaser.Scene
{
    stonesN;
    normalTools;
    normalTexture;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('stones', 'assets/normal-maps/stones.png');
        this.load.image('stones_n', 'assets/normal-maps/stones_n.png');
        this.load.image('environment', 'assets/skies/grass.jpg');
    }

    create ()
    {
        this.stonesN = this.add.image(0, 0, 'stones_n').setOrigin(0).setVisible(false).enableFilters();
        this.normalTools = this.stonesN.filters.internal.addNormalTools();
        this.normalTexture = this.textures.addDynamicTexture('stones_n_tooled', this.stonesN.width, this.stonesN.height);

        const stones = this.add.image(640, 360, 'stones').enableFilters();
        Phaser.Actions.FitToRegion(stones, 1);
        stones.filters.internal.addImageLight({
            environmentMap: 'environment',
            normalMap: 'stones_n_tooled'
        });
    }

    update (time, delta)
    {
        // Bend the surface normals to or away from the camera.
        this.normalTools.facingPower = 1.5 + Math.sin(time / 200);
        this.normalTexture.draw(this.stonesN).render();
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


// ========== [filters > normal tools] normal tools ratio ==========
class Example extends Phaser.Scene
{
    image;
    lightNormalTools;
    specularNormalTools;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('gold', 'assets/textures/gold.png');
        this.load.image('gold-n', 'assets/textures/gold-n.png');
    }

    create ()
    {
        // Base image.
        this.image = this.add.image(640, 360, 'gold');
        Phaser.Actions.FitToRegion(this.image, 1);

        const lightImage = this.add.image(640, 360, 'gold-n')
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale(this.image.scale)
        .enableFilters();
        this.lightNormalTools = lightImage.filters.internal.addNormalTools({
            outputRatio: true
        });
        const cm = lightImage.filters.internal.addColorMatrix();
        cm.colorMatrix.set([
            0.5, 0, 0, 0, 0,
            0, 0.4, 0, 0, 0,
            0, 0, 0.25, 0, 0,
            0, 0, 0, 1, 0,
        ]);

        const specularImage = this.add.image(640, 360, 'gold-n')
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale(this.image.scale)
        .enableFilters();
        this.specularNormalTools = specularImage.filters.internal.addNormalTools({
            outputRatio: true,
            ratioRadius: 0.1,
        });

        // Uncomment the following to isolate parts of the image:
        // this.image.setVisible(false);
        // lightImage.setVisible(false);
        // specularImage.setVisible(false);
    }

    update (time, delta)
    {
        this.lightNormalTools.ratioVector.set(
            Math.cos(time / 1000),
            Math.sin(time / 1000),
            0.3
        );
        this.specularNormalTools.ratioVector.set(
            Math.cos(time / 1000),
            Math.sin(time / 1000),
            0.3
        );
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > normal tools] normal tools ==========
class Example extends Phaser.Scene
{
    imageN;
    normalTools;
    normalTexture;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaser', 'assets/sprites/phaser-large.png');
        this.load.image('phaser_n', 'assets/normal-maps/phaser-large_n.png');
        this.load.image('chrome', 'assets/skies/chrome.png');
    }

    create ()
    {
        this.add.gradient({
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0.5 },
            shapeMode: 2,
            bands: {
                colorStart: 0xffff44,
                colorEnd: 0xaa4422,
                colorSpace: 1
            }
        }, 640, 360, 1280, 720);

        // Get a texture with a modified normal map.
        this.imageN = this.add.image(0, 0, 'phaser_n').setOrigin(0).setVisible(false);
        this.normalTools = this.imageN.enableFilters().filters.internal.addNormalTools({});
        this.normalTexture = this.textures.addDynamicTexture('phaser_n_tooled', this.imageN.width, this.imageN.height);

        // Use the modified normal map.
        const image = this.add.image(640, 360, 'phaser');
        image.enableFilters().filters.internal.addImageLight({
            environmentMap: 'chrome',
            normalMap: 'phaser_n_tooled'
        });

        // Display the normal map, original and altered.
        this.add.image(320, 560, 'phaser_n').setScale(0.5);
        this.add.image(960, 560, 'phaser_n_tooled').setScale(0.5);
    }

    update (time, delta)
    {
        this.normalTools.setRotation(time / 1000);
        this.normalTexture.draw(this.imageN).render();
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


// ========== [filters > normal tools] normal tools facing power ==========
class Example extends Phaser.Scene
{
    stonesN;
    normalTools;
    normalTexture;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('stones', 'assets/normal-maps/stones.png');
        this.load.image('stones_n', 'assets/normal-maps/stones_n.png');
        this.load.image('environment', 'assets/skies/grass.jpg');
    }

    create ()
    {
        this.stonesN = this.add.image(0, 0, 'stones_n').setOrigin(0).setVisible(false).enableFilters();
        this.normalTools = this.stonesN.filters.internal.addNormalTools();
        this.normalTexture = this.textures.addDynamicTexture('stones_n_tooled', this.stonesN.width, this.stonesN.height);

        const stones = this.add.image(640, 360, 'stones').enableFilters();
        Phaser.Actions.FitToRegion(stones, 1);
        stones.filters.internal.addImageLight({
            environmentMap: 'environment',
            normalMap: 'stones_n_tooled'
        });
    }

    update (time, delta)
    {
        // Bend the surface normals to or away from the camera.
        this.normalTools.facingPower = 1.5 + Math.sin(time / 200);
        this.normalTexture.draw(this.stonesN).render();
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


// ========== [filters > normal tools] normal tools ratio ==========
class Example extends Phaser.Scene
{
    image;
    lightNormalTools;
    specularNormalTools;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('gold', 'assets/textures/gold.png');
        this.load.image('gold-n', 'assets/textures/gold-n.png');
    }

    create ()
    {
        // Base image.
        this.image = this.add.image(640, 360, 'gold');
        Phaser.Actions.FitToRegion(this.image, 1);

        const lightImage = this.add.image(640, 360, 'gold-n')
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale(this.image.scale)
        .enableFilters();
        this.lightNormalTools = lightImage.filters.internal.addNormalTools({
            outputRatio: true
        });
        const cm = lightImage.filters.internal.addColorMatrix();
        cm.colorMatrix.set([
            0.5, 0, 0, 0, 0,
            0, 0.4, 0, 0, 0,
            0, 0, 0.25, 0, 0,
            0, 0, 0, 1, 0,
        ]);

        const specularImage = this.add.image(640, 360, 'gold-n')
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale(this.image.scale)
        .enableFilters();
        this.specularNormalTools = specularImage.filters.internal.addNormalTools({
            outputRatio: true,
            ratioRadius: 0.1,
        });

        // Uncomment the following to isolate parts of the image:
        // this.image.setVisible(false);
        // lightImage.setVisible(false);
        // specularImage.setVisible(false);
    }

    update (time, delta)
    {
        this.lightNormalTools.ratioVector.set(
            Math.cos(time / 1000),
            Math.sin(time / 1000),
            0.3
        );
        this.specularNormalTools.ratioVector.set(
            Math.cos(time / 1000),
            Math.sin(time / 1000),
            0.3
        );
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > normal tools] normal tools ==========
class Example extends Phaser.Scene
{
    imageN;
    normalTools;
    normalTexture;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaser', 'assets/sprites/phaser-large.png');
        this.load.image('phaser_n', 'assets/normal-maps/phaser-large_n.png');
        this.load.image('chrome', 'assets/skies/chrome.png');
    }

    create ()
    {
        this.add.gradient({
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0.5 },
            shapeMode: 2,
            bands: {
                colorStart: 0xffff44,
                colorEnd: 0xaa4422,
                colorSpace: 1
            }
        }, 640, 360, 1280, 720);

        // Get a texture with a modified normal map.
        this.imageN = this.add.image(0, 0, 'phaser_n').setOrigin(0).setVisible(false);
        this.normalTools = this.imageN.enableFilters().filters.internal.addNormalTools({});
        this.normalTexture = this.textures.addDynamicTexture('phaser_n_tooled', this.imageN.width, this.imageN.height);

        // Use the modified normal map.
        const image = this.add.image(640, 360, 'phaser');
        image.enableFilters().filters.internal.addImageLight({
            environmentMap: 'chrome',
            normalMap: 'phaser_n_tooled'
        });

        // Display the normal map, original and altered.
        this.add.image(320, 560, 'phaser_n').setScale(0.5);
        this.add.image(960, 560, 'phaser_n_tooled').setScale(0.5);
    }

    update (time, delta)
    {
        this.normalTools.setRotation(time / 1000);
        this.normalTexture.draw(this.imageN).render();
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


