/* =====================================================================
   Diva Cam: Sing & Learn — ASSET MANIFEST
   ---------------------------------------------------------------------
   Drop your Gemini PNGs / WebPs / GIFs / MP3s into the matching folder
   with the EXACT filename below. No code changes needed: the app tries
   each file at startup and silently falls back to the built-in SVG art
   and synth/voice audio if a file is missing.

   To turn on a recorded voice line, put the MP3 in assets/audio/voice/
   named <line-id>.mp3 (ids are listed in AUDIO_SCRIPT.md) and add the
   id to `voiceClips` below — or set `autoDetectVoiceClips: true` to let
   the app probe every id automatically.
   ===================================================================== */
window.PG = window.PG || {};

PG.assetManifest = {
  // Character poses — assets/cam/
  cam: {
    // animation frames (js/sprites.js)
    clap1: 'assets/cam/diva_clap1.webp',
    clap2: 'assets/cam/diva_clap2.webp',
    twirl_back: 'assets/cam/diva_twirl_back.webp',
    dance_l: 'assets/cam/diva_dance_l.webp',
    dance_r: 'assets/cam/diva_dance_r.webp',
    sit: 'assets/cam/diva_sit.webp',
    peace: 'assets/cam/diva_peace.webp',
    blink: 'assets/cam/diva_blink.webp',

    idle_wave:  'assets/cam/diva_idle_wave.png',
    singing:    'assets/cam/diva_singing.png',
    celebrate:  'assets/cam/diva_celebrate.png',
    thinking:   'assets/cam/diva_thinking.png',
    reading:    'assets/cam/diva_reading.png',
    dancing:    'assets/cam/diva_dancing.png',
    sleepy:     'assets/cam/diva_sleepy.png',     // bedtime story (falls back to reading)
    detective:  'assets/cam/diva_detective.png',  // crown hunt story (falls back to thinking)
    hug:        'assets/cam/diva_hug.png',        // friendship moments (falls back to celebrate)
    // Glam Studio fashion show (runway walk cycle + model poses)
    walk1:      'assets/cam/diva_walk1.png',
    walk2:      'assets/cam/diva_walk2.png',
    walk3:      'assets/cam/diva_walk3.png',
    hip:        'assets/cam/diva_hip.png',
    kiss:       'assets/cam/diva_kiss.png',
    twirl:      'assets/cam/diva_twirl.png',
    point:      'assets/cam/diva_point.png',    // superstar point
    shades:     'assets/cam/diva_shades.png',   // sunglasses on, arms crossed
    jump:       'assets/cam/diva_jump.png'
  },

  // Backgrounds — assets/scenes/  (used as CSS cover backgrounds)
  scenes: {
    runway:     'assets/scenes/runway.jpg',
    castle_hub:  'assets/scenes/glam_house.jpg',
    garden:      'assets/scenes/enchanted_garden.jpg',
    stage:       'assets/scenes/starlight_stage.jpg',
    library:     'assets/scenes/story_lounge.jpg',
    counting:    'assets/scenes/counting_closet.jpg',
    studio:      'assets/scenes/design_studio.jpg',
    forest:      'assets/scenes/story_forest.jpg',
    tea_party:   'assets/scenes/story_tea_party.jpg',
    hero:        'assets/scenes/diva_cover.jpg',   // splash / title art
    rainbow:     'assets/scenes/story_rainbow_bridge.jpg',
    bedroom:     'assets/scenes/story_bedroom_night.jpg',
    winter:      'assets/scenes/glam_house_winter.jpg',     // home screen Dec–Feb + sticker scene
    sea:         'assets/scenes/under_the_sea.jpg',
    space:       'assets/scenes/outer_space.jpg',
    beach:       'assets/scenes/sunny_beach.jpg',
    petroom:     'assets/scenes/pet_room.jpg',     // My Pet room
    village:     'assets/scenes/village.jpg'       // Friends Village
  },

  // Props & stickers — assets/props/  (any missing one uses its emoji/SVG fallback)
  props: {
    // Friends Village characters (assets/friends/) — also usable as story props
    f_ollie: 'assets/friends/ollie_wave.png', f_ollie_cheer: 'assets/friends/ollie_cheer.png',
    f_pip: 'assets/friends/pip_wave.png', f_pip_cheer: 'assets/friends/pip_cheer.png',
    f_benny: 'assets/friends/benny_wave.png', f_benny_cheer: 'assets/friends/benny_cheer.png',
    f_daisy: 'assets/friends/daisy_wave.png', f_daisy_cheer: 'assets/friends/daisy_cheer.png',
    f_fifi: 'assets/friends/fifi_wave.png', f_fifi_cheer: 'assets/friends/fifi_cheer.png',
    f_gigi: 'assets/friends/gigi_wave.png', f_gigi_cheer: 'assets/friends/gigi_cheer.png',
    f_leo: 'assets/friends/leo_wave.png', f_leo_cheer: 'assets/friends/leo_cheer.png',
    f_ellie: 'assets/friends/ellie_wave.png', f_ellie_cheer: 'assets/friends/ellie_cheer.png',
    f_tico: 'assets/friends/tico_wave.png', f_tico_cheer: 'assets/friends/tico_cheer.png',

    songbird:     'assets/props/songbird.png',
    microphone:   'assets/props/sparkle_microphone.png',
    xylophone:    'assets/props/xylophone.png',
    tambourine:   'assets/props/tambourine.png',
    harp:         'assets/props/harp.png',
    drum:         'assets/props/drum.png',
    handbag:      'assets/decor/handbag.png',
    gem:          'assets/props/gem.png',
    cupcake:      'assets/props/cupcake.png',
    star:         'assets/props/star.png',
    heart:        'assets/props/heart.png',
    note:         'assets/props/music_note.png',
    bunny:        'assets/props/bunny.png',
    kitty:        'assets/props/kitty.png',
    owl:          'assets/props/owl.png',
    unicorn:      'assets/props/unicorn.png',
    basket:       'assets/props/royal_basket.png',
    chest:        'assets/props/treasure_chest.png',
    wand:         'assets/props/magic_wand.png',
    cloud:        'assets/props/cloud.png',
    flower:       'assets/props/flower.png',
    butterfly:    'assets/props/butterfly.png',
    rainbow:      'assets/props/rainbow.png',
    moon:         'assets/props/sleepy_moon.png',
    teddy:        'assets/props/teddy_bear.png',
    frog:         'assets/props/frog.png',
    duck:         'assets/props/duck.png',
    fox:          'assets/props/fox.png',
    snowman: 'assets/props/snowman.png',
    penguin: 'assets/props/penguin.png',
    polarbear: 'assets/props/polar_bear.png',
    mittens: 'assets/props/mittens.png',
    cocoa: 'assets/props/hot_cocoa.png',
    snowflake: 'assets/props/snowflake.png',
    sled: 'assets/props/sled.png',
    winterhat: 'assets/props/winter_hat.png',
    gingerbread: 'assets/props/gingerbread_house.png',
    fish: 'assets/props/fish.png',
    octopus: 'assets/props/octopus.png',
    starfish: 'assets/props/starfish.png',
    seashell: 'assets/props/seashell.png',
    turtle: 'assets/props/sea_turtle.png',
    seahorse: 'assets/props/seahorse.png',
    crab: 'assets/props/crab.png',
    jellyfish: 'assets/props/jellyfish.png',
    dolphin: 'assets/props/dolphin.png',
    rocket: 'assets/props/rocket.png',
    planet: 'assets/props/planet.png',
    alien: 'assets/props/alien_friend.png',
    shootingstar: 'assets/props/shooting_star.png',
    strawberry: 'assets/props/strawberry.png',
    icecream: 'assets/props/ice_cream.png',
    donut: 'assets/props/donut.png',
    cookie: 'assets/props/cookie.png',
    cake: 'assets/props/cake_slice.png'
  },

  // Coloring pages — assets/coloring/  (black line art on white, 1024x1024 PNG). Missing pages use built-in line art.
  coloring: {
    page01: 'assets/coloring/coloring_diva_cam.png',
    page02: 'assets/coloring/coloring_glam_house.png',
    page03: 'assets/coloring/coloring_03_songbird.png',
    page04: 'assets/coloring/coloring_star_shades.png',
    page05: 'assets/coloring/coloring_05_butterfly.png',
    page06: 'assets/coloring/coloring_06_cupcake.png',
    page07: 'assets/coloring/coloring_07_rainbow.png',
    page08: 'assets/coloring/coloring_star_mic.png',
    page09: 'assets/coloring/coloring_09_bunny.png',
    page10: 'assets/coloring/coloring_10_unicorn.png',
    page11: 'assets/coloring/coloring_11_ollie.png',
    page12: 'assets/coloring/coloring_12_pip.png',
    page13: 'assets/coloring/coloring_13_benny.png',
    page14: 'assets/coloring/coloring_14_daisy.png',
    page15: 'assets/coloring/coloring_15_fifi.png',
    page16: 'assets/coloring/coloring_16_leo.png',
    page17: 'assets/coloring/coloring_17_ellie.png',
    page18: 'assets/coloring/coloring_18_tico.png'
  },

  // Music beds (optional) — assets/audio/music/
  music: {
    hub_theme:     'assets/audio/music/hub_theme.mp3',
    abc_song:      'assets/audio/music/abc_song.mp3',
    count_march:   'assets/audio/music/count_march.mp3',
    rainbow_song:  'assets/audio/music/rainbow_song.mp3',
    feelings_song: 'assets/audio/music/feelings_song.mp3'
  },

  // Recorded voice lines — assets/audio/voice/<id>.mp3
  voiceFolder: 'assets/audio/voice/',
  voiceClips: [
    // e.g. 'hub_welcome', 'story1_p1'
  ],
  autoDetectVoiceClips: false,

  // Narrator defaults for the built-in Web Speech voice
  // Built-in device voice (used for any line without a recorded or generated clip).
  // Higher pitch + bright female voices sound younger; grown-ups can adjust pitch in settings.
  narrator: { rate: 0.95, pitch: 1.45, preferredVoices: ['Samantha', 'Ava', 'Google US English', 'Microsoft Jenny', 'Microsoft Aria', 'Karen', 'Tessa', 'Moira'] }
};
