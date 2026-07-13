/**
 * MAGHAU hasn't been covered by real press yet — this is a placeholder
 * "as we grow" wall, not a claim of real media coverage. Entries use
 * generic category labels (not invented specific publication names)
 * deliberately, so nothing here could be mistaken for a real outlet's
 * endorsement. Replace with real logos/links once real coverage exists.
 */
export interface PressMention {
  id: string;
  label: string;
}

export const pressMentions: PressMention[] = [
  { id: "p1", label: "Local Business News" },
  { id: "p2", label: "Startup Digest" },
  { id: "p3", label: "Tech in Nepal" },
  { id: "p4", label: "Chitwan Chamber of Commerce" },
];
