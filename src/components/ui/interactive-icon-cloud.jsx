"use client";
import { useEffect, useMemo, useState } from "react";
import { Cloud, fetchSimpleIcons, renderSimpleIcon } from "react-icon-cloud";

const cloudProps = {
  containerProps: { style: { display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%", minHeight: 360 } },
  options: { reverse: true, depth: 1, wheelZoom: false, imageScale: 2, activeCursor: "grab", tooltip: "native", initial: [0.1, -0.1], clickToFront: 500, tooltipDelay: 0, outlineColour: "#0000", maxSpeed: 0.035, minSpeed: 0.012 },
};
const renderTechIcon = (icon) => renderSimpleIcon({
  icon, bgHex: "#081a31", fallbackHex: "#eaf7ff", minContrastRatio: 1.5, size: 46,
  aProps: { href: undefined, target: undefined, rel: undefined, onClick: (event) => event.preventDefault() },
});
export function IconCloud({ iconSlugs }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetchSimpleIcons({ slugs: iconSlugs }).then((result) => { if (!cancelled) setData(result); }).catch(() => { if (!cancelled) setData(null); });
    return () => { cancelled = true; };
  }, [iconSlugs]);
  const renderedIcons = useMemo(() => data?.simpleIcons ? Object.values(data.simpleIcons).map(renderTechIcon) : null, [data]);
  return <div className="tech-icon-cloud" aria-label="Interactive cloud of technology logos">{renderedIcons ? <Cloud {...cloudProps}>{renderedIcons}</Cloud> : <div className="tech-cloud-loading">LOADING THE TOOLKIT<span>•••</span></div>}</div>;
}
