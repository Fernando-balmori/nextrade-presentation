/* From Uiverse.io by jeremyssocial - https://uiverse.io/jeremyssocial/ugly-bullfrog-62
 * MIT License, Copyright (c) jeremyssocial (nr.bln)
 */
import React from "react";

export default function TerminalLoader(){
  return <div className="nex-terminal-overlay" role="status" aria-live="polite" aria-label="Loading next slide">
    <div className="nex-terminal-loader">
      <div className="nex-terminal-header">
        <div className="nex-terminal-title">Status</div>
        <div className="nex-terminal-controls" aria-hidden="true">
          <span className="nex-terminal-control nex-close"/>
          <span className="nex-terminal-control nex-minimize"/>
          <span className="nex-terminal-control nex-maximize"/>
        </div>
      </div>
      <div className="nex-terminal-text">Loading...</div>
    </div>
  </div>;
}
