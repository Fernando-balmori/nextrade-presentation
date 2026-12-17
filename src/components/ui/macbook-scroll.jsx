import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const keyRows = ["1234567890-=", "QWERTYUIOP[]", "ASDFGHJKL;'","ZXCVBNM,./"];
function Keyboard() {
  return <div className="aceternity-keys">
    <div className="aceternity-function-row">{Array.from({length:13},(_,i)=><span key={i}>{i===0?"esc":`F${i}`}</span>)}</div>
    {keyRows.map(row=><div className="aceternity-key-row" key={row}>{row.split("").map((key,i)=><span key={i}>{key}</span>)}</div>)}
    <div className="aceternity-key-row"><span>fn</span><span>⌃</span><span>⌥</span><span>⌘</span><span className="space-key"/><span>⌘</span><span>⌥</span><span>← ↑ ↓ →</span></div>
  </div>;
}
export function MacbookScroll({src,showGradient=false,title,badge}) {
  const ref=useRef(null);
  const [isMobile,setIsMobile]=useState(false);
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  useEffect(()=>{const update=()=>setIsMobile(window.innerWidth<768);update();window.addEventListener("resize",update);return()=>window.removeEventListener("resize",update)},[]);
  const scaleX=useTransform(scrollYProgress,[0,.3],[1.2,isMobile?1:1.5]);
  const scaleY=useTransform(scrollYProgress,[0,.3],[.6,isMobile?1:1.5]);
  const translate=useTransform(scrollYProgress,[0,1],[0,1500]);
  const rotate=useTransform(scrollYProgress,[.1,.12,.3],[-28,-28,0]);
  const textTransform=useTransform(scrollYProgress,[0,.3],[0,100]);
  const textOpacity=useTransform(scrollYProgress,[0,.2],[1,0]);
  return <div ref={ref} className="aceternity-macbook-real">
    <motion.h2 className="aceternity-real-title" style={{y:textTransform,opacity:textOpacity}}>{title||<>This Macbook is built with Tailwindcss.<br/>No kidding.</>}</motion.h2>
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
