// ========== [filters] auto focus filter demo ==========
// This example demonstrates that transformed objects are automatically focused on by filters.

class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('thrust_ship', 'assets/sprites/thrust_ship.png');
        this.load.image('sky', 'assets/skies/pixelsky.png');
    }

    create ()
    {
        // Add a sky background.
        this.add.image(640, 360, 'sky');

        // Create a series of spaceships.
        this.ships = [];
        for (let i = 0; i < 8; i++)
        {
            const ship = this.add.image(Phaser.Math.Between(0, 1280), Phaser.Math.Between(0, 720), 'thrust_ship')
            .setScale(4)
            .setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
            this.ships.push(ship);

            ship.enableFilters();

            const colorMatrix = ship.filters.internal.addColorMatrix();
            colorMatrix.colorMatrix.hue(Phaser.Math.Between(0, 360));

            const blur = ship.filters.internal.addBlur(1, 1, 0);
            blur.setPaddingOverride(-8, 0, 8, 0);

            // Cache properties on the ship.
            ship.blur = blur;
            ship.thrust = 0;
            ship.steering = Phaser.Math.FloatBetween(0.01, 0.02);
            ship.power = Phaser.Math.FloatBetween(0.005, 0.02);
            ship.friction = Phaser.Math.FloatBetween(0.985, 0.995);
        }

        // Add keyboard controls.
        this.keys = this.input.keyboard.createCursorKeys();
        this.wrapRect = new Phaser.Geom.Rectangle(0 - 128, 0 - 128, 1280 + 128, 720 + 128);
    }

    update (time, delta)
    {
        const d = delta / 16.666;

        // Get controls.
        const up = this.keys.up.isDown;
        const down = this.keys.down.isDown;
        const left = this.keys.left.isDown;
        const right = this.keys.right.isDown;

        // Update the spaceships.
        for (const ship of this.ships)
        {
            // Get properties.
            const { blur, steering, power, friction } = ship;
            let { thrust } = ship;

            // Update the spaceship.
            if (up)
            {
                thrust += power * d;
            }
            else
            {
                thrust *= friction / Math.max(d, 1);
            }
            if (down)
            {
                thrust -= power * d;
            }
            if (left)
            {
                ship.rotation -= steering * d * (thrust + 1);
            }
            if (right)
            {
                ship.rotation += steering * d * (thrust + 1);
            }

            thrust = Phaser.Math.Clamp(thrust, 0, 1);

            ship.x += Math.cos(ship.rotation) * thrust * d * 15;
            ship.y += Math.sin(ship.rotation) * thrust * d * 15;

            blur.strength = thrust;
            ship.thrust = thrust;
        }
        
        Phaser.Actions.WrapInRectangle(this.ships, this.wrapRect);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    parent: 'phaser-example',
    scene: Example,
    smoothPixelArt: true
};

let game = new Phaser.Game(config);


// ========== [filters] composite alpha demo ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('ball-pink', 'assets/sprites/ball-pink.png');
    }

    create ()
    {
        // Create overlapping balls in a transparent container.
        const container1 = this.add.container(420, 360).setAlpha(0.5);
        const ball1 = this.add.image(0, -140, 'ball-pink');
        const ball2 = this.add.image(0, 0, 'ball-pink');
        const ball3 = this.add.image(0, 140, 'ball-pink');
        container1.add(ball1);
        container1.add(ball2);
        container1.add(ball3);

        // Create overlapping balls in a container.
        const container2 = this.add.container(840, 360);
        const ball4 = this.add.image(0, -140, 'ball-pink');
        const ball5 = this.add.image(0, 0, 'ball-pink');
        const ball6 = this.add.image(0, 140, 'ball-pink');
        container2.add(ball4);
        container2.add(ball5);
        container2.add(ball6);

        container2.enableFilters();
        container2.filtersForceComposite = true;
        container2.filterCamera.alpha = 0.5;

        // By setting `filtersForceComposite` to true,
        // the container renders to a framebuffer even though there are no filters.
        // The filter camera's alpha is thus applied to the container.
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#446688',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [filters] custom filter with image input ==========
// Define custom filter.

// This is a complex example of a custom filter which uses multiple passes
// and samples an image texture to control blur levels.
// This is a simplified version of the Blur filter, with extra texture input.

// The Controller is the main interface for the filter.
class BlurByTexture extends Phaser.Filters.Controller
{
    constructor (camera, x, y, steps, strengthMap)
    {
        // The name 'FilterBlurByTexture' is defined in FilterBlurByTexture.
        super(camera, 'FilterBlurByTexture');

        if (x === undefined) { x = 1; }
        if (y === undefined) { y = 1; }
        if (steps === undefined) { steps = 4; }
        if (strengthMap === undefined) { strengthMap = '__WHITE'; }

        // Properties on the controller are used to pass data to the shader.
        this.x = x;
        this.y = y;
        this.steps = steps;
        this.strengthMap = strengthMap;
    }
}

// This RenderNode is required for rendering the custom filter.
// Note that this doesn't use BaseFilterShader.
// It calls additional RenderNodes instead.
class FilterBlurByTexture extends Phaser.Renderer.WebGL.RenderNodes.BaseFilter
{
    constructor (manager)
    {
        // The name 'FilterBlurByTexture' is used by the Controller.
        // Because this is a BaseFilter, we don't need to pass the fragment shader.
        super('FilterBlurByTexture', manager);
    }
    
    // This method is called when the filter is run.
    // When extending BaseFilter, this method must be implemented.
    run (controller, inputDrawingContext, outputDrawingContext, padding)
    {
        // This method must be called when the filter is run.
        this.onRunBegin(outputDrawingContext);

        // Padding must be defined for the filter to work.
        // The base Controller returns a default padding of 0 on all sides.
        if (!padding)
        {
            padding = controller.getPadding();
        }


        // We define a proxy controller so we can modify it without affecting the original.
        var proxyController = {
            camera: controller.camera,
            x: controller.x,
            y: controller.y,
            steps: controller.steps,
            strengthMap: controller.strengthMap
        };

        var currentContext = inputDrawingContext;
        var filter = this.manager.getNode('FilterBlurByTexturePass');
        var steps = controller.steps;

        for (var i = 0; i < steps; i++)
        {
            /*
            Render alternating horizontal and vertical passes.
            Gaussian blurs are axis-separable,
            so this creates the same effect as a single pass with more samples,
            but is faster.
            We have to break this down into steps at this level
            because GLSL doesn't support a variable number of loop iterations,
            so we can't pass the number of steps as a uniform.
            */

            // Horizontal pass
            proxyController.x = controller.x;
            proxyController.y = 0;
            currentContext = filter.run(proxyController, currentContext, null, padding);

            if (i === 0)
            {
                // Stop adding padding after the first pass.
                padding = new Phaser.Geom.Rectangle();
            }

            // Vertical pass
            var output = (i === steps - 1) ? outputDrawingContext : null;
            proxyController.x = 0;
            proxyController.y = controller.y;
            currentContext = filter.run(proxyController, currentContext, output, padding);
        }

        outputDrawingContext = currentContext;


        // This method must be called when the filter is run.
        this.onRunEnd(outputDrawingContext);

        // The method must return the output drawing context.
        return outputDrawingContext;
    }
}

// The fragment shader for the filter.
const fragmentShaderBlurByTexture =
`
// BLUR_BY_TEXTURE_FS
#pragma phaserTemplate(shaderName)

precision mediump float;

uniform sampler2D uMainSampler;
uniform sampler2D strengthMap;
uniform vec2 resolution;
uniform vec2 offset;

varying vec2 outTexCoord;

void main ()
{
    vec2 uv = outTexCoord;

    vec4 strengthSample = texture2D(strengthMap, uv);
    float strength = (strengthSample.r + strengthSample.g + strengthSample.b) / 3.0;

    vec4 col = vec4(0.0);

    vec2 offset = vec2(1.333) * offset * strength;

    col += texture2D(uMainSampler, uv) * 0.29411764705882354;
    col += texture2D(uMainSampler, uv + (offset / resolution)) * 0.35294117647058826;
    col += texture2D(uMainSampler, uv - (offset / resolution)) * 0.35294117647058826;

    gl_FragColor = col;
}
`;

class FilterBlurByTexturePass extends Phaser.Renderer.WebGL.RenderNodes.BaseFilterShader
{
    constructor (manager)
    {
        // The name 'FilterBlurByTexturePass' is used by the FilterBlurByTexture node to access this node.
        super('FilterBlurByTexturePass', manager, null, fragmentShaderBlurByTexture);
    }

    // This method adds extra textures to the shader.
    // `textures` is an array of WebGLTextureWrapper objects.
    // `textures[0]` is always the framebuffer being filtered.
    setupTextures (controller, textures)
    {
        textures[1] = controller.camera.scene.sys.textures.getFrame(controller.strengthMap).glTexture;
    }

    setupUniforms (controller, drawingContext)
    {
        var programManager = this.programManager;

        // Tell the shader which texture unit to use.
        programManager.setUniform('strengthMap', 1);

        programManager.setUniform('resolution', [ drawingContext.width, drawingContext.height ]);
        programManager.setUniform('offset', [ controller.x, controller.y ]);
    }
}

// End custom filter definition.


class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('skull-and-bones', 'assets/pics/skull-and-bones.jpg');
        this.load.image('distortion5', 'assets/textures/distortion5.png');
    }

    create ()
    {
        if (!this.renderer.renderNodes.hasNode('FilterBlurByTexture'))
        {
            // Load the custom filter.
            // We load during scene creation because the renderer has booted by this point.
            this.renderer.renderNodes.addNodeConstructor('FilterBlurByTexture', FilterBlurByTexture);
            this.renderer.renderNodes.addNodeConstructor('FilterBlurByTexturePass', FilterBlurByTexturePass);
        }

        // Add an image to selectively blur.
        const image = this.add.image(640, 360, 'skull-and-bones')
        image.setScale(this.scale.width / image.width);
        image.enableFilters();
        const blurByTexture = image.filters.internal.add(
            new BlurByTexture(image.filterCamera, 4, 4, 4, 'distortion5')
        );

        // Tween the blur strength.
        this.tweens.add({
            targets: blurByTexture,
            x: 0,
            y: 0,
            duration: 3000,
            yoyo: true,
            repeat: -1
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


// ========== [filters] custom filter ==========
// Define custom filter.

// This custom filter is a simple example of a filter that converts a bump map to a normal map.
// The filter is defined in two parts: a Controller and a RenderNode.

// The Controller is the main interface for the filter.
class BumpToNormal extends Phaser.Filters.Controller
{
    constructor (camera)
    {
        // The name 'FilterBumpToNormal' is defined in FilterBumpToNormal.
        super(camera, 'FilterBumpToNormal');

        // Properties on the controller are used to pass data to the shader.
        this.radius = 1;
    }
}

// The fragment shader for the filter.
const fragmentShaderBumpToNormal =
`
// BUMP_TO_NORMAL_FS
#pragma phaserTemplate(shaderName)

precision mediump float;

uniform sampler2D uMainSampler;

uniform vec2 resolution;
uniform float radius;

varying vec2 outTexCoord;

void main ()
{
    // Sample neighboring texels.
    vec2 texelSize = radius / resolution;
    vec4 center = texture2D(uMainSampler, outTexCoord);
    vec4 right = texture2D(uMainSampler, outTexCoord + vec2(texelSize.x, 0.0));
    vec4 left = texture2D(uMainSampler, outTexCoord - vec2(texelSize.x, 0.0));
    vec4 top = texture2D(uMainSampler, outTexCoord + vec2(0.0, texelSize.y));
    vec4 bottom = texture2D(uMainSampler, outTexCoord - vec2(0.0, texelSize.y));

    // Calculate the normal.
    float dx = (left.r + left.g + left.b) - (right.r + right.g + right.b);
    float dy = (top.r + top.g + top.b) - (bottom.r + bottom.g + bottom.b);
    vec3 normal = normalize(vec3(dx, dy, 1.0));

    // Convert the normal to color.
    vec4 color = vec4(normal * 0.5 + 0.5, center.a);

    gl_FragColor = color;
}
`;

// This RenderNode is required for rendering the custom filter.
class FilterBumpToNormal extends Phaser.Renderer.WebGL.RenderNodes.BaseFilterShader
{
    constructor (manager)
    {
        // The name 'FilterBumpToNormal' is used by the Controller.
        super('FilterBumpToNormal', manager, null, fragmentShaderBumpToNormal);
    }

    // This method sets up the uniforms for the shader.
    setupUniforms (controller, drawingContext)
    {
        const programManager = this.programManager;

        programManager.setUniform('resolution', [ drawingContext.width, drawingContext.height ]);
        programManager.setUniform('radius', controller.radius);
    }
}

// End custom filter definition.


class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('distortion8', 'assets/textures/distortion8.png');
    }

    create ()
    {
        if (!this.renderer.renderNodes.hasNode('FilterBumpToNormal'))
        {
            // Load the custom filter.
            // We load during scene creation because the renderer has booted by this point.
            this.renderer.renderNodes.addNodeConstructor('FilterBumpToNormal', FilterBumpToNormal);
        }

        // Add an unfiltered image.
        this.add.image(0, 360, 'distortion8')
        .setOrigin(0, 0.5);

        // Add an image for filtering.
        const image = this.add.image(1280, 360, 'distortion8')
        .setOrigin(1, 0.5)
        .enableFilters();
        const blur = image.filters.internal.addBlur();
        blur.strength = 2;

        // Add custom filter to the image.
        // Note that the filter requires a camera to be passed to it.
        const bumpToNormal = image.filters.internal.add(
            new BumpToNormal(image.filterCamera)
        );
        bumpToNormal.radius = 8;

        // Tween the blur strength.
        this.tweens.add({
            targets: blur,
            strength: 0,
            duration: 2000,
            yoyo: true,
            repeat: -1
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


// ========== [filters] custom shine filter with progress control ==========
// #module

import FilterShine from "./assets/rendernodes/FilterShine.js";

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/games/card-memory-game/cards/card-4.png');
    }

    create ()
    {
        const card = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, 'card');

        card.setScale(2)

        const shine = new FilterShine.Controller(this.cameras.main);
        card.enableFilters();
        card.filters.external.add(shine).setAutoTime(false).setProgress(0.5);

        this.add.tween({
            targets: shine,
            duration: 4000,
            repeatDelay: 800,
            repeat: -1,
            yoyo: true,
            ease: 'Quad.easeInOut',

            // Animated properties
            progress: 1.5,
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2f3640',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterShine: FilterShine.Filter
    }
};

const game = new Phaser.Game(config);


// ========== [filters] custom shine filter ==========
// #module

import FilterShine from "./assets/rendernodes/FilterShine.js";

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/games/card-memory-game/cards/card-4.png');
    }

    create ()
    {
        const card = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, 'card');

        card.setScale(2)

        const shine = new FilterShine.Controller(this.cameras.main);
        card.enableFilters();
        card.filters.external.add(shine);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2f3640',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterShine: FilterShine.Filter
    }
};

const game = new Phaser.Game(config);


// ========== [filters] auto focus filter demo ==========
// This example demonstrates that transformed objects are automatically focused on by filters.

class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('thrust_ship', 'assets/sprites/thrust_ship.png');
        this.load.image('sky', 'assets/skies/pixelsky.png');
    }

    create ()
    {
        // Add a sky background.
        this.add.image(640, 360, 'sky');

        // Create a series of spaceships.
        this.ships = [];
        for (let i = 0; i < 8; i++)
        {
            const ship = this.add.image(Phaser.Math.Between(0, 1280), Phaser.Math.Between(0, 720), 'thrust_ship')
            .setScale(4)
            .setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
            this.ships.push(ship);

            ship.enableFilters();

            const colorMatrix = ship.filters.internal.addColorMatrix();
            colorMatrix.colorMatrix.hue(Phaser.Math.Between(0, 360));

            const blur = ship.filters.internal.addBlur(1, 1, 0);
            blur.setPaddingOverride(-8, 0, 8, 0);

            // Cache properties on the ship.
            ship.blur = blur;
            ship.thrust = 0;
            ship.steering = Phaser.Math.FloatBetween(0.01, 0.02);
            ship.power = Phaser.Math.FloatBetween(0.005, 0.02);
            ship.friction = Phaser.Math.FloatBetween(0.985, 0.995);
        }

        // Add keyboard controls.
        this.keys = this.input.keyboard.createCursorKeys();
        this.wrapRect = new Phaser.Geom.Rectangle(0 - 128, 0 - 128, 1280 + 128, 720 + 128);
    }

    update (time, delta)
    {
        const d = delta / 16.666;

        // Get controls.
        const up = this.keys.up.isDown;
        const down = this.keys.down.isDown;
        const left = this.keys.left.isDown;
        const right = this.keys.right.isDown;

        // Update the spaceships.
        for (const ship of this.ships)
        {
            // Get properties.
            const { blur, steering, power, friction } = ship;
            let { thrust } = ship;

            // Update the spaceship.
            if (up)
            {
                thrust += power * d;
            }
            else
            {
                thrust *= friction / Math.max(d, 1);
            }
            if (down)
            {
                thrust -= power * d;
            }
            if (left)
            {
                ship.rotation -= steering * d * (thrust + 1);
            }
            if (right)
            {
                ship.rotation += steering * d * (thrust + 1);
            }

            thrust = Phaser.Math.Clamp(thrust, 0, 1);

            ship.x += Math.cos(ship.rotation) * thrust * d * 15;
            ship.y += Math.sin(ship.rotation) * thrust * d * 15;

            blur.strength = thrust;
            ship.thrust = thrust;
        }
        
        Phaser.Actions.WrapInRectangle(this.ships, this.wrapRect);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    parent: 'phaser-example',
    scene: Example,
    smoothPixelArt: true
};

let game = new Phaser.Game(config);


// ========== [filters] composite alpha demo ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('ball-pink', 'assets/sprites/ball-pink.png');
    }

    create ()
    {
        // Create overlapping balls in a transparent container.
        const container1 = this.add.container(420, 360).setAlpha(0.5);
        const ball1 = this.add.image(0, -140, 'ball-pink');
        const ball2 = this.add.image(0, 0, 'ball-pink');
        const ball3 = this.add.image(0, 140, 'ball-pink');
        container1.add(ball1);
        container1.add(ball2);
        container1.add(ball3);

        // Create overlapping balls in a container.
        const container2 = this.add.container(840, 360);
        const ball4 = this.add.image(0, -140, 'ball-pink');
        const ball5 = this.add.image(0, 0, 'ball-pink');
        const ball6 = this.add.image(0, 140, 'ball-pink');
        container2.add(ball4);
        container2.add(ball5);
        container2.add(ball6);

        container2.enableFilters();
        container2.filtersForceComposite = true;
        container2.filterCamera.alpha = 0.5;

        // By setting `filtersForceComposite` to true,
        // the container renders to a framebuffer even though there are no filters.
        // The filter camera's alpha is thus applied to the container.
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#446688',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [filters] custom filter with image input ==========
// Define custom filter.

// This is a complex example of a custom filter which uses multiple passes
// and samples an image texture to control blur levels.
// This is a simplified version of the Blur filter, with extra texture input.

// The Controller is the main interface for the filter.
class BlurByTexture extends Phaser.Filters.Controller
{
    constructor (camera, x, y, steps, strengthMap)
    {
        // The name 'FilterBlurByTexture' is defined in FilterBlurByTexture.
        super(camera, 'FilterBlurByTexture');

        if (x === undefined) { x = 1; }
        if (y === undefined) { y = 1; }
        if (steps === undefined) { steps = 4; }
        if (strengthMap === undefined) { strengthMap = '__WHITE'; }

        // Properties on the controller are used to pass data to the shader.
        this.x = x;
        this.y = y;
        this.steps = steps;
        this.strengthMap = strengthMap;
    }
}

// This RenderNode is required for rendering the custom filter.
// Note that this doesn't use BaseFilterShader.
// It calls additional RenderNodes instead.
class FilterBlurByTexture extends Phaser.Renderer.WebGL.RenderNodes.BaseFilter
{
    constructor (manager)
    {
        // The name 'FilterBlurByTexture' is used by the Controller.
        // Because this is a BaseFilter, we don't need to pass the fragment shader.
        super('FilterBlurByTexture', manager);
    }
    
    // This method is called when the filter is run.
    // When extending BaseFilter, this method must be implemented.
    run (controller, inputDrawingContext, outputDrawingContext, padding)
    {
        // This method must be called when the filter is run.
        this.onRunBegin(outputDrawingContext);

        // Padding must be defined for the filter to work.
        // The base Controller returns a default padding of 0 on all sides.
        if (!padding)
        {
            padding = controller.getPadding();
        }


        // We define a proxy controller so we can modify it without affecting the original.
        var proxyController = {
            camera: controller.camera,
            x: controller.x,
            y: controller.y,
            steps: controller.steps,
            strengthMap: controller.strengthMap
        };

        var currentContext = inputDrawingContext;
        var filter = this.manager.getNode('FilterBlurByTexturePass');
        var steps = controller.steps;

        for (var i = 0; i < steps; i++)
        {
            /*
            Render alternating horizontal and vertical passes.
            Gaussian blurs are axis-separable,
            so this creates the same effect as a single pass with more samples,
            but is faster.
            We have to break this down into steps at this level
            because GLSL doesn't support a variable number of loop iterations,
            so we can't pass the number of steps as a uniform.
            */

            // Horizontal pass
            proxyController.x = controller.x;
            proxyController.y = 0;
            currentContext = filter.run(proxyController, currentContext, null, padding);

            if (i === 0)
            {
                // Stop adding padding after the first pass.
                padding = new Phaser.Geom.Rectangle();
            }

            // Vertical pass
            var output = (i === steps - 1) ? outputDrawingContext : null;
            proxyController.x = 0;
            proxyController.y = controller.y;
            currentContext = filter.run(proxyController, currentContext, output, padding);
        }

        outputDrawingContext = currentContext;


        // This method must be called when the filter is run.
        this.onRunEnd(outputDrawingContext);

        // The method must return the output drawing context.
        return outputDrawingContext;
    }
}

// The fragment shader for the filter.
const fragmentShaderBlurByTexture =
`
// BLUR_BY_TEXTURE_FS
#pragma phaserTemplate(shaderName)

precision mediump float;

uniform sampler2D uMainSampler;
uniform sampler2D strengthMap;
uniform vec2 resolution;
uniform vec2 offset;

varying vec2 outTexCoord;

void main ()
{
    vec2 uv = outTexCoord;

    vec4 strengthSample = texture2D(strengthMap, uv);
    float strength = (strengthSample.r + strengthSample.g + strengthSample.b) / 3.0;

    vec4 col = vec4(0.0);

    vec2 offset = vec2(1.333) * offset * strength;

    col += texture2D(uMainSampler, uv) * 0.29411764705882354;
    col += texture2D(uMainSampler, uv + (offset / resolution)) * 0.35294117647058826;
    col += texture2D(uMainSampler, uv - (offset / resolution)) * 0.35294117647058826;

    gl_FragColor = col;
}
`;

class FilterBlurByTexturePass extends Phaser.Renderer.WebGL.RenderNodes.BaseFilterShader
{
    constructor (manager)
    {
        // The name 'FilterBlurByTexturePass' is used by the FilterBlurByTexture node to access this node.
        super('FilterBlurByTexturePass', manager, null, fragmentShaderBlurByTexture);
    }

    // This method adds extra textures to the shader.
    // `textures` is an array of WebGLTextureWrapper objects.
    // `textures[0]` is always the framebuffer being filtered.
    setupTextures (controller, textures)
    {
        textures[1] = controller.camera.scene.sys.textures.getFrame(controller.strengthMap).glTexture;
    }

    setupUniforms (controller, drawingContext)
    {
        var programManager = this.programManager;

        // Tell the shader which texture unit to use.
        programManager.setUniform('strengthMap', 1);

        programManager.setUniform('resolution', [ drawingContext.width, drawingContext.height ]);
        programManager.setUniform('offset', [ controller.x, controller.y ]);
    }
}

// End custom filter definition.


class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('skull-and-bones', 'assets/pics/skull-and-bones.jpg');
        this.load.image('distortion5', 'assets/textures/distortion5.png');
    }

    create ()
    {
        if (!this.renderer.renderNodes.hasNode('FilterBlurByTexture'))
        {
            // Load the custom filter.
            // We load during scene creation because the renderer has booted by this point.
            this.renderer.renderNodes.addNodeConstructor('FilterBlurByTexture', FilterBlurByTexture);
            this.renderer.renderNodes.addNodeConstructor('FilterBlurByTexturePass', FilterBlurByTexturePass);
        }

        // Add an image to selectively blur.
        const image = this.add.image(640, 360, 'skull-and-bones')
        image.setScale(this.scale.width / image.width);
        image.enableFilters();
        const blurByTexture = image.filters.internal.add(
            new BlurByTexture(image.filterCamera, 4, 4, 4, 'distortion5')
        );

        // Tween the blur strength.
        this.tweens.add({
            targets: blurByTexture,
            x: 0,
            y: 0,
            duration: 3000,
            yoyo: true,
            repeat: -1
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


// ========== [filters] custom filter ==========
// Define custom filter.

// This custom filter is a simple example of a filter that converts a bump map to a normal map.
// The filter is defined in two parts: a Controller and a RenderNode.

// The Controller is the main interface for the filter.
class BumpToNormal extends Phaser.Filters.Controller
{
    constructor (camera)
    {
        // The name 'FilterBumpToNormal' is defined in FilterBumpToNormal.
        super(camera, 'FilterBumpToNormal');

        // Properties on the controller are used to pass data to the shader.
        this.radius = 1;
    }
}

// The fragment shader for the filter.
const fragmentShaderBumpToNormal =
`
// BUMP_TO_NORMAL_FS
#pragma phaserTemplate(shaderName)

precision mediump float;

uniform sampler2D uMainSampler;

uniform vec2 resolution;
uniform float radius;

varying vec2 outTexCoord;

void main ()
{
    // Sample neighboring texels.
    vec2 texelSize = radius / resolution;
    vec4 center = texture2D(uMainSampler, outTexCoord);
    vec4 right = texture2D(uMainSampler, outTexCoord + vec2(texelSize.x, 0.0));
    vec4 left = texture2D(uMainSampler, outTexCoord - vec2(texelSize.x, 0.0));
    vec4 top = texture2D(uMainSampler, outTexCoord + vec2(0.0, texelSize.y));
    vec4 bottom = texture2D(uMainSampler, outTexCoord - vec2(0.0, texelSize.y));

    // Calculate the normal.
    float dx = (left.r + left.g + left.b) - (right.r + right.g + right.b);
    float dy = (top.r + top.g + top.b) - (bottom.r + bottom.g + bottom.b);
    vec3 normal = normalize(vec3(dx, dy, 1.0));

    // Convert the normal to color.
    vec4 color = vec4(normal * 0.5 + 0.5, center.a);

    gl_FragColor = color;
}
`;

// This RenderNode is required for rendering the custom filter.
class FilterBumpToNormal extends Phaser.Renderer.WebGL.RenderNodes.BaseFilterShader
{
    constructor (manager)
    {
        // The name 'FilterBumpToNormal' is used by the Controller.
        super('FilterBumpToNormal', manager, null, fragmentShaderBumpToNormal);
    }

    // This method sets up the uniforms for the shader.
    setupUniforms (controller, drawingContext)
    {
        const programManager = this.programManager;

        programManager.setUniform('resolution', [ drawingContext.width, drawingContext.height ]);
        programManager.setUniform('radius', controller.radius);
    }
}

// End custom filter definition.


class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('distortion8', 'assets/textures/distortion8.png');
    }

    create ()
    {
        if (!this.renderer.renderNodes.hasNode('FilterBumpToNormal'))
        {
            // Load the custom filter.
            // We load during scene creation because the renderer has booted by this point.
            this.renderer.renderNodes.addNodeConstructor('FilterBumpToNormal', FilterBumpToNormal);
        }

        // Add an unfiltered image.
        this.add.image(0, 360, 'distortion8')
        .setOrigin(0, 0.5);

        // Add an image for filtering.
        const image = this.add.image(1280, 360, 'distortion8')
        .setOrigin(1, 0.5)
        .enableFilters();
        const blur = image.filters.internal.addBlur();
        blur.strength = 2;

        // Add custom filter to the image.
        // Note that the filter requires a camera to be passed to it.
        const bumpToNormal = image.filters.internal.add(
            new BumpToNormal(image.filterCamera)
        );
        bumpToNormal.radius = 8;

        // Tween the blur strength.
        this.tweens.add({
            targets: blur,
            strength: 0,
            duration: 2000,
            yoyo: true,
            repeat: -1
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


// ========== [filters] custom shine filter with progress control ==========
// #module

import FilterShine from "./assets/rendernodes/FilterShine.js";

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/games/card-memory-game/cards/card-4.png');
    }

    create ()
    {
        const card = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, 'card');

        card.setScale(2)

        const shine = new FilterShine.Controller(this.cameras.main);
        card.enableFilters();
        card.filters.external.add(shine).setAutoTime(false).setProgress(0.5);

        this.add.tween({
            targets: shine,
            duration: 4000,
            repeatDelay: 800,
            repeat: -1,
            yoyo: true,
            ease: 'Quad.easeInOut',

            // Animated properties
            progress: 1.5,
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2f3640',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterShine: FilterShine.Filter
    }
};

const game = new Phaser.Game(config);


// ========== [filters] custom shine filter ==========
// #module

import FilterShine from "./assets/rendernodes/FilterShine.js";

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/games/card-memory-game/cards/card-4.png');
    }

    create ()
    {
        const card = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, 'card');

        card.setScale(2)

        const shine = new FilterShine.Controller(this.cameras.main);
        card.enableFilters();
        card.filters.external.add(shine);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2f3640',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterShine: FilterShine.Filter
    }
};

const game = new Phaser.Game(config);


