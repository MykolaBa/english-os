/**
 * The brand mark: a stressed lowercase "e" (as in a dictionary's ˈ stress mark) on marker
 * yellow, the highlighter you use on a word worth learning. Same drawing as the app icons
 * (public/), from Literata's own glyph outlines.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="7" fill="var(--brand-marker)" />
      <g fill="var(--brand-ink)" transform="translate(8.17 26.14) scale(0.02593)">
        <path transform="translate(-207 0)" d="M292-578L207-578L207-796L292-796L292-578Z" />
        <path
          transform="translate(91 0)"
          d="M293 14L293 14Q213 14 156.50-18Q100-50 70-108.50Q40-167 40-245L40-245Q40-332 73.50-394.50Q107-457 166-490.50Q225-524 303-524L303-524Q364-524 410-502Q456-480 481-438Q506-396 506-338L506-338Q506-315 503-290Q500-265 494-240L494-240L180-240Q182-191 200.50-155.50Q219-120 251-102Q283-84 325-84L325-84Q368-84 404-99Q440-114 471-141L471-141L513-94Q476-45 418.50-15.50Q361 14 293 14ZM180-309L180-309L374-309Q376-320 376.50-331.50Q377-343 377-356L377-356Q377-405 356-431Q335-457 293-457L293-457Q259-457 235-439.50Q211-422 197.50-389Q184-356 180-309Z"
        />
      </g>
    </svg>
  )
}
