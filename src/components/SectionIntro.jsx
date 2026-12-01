export function SectionIntro({ kicker, title, children, align = "center" }) {
  return (
    <div className={`section-intro section-intro--${align}`}>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="section-lead">{children}</p>}
    </div>
  );
}
