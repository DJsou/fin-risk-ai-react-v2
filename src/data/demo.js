/** Fictional demo data. Shaped like future API responses so a backend can replace it. */
export const TREND = [
  { m: 0, total: 35, residual: 55 },
  { m: 1, total: 38, residual: 57 },
  { m: 2, total: 45, residual: 59 },
  { m: 3, total: 49, residual: 62 },
  { m: 4, total: 53, residual: 66 },
  { m: 5, total: 58, residual: 71 },
];
export const MIX = [
  { key: 0, value: 38, color: '#19d3a8' },
  { key: 1, value: 27, color: '#4f9bff' },
  { key: 2, value: 21, color: '#f5b84b' },
  { key: 3, value: 14, color: '#ef5a5a' },
];
export const KPIS = [
  { key: 'perf', value: '+12.5%', trend: 'up', spark: [3, 4, 4, 6, 5, 8, 9], color: '#19d3a8' },
  { key: 'critical', value: '3', trend: 'down', spark: [9, 8, 8, 6, 5, 4, 3], color: '#ef5a5a' },
  { key: 'total', value: '24', trend: 'up', spark: [14, 16, 15, 19, 20, 22, 24], color: '#4f9bff' },
  { key: 'exposure', value: '$2.4M', trend: 'up', spark: [5, 5, 6, 7, 6, 8, 9], color: '#f5b84b' },
];
/** Risk matrix: rows = impact (high→low), cols = likelihood (low→high). Dots are demo risks. */
export const MATRIX_DOTS = { '1,3': 'market', '2,3': 'liquidity', '0,4': 'critical' };
export const CLIENTS = ['Global Finance', 'Enterprise Group', 'Capital Trust', 'Future Bank', 'Vision Corp', 'Prime Financial', 'Atlas Capital', 'Northwind Re'];
export const REPORT_ROWS = [{ ready: true }, { ready: true }, { ready: false }, { ready: true }];
export const EXPOSURE_BASE = 2.4; // $M
