import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function MacbookScroll({ title, badge, src, showGradient = false, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "end 5%"],
  });
  const rotate = useTransform(scrollYProgress, [0, 0.42, 0.78, 1], [-25, -12, -3, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.42, 0.78, 1], [0.76, 0.94, 1.02, 1.04]);
  const lift = useTransform(scrollYProgress, [0, 0.42, 0.78, 1], [100, 25, -8, -18]);
  const titleY = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], [42, 0, -12, -24]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.72, 1], [0, 1, 1, 0.4]);

  return (
    <div ref={ref} className={`aceternity-macbook ${className}`}>
      <motion.div className="macbook-title" style={{ y: titleY, opacity: titleOpacity }}
        initial={{ opacity: 0, y: 38 }} whileInView={{ opacity: 1 }} viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
        {title || <span>Meet your markets.<br/>All in one view.</span>}
      </motion.div>
      <motion.div className="macbook-stage" style={{ rotateX: rotate, scale, y: lift }}
        initial={{ opacity: 0, y: 115, scale: 0.72, rotateX: -32 }}
        whileInView={{ opacity: 1 }} viewport={{ once: false, amount: 0.18 }}
        transition={{ opacity: { duration: 0.9, ease: "easeOut" }, default: { duration: 1.15, ease: [0.16, 1, 0.3, 1] } }}>
        <motion.div className="macbook-lid" initial={{ rotateX: -32, transformOrigin: "bottom" }}
          whileInView={{ rotateX: -4 }} viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.25, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="macbook-screen-frame" initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.05, delay: 0.28, ease: [0.76, 0, 0.24, 1] }}>
            <img src={src} alt="NexTrade market dashboard displayed on a laptop screen" />
            <div className="macbook-screen-gloss" />
          </motion.div>
          <div className="macbook-camera" />
        </motion.div>
        <motion.div className="macbook-hinge" initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.38 }} />
        <motion.div className="macbook-base" initial={{ opacity: 0, y: -24, scaleX: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scaleX: 1 }} viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}>
          <div className="macbook-speaker left" />
          <div className="macbook-keyboard">
            {Array.from({ length: 5 }, (_, row) => (
              <div className="macbook-key-row" key={row}>
                {Array.from({ length: row === 0 ? 13 : row === 4 ? 11 : 13 }, (_, key) => (
                  <motion.span key={key} initial={{ opacity: 0, y: 5 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.28, delay: 0.48 + row * 0.045 + key * 0.012 }} />
                ))}
              </div>
            ))}
          </div>
          <div className="macbook-speaker right" />
          <div className="macbook-trackpad" />
          {showGradient && <div className="macbook-gradient" />}
          {badge && <div className="macbook-badge">{badge}</div>}
        </motion.div>
      </motion.div>
      <div className="macbook-caption"><span>NEXTRADE / LIVE INTERFACE</span><i/><span>DESIGNED TO EXPLORE</span></div>
    </div>
  );
}

export default MacbookScroll;
