import { ArrowUpRight, Megaphone } from "lucide-react";
import { campaignsFor, type AdSlotId } from "../data/ads";
import "./explore.css";

export default function AdSlot({ slot }: { slot: AdSlotId }) {
  const [campaign] = campaignsFor(slot);

  if (!campaign) {
    return (
      <aside className="ad-slot" data-ad-slot={slot} aria-label="مساحة إعلانية">
        <span className="ad-label"><Megaphone size={12} /> إعلان</span>
        <div className="ad-copy">
          <b>مساحة إعلانية</b>
          <p>التعلّم هنا مجاني بالكامل، ومفيش اشتراك. الإعلانات هي اللي بتغطي التكلفة، ومش بنبيع بيانات المتعلمين.</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="ad-slot" data-ad-slot={slot} aria-label="إعلان">
      <span className="ad-label"><Megaphone size={12} /> إعلان</span>
      <div className="ad-copy">
        <small>{campaign.sponsor}</small>
        <b>{campaign.title}</b>
        <p>{campaign.body}</p>
      </div>
      <a className="ad-cta" href={campaign.url} target="_blank" rel="noreferrer">{campaign.cta} <ArrowUpRight size={14} /></a>
    </aside>
  );
}
