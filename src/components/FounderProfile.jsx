import { founder } from "@/data/team";

/** Founder portrait and biography. `children` renders below the biography. */
export default function FounderProfile({ children }) {
  const shortName = founder.name.split(" ").slice(0, 2).join(" ");

  return (
    <div className="profile">
      <div className="portrait">
        <span className="initials">{founder.initials}</span>
        <b>{shortName}</b>
        <span>{founder.role}</span>
      </div>
      <div>
        <h2>{founder.name}</h2>
        {founder.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {children}
      </div>
    </div>
  );
}
