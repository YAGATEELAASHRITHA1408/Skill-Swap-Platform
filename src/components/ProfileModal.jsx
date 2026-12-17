import { useState } from "react";
import { X, Plus, Check } from "lucide-react";
import { Overlay, useEscClose } from "./Overlay.jsx";
import { LEVELS, ALL_SKILLS, t } from "../data.js";

// Edit your own profile: name, city, the skills you teach (with a level),
// and the skills you want to learn. Both sides feed the matching engine.
export function ProfileModal({ me, onClose, onSave }) {
  const [name, setName] = useState(me.name);
  const [location, setLocation] = useState(me.location);
  const [teaches, setTeaches] = useState(me.teaches);
  const [wants, setWants] = useState(me.wants);
  const [teachInput, setTeachInput] = useState("");
  const [teachLevel, setTeachLevel] = useState(LEVELS[0]);
  const [wantInput, setWantInput] = useState("");

  useEscClose(onClose);

  function addTeach() {
    const s = teachInput.trim();
    if (!s || teaches.some((x) => x.skill.toLowerCase() === s.toLowerCase())) { setTeachInput(""); return; }
    setTeaches((list) => [...list, t(s, teachLevel)]);
    setTeachInput("");
  }
  function addWant() {
    const s = wantInput.trim();
    if (!s || wants.some((w) => w.toLowerCase() === s.toLowerCase())) { setWantInput(""); return; }
    setWants((list) => [...list, s]);
    setWantInput("");
  }

  return (
    <Overlay onClose={onClose} labby="prof-title" wide>
      <header className="modal-head">
        <h2 id="prof-title" className="modal-title">Your skills</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
      </header>
      <p className="modal-sub">This is what others see and match against. Keep both sides honest — the wants do the matchmaking.</p>

      <div className="field-row">
        <label className="field">
          <span className="field-label mono">Name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label mono">City</span>
          <input value={location} onChange={(e) => setLocation(e.target.value)} />
        </label>
      </div>

      <div className="edit-block">
        <span className="field-label mono"><span className="dot-teach" /> Skills you can teach</span>
        <div className="tags edit-tags">
          {teaches.map((s) => (
            <span key={s.skill} className="tag tag-teach">
              {s.skill}<em>{s.level}</em>
              <button className="tag-x" onClick={() => setTeaches((list) => list.filter((x) => x.skill !== s.skill))} aria-label={`Remove ${s.skill}`}>×</button>
            </span>
          ))}
          {teaches.length === 0 && <span className="pick-empty">None yet.</span>}
        </div>
        <div className="add-row">
          <input
            list="skill-list" value={teachInput}
            onChange={(e) => setTeachInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTeach()}
            placeholder="e.g. Watercolor"
          />
          <select value={teachLevel} onChange={(e) => setTeachLevel(e.target.value)} aria-label="Level">
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
          <button className="btn btn-soft" onClick={addTeach}><Plus size={15} /> Add</button>
        </div>
      </div>

      <div className="edit-block">
        <span className="field-label mono"><span className="dot-learn" /> Skills you want to learn</span>
        <div className="tags edit-tags">
          {wants.map((w) => (
            <span key={w} className="tag tag-learn">
              {w}
              <button className="tag-x" onClick={() => setWants((list) => list.filter((x) => x !== w))} aria-label={`Remove ${w}`}>×</button>
            </span>
          ))}
          {wants.length === 0 && <span className="pick-empty">None yet.</span>}
        </div>
        <div className="add-row">
          <input
            list="skill-list" value={wantInput}
            onChange={(e) => setWantInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addWant()}
            placeholder="e.g. Flamenco guitar"
          />
          <button className="btn btn-soft" onClick={addWant}><Plus size={15} /> Add</button>
        </div>
      </div>

      <datalist id="skill-list">
        {ALL_SKILLS.map((s) => <option key={s} value={s} />)}
      </datalist>

      <div className="modal-foot">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button
          className="btn btn-primary"
          onClick={() => onSave({ name: name.trim() || "You", location: location.trim() || "—", teaches, wants })}
        >
          <Check size={15} /> Save skills
        </button>
      </div>
    </Overlay>
  );
}
