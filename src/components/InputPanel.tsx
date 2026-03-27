import type React from "react";
import type { ActivePet, Inputs } from "../types";
import { getDerivedValues, getIrReduction } from "../lib/calculator";

export function InputPanel({
  inputs,
  setInputs,
}: {
  inputs: Inputs;
  setInputs: React.Dispatch<React.SetStateAction<Inputs>>;
}) {
  const setRoot = <K extends keyof Inputs>(key: K, value: Inputs[K]) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const setTalent = <K extends keyof Inputs["talents"]>(
    key: K,
    value: number
  ) => {
    setInputs((prev) => ({
      ...prev,
      talents: {
        ...prev.talents,
        [key]: value,
      },
    }));
  };

  const d = getDerivedValues(inputs);

  return (
    <div className="panel input-panel">
      <h3>Inputs</h3>

      <div className="section-title">Core</div>
      <div className="field-grid">
        <label className="field">
          <span>IR Rank</span>
          <input
            type="number"
            min={1}
            max={5}
            value={inputs.irRank}
            onChange={(e) =>
              setRoot("irRank", Number(e.target.value) as Inputs["irRank"])
            }
          />
        </label>

        <label className="field">
          <span>Disease Level</span>
          <input
            type="number"
            min={0}
            value={inputs.diseaseLevel}
            onChange={(e) => setRoot("diseaseLevel", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Reflect Enchant Rank</span>
          <input
            type="number"
            min={0}
            value={inputs.reflectEnchantRank}
            onChange={(e) =>
              setRoot("reflectEnchantRank", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Hex Level</span>
          <input
            type="number"
            min={0}
            value={inputs.hexLevel}
            onChange={(e) => setRoot("hexLevel", Number(e.target.value))}
          />
        </label>

        <label className="field checkbox-field">
          <span>Pool</span>
          <input
            type="checkbox"
            checked={inputs.pool}
            onChange={(e) => setRoot("pool", e.target.checked)}
          />
        </label>

        <label className="field">
          <span>Aura Amp Level</span>
          <input
            type="number"
            min={0}
            value={inputs.auraAmpLevel}
            onChange={(e) => setRoot("auraAmpLevel", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Red Stones</span>
          <input
            type="number"
            min={0}
            step="0.1"
            value={inputs.redStones}
            onChange={(e) => setRoot("redStones", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Green Stones</span>
          <input
            type="number"
            min={0}
            step="0.1"
            value={inputs.greenStones}
            onChange={(e) => setRoot("greenStones", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Active Pet</span>
          <select
            value={inputs.activePet}
            onChange={(e) => setRoot("activePet", e.target.value as ActivePet)}
          >
            <option value="none">None</option>
            <option value="serpentDragon">Serpent Dragon</option>
            <option value="blightwing">Blightwing</option>
            <option value="boris">Boris</option>
            <option value="spike">Spike</option>
          </select>
        </label>
      </div>

      <div className="section-title">Floor 1 Base Resists</div>
      <div className="field-grid">
        <label className="field">
          <span>Floor 1 Base Reflect</span>
          <input
            type="number"
            step="0.01"
            value={inputs.floor1BaseReflect}
            onChange={(e) =>
              setRoot("floor1BaseReflect", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Floor 1 Base Poison</span>
          <input
            type="number"
            step="0.01"
            value={inputs.floor1BasePoison}
            onChange={(e) =>
              setRoot("floor1BasePoison", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Floor 1 Base Fire</span>
          <input
            type="number"
            step="0.01"
            value={inputs.floor1BaseFire}
            onChange={(e) =>
              setRoot("floor1BaseFire", Number(e.target.value))
            }
          />
        </label>
      </div>

      <div className="section-title">Talents</div>
      <div className="field-grid">
        <label className="field">
          <span>Fire Mastery</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.fireMastery}
            onChange={(e) => setTalent("fireMastery", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Fiery Glands</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.fieryGlands}
            onChange={(e) => setTalent("fieryGlands", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Daunting Presence</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.dauntingPresence}
            onChange={(e) =>
              setTalent("dauntingPresence", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Embers</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.embers}
            onChange={(e) => setTalent("embers", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Mirror Ward</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.mirrorWard}
            onChange={(e) => setTalent("mirrorWard", Number(e.target.value))}
          />
        </label>

        <label className="field">
          <span>Enchanted Claw</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.enchantedClaw}
            onChange={(e) =>
              setTalent("enchantedClaw", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Toxic Enzymes</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.toxicEnzymes}
            onChange={(e) =>
              setTalent("toxicEnzymes", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Sting Mandibles</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.stingMandibles}
            onChange={(e) =>
              setTalent("stingMandibles", Number(e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Pathogens</span>
          <input
            type="number"
            min={0}
            value={inputs.talents.pathogens}
            onChange={(e) => setTalent("pathogens", Number(e.target.value))}
          />
        </label>
      </div>

      <div className="derived-panel">
        <h4>Derived</h4>
        <div className="derived-grid">
          <div><strong>IR Reduction:</strong> {(getIrReduction(inputs.irRank) * 100).toFixed(2)}%</div>
          <div><strong>Reflect Multiplier:</strong> {d.reflectMultiplier.toFixed(3)}</div>
          <div><strong>Fire Multiplier:</strong> {d.fireMultiplier.toFixed(3)}</div>
          <div><strong>Poison Multiplier:</strong> {d.poisonMultiplier.toFixed(3)}</div>
          <div><strong>Disease Bonus:</strong> {d.diseaseBonus.toFixed(3)}</div>
          <div><strong>Hex Multiplier:</strong> {d.hexMultiplier.toFixed(3)}</div>
          <div><strong>Embers Reduction:</strong> {(d.embersReduction * 100).toFixed(2)}%</div>
          <div><strong>Mix Value (M2):</strong> {d.mixFireStacksValue.toFixed(6)}</div>
        </div>
      </div>
    </div>
  );
}