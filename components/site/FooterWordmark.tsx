'use client';

/** The product name in square pixels. The part under the cursor lights up in the brand colours. */
export function FooterWordmark() {
  return (
    <div
      aria-hidden
      className="footer-mark"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - bounds.top}px`);
      }}
    >
      <span>DropX UI</span>
      <span className="footer-mark-lit">DropX UI</span>
    </div>
  );
}
