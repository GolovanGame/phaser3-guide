// ========== [loader > loader events] add files during load ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('atari130xe');

        this.load.once('filecomplete', this.addFiles, this);
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }
    }

    addFiles ()
    {
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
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


// ========== [loader > loader events] destroy game during load ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const text = this.add.text(10, 10, 'Click to start the loader', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerup', function ()
        {
      
            text.setText('Click to destroy game instance');

            this.load.setPath('assets/sprites/');

            this.load.image('atari130xe');
            this.load.image('atari400');
            this.load.image('atari800');
            this.load.image('atari800xl');
            this.load.image('128x128');
            this.load.image('128x128-v2');
            this.load.image('a');
            this.load.image('advanced_wars_land');
            this.load.image('advanced_wars_tank');
            this.load.image('amiga-cursor');
            this.load.image('aqua_ball');
            this.load.image('arrow');
            this.load.image('arrows');
            this.load.image('asteroids_ship');
            this.load.image('asteroids_ship_white');
            this.load.image('asuna_by_vali233');
            this.load.image('atari1200xl');
            this.load.image('b');
            this.load.image('baddie_cat_1');
            this.load.image('balls');
            this.load.image('beball1');
            this.load.image('bikkuriman');
            this.load.image('block');
            this.load.image('blue_ball');
            this.load.image('bluebar');
            this.load.image('bluemetal_32x32x4');
            this.load.image('bobs-by-cleathley');
            this.load.image('bsquadron1');
            this.load.image('bsquadron2');
            this.load.image('bsquadron3');
            this.load.image('budbrain_chick');
            this.load.image('bullet');
            this.load.image('bunny');
            this.load.image('cakewalk');
            this.load.image('car');
            this.load.image('carrot');
            this.load.image('centroid');
            this.load.image('chain');
            this.load.image('checkerboard');
            this.load.image('chick');
            this.load.image('chunk');
            this.load.image('clown');
            this.load.image('coin');
            this.load.image('cokecan');
            this.load.image('columns-blue');
            this.load.image('columns-orange');
            this.load.image('columns-red');
            this.load.image('copy-that-floppy');
            this.load.image('crate');
            this.load.image('crate32');
            this.load.image('cursor-rotate');
            this.load.image('darkwing_crazy');
            this.load.image('default');
            this.load.image('diamond');
            this.load.image('dragcircle');
            this.load.image('drawcursor');
            this.load.image('dude');
            this.load.image('eggplant');
            this.load.image('elephant');
            this.load.image('enemy-bullet');
            this.load.image('exocet_spaceman');
            this.load.image('explosion');
            this.load.image('eyes');
            this.load.image('firstaid');
            this.load.image('fish-136x80');
            this.load.image('flectrum');
            this.load.image('flectrum2');
            this.load.image('fork');
            this.load.image('fruitnveg32wh37');
            this.load.image('fruitnveg64wh37');
            this.load.image('fuji');
            this.load.image('gameboy_seize_color_40x60');
            this.load.image('gem');
            this.load.image('gem-blue-16x16x4');
            this.load.image('gem-green-16x16x4');
            this.load.image('gem-red-16x16x4');
            this.load.image('ghost');
            this.load.image('green_ball');
            this.load.image('healthbar');
            this.load.image('helix');
            this.load.image('hello');
            this.load.image('hotdog');
            this.load.image('humstar');
            this.load.image('ilkke');
            this.load.image('interference_ball_48x48');
            this.load.image('interference_tunnel');
            this.load.image('jets');
            this.load.image('kirito_by_vali233');
            this.load.image('lemming');
            this.load.image('longarrow');
            this.load.image('longarrow-down');
            this.load.image('longarrow-white');
            this.load.image('longarrow2');
            this.load.image('loop');
            this.load.image('maggot');
            this.load.image('magnify-glass-inside');
            this.load.image('magnify-glass-outside');
            this.load.image('mask1');
            this.load.image('mask2');
            this.load.image('master');
            this.load.image('melon');
            this.load.image('metalface78x92');
            this.load.image('metalslug_monster39x40');
            this.load.image('metalslug_mummy37x45');
            this.load.image('mine');
            this.load.image('mouse_jim_sachs');
            this.load.image('mushroom');
            this.load.image('mushroom2');
            this.load.image('onion');
            this.load.image('orange-cat1');
            this.load.image('orange-cat2');
            this.load.image('orb-blue');
            this.load.image('orb-green');
            this.load.image('orb-red');
            this.load.image('oz_pov_melting_disk');
            this.load.image('pacman_by_oz_28x28');
            this.load.image('palm-tree-left');
            this.load.image('palm-tree-right');
            this.load.image('pangball');
            this.load.image('parsec');
            this.load.image('particle1');
            this.load.image('pepper');
            this.load.image('phaser');
            this.load.image('phaser-dude');
            this.load.image('phaser-large');
            this.load.image('phaser-ship');
            this.load.image('phaser_tiny');
            this.load.image('phaser1');
            this.load.image('phaser2');
            this.load.image('phaser3-logo-alpha');
            this.load.image('pineapple');
            this.load.image('plane');
            this.load.image('platform');
            this.load.image('player');
            this.load.image('purple_ball');
            this.load.image('ra_dont_crack_under_pressure');
            this.load.image('rain');
            this.load.image('red_ball');
            this.load.image('rgblaser');
            this.load.image('saw');
            this.load.image('shinyball');
            this.load.image('ship');
            this.load.image('shmup-baddie');
            this.load.image('shmup-baddie-bullet');
            this.load.image('shmup-baddie2');
            this.load.image('shmup-baddie3');
            this.load.image('shmup-boom');
            this.load.image('shmup-bullet');
            this.load.image('shmup-ship');
            this.load.image('shmup-ship2');
            this.load.image('skull');
            this.load.image('slime');
            this.load.image('slimeeyes');
            this.load.image('snake');
            this.load.image('snowflake-pixel');
            this.load.image('snowflakes');
            this.load.image('snowflakes_large');
            this.load.image('sonic');
            this.load.image('sonic_havok_sanity');
            this.load.image('soundtracker');
            this.load.image('space-baddie');
            this.load.image('space-baddie-purple');
            this.load.image('spaceman');
            this.load.image('speakers');
            this.load.image('spikedball');
            this.load.image('spinObj_01');
            this.load.image('spinObj_02');
            this.load.image('spinObj_03');
            this.load.image('spinObj_04');
            this.load.image('spinObj_05');
            this.load.image('spinObj_06');
            this.load.image('spinObj_07');
            this.load.image('spinObj_08');
            this.load.image('splat');
            this.load.image('steelbox');
            this.load.image('stormlord-dragon96x64');
            this.load.image('strip1');
            this.load.image('strip2');
            this.load.image('tetrisblock1');
            this.load.image('tetrisblock2');
            this.load.image('tetrisblock3');
            this.load.image('thrust_ship');
            this.load.image('thrust_ship2');
            this.load.image('tinycar');
            this.load.image('tomato');
            this.load.image('treasure_trap');
            this.load.image('tree-european');
            this.load.image('ufo');
            this.load.image('ukko-fujilogy-texture-64x64');
            this.load.image('vu');
            this.load.image('wabbit');
            this.load.image('wasp');
            this.load.image('wizball');
            this.load.image('x2kship');
            this.load.image('xenon2_bomb');
            this.load.image('xenon2_ship');
            this.load.image('yellow_ball');
            this.load.image('zelda-hearts');
            this.load.image('zelda-life');

            this.load.on('filecomplete', this.addNextFile, this);

            this.load.start();
        
            this.input.once('pointerup', function ()
            {

                console.log('nuked');
                this.game.destroy();

            }, this);

        }, this);
    }

    addNextFile (key, type, texture)
    {
        const x = Phaser.Math.Between(0, 800);
        const y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, key);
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


// ========== [loader > loader events] display file as loaded ==========
class Example extends Phaser.Scene
{
    files = [];

    init ()
    {
        this.files.push('atari400');
        this.files.push('atari800');
        this.files.push('atari800xl');
        this.files.push('128x128');
        this.files.push('128x128-v2');
        this.files.push('a');
        this.files.push('advanced_wars_land');
        this.files.push('advanced_wars_tank');
        this.files.push('amiga-cursor');
        this.files.push('aqua_ball');
        this.files.push('arrow');
        this.files.push('arrows');
        this.files.push('asteroids_ship');
        this.files.push('asteroids_ship_white');
        this.files.push('asuna_by_vali233');
        this.files.push('atari1200xl');
        this.files.push('b');
        this.files.push('baddie_cat_1');
        this.files.push('balls');
        this.files.push('beball1');
        this.files.push('bikkuriman');
        this.files.push('block');
        this.files.push('blue_ball');
        this.files.push('bluebar');
        this.files.push('bluemetal_32x32x4');
        this.files.push('bobs-by-cleathley');
        this.files.push('bsquadron1');
        this.files.push('bsquadron2');
        this.files.push('bsquadron3');
        this.files.push('budbrain_chick');
        this.files.push('bullet');
        this.files.push('bunny');
        this.files.push('cakewalk');
        this.files.push('car');
        this.files.push('carrot');
        this.files.push('centroid');
        this.files.push('chain');
        this.files.push('chick');
        this.files.push('chunk');
        this.files.push('clown');
        this.files.push('coin');
        this.files.push('cokecan');
        this.files.push('columns-blue');
        this.files.push('columns-orange');
        this.files.push('columns-red');
        this.files.push('copy-that-floppy');
        this.files.push('crate');
        this.files.push('crate32');
        this.files.push('cursor-rotate');
        this.files.push('darkwing_crazy');
        this.files.push('default');
        this.files.push('diamond');
        this.files.push('dragcircle');
        this.files.push('drawcursor');
        this.files.push('dude');
        this.files.push('eggplant');
        this.files.push('elephant');
        this.files.push('enemy-bullet');
        this.files.push('exocet_spaceman');
        this.files.push('explosion');
        this.files.push('eyes');
        this.files.push('firstaid');
        this.files.push('flectrum');
        this.files.push('flectrum2');
        this.files.push('fork');
        this.files.push('fuji');
        this.files.push('gameboy_seize_color_40x60');
        this.files.push('gem');
        this.files.push('gem-blue-16x16x4');
        this.files.push('gem-green-16x16x4');
        this.files.push('gem-red-16x16x4');
        this.files.push('ghost');
        this.files.push('green_ball');
        this.files.push('healthbar');
        this.files.push('helix');
        this.files.push('hello');
        this.files.push('hotdog');
        this.files.push('humstar');
        this.files.push('ilkke');
        this.files.push('interference_ball_48x48');
        this.files.push('interference_tunnel');
        this.files.push('jets');
        this.files.push('kirito_by_vali233');
        this.files.push('lemming');
        this.files.push('loop');
        this.files.push('maggot');
        this.files.push('master');
        this.files.push('melon');
        this.files.push('mine');
        this.files.push('mouse_jim_sachs');
        this.files.push('mushroom');
        this.files.push('mushroom2');
        this.files.push('onion');
        this.files.push('orange-cat1');
        this.files.push('orange-cat2');
        this.files.push('orb-blue');
        this.files.push('orb-green');
        this.files.push('orb-red');
        this.files.push('oz_pov_melting_disk');
        this.files.push('palm-tree-left');
        this.files.push('palm-tree-right');
        this.files.push('pangball');
        this.files.push('parsec');
        this.files.push('particle1');
        this.files.push('pepper');
        this.files.push('phaser');
        this.files.push('phaser-dude');
        this.files.push('phaser-ship');
        this.files.push('phaser_tiny');
        this.files.push('phaser1');
        this.files.push('phaser2');
        this.files.push('pineapple');
        this.files.push('plane');
        this.files.push('platform');
        this.files.push('player');
        this.files.push('purple_ball');
        this.files.push('ra_dont_crack_under_pressure');
        this.files.push('rain');
        this.files.push('red_ball');
        this.files.push('rgblaser');
        this.files.push('saw');
        this.files.push('shinyball');
        this.files.push('ship');
        this.files.push('shmup-baddie');
        this.files.push('shmup-baddie-bullet');
        this.files.push('shmup-baddie2');
        this.files.push('shmup-baddie3');
        this.files.push('shmup-boom');
        this.files.push('shmup-bullet');
        this.files.push('shmup-ship');
        this.files.push('shmup-ship2');
        this.files.push('skull');
        this.files.push('snowflake-pixel');
        this.files.push('sonic');
        this.files.push('sonic_havok_sanity');
        this.files.push('soundtracker');
        this.files.push('space-baddie');
        this.files.push('space-baddie-purple');
        this.files.push('spaceman');
        this.files.push('speakers');
        this.files.push('spikedball');
        this.files.push('spinObj_01');
        this.files.push('spinObj_02');
        this.files.push('spinObj_03');
        this.files.push('spinObj_04');
        this.files.push('spinObj_05');
        this.files.push('spinObj_06');
        this.files.push('spinObj_07');
        this.files.push('spinObj_08');
        this.files.push('splat');
        this.files.push('steelbox');
        this.files.push('strip1');
        this.files.push('strip2');
        this.files.push('tetrisblock1');
        this.files.push('tetrisblock2');
        this.files.push('tetrisblock3');
        this.files.push('thrust_ship');
        this.files.push('thrust_ship2');
        this.files.push('tinycar');
        this.files.push('tomato');
        this.files.push('treasure_trap');
        this.files.push('tree-european');
        this.files.push('ufo');
        this.files.push('vu');
        this.files.push('wabbit');
        this.files.push('wasp');
        this.files.push('wizball');
        this.files.push('x2kship');
        this.files.push('xenon2_bomb');
        this.files.push('xenon2_ship');
        this.files.push('yellow_ball');
        this.files.push('zelda-hearts');
        this.files.push('zelda-life');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.on('filecomplete', this.showFile, this);

        this.load.image('atari130xe');
    }

    create ()
    {
    }

    showFile (key, type, texture)
    {
        const x = Phaser.Math.Between(0, 800);
        const y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, key);

        const nextFile = this.files.pop();

        if (nextFile)
        {
            this.load.image(nextFile);
        }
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


// ========== [loader > loader events] file complete event with key ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');

        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');

        this.load.on('filecomplete-image-taikodrummaster', this.addImage, this);
    }

    addImage (key, file)
    {
        this.add.image(400, 300, key);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] file complete event ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.on('filecomplete', function (key, file) {

        //     this.add.image(400, 300, key);

        // }, this);

        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg').on('filecomplete', this.addImage, this);

        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    addImage (key, file)
    {
        this.add.image(400, 300, key);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] file progress event ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.add.image(400, 300, 'bear').setScale(2);

        const progress = this.add.graphics();

        this.load.on('fileprogress', (file, value) =>
        {

            if (file.key === 'goldrunner')
            {
                progress.clear();
                progress.fillStyle(0xffffff, 0.4);
                progress.fillRect(450, 500 - (value * 400), 200, value * 400);
            }

        });

        this.load.on('complete', () =>
        {

            progress.destroy();

        });

        this.load.audio('goldrunner', 'assets/audio/Scyphe-Goldrunner_(Maccie_Pimp_Me Up_Remix).mp3');
    }

    create ()
    {
        const music = this.sound.add('goldrunner');

        music.play();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] load 200 image files ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('phaser3-logo-alpha');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }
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


// ========== [loader > loader events] load from external url ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/pics/');
        this.load.image('taikodrummaster', 'taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'http://labs.phaser.io/assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(400, 300, 'sukasuka-chtholly');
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


// ========== [loader > loader events] load progress ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {

            progress.clear();
            progress.fillStyle(0xffffff, 1);
            progress.fillRect(0, 270, 800 * value, 60);

        });

        this.load.on('complete', () =>
        {

            progress.destroy();

        });

        //  Now let's load a huge stack of files!

        this.load.setPath('assets/sprites/');

        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }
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


// ========== [loader > loader events] multi file progress event ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.add.image(400, 300, 'bear').setScale(2);

        const progress = this.add.graphics();
        
        progress.fillStyle(0xffffff);

        //  3 progress bars, one per file.

        this.load.on('fileprogress', (file, value) =>
        {

            // progress.clear();

            if (file.key === 'goldrunner')
            {
                progress.fillRect(400, 500 - (value * 400), 60, value * 400);
            }
            else if (file.key === 'heroquest')
            {
                progress.fillRect(510, 500 - (value * 400), 60, value * 400);
            }
            else if (file.key === 'goa')
            {
                progress.fillRect(620, 500 - (value * 400), 60, value * 400);
            }

        });

        this.load.audio('goldrunner', 'assets/audio/Scyphe-Goldrunner_(Maccie_Pimp_Me Up_Remix).mp3');
        this.load.audio('heroquest', 'assets/audio/Totta-HeroQuest-Pophousedub-remix.mp3');
        this.load.audio('goa', 'assets/audio/tommy_in_goa.mp3');
    }

    create ()
    {
        const music = this.sound.add('goa');

        music.play();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] play animation during load ==========
class Example extends Phaser.Scene
{
    logo;
    constructor ()
    {
        super({
            pack: {
                files: [
                    {
                        type: 'spritesheet',
                        key: 'muybridge',
                        url: 'assets/animations/muybridge01.png',
                        frameConfig: { frameWidth: 119, frameHeight: 228 }
                    }
                ]
            }
        });
    }

    init ()
    {
        var config = {
            key: 'run',
            frames: 'muybridge',
            frameRate: 15,
            repeat: -1
        };

        this.anims.create(config);
        this.add.sprite(400, 300, 'muybridge').play('run');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('phaser3-logo-alpha');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
    }

    create ()
    {
        var keys = this.textures.getTextureKeys();

        for (var i = 0; i < keys.length; i++)
        {
            var x = Phaser.Math.Between(0, 800);
            var y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }

        this.logo = this.add.image(400, 300, 'phaser3-logo-alpha');
    }

    update ()
    {
        this.logo.rotation += 0.01;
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


// ========== [loader > loader events] start loader manually ==========
class Example extends Phaser.Scene
{
    files = [];

    init ()
    {
        this.files.push('atari400');
        this.files.push('atari800');
        this.files.push('atari800xl');
        this.files.push('128x128');
        this.files.push('128x128-v2');
        this.files.push('a');
        this.files.push('advanced_wars_land');
        this.files.push('advanced_wars_tank');
        this.files.push('amiga-cursor');
        this.files.push('aqua_ball');
        this.files.push('arrow');
        this.files.push('arrows');
        this.files.push('asteroids_ship');
        this.files.push('asteroids_ship_white');
        this.files.push('asuna_by_vali233');
        this.files.push('atari1200xl');
        this.files.push('b');
        this.files.push('baddie_cat_1');
        this.files.push('balls');
        this.files.push('beball1');
        this.files.push('bikkuriman');
        this.files.push('block');
        this.files.push('blue_ball');
        this.files.push('bluebar');
        this.files.push('bluemetal_32x32x4');
        this.files.push('bobs-by-cleathley');
        this.files.push('bsquadron1');
        this.files.push('bsquadron2');
        this.files.push('bsquadron3');
        this.files.push('budbrain_chick');
        this.files.push('bullet');
        this.files.push('bunny');
        this.files.push('cakewalk');
        this.files.push('car');
        this.files.push('carrot');
        this.files.push('centroid');
        this.files.push('chain');
        this.files.push('chick');
        this.files.push('chunk');
        this.files.push('clown');
        this.files.push('coin');
        this.files.push('cokecan');
        this.files.push('columns-blue');
        this.files.push('columns-orange');
        this.files.push('columns-red');
        this.files.push('copy-that-floppy');
        this.files.push('crate');
        this.files.push('crate32');
        this.files.push('cursor-rotate');
        this.files.push('darkwing_crazy');
        this.files.push('default');
        this.files.push('diamond');
        this.files.push('dragcircle');
        this.files.push('drawcursor');
        this.files.push('dude');
        this.files.push('eggplant');
        this.files.push('elephant');
        this.files.push('enemy-bullet');
        this.files.push('exocet_spaceman');
        this.files.push('explosion');
        this.files.push('eyes');
        this.files.push('firstaid');
        this.files.push('flectrum');
        this.files.push('flectrum2');
        this.files.push('fork');
        this.files.push('fuji');
        this.files.push('gameboy_seize_color_40x60');
        this.files.push('gem');
        this.files.push('gem-blue-16x16x4');
        this.files.push('gem-green-16x16x4');
        this.files.push('gem-red-16x16x4');
        this.files.push('ghost');
        this.files.push('green_ball');
        this.files.push('healthbar');
        this.files.push('helix');
        this.files.push('hello');
        this.files.push('hotdog');
        this.files.push('humstar');
        this.files.push('ilkke');
        this.files.push('interference_ball_48x48');
        this.files.push('interference_tunnel');
        this.files.push('jets');
        this.files.push('kirito_by_vali233');
        this.files.push('lemming');
        this.files.push('loop');
        this.files.push('maggot');
        this.files.push('master');
        this.files.push('melon');
        this.files.push('mine');
        this.files.push('mouse_jim_sachs');
        this.files.push('mushroom');
        this.files.push('mushroom2');
        this.files.push('onion');
        this.files.push('orange-cat1');
        this.files.push('orange-cat2');
        this.files.push('orb-blue');
        this.files.push('orb-green');
        this.files.push('orb-red');
        this.files.push('oz_pov_melting_disk');
        this.files.push('palm-tree-left');
        this.files.push('palm-tree-right');
        this.files.push('pangball');
        this.files.push('parsec');
        this.files.push('particle1');
        this.files.push('pepper');
        this.files.push('phaser');
        this.files.push('phaser-dude');
        this.files.push('phaser-ship');
        this.files.push('phaser_tiny');
        this.files.push('phaser1');
        this.files.push('phaser2');
        this.files.push('pineapple');
        this.files.push('plane');
        this.files.push('platform');
        this.files.push('player');
        this.files.push('purple_ball');
        this.files.push('ra_dont_crack_under_pressure');
        this.files.push('rain');
        this.files.push('red_ball');
        this.files.push('rgblaser');
        this.files.push('saw');
        this.files.push('shinyball');
        this.files.push('ship');
        this.files.push('shmup-baddie');
        this.files.push('shmup-baddie-bullet');
        this.files.push('shmup-baddie2');
        this.files.push('shmup-baddie3');
        this.files.push('shmup-boom');
        this.files.push('shmup-bullet');
        this.files.push('shmup-ship');
        this.files.push('shmup-ship2');
        this.files.push('skull');
        this.files.push('snowflake-pixel');
        this.files.push('sonic');
        this.files.push('sonic_havok_sanity');
        this.files.push('soundtracker');
        this.files.push('space-baddie');
        this.files.push('space-baddie-purple');
        this.files.push('spaceman');
        this.files.push('speakers');
        this.files.push('spikedball');
        this.files.push('spinObj_01');
        this.files.push('spinObj_02');
        this.files.push('spinObj_03');
        this.files.push('spinObj_04');
        this.files.push('spinObj_05');
        this.files.push('spinObj_06');
        this.files.push('spinObj_07');
        this.files.push('spinObj_08');
        this.files.push('splat');
        this.files.push('steelbox');
        this.files.push('strip1');
        this.files.push('strip2');
        this.files.push('tetrisblock1');
        this.files.push('tetrisblock2');
        this.files.push('tetrisblock3');
        this.files.push('thrust_ship');
        this.files.push('thrust_ship2');
        this.files.push('tinycar');
        this.files.push('tomato');
        this.files.push('treasure_trap');
        this.files.push('tree-european');
        this.files.push('ufo');
        this.files.push('vu');
        this.files.push('wabbit');
        this.files.push('wasp');
        this.files.push('wizball');
        this.files.push('x2kship');
        this.files.push('xenon2_bomb');
        this.files.push('xenon2_ship');
        this.files.push('yellow_ball');
        this.files.push('zelda-hearts');
        this.files.push('zelda-life');
    }

    create ()
    {
        const text = this.add.text(10, 10, 'Click to start the loader', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerup', function ()
        {

            text.setVisible(false);

            this.load.setPath('assets/sprites/');

            this.load.on('filecomplete', this.addNextFile, this);

            //  It needs _something_ in the queue, or `start` will just exit immediately.
            this.load.image('atari130xe');

            this.load.start();

        }, this);
    }

    addNextFile (key, type, texture)
    {
        const x = Phaser.Math.Between(0, 800);
        const y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, key);

        const nextFile = this.files.pop();

        if (nextFile)
        {
            this.load.image(nextFile);
        }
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


// ========== [loader > loader events] test loading files already loaded ==========
class Example extends Phaser.Scene
{
    text;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('128x128');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('asuna_by_vali233');
        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('atari1200xl');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('flectrum');
        this.load.image('fork');
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(100, 700);
            const y = Phaser.Math.Between(30, 300);

            this.add.image(x, y, keys[i]).setOrigin(0.5, 0);
        }

        this.text = this.add.text(10, 10, 'Click to start the loader', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerup', function ()
        {
      
            this.text.setText('Loading again ...');

            this.load.setPath('assets/sprites/');

            this.load.once('complete', this.subLoadCompleted, this);

            //  Load all the same files again to test we still get the complete event
            this.load.image('128x128');
            this.load.image('amiga-cursor');
            this.load.image('aqua_ball');
            this.load.image('arrow');
            this.load.image('asuna_by_vali233');
            this.load.image('atari130xe');
            this.load.image('atari400');
            this.load.image('atari800');
            this.load.image('atari800xl');
            this.load.image('atari1200xl');
            this.load.image('balls');
            this.load.image('beball1');
            this.load.image('bikkuriman');
            this.load.image('block');
            this.load.image('blue_ball');
            this.load.image('bluebar');
            this.load.image('bsquadron1');
            this.load.image('bsquadron2');
            this.load.image('bsquadron3');
            this.load.image('budbrain_chick');
            this.load.image('bullet');
            this.load.image('bunny');
            this.load.image('cakewalk');
            this.load.image('flectrum');
            this.load.image('fork');

            this.load.start();
        
        }, this);
    }

    subLoadCompleted ()
    {
        this.text.setText('Load Complete');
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


// ========== [loader > loader events] add files during load ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('atari130xe');

        this.load.once('filecomplete', this.addFiles, this);
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }
    }

    addFiles ()
    {
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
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


// ========== [loader > loader events] destroy game during load ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const text = this.add.text(10, 10, 'Click to start the loader', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerup', function ()
        {
      
            text.setText('Click to destroy game instance');

            this.load.setPath('assets/sprites/');

            this.load.image('atari130xe');
            this.load.image('atari400');
            this.load.image('atari800');
            this.load.image('atari800xl');
            this.load.image('128x128');
            this.load.image('128x128-v2');
            this.load.image('a');
            this.load.image('advanced_wars_land');
            this.load.image('advanced_wars_tank');
            this.load.image('amiga-cursor');
            this.load.image('aqua_ball');
            this.load.image('arrow');
            this.load.image('arrows');
            this.load.image('asteroids_ship');
            this.load.image('asteroids_ship_white');
            this.load.image('asuna_by_vali233');
            this.load.image('atari1200xl');
            this.load.image('b');
            this.load.image('baddie_cat_1');
            this.load.image('balls');
            this.load.image('beball1');
            this.load.image('bikkuriman');
            this.load.image('block');
            this.load.image('blue_ball');
            this.load.image('bluebar');
            this.load.image('bluemetal_32x32x4');
            this.load.image('bobs-by-cleathley');
            this.load.image('bsquadron1');
            this.load.image('bsquadron2');
            this.load.image('bsquadron3');
            this.load.image('budbrain_chick');
            this.load.image('bullet');
            this.load.image('bunny');
            this.load.image('cakewalk');
            this.load.image('car');
            this.load.image('carrot');
            this.load.image('centroid');
            this.load.image('chain');
            this.load.image('checkerboard');
            this.load.image('chick');
            this.load.image('chunk');
            this.load.image('clown');
            this.load.image('coin');
            this.load.image('cokecan');
            this.load.image('columns-blue');
            this.load.image('columns-orange');
            this.load.image('columns-red');
            this.load.image('copy-that-floppy');
            this.load.image('crate');
            this.load.image('crate32');
            this.load.image('cursor-rotate');
            this.load.image('darkwing_crazy');
            this.load.image('default');
            this.load.image('diamond');
            this.load.image('dragcircle');
            this.load.image('drawcursor');
            this.load.image('dude');
            this.load.image('eggplant');
            this.load.image('elephant');
            this.load.image('enemy-bullet');
            this.load.image('exocet_spaceman');
            this.load.image('explosion');
            this.load.image('eyes');
            this.load.image('firstaid');
            this.load.image('fish-136x80');
            this.load.image('flectrum');
            this.load.image('flectrum2');
            this.load.image('fork');
            this.load.image('fruitnveg32wh37');
            this.load.image('fruitnveg64wh37');
            this.load.image('fuji');
            this.load.image('gameboy_seize_color_40x60');
            this.load.image('gem');
            this.load.image('gem-blue-16x16x4');
            this.load.image('gem-green-16x16x4');
            this.load.image('gem-red-16x16x4');
            this.load.image('ghost');
            this.load.image('green_ball');
            this.load.image('healthbar');
            this.load.image('helix');
            this.load.image('hello');
            this.load.image('hotdog');
            this.load.image('humstar');
            this.load.image('ilkke');
            this.load.image('interference_ball_48x48');
            this.load.image('interference_tunnel');
            this.load.image('jets');
            this.load.image('kirito_by_vali233');
            this.load.image('lemming');
            this.load.image('longarrow');
            this.load.image('longarrow-down');
            this.load.image('longarrow-white');
            this.load.image('longarrow2');
            this.load.image('loop');
            this.load.image('maggot');
            this.load.image('magnify-glass-inside');
            this.load.image('magnify-glass-outside');
            this.load.image('mask1');
            this.load.image('mask2');
            this.load.image('master');
            this.load.image('melon');
            this.load.image('metalface78x92');
            this.load.image('metalslug_monster39x40');
            this.load.image('metalslug_mummy37x45');
            this.load.image('mine');
            this.load.image('mouse_jim_sachs');
            this.load.image('mushroom');
            this.load.image('mushroom2');
            this.load.image('onion');
            this.load.image('orange-cat1');
            this.load.image('orange-cat2');
            this.load.image('orb-blue');
            this.load.image('orb-green');
            this.load.image('orb-red');
            this.load.image('oz_pov_melting_disk');
            this.load.image('pacman_by_oz_28x28');
            this.load.image('palm-tree-left');
            this.load.image('palm-tree-right');
            this.load.image('pangball');
            this.load.image('parsec');
            this.load.image('particle1');
            this.load.image('pepper');
            this.load.image('phaser');
            this.load.image('phaser-dude');
            this.load.image('phaser-large');
            this.load.image('phaser-ship');
            this.load.image('phaser_tiny');
            this.load.image('phaser1');
            this.load.image('phaser2');
            this.load.image('phaser3-logo-alpha');
            this.load.image('pineapple');
            this.load.image('plane');
            this.load.image('platform');
            this.load.image('player');
            this.load.image('purple_ball');
            this.load.image('ra_dont_crack_under_pressure');
            this.load.image('rain');
            this.load.image('red_ball');
            this.load.image('rgblaser');
            this.load.image('saw');
            this.load.image('shinyball');
            this.load.image('ship');
            this.load.image('shmup-baddie');
            this.load.image('shmup-baddie-bullet');
            this.load.image('shmup-baddie2');
            this.load.image('shmup-baddie3');
            this.load.image('shmup-boom');
            this.load.image('shmup-bullet');
            this.load.image('shmup-ship');
            this.load.image('shmup-ship2');
            this.load.image('skull');
            this.load.image('slime');
            this.load.image('slimeeyes');
            this.load.image('snake');
            this.load.image('snowflake-pixel');
            this.load.image('snowflakes');
            this.load.image('snowflakes_large');
            this.load.image('sonic');
            this.load.image('sonic_havok_sanity');
            this.load.image('soundtracker');
            this.load.image('space-baddie');
            this.load.image('space-baddie-purple');
            this.load.image('spaceman');
            this.load.image('speakers');
            this.load.image('spikedball');
            this.load.image('spinObj_01');
            this.load.image('spinObj_02');
            this.load.image('spinObj_03');
            this.load.image('spinObj_04');
            this.load.image('spinObj_05');
            this.load.image('spinObj_06');
            this.load.image('spinObj_07');
            this.load.image('spinObj_08');
            this.load.image('splat');
            this.load.image('steelbox');
            this.load.image('stormlord-dragon96x64');
            this.load.image('strip1');
            this.load.image('strip2');
            this.load.image('tetrisblock1');
            this.load.image('tetrisblock2');
            this.load.image('tetrisblock3');
            this.load.image('thrust_ship');
            this.load.image('thrust_ship2');
            this.load.image('tinycar');
            this.load.image('tomato');
            this.load.image('treasure_trap');
            this.load.image('tree-european');
            this.load.image('ufo');
            this.load.image('ukko-fujilogy-texture-64x64');
            this.load.image('vu');
            this.load.image('wabbit');
            this.load.image('wasp');
            this.load.image('wizball');
            this.load.image('x2kship');
            this.load.image('xenon2_bomb');
            this.load.image('xenon2_ship');
            this.load.image('yellow_ball');
            this.load.image('zelda-hearts');
            this.load.image('zelda-life');

            this.load.on('filecomplete', this.addNextFile, this);

            this.load.start();
        
            this.input.once('pointerup', function ()
            {

                console.log('nuked');
                this.game.destroy();

            }, this);

        }, this);
    }

    addNextFile (key, type, texture)
    {
        const x = Phaser.Math.Between(0, 800);
        const y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, key);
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


// ========== [loader > loader events] display file as loaded ==========
class Example extends Phaser.Scene
{
    files = [];

    init ()
    {
        this.files.push('atari400');
        this.files.push('atari800');
        this.files.push('atari800xl');
        this.files.push('128x128');
        this.files.push('128x128-v2');
        this.files.push('a');
        this.files.push('advanced_wars_land');
        this.files.push('advanced_wars_tank');
        this.files.push('amiga-cursor');
        this.files.push('aqua_ball');
        this.files.push('arrow');
        this.files.push('arrows');
        this.files.push('asteroids_ship');
        this.files.push('asteroids_ship_white');
        this.files.push('asuna_by_vali233');
        this.files.push('atari1200xl');
        this.files.push('b');
        this.files.push('baddie_cat_1');
        this.files.push('balls');
        this.files.push('beball1');
        this.files.push('bikkuriman');
        this.files.push('block');
        this.files.push('blue_ball');
        this.files.push('bluebar');
        this.files.push('bluemetal_32x32x4');
        this.files.push('bobs-by-cleathley');
        this.files.push('bsquadron1');
        this.files.push('bsquadron2');
        this.files.push('bsquadron3');
        this.files.push('budbrain_chick');
        this.files.push('bullet');
        this.files.push('bunny');
        this.files.push('cakewalk');
        this.files.push('car');
        this.files.push('carrot');
        this.files.push('centroid');
        this.files.push('chain');
        this.files.push('chick');
        this.files.push('chunk');
        this.files.push('clown');
        this.files.push('coin');
        this.files.push('cokecan');
        this.files.push('columns-blue');
        this.files.push('columns-orange');
        this.files.push('columns-red');
        this.files.push('copy-that-floppy');
        this.files.push('crate');
        this.files.push('crate32');
        this.files.push('cursor-rotate');
        this.files.push('darkwing_crazy');
        this.files.push('default');
        this.files.push('diamond');
        this.files.push('dragcircle');
        this.files.push('drawcursor');
        this.files.push('dude');
        this.files.push('eggplant');
        this.files.push('elephant');
        this.files.push('enemy-bullet');
        this.files.push('exocet_spaceman');
        this.files.push('explosion');
        this.files.push('eyes');
        this.files.push('firstaid');
        this.files.push('flectrum');
        this.files.push('flectrum2');
        this.files.push('fork');
        this.files.push('fuji');
        this.files.push('gameboy_seize_color_40x60');
        this.files.push('gem');
        this.files.push('gem-blue-16x16x4');
        this.files.push('gem-green-16x16x4');
        this.files.push('gem-red-16x16x4');
        this.files.push('ghost');
        this.files.push('green_ball');
        this.files.push('healthbar');
        this.files.push('helix');
        this.files.push('hello');
        this.files.push('hotdog');
        this.files.push('humstar');
        this.files.push('ilkke');
        this.files.push('interference_ball_48x48');
        this.files.push('interference_tunnel');
        this.files.push('jets');
        this.files.push('kirito_by_vali233');
        this.files.push('lemming');
        this.files.push('loop');
        this.files.push('maggot');
        this.files.push('master');
        this.files.push('melon');
        this.files.push('mine');
        this.files.push('mouse_jim_sachs');
        this.files.push('mushroom');
        this.files.push('mushroom2');
        this.files.push('onion');
        this.files.push('orange-cat1');
        this.files.push('orange-cat2');
        this.files.push('orb-blue');
        this.files.push('orb-green');
        this.files.push('orb-red');
        this.files.push('oz_pov_melting_disk');
        this.files.push('palm-tree-left');
        this.files.push('palm-tree-right');
        this.files.push('pangball');
        this.files.push('parsec');
        this.files.push('particle1');
        this.files.push('pepper');
        this.files.push('phaser');
        this.files.push('phaser-dude');
        this.files.push('phaser-ship');
        this.files.push('phaser_tiny');
        this.files.push('phaser1');
        this.files.push('phaser2');
        this.files.push('pineapple');
        this.files.push('plane');
        this.files.push('platform');
        this.files.push('player');
        this.files.push('purple_ball');
        this.files.push('ra_dont_crack_under_pressure');
        this.files.push('rain');
        this.files.push('red_ball');
        this.files.push('rgblaser');
        this.files.push('saw');
        this.files.push('shinyball');
        this.files.push('ship');
        this.files.push('shmup-baddie');
        this.files.push('shmup-baddie-bullet');
        this.files.push('shmup-baddie2');
        this.files.push('shmup-baddie3');
        this.files.push('shmup-boom');
        this.files.push('shmup-bullet');
        this.files.push('shmup-ship');
        this.files.push('shmup-ship2');
        this.files.push('skull');
        this.files.push('snowflake-pixel');
        this.files.push('sonic');
        this.files.push('sonic_havok_sanity');
        this.files.push('soundtracker');
        this.files.push('space-baddie');
        this.files.push('space-baddie-purple');
        this.files.push('spaceman');
        this.files.push('speakers');
        this.files.push('spikedball');
        this.files.push('spinObj_01');
        this.files.push('spinObj_02');
        this.files.push('spinObj_03');
        this.files.push('spinObj_04');
        this.files.push('spinObj_05');
        this.files.push('spinObj_06');
        this.files.push('spinObj_07');
        this.files.push('spinObj_08');
        this.files.push('splat');
        this.files.push('steelbox');
        this.files.push('strip1');
        this.files.push('strip2');
        this.files.push('tetrisblock1');
        this.files.push('tetrisblock2');
        this.files.push('tetrisblock3');
        this.files.push('thrust_ship');
        this.files.push('thrust_ship2');
        this.files.push('tinycar');
        this.files.push('tomato');
        this.files.push('treasure_trap');
        this.files.push('tree-european');
        this.files.push('ufo');
        this.files.push('vu');
        this.files.push('wabbit');
        this.files.push('wasp');
        this.files.push('wizball');
        this.files.push('x2kship');
        this.files.push('xenon2_bomb');
        this.files.push('xenon2_ship');
        this.files.push('yellow_ball');
        this.files.push('zelda-hearts');
        this.files.push('zelda-life');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.on('filecomplete', this.showFile, this);

        this.load.image('atari130xe');
    }

    create ()
    {
    }

    showFile (key, type, texture)
    {
        const x = Phaser.Math.Between(0, 800);
        const y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, key);

        const nextFile = this.files.pop();

        if (nextFile)
        {
            this.load.image(nextFile);
        }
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


// ========== [loader > loader events] file complete event with key ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg');

        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');

        this.load.on('filecomplete-image-taikodrummaster', this.addImage, this);
    }

    addImage (key, file)
    {
        this.add.image(400, 300, key);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] file complete event ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.on('filecomplete', function (key, file) {

        //     this.add.image(400, 300, key);

        // }, this);

        this.load.image('taikodrummaster', 'assets/pics/taikodrummaster.jpg').on('filecomplete', this.addImage, this);

        this.load.image('sukasuka-chtholly', 'assets/pics/sukasuka-chtholly.png');
    }

    addImage (key, file)
    {
        this.add.image(400, 300, key);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] file progress event ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.add.image(400, 300, 'bear').setScale(2);

        const progress = this.add.graphics();

        this.load.on('fileprogress', (file, value) =>
        {

            if (file.key === 'goldrunner')
            {
                progress.clear();
                progress.fillStyle(0xffffff, 0.4);
                progress.fillRect(450, 500 - (value * 400), 200, value * 400);
            }

        });

        this.load.on('complete', () =>
        {

            progress.destroy();

        });

        this.load.audio('goldrunner', 'assets/audio/Scyphe-Goldrunner_(Maccie_Pimp_Me Up_Remix).mp3');
    }

    create ()
    {
        const music = this.sound.add('goldrunner');

        music.play();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] load 200 image files ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('phaser3-logo-alpha');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }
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


// ========== [loader > loader events] load from external url ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/pics/');
        this.load.image('taikodrummaster', 'taikodrummaster.jpg');
        this.load.image('sukasuka-chtholly', 'http://labs.phaser.io/assets/pics/sukasuka-chtholly.png');
    }

    create ()
    {
        this.add.image(400, 300, 'taikodrummaster');
        this.add.image(400, 300, 'sukasuka-chtholly');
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


// ========== [loader > loader events] load progress ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {

            progress.clear();
            progress.fillStyle(0xffffff, 1);
            progress.fillRect(0, 270, 800 * value, 60);

        });

        this.load.on('complete', () =>
        {

            progress.destroy();

        });

        //  Now let's load a huge stack of files!

        this.load.setPath('assets/sprites/');

        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }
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


// ========== [loader > loader events] multi file progress event ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.add.image(400, 300, 'bear').setScale(2);

        const progress = this.add.graphics();
        
        progress.fillStyle(0xffffff);

        //  3 progress bars, one per file.

        this.load.on('fileprogress', (file, value) =>
        {

            // progress.clear();

            if (file.key === 'goldrunner')
            {
                progress.fillRect(400, 500 - (value * 400), 60, value * 400);
            }
            else if (file.key === 'heroquest')
            {
                progress.fillRect(510, 500 - (value * 400), 60, value * 400);
            }
            else if (file.key === 'goa')
            {
                progress.fillRect(620, 500 - (value * 400), 60, value * 400);
            }

        });

        this.load.audio('goldrunner', 'assets/audio/Scyphe-Goldrunner_(Maccie_Pimp_Me Up_Remix).mp3');
        this.load.audio('heroquest', 'assets/audio/Totta-HeroQuest-Pophousedub-remix.mp3');
        this.load.audio('goa', 'assets/audio/tommy_in_goa.mp3');
    }

    create ()
    {
        const music = this.sound.add('goa');

        music.play();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [loader > loader events] play animation during load ==========
class Example extends Phaser.Scene
{
    logo;
    constructor ()
    {
        super({
            pack: {
                files: [
                    {
                        type: 'spritesheet',
                        key: 'muybridge',
                        url: 'assets/animations/muybridge01.png',
                        frameConfig: { frameWidth: 119, frameHeight: 228 }
                    }
                ]
            }
        });
    }

    init ()
    {
        var config = {
            key: 'run',
            frames: 'muybridge',
            frameRate: 15,
            repeat: -1
        };

        this.anims.create(config);
        this.add.sprite(400, 300, 'muybridge').play('run');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('128x128');
        this.load.image('128x128-v2');
        this.load.image('a');
        this.load.image('advanced_wars_land');
        this.load.image('advanced_wars_tank');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('arrows');
        this.load.image('asteroids_ship');
        this.load.image('asteroids_ship_white');
        this.load.image('asuna_by_vali233');
        this.load.image('atari1200xl');
        this.load.image('b');
        this.load.image('baddie_cat_1');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bluemetal_32x32x4');
        this.load.image('bobs-by-cleathley');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('car');
        this.load.image('carrot');
        this.load.image('centroid');
        this.load.image('chain');
        this.load.image('checkerboard');
        this.load.image('chick');
        this.load.image('chunk');
        this.load.image('clown');
        this.load.image('coin');
        this.load.image('cokecan');
        this.load.image('columns-blue');
        this.load.image('columns-orange');
        this.load.image('columns-red');
        this.load.image('copy-that-floppy');
        this.load.image('crate');
        this.load.image('crate32');
        this.load.image('cursor-rotate');
        this.load.image('darkwing_crazy');
        this.load.image('default');
        this.load.image('diamond');
        this.load.image('dragcircle');
        this.load.image('drawcursor');
        this.load.image('dude');
        this.load.image('eggplant');
        this.load.image('elephant');
        this.load.image('enemy-bullet');
        this.load.image('exocet_spaceman');
        this.load.image('explosion');
        this.load.image('eyes');
        this.load.image('firstaid');
        this.load.image('fish-136x80');
        this.load.image('flectrum');
        this.load.image('flectrum2');
        this.load.image('fork');
        this.load.image('fruitnveg32wh37');
        this.load.image('fruitnveg64wh37');
        this.load.image('fuji');
        this.load.image('gameboy_seize_color_40x60');
        this.load.image('gem');
        this.load.image('gem-blue-16x16x4');
        this.load.image('gem-green-16x16x4');
        this.load.image('gem-red-16x16x4');
        this.load.image('ghost');
        this.load.image('green_ball');
        this.load.image('healthbar');
        this.load.image('helix');
        this.load.image('hello');
        this.load.image('hotdog');
        this.load.image('humstar');
        this.load.image('ilkke');
        this.load.image('interference_ball_48x48');
        this.load.image('interference_tunnel');
        this.load.image('jets');
        this.load.image('kirito_by_vali233');
        this.load.image('lemming');
        this.load.image('longarrow');
        this.load.image('longarrow-down');
        this.load.image('longarrow-white');
        this.load.image('longarrow2');
        this.load.image('loop');
        this.load.image('maggot');
        this.load.image('magnify-glass-inside');
        this.load.image('magnify-glass-outside');
        this.load.image('mask1');
        this.load.image('mask2');
        this.load.image('master');
        this.load.image('melon');
        this.load.image('metalface78x92');
        this.load.image('metalslug_monster39x40');
        this.load.image('metalslug_mummy37x45');
        this.load.image('mine');
        this.load.image('mouse_jim_sachs');
        this.load.image('mushroom');
        this.load.image('mushroom2');
        this.load.image('onion');
        this.load.image('orange-cat1');
        this.load.image('orange-cat2');
        this.load.image('orb-blue');
        this.load.image('orb-green');
        this.load.image('orb-red');
        this.load.image('oz_pov_melting_disk');
        this.load.image('pacman_by_oz_28x28');
        this.load.image('palm-tree-left');
        this.load.image('palm-tree-right');
        this.load.image('pangball');
        this.load.image('parsec');
        this.load.image('particle1');
        this.load.image('pepper');
        this.load.image('phaser');
        this.load.image('phaser-dude');
        this.load.image('phaser-large');
        this.load.image('phaser-ship');
        this.load.image('phaser_tiny');
        this.load.image('phaser1');
        this.load.image('phaser2');
        this.load.image('phaser3-logo-alpha');
        this.load.image('pineapple');
        this.load.image('plane');
        this.load.image('platform');
        this.load.image('player');
        this.load.image('purple_ball');
        this.load.image('ra_dont_crack_under_pressure');
        this.load.image('rain');
        this.load.image('red_ball');
        this.load.image('rgblaser');
        this.load.image('saw');
        this.load.image('shinyball');
        this.load.image('ship');
        this.load.image('shmup-baddie');
        this.load.image('shmup-baddie-bullet');
        this.load.image('shmup-baddie2');
        this.load.image('shmup-baddie3');
        this.load.image('shmup-boom');
        this.load.image('shmup-bullet');
        this.load.image('shmup-ship');
        this.load.image('shmup-ship2');
        this.load.image('skull');
        this.load.image('slime');
        this.load.image('slimeeyes');
        this.load.image('snake');
        this.load.image('snowflake-pixel');
        this.load.image('snowflakes');
        this.load.image('snowflakes_large');
        this.load.image('sonic');
        this.load.image('sonic_havok_sanity');
        this.load.image('soundtracker');
        this.load.image('space-baddie');
        this.load.image('space-baddie-purple');
        this.load.image('spaceman');
        this.load.image('speakers');
        this.load.image('spikedball');
        this.load.image('spinObj_01');
        this.load.image('spinObj_02');
        this.load.image('spinObj_03');
        this.load.image('spinObj_04');
        this.load.image('spinObj_05');
        this.load.image('spinObj_06');
        this.load.image('spinObj_07');
        this.load.image('spinObj_08');
        this.load.image('splat');
        this.load.image('steelbox');
        this.load.image('stormlord-dragon96x64');
        this.load.image('strip1');
        this.load.image('strip2');
        this.load.image('tetrisblock1');
        this.load.image('tetrisblock2');
        this.load.image('tetrisblock3');
        this.load.image('thrust_ship');
        this.load.image('thrust_ship2');
        this.load.image('tinycar');
        this.load.image('tomato');
        this.load.image('treasure_trap');
        this.load.image('tree-european');
        this.load.image('ufo');
        this.load.image('ukko-fujilogy-texture-64x64');
        this.load.image('vu');
        this.load.image('wabbit');
        this.load.image('wasp');
        this.load.image('wizball');
        this.load.image('x2kship');
        this.load.image('xenon2_bomb');
        this.load.image('xenon2_ship');
        this.load.image('yellow_ball');
        this.load.image('zelda-hearts');
        this.load.image('zelda-life');
    }

    create ()
    {
        var keys = this.textures.getTextureKeys();

        for (var i = 0; i < keys.length; i++)
        {
            var x = Phaser.Math.Between(0, 800);
            var y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, keys[i]);
        }

        this.logo = this.add.image(400, 300, 'phaser3-logo-alpha');
    }

    update ()
    {
        this.logo.rotation += 0.01;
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


// ========== [loader > loader events] start loader manually ==========
class Example extends Phaser.Scene
{
    files = [];

    init ()
    {
        this.files.push('atari400');
        this.files.push('atari800');
        this.files.push('atari800xl');
        this.files.push('128x128');
        this.files.push('128x128-v2');
        this.files.push('a');
        this.files.push('advanced_wars_land');
        this.files.push('advanced_wars_tank');
        this.files.push('amiga-cursor');
        this.files.push('aqua_ball');
        this.files.push('arrow');
        this.files.push('arrows');
        this.files.push('asteroids_ship');
        this.files.push('asteroids_ship_white');
        this.files.push('asuna_by_vali233');
        this.files.push('atari1200xl');
        this.files.push('b');
        this.files.push('baddie_cat_1');
        this.files.push('balls');
        this.files.push('beball1');
        this.files.push('bikkuriman');
        this.files.push('block');
        this.files.push('blue_ball');
        this.files.push('bluebar');
        this.files.push('bluemetal_32x32x4');
        this.files.push('bobs-by-cleathley');
        this.files.push('bsquadron1');
        this.files.push('bsquadron2');
        this.files.push('bsquadron3');
        this.files.push('budbrain_chick');
        this.files.push('bullet');
        this.files.push('bunny');
        this.files.push('cakewalk');
        this.files.push('car');
        this.files.push('carrot');
        this.files.push('centroid');
        this.files.push('chain');
        this.files.push('chick');
        this.files.push('chunk');
        this.files.push('clown');
        this.files.push('coin');
        this.files.push('cokecan');
        this.files.push('columns-blue');
        this.files.push('columns-orange');
        this.files.push('columns-red');
        this.files.push('copy-that-floppy');
        this.files.push('crate');
        this.files.push('crate32');
        this.files.push('cursor-rotate');
        this.files.push('darkwing_crazy');
        this.files.push('default');
        this.files.push('diamond');
        this.files.push('dragcircle');
        this.files.push('drawcursor');
        this.files.push('dude');
        this.files.push('eggplant');
        this.files.push('elephant');
        this.files.push('enemy-bullet');
        this.files.push('exocet_spaceman');
        this.files.push('explosion');
        this.files.push('eyes');
        this.files.push('firstaid');
        this.files.push('flectrum');
        this.files.push('flectrum2');
        this.files.push('fork');
        this.files.push('fuji');
        this.files.push('gameboy_seize_color_40x60');
        this.files.push('gem');
        this.files.push('gem-blue-16x16x4');
        this.files.push('gem-green-16x16x4');
        this.files.push('gem-red-16x16x4');
        this.files.push('ghost');
        this.files.push('green_ball');
        this.files.push('healthbar');
        this.files.push('helix');
        this.files.push('hello');
        this.files.push('hotdog');
        this.files.push('humstar');
        this.files.push('ilkke');
        this.files.push('interference_ball_48x48');
        this.files.push('interference_tunnel');
        this.files.push('jets');
        this.files.push('kirito_by_vali233');
        this.files.push('lemming');
        this.files.push('loop');
        this.files.push('maggot');
        this.files.push('master');
        this.files.push('melon');
        this.files.push('mine');
        this.files.push('mouse_jim_sachs');
        this.files.push('mushroom');
        this.files.push('mushroom2');
        this.files.push('onion');
        this.files.push('orange-cat1');
        this.files.push('orange-cat2');
        this.files.push('orb-blue');
        this.files.push('orb-green');
        this.files.push('orb-red');
        this.files.push('oz_pov_melting_disk');
        this.files.push('palm-tree-left');
        this.files.push('palm-tree-right');
        this.files.push('pangball');
        this.files.push('parsec');
        this.files.push('particle1');
        this.files.push('pepper');
        this.files.push('phaser');
        this.files.push('phaser-dude');
        this.files.push('phaser-ship');
        this.files.push('phaser_tiny');
        this.files.push('phaser1');
        this.files.push('phaser2');
        this.files.push('pineapple');
        this.files.push('plane');
        this.files.push('platform');
        this.files.push('player');
        this.files.push('purple_ball');
        this.files.push('ra_dont_crack_under_pressure');
        this.files.push('rain');
        this.files.push('red_ball');
        this.files.push('rgblaser');
        this.files.push('saw');
        this.files.push('shinyball');
        this.files.push('ship');
        this.files.push('shmup-baddie');
        this.files.push('shmup-baddie-bullet');
        this.files.push('shmup-baddie2');
        this.files.push('shmup-baddie3');
        this.files.push('shmup-boom');
        this.files.push('shmup-bullet');
        this.files.push('shmup-ship');
        this.files.push('shmup-ship2');
        this.files.push('skull');
        this.files.push('snowflake-pixel');
        this.files.push('sonic');
        this.files.push('sonic_havok_sanity');
        this.files.push('soundtracker');
        this.files.push('space-baddie');
        this.files.push('space-baddie-purple');
        this.files.push('spaceman');
        this.files.push('speakers');
        this.files.push('spikedball');
        this.files.push('spinObj_01');
        this.files.push('spinObj_02');
        this.files.push('spinObj_03');
        this.files.push('spinObj_04');
        this.files.push('spinObj_05');
        this.files.push('spinObj_06');
        this.files.push('spinObj_07');
        this.files.push('spinObj_08');
        this.files.push('splat');
        this.files.push('steelbox');
        this.files.push('strip1');
        this.files.push('strip2');
        this.files.push('tetrisblock1');
        this.files.push('tetrisblock2');
        this.files.push('tetrisblock3');
        this.files.push('thrust_ship');
        this.files.push('thrust_ship2');
        this.files.push('tinycar');
        this.files.push('tomato');
        this.files.push('treasure_trap');
        this.files.push('tree-european');
        this.files.push('ufo');
        this.files.push('vu');
        this.files.push('wabbit');
        this.files.push('wasp');
        this.files.push('wizball');
        this.files.push('x2kship');
        this.files.push('xenon2_bomb');
        this.files.push('xenon2_ship');
        this.files.push('yellow_ball');
        this.files.push('zelda-hearts');
        this.files.push('zelda-life');
    }

    create ()
    {
        const text = this.add.text(10, 10, 'Click to start the loader', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerup', function ()
        {

            text.setVisible(false);

            this.load.setPath('assets/sprites/');

            this.load.on('filecomplete', this.addNextFile, this);

            //  It needs _something_ in the queue, or `start` will just exit immediately.
            this.load.image('atari130xe');

            this.load.start();

        }, this);
    }

    addNextFile (key, type, texture)
    {
        const x = Phaser.Math.Between(0, 800);
        const y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, key);

        const nextFile = this.files.pop();

        if (nextFile)
        {
            this.load.image(nextFile);
        }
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


// ========== [loader > loader events] test loading files already loaded ==========
class Example extends Phaser.Scene
{
    text;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites/');

        this.load.image('128x128');
        this.load.image('amiga-cursor');
        this.load.image('aqua_ball');
        this.load.image('arrow');
        this.load.image('asuna_by_vali233');
        this.load.image('atari130xe');
        this.load.image('atari400');
        this.load.image('atari800');
        this.load.image('atari800xl');
        this.load.image('atari1200xl');
        this.load.image('balls');
        this.load.image('beball1');
        this.load.image('bikkuriman');
        this.load.image('block');
        this.load.image('blue_ball');
        this.load.image('bluebar');
        this.load.image('bsquadron1');
        this.load.image('bsquadron2');
        this.load.image('bsquadron3');
        this.load.image('budbrain_chick');
        this.load.image('bullet');
        this.load.image('bunny');
        this.load.image('cakewalk');
        this.load.image('flectrum');
        this.load.image('fork');
    }

    create ()
    {
        const keys = this.textures.getTextureKeys();

        for (let i = 0; i < keys.length; i++)
        {
            const x = Phaser.Math.Between(100, 700);
            const y = Phaser.Math.Between(30, 300);

            this.add.image(x, y, keys[i]).setOrigin(0.5, 0);
        }

        this.text = this.add.text(10, 10, 'Click to start the loader', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerup', function ()
        {
      
            this.text.setText('Loading again ...');

            this.load.setPath('assets/sprites/');

            this.load.once('complete', this.subLoadCompleted, this);

            //  Load all the same files again to test we still get the complete event
            this.load.image('128x128');
            this.load.image('amiga-cursor');
            this.load.image('aqua_ball');
            this.load.image('arrow');
            this.load.image('asuna_by_vali233');
            this.load.image('atari130xe');
            this.load.image('atari400');
            this.load.image('atari800');
            this.load.image('atari800xl');
            this.load.image('atari1200xl');
            this.load.image('balls');
            this.load.image('beball1');
            this.load.image('bikkuriman');
            this.load.image('block');
            this.load.image('blue_ball');
            this.load.image('bluebar');
            this.load.image('bsquadron1');
            this.load.image('bsquadron2');
            this.load.image('bsquadron3');
            this.load.image('budbrain_chick');
            this.load.image('bullet');
            this.load.image('bunny');
            this.load.image('cakewalk');
            this.load.image('flectrum');
            this.load.image('fork');

            this.load.start();
        
        }, this);
    }

    subLoadCompleted ()
    {
        this.text.setText('Load Complete');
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


