import type {
  ActivePet,
  FloorData,
  FloorType,
  Inputs,
  PhaseRow,
} from "../types";

function isPetActive(activePet: ActivePet, pet: Exclude<ActivePet, "none">): boolean {
  return activePet === pet;
}

export function getIrReduction(rank: Inputs["irRank"]): number {
  switch (rank) {
    case 1:
      return 0.02;
    case 2:
      return 0.04;
    case 3:
      return 0.06;
    case 4:
      return 0.08;
    case 5:
      return 0.12;
    default:
      return 0;
  }
}

export function getDerivedValues(inputs: Inputs) {
  const t = inputs.talents;
  const aura = inputs.auraAmpLevel;

  const fireMasteryBonus = t.fireMastery * 0.02; // R3
  const fieryGlandsFlat = t.fieryGlands * 0.4; // R4
  const dauntingReduction = t.dauntingPresence * 0.003; // R5
  const mirrorWardBonus = t.mirrorWard * 0.25; // R7
  const enchantedClawBonus = t.enchantedClaw * 0.1; // R8
  const toxicEnzymesBonus = t.toxicEnzymes * 0.02; // R9
  const stingMandiblesFlat = t.stingMandibles * 0.3; // R10
  const pathogensBonus = t.pathogens * 0.015; // R11

  const serpentDragonBonus = isPetActive(inputs.activePet, "serpentDragon")
    ? 0.3 * (1 + 0.05 * aura)
    : 0; // S15

  const borisBonus = isPetActive(inputs.activePet, "boris")
    ? 0.5 * (1 + 0.05 * aura)
    : 0; // S17

  const spikeBonus = isPetActive(inputs.activePet, "spike")
    ? 2.0 * (1 + 0.05 * aura)
    : 0; // S18

  const embersReduction =
    isPetActive(inputs.activePet, "serpentDragon") || isPetActive(inputs.activePet, "blightwing")
      ? t.embers * 0.02
      : 0; // R6

  const irReduction = getIrReduction(inputs.irRank); // H3 * 2%
  const totalResReduction = irReduction + dauntingReduction; // S5
  const reflectEnchantBonus = inputs.reflectEnchantRank * 1.5; // H5
  const diseaseBonus = inputs.diseaseLevel * 0.05 + pathogensBonus; // H4
  const hexBonus = inputs.hexLevel * 0.5 + enchantedClawBonus; // H6

  const fireMultiplier = 1 + fireMasteryBonus + serpentDragonBonus; // 1 + S3
  const poisonMultiplier = 1 + toxicEnzymesBonus + borisBonus; // 1 + S9
  const hexMultiplier = 1 + hexBonus; // 1 + H6
  const reflectMultiplier = mirrorWardBonus + reflectEnchantBonus + spikeBonus; // S7

  /**
   * Sheet Mix setup:
   * L2 = (Red Stones * 2.5) + R4 - 10
   * L3 = (Green Stones * 2) + R10
   * M2 = L3 / L2
   */
  const mixDenominator = inputs.redStones * 2.5 + fieryGlandsFlat - 10;
  const mixNumerator = inputs.greenStones * 2 + stingMandiblesFlat;
  const mixFireStacksValue =
    mixDenominator === 0 ? 0 : mixNumerator / mixDenominator; // M2

  return {
    irReduction,
    totalResReduction,
    embersReduction,
    reflectMultiplier,
    fireMultiplier,
    poisonMultiplier,
    hexMultiplier,
    diseaseBonus,
    fieryGlandsFlat,
    stingMandiblesFlat,
    mixFireStacksValue,
  };
}

function getTicks(pool: boolean): number {
  return pool ? 8 : 4; // C7
}

/**
 * Floor-aware disease multiplier for stack tables:
 * normal floors = 1 + 50% + diseaseBonus
 * floor 4 = 1 + 200% + diseaseBonus
 */
function getDiseaseMultiplier(inputs: Inputs, floor: number): number {
  if (inputs.diseaseLevel === 0) return 1;

  const d = getDerivedValues(inputs);
  const baseBonus = floor === 4 ? 2.0 : 0.5;
  return 1 + baseBonus + d.diseaseBonus;
}

function getHigherFloorReflectResistance(floorType: FloorType): number {
  switch (floorType) {
    case "P":
      return 0.91;
    case "F":
      return 0.91;
    case "E":
      return 0.99;
  }
}

function getHigherFloorFireResistance(floorType: FloorType): number {
  switch (floorType) {
    case "P":
      return 1.05;
    case "F":
      return 0.9;
    case "E":
      return 1.05;
  }
}

function getHigherFloorPoisonResistance(floorType: FloorType): number {
  switch (floorType) {
    case "P":
      return 0.80;
    case "F":
      return 1.05;
    case "E":
      return 1.05;
  }
}

function getFloor1FinalReflectResistance(inputs: Inputs): number {
  const d = getDerivedValues(inputs);
  return inputs.floor1BaseReflect - d.irReduction - inputs.talents.dauntingPresence * 0.003;
}

function getFloor1FinalPoisonResistance(inputs: Inputs): number {
  const d = getDerivedValues(inputs);
  return (
    inputs.floor1BasePoison -
    d.irReduction -
    inputs.talents.dauntingPresence * 0.003 -
    d.embersReduction
  );
}

function getFloor1FinalFireResistance(inputs: Inputs): number {
  const d = getDerivedValues(inputs);
  return (
    inputs.floor1BaseFire -
    d.irReduction -
    inputs.talents.dauntingPresence * 0.003 -
    d.embersReduction
  );
}

function getReflectDamage(inputs: Inputs, floor: FloorData, floorType: FloorType): number {
  const d = getDerivedValues(inputs);

  const effectiveReflectResistance =
    floor.floor === 1
      ? getFloor1FinalReflectResistance(inputs)
      : getHigherFloorReflectResistance(floorType) - d.totalResReduction;

  return floor.bossDamage * d.reflectMultiplier * (1 - effectiveReflectResistance);
}

function getFireDamagePerStack(inputs: Inputs, floor: FloorData, floorType: FloorType): number {
  const d = getDerivedValues(inputs);
  const reflectDamage = getReflectDamage(inputs, floor, floorType);

  const effectiveFireResistance =
    floor.floor === 1
      ? getFloor1FinalFireResistance(inputs)
      : getHigherFloorFireResistance(floorType) - d.totalResReduction - d.embersReduction;

  return (
    0.2 *
    reflectDamage *
    (1 - Math.min(effectiveFireResistance, 1)) *
    d.fireMultiplier *
    getDiseaseMultiplier(inputs, floor.floor) *
    d.hexMultiplier
  );
}

function getPoisonDamagePerStack(inputs: Inputs, floor: FloorData, floorType: FloorType): number {
  const d = getDerivedValues(inputs);
  const reflectDamage = getReflectDamage(inputs, floor, floorType);

  const effectivePoisonResistance =
    floor.floor === 1
      ? getFloor1FinalPoisonResistance(inputs)
      : getHigherFloorPoisonResistance(floorType) - d.totalResReduction;

  return (
    0.1 *
    reflectDamage *
    (1 - Math.min(effectivePoisonResistance, 1)) *
    d.poisonMultiplier *
    getDiseaseMultiplier(inputs, floor.floor) *
    d.hexMultiplier
  );
}

function getFireStacks(inputs: Inputs, floor: FloorData, floorType: FloorType): number | null {
  const ticks = getTicks(inputs.pool);
  const fireDamagePerStack = getFireDamagePerStack(inputs, floor, floorType);

  if (fireDamagePerStack <= 0) return null;
  return (floor.bossHp / 3 / ticks) / fireDamagePerStack;
}

function getMixStacks(inputs: Inputs, floor: FloorData, floorType: FloorType): number | null {
  const ticks = getTicks(inputs.pool);
  const d = getDerivedValues(inputs);

  const fireDamagePerStack = getFireDamagePerStack(inputs, floor, floorType);
  const poisonDamagePerStack = getPoisonDamagePerStack(inputs, floor, floorType);

  const totalDamagePerStack =
    fireDamagePerStack + poisonDamagePerStack * d.mixFireStacksValue;

  if (totalDamagePerStack <= 0) return null;
  return (floor.bossHp / 3 / ticks) / totalDamagePerStack;
}

export function buildFireStacksRows(inputs: Inputs, floors: FloorData[]): PhaseRow[] {
  return floors.map((floor) => ({
    floor: floor.floor,
    p: getFireStacks(inputs, floor, "P"),
    f: getFireStacks(inputs, floor, "F"),
    e: getFireStacks(inputs, floor, "E"),
  }));
}

export function buildMixRows(inputs: Inputs, floors: FloorData[]): PhaseRow[] {
  return floors.map((floor) => ({
    floor: floor.floor,
    p: getMixStacks(inputs, floor, "P"),
    f: getMixStacks(inputs, floor, "F"),
    e: getMixStacks(inputs, floor, "E"),
  }));
}