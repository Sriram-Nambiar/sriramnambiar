import { pageMetadata } from "../site";

export const metadata = pageMetadata(
  "/wall",
  "Community Wall — Sriram Nambiar",
  "Leave a note on Sriram Nambiar’s community wall. Entries are stored in your browser.",
);

export default function WallLayout({ children }: { children: React.ReactNode }) {
  return children;
}
