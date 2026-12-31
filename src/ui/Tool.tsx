import { useEffect, useState } from "react";
import { Costs } from "../components/Costs";
import { Days } from "../components/Days";
import { Money } from "../components/Money";
import { Results } from "../components/Results";
import { computeRates } from "../core/rate";
import { useLocale } from "../i18n/context";
import { exampleFor, type PlanInput, readPlan } from "./plan";
import "./tool.css";

/** Closing or reloading the tab would lose what was typed: let the browser ask first. */
function useLeaveConfirmation(active: boolean) {
  useEffect(() => {
    if (!active) return;
    function confirmLeave(event: BeforeUnloadEvent) {
      event.preventDefault();
    }
    window.addEventListener("beforeunload", confirmLeave);
    return () => {
      window.removeEventListener("beforeunload", confirmLeave);
    };
  }, [active]);
}

export function Tool() {
  const { t, language } = useLocale();
  const [start] = useState<PlanInput>({
    ...exampleFor(new Date().getFullYear()),
    currency: language === "fr" ? "EUR" : "USD",
  });
  const [input, setInput] = useState(start);
  useLeaveConfirmation(input !== start);
  function update(change: Partial<PlanInput>) {
    setInput((current) => ({ ...current, ...change }));
  }
  const plan = readPlan(input, language);
  const result = plan && computeRates(plan);
  return (
    <>
      <Days input={input} update={update} />
      <Money input={input} update={update} />
      <Costs
        costs={input.costs}
        currency={input.currency}
        setCosts={(costs) => {
          update({ costs });
        }}
      />
      {plan && result?.ok ? (
        <Results
          plan={plan}
          rates={result.rates}
          currency={input.currency}
          tried={input.rate}
          tryRate={(rate) => {
            update({ rate });
          }}
        />
      ) : (
        <p role="alert" className="warning" data-testid="failure">
          {t.failures[result && !result.ok ? result.failure : "incomplete"]}
        </p>
      )}
    </>
  );
}
