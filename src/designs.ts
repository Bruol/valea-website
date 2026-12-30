const collections = {
  Astra: ["Solar Flare", "Pink Rigging", "Lunar Waltz"],
  Opus: ["Night Programme", "Full Moon", "Big Top Bill"],
  Neon: ["Clair de Lune", "Perigee", "Umbra & Violet"],
};

export const designs = Object.entries(collections).flatMap(([model, names]) =>
  names.map((name, index) => ({
    id: `${model.toLowerCase()}-${index + 1}`,
    label: `${model} ${index + 1}`,
    name,
  }))
);
