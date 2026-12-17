import { ArrowLeftRight, Sparkles, ArrowRight } from "lucide-react";
import { matchOf } from "../utils.js";

// The signature element: a card split into a warm "teach" half and a cool
// "learn" half that meet at an animated swap seam. Shows your best live match.
export function FeaturedSwap({ me, member, onEdit, onSwap }) {
  const myOffer = member ? matchOf(member, me).theyWant[0] : (me.teaches[0]?.skill || "your skill");
  const theirOffer = member ? matchOf(member, me).iWant[0] : "their skill";

  return (
    <div className="swapcard" aria-label="A featured swap">
      <div className="swapcard-half half-teach">
        <span className="half-label mono">You teach</span>
        <span className="half-skill">{myOffer}</span>
        <span className="half-who">{me.name}, {me.location}</span>
      </div>

      <div className="seam">
        <span className="seam-glyph"><ArrowLeftRight size={20} strokeWidth={2.4} /></span>
      </div>

      <div className="swapcard-half half-learn">
        <span className="half-label mono">You learn</span>
        <span className="half-skill">{theirOffer}</span>
        <span className="half-who">{member ? `${member.name}, ${member.location}` : "find your match"}</span>
      </div>

      <div className="swapcard-foot">
        {member ? (
          <>
            <span className="badge badge-perfect"><Sparkles size={12} /> Perfect swap</span>
            <button className="btn btn-primary btn-sm" onClick={() => onSwap(member)}>
              Request <ArrowRight size={14} />
            </button>
          </>
        ) : (
          <>
            <span className="badge badge-quiet">Add a wish to unlock matches</span>
            <button className="btn btn-primary btn-sm" onClick={onEdit}>Edit skills</button>
          </>
        )}
      </div>
    </div>
  );
}
