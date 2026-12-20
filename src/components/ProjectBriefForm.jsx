"use client";

import { services } from "@/data/services";
import { contactEmail } from "@/data/site";
import { buildMailto } from "@/lib/mailto";

/** Opens the visitor's email app with their project brief filled in. */
export default function ProjectBriefForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const brief = Object.fromEntries(new FormData(event.currentTarget));

    const body = [
      `Name: ${brief.name}`,
      `Email: ${brief.email}`,
      `Organisation: ${brief.organisation}`,
      `Deadline: ${brief.deadline}`,
      `Service: ${brief.service}`,
      "",
      brief.details,
    ].join("\n");

    window.location.href = buildMailto(`Project brief — ${brief.name}`, body);
  }

  return (
    <form className="form" id="brief-form" onSubmit={handleSubmit}>
      <div className="row">
        <div>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" required />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
        </div>
      </div>
      <div className="row">
        <div>
          <label htmlFor="org">Organisation / institution</label>
          <input id="org" name="organisation" type="text" />
        </div>
        <div>
          <label htmlFor="deadline">Target deadline</label>
          <input id="deadline" name="deadline" type="text" placeholder="e.g. 3 weeks" />
        </div>
      </div>
      <div>
        <label htmlFor="service">Service line</label>
        <select id="service" name="service">
          {services.map((service) => (
            <option key={service.slug}>{service.title}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="details">The question, data and rules</label>
        <textarea
          id="details"
          name="details"
          placeholder="What decision should this work support? What data or drafts do you hold? Any institution or journal rules we must follow?"
        />
      </div>
      <div>
        <button className="btn gold" type="submit">
          Submit a project brief
        </button>
      </div>
      <p className="hint">
        Submitting opens your email client addressed to {contactEmail}. Prefer a form? Use the
        project intake at tally.so/r/LZRWK1.
      </p>
    </form>
  );
}
