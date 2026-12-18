import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  IconBrightnessDown, IconBrightnessUp, IconCaretDownFilled,
  IconCaretLeftFilled, IconCaretRightFilled, IconCaretUpFilled,
  IconChevronUp, IconCommand, IconMicrophone, IconMoon,
  IconPlayerSkipForward, IconPlayerTrackNext, IconPlayerTrackPrev,
  IconSearch, IconTable, IconVolume, IconVolume2, IconVolume3, IconWorld,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

// Aceternity UI — Macbook Scroll. Adapted from the official registry component:
// https://ui.aceternity.com/components/macbook-scroll

export function MacbookScroll({ src, showGradient = false, title, badge }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scaleX = useTransform(scrollYProgress, [0, 0.3], [1, isMobile ? 0.92 : 1.12]);
  const scaleY = useTransform(scrollYProgress, [0, 0.3], [0.6, isMobile ? 0.85 : 1]);
  const translate = useTransform(scrollYProgress, [0, 0.3], [0, 0]);
  const rotate = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0]);
  const textTransform = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const extendedOpacity = useTransform(scrollYProgress, [0.25, 0.34], [0, 1]);
  const extendedY = useTransform(scrollYProgress, [0.25, 0.34], [16, 0]);

  return (
    <div ref={ref} className="relative flex min-h-[200vh] shrink-0 flex-col items-center justify-start pt-10 [perspective:1000px] md:pt-14">
      <motion.h2
        style={{ translateY: textTransform, opacity: textOpacity }}
        className="mb-10 max-w-3xl px-6 text-center text-3xl font-bold tracking-tight text-white md:mb-14 md:text-5xl"
      >
        {title || <>Meet your markets.<br />All in one view.</>}
      </motion.h2>
      <div className="sticky top-1/2 z-10 flex w-full -translate-y-1/2 scale-[.68] flex-col items-center justify-center sm:scale-90 md:scale-100">
        <div className="relative flex w-full flex-col items-center">
          <Lid src={src} scaleX={scaleX} scaleY={scaleY} rotate={rotate} translate={translate} labelsOpacity={extendedOpacity} labelsY={extendedY} />
          <div className="relative -z-10 -mt-1 h-[17rem] w-[32rem] max-w-[94vw] overflow-hidden rounded-2xl bg-[#aeb9c7] shadow-[0_35px_90px_#0009]">
            <div className="relative h-10 w-full"><div className="absolute inset-x-0 mx-auto h-4 w-[80%] rounded-b bg-[#050505]" /></div>
            <div className="relative flex"><div className="mx-auto h-full w-[10%] overflow-hidden"><SpeakerGrid /></div><div className="mx-auto h-full w-[80%]"><Keypad /></div><div className="mx-auto h-full w-[10%] overflow-hidden"><SpeakerGrid /></div></div>
            <Trackpad />
            <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-t-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
            {showGradient && <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-[#061329] via-[#061329] to-transparent" />}
            {badge && <div className="absolute bottom-4 left-4 text-xs text-slate-800">{badge}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Lid({ scaleX, scaleY, rotate, translate, src, labelsOpacity, labelsY }) {
  return (
    <div className="relative [perspective:800px]">
      <div
        style={{ transform: "perspective(800px) rotateX(-25deg) translateZ(0px)", transformOrigin: "bottom", transformStyle: "preserve-3d" }}
        className="relative h-[12rem] w-[32rem] max-w-[94vw] rounded-2xl bg-[#010101] p-2 shadow-[0_22px_60px_#0009]"
      >
        <div style={{ boxShadow: "0px 2px 0px 2px #171717 inset" }} className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#010101]">
          <span className="text-white"><AceternityLogo /></span>
        </div>
      </div>
      <motion.div
        style={{ scaleX, scaleY, rotateX: rotate, translateY: translate, transformStyle: "preserve-3d", transformOrigin: "top" }}
        className="absolute inset-0 h-96 w-[32rem] max-w-[94vw] rounded-2xl bg-[#010101] p-2"
      >
        <div className="absolute inset-0 rounded-lg bg-[#272729]" />
        <img src={src} alt="NexTrade market dashboard displayed on a MacBook" className="absolute inset-0 h-full w-full rounded-lg object-cover object-left-top" />
        <motion.div style={{ opacity: labelsOpacity, y: labelsY }} className="absolute inset-x-5 bottom-5 z-20 flex flex-wrap justify-center gap-2 pointer-events-none" aria-label="Dashboard screen labels">
          <span className="rounded-md border border-sky-200/50 bg-[#061329]/90 px-2.5 py-1.5 text-[7px] font-bold tracking-[.12em] text-sky-100 shadow-lg sm:text-[9px]">01 · MARKET OVERVIEW</span>
          <span className="rounded-md border border-sky-200/50 bg-[#061329]/90 px-2.5 py-1.5 text-[7px] font-bold tracking-[.12em] text-sky-100 shadow-lg sm:text-[9px]">02 · ASSET SNAPSHOT</span>
          <span className="rounded-md border border-sky-200/50 bg-[#061329]/90 px-2.5 py-1.5 text-[7px] font-bold tracking-[.12em] text-sky-100 shadow-lg sm:text-[9px]">03 · PRICE MOVEMENT</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Trackpad() {
  return <div className="mx-auto my-1 h-20 w-[40%] rounded-xl" style={{ boxShadow: "0px 0px 1px 1px #00000020 inset" }} />;
}

function Keypad() {
  const rows = [
    { keys: ["esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","●"], kind:"function" },
    { keys: ["~","1","2","3","4","5","6","7","8","9","0","-","=","delete"] },
    { keys: ["tab","Q","W","E","R","T","Y","U","I","O","P","[","]","\\"] },
    { keys: ["caps","A","S","D","F","G","H","J","K","L",";","'","return"] },
    { keys: ["shift","Z","X","C","V","B","N","M",",",".","/","shift"] },
  ];
  const width = key => ({delete:1.75,tab:1.45,caps:1.8,return:1.9,shift:2.1}[key] || 1);
  return (
    <div className="mx-1 rounded-md border border-white/10 bg-[#111923] p-1.5 shadow-[inset_0_2px_5px_#000]">
      {rows.map((row, ri) => (
        <div key={ri} className={cn("mb-[3px] flex w-full items-stretch gap-[3px]", row.kind === "function" && "mb-[5px]")}>
          {row.keys.map((key, ki) => (
            <KBtn key={ki} className="min-w-0" style={{ flex: width(key), height: row.kind === "function" ? 16 : 21 }}>
              {key}
            </KBtn>
          ))}
        </div>
      ))}
      <div className="flex w-full items-stretch gap-[3px]">
        <KBtn className="min-w-0" style={{flex:1}}>fn</KBtn>
        <KBtn className="min-w-0" style={{flex:1}}>⌃</KBtn>
        <KBtn className="min-w-0" style={{flex:1}}>⌥</KBtn>
        <KBtn className="min-w-0" style={{flex:1}}>⌘</KBtn>
        <KBtn className="min-w-0" style={{flex:5}}> </KBtn>
        <KBtn className="min-w-0" style={{flex:1}}>⌘</KBtn>
        <KBtn className="min-w-0" style={{flex:1}}>⌥</KBtn>
        <div className="flex flex-col gap-[2px]">
          <KBtn className="min-w-[18px]">↑</KBtn>
          <div className="flex gap-[2px]"><KBtn className="min-w-[18px]">←</KBtn><KBtn className="min-w-[18px]">↓</KBtn><KBtn className="min-w-[18px]">→</KBtn></div>
        </div>
      </div>
    </div>
  );
}

function KBtn({ className, children, backlit = true, style }) {
  return (
    <div style={{ flex: style?.flex, minWidth: 0 }} className={cn("rounded-[4px] p-[0.5px] [transform:translateZ(0)]", backlit && "bg-white/[0.2] shadow-md shadow-white/20")}>
      <div className={cn("flex h-6 min-w-0 items-center justify-center rounded-[3.5px] bg-[#0A090D] px-1 text-[5px] text-neutral-200", className)} style={{ height: style?.height, boxShadow: "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset" }}>
        <div className={cn("flex w-full flex-col items-center justify-center", backlit && "text-white")}>{children}</div>
      </div>
    </div>
  );
}

function SpeakerGrid() {
  return <div className="mt-2 h-40 px-[0.5px]" style={{ backgroundImage: "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)", backgroundSize: "3px 3px" }} />;
}

function AceternityLogo() {
  return <svg width="66" height="65" viewBox="0 0 66 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white"><path d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696" stroke="currentColor" strokeWidth="15" strokeMiterlimit="3.86874" strokeLinecap="round" /></svg>;
}

export default MacbookScroll;
