"use client";

import { useState } from "react";
import type { AdviceRequest, AdviceResponse } from "@/lib/types";
import { ResultCard } from "./ResultCard";
import { Field, ChipRow, MultiChipRow } from "./FormWidgets";

const SEASONS = ["Spring", "Summer", "Fall", "Winter"];
const CLARITY = ["Clear", "Stained", "Muddy"];
const TIMES = ["Dawn", "Morning", "Midday", "Afternoon", "Dusk", "Night"];
const WIND_OPTIONS = ["Calm", "Light Breeze", "Windy", "Gusty"];
const SKY_OPTIONS = ["Sunny", "Partly Cloudy", "Overcast", "Rain", "Snow"];

type Status = "idle" | "loading" | "done" | "error" | "paywalled";

const EMPTY: AdviceRequest = {
  location: "",
  targetSpecies: "",
  season: "",
  waterClarity: "",
  timeOfDay: "",
  waterTemp: "",
  weatherNotes: "",
  windCondition: [],
  skyCondition: "",
};

export function AdviceForm() {
  const [form, setForm] = useState<AdviceRequest>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [advice, setAdvice] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const update = (field: keyof AdviceRequest, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const toggleWind = (option: string) =>
    setForm((f) => {
      const current = f.windCondition ?? [];
      const next = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option];
      return { ...f, windCondition: next };
    });

  const required: (keyof AdviceRequest)[] = [
    "location",
    "targetSpecies",
    "season",
    "waterClarity",
    "timeOfDay",
  ];
  const canSubmit =
    required.every((k) => form[k]?.toString().trim()) && status !== "loading";

  async function handleSubmit() {
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: AdviceResponse & { error?: string } = await res
        .json()
        .catch(() => ({ advice: null, remainingFreeQueries: 0, paywalled: false }));

      if (res.status === 402 || data.paywalled) {
        setStatus("paywalled");
        setRemaining(0);
        return;
      }

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          data.error ?? "The advisor hit a snag. Check your conditions and cast again."
        );
        return;
      }

      setAdvice(data.advice);
      setRemaining(data.remainingFreeQueries);
      setStatus("done");
    } catch {
      setStatus("error");
      setErrorMsg("Couldn't reach the advisor. Is the backend running?");
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative pl-6">
        {/* Sonar depth line down the left edge */}
        <div className="depth-line absolute left-0 top-2 bottom-2 w-px" />

        <div className="flex flex-col gap-5">
          <Field label="Where are you fishing?" marker>
            <input
              type="text"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Lake Fork, TX  ·  Gulf Coast  ·  Lake Michigan"
              className="input"
            />
          </Field>

          <Field label="What are you after?" marker>
            <input
              type="text"
              value={form.targetSpecies}
              onChange={(e) => update("targetSpecies", e.target.value)}
              placeholder="Largemouth bass  ·  Walleye  ·  Redfish"
              className="input"
            />
          </Field>

          <Field label="Season" marker>
            <ChipRow
              options={SEASONS}
              value={form.season}
              onChange={(v) => update("season", v)}
            />
          </Field>

          <Field label="Water clarity" marker>
            <ChipRow
              options={CLARITY}
              value={form.waterClarity}
              onChange={(v) => update("waterClarity", v)}
            />
          </Field>

          <Field label="Time of day" marker>
            <ChipRow
              options={TIMES}
              value={form.timeOfDay}
              onChange={(v) => update("timeOfDay", v)}
            />
          </Field>

          <Field label="Sky conditions" optional>
            <ChipRow
              options={SKY_OPTIONS}
              value={form.skyCondition ?? ""}
              onChange={(v) => update("skyCondition", v)}
            />
          </Field>

          <Field label="Wind conditions" optional>
            <MultiChipRow
              options={WIND_OPTIONS}
              value={form.windCondition ?? []}
              onToggle={toggleWind}
            />
          </Field>

          <Field label="Water temp & weather" optional>
            <div className="flex gap-3 flex-col sm:flex-row">
              <input
                type="text"
                value={form.waterTemp}
                onChange={(e) => update("waterTemp", e.target.value)}
                placeholder="78°F"
                className="input sm:w-32"
              />
              <input
                type="text"
                value={form.weatherNotes}
                onChange={(e) => update("weatherNotes", e.target.value)}
                placeholder="Overcast, light wind, front moving in"
                className="input flex-1"
              />
            </div>
          </Field>
        </div>
      </div>

      <div className="mt-8 pl-6">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="cta"
        >
          {status === "loading" ? "Reading the water…" : "What should I throw?"}
        </button>

        {remaining !== null && status === "done" && (
          <p className="mt-3 text-sm text-line-gray">
            {remaining > 0
              ? `${remaining} free ${remaining === 1 ? "cast" : "casts"} left`
              : "That was your last free cast."}
          </p>
        )}
      </div>

      {status === "error" && (
        <div className="mt-6 pl-6">
          <p className="text-bobber-red text-sm">{errorMsg}</p>
        </div>
      )}

      {status === "paywalled" && (
        <div className="mt-6 ml-6 rise-in rounded-lg border border-brass/30 bg-dawn-water/60 p-5">
          <p className="font-display text-xl text-brass tracking-wide uppercase">
            You&apos;re out of free casts
          </p>
          <p className="mt-2 text-sm text-fog/80">
            Unlimited advice, every trip, for less than a pack of soft plastics.
            Subscriptions are coming soon — payment hookup is the next build step.
          </p>
        </div>
      )}

      {status === "done" && advice && <ResultCard advice={advice} />}

      <style jsx>{`
        :global(.input) {
          width: 100%;
          background: var(--dawn-water);
          border: 1px solid var(--line-gray-dim);
          border-radius: 8px;
          padding: 0.7rem 0.9rem;
          color: var(--fog);
          font-size: 0.95rem;
          transition: border-color 0.15s ease, background 0.15s ease;
        }
        :global(.input::placeholder) {
          color: var(--line-gray);
        }
        :global(.input:focus) {
          border-color: var(--brass);
          background: var(--panel-water);
          outline: none;
        }
        .cta {
          background: var(--brass);
          color: var(--deep-water);
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 1.05rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 0.85rem 2rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: transform 0.1s ease, background 0.15s ease;
        }
        .cta:hover:not(:disabled) {
          background: var(--brass-dim);
          transform: translateY(-1px);
        }
        .cta:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

