// Echo catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Photo sharing","Follow friends","Standard quality"]},{"id":"plus","label":"Plus","cents":900,"features":["Everything in Free","Exclusive audio drops","Ad-free browsing"]},{"id":"studio","label":"Pro","cents":1900,"features":["Everything in Plus","High-res uploads","Creator analytics"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Golden Hour", artist: "Mara Voss", album: "Sunroom Sessions", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Polaroid", artist: "The Cardigans Club", album: "Analog Hearts", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Rooftop Film", artist: "Nova Lane", album: "Analog Hearts", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Golden Hour (Slowed)", artist: "Mara Voss", album: "Sunroom Sessions", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Polaroid (Live)", artist: "The Cardigans Club", album: "Analog Hearts", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Rooftop Film (Remix)", artist: "Nova Lane", album: "Analog Hearts", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Mara Voss", album: "Sunroom Sessions", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "The Cardigans Club", album: "Analog Hearts", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Nova Lane", album: "Analog Hearts", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Mara Voss", album: "Sunroom Sessions", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Polaroid — Extended", artist: "The Cardigans Club", album: "Analog Hearts", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Rooftop Film — Deluxe Mix", artist: "Nova Lane", album: "Analog Hearts", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "Golden hour on 5th", place: "Explore", alt: "Warm sunset light across a city building" },
  { id: 'shore', title: "Weekend market", place: "Explore", alt: "Flowers and fruit at a street market" },
  { id: 'ridge', title: "Coast line", place: "Explore", alt: "Waves meeting a rocky shore" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
