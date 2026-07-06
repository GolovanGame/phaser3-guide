// ========== [] assemble_batches ==========
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const output = path.join(ROOT, 'phaser_guide.js');
const batches = [
    'batch_0.txt', 'batch_1.txt', 'batch_2.txt',
    'batch_3a.txt', 'batch_3a2.txt', 'batch_3a3.txt',
    'batch_3b.txt', 'batch_4.txt', 'batch_5.txt'
];
const header = `/**\n * PHASER 3 CODING GUIDE FOR AI\n * Auto-generated from 2474 example files\n * Each section is marked with its source folder and filename\n */\n\n`;
fs.writeFileSync(output, header, 'utf8');
for (const b of batches) {
    const fp = path.join(ROOT, b);
    if (fs.existsSync(fp)) {
        fs.appendFileSync(output, fs.readFileSync(fp, 'utf8'), 'utf8');
    }
}
const stats = fs.statSync(output);
console.log(`Done! Wrote phaser_guide.js`);
console.log(`Output file size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);


// ========== [] concat ==========
const fs = require('fs');
const path = require('path');

const dirs = [
    'F:\\Phaser\\phaserjs examples 3\\textures',
    'F:\\Phaser\\phaserjs examples 3\\tilemap',
    'F:\\Phaser\\phaserjs examples 3\\tilemaps'
];

const root = 'F:\\Phaser\\phaserjs examples 3';

function findJsFiles(dir) {
    let results = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results = results.concat(findJsFiles(fullPath));
        } else if (entry.name.endsWith('.js')) {
            results.push(fullPath);
        }
    }
    return results;
}

let allFiles = [];
for (const dir of dirs) {
    allFiles = allFiles.concat(findJsFiles(dir));
}

allFiles.sort();

let output = '';
for (const filePath of allFiles) {
    const relativePath = path.relative(root, filePath).replace(/\\/g, '/');
    const content = fs.readFileSync(filePath, 'utf-8');
    output += `// ===== FILE: ${relativePath} =====\n${content}\n`;
}

fs.writeFileSync(path.join(root, 'concatenated_output.js'), output, 'utf-8');
console.log(`Written ${allFiles.length} files to concatenated_output.js`);


// ========== [] concatenated_output ==========
// ===== FILE: textures/dynamic textures/nine slice dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512)

        //  Draw a flag to our texture
        banner.stamp('banner', 'flag_02_green', 256, 256);

        //  Draw a random crest - there are 10 available, from Banner_01 to Banner_10
        const crests = [ '01', '02', '03', '04', '05', '06', '07', '08', '09', '10' ];

        banner.stamp('banner', `Banner_${GetRandom(crests)}`, 256, 256, { alpha: 0.3, blendMode: Phaser.BlendModes.ADD });

        //  Draw 3 random runes across the flag - these are frames 'Badges_01' to 'Badges_24' in the atlas
        const runes = [
            '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
            '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
            '21', '22', '23', '24'
        ];

        //  By using the 'stamp' config we can scale and offset the frame
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 1 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0.5 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0 });

        banner.render();

        //  Now add the finished banner texture to a Sprite
        this.add.sprite(400, 300, 'playerBanner');

        // Where's the NineSlice?
    }

    /**
    create: function (slices)
    {
        var x = 0;
        var y = 0;
        var width = this.width;
        var height = this.height;
        var alpha = 1;
        var tint = 0xffffff;

        var textureManager = this.textureManager;

        var topLeft = textureManager.parseFrame(GetFastValue(slices, 'topLeft', null));
        var topBg = textureManager.parseFrame(GetFastValue(slices, 'topBackground', null));
        var topRight = textureManager.parseFrame(GetFastValue(slices, 'topRight', null));
        var leftBg = textureManager.parseFrame(GetFastValue(slices, 'left', null));
        var rightBg = textureManager.parseFrame(GetFastValue(slices, 'right', null));

        // var background = textureManager.parseFrame(GetFastValue(slices, 'background', null));

        var botLeft = textureManager.parseFrame(GetFastValue(slices, 'botLeft', null));
        var botBg = textureManager.parseFrame(GetFastValue(slices, 'botBackground', null));
        var botRight = textureManager.parseFrame(GetFastValue(slices, 'botRight', null));

        var topLeftPos = { x: x, y: y };
        var topRightPos = { x: x + width, y: y };
        var topPos = { x: x, y: y, w: width };
        var botLeftPos = { x: x, y: y + height };
        var botRightPos = { x: x + width, y: y + height };
        var botPos = { x: x, y: y + height, w: width };
        var leftPos = { x: x, y: y, h: height };
        var rightPos = { x: x + width, y: y, h: height };

        if (topLeft)
        {
            topPos.x += topLeft.width;
            topPos.w -= topLeft.width;
            leftPos.y += topLeft.height;
            leftPos.h -= topLeft.height;
        }

        if (topRight)
        {
            topRightPos.x -= topRight.width;
            topPos.w -= topRight.width;
            rightPos.y += topRight.height;
            rightPos.h -= topRight.height;
        }

        if (botBg)
        {
            botPos.y -= botBg.height;
        }

        if (botLeft)
        {
            botLeftPos.y -= botLeft.height;
            botPos.x += botLeft.width;
            botPos.w -= botLeft.width;
            leftPos.h -= botLeft.height;
        }

        if (botRight)
        {
            botRightPos.x -= botRight.width;
            botRightPos.y -= botRight.height;
            botPos.w -= botRight.width;
            rightPos.h -= botRight.height;
        }

        if (rightBg)
        {
            rightPos.x -= rightBg.width;
        }

        // console.log('topLeftPos', topLeftPos);
        // console.log('topRightPos', topRightPos);
        // console.log('topPos', topPos);
        // console.log('botLeftPos', botLeftPos);
        // console.log('botRightPos', botRightPos);
        // console.log('botPos', botPos);
        // console.log('leftPos', leftPos);
        // console.log('rightPos', rightPos);

        var stamp = this.resetStamp(alpha, tint);

        this.clear();

        this.beginDraw();

        //  None of these need cropping:

        if (topLeft)
        {
            stamp.setFrame(topLeft);

            this.drawGameObject(stamp, topLeftPos.x, topLeftPos.y);
        }

        if (topRight)
        {
            stamp.setFrame(topRight);

            this.drawGameObject(stamp, topRightPos.x, topRightPos.y);
        }

        if (botLeft)
        {
            stamp.setFrame(botLeft);

            this.drawGameObject(stamp, botLeftPos.x, botLeftPos.y);
        }

        if (botRight)
        {
            stamp.setFrame(botRight);

            this.drawGameObject(stamp, botRightPos.x, botRightPos.y);
        }

        //  These all use crop if they don't fit perfectly

        if (topBg)
        {
            this.repeat(topBg, null, topPos.x, topPos.y, topPos.w, topBg.height, alpha, tint, true);
        }

        if (leftBg)
        {
            this.repeat(leftBg, null, leftPos.x, leftPos.y, leftBg.width, leftPos.h, alpha, tint, true);
        }

        if (rightBg)
        {
            this.repeat(rightBg, null, rightPos.x, rightPos.y, rightBg.width, rightPos.h, alpha, tint, true);
        }

        if (botBg)
        {
            this.repeat(botBg, null, botPos.x, botPos.y, botPos.w, botBg.height, alpha, tint, true);
        }

        this.endDraw();

        return this;
    }
     */
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/multiple dynamic textures.js =====

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        this.createBanner('player1Banner', 'flag_01_red', 390);
        this.createBanner('player2Banner', 'flag_02_green');
        this.createBanner('player3Banner', 'flag_02_violet');

        const player1 = this.add.sprite(150, 260, 'player1Banner').setScale(0.5);
        const player2 = this.add.sprite(400, 340, 'player2Banner').setScale(0.5);
        const player3 = this.add.sprite(650, 260, 'player3Banner').setScale(0.5);
    }

    createBanner (key, flag, runeY = 100)
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture(key, 512, 512)

        //  Draw a flag to our texture
        banner.stamp('banner', flag, 256, 256);

        //  Draw a random crest - there are 10 available, from Banner_01 to Banner_10
        const crests = [ '01', '02', '03', '04', '05', '06', '07', '08', '09', '10' ];

        banner.stamp('banner', `Banner_${GetRandom(crests)}`, 256, 256, { alpha: 0.3, blendMode: Phaser.BlendModes.ADD });

        //  Draw 3 random runes across the flag - these are frames 'Badges_01' to 'Badges_24' in the atlas
        const runes = [
            '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
            '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
            '21', '22', '23', '24'
        ];

        //  By using the 'stamp' config we can scale and offset the frame
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, runeY, { scale: 0.5, originX: 1 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, runeY, { scale: 0.5, originX: 0.5 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, runeY, { scale: 0.5, originX: 0 });

        banner.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/get pixel from dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('wheel', 'assets/pics/large-color-wheel.png');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('wheelTexture', 800, 600)

        //  Draw the color wheel to our texture
        texture.stamp('wheel', null, 400, 300).render();

        //  Now add the finished texture to a Sprite
        this.add.sprite(400, 300, 'wheelTexture');

        //  Add a Rectangle so we can show the color we've grabbed
        const rect = this.add.rectangle(10, 10, 128, 128, 0xffffff).setOrigin(0, 0);

        const callback = (color) => {

            rect.setFillStyle(color.color);

        };

        this.input.on('pointerdown', pointer => {

            texture.snapshotPixel(pointer.worldX, pointer.worldY, callback);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/masked sprite to dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mask', 'assets/pics/mask-test2.png');
        this.load.image('pic', 'assets/pics/hotshot-chaos-in-tokyo.png');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('maskedPic', 368, 290);

        const pic = this.make.image({ key: 'pic', origin: { x: 0, y: 0 }, add: true });
        const maskImage = this.make.image({ key: 'mask', origin: { x: 0, y: 0 }, add: false });

        pic.enableFilters().filters.external.addMask(maskImage);

        texture.draw(pic).render();

        this.add.sprite(560, 300, 'maskedPic');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/create dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512);

        //  Draw a flag to our texture
        banner.stamp('banner', 'flag_02_green', 256, 256);

        //  Draw a random crest - there are 10 available, from Banner_01 to Banner_10
        const crests = [ '01', '02', '03', '04', '05', '06', '07', '08', '09', '10' ];

        banner.stamp('banner', `Banner_${GetRandom(crests)}`, 256, 256, { alpha: 0.3, blendMode: Phaser.BlendModes.ADD });

        //  Draw 3 random runes across the flag - these are frames 'Badges_01' to 'Badges_24' in the atlas
        const runes = [
            '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
            '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
            '21', '22', '23', '24'
        ];

        //  By using the 'stamp' config we can scale and offset the frame
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 1 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0.5 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0 });

        banner.render();

        //  Now add the finished banner texture to a Sprite
        this.add.sprite(400, 300, 'playerBanner');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/dynamic texture camera test.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512);

        banner.camera.scrollY -= 100;

        banner.stamp('banner', 'Banner_02', 256, 256).render();

        this.add.sprite(400, 300, 'playerBanner');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/copy image.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/pics/slug.png');
    }

    create ()
    {
        //  card image is 256 x 256 in size
        const area1 = this.textures.addDynamicTexture('area1', 128, 128);
        const area2 = this.textures.addDynamicTexture('area2', 128, 128);
        const area3 = this.textures.addDynamicTexture('area3', 128, 128);
        const area4 = this.textures.addDynamicTexture('area4', 128, 128);

        area1.fill(0x00ff00);
        area2.fill(0x00ff00);
        area3.fill(0x00ff00);
        area4.fill(0x00ff00);

        area1.stamp('card', null, 128, 128);
        area2.stamp('card', null, 128, 128);
        area3.stamp('card', null, 128, 128);
        area4.stamp('card', null, 128, 128);

        area1.render();
        area2.render();
        area3.render();
        area4.render();

        this.add.sprite(100, 100, 'area1').setOrigin(0);
        this.add.sprite(100 + 129, 100, 'area2').setOrigin(0);
        this.add.sprite(100, 100 + 129, 'area3').setOrigin(0);
        this.add.sprite(100 + 129, 100 + 129, 'area4').setOrigin(0);

        this.add.sprite(400, 100, 'card').setOrigin(0);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [] phaser_guide ==========
/**
 * PHASER 3 CODING GUIDE FOR AI
 * Auto-generated from 2478 example files
 * Each section is marked with its source folder and filename
 */

// ========== [] assemble_batches ==========
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const output = path.join(ROOT, 'phaser_guide.js');
const batches = [
    'batch_0.txt', 'batch_1.txt', 'batch_2.txt',
    'batch_3a.txt', 'batch_3a2.txt', 'batch_3a3.txt',
    'batch_3b.txt', 'batch_4.txt', 'batch_5.txt'
];
const header = `/**\n * PHASER 3 CODING GUIDE FOR AI\n * Auto-generated from 2474 example files\n * Each section is marked with its source folder and filename\n */\n\n`;
fs.writeFileSync(output, header, 'utf8');
for (const b of batches) {
    const fp = path.join(ROOT, b);
    if (fs.existsSync(fp)) {
        fs.appendFileSync(output, fs.readFileSync(fp, 'utf8'), 'utf8');
    }
}
const stats = fs.statSync(output);
console.log(`Done! Wrote phaser_guide.js`);
console.log(`Output file size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);


// ========== [] concat ==========
const fs = require('fs');
const path = require('path');

const dirs = [
    'F:\\Phaser\\phaserjs examples 3\\textures',
    'F:\\Phaser\\phaserjs examples 3\\tilemap',
    'F:\\Phaser\\phaserjs examples 3\\tilemaps'
];

const root = 'F:\\Phaser\\phaserjs examples 3';

function findJsFiles(dir) {
    let results = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results = results.concat(findJsFiles(fullPath));
        } else if (entry.name.endsWith('.js')) {
            results.push(fullPath);
        }
    }
    return results;
}

let allFiles = [];
for (const dir of dirs) {
    allFiles = allFiles.concat(findJsFiles(dir));
}

allFiles.sort();

let output = '';
for (const filePath of allFiles) {
    const relativePath = path.relative(root, filePath).replace(/\\/g, '/');
    const content = fs.readFileSync(filePath, 'utf-8');
    output += `// ===== FILE: ${relativePath} =====\n${content}\n`;
}

fs.writeFileSync(path.join(root, 'concatenated_output.js'), output, 'utf-8');
console.log(`Written ${allFiles.length} files to concatenated_output.js`);


// ========== [] concatenated_output ==========
// ===== FILE: textures/dynamic textures/nine slice dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512)

        //  Draw a flag to our texture
        banner.stamp('banner', 'flag_02_green', 256, 256);

        //  Draw a random crest - there are 10 available, from Banner_01 to Banner_10
        const crests = [ '01', '02', '03', '04', '05', '06', '07', '08', '09', '10' ];

        banner.stamp('banner', `Banner_${GetRandom(crests)}`, 256, 256, { alpha: 0.3, blendMode: Phaser.BlendModes.ADD });

        //  Draw 3 random runes across the flag - these are frames 'Badges_01' to 'Badges_24' in the atlas
        const runes = [
            '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
            '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
            '21', '22', '23', '24'
        ];

        //  By using the 'stamp' config we can scale and offset the frame
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 1 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0.5 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0 });

        banner.render();

        //  Now add the finished banner texture to a Sprite
        this.add.sprite(400, 300, 'playerBanner');

        // Where's the NineSlice?
    }

    /**
    create: function (slices)
    {
        var x = 0;
        var y = 0;
        var width = this.width;
        var height = this.height;
        var alpha = 1;
        var tint = 0xffffff;

        var textureManager = this.textureManager;

        var topLeft = textureManager.parseFrame(GetFastValue(slices, 'topLeft', null));
        var topBg = textureManager.parseFrame(GetFastValue(slices, 'topBackground', null));
        var topRight = textureManager.parseFrame(GetFastValue(slices, 'topRight', null));
        var leftBg = textureManager.parseFrame(GetFastValue(slices, 'left', null));
        var rightBg = textureManager.parseFrame(GetFastValue(slices, 'right', null));

        // var background = textureManager.parseFrame(GetFastValue(slices, 'background', null));

        var botLeft = textureManager.parseFrame(GetFastValue(slices, 'botLeft', null));
        var botBg = textureManager.parseFrame(GetFastValue(slices, 'botBackground', null));
        var botRight = textureManager.parseFrame(GetFastValue(slices, 'botRight', null));

        var topLeftPos = { x: x, y: y };
        var topRightPos = { x: x + width, y: y };
        var topPos = { x: x, y: y, w: width };
        var botLeftPos = { x: x, y: y + height };
        var botRightPos = { x: x + width, y: y + height };
        var botPos = { x: x, y: y + height, w: width };
        var leftPos = { x: x, y: y, h: height };
        var rightPos = { x: x + width, y: y, h: height };

        if (topLeft)
        {
            topPos.x += topLeft.width;
            topPos.w -= topLeft.width;
            leftPos.y += topLeft.height;
            leftPos.h -= topLeft.height;
        }

        if (topRight)
        {
            topRightPos.x -= topRight.width;
            topPos.w -= topRight.width;
            rightPos.y += topRight.height;
            rightPos.h -= topRight.height;
        }

        if (botBg)
        {
            botPos.y -= botBg.height;
        }

        if (botLeft)
        {
            botLeftPos.y -= botLeft.height;
            botPos.x += botLeft.width;
            botPos.w -= botLeft.width;
            leftPos.h -= botLeft.height;
        }

        if (botRight)
        {
            botRightPos.x -= botRight.width;
            botRightPos.y -= botRight.height;
            botPos.w -= botRight.width;
            rightPos.h -= botRight.height;
        }

        if (rightBg)
        {
            rightPos.x -= rightBg.width;
        }

        // console.log('topLeftPos', topLeftPos);
        // console.log('topRightPos', topRightPos);
        // console.log('topPos', topPos);
        // console.log('botLeftPos', botLeftPos);
        // console.log('botRightPos', botRightPos);
        // console.log('botPos', botPos);
        // console.log('leftPos', leftPos);
        // console.log('rightPos', rightPos);

        var stamp = this.resetStamp(alpha, tint);

        this.clear();

        this.beginDraw();

        //  None of these need cropping:

        if (topLeft)
        {
            stamp.setFrame(topLeft);

            this.drawGameObject(stamp, topLeftPos.x, topLeftPos.y);
        }

        if (topRight)
        {
            stamp.setFrame(topRight);

            this.drawGameObject(stamp, topRightPos.x, topRightPos.y);
        }

        if (botLeft)
        {
            stamp.setFrame(botLeft);

            this.drawGameObject(stamp, botLeftPos.x, botLeftPos.y);
        }

        if (botRight)
        {
            stamp.setFrame(botRight);

            this.drawGameObject(stamp, botRightPos.x, botRightPos.y);
        }

        //  These all use crop if they don't fit perfectly

        if (topBg)
        {
            this.repeat(topBg, null, topPos.x, topPos.y, topPos.w, topBg.height, alpha, tint, true);
        }

        if (leftBg)
        {
            this.repeat(leftBg, null, leftPos.x, leftPos.y, leftBg.width, leftPos.h, alpha, tint, true);
        }

        if (rightBg)
        {
            this.repeat(rightBg, null, rightPos.x, rightPos.y, rightBg.width, rightPos.h, alpha, tint, true);
        }

        if (botBg)
        {
            this.repeat(botBg, null, botPos.x, botPos.y, botPos.w, botBg.height, alpha, tint, true);
        }

        this.endDraw();

        return this;
    }
     */
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/multiple dynamic textures.js =====

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        this.createBanner('player1Banner', 'flag_01_red', 390);
        this.createBanner('player2Banner', 'flag_02_green');
        this.createBanner('player3Banner', 'flag_02_violet');

        const player1 = this.add.sprite(150, 260, 'player1Banner').setScale(0.5);
        const player2 = this.add.sprite(400, 340, 'player2Banner').setScale(0.5);
        const player3 = this.add.sprite(650, 260, 'player3Banner').setScale(0.5);
    }

    createBanner (key, flag, runeY = 100)
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture(key, 512, 512)

        //  Draw a flag to our texture
        banner.stamp('banner', flag, 256, 256);

        //  Draw a random crest - there are 10 available, from Banner_01 to Banner_10
        const crests = [ '01', '02', '03', '04', '05', '06', '07', '08', '09', '10' ];

        banner.stamp('banner', `Banner_${GetRandom(crests)}`, 256, 256, { alpha: 0.3, blendMode: Phaser.BlendModes.ADD });

        //  Draw 3 random runes across the flag - these are frames 'Badges_01' to 'Badges_24' in the atlas
        const runes = [
            '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
            '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
            '21', '22', '23', '24'
        ];

        //  By using the 'stamp' config we can scale and offset the frame
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, runeY, { scale: 0.5, originX: 1 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, runeY, { scale: 0.5, originX: 0.5 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, runeY, { scale: 0.5, originX: 0 });

        banner.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/get pixel from dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('wheel', 'assets/pics/large-color-wheel.png');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('wheelTexture', 800, 600)

        //  Draw the color wheel to our texture
        texture.stamp('wheel', null, 400, 300).render();

        //  Now add the finished texture to a Sprite
        this.add.sprite(400, 300, 'wheelTexture');

        //  Add a Rectangle so we can show the color we've grabbed
        const rect = this.add.rectangle(10, 10, 128, 128, 0xffffff).setOrigin(0, 0);

        const callback = (color) => {

            rect.setFillStyle(color.color);

        };

        this.input.on('pointerdown', pointer => {

            texture.snapshotPixel(pointer.worldX, pointer.worldY, callback);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/masked sprite to dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mask', 'assets/pics/mask-test2.png');
        this.load.image('pic', 'assets/pics/hotshot-chaos-in-tokyo.png');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('maskedPic', 368, 290);

        const pic = this.make.image({ key: 'pic', origin: { x: 0, y: 0 }, add: true });
        const maskImage = this.make.image({ key: 'mask', origin: { x: 0, y: 0 }, add: false });

        pic.enableFilters().filters.external.addMask(maskImage);

        texture.draw(pic).render();

        this.add.sprite(560, 300, 'maskedPic');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/create dynamic texture.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512);

        //  Draw a flag to our texture
        banner.stamp('banner', 'flag_02_green', 256, 256);

        //  Draw a random crest - there are 10 available, from Banner_01 to Banner_10
        const crests = [ '01', '02', '03', '04', '05', '06', '07', '08', '09', '10' ];

        banner.stamp('banner', `Banner_${GetRandom(crests)}`, 256, 256, { alpha: 0.3, blendMode: Phaser.BlendModes.ADD });

        //  Draw 3 random runes across the flag - these are frames 'Badges_01' to 'Badges_24' in the atlas
        const runes = [
            '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
            '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
            '21', '22', '23', '24'
        ];

        //  By using the 'stamp' config we can scale and offset the frame
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 1 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0.5 });
        banner.stamp('banner', `Badges_${GetRandom(runes)}`, 256, 100, { scale: 0.5, originX: 0 });

        banner.render();

        //  Now add the finished banner texture to a Sprite
        this.add.sprite(400, 300, 'playerBanner');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/dynamic texture camera test.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512);

        banner.camera.scrollY -= 100;

        banner.stamp('banner', 'Banner_02', 256, 256).render();

        this.add.sprite(400, 300, 'playerBanner');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);
// ===== FILE: textures/dynamic textures/copy image.js =====
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('card', 'assets/pics/slug.png');
    }

    create ()
    {
        //  card image is 256 x 256 in size
        const area1 = this.textures.addDynamicTexture('area1', 128, 128);
        const area2 = this.textures.addDynamicTexture('area2', 128, 128);
        const area3 = this.textures.addDynamicTexture('area3', 128, 128);
        const area4 = this.textures.addDynamicTexture('area4', 128, 128);

        area1.fill(0x00ff00);
        area2.fill(0x00ff00);
        area3.fill(0x00ff00);
        area4.fill(0x00ff00);

        area1.stamp('card', null, 128, 128);
        area2.stamp('card', null, 128, 128);
        area3.stamp('card', null, 128, 128);
        area4.stamp('card', null, 128, 128);

        area1.render();
        area2.render();
        area3.render();
        area4.render();

        this.add.sprite(100, 100, 'area1').setOrigin(0);
        this.add.sprite(100 + 129, 100, 'area2').setOrigin(0);
        this.add.sprite(100, 100 + 129, 'area3').setOrigin(0);
        this.add.sprite(100 + 129, 100 + 129, 'area4').setOrigin(0);

        this.add.sprite(400, 100, 'card').setOrigin(0);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


