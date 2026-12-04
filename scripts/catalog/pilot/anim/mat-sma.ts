import type { SceneDef } from './mat-smp.js';
import { MAT_SMA_TRI } from './mat-sma-tri.js';
import { MAT_SMA_EKS } from './mat-sma-eks.js';
import { MAT_SMA_BAR, MAT_SMA_KUA } from './mat-sma-aljabar.js';
import { MAT_SMA_SPL, MAT_SMA_SPLTV, MAT_SMA_STP } from './mat-sma-spl-stp.js';
import { MAT_SMA_BNG, MAT_SMA_VEK } from './mat-sma-vek.js';
import { MAT_SMA_INV, MAT_SMA_LIN, MAT_SMA_MTX, MAT_SMA_PEL, MAT_SMA_REG } from './mat-sma-11.js';
import { MAT_SMA_FNG, MAT_SMA_KPL, MAT_SMA_KRC, MAT_SMA_LGK, MAT_SMA_POL, MAT_SMA_TRF } from './mat-sma-fplus.js';
import { MAT_SMA_DST, MAT_SMA_INT, MAT_SMA_KAL, MAT_SMA_LIM, MAT_SMA_TUR } from './mat-sma-kalkulus.js';
export const MAT_SMA_SCENES: Record<string, SceneDef> = {
  ...MAT_SMA_TRI, ...MAT_SMA_EKS, ...MAT_SMA_BAR, ...MAT_SMA_KUA, ...MAT_SMA_SPL, ...MAT_SMA_SPLTV, ...MAT_SMA_STP,
  ...MAT_SMA_VEK, ...MAT_SMA_BNG, ...MAT_SMA_INV, ...MAT_SMA_MTX, ...MAT_SMA_LIN, ...MAT_SMA_PEL, ...MAT_SMA_REG,
  ...MAT_SMA_POL, ...MAT_SMA_TRF, ...MAT_SMA_KPL, ...MAT_SMA_FNG, ...MAT_SMA_LGK, ...MAT_SMA_KRC,
  ...MAT_SMA_LIM, ...MAT_SMA_TUR, ...MAT_SMA_INT, ...MAT_SMA_DST, ...MAT_SMA_KAL,
};
