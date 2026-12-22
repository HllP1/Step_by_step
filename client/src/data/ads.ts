export type AdSlotId = "home" | "explore";

export type AdCampaign = {
  id: string;
  slot: AdSlotId;
  sponsor: string;
  title: string;
  body: string;
  cta: string;
  url: string;
};

// Ad slots are how this platform earns money; learners never pay and never see a paywall.
// Add a campaign here when a sponsor books a slot. Until then the slot renders its
// empty state. No tracking or learner data is attached to these placements.
export const adCampaigns: AdCampaign[] = [];

export function campaignsFor(slot: AdSlotId): AdCampaign[] {
  return adCampaigns.filter(campaign => campaign.slot === slot);
}
