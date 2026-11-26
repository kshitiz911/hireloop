"use client";

import React, { useEffect, useRef } from "react";
/*
 * Hireloop landing page — single-file React component.
 * Figma source: Hireloop — Design System / MAIN (1440px desktop frame).
 * Styling and page markup are intentionally kept in this file as requested.
 */

const STYLES = String.raw`:root {
  --purple: #5b00e8;
  --purple-dark: #4c00c9;
  --ink: #19181d;
  --body: #62616c;
  --muted: #9a99a4;
  --line: #e4e1e9;
  --lilac: #f5f0ff;
  --soft-card: #fdfcff;
  --green: #138446;
  --red: #e6252a;
  --max-width: 1390px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: #fff;
  color: var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
a { color: inherit; text-decoration: none; }
button { font: inherit; }
.site-shell { position: relative; overflow: hidden; isolation: isolate; min-height: 100vh; }

/* Animated gradient layer: the seven blob dimensions, colours and starting
   positions are taken from the three "Gradients - Light" variants in Figma. */
.ambient-background {
  position: absolute;
  z-index: 0;
  top: 0;
  left: 0;
  width: 100%;
  height: min(1357px, max(650px, 94.24vw));
  pointer-events: none;
  overflow: hidden;
}
.ambient-stage {
  position: absolute;
  width: min(100vw, 1440px);
  height: 100%;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  overflow: hidden;
  background: #fff;
}
.gradient-blob {
  position: absolute;
  display: block;
  border-radius: 46% 54% 57% 43% / 51% 41% 59% 49%;
  filter: blur(clamp(90px, 17.36vw, 250px));
  opacity: .70;
  will-change: left, top, transform;
  animation: drift-between-figma-variants 48s cubic-bezier(.45, 0, .55, 1) infinite;
}
.blob-7 {
  width: 52.2%; height: 43.8%; left: 56.5%; top: 16.8%; background: #ecb5ff;
  --x1: 56.5%; --y1: 16.8%; --x2: -15%; --y2: 47.2%; --x3: 11.9%; --y3: 13.5%; animation-delay: -2s;
}
.blob-6 {
  width: 48.1%; height: 43.1%; left: 62.3%; top: 37.7%; background: #c7bdec;
  --x1: 62.3%; --y1: 37.7%; --x2: 62.1%; --y2: -14.8%; --x3: 27.4%; --y3: -16.6%; animation-delay: -8s;
}
.blob-5 {
  width: 53.8%; height: 63.1%; left: 14.7%; top: 25.7%; background: #9be7ff;
  --x1: 14.7%; --y1: 25.7%; --x2: -15%; --y2: -17.8%; --x3: 51.5%; --y3: -6.8%; animation-delay: -14s;
}
.blob-4 {
  width: 49.5%; height: 41%; left: -8.5%; top: 34.5%; background: #c8b5ff;
  --x1: -8.5%; --y1: 34.5%; --x2: 21.2%; --y2: 45.3%; --x3: -32.3%; --y3: 8.5%; animation-delay: -20s;
}
.blob-3 {
  width: 56%; height: 55.6%; left: 16.3%; top: -13%; background: #d8b9ff;
  --x1: 16.3%; --y1: -13%; --x2: 57.5%; --y2: 22.1%; --x3: -4.4%; --y3: 33.7%; animation-delay: -26s;
}
.blob-2 {
  width: 39.3%; height: 52.8%; left: -4.9%; top: -10.2%; background: #d3c4fd;
  --x1: -4.9%; --y1: -10.2%; --x2: 48.1%; --y2: -16.1%; --x3: 41.2%; --y3: 26.5%; animation-delay: -32s;
}
.blob-1 {
  width: 29%; height: 32.4%; left: 55.3%; top: 27.9%; background: #b2ffff;
  --x1: 55.3%; --y1: 27.9%; --x2: 15%; --y2: 33.7%; --x3: 73%; --y3: 49.8%; animation-delay: -38s;
}
@keyframes drift-between-figma-variants {
  0%, 100% { left: var(--x1); top: var(--y1); transform: scale(1); }
  33% { left: var(--x2); top: var(--y2); transform: scale(1.06); }
  66% { left: var(--x3); top: var(--y3); transform: scale(.96); }
}
.ambient-noise {
  position: absolute;
  inset: 0 0 auto;
  height: min(680px, 70vw);
  opacity: .075;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
}
.ambient-fade {
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(to bottom, rgba(255,255,255,0), #fff 94%);
}
.site-header, main, .site-footer { position: relative; z-index: 1; }

.site-header { height: 87px; }
.nav-inner {
  max-width: 1360px;
  height: 87px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.brand { display: inline-flex; align-items: center; gap: 10px; color: #151419; font-size: 29px; font-weight: 650; letter-spacing: -1.35px; }
.brand-symbol { width: 32px; height: 28px; fill: var(--purple); flex: 0 0 auto; }
.nav-actions { display: flex; align-items: center; gap: 32px; }
.login-link { font-size: 14px; color: #4b4953; }
.button {
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  border: 0;
  border-radius: 999px;
  background: var(--purple);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 5px 14px rgba(91, 0, 232, .12);
  transition: background .2s ease, transform .2s ease, box-shadow .2s ease;
}
.button:hover, .mock-button:hover { background: var(--purple-dark); transform: translateY(-1px); box-shadow: 0 8px 18px rgba(91, 0, 232, .18); }
.button-small { min-height: 34px; padding: 0 19px; font-size: 12px; }

.hero { min-height: 654px; display: flex; justify-content: center; text-align: center; padding: 101px 24px 48px; }
.hero-content { width: min(100%, 1031px); }
.hero-badge {
  height: 32px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px 4px 4px;
  border: 1px solid rgba(91, 0, 232, .15);
  border-radius: 999px;
  background: rgba(255,255,255,.65);
  color: #5c526d;
  font-size: 11px;
  font-weight: 550;
  box-shadow: 0 5px 18px rgba(93, 55, 153, .035);
}
.badge-new { padding: 4px 9px; border-radius: 999px; background: #6a18e8; color: #fff; font-size: 10px; }
.badge-arrow { color: var(--purple); font-size: 15px; }
.hero h1 { margin: 24px auto 20px; max-width: 1031px; font-size: clamp(48px, 5.84vw, 84px); line-height: .99; letter-spacing: -.065em; font-weight: 650; }
.hero h1 span, .section-heading h2 span, .comparison-section h2 span { color: var(--purple); }
.hero-subtitle { margin: 0; color: #5d5b67; font-size: 16px; line-height: 1.5; }
.hero-actions { margin-top: 31px; display: flex; justify-content: center; align-items: center; gap: 24px; }
.hero-actions .button { min-width: 135px; height: 48px; }
.text-link { display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 550; color: #595661; }
.text-link span { color: var(--purple); }

.section-container { width: min(var(--max-width), calc(100% - 48px)); margin-left: auto; margin-right: auto; }
.trusted { min-height: 337px; padding: 69px 60px 56px; text-align: center; }
.trusted-label { margin: 0 0 40px; color: #686671; font-size: 16px; }
.logo-row { display: flex; align-items: center; justify-content: space-between; gap: 28px; max-width: 940px; margin: 0 auto; color: #77777c; }
.logo-row-top { margin-bottom: 27px; }
.logo-row-bottom { max-width: 980px; }
.logo-word { display: inline-flex; align-items: center; justify-content: center; white-space: nowrap; color: #77777c; line-height: 1; }
.logo-google { font-size: 35px; letter-spacing: -2.3px; font-weight: 500; }
.logo-nvidia { font-size: 19px; font-weight: 850; letter-spacing: -1px; flex-direction: column; gap: 0; }
.nvidia-eye { font-size: 28px; line-height: .75; }
.logo-microsoft { gap: 9px; font-size: 25px; letter-spacing: -1px; font-weight: 500; }
.ms-grid { width: 31px; height: 31px; display: grid; grid-template-columns: 1fr 1fr; gap: 3px; }
.ms-grid i { background: #77777c; }
.logo-tesla { font-size: 42px; font-family: Georgia, serif; font-weight: 600; line-height: .8; }
.tesla-mark { display: inline-block; font-family: Georgia, serif; transform: scaleX(1.2); }
.logo-netflix { font-size: 29px; letter-spacing: -1.5px; font-weight: 850; }
.logo-uber { font-size: 33px; font-weight: 500; letter-spacing: -1.5px; }
.logo-meta { gap: 5px; font-size: 33px; font-weight: 600; letter-spacing: -2px; }
.logo-meta span { font-size: 43px; font-weight: 400; line-height: .5; }
.logo-samsung { font-size: 27px; letter-spacing: 2px; font-weight: 900; }
.logo-ibm { font-family: Georgia, serif; font-weight: 900; font-size: 38px; letter-spacing: -3px; text-decoration: underline; text-decoration-style: double; text-decoration-thickness: 3px; }

.workflow-section { margin-top: 100px; }
.section-heading { text-align: center; margin: 0 auto 39px; }
.section-heading h2 { margin: 0; font-size: clamp(34px, 2.78vw, 40px); line-height: 1.28; letter-spacing: -.045em; font-weight: 650; }
.section-heading p { margin: 10px 0 0; color: var(--body); font-size: 17px; }
.workflow-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 27px; }
.workflow-card { min-width: 0; overflow: hidden; border: 1px solid var(--line); border-radius: 23px; background: rgba(253,252,255,.80); padding: 28px; box-shadow: 0 1px 2px rgba(25,20,40,.015); }
.workflow-art { min-height: 237px; border-radius: 18px; background: #f4efff; display: flex; align-items: center; justify-content: center; padding: 22px; }
.job-form-mock { width: min(100%, 246px); padding: 17px; border: 1px solid #dedbe4; border-radius: 15px; background: #fff; display: grid; gap: 12px; box-shadow: 0 1px 2px rgba(0,0,0,.015); }
.job-form-mock strong { font-size: 16px; font-weight: 650; }
.fake-input { height: 47px; border: 1px solid #e4e1e8; border-radius: 9px; padding: 14px 12px; color: #aaa7b3; font-size: 12px; white-space: nowrap; overflow: hidden; }
.mock-button { border: 0; border-radius: 10px; min-height: 37px; background: var(--purple); color: #fff; font-size: 14px; font-weight: 600; cursor: default; }
.art-pipeline { gap: 10px; align-items: center; }
.pipeline-column { flex: 1; min-width: 0; padding: 8px; border-radius: 10px; background: #f9f8fc; }
.muted-column { background: #e8e7eb; }
.pipeline-heading { display: flex; gap: 6px; align-items: center; font-size: 8px; color: #2571ef; margin-bottom: 8px; }
.pipeline-heading i { width: 6px; height: 6px; border-radius: 50%; background: #2571ef; }
.pipeline-heading small { color: #6c6a75; font-size: 8px; }
.candidate-mini { background: #fff; border: 1px solid #e6e3eb; border-radius: 7px; padding: 8px 7px; display: flex; flex-wrap: wrap; gap: 5px; align-items: center; min-height: 121px; }
.candidate-mini b { flex: 0 0 100%; font-size: 9px; font-weight: 600; }
.candidate-mini span { flex: 0 0 100%; color: #777581; font-size: 8px; }
.candidate-mini em { font-style: normal; border-radius: 4px; padding: 4px; background: #f0eff2; color: #777581; font-size: 7px; }
.candidate-mini small { font-size: 7px; color: #aaa7b3; }
.candidate-mini strong { font-size: 7px; color: var(--purple); margin-left: auto; }
.art-live { padding: 22px; }
.live-card { width: min(100%, 305px); padding: 18px; border: 1px solid #e3e0e8; border-radius: 15px; background: #fff; }
.live-title { display: flex; align-items: center; gap: 10px; font-size: 16px; margin-bottom: 14px; }
.check-icon, .check-mark { display: inline-flex; width: 20px; height: 20px; align-items: center; justify-content: center; border-radius: 50%; background: var(--green); color: #fff; font-size: 13px; font-weight: 800; }
.live-actions { display: flex; align-items: center; gap: 8px; }
.live-actions > span { min-width: 0; flex: 1; padding: 10px 8px; border: 1px solid #e7e4ea; border-radius: 8px; background: #f6f5f7; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: #85828e; font-size: 9px; }
.copy-link { border: 0; border-radius: 8px; padding: 11px 13px; background: var(--purple); color: #fff; font-size: 10px; font-weight: 650; cursor: pointer; white-space: nowrap; }
.workflow-copy { padding: 18px 1px 0; }
.step-label, .eyebrow { display: block; color: var(--purple); font-size: 12px; letter-spacing: .045em; font-weight: 650; }
.workflow-copy h3 { margin: 12px 0 8px; font-size: 23px; line-height: 1.2; letter-spacing: -.035em; font-weight: 620; }
.workflow-copy p { margin: 0; max-width: 380px; color: var(--body); font-size: 15px; line-height: 1.45; }
.learn-link { display: inline-flex; align-items: center; gap: 7px; margin-top: 11px; color: var(--purple); font-size: 14px; font-weight: 550; }
.learn-link span { font-size: 19px; line-height: .7; }
.role-switch { display: inline-flex; gap: 4px; margin-top: 36px; padding: 4px; border: 1px solid #e5def2; border-radius: 999px; background: rgba(255,255,255,.8); }

[hidden] { display: none !important; }
.switchable-heading { margin-bottom: 39px; }
.workflow-panel-heading h2 { margin: 0; font-size: clamp(34px, 2.78vw, 40px); line-height: 1.28; letter-spacing: -.045em; font-weight: 650; }
.workflow-panel-heading h2 span { color: var(--purple); }
.workflow-panel-heading p { margin: 10px 0 0; color: var(--body); font-size: 17px; }
.switchable-grid[hidden] { display: none !important; }
.art-resume, .art-apply, .art-status { background: #f4efff; }
.resume-mock { width: min(100%, 310px); padding: 19px; display: grid; grid-template-columns: 42px 1fr; align-items: center; gap: 10px; border: 1px solid #e3dfeb; border-radius: 14px; background: #fff; box-shadow: 0 5px 14px rgba(36,24,60,.04); }
.resume-file-icon { width: 39px; height: 46px; display: grid; place-items: center; border-radius: 8px; background: #f1eaff; color: var(--purple); font-size: 10px; font-weight: 800; }
.resume-file-copy { display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
.resume-file-copy span { color: var(--green); font-size: 11px; }
.resume-progress { grid-column: 1 / -1; height: 7px; border-radius: 20px; background: #ebe5f5; overflow: hidden; }
.resume-progress i { display: block; width: 82%; height: 100%; border-radius: inherit; background: linear-gradient(90deg,#a77bff,var(--purple)); }
.resume-skill-row { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 7px; }
.resume-skill-row span, .apply-chip-row span { padding: 6px 9px; border-radius: 7px; background: #f2edfb; color: #5c35ac; font-size: 10px; font-weight: 600; }
.apply-mock { width: min(100%, 330px); padding: 17px; display: grid; gap: 12px; border: 1px solid #e3dfeb; border-radius: 14px; background: #fff; box-shadow: 0 5px 14px rgba(36,24,60,.04); }
.apply-mock > strong { font-size: 14px; }
.apply-chip-row { display: flex; flex-wrap: wrap; gap: 6px; }
.apply-question { min-height: 48px; padding: 10px 11px; display: flex; align-items: center; justify-content: space-between; border: 1px solid #e9e5ef; border-radius: 8px; color: #66616f; font-size: 11px; }
.apply-question b { color: var(--purple); font-size: 10px; }
.apply-submit { display: flex; justify-content: space-between; align-items: center; padding: 9px 12px; border-radius: 8px; background: var(--purple); color: white; font-size: 11px; font-weight: 650; }
.status-mock { width: min(100%, 330px); padding: 17px; display: grid; gap: 22px; border: 1px solid #e3dfeb; border-radius: 14px; background: #fff; box-shadow: 0 5px 14px rgba(36,24,60,.04); }
.status-track { display: flex; align-items: center; gap: 7px; justify-content: space-between; }
.status-track span { padding: 7px 9px; border-radius: 7px; background: #f2eff7; color: #77717f; font-size: 10px; font-weight: 600; }
.status-track .status-done { color: #16834a; background: #eaf7ef; }
.status-track .status-current { color: var(--purple); background: #f0e8ff; outline: 1px solid #d6c2ff; }
.status-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: #77717f; font-size: 10px; }
.status-bottom b { color: var(--green); font-weight: 650; }

.role-option { border: 0; border-radius: 999px; padding: 8px 16px; background: transparent; color: #46434e; font-size: 13px; cursor: pointer; }
.role-option.active { color: #fff; background: linear-gradient(135deg, #956eff, var(--purple)); box-shadow: 0 2px 7px rgba(91,0,232,.18); }
.seeker-grid { margin-top: 40px; }

.why-section { margin-top: 100px; }
.compact-heading { margin-bottom: 43px; }
.compact-heading h2 { font-size: 40px; }
.why-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 28px; }
.why-card { grid-column: span 2; min-width: 0; overflow: hidden; border: 1px solid var(--line); border-radius: 24px; background: #fff; padding: 29px; box-shadow: 0 2px 0 rgba(91,0,232,.08); }
.why-card-wide { grid-column: span 3; }
.why-copy h3 { margin: 10px 0 7px; font-size: 23px; line-height: 1.22; letter-spacing: -.035em; font-weight: 630; }
.why-copy p { margin: 0; color: var(--body); font-size: 15px; line-height: 1.4; }
.eyebrow { color: #9b9aa5; font-size: 11px; letter-spacing: .075em; }
.why-art { margin-top: 20px; min-height: 240px; border-radius: 17px; background: #f4efff; display: flex; align-items: center; justify-content: center; padding: 20px; }
.import-art { gap: 19px; }
.source-stack { display: grid; gap: 9px; }
.source-stack span { display: block; min-width: 80px; padding: 8px 10px; border-radius: 9px; background: #0868c8; color: #fff; font-size: 12px; font-weight: 650; text-align: center; }
.source-stack span:nth-child(2) { background: #163b8e; }
.source-stack span:nth-child(3) { background: #285fb3; }
.import-arrow { color: #aaa7b3; font-size: 29px; }
.import-result { display: grid; gap: 10px; padding: 15px; border: 1px solid #e4e0e9; border-radius: 14px; background: #fff; font-size: 14px; }
.import-result b { color: var(--purple); font-size: 15px; }
.import-result b i { display: inline-block; width: 12px; height: 12px; margin-right: 6px; border-radius: 50%; background: var(--purple); }
.import-result span { color: #66636e; }
.import-result span i { display: inline-flex; width: 18px; height: 18px; align-items: center; justify-content: center; margin-right: 5px; border-radius: 50%; background: var(--green); color: #fff; font-size: 11px; font-style: normal; }
.assistant-art { display: grid; align-content: center; gap: 10px; }
.ai-pill { justify-self: start; padding: 9px 16px; border-radius: 10px; background: var(--purple); color: #fff; font-size: 13px; font-weight: 600; }
.status-row { display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid #e3e0e8; border-radius: 11px; background: #fff; font-size: 14px; }
.status-dot { width: 16px; height: 16px; border-radius: 50%; background: #d9d8dc; }
.success-dot { display: inline-flex; align-items: center; justify-content: center; background: var(--green); color: #fff; font-style: normal; font-size: 11px; font-weight: 800; }
.why-card-small { display: flex; flex-direction: column; }
.why-card-small .why-art { margin-top: auto; min-height: 230px; flex-direction: column; align-items: stretch; justify-content: center; }
.job-preview-art { width: 100%; max-width: 340px; margin-left: auto; margin-right: auto; }
.profile-placeholder { display: flex; align-items: center; gap: 9px; margin-bottom: 14px; }
.avatar-placeholder { width: 24px; height: 24px; border-radius: 50%; background: #e4e3e7; }
.skeleton-line { width: 78px; height: 8px; border-radius: 20px; background: #e4e3e7; }
.job-preview-art > strong { font-size: 15px; margin-bottom: 12px; }
.job-tags { display: flex; gap: 7px; margin-bottom: 13px; }
.job-tags span { padding: 7px 10px; border-radius: 8px; background: #eee5ff; color: var(--purple); font-size: 12px; font-weight: 600; }
.verified-art { gap: 9px; }
.verified-row { display: flex; justify-content: space-between; align-items: center; padding: 13px; border: 1px solid #e2dfe7; border-radius: 10px; background: #fff; font-size: 14px; }
.verified-row b { display: inline-flex; width: 21px; height: 21px; align-items: center; justify-content: center; border-radius: 50%; background: var(--green); color: white; }
.ghost-art { gap: 9px; }
.ghost-row { display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid #e2dfe7; border-radius: 10px; background: #fff; font-size: 13px; white-space: nowrap; }
.ghost-row b { display: inline-flex; width: 19px; height: 19px; align-items: center; justify-content: center; border-radius: 50%; background: var(--red); color: #fff; }
.ghost-row.muted { color: #a5a3ad; }
.ghost-row.verified { border: 1.5px solid var(--purple); }
.ghost-row.verified b { background: var(--green); }

.comparison-section { margin-top: 100px; max-width: 1240px; }
.comparison-section h2 { max-width: 920px; margin: 0 auto 40px; font-size: clamp(26px, 2.25vw, 32px); line-height: 1.3; letter-spacing: -.04em; font-weight: 630; }
.comparison-wrap { overflow-x: auto; padding: 0 4px 3px; }
.comparison-table { width: 100%; min-width: 760px; border-collapse: separate; border-spacing: 0; table-layout: fixed; font-size: 15px; }
.comparison-table th, .comparison-table td { height: 78px; padding: 14px 17px; border-bottom: 1px solid #e9e7ec; text-align: center; }
.comparison-table thead th { height: 70px; font-size: 16px; font-weight: 650; }
.comparison-table thead th:first-child { width: 34%; }
.comparison-table tbody th { text-align: left; font-size: 15px; font-weight: 590; line-height: 1.35; }
.comparison-table tbody th span { color: var(--body); font-weight: 450; }
.comparison-table td { color: #aaa8b1; }
.comparison-table .partial { color: #aaa8b1; }
.comparison-table .hireloop-col { width: 19%; background: #f6f0ff; border-left: 1.5px solid var(--purple); border-right: 1.5px solid var(--purple); color: var(--purple); }
.comparison-table thead .hireloop-col { border-top: 1.5px solid var(--purple); border-radius: 18px 18px 0 0; }
.comparison-table tbody tr:last-child .hireloop-col { border-bottom: 1.5px solid var(--purple); border-radius: 0 0 18px 18px; }
.comparison-table .hireloop-col i { display: inline-block; width: 13px; height: 13px; margin-right: 9px; border-radius: 50%; background: var(--purple); vertical-align: -1px; }
.comparison-table .hireloop-col small { display: block; margin-top: 7px; color: var(--green); font-size: 12px; font-weight: 550; }
.cross-mark { display: inline-flex; width: 24px; height: 24px; align-items: center; justify-content: center; border-radius: 50%; background: var(--red); color: #fff; font-size: 18px; font-weight: 650; line-height: 1; }
.comparison-table .check-mark { width: 24px; height: 24px; font-size: 15px; }
.comparison-table .price-cell { font-weight: 650; color: var(--green); }
.stats-section { margin-top: 100px; display: flex; justify-content: center; gap: clamp(80px, 14vw, 200px); padding: 0 20px; }
.stat { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.stat strong { font-size: 58px; line-height: 1; letter-spacing: -.06em; font-weight: 700; }
.stat span { color: #5f5d68; font-size: 16px; }

.faq-section { margin-top: 100px; max-width: 1106px; }
.faq-section h2 { text-align: center; margin: 0 0 48px; font-size: clamp(32px, 3.3vw, 48px); letter-spacing: -.045em; line-height: 1.15; font-weight: 650; }
.faq-list { display: grid; gap: 22px; }
.faq-item { border: 1px solid #eae8ed; border-radius: 23px; background: rgba(255,255,255,.9); box-shadow: 0 7px 18px rgba(22,18,35,.055); overflow: hidden; }
.faq-item summary { position: relative; display: flex; min-height: 80px; align-items: center; padding: 18px 62px 18px 32px; list-style: none; cursor: pointer; font-size: 18px; font-weight: 520; color: #171620; }
.faq-item summary::-webkit-details-marker { display: none; }
.faq-item summary::after { content: "+"; position: absolute; right: 30px; top: 50%; transform: translateY(-50%); font-size: 28px; font-weight: 300; color: #1d1b23; }
.faq-item[open] summary::after { content: "−"; }
.faq-item p { margin: -2px 32px 25px; max-width: 900px; color: var(--body); font-size: 15px; line-height: 1.6; }

.site-footer { margin-top: 460px; background: linear-gradient(180deg, rgba(255,255,255,.84), rgba(249,230,255,.88) 45%, #f3d8ff 100%); }
.site-footer::before { content: ""; position: absolute; inset: 0; z-index: -1; opacity: .6; background: radial-gradient(ellipse at 9% 20%, rgba(190,159,255,.28), transparent 45%), radial-gradient(ellipse at 91% 16%, rgba(240,175,255,.45), transparent 43%), radial-gradient(ellipse at 53% 80%, rgba(194,242,255,.35), transparent 50%); }
.footer-main { min-height: 372px; padding-top: 48px; padding-bottom: 48px; display: grid; grid-template-columns: 1.55fr 1fr 1fr 1fr; gap: 42px; }
.footer-brand {   display: flex;  flex-direction: column; align-items: flex-start;font-size: 38px; letter-spacing: -1px; }
.footer-brand .brand-symbol {  width: 140px; height: auto }
.footer-brand-block p {  display: block; margin: 0; font-weight: 400; margin: 4px 0 8px; color: #393641; font-size: 16px;   display: flex; }
.social-links { display: flex; gap: 14px; }
.social-links a { display: inline-flex; width: 28px; height: 28px; align-items: center; justify-content: center; border-radius: 8px; background: #57565c; color: white; font-size: 15px; font-weight: 700; }
.footer-column { display: flex; flex-direction: column; align-items: flex-start; gap: 17px; }
.footer-column h3 { margin: 2px 0 12px; color: #27252d; font-size: 12px; letter-spacing: .09em; font-weight: 750; }
.footer-column a { color: #44424e; font-size: 14px; line-height: 1.35; }
.footer-column a:hover, .login-link:hover { color: var(--purple); }
.footer-bottom { min-height: 90px; border-top: 1px solid rgba(85,73,100,.14); padding: 0 30px; display: flex; justify-content: space-between; align-items: center; gap: 18px; color: #514e5c; font-size: 14px; }
.toast { position: fixed; z-index: 5; left: 50%; bottom: 24px; transform: translate(-50%, 16px); padding: 11px 16px; border-radius: 999px; background: #201b2b; color: #fff; font-size: 13px; opacity: 0; pointer-events: none; transition: opacity .2s ease, transform .2s ease; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }

@media (max-width: 1000px) {
  .section-container { width: min(var(--max-width), calc(100% - 36px)); }
  .workflow-card { padding: 18px; }
  .workflow-art { min-height: 210px; padding: 15px; }
  .workflow-copy h3 { font-size: 20px; }
  .why-grid { gap: 18px; }
  .why-card { padding: 20px; }
  .why-art { min-height: 210px; }
  .footer-main { grid-template-columns: 1.3fr 1fr 1fr 1fr; gap: 25px; }
  .comparison-section h2 { padding: 0 4px; }
}
@media (max-width: 720px) {
  .ambient-background { height: 830px; }
  .ambient-stage { width: 100vw; }
  .gradient-blob { filter: blur(105px); opacity: .72; }
  .ambient-fade { inset: 56% 0 0; }
  .site-header, .nav-inner { height: 72px; }
  .nav-inner { padding: 0 18px; }
  .brand { font-size: 25px; }
  .brand-symbol { width: 28px; }
  .nav-actions { gap: 15px; }
  .login-link { font-size: 13px; }
  .button-small { min-height: 32px; padding: 0 14px; }
  .hero { min-height: 570px; padding: 94px 18px 40px; }
  .hero-badge { transform: scale(.95); }
  .hero h1 { margin-top: 27px; font-size: clamp(42px, 10.2vw, 62px); line-height: 1.04; letter-spacing: -.06em; }
  .desktop-break { display: none; }
  .hero-subtitle { max-width: 340px; margin: 0 auto; font-size: 14px; }
  .hero-actions { gap: 19px; margin-top: 27px; }
  .hero-actions .button { height: 43px; min-width: 116px; }
  .section-container { width: calc(100% - 34px); }
  .trusted { min-height: unset; padding: 28px 4px 10px; }
  .trusted-label { font-size: 13px; margin-bottom: 28px; }
  .logo-row { flex-wrap: wrap; justify-content: center; gap: 25px 28px; }
  .logo-row-top { margin-bottom: 25px; }
  .logo-google { font-size: 28px; }
  .logo-nvidia { font-size: 14px; }
  .logo-microsoft { font-size: 18px; }
  .ms-grid { width: 22px; height: 22px; }
  .logo-tesla { font-size: 34px; }
  .logo-netflix { font-size: 22px; }
  .logo-uber { font-size: 27px; }
  .logo-meta { font-size: 27px; }
  .logo-meta span { font-size: 35px; }
  .logo-samsung { font-size: 20px; }
  .logo-ibm { font-size: 29px; }
  .workflow-section, .why-section, .comparison-section, .stats-section, .faq-section { margin-top: 72px; }
  .section-heading { margin-bottom: 27px; }
  .section-heading h2 { font-size: 33px; line-height: 1.2; }
  .section-heading p { font-size: 14px; line-height: 1.45; }
  .workflow-grid { grid-template-columns: 1fr; gap: 16px; }
  .workflow-card { padding: 17px; border-radius: 19px; }
  .workflow-art { min-height: 205px; }
  .workflow-copy { padding-top: 17px; }
  .workflow-copy h3 { font-size: 21px; }
  .workflow-copy p { font-size: 14px; }
  .role-switch { margin-top: 25px; }
  .role-option { padding: 8px 13px; font-size: 12px; }
  .seeker-grid { margin-top: 5px; }
  .compact-heading { margin-bottom: 27px; }
  .compact-heading h2 { font-size: 34px; }
  .why-grid { grid-template-columns: 1fr; gap: 16px; }
  .why-card, .why-card-wide { grid-column: auto; padding: 19px; border-radius: 19px; }
  .why-copy h3 { font-size: 21px; }
  .why-copy p { font-size: 14px; }
  .why-art { min-height: 205px; }
  .why-card-small .why-art { min-height: 200px; }
  .comparison-section h2 { font-size: 25px; line-height: 1.35; margin-bottom: 28px; }
  .comparison-table { min-width: 720px; font-size: 13px; }
  .comparison-table th, .comparison-table td { height: 68px; padding: 10px 12px; }
  .comparison-table tbody th { font-size: 13px; }
  .comparison-table thead th { font-size: 14px; }
  .stats-section { gap: 0; justify-content: space-around; padding: 0; }
  .stat strong { font-size: 42px; }
  .stat span { font-size: 12px; }
  .faq-section h2 { font-size: 34px; margin-bottom: 29px; }
  .faq-list { gap: 13px; }
  .faq-item { border-radius: 16px; }
  .faq-item summary { min-height: 67px; padding: 15px 50px 15px 18px; font-size: 14px; }
  .faq-item summary::after { right: 18px; font-size: 24px; }
  .faq-item p { margin: 0 18px 18px; font-size: 13px; }
  .site-footer { margin-top: 180px; }
  .footer-main { grid-template-columns: 1fr 1fr; gap: 35px 24px; padding-top: 38px; padding-bottom: 38px; }
  .footer-brand-block { grid-column: 1 / -1; }
  .footer-brand { font-size: 34px; }
  .footer-column { gap: 12px; }
  .footer-column h3 { margin-bottom: 6px; }
  .footer-column a { font-size: 13px; }
  .footer-bottom { min-height: 100px; padding: 18px; flex-wrap: wrap; justify-content: center; text-align: center; font-size: 11px; }
  .footer-bottom span { flex: 1 1 100%; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .gradient-blob { animation: none; }
}
`;

const MARKUP = String.raw`<div class="site-shell">
    <!-- The gradient is a real CSS layer, not a flattened screenshot. -->
    <div class="ambient-background" aria-hidden="true">
      <div class="ambient-stage">
        <span class="gradient-blob blob-7"></span>
        <span class="gradient-blob blob-6"></span>
        <span class="gradient-blob blob-5"></span>
        <span class="gradient-blob blob-4"></span>
        <span class="gradient-blob blob-3"></span>
        <span class="gradient-blob blob-2"></span>
        <span class="gradient-blob blob-1"></span>
      </div>
      <div class="ambient-noise"></div>
      <div class="ambient-fade"></div>
    </div>

    <header class="site-header">
      <nav class="nav-inner" aria-label="Main navigation">
            <img
  src="/logo.svg"
  alt="Hireloop"
  style={{     width: "550px",     height: "auto",    display: "block"
  }}
/>
        

        <div class="nav-actions">
          <a class="login-link" href="/signup">Login</a>
          <a class="button button-small" href="/signup">Get started</a>
        </div>
      </nav>
    </header>

    <main id="top">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-new">New</span>
            <span>Smart AI Tracker</span>
            <span class="badge-arrow" aria-hidden="true">↗</span>
          </div>
          <h1 id="hero-title">Helping the <span>right</span> people<br class="desktop-break"> find the <span>right</span> jobs</h1>
          <p class="hero-subtitle">Verified jobs, clear pay, real replies. Apply in 60 seconds.</p>
          <div class="hero-actions">
            <a class="button" href="#how-it-works">Find jobs</a>
            <a class="text-link" href="#how-it-works">Hire now <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section class="trusted section-container" aria-label="Companies">
        <p class="trusted-label">Trusted by global Tech firms</p>
        <div class="logo-row logo-row-top" aria-label="Google, NVIDIA, Microsoft, Tesla and Netflix">
          <span class="logo-word logo-google">Google</span>
          <span class="logo-word logo-nvidia"><span class="nvidia-eye">◉</span>NVIDIA</span>
          <span class="logo-word logo-microsoft"><span class="ms-grid"><i></i><i></i><i></i><i></i></span>Microsoft</span>
          <span class="logo-word logo-tesla"><span class="tesla-mark">T</span></span>
          <span class="logo-word logo-netflix">NETFLIX</span>
        </div>
        <div class="logo-row logo-row-bottom" aria-label="Uber, Meta, Samsung and IBM">
          <span class="logo-word logo-uber">Uber</span>
          <span class="logo-word logo-meta"><span>∞</span>Meta</span>
          <span class="logo-word logo-samsung">SAMSUNG</span>
          <span class="logo-word logo-ibm">IBM</span>
        </div>
      </section>



      <section class="workflow-section switchable-workflow-section section-container" id="how-it-works" aria-labelledby="switchable-workflow-title" data-selected-role="jobseeker">
        <div class="section-heading switchable-heading">
          <div class="workflow-panel-heading" data-workflow-heading="jobseeker">
            <h2 id="switchable-workflow-title">Get hired by world-class<br>firms in <span>3 simple steps</span></h2>
            <p>Upload your resume, apply in under a minute and get hired in hours.</p>
          </div>
          <div class="workflow-panel-heading" data-workflow-heading="hiring" hidden>
            <h2>Hire world-class talent<br>in <span>3 simple steps</span></h2>
            <p>Post once. Screen fast. Keep every candidate in the loop.</p>
          </div>
          <div class="role-switch" role="group" aria-label="Choose a Hireloop workflow">
            <button class="role-option active" type="button" data-role="jobseeker" aria-pressed="true">Looking for Job</button>
            <button class="role-option" type="button" data-role="hiring" aria-pressed="false">I'm hiring</button>
          </div>
        </div>

        <!-- Job-seeker variant: upload a resume, apply, and follow application status. -->
        <div class="workflow-grid switchable-grid" data-workflow-panel="jobseeker">
          <article class="workflow-card">
            <div class="workflow-art art-resume">
              <div class="resume-mock">
                <div class="resume-file-icon">PDF</div>
                <div class="resume-file-copy"><strong>Resume.pdf</strong><span>✓ Parsed</span></div>
                <div class="resume-progress"><i></i></div>
                <div class="resume-skill-row"><span>Prototyping</span><span>Framer</span><span>Python</span></div>
              </div>
            </div>
            <div class="workflow-copy">
              <span class="step-label">STEP 1</span>
              <h3>Upload your resume</h3>
              <p>AI sorts it into clear sections and flags anything missing. You approve and publish.</p>
              <a href="#why-hireloop" class="learn-link">Learn more <span>›</span></a>
            </div>
          </article>
          <article class="workflow-card">
            <div class="workflow-art art-apply">
              <div class="apply-mock">
                <strong>Applying for SDE role</strong>
                <div class="apply-chip-row"><span>0–1 yrs</span><span>₹25k/mo</span><span>Remote</span><span>Pan-India</span></div>
                <div class="apply-question"><span>Why this role?</span><b>Prefilled</b></div>
                <div class="apply-submit">Apply now <span>✓</span></div>
              </div>
            </div>
            <div class="workflow-copy">
              <span class="step-label">STEP 2</span>
              <h3>Apply without leaving the page</h3>
              <p>Your saved answers are prefilled. Edit, review and submit in under 60 seconds.</p>
              <a href="#why-hireloop" class="learn-link">Learn more <span>›</span></a>
            </div>
          </article>
          <article class="workflow-card">
            <div class="workflow-art art-status">
              <div class="status-mock">
                <div class="status-track"><span class="status-done">Applied</span><span class="status-done">Viewed</span><span class="status-current">Screening</span></div>
                <div class="status-bottom"><span>Replies in ~3 days</span><b>✓ On track</b></div>
              </div>
            </div>
            <div class="workflow-copy">
              <span class="step-label">STEP 3</span>
              <h3>Watch your status move</h3>
              <p>Recruiters update your status, so you always know where you stand.</p>
              <a href="#why-hireloop" class="learn-link">Learn more <span>›</span></a>
            </div>
          </article>
        </div>

        <!-- Hiring variant: publish a role, screen candidates, and close the loop. -->
        <div class="workflow-grid switchable-grid" data-workflow-panel="hiring" hidden>
          <article class="workflow-card">
            <div class="workflow-art art-form">
              <div class="job-form-mock">
                <strong>Paste JD</strong>
                <div class="fake-input">We're hiring for an SDE role</div>
                <button class="mock-button" type="button" tabindex="-1">Post Job</button>
              </div>
            </div>
            <div class="workflow-copy">
              <span class="step-label">STEP 1</span>
              <h3>Paste your job description</h3>
              <p>AI sorts it into clear sections and flags anything missing. You approve and publish.</p>
              <a href="#why-hireloop" class="learn-link">Learn more <span>›</span></a>
            </div>
          </article>
          <article class="workflow-card">
            <div class="workflow-art art-pipeline">
              <div class="pipeline-column">
                <div class="pipeline-heading"><i></i> Screening <small>5</small></div>
                <div class="candidate-mini"><b>Harshit Rao</b><span>1 yr · Chennai</span><em>₹6–8 LPA</em><em>Remote</em><small>Assignment due 25 Nov</small><strong>AI fit 91%</strong></div>
              </div>
              <div class="pipeline-column muted-column">
                <div class="pipeline-heading"><i></i> Interview <small>2</small></div>
                <div class="candidate-mini"><b>Nikita Pillai</b><span>0–1 yrs · Kochi</span><em>₹25k/mo</em><em>Remote</em><small>Founder chat 22 Nov</small><strong>AI fit 87%</strong></div>
              </div>
            </div>
            <div class="workflow-copy">
              <span class="step-label">STEP 2</span>
              <h3>Screen from one pipeline</h3>
              <p>See fit scores and prompt cards, then move or message candidates in bulk.</p>
              <a href="#why-hireloop" class="learn-link">Learn more <span>›</span></a>
            </div>
          </article>
          <article class="workflow-card">
            <div class="workflow-art art-live">
              <div class="live-card">
                <div class="live-title"><span class="check-icon">✓</span><strong>Your job is live</strong></div>
                <div class="live-actions"><span>hireloop.com/apply/ux-intern</span><button type="button" class="copy-link" data-copy="https://hireloop.com/apply/ux-intern">Copy link</button></div>
              </div>
            </div>
            <div class="workflow-copy">
              <span class="step-label">STEP 3</span>
              <h3>Reply and hire</h3>
              <p>Every move updates the candidate's tracker. Share your job link anywhere, no account needed.</p>
              <a href="#why-hireloop" class="learn-link">Learn more <span>›</span></a>
            </div>
          </article>
        </div>
      </section>

      <section class="why-section section-container" id="why-hireloop" aria-labelledby="why-title">
        <div class="section-heading compact-heading">
          <h2 id="why-title">Why Hireloop?</h2>
          <p>Everything the big job sites get wrong — fixed.</p>
        </div>
        <div class="why-grid">
          <article class="why-card why-card-wide">
            <div class="why-copy">
              <span class="eyebrow">ONE PROFILE, EVERY SOURCE</span>
              <h3>Import from anywhere</h3>
              <p>Pull your profile and past applications from LinkedIn, Naukri and Indeed in one click.</p>
              <a href="#comparison" class="learn-link">Learn more <span>›</span></a>
            </div>
            <div class="why-art import-art">
              <div class="source-stack"><span>LinkedIn</span><span>Naukri</span><span>Indeed</span></div>
              <span class="import-arrow">→</span>
              <div class="import-result"><b><i></i> hireloop</b><span><i>✓</i> Imported</span></div>
            </div>
          </article>
          <article class="why-card why-card-wide">
            <div class="why-copy">
              <span class="eyebrow">YOUR AI ASSISTANT</span>
              <h3>AI that manages every application</h3>
              <p>Live status, follow-ups and next steps — your agent handles the busywork for you.</p>
              <a href="#comparison" class="learn-link">Learn more <span>›</span></a>
            </div>
            <div class="why-art assistant-art">
              <span class="ai-pill">AI agent</span>
              <div class="status-row"><i class="status-dot"></i>Applied</div>
              <div class="status-row"><i class="status-dot"></i>Under review</div>
              <div class="status-row"><i class="status-dot success-dot">✓</i>Interview scheduled</div>
            </div>
          </article>
          <article class="why-card why-card-small">
            <div class="why-copy"><span class="eyebrow">DESIGNED CALM</span><h3>Cleaner, minimal by design</h3><p>No clutter, no noise. Just the jobs and the one action that matters.</p><a href="#comparison" class="learn-link">Learn more <span>›</span></a></div>
            <div class="why-art job-preview-art">
              <div class="profile-placeholder"><span class="avatar-placeholder"></span><span class="skeleton-line"></span></div>
              <strong>Product Designer</strong>
              <div class="job-tags"><span>2–4y</span><span>₹18L</span><span>Remote</span></div>
              <button type="button" tabindex="-1" class="mock-button">Apply</button>
            </div>
          </article>
          <article class="why-card why-card-small">
            <div class="why-copy"><span class="eyebrow">TRUST &amp; SAFETY</span><h3>Only verified companies</h3><p>Every employer is vetted. No data collectors, no fake recruiters.</p><a href="#comparison" class="learn-link">Learn more <span>›</span></a></div>
            <div class="why-art verified-art">
              <div class="verified-row"><span>Acme Corp</span><b>✓</b></div>
              <div class="verified-row"><span>Globex</span><b>✓</b></div>
              <div class="verified-row"><span>Initech</span><b>✓</b></div>
            </div>
          </article>
          <article class="why-card why-card-small">
            <div class="why-copy"><span class="eyebrow">REAL JOBS ONLY</span><h3>Ghost jobs, filtered out</h3><p>Stale &amp; reposted listings are removed automatically.</p><a href="#comparison" class="learn-link">Learn more <span>›</span></a></div>
            <div class="why-art ghost-art">
              <div class="ghost-row muted"><b>×</b>Senior Dev · reposted 6×</div>
              <div class="ghost-row muted"><b>×</b>“Urgent hiring!!!” blast</div>
              <div class="ghost-row verified"><b>✓</b>UX Designer · verified</div>
            </div>
          </article>
        </div>
      </section>

      <section class="comparison-section section-container" id="comparison" aria-labelledby="comparison-title">
        <h2 id="comparison-title">People using <span>Hireloop</span> are more likely to get a job<br class="desktop-break"> than to float in a slop of fake company applications.</h2>
        <div class="comparison-wrap">
          <table class="comparison-table">
            <thead><tr><th scope="col"></th><th scope="col">LinkedIn</th><th scope="col">Naukri</th><th scope="col">Indeed</th><th class="hireloop-col" scope="col"><i></i>hireloop</th></tr></thead>
            <tbody>
              <tr><th scope="row">Cross-platform import</th><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td class="hireloop-col"><span class="check-mark">✓</span><small>Always</small></td></tr>
              <tr><th scope="row">Smart AI application tracker</th><td class="partial">Partial</td><td class="partial">Partial</td><td><span class="cross-mark">×</span></td><td class="hireloop-col"><span class="check-mark">✓</span><small>Every job</small></td></tr>
              <tr><th scope="row">Cleaner &amp; minimal UI</th><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td class="partial">Partial</td><td class="hireloop-col"><span class="check-mark">✓</span><small>Real-time</small></td></tr>
              <tr><th scope="row">Only verified companies<br><span>no data collectors</span></th><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td class="hireloop-col"><span class="check-mark">✓</span><small>Zero spam</small></td></tr>
              <tr><th scope="row">Ghost-job filtering</th><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td><span class="cross-mark">×</span></td><td class="hireloop-col"><span class="check-mark">✓</span></td></tr>
              <tr><th scope="row">Career development tools</th><td class="partial">Partial</td><td class="partial">Partial</td><td><span class="cross-mark">×</span></td><td class="hireloop-col"><span class="check-mark">✓</span><small>One step</small></td></tr>
              <tr><th scope="row">Cost to apply</th><td class="partial">₹1L+/yr*</td><td class="partial">Free*</td><td class="partial">Free</td><td class="hireloop-col price-cell">Free</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="stats-section section-container" aria-label="Hireloop community statistics">
        <div class="stat"><strong>50k</strong><span>recruiters</span></div>
        <div class="stat"><strong>800k</strong><span>applicants</span></div>
        <div class="stat"><strong>4k</strong><span>companies hiring</span></div>
      </section>

      <section class="faq-section section-container" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently Asked Questions</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>What is HireLoop?</summary><p>Hireloop helps people discover verified jobs, keep applications organised and get clearer updates through the hiring process.</p></details>
          <details class="faq-item"><summary>How is Hireloop different from other hiring platforms?</summary><p>The design brings cross-platform profile import, an AI application tracker, verified companies and ghost-job filtering into one calmer experience.</p></details>
          <details class="faq-item"><summary>Can I import my LinkedIn or Naukri profile?</summary><p>The Hireloop design includes one-click profile and application imports from LinkedIn, Naukri and Indeed.</p></details>
          <details class="faq-item"><summary>Do we need to run the whole platform or can we start with one module?</summary><p>Explore the product sections above to see the individual workflows, including profile import, application tracking and job discovery.</p></details>
          <details class="faq-item"><summary>How does applying in under 60 seconds work?</summary><p>Hireloop is designed around a synced profile and clear job information, including pay and work details, to make applying faster.</p></details>
          <details class="faq-item"><summary>What will I know about a job before I click it?</summary><p>The examples show details such as role, company, experience, location or remote status, and salary or stipend information.</p></details>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-main section-container">
        <div class="footer-brand-block">
          <a class="brand footer-brand" href="#top" aria-label="Hireloop home">
           <img src="/logo.svg" alt="Hireloop"
                style={{
                  width: "150px",
                  height: "500px",
                  display: "block"
                }}
          </a>
          <p>Jobs that reply back.</p>
          <div class="social-links" aria-label="Social media">
            <a href="#top" aria-label="Instagram">I</a><a href="#top" aria-label="LinkedIn">in</a><a href="#top" aria-label="Facebook">f</a>
          </div>
        </div>
        <div class="footer-column"><h3>PRODUCT</h3><a href="#why-hireloop">AI application tracker</a><a href="#how-it-works">Career Builder</a><a href="#why-hireloop">Auto Profile Sync</a><a href="#why-hireloop">Resume builder</a></div>
        <div class="footer-column"><h3>RESOURCES</h3><a href="#how-it-works">How it works</a><a href="#comparison">Case Studies</a><a href="#faq">FAQs</a><a href="#faq">Help Centre</a><a href="#faq">Hiring Tips</a></div>
        <div class="footer-column"><h3>COMPANY</h3><a href="#why-hireloop">About Hireloop</a><a href="#faq">Careers</a><a href="#faq">Pricing</a><a href="#faq">Contact Us</a></div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year">2026</span> HireLoop Pvt. Ltd.</span>
        <span>Concept Hiring Website</span>
        <span>Made with ♥ by Kshitiz</span>
      </div>
    </footer>
  </div>
  <div class="toast" role="status" aria-live="polite"></div>`;

export default function Landing() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    document.title = "Hireloop — Find the right jobs";

    const toast = root.querySelector(".toast");
    let toastTimer;

    const showToast = (message) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("show");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
    };

    const handleClick = async (event) => {
      const copyButton = event.target.closest("[data-copy]");
      if (copyButton && root.contains(copyButton)) {
        const value = copyButton.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(value);
          showToast("Job link copied");
        } catch {
          showToast(value);
        }
        return;
      }

      const roleButton = event.target.closest("[data-role]");
      if (roleButton && root.contains(roleButton)) {
        const selectedRole = roleButton.dataset.role;
        const section = roleButton.closest(".switchable-workflow-section");
        if (!section) return;

        section.dataset.selectedRole = selectedRole;
        section.querySelectorAll("[data-role]").forEach((button) => {
          const active = button.dataset.role === selectedRole;
          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
        });
        section.querySelectorAll("[data-workflow-heading]").forEach((heading) => {
          heading.hidden = heading.dataset.workflowHeading !== selectedRole;
        });
        section.querySelectorAll("[data-workflow-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.workflowPanel !== selectedRole;
        });
      }
    };

    // Native <details> elements provide keyboard-accessible FAQ accordions.
    // Close the other questions when one is opened.
    const handleToggle = (event) => {
      const item = event.target;
      if (!(item instanceof HTMLDetailsElement)) return;
      if (!item.matches(".faq-item") || !item.open) return;
      root.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) other.open = false;
      });
    };

    root.addEventListener("click", handleClick);
    root.addEventListener("toggle", handleToggle, true);

    return () => {
      root.removeEventListener("click", handleClick);
      root.removeEventListener("toggle", handleToggle, true);
      window.clearTimeout(toastTimer);
    };
  }, []);

  return React.createElement(
    React.Fragment,
    null,
    React.createElement("style", { "data-hireloop-styles": "true" }, STYLES),
    React.createElement("div", {
      ref: rootRef,
      className: "hireloop-react-root",
      dangerouslySetInnerHTML: { __html: MARKUP },
    })
  );
}
