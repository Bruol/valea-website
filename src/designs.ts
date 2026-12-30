export const designs = ["Astra", "Opus", "Neon"].flatMap(model =>
  [1, 2, 3].map(number => ({
    id: `${model.toLowerCase()}-${number}`,
    label: `${model} ${number}`,
  }))
);
