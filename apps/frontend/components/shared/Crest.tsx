interface CrestProps {
  size?: number;
  className?: string;
}

// Simplified original emblem (crescent + arch + open book) inspired by the
// school's brochure logo. Swap this for the real logo file when available —
// see the "Content Checklist" in the technical plan doc.
export function Crest({ size = 40, className }: CrestProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <circle cx="100" cy="100" r="94" stroke="#b8924f" strokeWidth="2" opacity="0.9" />
      <path d="M100 42a44 44 0 1 0 38 66 36 36 0 1 1-38-66Z" fill="#9c2b3d" />
      <path d="M62 150v-30a38 38 0 0 1 76 0v30" stroke="#12233f" strokeWidth="4" fill="none" />
      <path d="M60 152h34v-8a4 4 0 0 0-4-4H60Zm80 0h-34v-8a4 4 0 0 1 4-4h30Z" fill="#12233f" />
    </svg>
  );
}
