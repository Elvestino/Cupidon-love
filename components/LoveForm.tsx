"use client";

import { useState, type FormEvent } from "react";
import { computeLove, type Choice, type LoveComputation } from "../lib/love";
import HeartIcon from "./HeartIcon";

export default function LoveForm({ onResult }: { onResult: (data: LoveComputation) => void }) {
  const [name1, setName1] = useState("");
  const [choice, setChoice] = useState<Choice>("aime");
  const [name2, setName2] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = computeLove(name1, choice, name2);
    if (!data) {
      setError("Écris deux prénoms (avec au moins une lettre chacun) pour que Cupidon puisse viser.");
      return;
    }
    setError("");
    onResult(data);
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Premier prénom</span>
        <input
          type="text"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
          placeholder="1er Prénom"
          maxLength={30}
          autoComplete="off"
          autoCapitalize="words"
        />
      </label>

      <label className="field choice-field">
        <select value={choice} onChange={(e) => setChoice(e.target.value as Choice)}>
          {/* <option value="+">+</option> */}
          <option value="aime" className="cursor-pointer">aime</option>
        </select>
      </label>

      <label className="field">
        <span>Second prénom</span>
        <input
          type="text"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          placeholder="2em Prénom"
          maxLength={30}
          autoComplete="off"
          autoCapitalize="words"
        />
      </label>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn">
        <HeartIcon color="#ffffff" />
        Calculer l’amour
      </button>
    </form>
  );
}
