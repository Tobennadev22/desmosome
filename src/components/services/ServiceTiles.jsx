import Link from "next/link";
import { services } from "@/data/services";

const PREVIEW_COUNT = 3;

export default function ServiceTiles({ showTurnaround = false }) {
  return (
    <div className="tiles">
      {services.map((service) => (
        <div key={service.slug} className="tile">
          <span className="st">{service.stage}</span>
          <h3>{service.title}</h3>
          <ul>
            {service.includes.slice(0, PREVIEW_COUNT).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{service.tagline}</p>
          {showTurnaround && <p className="tt">Typical turnaround: {service.turnaround}</p>}
          <Link className="lk" href={`/services/${service.slug}`}>
            Start a brief
          </Link>
        </div>
      ))}
    </div>
  );
}
