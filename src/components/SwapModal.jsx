import { useState } from "react";
import { X, Send, Sparkles, ArrowLeftRight } from "lucide-react";
import { Overlay, useEscClose } from "./Overlay.jsx";
import { matchOf, teachNames } from "../utils.js";

// Compose a swap: pick one skill you'll teach and one you'll learn.
// Skills that already overlap with the other person are pre-selected
// and flagged with a sparkle.
export function SwapModal({ me, member, onClose, onSend }) {
  const match = matchOf(member, me);
  const myOptions = teachNames(me);
  const theirOptions = teachNames(member);
  const [offer, setOffer] = useState(match.theyWant[0] || myOptions[0] || "");
  const [want, setWant] = useState(match.iWant[0] || theirOptions[0] || "");

  useEscClose(onClose);

  return (
    <Overlay onClose={onClose} labby="swap-title">
      <header className="modal-head">
        <h2 id="swap-title" className="modal-title">Set up your swap</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
      </header>
      <p className="modal-sub">
        Name the trade you're proposing to <strong>{member.name}</strong>. They'll get a request and can accept, suggest a change, or pass.
      </p>

      <div className="pick">
        <label className="pick-label mono"><span className="dot-teach" /> You'll teach</label>
        <div className="pick-opts">
          {myOptions.length ? myOptions.map((s) => (
            <button key={s} className={"opt opt-teach" + (offer === s ? " sel" : "")} onClick={() => setOffer(s)}>
              {s}{match.theyWant.includes(s) && <Sparkles size={12} className="opt-spark" />}
            </button>
          )) : <span className="pick-empty">Add a skill you can teach first.</span>}
        </div>
      </div>

      <div className="swap-bridge"><ArrowLeftRight size={18} /></div>

      <div className="pick">
        <label className="pick-label mono"><span className="dot-learn" /> You'll learn</label>
        <div className="pick-opts">
          {theirOptions.map((s) => (
            <button key={s} className={"opt opt-learn" + (want === s ? " sel" : "")} onClick={() => setWant(s)}>
              {s}{match.iWant.includes(s) && <Sparkles size={12} className="opt-spark" />}
            </button>
          ))}
        </div>
      </div>

      <div className="modal-foot">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" disabled={!offer || !want} onClick={() => onSend({ memberId: member.id, offer, want })}>
          <Send size={15} /> Send request
        </button>
      </div>
    </Overlay>
  );
}
