// What each arena's light, water and air are like. Live things are lit to match the painted ground.
export const LOOKS = {
  rootwater: { name: 'Rootwater', sun: [-0.62, 0.72, 0.30], sunC: '#ffdcaa', sunK: 3.7, env: [[0.42, 0.56, 0.62], [0.74, 0.80, 0.66], [0.20, 0.24, 0.12]], envK: 1.05, rim: [0.34, 0.36, 0.30], water: { deep: [1.15, 0.42, 0.50], scat: [0.020, 0.085, 0.070], sky: [0.42, 0.62, 0.62], sun: [1.0, 0.92, 0.7] }, dust: '#a89a6c', bits: ['#5f7a35', '#7d9440', '#8a7a4a'], air: 'leaf', airC: ['#7f9a45', '#a8a24e', '#5d7d3a'], mist: '#b9c7b0' },
  larchfall: { name: 'Larchfall', sun: [-0.55, 0.52, 0.42], sunC: '#ffc27a', sunK: 3.3, env: [[0.52, 0.56, 0.72], [0.98, 0.78, 0.56], [0.26, 0.18, 0.11]], envK: 0.7, rim: [0.44, 0.32, 0.20], water: { deep: [0.95, 0.42, 0.34], scat: [0.022, 0.070, 0.085], sky: [0.66, 0.58, 0.52], sun: [1.0, 0.78, 0.5] }, dust: '#b8935f', bits: ['#c4762c', '#d39a34', '#8b5a2c'], air: 'leaf', airC: ['#d9882f', '#e2ad3c', '#b5541f'], mist: '#dcc3a0' },
  lanternrow: { name: 'Lantern Row', sun: [-0.42, 0.80, -0.30], sunC: '#9db8ea', sunK: 1.7, env: [[0.10, 0.15, 0.30], [0.34, 0.30, 0.34], [0.16, 0.11, 0.08]], envK: 1.05, rim: [0.30, 0.42, 0.70], water: { deep: [0.9, 0.55, 0.42], scat: [0.010, 0.030, 0.060], sky: [0.34, 0.42, 0.66], sun: [0.75, 0.85, 1.0] }, dust: '#8f8a86', bits: ['#7d7872', '#5e5a58', '#94826a'], air: 'snow', airC: ['#dfe8f5', '#c8d6ea', '#ffffff'], mist: '#7484a6' },
};
export const ARENAS = [['rootwater', 0], ['larchfall', 400], ['lanternrow', 1000]];
export const MINE = '#2b78f0', THEIRS = '#e2412e';
