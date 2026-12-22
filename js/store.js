/* Local save data — stickers, crowns, story progress, settings (localStorage, no tracking) */
(function () {
  const KEY = 'princessCam.v1';
  const defaults = () => ({
    settings: { voiceOn: true, musicVolume: 0.6, voiceRate: 0.95, voicePitch: 1.45, micMode: false, seasonal: true, tour: true, askFirst: true },
    stickers: ['cam_wave', 'star', 'heart', 'crown'],   // starter stickers
    completed: {},                                  // activityId -> times completed
    outfit: { dress: 'lavender', crown: 'tiara' },
    studioScene: 'castle', studioItems: [],
    pet: null                                       // My Pet (js/modules/pet.js)
  });
  let data;
  try { data = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (e) { data = defaults(); }
  data.settings = Object.assign(defaults().settings, data.settings);
  // the old crowns became hats: anything saved from before goes back to her star sunglasses
  if (data.outfit && data.outfit.crown !== 'tiara' && !/^hat_/.test(data.outfit.crown || '')) data.outfit.crown = 'tiara';

  PG.store = {
    get: () => data,
    save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} },
    reset() { data = defaults(); this.save(); },
    complete(id) { data.completed[id] = (data.completed[id] || 0) + 1; this.save(); },
    // award the next locked sticker; returns sticker id or null
    // difficulty grows each time an activity is finished: 1 → 2 → 3
    level(id) { return Math.min(3, 1 + (data.completed[id] || 0)); },
    award() {
      const next = PG.STICKERS.find(s => !data.stickers.includes(s.id));
      if (!next) return null;
      data.stickers.push(next.id); this.save(); return next.id;
    }
  };

  // Sticker catalog (data/studio.json "stickers"): id, emoji fallback, prop key, spoken name — earned in order
  PG.STICKERS = PG.content.list('studio.stickers');
  if (!data.stickers.includes('cam_wave')) data.stickers.unshift('cam_wave');
  PG.level = id => PG.store.level(id);
  PG.levelBadge = id => { const l = PG.store.level(id); return `<span class="lvl" aria-hidden="true">${'⭐'.repeat(l)}</span>`; };
})();
