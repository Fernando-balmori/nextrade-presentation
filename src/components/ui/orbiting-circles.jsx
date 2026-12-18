import React from "react";
import { cn } from "@/lib/utils";

export function OrbitingCircles({ className, children, reverse, duration = 20, delay = 10, radius = 50, path = true }) {
  return (
    <>
      {path && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
          <circle className="orbit-track" cx="50%" cy="50%" r={radius} fill="none" />
        </svg>
      )}
      <div
        style={{ "--duration": duration, "--radius": radius, "--delay": -delay }}
        className={cn("orbiting-circle absolute flex items-center justify-center rounded-full", reverse && "orbit-reverse", className)}
      >
        {children}
      </div>
    </>
  );
}
