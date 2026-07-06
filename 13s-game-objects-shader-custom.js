// ========== [game objects > shader] custom shader perlin noise ==========
const perlinNoiseFunction = `
// Assign this snippet to \`fragmentHeader\` in the shader config.
// This places it above the \`main\` function in the fragment shader.

// We declare this here so it can be used in the fragment process.
uniform float time;

vec2 rand2 (vec2 co) {
    co = vec2(dot(co, vec2(127.1, 311.7)), dot(co, vec2(269.5, 183.3)));
    return fract(sin(co) * 43758.5453);
}

float perlinNoise (vec2 uv)
{
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    return mix(mix(dot(rand2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                dot(rand2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), f.x),
            mix(dot(rand2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                dot(rand2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), f.x), f.y) * 0.5 + 0.5;
}
`;

const waveProcess = `
// Assign this snippet to \`fragmentProcess\` in the shader config.
// This places it within the \`main\` function in the fragment shader.
// The \`fragColor\` variable is defined above this, and output below this.

// Direct the noise down the screen.
vec2 timeOffset = vec2(0.0, time);

// Base frequency, to match screen aspect ratio of this example.
// Change this or set it as a uniform to match your game.
vec2 frequency = vec2(16, 9);

// Accumulate noise from three different frequencies.
float noise0 = perlinNoise(outTexCoord * frequency * 3.0 + timeOffset * 2.0);
float noise1 = perlinNoise(outTexCoord * frequency * 5.0 + timeOffset / 1.345);
float noise2 = perlinNoise(outTexCoord * frequency * 7.0 + timeOffset / 2.1);
float sum = noise0 * 0.5 + noise1 * 0.3 + noise2 * 0.2;

// Round the sum up to 0.5 if below, to create flat areas.
sum = max(sum, 0.5);

fragColor = vec4(vec3(sum), 1.0);
`;

class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('bg', 'assets/pics/purple-bars.jpg');
    }

    create()
    {
        const shaderConfig = {
            name: 'Noise',
            // By omitting `fragmentSource`, the default fragment shader is used.
            // It has template points for accepting additions.
            shaderAdditions: [
                {
                    name: 'PerlinNoise',
                    additions: {
                        fragmentHeader: perlinNoiseFunction,
                        fragmentProcess: waveProcess
                    }
                }
            ],
            setupUniforms: (setUniform, drawingContext) => {
                // Don't let time grow too large, or it will lose precision.
                setUniform('time', (this.game.loop.time % 1000000) / 500);
            }
        };

        const shader = this.add.shader(shaderConfig, 640, 360, 1280, 720);
        shader.setRenderToTexture('ooze');

        const bg = this.add.image(640, 360, 'bg')
            .enableFilters()
            .setDisplaySize(1280, 720);

        bg.filters.internal.addDisplacement('ooze', 0, 0.5);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] custom shader random noise ==========
const randomNoiseFunction = `
uniform vec2 uSeed;
float randomNoise (vec2 uv, vec2 extraSeed) {
    return fract(sin(dot(uv, uSeed + extraSeed)) * 43758.5453123);
}
`;

const randomBWProcess = `fragColor = vec4(vec3(step(0.5, randomNoise(outTexCoord, vec2(0.0)))), 1.0);`;

const randomGrayProcess = `fragColor = vec4(vec3(mix(0.25, 1.0, randomNoise(outTexCoord, vec2(0.0)))), 1.0);`;

const randomColorProcess = `fragColor = vec4(randomNoise(outTexCoord, vec2(0.0)), randomNoise(outTexCoord, vec2(1.0)), randomNoise(outTexCoord, vec2(2.0)), 1.0);`;

class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.atlas('megaset', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create()
    {
        this.cameras.main.setBackgroundColor(0x222233);

        this.add.image(240, 440, 'megaset', 'atari800').setTint(0x808080);
        this.add.image(640, 440, 'megaset', 'atari1200xl').setTint(0x808080);
        this.add.image(1040, 440, 'megaset', 'atari130xe').setTint(0x808080);

        // Define a list of shader additions to insert.
        // We could combine additions in a single entry in the list,
        // but this way we can easily swap out individual parts.
        const shaderAdditions = [
            {
                name: 'RandomNoise',
                additions: { fragmentHeader: randomNoiseFunction }
            },
            {
                name: 'BWProcess',
                additions: { fragmentProcess: randomBWProcess }
            }
        ];

        const shaderConfig = {
            name: 'Noise',
            // By omitting `fragmentSource`, the default fragment shader is used.
            // It has template points for accepting additions.
            shaderAdditions,
            setupUniforms: (setUniform, drawingContext) => {
                // Prevent the seed from becoming too large and losing precision.
                const time = this.game.loop.time % 100000;
                setUniform('uSeed', [time * 12.3456789 + 98.7654321, time * 98.7654321 + 12.3456789]);
            }
        };

        const shader1 = this.add.shader(shaderConfig, 240, 300, 200, 100);

        shaderAdditions.pop();
        shaderAdditions.push({
            name: 'GrayProcess',
            additions: { fragmentProcess: randomGrayProcess }
        });

        const shader2 = this.add.shader(shaderConfig, 640, 300, 200, 100);

        shaderAdditions.pop();
        shaderAdditions.push({
            name: 'ColorProcess',
            additions: { fragmentProcess: randomColorProcess }
        });

        const shader3 = this.add.shader(shaderConfig, 1040, 300, 200, 100);

        // Add a bloom filter to the screen.
        const parallel = this.cameras.main.filters.internal.addParallelFilters();
        parallel.top.addThreshold(0.5, 1.0);
        parallel.top.addBlur(1, 4, 4, 1, 0xddddff);
        parallel.blend.blendMode = Phaser.BlendModes.ADD;

    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] custom shader texture coordinates ==========
const perlinNoiseFunction = `
// Assign this snippet to \`fragmentHeader\` in the shader config.
// This places it above the \`main\` function in the fragment shader.

vec2 rand2 (vec2 co) {
    co = vec2(dot(co, vec2(127.1, 311.7)), dot(co, vec2(269.5, 183.3)));
    return fract(sin(co) * 43758.5453);
}

float perlinNoise (vec2 uv)
{
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    return mix(mix(dot(rand2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                dot(rand2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), f.x),
            mix(dot(rand2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                dot(rand2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), f.x), f.y) * 0.5 + 0.5;
}
`;

const cloudFunction = `
// Assign this snippet to \`fragmentHeader\` in the shader config.
// This places it above the \`main\` function in the fragment shader.

uniform float time;
uniform vec4 tint;

float noisyNoise (vec2 uvMain, vec2 uvDistort, float distortion) {
    return perlinNoise(uvMain + perlinNoise(uvDistort) * distortion);
}

float cloudyNoise (vec2 texCoord)
{
    // Apply perspective to the texture coordinates.
    float horizon = 1.5;
    float h = (horizon - texCoord.y);
    float w = texCoord.x / h;
    vec2 uv = vec2(
        w - 0.5 / h,
        texCoord.y / h);

    vec2 timeOffsetDistort = vec2(time * 0.37, time * 0.25);
    vec2 timeOffsetMain = vec2(time * -0.73, time * 0.55);

    // Base frequency, to match screen aspect ratio of this example.
    // Change this or set it as a uniform to match your game.
    vec2 frequency = vec2(16, 9);

    float noise1 = noisyNoise(
        uv * frequency * 3.1 + timeOffsetMain * 3.17,
        uv * frequency * 7.0 + timeOffsetDistort * 3.0,
        4.0);

    float noise2 = noisyNoise(
        uv * frequency * 0.5 + timeOffsetMain * 2.97 + noise1,
        uv * frequency * 1.7 + timeOffsetDistort * 2.95 + noise1,
        2.0 + noise1 * 5.0);

    float noise3 = noisyNoise(
        uv * frequency * 1.9 + timeOffsetMain * 2.93 + noise2,
        uv * frequency * 1.2 + timeOffsetDistort * 2.90 + noise2,
        1.0 + noise2 * 5.0);

    float sum = noise1 * 0.15 + noise2 * 0.7 + noise3 * 0.2;

    return sum;
}
`;

const process = `
// Assign this snippet to \`fragmentProcess\` in the shader config.
// This places it within the \`main\` function in the fragment shader.
// The \`fragColor\` variable is defined above this, and output below this.

// Sample 8 layers of noise to create a cloudy effect.
float sum = 0.0;
float col = 1.0;
const int layers = 16;
const float layersF = float(layers);
for (int i = 0; i < layers; i++)
{
    float layer = cloudyNoise(vec2(outTexCoord.x, 1. - outTexCoord.y + float(layers - i) * 0.002));
    sum += layer;
    float layerBrightness = float(i) / (layersF - 1.0);
    col += layer * layerBrightness;
}

// Normalize the sum to the range [0, 1].
sum /= layersF;
col /= layersF;

float alpha = 1.0 - (0.55 - sum) * 16.0;
alpha = clamp(alpha, 0.0, 1.0);
alpha *= outTexCoord.y * 0.5 + 0.5;

// Brighten the color.
col = (col - 0.26) * 12.0;

// Reduce color by density.
col *= 1.3 - sum * 0.8;

fragColor = vec4(vec3(col * alpha), alpha) * tint;
`;

class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('bg', 'assets/skies/gradient22.png');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create()
    {
        this.add.image(640, 360, 'bg').setDisplaySize(1280, 720);

        const shaderConfig = {
            name: 'Noise',
            // By omitting `fragmentSource`, the default fragment shader is used.
            // It has template points for accepting additions.
            shaderAdditions: [
                {
                    name: 'PerlinNoise',
                    additions: {
                        fragmentHeader: perlinNoiseFunction
                    }
                },
                {
                    name: 'Cloud',
                    additions: {
                        fragmentHeader: cloudFunction
                    }
                },
                {
                    name: 'Proc',
                    additions: {
                        fragmentProcess: process
                    }
                }
            ],
            setupUniforms: (setUniform, drawingContext) => {
                // Don't let time grow too large, or it will lose precision.
                setUniform('time', (this.game.loop.time % 1000000) / 15000.0);

                setUniform('tint', [1.0, 0.6, 0.5, 1.0]);
            }
        };

        const shader = this.add.shader(shaderConfig, 640, 360, 1280, 720);

        // Create a Shader which reads a texture frame.
        const frame = this.textures.getFrame('megaset', 'phaser1');
        const shader2 = this.add.shader({
            name: "Hologram",
            fragmentSource: `
                #pragma phaserTemplate(shaderName)
                precision mediump float;
                uniform sampler2D uMainSampler;
                uniform float time;
                varying vec2 outTexCoord;
                void main(void)
                {
                    float wave = sin(outTexCoord.y * 1000.0 + time) * 0.1
                        + abs(sin(outTexCoord.y * 87.0 + time * 1.3)) * 0.1;

                    float spike = max(0.0, sin(outTexCoord.y * 101.0 + time * 0.5) - 0.9);

                    vec4 color = texture2D(uMainSampler, outTexCoord * vec2(1.0 + spike * 0.1, 1.0 + wave * 0.01));
                    gl_FragColor = color * vec4(0.5, 0.6, 1.0, 0.5 + wave);
                }
            `,
            setupUniforms: (setUniform, drawingContext) => {
                setUniform('uMainSampler', 0);
                setUniform('time', (this.game.loop.time % 1000000) / 100.0);
            }
        }, 640, 360, frame.width, frame.height, [ 'megaset' ]).setScale(2.0);

        // Set the texture coordinates to read only the frame.
        shader2.setTextureCoordinatesFromFrame(frame);
        // shader2.setTextureCoordinates(
        //     frame.u0, frame.v0, frame.u1, frame.v0,
        //     frame.u0, frame.v1, frame.u1, frame.v1
        // );
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    backgroundColor: '#aaccff',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] gradient bilinear ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('plane', 'assets/sprites/ww2plane.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-linear', 'assets/shaders/gradients/value-linear.glsl');
        this.load.glsl('value-bilinear', 'assets/shaders/gradients/value-bilinear.glsl');
    }

    create ()
    {
        const getSource = (key) => this.cache.shader.get(key).glsl;

        // This addition defines standard gradient functionality.
        const standardGradientAddition = {
            name: 'STANDARD',
            additions: {
                fragmentHeader: [
                    getSource('srgb'),
                    getSource('gradient-color')
                ].join('\n'),
                fragmentProcess: getSource('gradient-process')
            }
        };

        const bilinearGradientShader = this.add.shader(
            {
                name: 'Gradient',
                shaderAdditions: [
                    // This addition controls a bilinear gradient.
                    // It must be defined in the shader before the gradient function is called.
                    {
                        name: 'BILINEAR',
                        additions: { fragmentHeader: getSource('value-bilinear') }
                    },
                    standardGradientAddition
                ],
                setupUniforms: (setUniform) => {
                    setUniform('positionFrom', [0, 0]);
                    setUniform('positionTo', [1.1, 0.11]);
                    setUniform('color1', [0, 0, 0, 0]);
                    setUniform('color2', [0, 1, 0, 1]);
                    setUniform('steps', 16);
                    setUniform('repeat', 32);
                }
            }, 640, 360, 1280, 720)
            .setRenderToTexture('bilinear');

        const linearGradientShader = this.add.shader(
            {
                name: 'Gradient',
                shaderAdditions: [
                    // This addition controls a linear gradient.
                    // It must be defined in the shader before the gradient function is called.
                    {
                        name: 'LINEAR',
                        additions: { fragmentHeader: getSource('value-linear') }
                    },
                    standardGradientAddition
                ],
                setupUniforms: (setUniform) => {
                    setUniform('positionFrom', [0, 0]);
                    setUniform('positionTo', [0, 1]);
                    setUniform('color1', [0, 0.1, 1, 1]);
                    setUniform('color2', [0.05, 0.3, 1, 1]);
                    setUniform('steps', 6);
                    setUniform('repeat', 16);
                    setUniform('offset', (this.game.loop.time / 3000) % (1 / 16));
                }
            }, 640, 360, 1280 + 100, 720 + 100);
        
        // Use the bilinear gradient to displace the linear gradient.
        linearGradientShader.enableFilters().filters.internal.addDisplacement('bilinear', 0, 0.01);

        const sprite = this.add.image(640, 720 * 3 / 4, 'plane').setScale(2);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example,
    pixelArt: true
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] gradient circle wipe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        this.load.image('pic1', 'assets/pics/robot-ai.jpg');
        this.load.image('pic2', 'assets/pics/baal-ai.jpg');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-circle', 'assets/shaders/gradients/value-circle.glsl');
    }

    create ()
    {
        this.add.image(400, 300, 'pic1');

        const sprite = this.add.image(400, 300, 'pic2');

        // Establish a progress value for the shader.
        let progress = 0;
        const feather = 0.05;

        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a circle gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'CIRCLE',
                    additions: { fragmentHeader: getSource('value-circle') }
                },
                // This addition defines standard gradient functionality.
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                // Compute the position of the gradient from the progress value.
                const amount = progress * feather;
                const p = progress + amount;

                // Constant feather:
                const f = feather;

                // Proportional feather (create a radial gradient):
                // const f = p;

                setUniform('center', [0.5, 0.5]);
                setUniform('radius', p);
                setUniform('feather', f);
                setUniform('scale', [1, 800 / 600]); // Compensate for non-square aspect ratio.
                setUniform('color1', [1, 1, 1, 1]); // Interior color.
                setUniform('color2', [0, 0, 0, 0]); // Exterior color.
                setUniform('steps', 0); // Smooth gradient.
                setUniform('repeat', 1); // No tiling.
                setUniform('offset', 0); // No offset.
            }
        }, 400, 300, 800, 600)
        .setRenderToTexture('gradient');

        sprite.enableFilters().filters.internal.addMask('gradient');

        this.input.on('pointermove', pointer => {

            // Get the distance in normalized space.
            progress = Phaser.Math.Distance.Between(0.5, 0.5, pointer.worldX / 800, pointer.worldY / 600);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > shader] gradient linear wipe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        this.load.image('pic1', 'assets/pics/robot-ai.jpg');
        this.load.image('pic2', 'assets/pics/baal-ai.jpg');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-linear', 'assets/shaders/gradients/value-linear.glsl');
    }

    create ()
    {
        this.add.image(400, 300, 'pic1');

        const sprite = this.add.image(400, 300, 'pic2');

        // Establish a progress value for the shader.
        let progress = 0;
        let width = 0.02;

        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a linear gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'LINEAR',
                    additions: { fragmentHeader: getSource('value-linear') }
                },
                // This addition defines standard gradient functionality.
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                // Compute the position of the gradient from the progress value.
                // We allow the gradient to move off-screen to the left and right
                // by the width of the gradient.
                const w = width / 2;
                const amount = Phaser.Math.Linear(-w, w, progress);
                const p = progress + amount;

                setUniform('positionFrom', [p - w, 0]);
                setUniform('positionTo', [p + w, 0]);
                setUniform('color1', [0, 0, 0, 0]);
                setUniform('color2', [1, 1, 1, 1]);
                setUniform('steps', 0);
                setUniform('repeat', 1);
            }
        }, 400, 300, 800, 600)
        .setRenderToTexture('gradient');

        sprite.enableFilters().filters.internal.addMask('gradient');

        this.input.on('pointermove', pointer => {

            progress = pointer.worldX / 800;

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > shader] gradient linear ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('touhou', 'assets/pics/touhou1.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-linear', 'assets/shaders/gradients/value-linear.glsl');
    }

    create ()
    {
        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader(
            {
                name: 'Gradient',
                shaderAdditions: [
                    // This addition controls a linear gradient.
                    // It must be defined in the shader before the gradient function is called.
                    {
                        name: 'LINEAR',
                        additions: { fragmentHeader: getSource('value-linear') }
                    },
                    // This addition defines standard gradient functionality.
                    {
                        name: 'STANDARD',
                        additions: {
                            fragmentHeader: [
                                getSource('srgb'),
                                getSource('gradient-color')
                            ].join('\n'),
                            fragmentProcess: getSource('gradient-process')
                        }
                    }
                ],
                setupUniforms: (setUniform) => {
                    setUniform('positionFrom', [0, 0]);
                    setUniform('positionTo', [0, 1]);
                    setUniform('color1', [0, 1, 0, 1]);
                    setUniform('color2', [0, 0, 1, 1]);
                    setUniform('steps', 16);
                    setUniform('repeat', 1);
                }
            }, 640, 360, 1280, 720);

        const sprite = this.add.image(640, 360, 'touhou');
        sprite.enableFilters().filters.internal.addPixelate();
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

const game = new Phaser.Game(config);


// ========== [game objects > shader] gradient ripples ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('spooky', 'assets/skies/spooky.png');
        this.load.image('wizball', 'assets/sprites/wizball.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-bicircle', 'assets/shaders/gradients/value-bicircle.glsl');
    }

    create ()
    {
        const w = this.scale.gameSize.width;
        const h = this.scale.gameSize.height;

        // Define a space a bit larger than the screen, to absorb displacement.
        const wPlus = w + 100;
        const hPlus = h + 100;

        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a bi-circle gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'BICIRCLE',
                    additions: { fragmentHeader: getSource('value-bicircle') }
                },
                // This addition defines standard gradient functionality.
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                setUniform('center', [0.5, 0.33]);
                setUniform('radius', 1.4);
                setUniform('feather', 1.4);
                setUniform('scale', [1, 0.5]);
                setUniform('color1', [1, 1, 1, 1]); // Interior color.
                setUniform('color2', [0, 0, 0, 0]); // Exterior color.
                setUniform('steps', 0); // Smooth gradient.
                setUniform('repeat', 32);
                setUniform('offset', (-this.game.loop.time / 30000) % (1.4 / 32) + (1.4 / 32)); // Animation.
                // 1.4 / 32 is the width of a single gradient step.
            }
        }, 0, 0, wPlus, hPlus)
        .setRenderToTexture('gradient');

        // Create a dynamic texture for inverting the gradient.
        // Using `redraw` mode, we automatically update the texture every frame.
        // Note that this is the size of `gradientShader`, not the screen.
        const gradientInverse = this.add.renderTexture(
            0, 0,
            wPlus, hPlus
        );
        gradientInverse
            .clear()
            .stamp('gradient', null, wPlus / 2, hPlus / 2, { scaleY: -1 })
            .preserve(true)
            .setRenderMode('redraw')
            .saveTexture('gradient-inverse');

        // Add a scaled-up background to be reflected.
        const spookyTextureFrame = this.textures.get('spooky').get();
        const bg = this.add.image(wPlus / 2, hPlus / 2, 'spooky').setScale(
            wPlus / spookyTextureFrame.width,
            hPlus / spookyTextureFrame.height
        );

        // Add a reflection ball.
        const reflection = this.add.image(wPlus / 2, hPlus * 1 / 8, 'wizball');
        this.reflection = reflection;

        // Create a container for the reflected world.
        const reflectionContainer = this.add.container(0, 0)
            .add([ bg, reflection ])
            .setVisible(false);

        // Render the container to a texture.
        const reflectionTexture = this.add.renderTexture(w / 2, h / 2, wPlus, hPlus)
            .setFlipY(true);

        reflectionTexture.enableFilters();
        reflectionTexture.filters.internal.addBlur(1, 2, 2);
        reflectionTexture.filters.internal.addDisplacement('gradient-inverse');
        
        reflectionTexture
            .clear()
            .draw(reflectionContainer)
            .preserve(true)
            .setRenderMode('all');


        const rippleBase = this.add.image(w / 2, h / 2, 'gradient')
        .setAlpha(0.125)
        .setTint(0x1800cc)
        .setBlendMode(Phaser.BlendModes.ADD);
        const rippleTop = this.add.image(w / 2, h / 2 - 8, 'gradient')
        .setAlpha(0.125)
        .setTint(0x66aaff)
        .setBlendMode(Phaser.BlendModes.ADD);

        const ball = this.add.image(w / 2, h / 2, 'wizball');
        this.ball = ball;

        // this.cameras.main.filters.internal.addTiltShift();

        this.tweens.add({
            targets: ball,
            y: h / 2 + 32,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            delay: 0
        });
    }

    update ()
    {
        // Sync the reflection with the ball.
        const height = this.scale.gameSize.height;
        const ball = this.ball;
        const reflection = this.reflection;
        const surface = height * 0.66;
        const distance = ball.y - surface;
        reflection.y = (height - surface) + distance;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#0a0033',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > shader] gradient shine ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('stones', 'assets/normal-maps/stones.png');
        this.load.image('stones_normal', 'assets/normal-maps/stones_n.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-bilinear', 'assets/shaders/gradients/value-bilinear.glsl');
    }

    create ()
    {
        // Background.
        this.add.image(640, 360, 'stones').setScale(1.5);

        // Gradient texture.

        const getSource = (key) => this.cache.shader.get(key).glsl;

        const gradient = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a bilinear gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'BILINEAR',
                    additions: { fragmentHeader: getSource('value-bilinear') }
                },
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                const period = 8;
                const progress = (this.game.loop.time / 1000) % period;
                const feather = 0.4;

                const position = progress - period / 2;

                setUniform('positionFrom', [0, 0]);
                setUniform('positionTo', [feather, 0.2 * feather]);
                setUniform('color1', [0, 0, 0, 0]);
                setUniform('color2', [0.8, 0.6, 0.2, 1]);
                setUniform('steps', 0);
                setUniform('repeat', 1);
                setUniform('offset', position);
            }
        }, 640, 360, 1024, 1024);

        gradient
            .setDisplaySize(1536, 1536)
            .setBlendMode(Phaser.BlendModes.ADD)
            .enableFilters();
        gradient.filters.internal.addDisplacement('stones_normal', 0.5, 0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#2f3640',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] custom shader perlin noise ==========
const perlinNoiseFunction = `
// Assign this snippet to \`fragmentHeader\` in the shader config.
// This places it above the \`main\` function in the fragment shader.

// We declare this here so it can be used in the fragment process.
uniform float time;

vec2 rand2 (vec2 co) {
    co = vec2(dot(co, vec2(127.1, 311.7)), dot(co, vec2(269.5, 183.3)));
    return fract(sin(co) * 43758.5453);
}

float perlinNoise (vec2 uv)
{
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    return mix(mix(dot(rand2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                dot(rand2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), f.x),
            mix(dot(rand2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                dot(rand2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), f.x), f.y) * 0.5 + 0.5;
}
`;

const waveProcess = `
// Assign this snippet to \`fragmentProcess\` in the shader config.
// This places it within the \`main\` function in the fragment shader.
// The \`fragColor\` variable is defined above this, and output below this.

// Direct the noise down the screen.
vec2 timeOffset = vec2(0.0, time);

// Base frequency, to match screen aspect ratio of this example.
// Change this or set it as a uniform to match your game.
vec2 frequency = vec2(16, 9);

// Accumulate noise from three different frequencies.
float noise0 = perlinNoise(outTexCoord * frequency * 3.0 + timeOffset * 2.0);
float noise1 = perlinNoise(outTexCoord * frequency * 5.0 + timeOffset / 1.345);
float noise2 = perlinNoise(outTexCoord * frequency * 7.0 + timeOffset / 2.1);
float sum = noise0 * 0.5 + noise1 * 0.3 + noise2 * 0.2;

// Round the sum up to 0.5 if below, to create flat areas.
sum = max(sum, 0.5);

fragColor = vec4(vec3(sum), 1.0);
`;

class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('bg', 'assets/pics/purple-bars.jpg');
    }

    create()
    {
        const shaderConfig = {
            name: 'Noise',
            // By omitting `fragmentSource`, the default fragment shader is used.
            // It has template points for accepting additions.
            shaderAdditions: [
                {
                    name: 'PerlinNoise',
                    additions: {
                        fragmentHeader: perlinNoiseFunction,
                        fragmentProcess: waveProcess
                    }
                }
            ],
            setupUniforms: (setUniform, drawingContext) => {
                // Don't let time grow too large, or it will lose precision.
                setUniform('time', (this.game.loop.time % 1000000) / 500);
            }
        };

        const shader = this.add.shader(shaderConfig, 640, 360, 1280, 720);
        shader.setRenderToTexture('ooze');

        const bg = this.add.image(640, 360, 'bg')
            .enableFilters()
            .setDisplaySize(1280, 720);

        bg.filters.internal.addDisplacement('ooze', 0, 0.5);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] custom shader random noise ==========
const randomNoiseFunction = `
uniform vec2 uSeed;
float randomNoise (vec2 uv, vec2 extraSeed) {
    return fract(sin(dot(uv, uSeed + extraSeed)) * 43758.5453123);
}
`;

const randomBWProcess = `fragColor = vec4(vec3(step(0.5, randomNoise(outTexCoord, vec2(0.0)))), 1.0);`;

const randomGrayProcess = `fragColor = vec4(vec3(mix(0.25, 1.0, randomNoise(outTexCoord, vec2(0.0)))), 1.0);`;

const randomColorProcess = `fragColor = vec4(randomNoise(outTexCoord, vec2(0.0)), randomNoise(outTexCoord, vec2(1.0)), randomNoise(outTexCoord, vec2(2.0)), 1.0);`;

class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.atlas('megaset', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create()
    {
        this.cameras.main.setBackgroundColor(0x222233);

        this.add.image(240, 440, 'megaset', 'atari800').setTint(0x808080);
        this.add.image(640, 440, 'megaset', 'atari1200xl').setTint(0x808080);
        this.add.image(1040, 440, 'megaset', 'atari130xe').setTint(0x808080);

        // Define a list of shader additions to insert.
        // We could combine additions in a single entry in the list,
        // but this way we can easily swap out individual parts.
        const shaderAdditions = [
            {
                name: 'RandomNoise',
                additions: { fragmentHeader: randomNoiseFunction }
            },
            {
                name: 'BWProcess',
                additions: { fragmentProcess: randomBWProcess }
            }
        ];

        const shaderConfig = {
            name: 'Noise',
            // By omitting `fragmentSource`, the default fragment shader is used.
            // It has template points for accepting additions.
            shaderAdditions,
            setupUniforms: (setUniform, drawingContext) => {
                // Prevent the seed from becoming too large and losing precision.
                const time = this.game.loop.time % 100000;
                setUniform('uSeed', [time * 12.3456789 + 98.7654321, time * 98.7654321 + 12.3456789]);
            }
        };

        const shader1 = this.add.shader(shaderConfig, 240, 300, 200, 100);

        shaderAdditions.pop();
        shaderAdditions.push({
            name: 'GrayProcess',
            additions: { fragmentProcess: randomGrayProcess }
        });

        const shader2 = this.add.shader(shaderConfig, 640, 300, 200, 100);

        shaderAdditions.pop();
        shaderAdditions.push({
            name: 'ColorProcess',
            additions: { fragmentProcess: randomColorProcess }
        });

        const shader3 = this.add.shader(shaderConfig, 1040, 300, 200, 100);

        // Add a bloom filter to the screen.
        const parallel = this.cameras.main.filters.internal.addParallelFilters();
        parallel.top.addThreshold(0.5, 1.0);
        parallel.top.addBlur(1, 4, 4, 1, 0xddddff);
        parallel.blend.blendMode = Phaser.BlendModes.ADD;

    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] custom shader texture coordinates ==========
const perlinNoiseFunction = `
// Assign this snippet to \`fragmentHeader\` in the shader config.
// This places it above the \`main\` function in the fragment shader.

vec2 rand2 (vec2 co) {
    co = vec2(dot(co, vec2(127.1, 311.7)), dot(co, vec2(269.5, 183.3)));
    return fract(sin(co) * 43758.5453);
}

float perlinNoise (vec2 uv)
{
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    return mix(mix(dot(rand2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                dot(rand2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), f.x),
            mix(dot(rand2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                dot(rand2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), f.x), f.y) * 0.5 + 0.5;
}
`;

const cloudFunction = `
// Assign this snippet to \`fragmentHeader\` in the shader config.
// This places it above the \`main\` function in the fragment shader.

uniform float time;
uniform vec4 tint;

float noisyNoise (vec2 uvMain, vec2 uvDistort, float distortion) {
    return perlinNoise(uvMain + perlinNoise(uvDistort) * distortion);
}

float cloudyNoise (vec2 texCoord)
{
    // Apply perspective to the texture coordinates.
    float horizon = 1.5;
    float h = (horizon - texCoord.y);
    float w = texCoord.x / h;
    vec2 uv = vec2(
        w - 0.5 / h,
        texCoord.y / h);

    vec2 timeOffsetDistort = vec2(time * 0.37, time * 0.25);
    vec2 timeOffsetMain = vec2(time * -0.73, time * 0.55);

    // Base frequency, to match screen aspect ratio of this example.
    // Change this or set it as a uniform to match your game.
    vec2 frequency = vec2(16, 9);

    float noise1 = noisyNoise(
        uv * frequency * 3.1 + timeOffsetMain * 3.17,
        uv * frequency * 7.0 + timeOffsetDistort * 3.0,
        4.0);

    float noise2 = noisyNoise(
        uv * frequency * 0.5 + timeOffsetMain * 2.97 + noise1,
        uv * frequency * 1.7 + timeOffsetDistort * 2.95 + noise1,
        2.0 + noise1 * 5.0);

    float noise3 = noisyNoise(
        uv * frequency * 1.9 + timeOffsetMain * 2.93 + noise2,
        uv * frequency * 1.2 + timeOffsetDistort * 2.90 + noise2,
        1.0 + noise2 * 5.0);

    float sum = noise1 * 0.15 + noise2 * 0.7 + noise3 * 0.2;

    return sum;
}
`;

const process = `
// Assign this snippet to \`fragmentProcess\` in the shader config.
// This places it within the \`main\` function in the fragment shader.
// The \`fragColor\` variable is defined above this, and output below this.

// Sample 8 layers of noise to create a cloudy effect.
float sum = 0.0;
float col = 1.0;
const int layers = 16;
const float layersF = float(layers);
for (int i = 0; i < layers; i++)
{
    float layer = cloudyNoise(vec2(outTexCoord.x, 1. - outTexCoord.y + float(layers - i) * 0.002));
    sum += layer;
    float layerBrightness = float(i) / (layersF - 1.0);
    col += layer * layerBrightness;
}

// Normalize the sum to the range [0, 1].
sum /= layersF;
col /= layersF;

float alpha = 1.0 - (0.55 - sum) * 16.0;
alpha = clamp(alpha, 0.0, 1.0);
alpha *= outTexCoord.y * 0.5 + 0.5;

// Brighten the color.
col = (col - 0.26) * 12.0;

// Reduce color by density.
col *= 1.3 - sum * 0.8;

fragColor = vec4(vec3(col * alpha), alpha) * tint;
`;

class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('bg', 'assets/skies/gradient22.png');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create()
    {
        this.add.image(640, 360, 'bg').setDisplaySize(1280, 720);

        const shaderConfig = {
            name: 'Noise',
            // By omitting `fragmentSource`, the default fragment shader is used.
            // It has template points for accepting additions.
            shaderAdditions: [
                {
                    name: 'PerlinNoise',
                    additions: {
                        fragmentHeader: perlinNoiseFunction
                    }
                },
                {
                    name: 'Cloud',
                    additions: {
                        fragmentHeader: cloudFunction
                    }
                },
                {
                    name: 'Proc',
                    additions: {
                        fragmentProcess: process
                    }
                }
            ],
            setupUniforms: (setUniform, drawingContext) => {
                // Don't let time grow too large, or it will lose precision.
                setUniform('time', (this.game.loop.time % 1000000) / 15000.0);

                setUniform('tint', [1.0, 0.6, 0.5, 1.0]);
            }
        };

        const shader = this.add.shader(shaderConfig, 640, 360, 1280, 720);

        // Create a Shader which reads a texture frame.
        const frame = this.textures.getFrame('megaset', 'phaser1');
        const shader2 = this.add.shader({
            name: "Hologram",
            fragmentSource: `
                #pragma phaserTemplate(shaderName)
                precision mediump float;
                uniform sampler2D uMainSampler;
                uniform float time;
                varying vec2 outTexCoord;
                void main(void)
                {
                    float wave = sin(outTexCoord.y * 1000.0 + time) * 0.1
                        + abs(sin(outTexCoord.y * 87.0 + time * 1.3)) * 0.1;

                    float spike = max(0.0, sin(outTexCoord.y * 101.0 + time * 0.5) - 0.9);

                    vec4 color = texture2D(uMainSampler, outTexCoord * vec2(1.0 + spike * 0.1, 1.0 + wave * 0.01));
                    gl_FragColor = color * vec4(0.5, 0.6, 1.0, 0.5 + wave);
                }
            `,
            setupUniforms: (setUniform, drawingContext) => {
                setUniform('uMainSampler', 0);
                setUniform('time', (this.game.loop.time % 1000000) / 100.0);
            }
        }, 640, 360, frame.width, frame.height, [ 'megaset' ]).setScale(2.0);

        // Set the texture coordinates to read only the frame.
        shader2.setTextureCoordinatesFromFrame(frame);
        // shader2.setTextureCoordinates(
        //     frame.u0, frame.v0, frame.u1, frame.v0,
        //     frame.u0, frame.v1, frame.u1, frame.v1
        // );
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    backgroundColor: '#aaccff',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] gradient bilinear ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('plane', 'assets/sprites/ww2plane.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-linear', 'assets/shaders/gradients/value-linear.glsl');
        this.load.glsl('value-bilinear', 'assets/shaders/gradients/value-bilinear.glsl');
    }

    create ()
    {
        const getSource = (key) => this.cache.shader.get(key).glsl;

        // This addition defines standard gradient functionality.
        const standardGradientAddition = {
            name: 'STANDARD',
            additions: {
                fragmentHeader: [
                    getSource('srgb'),
                    getSource('gradient-color')
                ].join('\n'),
                fragmentProcess: getSource('gradient-process')
            }
        };

        const bilinearGradientShader = this.add.shader(
            {
                name: 'Gradient',
                shaderAdditions: [
                    // This addition controls a bilinear gradient.
                    // It must be defined in the shader before the gradient function is called.
                    {
                        name: 'BILINEAR',
                        additions: { fragmentHeader: getSource('value-bilinear') }
                    },
                    standardGradientAddition
                ],
                setupUniforms: (setUniform) => {
                    setUniform('positionFrom', [0, 0]);
                    setUniform('positionTo', [1.1, 0.11]);
                    setUniform('color1', [0, 0, 0, 0]);
                    setUniform('color2', [0, 1, 0, 1]);
                    setUniform('steps', 16);
                    setUniform('repeat', 32);
                }
            }, 640, 360, 1280, 720)
            .setRenderToTexture('bilinear');

        const linearGradientShader = this.add.shader(
            {
                name: 'Gradient',
                shaderAdditions: [
                    // This addition controls a linear gradient.
                    // It must be defined in the shader before the gradient function is called.
                    {
                        name: 'LINEAR',
                        additions: { fragmentHeader: getSource('value-linear') }
                    },
                    standardGradientAddition
                ],
                setupUniforms: (setUniform) => {
                    setUniform('positionFrom', [0, 0]);
                    setUniform('positionTo', [0, 1]);
                    setUniform('color1', [0, 0.1, 1, 1]);
                    setUniform('color2', [0.05, 0.3, 1, 1]);
                    setUniform('steps', 6);
                    setUniform('repeat', 16);
                    setUniform('offset', (this.game.loop.time / 3000) % (1 / 16));
                }
            }, 640, 360, 1280 + 100, 720 + 100);
        
        // Use the bilinear gradient to displace the linear gradient.
        linearGradientShader.enableFilters().filters.internal.addDisplacement('bilinear', 0, 0.01);

        const sprite = this.add.image(640, 720 * 3 / 4, 'plane').setScale(2);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example,
    pixelArt: true
};

const game = new Phaser.Game(config);


// ========== [game objects > shader] gradient circle wipe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        this.load.image('pic1', 'assets/pics/robot-ai.jpg');
        this.load.image('pic2', 'assets/pics/baal-ai.jpg');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-circle', 'assets/shaders/gradients/value-circle.glsl');
    }

    create ()
    {
        this.add.image(400, 300, 'pic1');

        const sprite = this.add.image(400, 300, 'pic2');

        // Establish a progress value for the shader.
        let progress = 0;
        const feather = 0.05;

        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a circle gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'CIRCLE',
                    additions: { fragmentHeader: getSource('value-circle') }
                },
                // This addition defines standard gradient functionality.
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                // Compute the position of the gradient from the progress value.
                const amount = progress * feather;
                const p = progress + amount;

                // Constant feather:
                const f = feather;

                // Proportional feather (create a radial gradient):
                // const f = p;

                setUniform('center', [0.5, 0.5]);
                setUniform('radius', p);
                setUniform('feather', f);
                setUniform('scale', [1, 800 / 600]); // Compensate for non-square aspect ratio.
                setUniform('color1', [1, 1, 1, 1]); // Interior color.
                setUniform('color2', [0, 0, 0, 0]); // Exterior color.
                setUniform('steps', 0); // Smooth gradient.
                setUniform('repeat', 1); // No tiling.
                setUniform('offset', 0); // No offset.
            }
        }, 400, 300, 800, 600)
        .setRenderToTexture('gradient');

        sprite.enableFilters().filters.internal.addMask('gradient');

        this.input.on('pointermove', pointer => {

            // Get the distance in normalized space.
            progress = Phaser.Math.Distance.Between(0.5, 0.5, pointer.worldX / 800, pointer.worldY / 600);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > shader] gradient linear wipe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        this.load.image('pic1', 'assets/pics/robot-ai.jpg');
        this.load.image('pic2', 'assets/pics/baal-ai.jpg');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-linear', 'assets/shaders/gradients/value-linear.glsl');
    }

    create ()
    {
        this.add.image(400, 300, 'pic1');

        const sprite = this.add.image(400, 300, 'pic2');

        // Establish a progress value for the shader.
        let progress = 0;
        let width = 0.02;

        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a linear gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'LINEAR',
                    additions: { fragmentHeader: getSource('value-linear') }
                },
                // This addition defines standard gradient functionality.
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                // Compute the position of the gradient from the progress value.
                // We allow the gradient to move off-screen to the left and right
                // by the width of the gradient.
                const w = width / 2;
                const amount = Phaser.Math.Linear(-w, w, progress);
                const p = progress + amount;

                setUniform('positionFrom', [p - w, 0]);
                setUniform('positionTo', [p + w, 0]);
                setUniform('color1', [0, 0, 0, 0]);
                setUniform('color2', [1, 1, 1, 1]);
                setUniform('steps', 0);
                setUniform('repeat', 1);
            }
        }, 400, 300, 800, 600)
        .setRenderToTexture('gradient');

        sprite.enableFilters().filters.internal.addMask('gradient');

        this.input.on('pointermove', pointer => {

            progress = pointer.worldX / 800;

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > shader] gradient linear ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('touhou', 'assets/pics/touhou1.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-linear', 'assets/shaders/gradients/value-linear.glsl');
    }

    create ()
    {
        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader(
            {
                name: 'Gradient',
                shaderAdditions: [
                    // This addition controls a linear gradient.
                    // It must be defined in the shader before the gradient function is called.
                    {
                        name: 'LINEAR',
                        additions: { fragmentHeader: getSource('value-linear') }
                    },
                    // This addition defines standard gradient functionality.
                    {
                        name: 'STANDARD',
                        additions: {
                            fragmentHeader: [
                                getSource('srgb'),
                                getSource('gradient-color')
                            ].join('\n'),
                            fragmentProcess: getSource('gradient-process')
                        }
                    }
                ],
                setupUniforms: (setUniform) => {
                    setUniform('positionFrom', [0, 0]);
                    setUniform('positionTo', [0, 1]);
                    setUniform('color1', [0, 1, 0, 1]);
                    setUniform('color2', [0, 0, 1, 1]);
                    setUniform('steps', 16);
                    setUniform('repeat', 1);
                }
            }, 640, 360, 1280, 720);

        const sprite = this.add.image(640, 360, 'touhou');
        sprite.enableFilters().filters.internal.addPixelate();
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

const game = new Phaser.Game(config);


// ========== [game objects > shader] gradient ripples ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('spooky', 'assets/skies/spooky.png');
        this.load.image('wizball', 'assets/sprites/wizball.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-bicircle', 'assets/shaders/gradients/value-bicircle.glsl');
    }

    create ()
    {
        const w = this.scale.gameSize.width;
        const h = this.scale.gameSize.height;

        // Define a space a bit larger than the screen, to absorb displacement.
        const wPlus = w + 100;
        const hPlus = h + 100;

        const getSource = (key) => this.cache.shader.get(key).glsl;
        const gradientShader = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a bi-circle gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'BICIRCLE',
                    additions: { fragmentHeader: getSource('value-bicircle') }
                },
                // This addition defines standard gradient functionality.
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                setUniform('center', [0.5, 0.33]);
                setUniform('radius', 1.4);
                setUniform('feather', 1.4);
                setUniform('scale', [1, 0.5]);
                setUniform('color1', [1, 1, 1, 1]); // Interior color.
                setUniform('color2', [0, 0, 0, 0]); // Exterior color.
                setUniform('steps', 0); // Smooth gradient.
                setUniform('repeat', 32);
                setUniform('offset', (-this.game.loop.time / 30000) % (1.4 / 32) + (1.4 / 32)); // Animation.
                // 1.4 / 32 is the width of a single gradient step.
            }
        }, 0, 0, wPlus, hPlus)
        .setRenderToTexture('gradient');

        // Create a dynamic texture for inverting the gradient.
        // Using `redraw` mode, we automatically update the texture every frame.
        // Note that this is the size of `gradientShader`, not the screen.
        const gradientInverse = this.add.renderTexture(
            0, 0,
            wPlus, hPlus
        );
        gradientInverse
            .clear()
            .stamp('gradient', null, wPlus / 2, hPlus / 2, { scaleY: -1 })
            .preserve(true)
            .setRenderMode('redraw')
            .saveTexture('gradient-inverse');

        // Add a scaled-up background to be reflected.
        const spookyTextureFrame = this.textures.get('spooky').get();
        const bg = this.add.image(wPlus / 2, hPlus / 2, 'spooky').setScale(
            wPlus / spookyTextureFrame.width,
            hPlus / spookyTextureFrame.height
        );

        // Add a reflection ball.
        const reflection = this.add.image(wPlus / 2, hPlus * 1 / 8, 'wizball');
        this.reflection = reflection;

        // Create a container for the reflected world.
        const reflectionContainer = this.add.container(0, 0)
            .add([ bg, reflection ])
            .setVisible(false);

        // Render the container to a texture.
        const reflectionTexture = this.add.renderTexture(w / 2, h / 2, wPlus, hPlus)
            .setFlipY(true);

        reflectionTexture.enableFilters();
        reflectionTexture.filters.internal.addBlur(1, 2, 2);
        reflectionTexture.filters.internal.addDisplacement('gradient-inverse');
        
        reflectionTexture
            .clear()
            .draw(reflectionContainer)
            .preserve(true)
            .setRenderMode('all');


        const rippleBase = this.add.image(w / 2, h / 2, 'gradient')
        .setAlpha(0.125)
        .setTint(0x1800cc)
        .setBlendMode(Phaser.BlendModes.ADD);
        const rippleTop = this.add.image(w / 2, h / 2 - 8, 'gradient')
        .setAlpha(0.125)
        .setTint(0x66aaff)
        .setBlendMode(Phaser.BlendModes.ADD);

        const ball = this.add.image(w / 2, h / 2, 'wizball');
        this.ball = ball;

        // this.cameras.main.filters.internal.addTiltShift();

        this.tweens.add({
            targets: ball,
            y: h / 2 + 32,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            delay: 0
        });
    }

    update ()
    {
        // Sync the reflection with the ball.
        const height = this.scale.gameSize.height;
        const ball = this.ball;
        const reflection = this.reflection;
        const surface = height * 0.66;
        const distance = ball.y - surface;
        reflection.y = (height - surface) + distance;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#0a0033',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > shader] gradient shine ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('stones', 'assets/normal-maps/stones.png');
        this.load.image('stones_normal', 'assets/normal-maps/stones_n.png');

        this.load.glsl('gradient-color', 'assets/shaders/gradients/gradient-color.glsl');
        this.load.glsl('gradient-process', 'assets/shaders/gradients/gradient-process.glsl');
        this.load.glsl('srgb', 'assets/shaders/gradients/srgb-color.glsl');
        this.load.glsl('value-bilinear', 'assets/shaders/gradients/value-bilinear.glsl');
    }

    create ()
    {
        // Background.
        this.add.image(640, 360, 'stones').setScale(1.5);

        // Gradient texture.

        const getSource = (key) => this.cache.shader.get(key).glsl;

        const gradient = this.add.shader({
            name: 'Gradient',
            shaderAdditions: [
                // This addition controls a bilinear gradient.
                // It must be defined in the shader before the gradient function is called.
                {
                    name: 'BILINEAR',
                    additions: { fragmentHeader: getSource('value-bilinear') }
                },
                {
                    name: 'STANDARD',
                    additions: {
                        fragmentHeader: [
                            getSource('srgb'),
                            getSource('gradient-color')
                        ].join('\n'),
                        fragmentProcess: getSource('gradient-process')
                    }
                }
            ],
            setupUniforms: (setUniform) => {
                const period = 8;
                const progress = (this.game.loop.time / 1000) % period;
                const feather = 0.4;

                const position = progress - period / 2;

                setUniform('positionFrom', [0, 0]);
                setUniform('positionTo', [feather, 0.2 * feather]);
                setUniform('color1', [0, 0, 0, 0]);
                setUniform('color2', [0.8, 0.6, 0.2, 1]);
                setUniform('steps', 0);
                setUniform('repeat', 1);
                setUniform('offset', position);
            }
        }, 640, 360, 1024, 1024);

        gradient
            .setDisplaySize(1536, 1536)
            .setBlendMode(Phaser.BlendModes.ADD)
            .enableFilters();
        gradient.filters.internal.addDisplacement('stones_normal', 0.5, 0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#2f3640',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


