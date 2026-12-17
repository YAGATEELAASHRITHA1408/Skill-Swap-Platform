import { ArrowLeftRight, Star, MapPin, Check, Sparkles } from "lucide-react";
import { AVATARS } from "../data.js";
import { initials } from "../utils.js";

// A person in the exchange. Teach skills are warm, want skills are cool, and
// any skill that overlaps with your profile is highlighted ("hit").
export function MemberCard({ member, index, requested, onSwap }) {
  const { match } = member;
  const color = AVATARS[index % AVATARS.length];

  return (
    <article className={"card kind-" + match.kind}>
      <div className="card-top">
        <span className="avatar" style={{ background: color }}>{initials(member.name)}</span>
        <div className="card-id">
          <h3 className="card-name">{member.name}</h3>
          <p className="card-meta">
            <MapPin size={12} /> {member.location} · <Star size={12} className="star" /> {member.rating.toFixed(1)}
          </p>
        </div>
        {match.kind !== "none" && (
          <span className={"badge " + (match.kind === "perfect" ? "badge-perfect" : "badge-partial")}>
            {match.kind === "perfect" ? <><Sparkles size={11} /> Perfect</> : "Partial"}
          </span>
        )}
      </div>

      <p className="card-bio">{member.bio}</p>

      <div className="card-skills">
        <p className="skills-label mono"><span className="dot-teach" /> Can teach</p>
        <div className="tags">
          {member.teaches.map((s) => (
            <span key={s.skill} className={"tag tag-teach" + (match.iWant.includes(s.skill) ? " hit" : "")}>
              {s.skill}<em>{s.level}</em>
            </span>
          ))}
        </div>
        <p className="skills-label mono"><span className="dot-learn" /> Wants to learn</p>
        <div className="tags">
          {member.wants.map((w) => (
            <span key={w} className={"tag tag-learn" + (match.theyWant.includes(w) ? " hit" : "")}>{w}</span>
          ))}
        </div>
      </div>

      <button className={"card-cta" + (requested ? " done" : "")} onClick={onSwap} disabled={requested}>
        {requested ? <><Check size={15} /> Request sent</> : <><ArrowLeftRight size={15} /> Request swap</>}
      </button>
    </article>
  );
}
