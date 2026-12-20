"use client";

import { useState } from "react";
import Link from "next/link";
import { colorVars, palette } from "@/lib/palette";
import Wheel from "./Wheel";

/**
 * Wheel beside a matching list of links; hovering either one highlights both.
 * Items: { id, title, description, href, icon }
 */
export default function WheelWithList({ items, label, centerText }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <Wheel
        items={items}
        label={label}
        centerText={centerText}
        activeIndex={activeIndex}
        onActiveChange={setActiveIndex}
      />
      <ul className="lg">
        {items.map(({ id, title, description, href }, index) => (
          <li
            key={id}
            className={activeIndex === index ? "on" : ""}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <Link href={href}>
              <span className="n" style={colorVars(palette[index])}>
                {index + 1}
              </span>
              <span>
                <b>{title}</b>
                <span className="d">{description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
