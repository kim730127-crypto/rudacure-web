/* Development stage per asset, language independent. Index into PIPELINE_STAGES.
   Derived from each asset's public status line, not from a percentage.
   RCI001AH is a veterinary drug, which has no Phase 1/2/3 split. Its completed
   target-animal (canine) PoC corresponds to a completed human Phase 2, so it sits
   at P2 (programme owner, 2026-12-16). RC0125 AAV ("optimization") is at Discovery. */
export const PIPELINE_STAGES = ["Disc", "Pre", "P1", "P2", "P3", "NDA"] as const;

export const STAGE_BY_ASSET: Record<string, number> = {
  RCI001: 3,
  RCI001AH: 3,
  RCI002: 1,
  RCI003: 0,
  "RC0125 AAV": 0,
};
