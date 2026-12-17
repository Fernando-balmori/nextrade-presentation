import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

const keyRows = ["1234567890-=", "QWERTYUIOP[]", "ASDFGHJKL;'","ZXCVBNM,./"];
function Keyboard() {
  return <div className="aceternity-keys">
    <div className="aceternity-function-row">{Array.from({length:13},(_,i)=><span key={i}>{i===0?"esc":`F${i}`}</span>)}</div>
    {keyRows.map(row=><div className="aceternity-key-row" key={row}>{row.split("").map((key,i)=><span key={i}>{key}</span>)}</div>)}
    <div className="aceternity-key-row"><span>fn</span><span>⌃</span><span>⌥</span><span>⌘</span><span className="space-key"/><span>⌘</span><span>⌥</span><span>← ↑ ↓ →</span></div>
  </div>;
}
export function MacbookScroll({src,showGradient=false,title,badge,scrollTarget}) {
  const {scrollYProgress}=useScroll({target:scrollTarget,offset:["start start","end start"]});
  const scaleX=useTransform(scrollYProgress,[0,.25,.65],[.88,1,1.28]);
  const scaleY=useTransform(scrollYProgress,[0,.25,.65],[.88,1,1.28]);
  const translate=useTransform(scrollYProgress,[0,.25,.65],[85,30,0]);
  const rotate=useTransform(scrollYProgress,[0,.18,.55],[-28,-28,0]);
  const textTransform=useTransform(scrollYProgress,[0,.25],[0,65]);
  const textOpacity=useTransform(scrollYProgress,[0,.18],[1,0]);
  return <div className="aceternity-macbook-real">
    <motion.h2 className="aceternity-real-title" style={{y:textTransform,opacity:textOpacity}}>{title||<>Explore NexTrade.<br/>Markets in one view.</>}</motion.h2>
    <div className="aceternity-real-laptop">
      <div className="aceternity-real-lid">
        <div className="aceternity-real-back"><span className="aceternity-logo">N</span></div>
        <motion.div className="aceternity-real-screen" style={{scaleX,scaleY,rotateX:rotate,y:translate}}>
          <div className="aceternity-screen-bezel"><img src={src} alt="NexTrade dashboard on the MacBook display"/><div className="aceternity-screen-shine"/></div>
        </motion.div>
      </div>
      <div className="aceternity-real-base"><div className="aceternity-real-topbar"/>
        <div className="aceternity-real-keyboard"><div className="aceternity-speaker"/><Keyboard/><div className="aceternity-speaker"/></div>
        <div className="aceternity-real-trackpad"/>
        {showGradient&&<div className="aceternity-real-gradient"/>}{badge&&<div className="aceternity-real-badge">{badge}</div>}
      </div>
    </div>
    <div className="aceternity-real-caption">NEXTRADE / MARKET OVERVIEW <i/> SCROLL TO EXPLORE</div>
  </div>;
}
export default MacbookScroll;
