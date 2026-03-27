import { useMemo, useState } from "react";
import "./App.css";
import { FLOORS } from "./data/floors";
import { buildFireStacksRows, buildMixRows } from "./lib/calculator";
import { InputPanel } from "./components/InputPanel";
import { ResultsTable } from "./components/ResultsTable";
import type { Inputs } from "./types";

export default function App() {
  const [inputs, setInputs] = useState<Inputs>({
    floor1BaseReflect: 0.99,
    floor1BasePoison: 0.7,
    floor1BaseFire: 0.8,

    irRank: 2,
    diseaseLevel: 2,
    reflectEnchantRank: 2,
    hexLevel: 0,

    pool: true,
    auraAmpLevel: 4,
    activePet: "none",

    redStones: 7,
    greenStones: 0.5,

    talents: {
      fireMastery: 14,
      fieryGlands: 14,
      dauntingPresence: 14,
      embers: 5,
      mirrorWard: 14,
      enchantedClaw: 14,
      toxicEnzymes: 14,
      stingMandibles: 8,
      pathogens: 14,
    },
  });

  const fireRows = useMemo(() => buildFireStacksRows(inputs, FLOORS), [inputs]);
  const mixRows = useMemo(() => buildMixRows(inputs, FLOORS), [inputs]);

  return (
    <div className="app-shell">
      <InputPanel inputs={inputs} setInputs={setInputs} />
      <ResultsTable fireRows={fireRows} mixRows={mixRows} />
    </div>
  );
}