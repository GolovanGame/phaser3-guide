// ========== [game objects > sprite gpu layer] big forest ==========
class Example extends Phaser.Scene
{
    activePointer;
    scrollSpeed = 0;
    scrollSpeedMax = 8;
    scrollSpeedAccel = 0.25;
    scrollSpeedDecel = 0.5;
    gameWidth = 1280;
    gameHeight = 720;

    preload ()
    {
        this.load.atlas('big-forest', 'assets/atlas/big-forest.png', 'assets/atlas/big-forest.tp.json');
    }

    create ()
    {
        const rnd = new Phaser.Math.RandomDataGenerator('Big Forest');

        const gameWidth = this.gameWidth;
        const gameHeight = this.gameHeight;

        const worldWidth = gameWidth * 1000;

        const colorWhite = new Phaser.Display.Color(255, 255, 255);
        const colorSky = new Phaser.Display.Color(146, 211, 255);
        const colorDark = new Phaser.Display.Color(32, 0, 178);

        const GetColor = Phaser.Display.Color.GetColor;
        const Interpolate = Phaser.Display.Color.Interpolate.ColorWithColor;
        const Blend = (colorA, colorB, n) => {
            const color = Interpolate(colorA, colorB, 1, n);
            return GetColor(color.r, color.g, color.b);
        };

        // Create weather bands.
        const weather = [];
        const weatherCount = 256;
        for (let i = 0; i < weatherCount; i++)
        {
            // A Weather value is a measure of how overcast and rainy it is.
            weather.push(rnd.frac());
        }

        // Blur weather.
        for (let i = 0; i < weatherCount - 1; i++)
        {
            weather[i] = (weather[i] + weather[i + 1]) / 2;
        }
        // weather[0] = 1;
        // weather[1] = 0;
        // weather[2] = 1;
        // weather[3] = 0;

        // Helper function to get the weather at a given normalized position.
        const weatherAt = (n) => {
            // Interpolate between weather bands.
            n = Math.max(Math.min(n, 1), 0);
            const i = n * weatherCount;
            const i0 = Math.floor(i);
            const i1 = Math.ceil(i);
            const f = i - i0;
            return weather[i0] * (1 - f) + weather[i1] * f;
        };
        // const weatherAt = (n) => weather[Math.floor(n * weatherCount)];

        const layer = this.add.spriteGPULayer('big-forest', 1024 * 1024 * 1.5);

        // Create sky.
        layer.addMember({
            frame: 'Sky',
            x: gameWidth / 2,
            y: gameHeight / 2,
            scaleX: gameWidth / 200,
            scaleY: gameHeight / 150,
            scrollFactorX: 0,
            scrollFactorY: 0
        });

        // Create mountain row 1.
        {
            const depth = 100;
            const depthVariance = depth / 2;
            const size = 1;
            const sizeVariance = size * 0.2;
            const spacing = 200;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;
            const frames = ['Mountain1', 'Mountain2'];

            let x = 0;

            while (x < width)
            {
                const depthActual = depth + rnd.between(-depthVariance, depthVariance);
                const sizeActual = size + rnd.realInRange(-sizeVariance, sizeVariance);
                const spacingActual = spacing + rnd.between(-spacingVariance, spacingVariance);
                const flip = rnd.sign();
                const tint = Blend(colorWhite, colorDark, weatherAt(x / width));

                layer.addMember({
                    frame: rnd.pick(frames),
                    x: x,
                    y: gameHeight * 2 / 3 + rnd.between(0, 40),
                    scaleX: sizeActual * flip,
                    scaleY: sizeActual,
                    originY: 1,
                    scrollFactorX: 1 / depthActual,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                x += spacingActual;
            }
        }

        // Create mountain row 2.
        {
            const depth = 50;
            const depthVariance = depth / 2;
            const size = 2;
            const sizeVariance = size * 0.2;
            const spacing = 400;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;
            const frames = ['Mountain1', 'Mountain2'];

            let x = 0;

            while (x < width)
            {
                const depthActual = depth + rnd.between(-depthVariance, depthVariance);
                const sizeActual = size + rnd.realInRange(-sizeVariance, sizeVariance);
                const spacingActual = spacing + rnd.between(-spacingVariance, spacingVariance);
                const flip = rnd.sign();
                const tint = Blend(colorWhite, colorDark, weatherAt(x / width));

                layer.addMember({
                    frame: rnd.pick(frames),
                    x: x,
                    y: gameHeight * 2 / 3 + rnd.between(0, 40),
                    scaleX: sizeActual * flip,
                    scaleY: sizeActual,
                    originY: 1,
                    scrollFactorX: 1 / depthActual,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                x += spacingActual;
            }
        }

        // Add atmospheric perspective 1.
        {
            const width = worldWidth / weatherCount;

            const template = {
                frame: 'White2x2',
                scaleX: width / 2,
                scaleY: gameHeight / 6,
                originY: 1,
                scrollFactorX: 1 / 50
            };

            for (let i = 0; i < weatherCount; i++)
            {
                const weatherL = weatherAt(i / weatherCount);
                const weatherR = weatherAt(((i + 1) % weatherCount) / weatherCount);
                const colorL = Blend(colorSky, colorDark, weatherL);
                const colorR = Blend(colorSky, colorDark, weatherR);

                // Solid haze
                template.x = i * width;
                template.y = gameHeight;
                template.tintTopLeft = colorL;
                template.tintTopRight = colorR;
                template.tintBottomLeft = colorL;
                template.tintBottomRight = colorR;
                template.alphaTopLeft = 1;
                template.alphaTopRight = 1;

                layer.addMember(template);

                // Gradient haze
                template.y = gameHeight * 2 / 3;
                template.alphaTopLeft = 0;
                template.alphaTopRight = 0;

                layer.addMember(template);
            }
        }

        // Add clouds.
        const addClouds = (y, scale, depth, alphaMax) => {
            const frames = ['Cloud1', 'Cloud2', 'Cloud3'];
            const spacing = 10;
            const depthVariance = depth / 4;
            const width = worldWidth / depth;
            const duration = 40000;
            const durationVariance = duration / 4;
            const spinTime = 160000;
            const spinTimeVariance = spinTime / 2;

            const template = {
                x: {
                    ease: 'Linear',
                    amplitude: 200,
                    yoyo: false
                },
                rotation: {
                    base: 0,
                    ease: 'Linear',
                    yoyo: false
                },
                alpha: {
                    base: 0,
                    amplitude: 1,
                    ease: 'Quart'
                }
            };

            for (let i = 0; i < width; i += spacing)
            {
                const weatherHere = weatherAt(i / width);
                if (weatherHere <= rnd.realInRange(0.2, 0.8))
                {
                    continue;
                }

                const depthActual = depth + rnd.between(-depthVariance, depthVariance);
                const durationActual = duration + rnd.between(-durationVariance, durationVariance);
                const delay = rnd.between(0, durationActual);
                const scaleActual = scale + rnd.realInRange(-scale / 2, scale / 2);
                const tint = Blend(colorWhite, colorSky, weatherHere);

                template.frame = rnd.pick(frames);
                template.x.base = i - 200;
                template.x.duration = durationActual;
                template.x.delay = delay;
                template.y = y + rnd.between(-20, 20);
                template.scaleX = scaleActual * rnd.sign();
                template.scaleY = scaleActual;
                template.scrollFactorX = 1 / depthActual;
                template.rotation.amplitude = Math.PI * 2 * rnd.sign();
                template.rotation.duration = spinTime + rnd.between(-spinTimeVariance, spinTimeVariance);
                template.rotation.delay = rnd.between(0, template.rotation.duration);
                template.alpha.amplitude = weatherHere * alphaMax;
                template.alpha.duration = durationActual / 8;
                template.alpha.delay = delay;
                template.tintTopLeft = tint;
                template.tintTopRight = tint;
                template.tintBottomLeft = tint;
                template.tintBottomRight = tint;

                layer.addMember(template);
            }
        };

        addClouds(gameHeight / 2, 3, 40, 0.25);
        addClouds(gameHeight / 3, 4, 20, 0.75);
        addClouds(gameHeight / 4, 5, 10, 1);
        addClouds(0, 6, 5, 1);

        // Add atmospheric perspective 2.
        {
            const width = worldWidth / weatherCount;

            const template = {
                frame: 'White2x2',
                y: 0,
                scaleX: width / 2,
                scaleY: gameHeight / 3,
                scrollFactorX: 1 / 50,
                originY: 0,
                tintTopLeft: colorDark.color,
                tintTopRight: colorDark.color,
                tintBottomLeft: colorDark.color,
                tintBottomRight: colorDark.color,
                alphaBottomLeft: 0,
                alphaBottomRight: 0
            };

            for (let i = 0; i < weatherCount; i++)
            {
                // Gradient haze
                template.x = i * width;
                template.alphaTopLeft = weatherAt(i / weatherCount) * 0.5 + 0.5;
                template.alphaTopRight = weatherAt(((i + 1) % weatherCount) / weatherCount) * 0.5 + 0.5;

                layer.addMember(template);
            }
        }

        // Add lake sparkles.
        {
            const template = {
                frame: 'White2x2',
                scrollFactorX: 0,
                alpha: {
                    base: 0,
                    ease: 'Smoothstep.easeInOut',
                    duration: 2000
                }
            };

            const halfWidth = gameWidth / 2;

            for (let y = gameHeight * 2 / 3; y < gameHeight; y++)
            {
                const h = (y - gameHeight * 2 / 3) / (gameHeight / 3);

                template.alpha.amplitude = h;
                template.alpha.delay = y * 128;

                template.y = y;

                template.scaleX = rnd.between(64, 128);

                let deviation = Math.pow(rnd.frac(), 1 / 4) * rnd.sign();
                if (y % 2 === 0)
                {
                    template.alpha.amplitude *= 0.25;
                    template.tintTopLeft = colorDark.color;
                    template.tintTopRight = colorDark.color;
                    template.tintBottomLeft = colorDark.color;
                    template.tintBottomRight = colorDark.color;
                }
                else
                {
                    deviation = Math.pow(rnd.frac(), 4) * rnd.sign();

                    template.tintTopLeft = colorWhite.color;
                    template.tintTopRight = colorWhite.color;
                    template.tintBottomLeft = colorWhite.color;
                    template.tintBottomRight = colorWhite.color;
                }
                template.x = deviation * halfWidth + halfWidth;

                layer.addMember(template);
            }
        }

        const groundStrips = 8;

        const getGroundStripHeight = (x, strip) => {
            // x is the world coordinate.
            // strip is the strip of ground elements, dictating ground wave function.
            // Returns a height between 0 and 1.

            const phase = x + strip * 1000;

            return (Math.cos(phase / 64) * Math.sin(phase / 37)) * 0.5 + 0.5;
        };

        // Add trees.
        const addTree = (x, y, scale, depth, darkness, skipTrunk) => {
            // Trees are assembled from a stump, a number of trunk segments,
            // and a number of leaf layers.
            // X is in world coordinates, and will be modified by depth.

            if (skipTrunk === undefined)
            {
                skipTrunk = false;
            }

            const stumpFrames = ['Stump1', 'Stump2'];
            const trunkFrames = ['Trunk1', 'Trunk2', 'Trunk3', 'Trunk4'];
            const leafFrames = ['Leaves1', 'Leaves2'];
            const looseLeafFrames = ['LooseLeaves1', 'LooseLeaves2', 'LooseLeaves3'];

            const trunkCount = rnd.between(1, 4);
            const leafCount = rnd.between(2, 8);

            const stumpLength = 0;
            const trunkLength = 48 * scale;
            const leafLength = 12 * scale;
            const leafScatter = 32 * scale;

            let x1 = x;
            let y1 = y;
            let angle = 0;

            const tint = Blend(colorWhite, colorDark, darkness);
            let vec2 = new Phaser.Math.Vector2();

            if (!skipTrunk)
            {
                // Add stump.
                layer.addMember({
                    frame: rnd.pick(stumpFrames),
                    x: x1,
                    y: y1,
                    scaleX: scale * rnd.sign(),
                    scaleY: scale,
                    scrollFactorX: 1 / depth,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                vec2 = new Phaser.Math.Vector2(0, -stumpLength);
                vec2.rotate(angle);

                x1 += vec2.x;
                y1 += vec2.y;
                angle += rnd.realInRange(-0.2, 0.2);

                // Add trunk segments.
                for (let i = 0; i < trunkCount; i++)
                {
                    layer.addMember({
                        frame: rnd.pick(trunkFrames),
                        x: x1,
                        y: y1,
                        rotation: angle,
                        scaleX: scale * rnd.sign(),
                        scaleY: scale,
                        scrollFactorX: 1 / depth,
                        originY: 1,
                        tintTopLeft: tint,
                        tintTopRight: tint,
                        tintBottomLeft: tint,
                        tintBottomRight: tint
                    });

                    vec2.setTo(0, -trunkLength);
                    vec2.rotate(angle);

                    x1 += vec2.x;
                    y1 += vec2.y;
                    angle += rnd.realInRange(-0.2, 0.2);
                }
            }

            // Add leaf layers.
            const rotationTemplate = {
                ease: 'Smoothstep.easeInOut'
            };

            const xTemplate = {
                ease: 'Smoothstep.easeInOut'
            }

            let windSpeed = 1 + rnd.frac();

            for (let i = 0; i < leafCount; i++)
            {
                const duration = 5000 + rnd.between(-1500, 1500);
                const delay = rnd.between(0, duration);
                const offset = new Phaser.Math.Vector2(rnd.between(-leafLength, leafLength), 0);
                offset.rotate(angle);

                const leafScale = (0.5 + rnd.realInRange(0, 0.5)) * scale;

                xTemplate.base = x1 + offset.x;
                xTemplate.amplitude = windSpeed * 2;
                xTemplate.duration = duration;
                xTemplate.delay = delay;

                rotationTemplate.base = angle - rnd.realInRange(-0.2, 0.2);
                rotationTemplate.amplitude = windSpeed * 0.05;
                rotationTemplate.duration = duration;
                rotationTemplate.delay = xTemplate.delay - xTemplate.duration / 4;

                layer.addMember({
                    frame: rnd.pick(leafFrames),
                    x: xTemplate,
                    y: y1 + offset.y,
                    rotation: rotationTemplate,
                    scaleX: leafScale * rnd.sign(),
                    scaleY: leafScale,
                    scrollFactorX: 1 / depth,
                    originY: 1,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                // Advance to higher section.
                vec2.setTo(0, -leafLength);
                vec2.rotate(angle);

                x1 += vec2.x;
                y1 += vec2.y;
                angle += rnd.realInRange(-0.2, 0.2);

                windSpeed += rnd.frac();

                // Add loose leaves.
                const looseLeafCount = rnd.between(1, 3);

                for (let j = 0; j < looseLeafCount; j++)
                {
                    const offset2 = new Phaser.Math.Vector2(leafScatter, 0);
                    offset2.rotate(rnd.rotation());

                    const leafScale = (0.5 + rnd.realInRange(0, 0.5)) * scale;

                    xTemplate.base = x1 + offset.x + offset2.x;
                    xTemplate.amplitude = windSpeed * 2;
                    xTemplate.delay = delay + duration / 4;

                    rotationTemplate.base = angle - rnd.realInRange(-0.2, 0.2);
                    rotationTemplate.delay = xTemplate.delay;

                    layer.addMember({
                        frame: rnd.pick(looseLeafFrames),
                        x: xTemplate,
                        y: y1 + offset.y + offset2.y,
                        rotation: rotationTemplate,
                        scaleX: leafScale * rnd.sign(),
                        scaleY: leafScale,
                        scrollFactorX: 1 / depth,
                        tintTopLeft: tint,
                        tintTopRight: tint,
                        tintBottomLeft: tint,
                        tintBottomRight: tint
                    });
                }
            }
        };

        // Create background canopy.
        {
            const depth = 2;
            const spacing = 100;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = 0.5 + 0.5 * weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 12 * groundHeight,
                    1,
                    depth,
                    darkness,
                    true
                );
            }
        }

        // Create tree row 1.
        {
            const depth = 1.8;
            const spacing = 150;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = 0.5 + 0.5 * weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 24 * groundHeight,
                    1,
                    depth,
                    darkness
                );
            }
        }

        // Create tree row 2.
        {
            const depth = 1.6;
            const spacing = 250;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = 0.25 + 0.75 * weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 24 * groundHeight,
                    1.5 - rnd.realInRange(0, 0.5),
                    depth,
                    darkness
                );
            }
        }

        // Create tree row 3.
        {
            const depth = 1.4;
            const spacing = 400;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 24 * groundHeight,
                    2 - rnd.realInRange(0, 0.5),
                    depth,
                    darkness
                );
            }
        }

        // Add ground.

        const addGround = (strip) => {
            const depth = strip * 0.04;
            const scaleFactor = 1 / (1 + depth);
            const groundSize = 24;
            const spacing = groundSize * scaleFactor;
            const frames = ['Ground1', 'Ground2', 'Ground3', 'Ground4'];

            const grassFrames = ['Grass1', 'Grass2', 'Grass3', 'Grass4', 'Grass5'];
            const detailFrames = ['Detail1', 'Detail2', 'Detail3', 'Detail4'];

            let lastHeight = 0;
            for (let s = 0; s <= strip; s++)
            {
                lastHeight += getGroundStripHeight(0, s);
            }

            const rotationTemplate = {
                ease: 'Smoothstep.easeInOut',
                amplitude: 0.2
            };

            const width = worldWidth * scaleFactor;

            for (let i = 0; i < width; i += spacing)
            {
                let height = 0;
                for (let s = 0; s <= strip; s++)
                {
                    height += getGroundStripHeight(i, s);
                }
                const heightDelta = lastHeight - height;
                const angle = Math.atan2(heightDelta, 1);
                const cosine = Math.cos(angle);
                const sine = Math.sin(angle);

                const weatherHere = weatherAt(i / width);
                const tint = Blend(colorWhite, colorDark, weatherHere);

                const y = gameHeight - groundSize * (height - 1);

                // Add grass.
                rotationTemplate.base = angle - rnd.realInRange(-0.1, 0.1);
                rotationTemplate.duration = 1000 + rnd.between(-500, 500);
                rotationTemplate.delay = rnd.between(0, rotationTemplate.duration);

                let rise = rnd.between(0, 8);
                let slide = rnd.between(-4, 4);

                layer.addMember({
                    frame: rnd.pick(grassFrames),
                    x: i + cosine * rise + sine * rise,
                    y: y + sine * slide - cosine * slide,
                    rotation: rotationTemplate,
                    scaleX: 2 * scaleFactor * rnd.sign(),
                    scaleY: 2 * scaleFactor,
                    originY: 1,
                    scrollFactorX: scaleFactor,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                // Add ground.
                layer.addMember({
                    frame: rnd.pick(frames),
                    x: i,
                    y: y,
                    rotation: angle,
                    scaleX: 2 * scaleFactor * rnd.sign(),
                    scaleY: 2 * scaleFactor,
                    scrollFactorX: scaleFactor,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                // Add detail.
                if (rnd.frac() < 0.1)
                {
                    rise = rnd.between(-4, 4);
                    slide = rnd.between(-4, 4);
    
                    layer.addMember({
                        frame: rnd.pick(detailFrames),
                        x: i + cosine * rise + sine * rise,
                        y: y + sine * slide - cosine * slide,
                        rotation: angle + rnd.realInRange(-0.3, 0.3),
                        scaleX: 2 * scaleFactor * rnd.sign(),
                        scaleY: 2 * scaleFactor,
                        scrollFactorX: scaleFactor,
                        tintTopLeft: tint,
                        tintTopRight: tint,
                        tintBottomLeft: tint,
                        tintBottomRight: tint
                    });
                }

                lastHeight = height;
            }
        };

        for (let strip = groundStrips; strip >= 0; strip--)
        {
            addGround(strip);
        }

        // Add rain and pollen.
        {
            const length = 256;
            const yRepeats = 4;

            const templateRain = {
                frame: 'White2x2',
                x: {
                    ease: 'Linear',
                    yoyo: false
                },
                y: {
                    ease: 'Linear',
                    yoyo: false
                },
                alphaTopLeft: 0,
                alphaBottomLeft: 0,
                alpha: 0.1
            };

            const templatePollen = {
                frame: 'White2x2',
                x: {
                    ease: 'Linear',
                    yoyo: false
                },
                y: {
                    ease: 'Linear',
                    yoyo: false
                },
                rotation: {
                    ease: 'Linear',
                    yoyo: false
                },
                tintTopLeft: 0xffffaa,
                tintTopRight: 0xffffaa,
                tintBottomLeft: 0xffffaa,
                tintBottomRight: 0xffffaa,
                alpha: {
                    base: 0,
                    ease: 'Smoothstep.easeInOut'
                }
            };

            for (let i = 0; i < worldWidth; i += 2)
            {
                const chanceOfRaindrop = weatherAt(i / worldWidth) - 0.5;
                const chanceOfPollen = (1 - weatherAt(i / worldWidth)) - 0.5;
                if (rnd.frac() < chanceOfRaindrop)
                {
                    const closeness = 0.5 + rnd.frac();
                    const duration = 1000 - 500 * closeness;
                    const delay = rnd.between(0, duration);
                    const angle = Math.PI * 11 / 24 + rnd.realInRange(-0.1, 0.1);

                    const y = gameHeight + 256;
                    const x = y / Math.sin(angle);

                    templateRain.x.base = i - 300;
                    templateRain.x.amplitude = x * Math.cos(angle) * yRepeats;
                    templateRain.x.duration = duration * yRepeats;
                    templateRain.x.delay = delay;

                    templateRain.y.base = -128;
                    templateRain.y.amplitude = y;
                    templateRain.y.duration = duration;
                    templateRain.y.delay = delay;

                    templateRain.rotation = angle;

                    templateRain.scaleX = length * closeness;
                    templateRain.scaleY = closeness;

                    layer.addMember(templateRain);
                }
                else if (rnd.frac() < chanceOfPollen)
                {
                    const duration = rnd.between(10000, 20000);
                    const delay = rnd.between(0, duration);

                    templatePollen.x.base = i - 300;
                    templatePollen.x.amplitude = rnd.between(200, 600);
                    templatePollen.x.duration = duration;
                    templatePollen.x.delay = delay;

                    templatePollen.y.base = gameHeight - Math.pow(rnd.frac(), 2) * 300;
                    templatePollen.y.amplitude = -rnd.between(50, 150);
                    templatePollen.y.duration = duration;
                    templatePollen.y.delay = delay;

                    templatePollen.originX = rnd.between(1, 8);

                    templatePollen.rotation.base = rnd.realInRange(0, Math.PI * 2);
                    templatePollen.rotation.amplitude = Math.PI * 2 * rnd.sign();
                    templatePollen.rotation.duration = rnd.between(4000, 10000);

                    templatePollen.scaleX = rnd.realInRange(1, 2);
                    templatePollen.scaleY = templatePollen.scaleX;

                    templatePollen.alpha.amplitude = rnd.realInRange(0.1, 0.5);
                    templatePollen.alpha.duration = duration / 2;
                    templatePollen.alpha.delay = delay;

                    layer.addMember(templatePollen);
                }
            }
        }

        //
        // Add input handling.
        //

        this.add.text(gameWidth / 2, 16, layer.memberCount + ' sprites in 1 object. Press left and right sides to scroll').setOrigin(0.5, 0);

        this.input.on('pointerdown', (pointer) => {
            this.activePointer = pointer;
        });

        this.input.on('pointerup', (pointer) => {
            if (this.activePointer === pointer)
            {
                this.activePointer = null;
            }
        });

        this.input.on('pointerupoutside', (pointer) => {
            if (this.activePointer === pointer)
            {
                this.activePointer = null;
            }
        });
    }

    update (time, delta)
    {
        const cam = this.cameras.main;
        // cam.setScroll(cam.scrollX + delta / 32, 0);

        let scrollInput = false;
        if (this.activePointer)
        {
            const pointer = this.activePointer;
            if (pointer.x < this.gameWidth / 3)
            {
                this.scrollSpeed = Math.max(this.scrollSpeed - this.scrollSpeedAccel, -this.scrollSpeedMax);
                scrollInput = true;
            }
            else if (pointer.x > this.gameWidth * 2 / 3)
            {
                this.scrollSpeed = Math.min(this.scrollSpeed + this.scrollSpeedAccel, this.scrollSpeedMax);
                scrollInput = true;
            }
        }
        
        if (!scrollInput)
        {
            // Slow down.
            this.scrollSpeed = Math.max(Math.abs(this.scrollSpeed) - this.scrollSpeedDecel, 0) * Math.sign(this.scrollSpeed);
        }

        cam.setScroll(cam.scrollX + this.scrollSpeed, 0);

        // Prevent camera from scrolling off the edge.
        if (cam.scrollX < 0)
        {
            cam.setScroll(0, 0);
            this.scrollSpeed = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#808080',
    // pixelArt: true
    smoothPixelArt: true
};

const game = new Phaser.Game(config);

console.log(game);


// ========== [game objects > sprite gpu layer] bunny dance ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const bunny = this.add.image(250, 300, 'bunny');

        const count = 1024;

        const layer = this.add.spriteGPULayer('bunny', 1 + count);

        const template = {
            x: {
                base: 550,
                ease: 'Linear',
                amplitude: -100,
                duration: 500
            },
            y: {
                base: 450,
                ease: 'Quad.easeOut',
                amplitude: -100,
                duration: 250
            },
            rotation: {
                base: -0.25,
                ease: 'Linear',
                amplitude: 0.5,
                duration: 500
            },
            scaleX: {
                base: 1.1,
                ease: 'Cubic.easeOut',
                amplitude: -0.1,
                duration: 250
            },
            scaleY: {
                base: 0.8,
                ease: 'Cubic.easeOut',
                amplitude: 0.2,
                duration: 250
            },
            originY: 1,
            tintBlend: {
                base: 1,
                ease: 'Quad.easeOut',
                amplitude: -1,
                duration: 500,
                delay: -250
            },
            tintTopLeft: 0xff0000,
            tintBottomLeft: 0x00ff00,
            tintTopRight: 0x0000ff,
            alphaBottomLeft: 0,
            alphaBottomRight: 0,
        };

        layer.addMember(template);

        for (let i = 0; i < count; i++)
        {
            const phase = Math.random() * 1000;

            template.x.base = Math.random() * 800;
            template.y.base = 600 - Math.random() * 100;
            template.x.delay = phase;
            template.y.delay = phase;
            template.rotation.delay = phase;
            template.scaleX.delay = phase;
            template.scaleY.delay = phase;
            template.tintBlend.delay = phase - 250;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] create sprites incrementally ==========
class Example extends Phaser.Scene
{
    colors;
    spriteGPULayer;

    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    create ()
    {
        this.colors = Phaser.Display.Color.HSVColorWheel();

        const layer = this.add.spriteGPULayer('sprite', 0);
        this.spriteGPULayer = layer;

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        // const count = 65536;
        // const count = 131072;
        // const count = 262144;
        // const count = 250000;
        const count = 1_000_000;
        // const count = 524288;

        this.add.image(512, 384, 'logo');

        const text = this.add.text(100, 16, `Sprites: 0`, { font: '16px Courier', fill: '#ffffff' });

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        this.input.on('pointerdown', () => {

            layer.resize(layer.size + count);

            text.setText(`Sprites: ${format(layer.size)}`);

            console.log(layer.size);

        });
    }

    update ()
    {
        const layer = this.spriteGPULayer;

        if (layer.memberCount < layer.size)
        {
            const colors = this.colors;
            const template = {
                x: {
                    ease: 'Linear',
                },
                y: {
                    ease: 'Sine.easeInOut',
                },
                rotation: {
                    ease: 'Linear',
                    amplitude: 3,
                    duration: 500
                },
                // alpha: 0.25,
                tintBlend: {
                    base: 1,
                    ease: 'Linear'
                },
                scaleX: 0.1,
                scaleY: 0.1,
            };

            // The layer can upload smaller segments of the buffer to the GPU,
            // which have the size `bufferUpdateSegmentSize`.
            const len = Math.min(
                layer.memberCount + layer.bufferUpdateSegmentSize,
                layer.size
            );

            console.log('updating', layer.memberCount, 'to', len);

            for (let i = layer.memberCount; i < len; i++)
            {
                template.x.base = Phaser.Math.Between(0, 1024);
                template.x.amplitude = Phaser.Math.Between(-600, 600);
                template.x.duration = Phaser.Math.Between(500, 1000);

                template.y.base = Phaser.Math.Between(256, 512);
                template.y.amplitude = Phaser.Math.Between(-250, 250);
                template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

                template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

                template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
                template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

                layer.addMember(template);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] dynamic particle source ==========
class Example extends Phaser.Scene
{
    smoke;
    rate = 16;
    lifespan = 2048;
    count = this.rate * this.lifespan / 16;
    currentMemberIndex = 0;
    currentSwirl = 0;
    emitNewMembers;
    lastPosition = new Phaser.Math.Vector2();
    swirliness = 4;

    preload ()
    {
        this.load.image('smoke0', 'assets/particles/smoke0.png');
    }

    create ()
    {
        this.smoke = this.add.spriteGPULayer('smoke0', this.count);

        // Prepopulate the layer with invisible members.
        let template = {
            alpha: 0
        };

        for (let i = 0; i < this.count; i++)
        {
            this.smoke.addMember(template);
        }

        // Prepare a template for the members.
        template = {
            x: {
                ease: 'Circ.easeInOut',
                yoyo: true
            },
            y: {
                gravityFactor: -0.05,
                duration: this.lifespan,
                ease: 'Gravity'
            },
            rotation: {
                duration: this.lifespan,
                ease: 'Smoothstep.easeOut',
            },
            scaleX: {
                // base: 0.2,
                // amplitude: 0.4,
                base: 0.05,
                amplitude: 0.1,
                duration: this.lifespan,
                ease: 'Smoothstep.easeOut'
            },
            scaleY: {
                // base: 0.2,
                // amplitude: 0.4,
                base: 0.05,
                amplitude: 0.1,
                duration: this.lifespan,
                ease: 'Smoothstep.easeOut'
            },
            alpha: {
                base: 0.1,
                amplitude: -0.1,
                duration: this.lifespan,
                ease: 'Smoothstep.easeInOut'
            }
        };

        this.emitNewMembers = () => {
            const pointerX = this.input.activePointer.x;
            const pointerY = this.input.activePointer.y;
            const currentPosition = new Phaser.Math.Vector2(pointerX, pointerY);
            const rate = this.rate;

            for (let i = 0; i < rate; i++)
            {
                const pos = Phaser.Math.LinearXY(
                    this.lastPosition,
                    currentPosition,
                    i / rate
                );
                this.currentMemberIndex = Phaser.Math.Wrap(
                    this.currentMemberIndex - 1,
                    0,
                    this.count
                );
                this.currentSwirl += (Math.random() - 0.5) * 0.5;

                template.x.base = pos.x;
                template.x.amplitude = Math.cos(this.currentSwirl) * this.swirliness * 2;
                template.x.duration = this.lifespan * (1 - 0.5 * Math.random());
                template.x.delay = this.lifespan * 0.5 * Math.random();
                template.y.base = pos.y;
                // template.y.velocity = -64;
                // template.y.velocity = -64 + 16 * Math.random();
                template.y.velocity = -64 + this.swirliness * Math.sin(this.currentSwirl);
                template.rotation.base = Math.random() * Phaser.Math.PI2;
                template.rotation.amplitude = template.rotation.base + Math.random() - 0.5;

                this.smoke.editMember(this.currentMemberIndex, template);
            }

            this.lastPosition.set(pointerX, pointerY);
        };
    }

    update ()
    {
        this.emitNewMembers();
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] easing types ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const layer = this.add.spriteGPULayer('bunny', 7);

        const template = {
            x: {
                base: 100,
                amplitude: 600,
                duration: 1000
            },
            scaleX: 0.2,
            scaleY: 0.2
        };

        template.x.ease = 'Linear';
        template.y = 100;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Linear').setDepth(-1);

        template.x.ease = 'Quad.easeInOut';
        template.y = 150;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Quad.easeInOut').setDepth(-1);

        template.x.ease = 'Smoothstep.easeInOut';
        template.y = 200;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Smoothstep.easeInOut').setDepth(-1);

        template.x.ease = 'Quad.easeIn';
        template.y = 300;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Quad.easeIn').setDepth(-1);

        template.x.ease = 'Smoothstep.easeIn';
        template.y = 350;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Smoothstep.easeIn').setDepth(-1);

        template.x.ease = 'Quad.easeOut';
        template.y = 450;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Quad.easeOut').setDepth(-1);

        template.x.ease = 'Smoothstep.easeOut';
        template.y = 500;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Smoothstep.easeOut').setDepth(-1);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] frame animation data ==========
class Example extends Phaser.Scene
{
    spriteGPULayer;

    preload ()
    {
        this.load.path = 'assets/animations/aseprite/';

        this.load.aseprite('paladin', 'paladin.png', 'paladin.json');
    }

    create ()
    {
        const tags = this.anims.createFromAseprite('paladin');

        const size = this.renderer.height + 128;

        this.spriteGPULayer = this.add.spriteGPULayer('paladin', size);
        const spriteGPULayer = this.spriteGPULayer;

        // Generate animation data in the layer:
        spriteGPULayer.setAnimations(tags);

        // Create a data template.
        const abSize = spriteGPULayer.getDataByteSize(); // Or 168, at time of coding.
        const ab = new ArrayBuffer(abSize);
        const u32 = new Uint32Array(ab);
        const f32 = new Float32Array(ab);


        // Set non-zero template properties.

        // Scale X
        f32[12] = 1;

        // Scale Y
        f32[16] = 1;

        // Alpha
        f32[20] = 1;

        // Frame index animation ease and delay
        f32[27] = spriteGPULayer.EASE.Linear;
        // Note: the delay is added to the ease as `delay / duration`, but here it's 0.

        // VERY IMPORTANT: Enable the ease type.
        spriteGPULayer.setAnimationEnabled('Linear', true);

        // Tint blend (enables tinting)
        f32[28] = 1;

        // Tint+alpha bottom-left, top-left, bottom-right, top-right
        u32[32] = 0xffffffff;
        u32[33] = 0xffffffff;
        u32[34] = 0xffffffff;
        u32[35] = 0xffffffff;

        // Origin X
        f32[36] = 0.5;

        // Origin Y
        f32[37] = 0.5;

        // Scroll factor X
        f32[40] = 1;

        // Scroll factor Y
        f32[41] = 1;

        // Alternatively, set the entire template from an array:
        /*
        f32.set([
            0, 0, 0, 0, // position X
            0, 0, 0, 0, // position Y
            0, 0, 0, 0, // rotation
            1, 0, 0, 0, // scale X
            1, 0, 0, 0, // scale Y
            1, 0, 0, 0, // alpha
            0, 0, 0, spriteGPULayer.EASE.Linear, // frame index
            1, 0, 0, 0, // tint blend
            0, 0, 0, 0, // tint bottom-left, top-left, bottom-right, top-right
            0.5, 0.5, 0, 0, // origin X, Y, tintMode, creationTime
            1, 1 // scroll factor X, Y
        ]);
        // Set the tint colors as Uint32Array, because float32 doesn't support these values.
        u32[32] = 0xffffffff;
        u32[33] = 0xffffffff;
        u32[34] = 0xffffffff;
        u32[35] = 0xffffffff;
        */


        // Populate the scene.
        for (let y = 0; y < size; y++)
        {
            const anim = Phaser.Utils.Array.GetRandom(tags);
            const animData = spriteGPULayer.animationDataNames[anim.key];

            // Frame index animation: [base, amplitude, duration] = [index, frameCount, duration]
            f32[24] = animData.index;
            f32[25] = animData.frameCount;
            f32[26] = animData.duration;
            // Note: set duration to negative to enable yoyo.

            // X
            f32[0] = Math.random() * this.renderer.width;

            // Y
            f32[4] = y;

            spriteGPULayer.addData(f32);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] gpu animated sprites ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('sprites', 'assets/atlas/tp3test.png', 'assets/atlas/tp3test.json');
    }

    create ()
    {
        const count = 1024;

        const animConfig = {
            key: 'duoAnim',
            frames: [
                {
                    key: 'sprites',
                    frame: 'asuna_by_vali233.png'
                },
                {
                    key: 'sprites',
                    frame: 'kirito_by_vali233.png'
                }
            ],
            frameRate: 2
        };
        const anim = this.anims.create(animConfig);

        const layer = this.add.spriteGPULayer('sprites', count);

        layer.setAnimations([anim]);

        console.log(layer);

        const template = {
            // Animation can be set as a key...
            // animation: 'duoAnim',

            // ... or as a MemberAnimation.
            animation: {
                base: 'duoAnim',
                duration: 1000,
                delay: 0
            },

            x: {
                base: 0,
                ease: 'Linear',
                amplitude: -100,
                duration: 500
            },
            y: {
                base: 0,
                ease: 'Quad.easeOut',
                amplitude: -100,
                duration: 250
            },
            rotation: {
                base: -0.25,
                ease: 'Linear',
                amplitude: 0.5,
                duration: 500
            },
            scaleX: {
                base: 1.1,
                ease: 'Cubic.easeOut',
                amplitude: -0.1,
                duration: 250
            },
            scaleY: {
                base: 0.8,
                ease: 'Cubic.easeOut',
                amplitude: 0.2,
                duration: 250
            },
            originY: 1
        };

        for (let i = 0; i < count; i++)
        {
            const phase = Math.random() * 1000;

            template.animation.delay = phase;
            template.x.base = Math.random() * 800 + 50;
            template.y.base = 600 - Math.random() * 300;
            template.x.delay = phase;
            template.y.delay = phase;
            template.rotation.delay = phase;
            template.scaleX.delay = phase;
            template.scaleY.delay = phase;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] gpu animated spritesheet from atlas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.path = 'assets/atlas/trimsheet/';
        this.load.atlas('testanims', 'trimsheet.png', 'trimsheet.json');
    }

    create ()
    {
        const count = 1024 * 4; // Try a million!
        const b2 = this.textures.addSpriteSheetFromAtlas(
            'bubble2',
            {
                atlas: 'testanims',
                frame: 'bubble',
                frameWidth: 34,
                frameHeight: 68
            }
        );
        const config4 = {
            key: 'bobble2',
            frames: this.anims.generateFrameNumbers('bubble2', { start: 0, end: 6 }),
            frameRate: 10
        };
        const bobble2Anim = this.anims.create(config4);

        const layer = this.add.spriteGPULayer('testanims', count);

        layer.setAnimations([bobble2Anim]);

        console.log(layer);

        const template = {
            animation: {
                base: 'bobble2',
                duration: 500,
                delay: 0
            },
            x: {
                base: -100,
                ease: 'Linear',
                amplitude: 1100,
                duration: 15000,
                yoyo: false
            }
        };

        for (let i = 0; i < count; i++)
        {
            template.animation.delay = Math.random() * 500;
            template.x.duration = (Math.random() * 10000 + 10000) / ((count + i) / (count * 2));
            template.x.delay = Math.random() * 30000;
            template.y = 50 + 550 * i / count;
            template.scaleX = (count + i) / (count * 2);
            template.scaleY = template.scaleX;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] gpu sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    createGPULayer (gpuLayer, count, colors)
    {
        if (gpuLayer.memberCount + count > gpuLayer.size)
        {
            gpuLayer.resize(gpuLayer.size + count);
        }

        const template = {
            x: {
                ease: 'Linear',
            },
            y: {
                ease: 'Sine.easeInOut',
            },
            rotation: {
                ease: 'Linear',
                amplitude: 3,
                duration: 500
            },
            // alpha: 0.25,
            tintBlend: {
                base: 1,
                ease: 'Linear'
            }
        };

        for (let i = 0; i < count; i++)
        {
            template.x.base = Phaser.Math.Between(0, 1024);
            template.x.amplitude = Phaser.Math.Between(-600, 600);
            template.x.duration = Phaser.Math.Between(500, 1000);

            template.y.base = Phaser.Math.Between(256, 512);
            template.y.amplitude = Phaser.Math.Between(-250, 250);
            template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

            template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

            template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
            template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

            gpuLayer.addMember(template);
        }
    }

    create ()
    {
        const colors = Phaser.Display.Color.HSVColorWheel();

        const layers = [];

        for (let i = 1; i <= 16; i++)
        {
            // layers.push(this.add.spriteGPULayer(`pixel${i}`));
            layers.push(this.add.spriteGPULayer(`sprite`, 0));
        }

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        // const count = 65536;
        // const count = 131072;
        // const count = 262144;
        const count = 250000;
        // const count = 524288;
        // const count = 524288;

        let c = 0;
        
        // this.createGPULayer(layers[0], count, colors);
        // let total = count;

        let total = 0;

        this.add.image(512, 384, 'logo');

        const text = this.add.text(100, 16, `Sprites: 0`, { font: '16px Courier', fill: '#ffffff' });

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        this.input.on('pointerdown', () => {

            this.createGPULayer(layers[c], count, colors);

            c++;
            c %= layers.length;
            total += count;

            text.setText(`Sprites: ${format(total)}`);

            console.log(total);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] insert members ==========
class Example extends Phaser.Scene
{
    spriteGPULayer;
    xSpacing = 32;
    ySpacing = 16;
    nextCameraY = 0;

    preload ()
    {
        this.load.image('crate32', 'assets/sprites/crate32.png');
    }

    create ()
    {
        this.spriteGPULayer = this.add.spriteGPULayer(
            'crate32',
            (1 + this.renderer.width / this.xSpacing) * (2 + this.renderer.height / this.ySpacing)
        );

        for (let y = this.renderer.height + 16; y > -16; y -= this.ySpacing)
        {
            this.createCrateRow(y);
        }

        this.cameras.main.filters.internal.addTiltShift();
    }

    update ()
    {
        this.cameras.main.scrollY -= 1;
        if (this.cameras.main.scrollY < this.nextCameraY)
        {
            this.nextCameraY = this.cameras.main.scrollY - this.ySpacing;
            this.createCrateRow(this.nextCameraY);
        }
    }

    createCrateRow (y)
    {
        for (
            let x = 0;
            x < this.renderer.width + this.xSpacing;
            x += this.xSpacing
        )
        {
            // Ordinarily, we wouldn't want to create new objects for every member.
            // It's more efficient to reuse a single object and update its properties,
            // or use raw data and update the buffer directly.
            // This example is for illustrative purposes only.
            const memberConfig = {
                x: x + Math.random() * 4,
                y: y + Math.random() * 16,
                rotation: (Math.random() - 0.5) * 0.2,
                scaleX: 1 + Math.random() * 0.5,
                scaleY: 1 + Math.random() * 0.5,
                tintTopRight: 0xaabbcc,
                tintBottomLeft: 0xaabbcc,
                tintBottomRight: 0x778899
            };
            this.spriteGPULayer.insertMembers(0, memberConfig);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] layer lighting ==========
class Example extends Phaser.Scene
{
    preload ()
    {
      this.load.image('spider', [ 'assets/normal-maps/spider.png', 'assets/normal-maps/spider_n.png' ]);
      this.load.image('stones', [ 'assets/normal-maps/stones.png', 'assets/normal-maps/stones_n.png' ]);
    }

    create ()
    {
        this.lights.enable();
        const light1 = this.lights.addLight(-1000, -300, 3000, 0x8844bb, 1);
        const light2 = this.lights.addLight(500, -1000, 3000, 0x888888, 1);
        const light3 = this.lights.addLight(1800, -300, 3000, 0x44ff44, 1);

        const subLight1 = this.lights.addLight(400, 1600, 2000, 0xffbb88, 3);
        const subLight2 = this.lights.addLight(400, 800, 600, 0xffbb88, 3);
        subLight2.setZNormal(0.5);

        this.mouseLight = this.lights.addLight(0,0, 256, 0xbbbbff, 3).setZNormal(0.5);

        const background = this.add.tileSprite(400, 300, 1200, 1200, 'stones').setLighting(true);

        const count = 1024 * 8;

        const layer = this.add.spriteGPULayer('spider', count).setLighting(true);

        console.log(layer);

        const template = {
            x: {
                base: -100,
                ease: 'Linear',
                amplitude: 1100,
                duration: 15000,
                yoyo: false
            },
            y: {
                ease: 'Linear',
                yoyo: false
            },
            rotation: {
                ease: 'Smoothstep.easeInOut'
            }
        };

        const centerX = 400;
        const centerY = 300;
        const radius = Math.sqrt(900 * 900 + 700 * 700);

        for (let i = 0; i < count; i++)
        {
            const angle1 = Math.random() * Math.PI * 2;
            const angle2 = angle1 + (Math.random() + 0.5) * Math.PI;

            const startX = centerX + Math.cos(angle1) * radius;
            const startY = centerY + Math.sin(angle1) * radius;
            const endX = centerX + Math.cos(angle2) * radius;
            const endY = centerX + Math.sin(angle2) * radius;
            const dx = endX - startX;
            const dy = endY - startY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const velocity = 20 + Math.random() * 6;
            const duration = 1000 * distance / velocity;

            template.x.base = startX;
            template.x.amplitude = dx;
            template.x.duration = duration;
            template.x.delay = Math.random() * duration;

            template.y.base = startY;
            template.y.amplitude = dy;
            template.y.duration = duration;
            template.y.delay = template.x.delay;

            // Sprites face DOWN, which is a quarter turn above standard.
            template.rotation.base = Math.atan2(dy, dx) - 0.1 - Math.PI / 2;
            template.rotation.amplitude = 0.2;
            template.rotation.duration = 160 + Math.random() * 80;

            template.scaleX = 0.03 + Math.random() * Math.random() * 0.1;
            template.scaleY = template.scaleX;

            layer.addMember(template);
        }
    }

    update (time, delta)
    {
        const camera = this.cameras.main;

        camera.setScroll(
            100 * Math.sin(time / 1000),
            100 * Math.cos((time + 3456) / 1200)
        );
        camera.setRotation(time / 10000);
        camera.setZoom(1 + 0.2 * (Math.sin(time / 1234) + 1));

        const vec = camera.getWorldPoint(this.input.mousePointer.x, this.input.mousePointer.y);
        this.mouseLight.x = vec.x;
        this.mouseLight.y = vec.y;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080',
    render:
    {
        selfShadow: true
    }
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] multiple frames from texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('sprites', 'assets/atlas/tp3test.png', 'assets/atlas/tp3test.json');
    }

    create ()
    {
        const count = 1024;

        const layer = this.add.spriteGPULayer('sprites', 1 + count);
        console.log(layer);

        const template = {
            frame: 'bunny.png',
            x: {
                base: 550,
                ease: 'Linear',
                amplitude: -100,
                duration: 500
            },
            y: {
                base: 450,
                ease: 'Quad.easeOut',
                amplitude: -100,
                duration: 250
            },
            rotation: {
                base: -0.25,
                ease: 'Linear',
                amplitude: 0.5,
                duration: 500
            },
            scaleX: {
                base: 1.1,
                ease: 'Cubic.easeOut',
                amplitude: -0.1,
                duration: 250
            },
            scaleY: {
                base: 0.8,
                ease: 'Cubic.easeOut',
                amplitude: 0.2,
                duration: 250
            },
            originY: 1
        };

        layer.addMember(template);

        const frameNames = layer.texture.getFrameNames();

        for (let i = 0; i < count; i++)
        {
            const phase = Math.random() * 1000;

            template.frame = Phaser.Utils.Array.GetRandom(frameNames);
            template.x.base = Math.random() * 800;
            template.y.base = 600 - Math.random() * 100;
            template.x.delay = phase;
            template.y.delay = phase;
            template.rotation.delay = phase;
            template.scaleX.delay = phase;
            template.scaleY.delay = phase;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] particle fountain ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('sparkle1', 'assets/particles/sparkle1.png');
    }

    create ()
    {
        const pop = 1024 * 8;
        const layer = this.add.spriteGPULayer('sparkle1', pop);

        console.log(layer);

        layer.setBlendMode(Phaser.BlendModes.ADD);

        const template = {
            x: {
                base: 400,
                ease: 'Linear',
                yoyo: false
            },
            y: {
                base: 500,
                ease: 'Gravity',
                yoyo: false
            },
            alpha: {
                base: 1,
                amplitude: -1,
                ease: 'Quad.easeInOut',
                yoyo: false
            },
            rotation: {
                ease: 'Linear',
                yoyo: false
            },
            tintTopLeft: 0x5080ff,
            tintTopRight: 0x5080ff,
            tintBottomLeft: 0x5080ff,
            tintBottomRight: 0x5080ff
        };

        const drift = 1000000 / pop;
        const bursts = 16;
        for (let j = 0; j < bursts; j++)
        {
            let a = -Math.random() * Math.PI;
            let b = Math.random() * Math.PI;
            let delayBase = Math.random() * 1000;

            for (let i = 0; i < pop / bursts; i++)
            {
                const duration = Math.random() * 1000 + 1000;
                const delay = i * 1000 / (pop / bursts) + delayBase;

                a += (Math.random() * 2 - 1) / drift;
                b += (Math.random() * 2 - 1) / drift;

                let x = Math.cos(a) * Math.cos(b);
                let y = Math.sin(a);

                template.x.amplitude = x * 500 - Math.random() * 100;
                template.x.duration = duration;
                template.x.delay = delay;

                template.y.velocity = y * 800 - Math.random() * 100;
                template.y.duration = duration;
                template.y.delay = delay;

                template.alpha.duration = duration;
                template.alpha.delay = delay;

                template.rotation.base = Math.random() * Math.PI * 2;
                template.rotation.amplitude = Math.random() * 6 - 3;
                template.rotation.duration = duration;
                template.rotation.delay = delay;

                template.scaleX = 0.1 * Math.random() + 0.02;
                template.scaleY = template.scaleX;

                layer.addMember(template);
            }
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


// ========== [game objects > sprite gpu layer] pixel sprites 1 million ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('swatch', 'assets/swatches/colormap.png');
    }

    create ()
    {
        const texture = this.textures.get('swatch');
        const textureBase = texture.get();
        const width = textureBase.width;
        const height = textureBase.height;
        for (let y = 0; y < height; y++)
        {
            for (let x = 0; x < width; x++)
            {
                // Create a frame for each pixel in the texture
                texture.add(`${x + y * width}`, 0, x, y, 1, 1);
            }
        }

        const caption = this.add.text(10, 10, '1,000,000 Sprites (1 per pixel)', { font: '16px Courier', fill: '#ffffff' }).setDepth(1);

        const layer = this.add.spriteGPULayer('swatch', 1000000);

        const template = {
            alpha:
            {
                base: 1,
                amplitude: -1,
                ease: 'Quad.easeInOut',
                duration: 1000
            },
            originX: 0.5,
            originY: 0.5
        };

        // Create a coarse grid of cells with noise values.
        const grid = [];
        for (let x = 0; x < 10; x++)
        {
            grid[x] = [];
            for (let y = 0; y < 10; y++)
            {
                grid[x][y] = Math.random();
            }
        }

        for (let y = 0; y < 1000; y++)
        {
            for (let x = 0; x < 1000; x++)
            {
                // Get a weighted average of the noise value at this point.
                const x0 = Math.floor(x / 100);
                const x1 = Math.ceil(x / 100) % 10;
                const y0 = Math.floor(y / 100);
                const y1 = Math.ceil(y / 100) % 10;
                const dx = x / 100 - x0;
                const dy = y / 100 - y0;
                const v00 = grid[x0][y0];
                const v01 = grid[x0][y1];
                const v10 = grid[x1][y0];
                const v11 = grid[x1][y1];
                const v0 = v00 * (1 - dx) + v10 * dx;
                const v1 = v01 * (1 - dx) + v11 * dx;
                const v = v0 * (1 - dy) + v1 * dy;

                template.x = x;
                template.y = y;
                template.frame = `${(x % width) + (y % height) * width}`;
                template.alpha.duration = 1000 + v * 100;
                template.alpha.delay = (x + y) * 2 - 10000;
                layer.addMember(template);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1000,
    height: 1000,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] update sprite buffer ==========
class Example extends Phaser.Scene
{
    colors;
    spriteGPULayer;

    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    populateGPULayer ()
    {
        const layer = this.spriteGPULayer;

        if (layer.memberCount < layer.size)
        {
            const colors = this.colors;
            const template = {
                x: {
                    ease: 'Quad.easeInOut',
                },
                y: {
                    ease: 'Quad.easeInOut',
                },
                rotation: {
                    ease: 'Linear',
                    amplitude: 3,
                    duration: 500
                },
                // alpha: 0.25,
                tintBlend: {
                    base: 1,
                    ease: 'Linear'
                }
            };

            const len = layer.size;

            for (let i = layer.memberCount; i < len; i++)
            {
                template.x.base = Phaser.Math.Between(0, 1024);
                template.x.amplitude = Phaser.Math.Between(-6, 6);
                template.x.duration = Phaser.Math.Between(500, 1000);

                template.y.base = Phaser.Math.Between(0, 768);
                template.y.amplitude = Phaser.Math.Between(-6, 6);
                template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

                template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

                template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
                template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

                layer.addMember(template);
            }
        }
    }

    create ()
    {
        this.colors = Phaser.Display.Color.HSVColorWheel();

        const layer = this.add.spriteGPULayer('sprite', 0);
        this.spriteGPULayer = layer;

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        const count = 65536;
        // const count = 131072;
        // const count = 262144;
        // const count = 250000;
        // const count = 524288;

        this.add.image(512, 384, 'logo');

        const text = this.add.text(100, 16, `Sprites: 0`, { font: '16px Courier', fill: '#ffffff' });

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        this.input.on('pointerdown', () => {

            layer.resize(layer.size + count);

            this.populateGPULayer();

            text.setText(`Sprites: ${format(layer.size)}`);

            console.log(layer.size);

        });
    }

    update (time, delta)
    {
        // Apply a lateral motion around the mouse.
        const mx = this.input.mousePointer.x;
        const my = this.input.mousePointer.y;

        const layout = this.spriteGPULayer.submitterNode.instanceBufferLayout;
        const stride = layout.layout.stride / Float32Array.BYTES_PER_ELEMENT;
        const len = this.spriteGPULayer.size;
        const f32 = layout.buffer.viewF32;

        for (let i = 0; i < len; i++)
        {
            const address = i * stride;
            let x = f32[address];
            let y = f32[address + 4];
            const dx = x - mx;
            const dy = y - my;
            const a = Math.atan2(dy, dx);
            const h = Math.sqrt(dx * dx + dy * dy);
            const k = ((i + Math.random()) % 32 + 1) / 256;

            const a2 = a + Math.PI / 4;
            x += Math.cos(a2) * k * delta;
            y += Math.sin(a2) * k * delta;

            const f = Math.pow(Math.max((h - 128) / 128, 0), 2) / h / 8;
            x -= f * dx * k * delta;
            y -= f * dy * k * delta;

            f32[address] = x;
            f32[address + 4] = y;
        }

        this.spriteGPULayer.setAllSegmentsNeedUpdate();
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] update sprites ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    createGPULayer (gpuLayer, count, colors)
    {
        if (gpuLayer.memberCount + count > gpuLayer.size)
        {
            gpuLayer.resize(gpuLayer.size + count);
        }

        const template = {
            x: {
                ease: 'Linear',
            },
            y: {
                ease: 'Sine.easeInOut',
            },
            rotation: {
                ease: 'Linear',
                amplitude: 3,
                duration: 500
            },
            // alpha: 0.25,
            tintBlend: {
                base: 1,
                ease: 'Linear'
            }
        };

        for (let i = 0; i < count; i++)
        {
            template.x.base = Phaser.Math.Between(0, 1024);
            template.x.amplitude = Phaser.Math.Between(-6, 6);
            template.x.duration = Phaser.Math.Between(500, 1000);

            template.y.base = Phaser.Math.Between(256, 512);
            template.y.amplitude = Phaser.Math.Between(-5, 5);
            template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

            template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

            template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
            template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

            gpuLayer.addMember(template);
        }
    }

    create ()
    {
        const colors = Phaser.Display.Color.HSVColorWheel();

        const layers = [];
        this.layers = layers;

        for (let i = 1; i <= 16; i++)
        {
            // layers.push(this.add.spriteGPULayer(`pixel${i}`));
            layers.push(this.add.spriteGPULayer(`sprite`, 0));
        }

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        // const count = 65536;
        // const count = 131072;
        // const count = 262144;
        const count = 250000;
        // const count = 524288;
        // const count = 524288;

        let c = 0;
        
        // this.createGPULayer(layers[0], count, colors);
        // let total = count;

        let total = 0;

        this.add.image(512, 384, 'logo');

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        const text = this.add.text(100, 16, `Sprites: 0\nClick to add ${format(count)}`, { font: '16px Courier', fill: '#ffffff' });

        this.input.on('pointerdown', () => {

            this.createGPULayer(layers[c], count, colors);

            c++;
            c %= layers.length;
            total += count;

            text.setText(`Sprites: ${format(total)}\nClick to add ${format(count)}`);

            console.log(total);

        });
    }

    update (time, delta)
    {
        const layers = this.layers;

        const mask = [1];

        layers.forEach(layer => {
            const size = layer.size;

            //
            // This is fast, but each change costs about as much
            // as rendering four sprites:
            //

            const layout = layer.submitterNode.instanceBufferLayout;
            const f32 = layout.buffer.viewF32;
            const stride = layout.layout.stride / f32.BYTES_PER_ELEMENT;
            for (let i = 0; i < size; i++)
            {
                const offset = i * stride;
                var x = f32[offset] + delta * 0.1 + (i % 32) / 256;
                if (x > 1024)
                {
                    x -= 1024;
                }
                f32[offset] = x;
            }
            layer.setAllSegmentsNeedUpdate();

            //
            // This method is an order of magnitude slower:
            //

            // for (let i = 0; i < size; i++)
            // {
            //     const member = layer.getMemberData(i);
            //     member[0] = member[0] + delta * 0.1 + (i % 32) / 256;
            //     layer.patchMember(i, member, mask);
            // }

            //
            // And this method is two orders of magnitude slower,
            // but it's the best way to update animations:
            //

            // for (let i = 0; i < size; i++)
            // {
            //     const member = layer.getMember(i);
            //     if (member.x.base)
            //     {
            //         member.x.base += delta * 0.1 + (i % 32) / 256;
            //     }
            //     else{
            //         member.x += delta * 0.1 + (i % 32) / 256;
            //     }
            //     layer.editMember(i, member);
            // }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] big forest ==========
class Example extends Phaser.Scene
{
    activePointer;
    scrollSpeed = 0;
    scrollSpeedMax = 8;
    scrollSpeedAccel = 0.25;
    scrollSpeedDecel = 0.5;
    gameWidth = 1280;
    gameHeight = 720;

    preload ()
    {
        this.load.atlas('big-forest', 'assets/atlas/big-forest.png', 'assets/atlas/big-forest.tp.json');
    }

    create ()
    {
        const rnd = new Phaser.Math.RandomDataGenerator('Big Forest');

        const gameWidth = this.gameWidth;
        const gameHeight = this.gameHeight;

        const worldWidth = gameWidth * 1000;

        const colorWhite = new Phaser.Display.Color(255, 255, 255);
        const colorSky = new Phaser.Display.Color(146, 211, 255);
        const colorDark = new Phaser.Display.Color(32, 0, 178);

        const GetColor = Phaser.Display.Color.GetColor;
        const Interpolate = Phaser.Display.Color.Interpolate.ColorWithColor;
        const Blend = (colorA, colorB, n) => {
            const color = Interpolate(colorA, colorB, 1, n);
            return GetColor(color.r, color.g, color.b);
        };

        // Create weather bands.
        const weather = [];
        const weatherCount = 256;
        for (let i = 0; i < weatherCount; i++)
        {
            // A Weather value is a measure of how overcast and rainy it is.
            weather.push(rnd.frac());
        }

        // Blur weather.
        for (let i = 0; i < weatherCount - 1; i++)
        {
            weather[i] = (weather[i] + weather[i + 1]) / 2;
        }
        // weather[0] = 1;
        // weather[1] = 0;
        // weather[2] = 1;
        // weather[3] = 0;

        // Helper function to get the weather at a given normalized position.
        const weatherAt = (n) => {
            // Interpolate between weather bands.
            n = Math.max(Math.min(n, 1), 0);
            const i = n * weatherCount;
            const i0 = Math.floor(i);
            const i1 = Math.ceil(i);
            const f = i - i0;
            return weather[i0] * (1 - f) + weather[i1] * f;
        };
        // const weatherAt = (n) => weather[Math.floor(n * weatherCount)];

        const layer = this.add.spriteGPULayer('big-forest', 1024 * 1024 * 1.5);

        // Create sky.
        layer.addMember({
            frame: 'Sky',
            x: gameWidth / 2,
            y: gameHeight / 2,
            scaleX: gameWidth / 200,
            scaleY: gameHeight / 150,
            scrollFactorX: 0,
            scrollFactorY: 0
        });

        // Create mountain row 1.
        {
            const depth = 100;
            const depthVariance = depth / 2;
            const size = 1;
            const sizeVariance = size * 0.2;
            const spacing = 200;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;
            const frames = ['Mountain1', 'Mountain2'];

            let x = 0;

            while (x < width)
            {
                const depthActual = depth + rnd.between(-depthVariance, depthVariance);
                const sizeActual = size + rnd.realInRange(-sizeVariance, sizeVariance);
                const spacingActual = spacing + rnd.between(-spacingVariance, spacingVariance);
                const flip = rnd.sign();
                const tint = Blend(colorWhite, colorDark, weatherAt(x / width));

                layer.addMember({
                    frame: rnd.pick(frames),
                    x: x,
                    y: gameHeight * 2 / 3 + rnd.between(0, 40),
                    scaleX: sizeActual * flip,
                    scaleY: sizeActual,
                    originY: 1,
                    scrollFactorX: 1 / depthActual,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                x += spacingActual;
            }
        }

        // Create mountain row 2.
        {
            const depth = 50;
            const depthVariance = depth / 2;
            const size = 2;
            const sizeVariance = size * 0.2;
            const spacing = 400;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;
            const frames = ['Mountain1', 'Mountain2'];

            let x = 0;

            while (x < width)
            {
                const depthActual = depth + rnd.between(-depthVariance, depthVariance);
                const sizeActual = size + rnd.realInRange(-sizeVariance, sizeVariance);
                const spacingActual = spacing + rnd.between(-spacingVariance, spacingVariance);
                const flip = rnd.sign();
                const tint = Blend(colorWhite, colorDark, weatherAt(x / width));

                layer.addMember({
                    frame: rnd.pick(frames),
                    x: x,
                    y: gameHeight * 2 / 3 + rnd.between(0, 40),
                    scaleX: sizeActual * flip,
                    scaleY: sizeActual,
                    originY: 1,
                    scrollFactorX: 1 / depthActual,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                x += spacingActual;
            }
        }

        // Add atmospheric perspective 1.
        {
            const width = worldWidth / weatherCount;

            const template = {
                frame: 'White2x2',
                scaleX: width / 2,
                scaleY: gameHeight / 6,
                originY: 1,
                scrollFactorX: 1 / 50
            };

            for (let i = 0; i < weatherCount; i++)
            {
                const weatherL = weatherAt(i / weatherCount);
                const weatherR = weatherAt(((i + 1) % weatherCount) / weatherCount);
                const colorL = Blend(colorSky, colorDark, weatherL);
                const colorR = Blend(colorSky, colorDark, weatherR);

                // Solid haze
                template.x = i * width;
                template.y = gameHeight;
                template.tintTopLeft = colorL;
                template.tintTopRight = colorR;
                template.tintBottomLeft = colorL;
                template.tintBottomRight = colorR;
                template.alphaTopLeft = 1;
                template.alphaTopRight = 1;

                layer.addMember(template);

                // Gradient haze
                template.y = gameHeight * 2 / 3;
                template.alphaTopLeft = 0;
                template.alphaTopRight = 0;

                layer.addMember(template);
            }
        }

        // Add clouds.
        const addClouds = (y, scale, depth, alphaMax) => {
            const frames = ['Cloud1', 'Cloud2', 'Cloud3'];
            const spacing = 10;
            const depthVariance = depth / 4;
            const width = worldWidth / depth;
            const duration = 40000;
            const durationVariance = duration / 4;
            const spinTime = 160000;
            const spinTimeVariance = spinTime / 2;

            const template = {
                x: {
                    ease: 'Linear',
                    amplitude: 200,
                    yoyo: false
                },
                rotation: {
                    base: 0,
                    ease: 'Linear',
                    yoyo: false
                },
                alpha: {
                    base: 0,
                    amplitude: 1,
                    ease: 'Quart'
                }
            };

            for (let i = 0; i < width; i += spacing)
            {
                const weatherHere = weatherAt(i / width);
                if (weatherHere <= rnd.realInRange(0.2, 0.8))
                {
                    continue;
                }

                const depthActual = depth + rnd.between(-depthVariance, depthVariance);
                const durationActual = duration + rnd.between(-durationVariance, durationVariance);
                const delay = rnd.between(0, durationActual);
                const scaleActual = scale + rnd.realInRange(-scale / 2, scale / 2);
                const tint = Blend(colorWhite, colorSky, weatherHere);

                template.frame = rnd.pick(frames);
                template.x.base = i - 200;
                template.x.duration = durationActual;
                template.x.delay = delay;
                template.y = y + rnd.between(-20, 20);
                template.scaleX = scaleActual * rnd.sign();
                template.scaleY = scaleActual;
                template.scrollFactorX = 1 / depthActual;
                template.rotation.amplitude = Math.PI * 2 * rnd.sign();
                template.rotation.duration = spinTime + rnd.between(-spinTimeVariance, spinTimeVariance);
                template.rotation.delay = rnd.between(0, template.rotation.duration);
                template.alpha.amplitude = weatherHere * alphaMax;
                template.alpha.duration = durationActual / 8;
                template.alpha.delay = delay;
                template.tintTopLeft = tint;
                template.tintTopRight = tint;
                template.tintBottomLeft = tint;
                template.tintBottomRight = tint;

                layer.addMember(template);
            }
        };

        addClouds(gameHeight / 2, 3, 40, 0.25);
        addClouds(gameHeight / 3, 4, 20, 0.75);
        addClouds(gameHeight / 4, 5, 10, 1);
        addClouds(0, 6, 5, 1);

        // Add atmospheric perspective 2.
        {
            const width = worldWidth / weatherCount;

            const template = {
                frame: 'White2x2',
                y: 0,
                scaleX: width / 2,
                scaleY: gameHeight / 3,
                scrollFactorX: 1 / 50,
                originY: 0,
                tintTopLeft: colorDark.color,
                tintTopRight: colorDark.color,
                tintBottomLeft: colorDark.color,
                tintBottomRight: colorDark.color,
                alphaBottomLeft: 0,
                alphaBottomRight: 0
            };

            for (let i = 0; i < weatherCount; i++)
            {
                // Gradient haze
                template.x = i * width;
                template.alphaTopLeft = weatherAt(i / weatherCount) * 0.5 + 0.5;
                template.alphaTopRight = weatherAt(((i + 1) % weatherCount) / weatherCount) * 0.5 + 0.5;

                layer.addMember(template);
            }
        }

        // Add lake sparkles.
        {
            const template = {
                frame: 'White2x2',
                scrollFactorX: 0,
                alpha: {
                    base: 0,
                    ease: 'Smoothstep.easeInOut',
                    duration: 2000
                }
            };

            const halfWidth = gameWidth / 2;

            for (let y = gameHeight * 2 / 3; y < gameHeight; y++)
            {
                const h = (y - gameHeight * 2 / 3) / (gameHeight / 3);

                template.alpha.amplitude = h;
                template.alpha.delay = y * 128;

                template.y = y;

                template.scaleX = rnd.between(64, 128);

                let deviation = Math.pow(rnd.frac(), 1 / 4) * rnd.sign();
                if (y % 2 === 0)
                {
                    template.alpha.amplitude *= 0.25;
                    template.tintTopLeft = colorDark.color;
                    template.tintTopRight = colorDark.color;
                    template.tintBottomLeft = colorDark.color;
                    template.tintBottomRight = colorDark.color;
                }
                else
                {
                    deviation = Math.pow(rnd.frac(), 4) * rnd.sign();

                    template.tintTopLeft = colorWhite.color;
                    template.tintTopRight = colorWhite.color;
                    template.tintBottomLeft = colorWhite.color;
                    template.tintBottomRight = colorWhite.color;
                }
                template.x = deviation * halfWidth + halfWidth;

                layer.addMember(template);
            }
        }

        const groundStrips = 8;

        const getGroundStripHeight = (x, strip) => {
            // x is the world coordinate.
            // strip is the strip of ground elements, dictating ground wave function.
            // Returns a height between 0 and 1.

            const phase = x + strip * 1000;

            return (Math.cos(phase / 64) * Math.sin(phase / 37)) * 0.5 + 0.5;
        };

        // Add trees.
        const addTree = (x, y, scale, depth, darkness, skipTrunk) => {
            // Trees are assembled from a stump, a number of trunk segments,
            // and a number of leaf layers.
            // X is in world coordinates, and will be modified by depth.

            if (skipTrunk === undefined)
            {
                skipTrunk = false;
            }

            const stumpFrames = ['Stump1', 'Stump2'];
            const trunkFrames = ['Trunk1', 'Trunk2', 'Trunk3', 'Trunk4'];
            const leafFrames = ['Leaves1', 'Leaves2'];
            const looseLeafFrames = ['LooseLeaves1', 'LooseLeaves2', 'LooseLeaves3'];

            const trunkCount = rnd.between(1, 4);
            const leafCount = rnd.between(2, 8);

            const stumpLength = 0;
            const trunkLength = 48 * scale;
            const leafLength = 12 * scale;
            const leafScatter = 32 * scale;

            let x1 = x;
            let y1 = y;
            let angle = 0;

            const tint = Blend(colorWhite, colorDark, darkness);
            let vec2 = new Phaser.Math.Vector2();

            if (!skipTrunk)
            {
                // Add stump.
                layer.addMember({
                    frame: rnd.pick(stumpFrames),
                    x: x1,
                    y: y1,
                    scaleX: scale * rnd.sign(),
                    scaleY: scale,
                    scrollFactorX: 1 / depth,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                vec2 = new Phaser.Math.Vector2(0, -stumpLength);
                vec2.rotate(angle);

                x1 += vec2.x;
                y1 += vec2.y;
                angle += rnd.realInRange(-0.2, 0.2);

                // Add trunk segments.
                for (let i = 0; i < trunkCount; i++)
                {
                    layer.addMember({
                        frame: rnd.pick(trunkFrames),
                        x: x1,
                        y: y1,
                        rotation: angle,
                        scaleX: scale * rnd.sign(),
                        scaleY: scale,
                        scrollFactorX: 1 / depth,
                        originY: 1,
                        tintTopLeft: tint,
                        tintTopRight: tint,
                        tintBottomLeft: tint,
                        tintBottomRight: tint
                    });

                    vec2.setTo(0, -trunkLength);
                    vec2.rotate(angle);

                    x1 += vec2.x;
                    y1 += vec2.y;
                    angle += rnd.realInRange(-0.2, 0.2);
                }
            }

            // Add leaf layers.
            const rotationTemplate = {
                ease: 'Smoothstep.easeInOut'
            };

            const xTemplate = {
                ease: 'Smoothstep.easeInOut'
            }

            let windSpeed = 1 + rnd.frac();

            for (let i = 0; i < leafCount; i++)
            {
                const duration = 5000 + rnd.between(-1500, 1500);
                const delay = rnd.between(0, duration);
                const offset = new Phaser.Math.Vector2(rnd.between(-leafLength, leafLength), 0);
                offset.rotate(angle);

                const leafScale = (0.5 + rnd.realInRange(0, 0.5)) * scale;

                xTemplate.base = x1 + offset.x;
                xTemplate.amplitude = windSpeed * 2;
                xTemplate.duration = duration;
                xTemplate.delay = delay;

                rotationTemplate.base = angle - rnd.realInRange(-0.2, 0.2);
                rotationTemplate.amplitude = windSpeed * 0.05;
                rotationTemplate.duration = duration;
                rotationTemplate.delay = xTemplate.delay - xTemplate.duration / 4;

                layer.addMember({
                    frame: rnd.pick(leafFrames),
                    x: xTemplate,
                    y: y1 + offset.y,
                    rotation: rotationTemplate,
                    scaleX: leafScale * rnd.sign(),
                    scaleY: leafScale,
                    scrollFactorX: 1 / depth,
                    originY: 1,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                // Advance to higher section.
                vec2.setTo(0, -leafLength);
                vec2.rotate(angle);

                x1 += vec2.x;
                y1 += vec2.y;
                angle += rnd.realInRange(-0.2, 0.2);

                windSpeed += rnd.frac();

                // Add loose leaves.
                const looseLeafCount = rnd.between(1, 3);

                for (let j = 0; j < looseLeafCount; j++)
                {
                    const offset2 = new Phaser.Math.Vector2(leafScatter, 0);
                    offset2.rotate(rnd.rotation());

                    const leafScale = (0.5 + rnd.realInRange(0, 0.5)) * scale;

                    xTemplate.base = x1 + offset.x + offset2.x;
                    xTemplate.amplitude = windSpeed * 2;
                    xTemplate.delay = delay + duration / 4;

                    rotationTemplate.base = angle - rnd.realInRange(-0.2, 0.2);
                    rotationTemplate.delay = xTemplate.delay;

                    layer.addMember({
                        frame: rnd.pick(looseLeafFrames),
                        x: xTemplate,
                        y: y1 + offset.y + offset2.y,
                        rotation: rotationTemplate,
                        scaleX: leafScale * rnd.sign(),
                        scaleY: leafScale,
                        scrollFactorX: 1 / depth,
                        tintTopLeft: tint,
                        tintTopRight: tint,
                        tintBottomLeft: tint,
                        tintBottomRight: tint
                    });
                }
            }
        };

        // Create background canopy.
        {
            const depth = 2;
            const spacing = 100;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = 0.5 + 0.5 * weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 12 * groundHeight,
                    1,
                    depth,
                    darkness,
                    true
                );
            }
        }

        // Create tree row 1.
        {
            const depth = 1.8;
            const spacing = 150;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = 0.5 + 0.5 * weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 24 * groundHeight,
                    1,
                    depth,
                    darkness
                );
            }
        }

        // Create tree row 2.
        {
            const depth = 1.6;
            const spacing = 250;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = 0.25 + 0.75 * weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 24 * groundHeight,
                    1.5 - rnd.realInRange(0, 0.5),
                    depth,
                    darkness
                );
            }
        }

        // Create tree row 3.
        {
            const depth = 1.4;
            const spacing = 400;
            const spacingVariance = spacing / 2;
            const width = worldWidth / depth;

            for (let x = 0; x < width; x += spacing)
            {
                const xActual = x + rnd.between(-spacingVariance, spacingVariance);
                const darkness = weatherAt(xActual / width);

                const worldX = xActual / depth;
                let groundHeight = 0;
                for (let strip = 0; strip <= groundStrips; strip++)
                {
                    groundHeight += getGroundStripHeight(worldX, strip);
                }

                addTree(
                    xActual,
                    gameHeight - 24 * groundHeight,
                    2 - rnd.realInRange(0, 0.5),
                    depth,
                    darkness
                );
            }
        }

        // Add ground.

        const addGround = (strip) => {
            const depth = strip * 0.04;
            const scaleFactor = 1 / (1 + depth);
            const groundSize = 24;
            const spacing = groundSize * scaleFactor;
            const frames = ['Ground1', 'Ground2', 'Ground3', 'Ground4'];

            const grassFrames = ['Grass1', 'Grass2', 'Grass3', 'Grass4', 'Grass5'];
            const detailFrames = ['Detail1', 'Detail2', 'Detail3', 'Detail4'];

            let lastHeight = 0;
            for (let s = 0; s <= strip; s++)
            {
                lastHeight += getGroundStripHeight(0, s);
            }

            const rotationTemplate = {
                ease: 'Smoothstep.easeInOut',
                amplitude: 0.2
            };

            const width = worldWidth * scaleFactor;

            for (let i = 0; i < width; i += spacing)
            {
                let height = 0;
                for (let s = 0; s <= strip; s++)
                {
                    height += getGroundStripHeight(i, s);
                }
                const heightDelta = lastHeight - height;
                const angle = Math.atan2(heightDelta, 1);
                const cosine = Math.cos(angle);
                const sine = Math.sin(angle);

                const weatherHere = weatherAt(i / width);
                const tint = Blend(colorWhite, colorDark, weatherHere);

                const y = gameHeight - groundSize * (height - 1);

                // Add grass.
                rotationTemplate.base = angle - rnd.realInRange(-0.1, 0.1);
                rotationTemplate.duration = 1000 + rnd.between(-500, 500);
                rotationTemplate.delay = rnd.between(0, rotationTemplate.duration);

                let rise = rnd.between(0, 8);
                let slide = rnd.between(-4, 4);

                layer.addMember({
                    frame: rnd.pick(grassFrames),
                    x: i + cosine * rise + sine * rise,
                    y: y + sine * slide - cosine * slide,
                    rotation: rotationTemplate,
                    scaleX: 2 * scaleFactor * rnd.sign(),
                    scaleY: 2 * scaleFactor,
                    originY: 1,
                    scrollFactorX: scaleFactor,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                // Add ground.
                layer.addMember({
                    frame: rnd.pick(frames),
                    x: i,
                    y: y,
                    rotation: angle,
                    scaleX: 2 * scaleFactor * rnd.sign(),
                    scaleY: 2 * scaleFactor,
                    scrollFactorX: scaleFactor,
                    tintTopLeft: tint,
                    tintTopRight: tint,
                    tintBottomLeft: tint,
                    tintBottomRight: tint
                });

                // Add detail.
                if (rnd.frac() < 0.1)
                {
                    rise = rnd.between(-4, 4);
                    slide = rnd.between(-4, 4);
    
                    layer.addMember({
                        frame: rnd.pick(detailFrames),
                        x: i + cosine * rise + sine * rise,
                        y: y + sine * slide - cosine * slide,
                        rotation: angle + rnd.realInRange(-0.3, 0.3),
                        scaleX: 2 * scaleFactor * rnd.sign(),
                        scaleY: 2 * scaleFactor,
                        scrollFactorX: scaleFactor,
                        tintTopLeft: tint,
                        tintTopRight: tint,
                        tintBottomLeft: tint,
                        tintBottomRight: tint
                    });
                }

                lastHeight = height;
            }
        };

        for (let strip = groundStrips; strip >= 0; strip--)
        {
            addGround(strip);
        }

        // Add rain and pollen.
        {
            const length = 256;
            const yRepeats = 4;

            const templateRain = {
                frame: 'White2x2',
                x: {
                    ease: 'Linear',
                    yoyo: false
                },
                y: {
                    ease: 'Linear',
                    yoyo: false
                },
                alphaTopLeft: 0,
                alphaBottomLeft: 0,
                alpha: 0.1
            };

            const templatePollen = {
                frame: 'White2x2',
                x: {
                    ease: 'Linear',
                    yoyo: false
                },
                y: {
                    ease: 'Linear',
                    yoyo: false
                },
                rotation: {
                    ease: 'Linear',
                    yoyo: false
                },
                tintTopLeft: 0xffffaa,
                tintTopRight: 0xffffaa,
                tintBottomLeft: 0xffffaa,
                tintBottomRight: 0xffffaa,
                alpha: {
                    base: 0,
                    ease: 'Smoothstep.easeInOut'
                }
            };

            for (let i = 0; i < worldWidth; i += 2)
            {
                const chanceOfRaindrop = weatherAt(i / worldWidth) - 0.5;
                const chanceOfPollen = (1 - weatherAt(i / worldWidth)) - 0.5;
                if (rnd.frac() < chanceOfRaindrop)
                {
                    const closeness = 0.5 + rnd.frac();
                    const duration = 1000 - 500 * closeness;
                    const delay = rnd.between(0, duration);
                    const angle = Math.PI * 11 / 24 + rnd.realInRange(-0.1, 0.1);

                    const y = gameHeight + 256;
                    const x = y / Math.sin(angle);

                    templateRain.x.base = i - 300;
                    templateRain.x.amplitude = x * Math.cos(angle) * yRepeats;
                    templateRain.x.duration = duration * yRepeats;
                    templateRain.x.delay = delay;

                    templateRain.y.base = -128;
                    templateRain.y.amplitude = y;
                    templateRain.y.duration = duration;
                    templateRain.y.delay = delay;

                    templateRain.rotation = angle;

                    templateRain.scaleX = length * closeness;
                    templateRain.scaleY = closeness;

                    layer.addMember(templateRain);
                }
                else if (rnd.frac() < chanceOfPollen)
                {
                    const duration = rnd.between(10000, 20000);
                    const delay = rnd.between(0, duration);

                    templatePollen.x.base = i - 300;
                    templatePollen.x.amplitude = rnd.between(200, 600);
                    templatePollen.x.duration = duration;
                    templatePollen.x.delay = delay;

                    templatePollen.y.base = gameHeight - Math.pow(rnd.frac(), 2) * 300;
                    templatePollen.y.amplitude = -rnd.between(50, 150);
                    templatePollen.y.duration = duration;
                    templatePollen.y.delay = delay;

                    templatePollen.originX = rnd.between(1, 8);

                    templatePollen.rotation.base = rnd.realInRange(0, Math.PI * 2);
                    templatePollen.rotation.amplitude = Math.PI * 2 * rnd.sign();
                    templatePollen.rotation.duration = rnd.between(4000, 10000);

                    templatePollen.scaleX = rnd.realInRange(1, 2);
                    templatePollen.scaleY = templatePollen.scaleX;

                    templatePollen.alpha.amplitude = rnd.realInRange(0.1, 0.5);
                    templatePollen.alpha.duration = duration / 2;
                    templatePollen.alpha.delay = delay;

                    layer.addMember(templatePollen);
                }
            }
        }

        //
        // Add input handling.
        //

        this.add.text(gameWidth / 2, 16, layer.memberCount + ' sprites in 1 object. Press left and right sides to scroll').setOrigin(0.5, 0);

        this.input.on('pointerdown', (pointer) => {
            this.activePointer = pointer;
        });

        this.input.on('pointerup', (pointer) => {
            if (this.activePointer === pointer)
            {
                this.activePointer = null;
            }
        });

        this.input.on('pointerupoutside', (pointer) => {
            if (this.activePointer === pointer)
            {
                this.activePointer = null;
            }
        });
    }

    update (time, delta)
    {
        const cam = this.cameras.main;
        // cam.setScroll(cam.scrollX + delta / 32, 0);

        let scrollInput = false;
        if (this.activePointer)
        {
            const pointer = this.activePointer;
            if (pointer.x < this.gameWidth / 3)
            {
                this.scrollSpeed = Math.max(this.scrollSpeed - this.scrollSpeedAccel, -this.scrollSpeedMax);
                scrollInput = true;
            }
            else if (pointer.x > this.gameWidth * 2 / 3)
            {
                this.scrollSpeed = Math.min(this.scrollSpeed + this.scrollSpeedAccel, this.scrollSpeedMax);
                scrollInput = true;
            }
        }
        
        if (!scrollInput)
        {
            // Slow down.
            this.scrollSpeed = Math.max(Math.abs(this.scrollSpeed) - this.scrollSpeedDecel, 0) * Math.sign(this.scrollSpeed);
        }

        cam.setScroll(cam.scrollX + this.scrollSpeed, 0);

        // Prevent camera from scrolling off the edge.
        if (cam.scrollX < 0)
        {
            cam.setScroll(0, 0);
            this.scrollSpeed = 0;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#808080',
    // pixelArt: true
    smoothPixelArt: true
};

const game = new Phaser.Game(config);

console.log(game);


// ========== [game objects > sprite gpu layer] bunny dance ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const bunny = this.add.image(250, 300, 'bunny');

        const count = 1024;

        const layer = this.add.spriteGPULayer('bunny', 1 + count);

        const template = {
            x: {
                base: 550,
                ease: 'Linear',
                amplitude: -100,
                duration: 500
            },
            y: {
                base: 450,
                ease: 'Quad.easeOut',
                amplitude: -100,
                duration: 250
            },
            rotation: {
                base: -0.25,
                ease: 'Linear',
                amplitude: 0.5,
                duration: 500
            },
            scaleX: {
                base: 1.1,
                ease: 'Cubic.easeOut',
                amplitude: -0.1,
                duration: 250
            },
            scaleY: {
                base: 0.8,
                ease: 'Cubic.easeOut',
                amplitude: 0.2,
                duration: 250
            },
            originY: 1,
            tintBlend: {
                base: 1,
                ease: 'Quad.easeOut',
                amplitude: -1,
                duration: 500,
                delay: -250
            },
            tintTopLeft: 0xff0000,
            tintBottomLeft: 0x00ff00,
            tintTopRight: 0x0000ff,
            alphaBottomLeft: 0,
            alphaBottomRight: 0,
        };

        layer.addMember(template);

        for (let i = 0; i < count; i++)
        {
            const phase = Math.random() * 1000;

            template.x.base = Math.random() * 800;
            template.y.base = 600 - Math.random() * 100;
            template.x.delay = phase;
            template.y.delay = phase;
            template.rotation.delay = phase;
            template.scaleX.delay = phase;
            template.scaleY.delay = phase;
            template.tintBlend.delay = phase - 250;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] create sprites incrementally ==========
class Example extends Phaser.Scene
{
    colors;
    spriteGPULayer;

    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    create ()
    {
        this.colors = Phaser.Display.Color.HSVColorWheel();

        const layer = this.add.spriteGPULayer('sprite', 0);
        this.spriteGPULayer = layer;

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        // const count = 65536;
        // const count = 131072;
        // const count = 262144;
        // const count = 250000;
        const count = 1_000_000;
        // const count = 524288;

        this.add.image(512, 384, 'logo');

        const text = this.add.text(100, 16, `Sprites: 0`, { font: '16px Courier', fill: '#ffffff' });

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        this.input.on('pointerdown', () => {

            layer.resize(layer.size + count);

            text.setText(`Sprites: ${format(layer.size)}`);

            console.log(layer.size);

        });
    }

    update ()
    {
        const layer = this.spriteGPULayer;

        if (layer.memberCount < layer.size)
        {
            const colors = this.colors;
            const template = {
                x: {
                    ease: 'Linear',
                },
                y: {
                    ease: 'Sine.easeInOut',
                },
                rotation: {
                    ease: 'Linear',
                    amplitude: 3,
                    duration: 500
                },
                // alpha: 0.25,
                tintBlend: {
                    base: 1,
                    ease: 'Linear'
                },
                scaleX: 0.1,
                scaleY: 0.1,
            };

            // The layer can upload smaller segments of the buffer to the GPU,
            // which have the size `bufferUpdateSegmentSize`.
            const len = Math.min(
                layer.memberCount + layer.bufferUpdateSegmentSize,
                layer.size
            );

            console.log('updating', layer.memberCount, 'to', len);

            for (let i = layer.memberCount; i < len; i++)
            {
                template.x.base = Phaser.Math.Between(0, 1024);
                template.x.amplitude = Phaser.Math.Between(-600, 600);
                template.x.duration = Phaser.Math.Between(500, 1000);

                template.y.base = Phaser.Math.Between(256, 512);
                template.y.amplitude = Phaser.Math.Between(-250, 250);
                template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

                template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

                template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
                template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

                layer.addMember(template);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] dynamic particle source ==========
class Example extends Phaser.Scene
{
    smoke;
    rate = 16;
    lifespan = 2048;
    count = this.rate * this.lifespan / 16;
    currentMemberIndex = 0;
    currentSwirl = 0;
    emitNewMembers;
    lastPosition = new Phaser.Math.Vector2();
    swirliness = 4;

    preload ()
    {
        this.load.image('smoke0', 'assets/particles/smoke0.png');
    }

    create ()
    {
        this.smoke = this.add.spriteGPULayer('smoke0', this.count);

        // Prepopulate the layer with invisible members.
        let template = {
            alpha: 0
        };

        for (let i = 0; i < this.count; i++)
        {
            this.smoke.addMember(template);
        }

        // Prepare a template for the members.
        template = {
            x: {
                ease: 'Circ.easeInOut',
                yoyo: true
            },
            y: {
                gravityFactor: -0.05,
                duration: this.lifespan,
                ease: 'Gravity'
            },
            rotation: {
                duration: this.lifespan,
                ease: 'Smoothstep.easeOut',
            },
            scaleX: {
                // base: 0.2,
                // amplitude: 0.4,
                base: 0.05,
                amplitude: 0.1,
                duration: this.lifespan,
                ease: 'Smoothstep.easeOut'
            },
            scaleY: {
                // base: 0.2,
                // amplitude: 0.4,
                base: 0.05,
                amplitude: 0.1,
                duration: this.lifespan,
                ease: 'Smoothstep.easeOut'
            },
            alpha: {
                base: 0.1,
                amplitude: -0.1,
                duration: this.lifespan,
                ease: 'Smoothstep.easeInOut'
            }
        };

        this.emitNewMembers = () => {
            const pointerX = this.input.activePointer.x;
            const pointerY = this.input.activePointer.y;
            const currentPosition = new Phaser.Math.Vector2(pointerX, pointerY);
            const rate = this.rate;

            for (let i = 0; i < rate; i++)
            {
                const pos = Phaser.Math.LinearXY(
                    this.lastPosition,
                    currentPosition,
                    i / rate
                );
                this.currentMemberIndex = Phaser.Math.Wrap(
                    this.currentMemberIndex - 1,
                    0,
                    this.count
                );
                this.currentSwirl += (Math.random() - 0.5) * 0.5;

                template.x.base = pos.x;
                template.x.amplitude = Math.cos(this.currentSwirl) * this.swirliness * 2;
                template.x.duration = this.lifespan * (1 - 0.5 * Math.random());
                template.x.delay = this.lifespan * 0.5 * Math.random();
                template.y.base = pos.y;
                // template.y.velocity = -64;
                // template.y.velocity = -64 + 16 * Math.random();
                template.y.velocity = -64 + this.swirliness * Math.sin(this.currentSwirl);
                template.rotation.base = Math.random() * Phaser.Math.PI2;
                template.rotation.amplitude = template.rotation.base + Math.random() - 0.5;

                this.smoke.editMember(this.currentMemberIndex, template);
            }

            this.lastPosition.set(pointerX, pointerY);
        };
    }

    update ()
    {
        this.emitNewMembers();
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] easing types ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const layer = this.add.spriteGPULayer('bunny', 7);

        const template = {
            x: {
                base: 100,
                amplitude: 600,
                duration: 1000
            },
            scaleX: 0.2,
            scaleY: 0.2
        };

        template.x.ease = 'Linear';
        template.y = 100;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Linear').setDepth(-1);

        template.x.ease = 'Quad.easeInOut';
        template.y = 150;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Quad.easeInOut').setDepth(-1);

        template.x.ease = 'Smoothstep.easeInOut';
        template.y = 200;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Smoothstep.easeInOut').setDepth(-1);

        template.x.ease = 'Quad.easeIn';
        template.y = 300;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Quad.easeIn').setDepth(-1);

        template.x.ease = 'Smoothstep.easeIn';
        template.y = 350;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Smoothstep.easeIn').setDepth(-1);

        template.x.ease = 'Quad.easeOut';
        template.y = 450;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Quad.easeOut').setDepth(-1);

        template.x.ease = 'Smoothstep.easeOut';
        template.y = 500;
        layer.addMember(template);
        this.add.text(template.x.base, template.y, 'Smoothstep.easeOut').setDepth(-1);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] frame animation data ==========
class Example extends Phaser.Scene
{
    spriteGPULayer;

    preload ()
    {
        this.load.path = 'assets/animations/aseprite/';

        this.load.aseprite('paladin', 'paladin.png', 'paladin.json');
    }

    create ()
    {
        const tags = this.anims.createFromAseprite('paladin');

        const size = this.renderer.height + 128;

        this.spriteGPULayer = this.add.spriteGPULayer('paladin', size);
        const spriteGPULayer = this.spriteGPULayer;

        // Generate animation data in the layer:
        spriteGPULayer.setAnimations(tags);

        // Create a data template.
        const abSize = spriteGPULayer.getDataByteSize(); // Or 168, at time of coding.
        const ab = new ArrayBuffer(abSize);
        const u32 = new Uint32Array(ab);
        const f32 = new Float32Array(ab);


        // Set non-zero template properties.

        // Scale X
        f32[12] = 1;

        // Scale Y
        f32[16] = 1;

        // Alpha
        f32[20] = 1;

        // Frame index animation ease and delay
        f32[27] = spriteGPULayer.EASE.Linear;
        // Note: the delay is added to the ease as `delay / duration`, but here it's 0.

        // VERY IMPORTANT: Enable the ease type.
        spriteGPULayer.setAnimationEnabled('Linear', true);

        // Tint blend (enables tinting)
        f32[28] = 1;

        // Tint+alpha bottom-left, top-left, bottom-right, top-right
        u32[32] = 0xffffffff;
        u32[33] = 0xffffffff;
        u32[34] = 0xffffffff;
        u32[35] = 0xffffffff;

        // Origin X
        f32[36] = 0.5;

        // Origin Y
        f32[37] = 0.5;

        // Scroll factor X
        f32[40] = 1;

        // Scroll factor Y
        f32[41] = 1;

        // Alternatively, set the entire template from an array:
        /*
        f32.set([
            0, 0, 0, 0, // position X
            0, 0, 0, 0, // position Y
            0, 0, 0, 0, // rotation
            1, 0, 0, 0, // scale X
            1, 0, 0, 0, // scale Y
            1, 0, 0, 0, // alpha
            0, 0, 0, spriteGPULayer.EASE.Linear, // frame index
            1, 0, 0, 0, // tint blend
            0, 0, 0, 0, // tint bottom-left, top-left, bottom-right, top-right
            0.5, 0.5, 0, 0, // origin X, Y, tintMode, creationTime
            1, 1 // scroll factor X, Y
        ]);
        // Set the tint colors as Uint32Array, because float32 doesn't support these values.
        u32[32] = 0xffffffff;
        u32[33] = 0xffffffff;
        u32[34] = 0xffffffff;
        u32[35] = 0xffffffff;
        */


        // Populate the scene.
        for (let y = 0; y < size; y++)
        {
            const anim = Phaser.Utils.Array.GetRandom(tags);
            const animData = spriteGPULayer.animationDataNames[anim.key];

            // Frame index animation: [base, amplitude, duration] = [index, frameCount, duration]
            f32[24] = animData.index;
            f32[25] = animData.frameCount;
            f32[26] = animData.duration;
            // Note: set duration to negative to enable yoyo.

            // X
            f32[0] = Math.random() * this.renderer.width;

            // Y
            f32[4] = y;

            spriteGPULayer.addData(f32);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] gpu animated sprites ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('sprites', 'assets/atlas/tp3test.png', 'assets/atlas/tp3test.json');
    }

    create ()
    {
        const count = 1024;

        const animConfig = {
            key: 'duoAnim',
            frames: [
                {
                    key: 'sprites',
                    frame: 'asuna_by_vali233.png'
                },
                {
                    key: 'sprites',
                    frame: 'kirito_by_vali233.png'
                }
            ],
            frameRate: 2
        };
        const anim = this.anims.create(animConfig);

        const layer = this.add.spriteGPULayer('sprites', count);

        layer.setAnimations([anim]);

        console.log(layer);

        const template = {
            // Animation can be set as a key...
            // animation: 'duoAnim',

            // ... or as a MemberAnimation.
            animation: {
                base: 'duoAnim',
                duration: 1000,
                delay: 0
            },

            x: {
                base: 0,
                ease: 'Linear',
                amplitude: -100,
                duration: 500
            },
            y: {
                base: 0,
                ease: 'Quad.easeOut',
                amplitude: -100,
                duration: 250
            },
            rotation: {
                base: -0.25,
                ease: 'Linear',
                amplitude: 0.5,
                duration: 500
            },
            scaleX: {
                base: 1.1,
                ease: 'Cubic.easeOut',
                amplitude: -0.1,
                duration: 250
            },
            scaleY: {
                base: 0.8,
                ease: 'Cubic.easeOut',
                amplitude: 0.2,
                duration: 250
            },
            originY: 1
        };

        for (let i = 0; i < count; i++)
        {
            const phase = Math.random() * 1000;

            template.animation.delay = phase;
            template.x.base = Math.random() * 800 + 50;
            template.y.base = 600 - Math.random() * 300;
            template.x.delay = phase;
            template.y.delay = phase;
            template.rotation.delay = phase;
            template.scaleX.delay = phase;
            template.scaleY.delay = phase;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] gpu animated spritesheet from atlas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.path = 'assets/atlas/trimsheet/';
        this.load.atlas('testanims', 'trimsheet.png', 'trimsheet.json');
    }

    create ()
    {
        const count = 1024 * 4; // Try a million!
        const b2 = this.textures.addSpriteSheetFromAtlas(
            'bubble2',
            {
                atlas: 'testanims',
                frame: 'bubble',
                frameWidth: 34,
                frameHeight: 68
            }
        );
        const config4 = {
            key: 'bobble2',
            frames: this.anims.generateFrameNumbers('bubble2', { start: 0, end: 6 }),
            frameRate: 10
        };
        const bobble2Anim = this.anims.create(config4);

        const layer = this.add.spriteGPULayer('testanims', count);

        layer.setAnimations([bobble2Anim]);

        console.log(layer);

        const template = {
            animation: {
                base: 'bobble2',
                duration: 500,
                delay: 0
            },
            x: {
                base: -100,
                ease: 'Linear',
                amplitude: 1100,
                duration: 15000,
                yoyo: false
            }
        };

        for (let i = 0; i < count; i++)
        {
            template.animation.delay = Math.random() * 500;
            template.x.duration = (Math.random() * 10000 + 10000) / ((count + i) / (count * 2));
            template.x.delay = Math.random() * 30000;
            template.y = 50 + 550 * i / count;
            template.scaleX = (count + i) / (count * 2);
            template.scaleY = template.scaleX;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] gpu sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    createGPULayer (gpuLayer, count, colors)
    {
        if (gpuLayer.memberCount + count > gpuLayer.size)
        {
            gpuLayer.resize(gpuLayer.size + count);
        }

        const template = {
            x: {
                ease: 'Linear',
            },
            y: {
                ease: 'Sine.easeInOut',
            },
            rotation: {
                ease: 'Linear',
                amplitude: 3,
                duration: 500
            },
            // alpha: 0.25,
            tintBlend: {
                base: 1,
                ease: 'Linear'
            }
        };

        for (let i = 0; i < count; i++)
        {
            template.x.base = Phaser.Math.Between(0, 1024);
            template.x.amplitude = Phaser.Math.Between(-600, 600);
            template.x.duration = Phaser.Math.Between(500, 1000);

            template.y.base = Phaser.Math.Between(256, 512);
            template.y.amplitude = Phaser.Math.Between(-250, 250);
            template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

            template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

            template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
            template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

            gpuLayer.addMember(template);
        }
    }

    create ()
    {
        const colors = Phaser.Display.Color.HSVColorWheel();

        const layers = [];

        for (let i = 1; i <= 16; i++)
        {
            // layers.push(this.add.spriteGPULayer(`pixel${i}`));
            layers.push(this.add.spriteGPULayer(`sprite`, 0));
        }

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        // const count = 65536;
        // const count = 131072;
        // const count = 262144;
        const count = 250000;
        // const count = 524288;
        // const count = 524288;

        let c = 0;
        
        // this.createGPULayer(layers[0], count, colors);
        // let total = count;

        let total = 0;

        this.add.image(512, 384, 'logo');

        const text = this.add.text(100, 16, `Sprites: 0`, { font: '16px Courier', fill: '#ffffff' });

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        this.input.on('pointerdown', () => {

            this.createGPULayer(layers[c], count, colors);

            c++;
            c %= layers.length;
            total += count;

            text.setText(`Sprites: ${format(total)}`);

            console.log(total);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] insert members ==========
class Example extends Phaser.Scene
{
    spriteGPULayer;
    xSpacing = 32;
    ySpacing = 16;
    nextCameraY = 0;

    preload ()
    {
        this.load.image('crate32', 'assets/sprites/crate32.png');
    }

    create ()
    {
        this.spriteGPULayer = this.add.spriteGPULayer(
            'crate32',
            (1 + this.renderer.width / this.xSpacing) * (2 + this.renderer.height / this.ySpacing)
        );

        for (let y = this.renderer.height + 16; y > -16; y -= this.ySpacing)
        {
            this.createCrateRow(y);
        }

        this.cameras.main.filters.internal.addTiltShift();
    }

    update ()
    {
        this.cameras.main.scrollY -= 1;
        if (this.cameras.main.scrollY < this.nextCameraY)
        {
            this.nextCameraY = this.cameras.main.scrollY - this.ySpacing;
            this.createCrateRow(this.nextCameraY);
        }
    }

    createCrateRow (y)
    {
        for (
            let x = 0;
            x < this.renderer.width + this.xSpacing;
            x += this.xSpacing
        )
        {
            // Ordinarily, we wouldn't want to create new objects for every member.
            // It's more efficient to reuse a single object and update its properties,
            // or use raw data and update the buffer directly.
            // This example is for illustrative purposes only.
            const memberConfig = {
                x: x + Math.random() * 4,
                y: y + Math.random() * 16,
                rotation: (Math.random() - 0.5) * 0.2,
                scaleX: 1 + Math.random() * 0.5,
                scaleY: 1 + Math.random() * 0.5,
                tintTopRight: 0xaabbcc,
                tintBottomLeft: 0xaabbcc,
                tintBottomRight: 0x778899
            };
            this.spriteGPULayer.insertMembers(0, memberConfig);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] layer lighting ==========
class Example extends Phaser.Scene
{
    preload ()
    {
      this.load.image('spider', [ 'assets/normal-maps/spider.png', 'assets/normal-maps/spider_n.png' ]);
      this.load.image('stones', [ 'assets/normal-maps/stones.png', 'assets/normal-maps/stones_n.png' ]);
    }

    create ()
    {
        this.lights.enable();
        const light1 = this.lights.addLight(-1000, -300, 3000, 0x8844bb, 1);
        const light2 = this.lights.addLight(500, -1000, 3000, 0x888888, 1);
        const light3 = this.lights.addLight(1800, -300, 3000, 0x44ff44, 1);

        const subLight1 = this.lights.addLight(400, 1600, 2000, 0xffbb88, 3);
        const subLight2 = this.lights.addLight(400, 800, 600, 0xffbb88, 3);
        subLight2.setZNormal(0.5);

        this.mouseLight = this.lights.addLight(0,0, 256, 0xbbbbff, 3).setZNormal(0.5);

        const background = this.add.tileSprite(400, 300, 1200, 1200, 'stones').setLighting(true);

        const count = 1024 * 8;

        const layer = this.add.spriteGPULayer('spider', count).setLighting(true);

        console.log(layer);

        const template = {
            x: {
                base: -100,
                ease: 'Linear',
                amplitude: 1100,
                duration: 15000,
                yoyo: false
            },
            y: {
                ease: 'Linear',
                yoyo: false
            },
            rotation: {
                ease: 'Smoothstep.easeInOut'
            }
        };

        const centerX = 400;
        const centerY = 300;
        const radius = Math.sqrt(900 * 900 + 700 * 700);

        for (let i = 0; i < count; i++)
        {
            const angle1 = Math.random() * Math.PI * 2;
            const angle2 = angle1 + (Math.random() + 0.5) * Math.PI;

            const startX = centerX + Math.cos(angle1) * radius;
            const startY = centerY + Math.sin(angle1) * radius;
            const endX = centerX + Math.cos(angle2) * radius;
            const endY = centerX + Math.sin(angle2) * radius;
            const dx = endX - startX;
            const dy = endY - startY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const velocity = 20 + Math.random() * 6;
            const duration = 1000 * distance / velocity;

            template.x.base = startX;
            template.x.amplitude = dx;
            template.x.duration = duration;
            template.x.delay = Math.random() * duration;

            template.y.base = startY;
            template.y.amplitude = dy;
            template.y.duration = duration;
            template.y.delay = template.x.delay;

            // Sprites face DOWN, which is a quarter turn above standard.
            template.rotation.base = Math.atan2(dy, dx) - 0.1 - Math.PI / 2;
            template.rotation.amplitude = 0.2;
            template.rotation.duration = 160 + Math.random() * 80;

            template.scaleX = 0.03 + Math.random() * Math.random() * 0.1;
            template.scaleY = template.scaleX;

            layer.addMember(template);
        }
    }

    update (time, delta)
    {
        const camera = this.cameras.main;

        camera.setScroll(
            100 * Math.sin(time / 1000),
            100 * Math.cos((time + 3456) / 1200)
        );
        camera.setRotation(time / 10000);
        camera.setZoom(1 + 0.2 * (Math.sin(time / 1234) + 1));

        const vec = camera.getWorldPoint(this.input.mousePointer.x, this.input.mousePointer.y);
        this.mouseLight.x = vec.x;
        this.mouseLight.y = vec.y;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080',
    render:
    {
        selfShadow: true
    }
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] multiple frames from texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('sprites', 'assets/atlas/tp3test.png', 'assets/atlas/tp3test.json');
    }

    create ()
    {
        const count = 1024;

        const layer = this.add.spriteGPULayer('sprites', 1 + count);
        console.log(layer);

        const template = {
            frame: 'bunny.png',
            x: {
                base: 550,
                ease: 'Linear',
                amplitude: -100,
                duration: 500
            },
            y: {
                base: 450,
                ease: 'Quad.easeOut',
                amplitude: -100,
                duration: 250
            },
            rotation: {
                base: -0.25,
                ease: 'Linear',
                amplitude: 0.5,
                duration: 500
            },
            scaleX: {
                base: 1.1,
                ease: 'Cubic.easeOut',
                amplitude: -0.1,
                duration: 250
            },
            scaleY: {
                base: 0.8,
                ease: 'Cubic.easeOut',
                amplitude: 0.2,
                duration: 250
            },
            originY: 1
        };

        layer.addMember(template);

        const frameNames = layer.texture.getFrameNames();

        for (let i = 0; i < count; i++)
        {
            const phase = Math.random() * 1000;

            template.frame = Phaser.Utils.Array.GetRandom(frameNames);
            template.x.base = Math.random() * 800;
            template.y.base = 600 - Math.random() * 100;
            template.x.delay = phase;
            template.y.delay = phase;
            template.rotation.delay = phase;
            template.scaleX.delay = phase;
            template.scaleY.delay = phase;

            layer.addMember(template);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    backgroundColor: '#808080'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] particle fountain ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('sparkle1', 'assets/particles/sparkle1.png');
    }

    create ()
    {
        const pop = 1024 * 8;
        const layer = this.add.spriteGPULayer('sparkle1', pop);

        console.log(layer);

        layer.setBlendMode(Phaser.BlendModes.ADD);

        const template = {
            x: {
                base: 400,
                ease: 'Linear',
                yoyo: false
            },
            y: {
                base: 500,
                ease: 'Gravity',
                yoyo: false
            },
            alpha: {
                base: 1,
                amplitude: -1,
                ease: 'Quad.easeInOut',
                yoyo: false
            },
            rotation: {
                ease: 'Linear',
                yoyo: false
            },
            tintTopLeft: 0x5080ff,
            tintTopRight: 0x5080ff,
            tintBottomLeft: 0x5080ff,
            tintBottomRight: 0x5080ff
        };

        const drift = 1000000 / pop;
        const bursts = 16;
        for (let j = 0; j < bursts; j++)
        {
            let a = -Math.random() * Math.PI;
            let b = Math.random() * Math.PI;
            let delayBase = Math.random() * 1000;

            for (let i = 0; i < pop / bursts; i++)
            {
                const duration = Math.random() * 1000 + 1000;
                const delay = i * 1000 / (pop / bursts) + delayBase;

                a += (Math.random() * 2 - 1) / drift;
                b += (Math.random() * 2 - 1) / drift;

                let x = Math.cos(a) * Math.cos(b);
                let y = Math.sin(a);

                template.x.amplitude = x * 500 - Math.random() * 100;
                template.x.duration = duration;
                template.x.delay = delay;

                template.y.velocity = y * 800 - Math.random() * 100;
                template.y.duration = duration;
                template.y.delay = delay;

                template.alpha.duration = duration;
                template.alpha.delay = delay;

                template.rotation.base = Math.random() * Math.PI * 2;
                template.rotation.amplitude = Math.random() * 6 - 3;
                template.rotation.duration = duration;
                template.rotation.delay = delay;

                template.scaleX = 0.1 * Math.random() + 0.02;
                template.scaleY = template.scaleX;

                layer.addMember(template);
            }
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


// ========== [game objects > sprite gpu layer] pixel sprites 1 million ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('swatch', 'assets/swatches/colormap.png');
    }

    create ()
    {
        const texture = this.textures.get('swatch');
        const textureBase = texture.get();
        const width = textureBase.width;
        const height = textureBase.height;
        for (let y = 0; y < height; y++)
        {
            for (let x = 0; x < width; x++)
            {
                // Create a frame for each pixel in the texture
                texture.add(`${x + y * width}`, 0, x, y, 1, 1);
            }
        }

        const caption = this.add.text(10, 10, '1,000,000 Sprites (1 per pixel)', { font: '16px Courier', fill: '#ffffff' }).setDepth(1);

        const layer = this.add.spriteGPULayer('swatch', 1000000);

        const template = {
            alpha:
            {
                base: 1,
                amplitude: -1,
                ease: 'Quad.easeInOut',
                duration: 1000
            },
            originX: 0.5,
            originY: 0.5
        };

        // Create a coarse grid of cells with noise values.
        const grid = [];
        for (let x = 0; x < 10; x++)
        {
            grid[x] = [];
            for (let y = 0; y < 10; y++)
            {
                grid[x][y] = Math.random();
            }
        }

        for (let y = 0; y < 1000; y++)
        {
            for (let x = 0; x < 1000; x++)
            {
                // Get a weighted average of the noise value at this point.
                const x0 = Math.floor(x / 100);
                const x1 = Math.ceil(x / 100) % 10;
                const y0 = Math.floor(y / 100);
                const y1 = Math.ceil(y / 100) % 10;
                const dx = x / 100 - x0;
                const dy = y / 100 - y0;
                const v00 = grid[x0][y0];
                const v01 = grid[x0][y1];
                const v10 = grid[x1][y0];
                const v11 = grid[x1][y1];
                const v0 = v00 * (1 - dx) + v10 * dx;
                const v1 = v01 * (1 - dx) + v11 * dx;
                const v = v0 * (1 - dy) + v1 * dy;

                template.x = x;
                template.y = y;
                template.frame = `${(x % width) + (y % height) * width}`;
                template.alpha.duration = 1000 + v * 100;
                template.alpha.delay = (x + y) * 2 - 10000;
                layer.addMember(template);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1000,
    height: 1000,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] update sprite buffer ==========
class Example extends Phaser.Scene
{
    colors;
    spriteGPULayer;

    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    populateGPULayer ()
    {
        const layer = this.spriteGPULayer;

        if (layer.memberCount < layer.size)
        {
            const colors = this.colors;
            const template = {
                x: {
                    ease: 'Quad.easeInOut',
                },
                y: {
                    ease: 'Quad.easeInOut',
                },
                rotation: {
                    ease: 'Linear',
                    amplitude: 3,
                    duration: 500
                },
                // alpha: 0.25,
                tintBlend: {
                    base: 1,
                    ease: 'Linear'
                }
            };

            const len = layer.size;

            for (let i = layer.memberCount; i < len; i++)
            {
                template.x.base = Phaser.Math.Between(0, 1024);
                template.x.amplitude = Phaser.Math.Between(-6, 6);
                template.x.duration = Phaser.Math.Between(500, 1000);

                template.y.base = Phaser.Math.Between(0, 768);
                template.y.amplitude = Phaser.Math.Between(-6, 6);
                template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

                template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

                template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
                template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

                layer.addMember(template);
            }
        }
    }

    create ()
    {
        this.colors = Phaser.Display.Color.HSVColorWheel();

        const layer = this.add.spriteGPULayer('sprite', 0);
        this.spriteGPULayer = layer;

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        const count = 65536;
        // const count = 131072;
        // const count = 262144;
        // const count = 250000;
        // const count = 524288;

        this.add.image(512, 384, 'logo');

        const text = this.add.text(100, 16, `Sprites: 0`, { font: '16px Courier', fill: '#ffffff' });

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        this.input.on('pointerdown', () => {

            layer.resize(layer.size + count);

            this.populateGPULayer();

            text.setText(`Sprites: ${format(layer.size)}`);

            console.log(layer.size);

        });
    }

    update (time, delta)
    {
        // Apply a lateral motion around the mouse.
        const mx = this.input.mousePointer.x;
        const my = this.input.mousePointer.y;

        const layout = this.spriteGPULayer.submitterNode.instanceBufferLayout;
        const stride = layout.layout.stride / Float32Array.BYTES_PER_ELEMENT;
        const len = this.spriteGPULayer.size;
        const f32 = layout.buffer.viewF32;

        for (let i = 0; i < len; i++)
        {
            const address = i * stride;
            let x = f32[address];
            let y = f32[address + 4];
            const dx = x - mx;
            const dy = y - my;
            const a = Math.atan2(dy, dx);
            const h = Math.sqrt(dx * dx + dy * dy);
            const k = ((i + Math.random()) % 32 + 1) / 256;

            const a2 = a + Math.PI / 4;
            x += Math.cos(a2) * k * delta;
            y += Math.sin(a2) * k * delta;

            const f = Math.pow(Math.max((h - 128) / 128, 0), 2) / h / 8;
            x -= f * dx * k * delta;
            y -= f * dy * k * delta;

            f32[address] = x;
            f32[address + 4] = y;
        }

        this.spriteGPULayer.setAllSegmentsNeedUpdate();
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


// ========== [game objects > sprite gpu layer] update sprites ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser-wire-300.png');
        this.load.image('sprite', 'assets/sprites/space-baddie.png');

        for (let i = 1; i <= 32; i++)
        {
            this.load.image(`pixel${i}`, `assets/tests/pixels/${i}.png`);
        }
    }

    createGPULayer (gpuLayer, count, colors)
    {
        if (gpuLayer.memberCount + count > gpuLayer.size)
        {
            gpuLayer.resize(gpuLayer.size + count);
        }

        const template = {
            x: {
                ease: 'Linear',
            },
            y: {
                ease: 'Sine.easeInOut',
            },
            rotation: {
                ease: 'Linear',
                amplitude: 3,
                duration: 500
            },
            // alpha: 0.25,
            tintBlend: {
                base: 1,
                ease: 'Linear'
            }
        };

        for (let i = 0; i < count; i++)
        {
            template.x.base = Phaser.Math.Between(0, 1024);
            template.x.amplitude = Phaser.Math.Between(-6, 6);
            template.x.duration = Phaser.Math.Between(500, 1000);

            template.y.base = Phaser.Math.Between(256, 512);
            template.y.amplitude = Phaser.Math.Between(-5, 5);
            template.y.duration = Phaser.Math.Wrap(i, 500, 1000);

            template.rotation.delay = Phaser.Math.Wrap(i, 250, 1000);

            template.tintTopLeft = colors[Phaser.Math.Wrap(i, 0, 359)].color;
            template.tintTopRight = colors[Phaser.Math.Wrap(i, 0, 359)].color;

            gpuLayer.addMember(template);
        }
    }

    create ()
    {
        const colors = Phaser.Display.Color.HSVColorWheel();

        const layers = [];
        this.layers = layers;

        for (let i = 1; i <= 16; i++)
        {
            // layers.push(this.add.spriteGPULayer(`pixel${i}`));
            layers.push(this.add.spriteGPULayer(`sprite`, 0));
        }

        // const count = 512;
        // const count = 1024;
        // const count = 4096;
        // const count = 8192;
        // const count = 16384;
        // const count = 65536;
        // const count = 131072;
        // const count = 262144;
        const count = 250000;
        // const count = 524288;
        // const count = 524288;

        let c = 0;
        
        // this.createGPULayer(layers[0], count, colors);
        // let total = count;

        let total = 0;

        this.add.image(512, 384, 'logo');

        function format (number)
        {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        const text = this.add.text(100, 16, `Sprites: 0\nClick to add ${format(count)}`, { font: '16px Courier', fill: '#ffffff' });

        this.input.on('pointerdown', () => {

            this.createGPULayer(layers[c], count, colors);

            c++;
            c %= layers.length;
            total += count;

            text.setText(`Sprites: ${format(total)}\nClick to add ${format(count)}`);

            console.log(total);

        });
    }

    update (time, delta)
    {
        const layers = this.layers;

        const mask = [1];

        layers.forEach(layer => {
            const size = layer.size;

            //
            // This is fast, but each change costs about as much
            // as rendering four sprites:
            //

            const layout = layer.submitterNode.instanceBufferLayout;
            const f32 = layout.buffer.viewF32;
            const stride = layout.layout.stride / f32.BYTES_PER_ELEMENT;
            for (let i = 0; i < size; i++)
            {
                const offset = i * stride;
                var x = f32[offset] + delta * 0.1 + (i % 32) / 256;
                if (x > 1024)
                {
                    x -= 1024;
                }
                f32[offset] = x;
            }
            layer.setAllSegmentsNeedUpdate();

            //
            // This method is an order of magnitude slower:
            //

            // for (let i = 0; i < size; i++)
            // {
            //     const member = layer.getMemberData(i);
            //     member[0] = member[0] + delta * 0.1 + (i % 32) / 256;
            //     layer.patchMember(i, member, mask);
            // }

            //
            // And this method is two orders of magnitude slower,
            // but it's the best way to update animations:
            //

            // for (let i = 0; i < size; i++)
            // {
            //     const member = layer.getMember(i);
            //     if (member.x.base)
            //     {
            //         member.x.base += delta * 0.1 + (i % 32) / 256;
            //     }
            //     else{
            //         member.x += delta * 0.1 + (i % 32) / 256;
            //     }
            //     layer.editMember(i, member);
            // }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    scene: Example,
    backgroundColor: '#202020'
};

const game = new Phaser.Game(config);


