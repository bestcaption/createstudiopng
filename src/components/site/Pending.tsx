// Visible marker for content the studio still has to provide.
export function Pending({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-md bg-sand-deep px-1.5 py-0.5 align-middle font-sans text-[0.7rem] font-medium not-italic leading-snug tracking-normal text-ink ${className}`}
    >
      [PENDIENTE{children ? <>: {children}</> : null}]
    </span>
  );
}
