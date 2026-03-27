export type FloorType = "P" | "F" | "E";

export type ActivePet = "none" | "serpentDragon" | "blightwing" | "boris" | "spike";

export type Inputs = {
  floor1BaseReflect: number;
  floor1BasePoison: number;
  floor1BaseFire: number;

  irRank: 1 | 2 | 3 | 4 | 5;
  diseaseLevel: number;
  reflectEnchantRank: number;
  hexLevel: number;

  pool: boolean;
  auraAmpLevel: number;
  activePet: ActivePet;

  redStones: number;
  greenStones: number;

  talents: {
    fireMastery: number;
    fieryGlands: number;
    dauntingPresence: number;
    embers: number;
    mirrorWard: number;
    enchantedClaw: number;
    toxicEnzymes: number;
    stingMandibles: number;
    pathogens: number;
  };
};

export type FloorData = {
  floor: number;
  bossHp: number;
  bossDamage: number;
};

export type PhaseRow = {
  floor: number;
  p: number | null;
  f: number | null;
  e: number | null;
};