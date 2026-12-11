"use client";

type DotPaginationProps = {
  count: number;
  current: number;
  direction?: number;
  onChange: (index: number) => void;
  label?: string;
  className?: string;
};

export default function DotPagination({
  count,
  current,
  direction = 1,
  onChange,
  label = "Slideshow",
  className = "",
}: DotPaginationProps) {
  if (count < 1) return null;

  const visibleCount = Math.min(4, count);
  const preferredDot = direction < 0 ? 1 : 2;

  const start = Math.max(
    0,
    Math.min(current - preferredDot, count - visibleCount),
  );

  const end = start + visibleCount;

  return (
    <div
      className={`dot-pagination ${className}`}
      role="group"
      aria-label={`${label} pagination`}
    >
      {Array.from({ length: visibleCount }, (_, visibleIndex) => {
        const itemIndex = start + visibleIndex;
        const active = current === itemIndex;

        const indicatesMore =
          !active &&
          ((visibleIndex === 0 && start > 0) ||
            (visibleIndex === visibleCount - 1 && end < count));

        return (
          <button
            key={visibleIndex}
            type="button"
            className="dot-pagination-button"
            data-more={indicatesMore}
            aria-label={`${label}: show item ${itemIndex + 1} of ${count}`}
            aria-pressed={active}
            onClick={() => {
              if (!active) onChange(itemIndex);
            }}
          >
            <span aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}