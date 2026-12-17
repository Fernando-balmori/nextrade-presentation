import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function MacbookScroll({ title, badge, src, showGradient = false, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 0.48, 1], [-24, -12, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.48, 1], [0.78, 1, 1.04]);
  const lift = useTransform(scrollYProgress, [0, 0.48, 1], [75, 0, -18]);
  const titleY = useTransform(scrollYProgress, [0, 0.45, 0.8], [28, 0, -24]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25, 0.72, 1], [0, 1, 1, 0.25]);

  return (
    <div ref={ref} className={`aceternity-macbook ${className}`}>
      <motion.div className="macbook-title" style={{ y: titleY, opacity: titleOpacity }}>
        {title || <span>Meet your markets.<br/>All in one view.</span>}
      </motion.div>
      <motion.div className="macbook-stage" style={{ rotateX: rotate, scale, y: lift }}>
        <div className="macbook-lid">
          <div className="macbook-screen-frame">
            <img src={src} alt="NexTrade market dashboard displayed on a laptop screen" />
            <div className="macbook-screen-gloss" />
          </div>
          <div className="macbook-camera" />
        </div>
        <div className="macbook-hinge" />
        <div className="macbook-base">
          <div className="macbook-speaker left" />
          <div className="macbook-keyboard">
            {Array.from({ length: 5 }, (_, row) => (
              <div className="macbook-key-row" key={row}>
                {Array.from({ length: row === 0 ? 13 : row === 4 ? 11 : 13 }, (_, key) => (
                  <span key={key} />
                ))}
              </div>
            ))}
          </div>
          <div className="macbook-speaker right" />
          <div className="macbook-trackpad" />
          {showGradient && <div className="macbook-gradient" />}
          {badge && <div className="macbook-badge">{badge}</div>}
        </div>
      </motion.div>
      <div className="macbook-caption"><span> NEXTRADE / LIVE INTERFACE </span><i/> <span>DESIGNED TO EXPLORE</span></div>
    </div>
  );
}

export default MacbookScroll;
