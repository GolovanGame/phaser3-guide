// ========== [renderer] bend shader ==========
// #module

import BatchHandlerBend from './assets/rendernodes/BatchHandlerBend.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline');

        this.load.image('flower', 'flower.png');
    }

    create ()
    {
        let middle = 400;
        let columns = 8;
        let perRow = 62;
        let scale = 0.1;
        let moveX = (164 * scale);
        let moveY = 32;

        for (let col = 0; col < columns; col++)
        {
            this.add.sprite(middle, moveY, 'flower').setScale(scale)
            .setRenderNodeRole('BatchHandler', 'BatchHandlerBend');

            for (let row = 1; row < perRow / 2; row++)
            {
                let x = middle + (row * moveX);

                let flower = this.add.sprite(x, moveY, 'flower').setScale(scale);

                flower.setRenderNodeRole('BatchHandler', 'BatchHandlerBend');
            }

            for (let row = 1; row < perRow / 2; row++)
            {
                let x = middle - (row * moveX);

                let flower = this.add.sprite(x, moveY, 'flower').setScale(scale);

                flower.setRenderNodeRole('BatchHandler', 'BatchHandlerBend');
            }

            scale += 0.1;
            moveX = (164 * scale);
            moveY += (128 * scale);
            perRow -= 4;
        }

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.5,
            drag: 0.01,
            maxSpeed: 1.2
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        BatchHandlerBend: BatchHandlerBend
    },
};

let game = new Phaser.Game(config);


// ========== [renderer] color filter ==========
// #module

import FilterHueRotate from './assets/rendernodes/FilterHueRotate.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline');

        this.load.image('fish', 'fish.png');
        this.load.image('crab', 'crab.png');
        this.load.image('flower', 'flower.png');
    }

    create ()
    {
        this.add.sprite(200, 300, 'fish').enableFilters().filters.internal.add(new FilterHueRotate.Controller(this.cameras.main));

        this.add.sprite(400, 300, 'flower').enableFilters().filters.internal.add(new FilterHueRotate.Controller(this.cameras.main));

        this.add.sprite(650, 300, 'crab').enableFilters().filters.internal.add(new FilterHueRotate.Controller(this.cameras.main));
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: { 'FilterHueRotate': FilterHueRotate.Filter }
};

let game = new Phaser.Game(config);


// ========== [renderer] container filter ==========
// #module

import FilterMultiColor from './assets/rendernodes/FilterMultiColor.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline/');

        this.load.image('cake', 'cake.png');
        this.load.image('crab', 'crab.png');
        this.load.image('fish', 'fish.png');
        this.load.image('pudding', 'pudding.png');
    }

    create ()
    {
        const layer = this.add.container();

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(-99, 900);
            const y = Phaser.Math.Between(-99, 700);

            layer.add(this.add.image(x, y, 'fish').setScale(Phaser.Math.FloatBetween(0.25, 0.5)));
        }

        layer.enableFilters();
        layer.filters.internal.add(new FilterMultiColor.Controller(this.cameras.main));

        this.fish = layer;

        this.add.sprite(400, 300, 'crab');
    }

    update ()
    {
        this.fish.getAll().forEach(child => {
            
            child.x -= 1;
            child.y -= 1;

            if (child.x < -100)
            {
                child.x = 900;
            }

            if (child.y < -100)
            {
                child.y = 700;
            }

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: { 'FilterMultiColor': FilterMultiColor.Filter }
};

let game = new Phaser.Game(config);


// ========== [renderer] custom batch size ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/sprites/mushroom16x16.png');
    }

    create ()
    {
        //  64 x 32 = 2048

        for (let y = 0; y < 32; y++)
        {
            for (let x = 0; x < 64; x++)
            {
                this.add.image(x * 16, y * 16, 'mushroom').setOrigin(0);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 512,
    render: {
        //  A custom batch size of 1024 quads
        batchSize: 1024
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [renderer] custom filter ==========
const hueFragShader = `
#define SHADER_NAME HUE_FS

precision mediump float;

uniform sampler2D uMainSampler;
uniform float uTime;
uniform float uSpeed;

varying vec2 outTexCoord;
varying float outTexId;
varying vec4 outTint;
varying vec2 fragCoord;

void main()
{
    vec4 texture = texture2D(uMainSampler, outTexCoord);

    float c = cos(uTime * uSpeed);
    float s = sin(uTime * uSpeed);

    mat4 r = mat4(0.299, 0.587, 0.114, 0.0, 0.299, 0.587, 0.114, 0.0, 0.299, 0.587, 0.114, 0.0, 0.0,  0.0, 0.0, 1.0);
    mat4 g = mat4(0.701, -0.587, -0.114, 0.0, -0.299, 0.413, -0.114, 0.0, -0.300, -0.588, 0.886, 0.0, 0.0, 0.0, 0.0, 0.0);
    mat4 b = mat4(0.168, 0.330, -0.497, 0.0, -0.328, 0.035, 0.292, 0.0, 1.250, -1.050, -0.203, 0.0, 0.0, 0.0, 0.0, 0.0);

    mat4 hueRotation = r + g * c + b * s;

    gl_FragColor = texture * hueRotation;
}
`;

const FILTER_NAME = 'FilterColor';

const FilterColor = {
    Controller: class ControllerColor extends Phaser.Filters.Controller {
        constructor(camera) {
            super(camera, FILTER_NAME);
            this.hueSpeed = 0.001;
        }
        setHueSpeed(speed = 0.001) {
            this.hueSpeed = speed;
            return this;
        }
    },
    Filter: class FilterColor extends Phaser.Renderer.WebGL.RenderNodes.BaseFilterShader {
        constructor(manager) {
            super(FILTER_NAME, manager, null, hueFragShader);
        }
        setupUniforms(controller, drawingContext) {
            const programManager = this.programManager;
            programManager.setUniform('uTime', drawingContext.renderer.game.loop.time);
            programManager.setUniform('uSpeed', controller.hueSpeed);
        }
    }
};

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('fish', 'assets/tests/pipeline/fish.png');
        this.load.image('flower', 'assets/tests/pipeline/flower.png');
    }

    create ()
    {
        this.add.sprite(200, 300, 'fish');
        this.filterController = new FilterColor.Controller();
        const flower = this.add.sprite(400, 300, 'flower').enableFilters().filters.internal.add(this.filterController);
        this.add.sprite(600, 300, 'fish');
        this.input.on('pointerdown', () => {
            this.filterController.setHueSpeed(0.001 + Math.random() * 0.01);
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: { 'FilterColor': FilterColor.Filter }
};

let game = new Phaser.Game(config);


// ========== [renderer] custom shader multi texture es6 ==========
const colorWarp = `
vec3 p = vec3(outTexCoord, sin(uTime * 0.2));
for (int i = 0; i < 10; i++)
{
    p.xzy = vec3(1.3,0.999,0.7)*(abs((abs(p)/dot(p,p)-vec3(1.0,1.0,cos(uTime * 0.2)*0.5))));
}
fragColor.rgb *= p;
`;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.t = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline/');

        this.load.image('cake', 'cake.png');
        this.load.image('crab', 'crab.png');
        this.load.image('fish', 'fish.png');
        this.load.image('pudding', 'pudding.png');
    }

    create ()
    {
        const renderNodeManager = this.renderer.renderNodes;

        // Create a custom render node.
        this.customBatchHandler = new Phaser.Renderer.WebGL.RenderNodes.BatchHandlerQuad(renderNodeManager);

        // An addition appends code into the shader at specific locations.
        // This shader adds a uniform variable to the shader,
        // and then uses it to warp the color of the texture during fragment processing.
        this.customBatchHandler.programManager.addAddition({
            name: 'ColorWarp',
            additions: {
                fragmentHeader: 'uniform float uTime;',
                fragmentProcess: colorWarp
            }
        });

        this.add.sprite(100, 300, 'pudding');
        const crab = this.add.sprite(400, 300, 'crab').setScale(1.5);
        crab.setRenderNodeRole('BatchHandler', this.customBatchHandler);
        const fish = this.fish = this.add.sprite(400, 300, 'fish');
        fish.setRenderNodeRole('BatchHandler', this.customBatchHandler);
        this.add.sprite(700, 300, 'cake');

        this.input.on('pointermove', pointer => {

            this.fish.x = pointer.worldX;
            this.fish.y = pointer.worldY;

        });

        this.input.on('pointerdown', () => {

            if (this.fish.customRenderNodes.BatchHandler)
            {
                this.fish.setRenderNodeRole('BatchHandler', null);
            }
            else
            {
                this.fish.setRenderNodeRole('BatchHandler', this.customBatchHandler);
            }

        });
    }

    update ()
    {
        this.customBatchHandler.programManager.setUniform('uTime', this.t);

        this.t += 0.05;

        this.fish.rotation -= 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [renderer] custom shader single texture es6 ==========
const fragShader = `
precision mediump float;

uniform sampler2D uMainSampler;
uniform float uTime;

varying vec2 outTexCoord;
varying vec4 outTint;

void main()
{
    vec4 texture = texture2D(uMainSampler, outTexCoord);

    texture *= vec4(outTint.rgb * outTint.a, outTint.a);

    vec3 p = vec3(outTexCoord.xy,sin(uTime * 0.2));

    for (int i = 0; i < 10; i++)
    {
        p.xzy = vec3(1.3,0.999,0.7)*(abs((abs(p)/dot(p,p)-vec3(1.0,1.0,cos(uTime * 0.2)*0.5))));
    }

    gl_FragColor.rgb = texture.rgb * p;
    gl_FragColor.a = texture.a;
}
`;

// This custom render node uses a custom shader to warp the color of the texture.
class CustomSingleRender extends Phaser.Renderer.WebGL.RenderNodes.BatchHandlerQuadSingle
{
    constructor (manager)
    {
        super (manager, {
            name: 'CustomSingleRender',
            shaderName: 'SINGLE_COLOR_WARP',
            fragmentSource: fragShader,
            maxTexturesPerBatch: 1
        });
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.t = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline/');

        this.load.image('cake', 'cake.png');
        this.load.image('crab', 'crab.png');
        this.load.image('fish', 'fish.png');
        this.load.image('pudding', 'pudding.png');
    }

    create ()
    {
        this.customRenderNode = new CustomSingleRender(this.renderer.renderNodes);

        this.add.sprite(100, 300, 'pudding');
        this.crab = this.add.sprite(400, 300, 'crab').setScale(1.5);
        this.crab.setRenderNodeRole('BatchHandler', this.customRenderNode);
        this.fish = this.add.sprite(400, 300, 'fish');
        this.fish.setRenderNodeRole('BatchHandler', this.customRenderNode);
        this.add.sprite(700, 300, 'cake');

        this.input.on('pointermove', pointer => {

            this.fish.x = pointer.worldX;
            this.fish.y = pointer.worldY;

        });

        this.input.on('pointerdown', () => {

            if (this.fish.customRenderNodes.BatchHandler)
            {
                this.fish.setRenderNodeRole('BatchHandler', null);
            }
            else
            {
                this.fish.setRenderNodeRole('BatchHandler', this.customRenderNode);
            }

        });
    }

    update ()
    {
        this.customRenderNode.programManager.setUniform('uTime', this.t);

        this.t += 0.05;

        this.fish.rotation -= 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [renderer] grayscale shader addition added locally ==========
// #module

const grayscaleFrag = `
float gray = uGray;
vec3 grayscale = vec3(0.2126, 0.7152, 0.0722);
float luminance = dot(fragColor.rgb, grayscale);
fragColor.rgb = mix(fragColor.rgb, vec3(luminance), gray);
`;

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline/');

        this.load.image('cake', 'cake.png');
        this.load.image('crab', 'crab.png');
        this.load.image('fish', 'fish.png');
        this.load.image('pudding', 'pudding.png');
    }

    create ()
    {
        const renderNodeManager = this.renderer.renderNodes;
        this.grayscaleBatchHandler = new Phaser.Renderer.WebGL.RenderNodes.BatchHandlerQuad(renderNodeManager);
        this.grayscaleBatchHandler.programManager.addAddition({
            name: 'GrayScale',
            additions: {
                fragmentHeader: 'uniform float uGray;',
                fragmentProcess: grayscaleFrag
            }
        });

        this.add.sprite(100, 300, 'pudding');

        const crab = this.add.sprite(400, 300, 'crab').setScale(1.5);
        crab.setRenderNodeRole('BatchHandler', this.grayscaleBatchHandler);

        this.fish = this.add.sprite(400, 300, 'fish');
        this.fish.setRenderNodeRole('BatchHandler', this.grayscaleBatchHandler);

        this.add.sprite(700, 300, 'cake');

        this.input.on('pointermove', pointer => {

            this.fish.x = pointer.worldX;
            this.fish.y = pointer.worldY;

        });

        this.gray = 1;
        this.tweens.add({
            targets: this,
            gray: 0,
            yoyo: true,
            repeat: -1,
            duration: 2000,
            ease: 'Sine.easeInOut',
            onUpdate: () => {
                this.grayscaleBatchHandler.programManager.setUniform('uGray', this.gray);
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [renderer] grayscale shader addition ==========
// #module

import AddGrayscale from './assets/rendernodes/AddGrayscale.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline/');

        this.load.image('cake', 'cake.png');
        this.load.image('crab', 'crab.png');
        this.load.image('fish', 'fish.png');
        this.load.image('pudding', 'pudding.png');
    }

    create ()
    {
        const renderNodeManager = this.renderer.renderNodes;
        this.grayscaleBatchHandler = AddGrayscale(renderNodeManager);

        this.add.sprite(100, 300, 'pudding');
        
        const crab = this.add.sprite(400, 300, 'crab').setScale(1.5);
        crab.setRenderNodeRole('BatchHandler', this.grayscaleBatchHandler);

        this.fish = this.add.sprite(400, 300, 'fish');
        this.fish.setRenderNodeRole('BatchHandler', this.grayscaleBatchHandler);

        this.add.sprite(700, 300, 'cake');

        this.input.on('pointermove', pointer => {

            this.fish.x = pointer.worldX;
            this.fish.y = pointer.worldY;

        });

        this.gray = 1;
        this.tweens.add({
            targets: this,
            gray: 0,
            yoyo: true,
            repeat: -1,
            delay: 2000,
            repeatDelay: 2000,
            duration: 2000,
            ease: 'Sine.easeInOut',
            onUpdate: () => {
                this.grayscaleBatchHandler.programManager.setUniform('uGray', this.gray);
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [renderer] hue rotation shader addition ==========
// #module

import AddHueRotate from './assets/rendernodes/AddHueRotate.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/pipeline/');

        this.load.image('cake', 'cake.png');
        this.load.image('crab', 'crab.png');
        this.load.image('fish', 'fish.png');
        this.load.image('pudding', 'pudding.png');
    }

    create ()
    {
        const renderNodeManager = this.renderer.renderNodes;
        this.hueRotateBatchHandler = AddHueRotate(renderNodeManager);

        this.add.sprite(100, 300, 'pudding').setRenderNodeRole('BatchHandler', this.hueRotateBatchHandler);

        const crab = this.add.sprite(400, 300, 'crab').setScale(1.5);
        crab.setRenderNodeRole('BatchHandler', this.hueRotateBatchHandler);

        this.fish = this.add.sprite(400, 300, 'fish');
        this.fish.setRenderNodeRole('BatchHandler', this.hueRotateBatchHandler);

        this.add.sprite(700, 300, 'cake').setRenderNodeRole('BatchHandler', this.hueRotateBatchHandler);

        this.input.on('pointermove', pointer => {

            this.fish.x = pointer.worldX;
            this.fish.y = pointer.worldY;

        });

        this.hue = 0;
    }

    update () {
        this.hue += 0.01;

        this.hueRotateBatchHandler.programManager.setUniform('uHue', this.hue);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [renderer] smooth pixel art ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');
    }

    update ()
    {
        this.image.rotation += 0.01;
        this.cameras.main.zoom = (2 + Math.sin(this.image.rotation)) * 2;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example,

    // Enable the following to see aliased pixel art:
    // pixelArt: true,

    // Enable the following to see anti-aliased pixel art:
    smoothPixelArt: true
};

const game = new Phaser.Game(config);


// ========== [renderer] swirl filter ==========
// #module

import FilterSwirl from '../assets/rendernodes/FilterSwirl.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
        this.load.image('bg', 'assets/skies/pixelback1.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const swirlController = new FilterSwirl.Controller(this.cameras.main);
        console.log(swirlController);
        swirlController.strength = 0.75;
        swirlController.coords = [0.5, 0.5];
        swirlController.radius = 0.25;
        swirlController.resolution = [this.sys.game.config.width, this.sys.game.config.height];

        const logo = this.add.image(400, 300, 'logo');
        logo.enableFilters();
        logo.filters.external.add(swirlController);

        // Animate the swirl angle (x property)
        this.tweens.add({
            targets: swirlController,
            strength: 1,
            repeat: -1,
            duration: 5000,
            ease: 'Sine.inOut',
            yoyo: true
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterSwirl: FilterSwirl.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [renderer > tests] 32 texture test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('veg01', 'assets/tests/fruit/veg01.png');
        this.load.image('veg02', 'assets/tests/fruit/veg02.png');
        this.load.image('veg03', 'assets/tests/fruit/veg03.png');
        this.load.image('veg04', 'assets/tests/fruit/veg04.png');
        this.load.image('veg05', 'assets/tests/fruit/veg05.png');
        this.load.image('veg06', 'assets/tests/fruit/veg06.png');
        this.load.image('veg07', 'assets/tests/fruit/veg07.png');
        this.load.image('veg08', 'assets/tests/fruit/veg08.png');
        this.load.image('veg09', 'assets/tests/fruit/veg09.png');
        this.load.image('veg10', 'assets/tests/fruit/veg10.png');
        this.load.image('veg11', 'assets/tests/fruit/veg11.png');
        this.load.image('veg12', 'assets/tests/fruit/veg12.png');
        this.load.image('veg13', 'assets/tests/fruit/veg13.png');
        this.load.image('veg14', 'assets/tests/fruit/veg14.png');
        this.load.image('veg15', 'assets/tests/fruit/veg15.png');
        this.load.image('veg16', 'assets/tests/fruit/veg16.png');
        this.load.image('veg17', 'assets/tests/fruit/veg17.png');
        this.load.image('veg18', 'assets/tests/fruit/veg18.png');
        this.load.image('veg19', 'assets/tests/fruit/veg19.png');
        this.load.image('veg20', 'assets/tests/fruit/veg20.png');
        this.load.image('veg21', 'assets/tests/fruit/veg21.png');
        this.load.image('veg22', 'assets/tests/fruit/veg22.png');
        this.load.image('veg23', 'assets/tests/fruit/veg23.png');
        this.load.image('veg24', 'assets/tests/fruit/veg24.png');
        this.load.image('veg25', 'assets/tests/fruit/veg25.png');
        this.load.image('veg26', 'assets/tests/fruit/veg26.png');
        this.load.image('veg27', 'assets/tests/fruit/veg27.png');
        this.load.image('veg28', 'assets/tests/fruit/veg28.png');
        this.load.image('veg29', 'assets/tests/fruit/veg29.png');
        this.load.image('veg30', 'assets/tests/fruit/veg30.png');
        this.load.image('veg31', 'assets/tests/fruit/veg31.png');
        this.load.image('veg32', 'assets/tests/fruit/veg32.png');
        this.load.image('veg33', 'assets/tests/fruit/veg33.png');
        this.load.image('veg34', 'assets/tests/fruit/veg34.png');
        this.load.image('veg35', 'assets/tests/fruit/veg35.png');
        this.load.image('veg36', 'assets/tests/fruit/veg36.png');
        this.load.image('veg37', 'assets/tests/fruit/veg37.png');
    }

    create ()
    {
        const fruit = [];

        const test1 = 8;
        const test2 = 16;
        const test3 = 32;
        const test4 = 37;
        const test5 = 17;
        const test6 = 31;

        for (let i = 1; i < test3 + 1; i++)
        {
            fruit.push(this.add.sprite(0, 0, `veg${Phaser.Utils.String.Pad(i, 2, '0', 1)}`));
        }

        Phaser.Actions.GridAlign(fruit, {
            width: 8,
            height: 8,
            cellWidth: 64,
            cellHeight: 64,
            x: 100,
            y: 100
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


// ========== [renderer > tests] batch test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('block', 'assets/sprites/block.png');
        this.load.image('brain', 'assets/sprites/brain.png');
        this.load.image('apple', 'assets/sprites/apple.png');
        this.load.image('ball', 'assets/sprites/aqua_ball.png');
    }

    create ()
    {
        this.add.sprite(200, 300, 'bunny').setName('bunny1');
        this.add.sprite(400, 300, 'bunny').setName('bunny2');
        this.add.sprite(600, 300, 'bunny').setName('bunny3');

        this.add.rectangle(400, 100, 500, 16, 0x6666ff);

        this.add.sprite(200, 300, 'brain').setName('brain1');
        this.add.sprite(400, 300, 'brain').setName('brain2');
        this.add.sprite(600, 300, 'brain').setName('brain3');

        this.add.circle(400, 100, 64, 0x9966ff);

        this.add.sprite(200, 300, 'block').setName('block1');
        this.add.sprite(400, 300, 'block').setName('block2');
        this.add.sprite(600, 300, 'block').setName('block3');

        this.add.text(400, 100, 'Multi Texturing').setOrigin(0.5);

        this.add.sprite(200, 300, 'apple').setName('apple1');
        this.add.sprite(400, 300, 'apple').setName('apple2');
        this.add.sprite(600, 300, 'apple').setName('apple3');

        this.add.sprite(200, 300, 'ball').setName('ball1');
        this.add.sprite(400, 300, 'ball').setName('ball2');
        this.add.sprite(600, 300, 'ball').setName('ball3');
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


// ========== [renderer > tests] sprite test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    create ()
    {
        let y = 0;
        let total = 0;

        this.input.on('pointerdown', (pointer) => {

            if (pointer.worldY >= 500)
            {
                console.log('Capture');

                this.game.renderer.captureFrame(false, true);
            }
            else
            {
                this.addSprites(y);
                y++;
                total += 1024;

                this.addSprites(y);
                y++;
                total += 1024;

                this.addSprites(y);
                y++;
                total += 1024;

                this.addSprites(y);
                y++;
                total += 1024;

                console.log('Total sprites:', total);
            }

        });
    }

    addSprites (y)
    {
        let color = 1;

        for (let x = 0; x < 1024; x++)
        {
            this.add.image(x, y, `pixel${color}`).setOrigin(0);

            // color++;

            if (color === 15)
            {
                color = 1;
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 512,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [renderer > tests] webgl debug ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.donuts = [];
        this.fps;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/grid.png');
        this.load.image('donut', 'assets/sprites/donut.png');
    }

    create ()
    {
        this.add.image(400, 600, 'bg').setOrigin(0.5, 1);

        this.cameras.main.setBounds(0, 0, 800, 600);

        for (let i = 0; i < 16; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(200, 600);

            this.donuts.push(this.add.image(x, y, 'donut'));
        }

        this.fps = this.add.text(16, 100, 'fps');
    }

    update ()
    {
        Phaser.Actions.IncX(this.donuts, -2, -0.5);

        Phaser.Actions.WrapInRectangle(this.donuts, this.cameras.main.getBounds(), 128);

        this.fps.setText(this.game.renderer.getFps());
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


// ========== [renderer] webgl context recovery ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('ship', 'assets/sprites/x2kship.png');
    }

    create ()
    {
        /** Period to lose WebGL, in ms. Enlarge this to do things while context is lost. */
        const delay = 1000;

        // Create objects which will be affected by context loss.
        // These objects should recover properly.
        // Note that objects like `DynamicTexture` will not recover properly.

        this.spinner = this.add.container(640, 360);
        const ship = this.add.image(0, -200, 'ship');
        this.spinner.add(ship);

        this.rect = this.add.rectangle(640, 360, 600, 100, 0xdd3333);

        this.text = this.add.text(640, 360, 'Click to lose WebGL context.\nRecovery in 1s.', { align: 'center' })
        .setOrigin(0.5);

        // Context loss.

        const glLoser = this.renderer.getExtension('WEBGL_lose_context');

        this.input.on('pointerdown', () => {

            glLoser.loseContext();

            this.time.delayedCall(delay, () => {

                glLoser.restoreContext();

            });

        });
    }

    update (time, delta)
    {
        // 1 rotation every 60 seconds
        this.spinner.rotation = time * Math.PI * 2 / 60000;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [renderer] webgl info ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const style = { font: '16px Courier', fill: '#00ff00' };

        this.add.text(10, 10, 'WebGL Config', { font: '32px Courier', fill: '#00ff00' });

        this.add.text(10, 60, [ 'Supported Extensions', '--------------------', '' ].concat(this.renderer.supportedExtensions), style);

        const config = [];

        for (let key in this.renderer.config)
        {
            config.push(`${key}: ${this.renderer.config[key]}`);
        }

        this.add.text(500, 60, [ 'Renderer Config', '---------------', '' ].concat(config), style);

        const compression = [];

        for (let key in this.renderer.compression)
        {
            compression.push(`${key}: ${this.renderer.compression[key]}`);
        }

        this.add.text(500, 300, [ 'Texture Compression', '-------------------', '' ].concat(compression), style);

        this.add.text(500, 450, [ 'WebGL Textures', '--------------', '', `Max Textures: ${this.renderer.maxTextures}`, `Max Texture Size: ${this.renderer.getMaxTextureSize()}` ], style);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


