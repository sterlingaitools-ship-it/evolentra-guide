import React, { useState, useEffect } from "react";

const C = {
black: "#0f0f0f",
offWhite: "#f7f4ef",
warm: "#f0ebe2",
accent: "#c8f060",
accentBg: "#eef7d0",
accentDark: "#6a9020",
highlight: "#FFD166",
muted: "#8a8580",
rule: "#d8d3ca",
badBg: "#fdf2f2",
badBorder: "#e8c8c8",
goodBg: "#f2f7f0",
goodBorder: "#b8d8b0",
blueBg: "#f0f7ff",
blueBorder: "#c0d8f0",
blueText: "#2a3a5a",
blueMuted: "#8090c0",
blueLabel: "#4060a0",
};

const F = {
serif: "'DM Serif Display', Georgia, serif",
sans: "'DM Sans', system-ui, sans-serif",
mono: "'DM Mono', 'Courier New', monospace",
};

function useWindowWidth() {
const [w, setW] = useState(360);
useEffect(() => {
const update = () => setW(window.innerWidth);
update();
window.addEventListener("resize", update);
return () => window.removeEventListener("resize", update);
}, []);
return w;
}

const Ph = ({ children, filled }) => (
<span style={{
background: C.highlight,
color: filled ? "#3a2800" : "#5a3e00",
padding: "1px 4px",
borderRadius: 2,
fontWeight: filled ? 600 : 500,
fontStyle: filled ? "italic" : "normal",
wordBreak: "break-word",
}}>{children}</span>
);

function PromptBox({ children }) {
return (
<div style={{
fontFamily: F.mono,
fontSize: 11.5,
lineHeight: 1.8,
color: "#2a2520",
background: C.warm,
border: `1px solid ${C.rule}`,
borderLeft: `3px solid ${C.accent}`,
padding: "14px 14px",
borderRadius: "0 3px 3px 0",
marginBottom: 6,
overflowWrap: "break-word",
wordBreak: "break-word",
whiteSpace: "pre-wrap",
minWidth: 0,
boxSizing: "border-box",
}}>{children}</div>
);
}


function CopyButton({ textId, getText }) {
  const [copied, setCopied] = React.useState(false);
  const handleCopy = () => {
    const text = getText();
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button onClick={handleCopy} style={{
      fontFamily: F.mono,
      fontSize: 10,
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      padding: '7px 16px',
      background: copied ? '#c8f060' : '#0f0f0f',
      color: copied ? '#0f0f0f' : '#c8f060',
      border: '1px solid #c8f060',
      borderRadius: 2,
      cursor: 'pointer',
      marginBottom: 20,
      transition: 'all 0.2s',
    }}>{copied ? 'Copied' : 'Copy Prompt'}</button>
  );
}
function Note({ children }) {
return (
<p style={{
fontSize: 11,
color: C.muted,
fontStyle: "italic",
marginBottom: 20,
paddingLeft: 2,
}}>{children}</p>
);
}

function SectionLabel({ children }) {
return (
<div style={{
fontFamily: F.mono,
fontSize: 9,
letterSpacing: "0.2em",
textTransform: "uppercase",
color: C.muted,
marginBottom: 8,
}}>{children}</div>
);
}

function OutputBox({ type, label, children }) {
return (
<div style={{
padding: "13px 14px",
borderRadius: 3,
fontSize: 12.5,
lineHeight: 1.75,
color: "#2a2520",
background: type === "bad" ? C.badBg : C.goodBg,
border: `1px solid ${type === "bad" ? C.badBorder : C.goodBorder}`,
minWidth: 0,
boxSizing: "border-box",
overflowWrap: "break-word",
wordBreak: "break-word",
}}>
<div style={{
fontFamily: F.mono,
fontSize: 9,
letterSpacing: "0.15em",
textTransform: "uppercase",
marginBottom: 10,
fontWeight: 500,
color: type === "bad" ? "#b05050" : "#4a8040",
}}>{label}</div>
{children}
</div>
);
}

function OutputPair({ bad, good, note, isMobile }) {
return (
<div>
<div style={{
display: "grid",
gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
gap: 12,
marginBottom: 6,
minWidth: 0,
}}>
<OutputBox type="bad" label="Generic -- no context">{bad}</OutputBox>
<OutputBox type="good" label="Contextualised -- your business baked in">{good}</OutputBox>
</div>
{note && <Note>{note}</Note>}
</div>
);
}

function Breakdown({ items }) {
return (
<div style={{
background: C.blueBg,
border: `1px solid ${C.blueBorder}`,
borderRadius: 3,
padding: "14px 14px",
marginTop: 10,
}}>
<div style={{
fontFamily: F.mono,
fontSize: 9,
letterSpacing: "0.2em",
textTransform: "uppercase",
color: C.blueLabel,
marginBottom: 10,
}}>What changed and why it works</div>
{items.map((item, i) => (
<div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
<span style={{ color: C.blueMuted, fontSize: 11, flexShrink: 0, marginTop: 2 }}>→</span>
<p style={{ fontSize: 12, lineHeight: 1.65, color: C.blueText, margin: 0, overflowWrap: "break-word", wordBreak: "break-word" }}>
<strong style={{ color: "#1a2a4a" }}>{item.label}: </strong>{item.text}
</p>
</div>
))}
</div>
);
}

function TaskHeader({ num, title }) {
return (
<div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
<span style={{
fontFamily: F.mono, fontSize: 11,
color: C.accentDark, background: C.accentBg,
padding: "4px 8px", borderRadius: 2, flexShrink: 0, marginTop: 3,
}}>{num}</span>
<h2 style={{ fontFamily: F.serif, fontSize: 22, lineHeight: 1.2, color: C.black, margin: 0 }}>{title}</h2>
</div>
);
}

function Quote({ children }) {
return (
<div style={{ position: "relative", paddingLeft: 26, marginBottom: 22 }}>
<span style={{
fontFamily: F.serif, fontSize: 30, color: C.accent,
position: "absolute", left: 0, top: -4, lineHeight: 1,
}}>"</span>
<p style={{ fontSize: 13, lineHeight: 1.75, color: "#b0a89e", fontStyle: "italic", margin: 0 }}>{children}</p>
</div>
);
}

function Divider() {
return <div style={{ borderTop: `1px solid ${C.rule}`, margin: "44px 0" }} />;
}

function Li({ children }) {
return <li style={{ marginBottom: 4 }}>{children}</li>;
}

export default function App() {
const w = useWindowWidth();
const mobile = w < 600;
const pad = mobile ? "28px 16px" : "48px 52px";

return (
<div style={{
background: C.offWhite,
fontFamily: F.sans,
width: "100%",
maxWidth: "100%",
overflowX: "hidden",
boxSizing: "border-box",
margin: 0,
padding: 0,
}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=DM+Mono:wght@400;500&display=swap'); * { box-sizing: border-box; } body { margin: 0; padding: 0; overflow-x: hidden; } ul { padding-left: 16px; margin: 6px 0; }`}</style>


  {/* COVER */}
  <div style={{
    background: C.black,
    padding: mobile ? "40px 16px 36px" : "56px 52px 48px",
    position: "relative",
    overflow: "hidden",
    width: "100%",
    boxSizing: "border-box",
  }}>
    <div style={{
      position: "absolute", top: -60, right: -60,
      width: 240, height: 240,
      background: C.accent, borderRadius: "50%", opacity: 0.07,
      pointerEvents: "none",
    }} />
    <div style={{
      fontFamily: F.mono, fontSize: 10, letterSpacing: "0.2em",
      textTransform: "uppercase", color: C.accent, marginBottom: 24,
    }}>Evolentra / Free Guide</div>
    <h1 style={{
      fontFamily: F.serif,
      fontSize: mobile ? 26 : 36,
      lineHeight: 1.1,
      color: C.offWhite,
      marginBottom: 6,
      margin: "0 0 6px 0",
    }}>
      5 Things Your Team Can Hand to{" "}
      <em style={{ fontStyle: "italic", color: C.accent }}>Claude</em>{" "}
      This Week
    </h1>
    <div style={{ width: 44, height: 2, background: C.accent, margin: "20px 0" }} />
    <p style={{ fontSize: 13.5, color: "#908b84", lineHeight: 1.65, margin: 0 }}>
      And get back 5 hours without hiring anyone, buying new software, or sitting through another AI webinar.
    </p>
    <p style={{
      fontFamily: F.mono, fontSize: 9.5, letterSpacing: "0.14em",
      textTransform: "uppercase", color: "#b0a89e", marginTop: 28, marginBottom: 0,
    }}>
      By Aiden Maila · Evolentra LLC
    </p>
  </div>

  {/* LEGEND */}
  <div style={{
    background: C.warm,
    padding: mobile ? "20px 16px" : "24px 52px",
    borderBottom: `1px solid ${C.rule}`,
    width: "100%", boxSizing: "border-box",
  }}>
    <div style={{
      fontFamily: F.mono, fontSize: 9, letterSpacing: "0.2em",
      textTransform: "uppercase", color: C.muted, marginBottom: 12,
    }}>How to read this guide</div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {[
        { color: C.highlight, label: "Yellow = placeholder (fill this in)" },
        { color: C.badBorder, label: "Red = generic output (no context)" },
        { color: C.goodBorder, label: "Green = contextualised (your business baked in)" },
      ].map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#4a4540" }}>
          <div style={{ width: 12, height: 12, background: item.color, borderRadius: 2, flexShrink: 0 }} />
          {item.label}
        </div>
      ))}
    </div>
  </div>

  {/* BODY */}
  <div style={{ padding: pad, width: "100%", boxSizing: "border-box" }}>

    <p style={{
      fontSize: 13.5, lineHeight: 1.8, color: "#3a3630",
      paddingBottom: 28, borderBottom: `1px solid ${C.rule}`, marginBottom: 40,
    }}>
      These aren't hypothetical. Each one is a task you can hand to Claude today. The prompts come in two versions: a template with placeholders, and a filled example so you can see exactly what goes where.<br /><br />
      Below each prompt you'll see what Claude produces with no context -- and what it produces when your business is baked in. <strong>The yellow highlights are the same in both versions</strong> so you can track what changed and why it matters.
    </p>

    {/* ── TASK 1 ── */}
    <TaskHeader num="01" title="Weekly Status Reports" />
    <Quote>Every Monday morning I was writing the same update from scratch. Now I paste in my notes and Claude writes the report. 12 minutes instead of 90.</Quote>

    <SectionLabel>Template Prompt</SectionLabel>
    <PromptBox>


{"You are writing a weekly status report for "}<Ph>BUSINESS NAME</Ph>{", a "}<Ph>BUSINESS TYPE</Ph>{" based in "}<Ph>CITY</Ph>{". The audience is "}<Ph>who reads this</Ph>{". Tone: "}<Ph>formal / direct / conversational</Ph>{". No filler language or corporate speak.\n\nNotes from this week:\n"}<Ph>PASTE YOUR NOTES</Ph>{"\n\nWrite a weekly update. Three headings: Wins, Blockers, Next Week. Bullet points. Max 280 words. Cut anything that doesn't help the reader decide or act."}
</PromptBox>
<CopyButton getText={() => 'You are writing a weekly status report for [BUSINESS NAME], a [BUSINESS TYPE] based in [CITY]. The audience is [who reads this]. Tone: [formal / direct / conversational]. No filler language or corporate speak.\n\nNotes from this week:\n[PASTE YOUR NOTES]\n\nWrite a weekly update. Three headings: Wins, Blockers, Next Week. Bullet points. Max 280 words. Cut anything that does not help the reader decide or act.'} />
<Note>^ Copy. Fill yellow sections. Paste notes. Send.</Note>


    <SectionLabel>Filled Example -- Marchetti Legal, Cape Town boutique law firm</SectionLabel>
    <PromptBox>


{"You are writing a weekly status report for "}<Ph filled>Marchetti Legal</Ph>{", a "}<Ph filled>boutique commercial law firm</Ph>{" based in "}<Ph filled>Cape Town</Ph>{". The audience is "}<Ph filled>the managing partner, read every Monday morning</Ph>{". Tone: "}<Ph filled>direct and professional -- plain English, no corporate filler</Ph>{". No filler language or corporate speak.\n\nNotes from this week:\n"}<Ph filled>Closed the Dlamini contract after two weeks of back and forth. Steenberg Inc still stalling on signing -- third meeting push this month. New client intake form live on website. Two junior associates behind on file reviews, spoke to them Thursday. Marketing meeting pushed again.</Ph>{"\n\nWrite a weekly update. Three headings: Wins, Blockers, Next Week. Bullet points. Max 280 words. Cut anything that doesn't help the reader decide or act."}
</PromptBox>


    <OutputPair isMobile={mobile}
      bad={<>
        <strong>Weekly Update</strong><br /><br />
        <strong>Wins:</strong>
        <ul><Li>Successfully completed a client contract negotiation</Li><Li>Launched new client intake process on website</Li></ul>
        <strong>Blockers:</strong>
        <ul><Li>A client has been delaying meetings</Li><Li>Some team members falling behind on responsibilities</Li></ul>
        <strong>Next Week:</strong>
        <ul><Li>Continue to follow up with pending clients</Li><Li>Monitor staff performance and provide support</Li></ul>
      </>}
      good={<>
        <strong>Marchetti Legal -- Week of [date]</strong><br /><br />
        <strong>Wins:</strong>
        <ul><Li>Dlamini contract closed. Two weeks of back and forth, done.</Li><Li>New intake form live. First submission already cleaner than the old process.</Li></ul>
        <strong>Blockers:</strong>
        <ul><Li>Steenberg still stalling. Third push this month -- follow up hard or move on.</Li><Li>Two juniors behind on file reviews. Spoken to. Watching it.</Li></ul>
        <strong>Next Week:</strong>
        <ul><Li>Force a Steenberg call or close the file</Li><Li>Marketing meeting -- reschedule with a deadline this time</Li></ul>
      </>}
    />
    <Breakdown items={[
      { label: "Tone instruction", text: '"Direct and professional" stripped the hedging. "Continue to follow up" became "force a call or close the file" -- an actual instruction.' },
      { label: "ICP specificity", text: "A managing partner reading at 8am needs decisions. Claude wrote for that person because the prompt said who reads this." },
      { label: "No filler rule", text: '"Monitor staff performance and provide support" is gone. "Watching it" says the same thing in two words with accountability behind it.' },
    ]} />

    <Divider />

    {/* ── TASK 2 ── */}
    <TaskHeader num="02" title="Responding to Difficult Client Emails" />
    <Quote>Not letting Claude send the email. Just letting it draft three options so I pick the tone. Cuts the writing time and the stress.</Quote>

    <SectionLabel>Template Prompt</SectionLabel>
    <PromptBox>


{"You are drafting a reply email for "}<Ph>YOUR NAME / BUSINESS</Ph>{". Communication style: "}<Ph>direct / warm but professional / no-nonsense</Ph>{". No over-apologising. No filler phrases like 'I hope this finds you well.'\n\nClient relationship: "}<Ph>new / long-standing / difficult / high-value</Ph>{"\nCore issue: "}<Ph>one sentence -- what's actually going on</Ph>{"\nWhat I want to achieve: "}<Ph>resolve it / buy time / set a boundary / de-escalate</Ph>{"\n\nEmail received:\n"}<Ph>PASTE EMAIL</Ph>{"\n\nWrite 3 draft replies:\n1. Firm and clear -- facts and next step, no apology\n2. Warm and collaborative -- acknowledges frustration, finds middle ground\n3. Brief and final -- one paragraph, closes the loop"}
</PromptBox>
<Note>^ The "what I want to achieve" line is the most important. Most people skip it. Don't.</Note>
<CopyButton getText={() => 'You are drafting a reply email for [YOUR NAME / BUSINESS]. Communication style: [direct / warm but professional / no-nonsense]. No over-apologising. No filler phrases like I hope this finds you well.\n\nClient relationship: [new / long-standing / difficult / high-value]\nCore issue: [one sentence - what is actually going on]\nWhat I want to achieve: [resolve it / buy time / set a boundary / de-escalate]\n\nEmail received:\n[PASTE EMAIL]\n\nWrite 3 draft replies:\n1. Firm and clear\n2. Warm and collaborative\n3. Brief and final'} />



    <SectionLabel>Filled Example -- Marchetti Legal, client disputing an invoice</SectionLabel>
    <PromptBox>


{"You are drafting a reply email for "}<Ph filled>Marco Marchetti, managing partner at Marchetti Legal</Ph>{". Communication style: "}<Ph filled>direct and professional -- we don't over-apologise or pad emails. We say what we mean, clearly.</Ph>{" No over-apologising. No filler phrases.\n\nClient relationship: "}<Ph filled>long-standing, 3 years, generally good -- first time they've pushed back on a bill</Ph>{"\nCore issue: "}<Ph filled>disputing R18,000 in fees, claiming scope wasn't agreed upfront</Ph>{"\nWhat I want to achieve: "}<Ph filled>hold the invoice amount but keep the relationship -- not prepared to discount, open to a call</Ph>{"\n\nEmail received:\n"}<Ph filled>"Marco, I'm quite surprised by this invoice. We never discussed fees at this level and I don't feel the work reflected what was quoted. I'd like this reviewed before we process anything."</Ph>{"\n\nWrite 3 draft replies as above."}
</PromptBox>


    <OutputPair isMobile={mobile}
      bad={<>Dear [Client Name],<br /><br />Thank you for reaching out. I hope this message finds you well. I sincerely apologise for any confusion this may have caused. We value your business and would like to resolve this amicably. Perhaps we could schedule a meeting?<br /><br />Warm regards, [Your Name]</>}
      good={<><strong>Option 1 -- Firm and clear</strong><br /><br />[Client],<br /><br />The fees reflect the scope as it developed -- including two rounds of redrafting that weren't in the original brief. I'd have flagged it earlier had I known it would land here.<br /><br />The invoice stands. I'm happy to walk you through the time records on a call this week.<br /><br />Marco</>}
      note="Options 2 and 3 also generated -- you pick the one that fits where you are with the client that day."
    />
    <Breakdown items={[
      { label: "Goal clarity", text: '"Hold the invoice, keep the relationship" gave Claude a constraint. Without it, Claude defaults to appeasement -- which is exactly what the generic version did.' },
      { label: "Relationship context", text: "3 years, first dispute. Claude wrote like someone who isn't rattled, because the context said this is unusual, not a pattern." },
      { label: "No filler rule", text: '"I hope this finds you well" and "sincerely apologise for any confusion" are gone. Both signal weakness before the first real sentence lands.' },
    ]} />

    <Divider />

    {/* ── TASK 3 ── */}
    <TaskHeader num="03" title="Onboarding Docs and SOPs" />
    <Quote>I described how we do something out loud, pasted the transcript, and got a clean SOP in 4 minutes. Took 3 hours the old way.</Quote>

    <SectionLabel>Template Prompt</SectionLabel>
    <PromptBox>


{"You are writing an internal SOP for "}<Ph>BUSINESS NAME</Ph>{". Team size: "}<Ph>e.g. 6 people</Ph>{". Person following this: "}<Ph>role and brief context</Ph>{". Write for someone who is "}<Ph>smart but new / experienced but unfamiliar with our systems</Ph>{".\n\nProcess: "}<Ph>WHAT THIS SOP COVERS</Ph>{"\n\nHow we currently do it:\n"}<Ph>PASTE VOICE NOTE TRANSCRIPT OR ROUGH NOTES</Ph>{"\n\nNumbered steps. Plain English. No passive voice. Mark any gaps as [NEEDS DETAIL]."}
</PromptBox>
<CopyButton getText={() => 'You are writing an internal SOP for [BUSINESS NAME]. Team size: [e.g. 6 people]. Person following this: [role and brief context]. Write for someone who is [smart but new / experienced but unfamiliar with our systems].\n\nProcess: [WHAT THIS SOP COVERS]\n\nHow we currently do it:\n[PASTE VOICE NOTE TRANSCRIPT OR ROUGH NOTES]\n\nNumbered steps. Plain English. No passive voice. Mark any gaps as [NEEDS DETAIL].'} />
<Note>^ Voice note → transcript → paste. Most SOPs take 4 minutes this way.</Note>


    <SectionLabel>Filled Example -- Marchetti Legal, new client onboarding</SectionLabel>
    <PromptBox>


{"You are writing an internal SOP for "}<Ph filled>Marchetti Legal</Ph>{". Team size: "}<Ph filled>8 people</Ph>{". Person following this: "}<Ph filled>Yolanda, front desk coordinator, 6 months in, handles all intake</Ph>{". Write for someone who is "}<Ph filled>competent and detail-oriented but hasn't seen this written down before</Ph>{".\n\nProcess: "}<Ph filled>New Client Intake -- First Call to File Open</Ph>{"\n\nHow we currently do it:\n"}<Ph filled>When a new client calls, Yolanda takes name and number, asks what kind of matter. Books them with whoever's available for 30-min consult. Sends intake form before meeting. After consult, if we're taking them on, opens a file, gets retainer signed, adds them to billing tracker. Sometimes forgets billing tracker -- then we miss the first invoice.</Ph>{"\n\nNumbered steps. Plain English. No passive voice. Mark gaps [NEEDS DETAIL]."}
</PromptBox>


    <OutputPair isMobile={mobile}
      bad={<>
        <strong>New Client Onboarding SOP</strong><br />
        <em>Purpose: To ensure a seamless client experience.</em><br /><br />
        <ul>
          <Li>Receive client enquiry via phone or email</Li>
          <Li>Collect relevant client information</Li>
          <Li>Schedule an appropriate consultation</Li>
          <Li>Send necessary documentation prior to meeting</Li>
          <Li>Ensure all administrative steps are completed</Li>
        </ul>
      </>}
      good={<>
        <strong>New Client Intake -- First Call to File Open</strong><br />
        <em>Owner: Yolanda · Triggered by: inbound call</em><br /><br />
        1. Take name, number, and matter type (commercial / property / dispute).<br />
        2. Book 30-min consult with available partner. [NEEDS DETAIL: how do you check availability?]<br />
        3. Within 1 hour: send intake form link. Don't wait until the day before.<br />
        4. After consult: open file in [NEEDS DETAIL: system name] before end of day.<br />
        5. Get retainer signed. Do not open the file without it.<br />
        6. Add to billing tracker same day. This is the step that gets missed -- it goes on the same checklist as file open, not after.
      </>}
    />
    <Breakdown items={[
      { label: "Named the role", text: "Writing for Yolanda rather than 'staff member' made Claude write like a colleague giving a handover, not a consultant writing policy." },
      { label: "The problem got captured", text: '"Sometimes forgets billing tracker" ended up directly in step 6 as a warning. That\'s the step that was losing invoices.' },
      { label: "[NEEDS DETAIL] flags", text: "Claude flagged two gaps you'd left rather than making something up. Good prompts keep Claude honest." },
    ]} />

    <Divider />

    {/* ── TASK 4 ── */}
    <TaskHeader num="04" title="Meeting Prep" />
    <Quote>Paste in the client name, deal notes, last conversation. Claude gives me 5 questions and a goal for the meeting. I don't walk in blank anymore.</Quote>

    <SectionLabel>Template Prompt</SectionLabel>
    <PromptBox>


{"Meeting with "}<Ph>CLIENT NAME / COMPANY</Ph>{" on "}<Ph>DATE</Ph>{". I am "}<Ph>YOUR NAME, ROLE</Ph>{" at "}<Ph>YOUR BUSINESS</Ph>{".\n\nMy goal: "}<Ph>what does a good outcome look like for me</Ph>{"\nTheir likely goal: "}<Ph>what do they want from this meeting</Ph>{"\nThe tension: "}<Ph>what might make this difficult or go sideways</Ph>{"\n\nBackground:\n"}<Ph>PASTE EMAILS / NOTES / DEAL HISTORY</Ph>{"\n\nGive me:\n1. The single outcome I must leave with\n2. 5 questions that move toward that outcome\n3. One thing to watch for -- the moment it might go off track and what to do"}
</PromptBox>


    <CopyButton getText={() => 'Meeting with [CLIENT NAME / COMPANY] on [DATE]. I am [YOUR NAME, ROLE] at [YOUR BUSINESS].\n\nMy goal: [what does a good outcome look like for me]\nTheir likely goal: [what do they want from this meeting]\nThe tension: [what might make this difficult or go sideways]\n\nBackground:\n[PASTE EMAILS / NOTES / DEAL HISTORY]\n\nGive me:\n1. The single outcome I must leave with\n2. 5 questions that move toward that outcome\n3. One thing to watch for -- the moment it might go off track and what to do'} />
<SectionLabel>Filled Example -- new business meeting with a property developer</SectionLabel>
    <PromptBox>


{"Meeting with "}<Ph filled>Jared Fourie, director at Fourie Property Group</Ph>{" on "}<Ph filled>Thursday at 10am</Ph>{". I am "}<Ph filled>Marco Marchetti, managing partner</Ph>{" at "}<Ph filled>Marchetti Legal</Ph>{".\n\nMy goal: "}<Ph filled>get a signed retainer for their commercial conveyancing -- at least 3 transfers a month</Ph>{"\nTheir likely goal: "}<Ph filled>find out if we can handle volume and whether we're faster than their current firm</Ph>{"\nThe tension: "}<Ph filled>they've been with the same firm for 7 years -- this is a replace-a-relationship meeting, not a fix-a-problem meeting</Ph>{"\n\nBackground:\n"}<Ph filled>Met at networking event last month. Mentioned 4-5 transfers/month, slow turnaround at current firm. I emailed intro last week, he responded same day and booked this himself. No fee discussion yet.</Ph>{"\n\nGive me the outcome, 5 questions, and the one thing to watch for."}
</PromptBox>


    <OutputPair isMobile={mobile}
      bad={<>
        <strong>Meeting Prep</strong><br /><br />
        <strong>Key outcome:</strong> Establish a strong relationship and explore potential collaboration.<br /><br />
        <strong>Questions:</strong>
        <ul>
          <Li>What are your current legal needs?</Li>
          <Li>How has your experience been with your current firm?</Li>
          <Li>What are you looking for in a legal partner?</Li>
          <Li>What are your timelines and expectations?</Li>
        </ul>
        <strong>Watch for:</strong> Conversation may become unfocused. Steer back to core needs.
      </>}
      good={<>
        <strong>Leave with:</strong> A clear answer on whether he's ready to move. Not "we'll think about it" -- a signed retainer or a next step with a date.<br /><br />
        <strong>5 questions:</strong><br />
        1. What does a slow turnaround actually cost you on a transfer?<br />
        2. How many transfers did your last firm miss a deadline on in 6 months?<br />
        3. What would you need to see in the first 30 days to know you'd made the right call?<br />
        4. Is this decision yours to make, or does someone else sign off?<br />
        5. What's kept you with them for 7 years -- and what changed?<br /><br />
        <strong>Watch for:</strong> He booked this himself and responded same day -- he's motivated. Risk is he uses this to benchmark his current firm, not replace them. If he asks for a proposal to "compare," slow down. Ask question 5 before you hand over any numbers.
      </>}
    />
    <Breakdown items={[
      { label: "Their likely goal", text: "Naming what Jared wants let Claude write questions that speak to his concern, not just Marco's agenda." },
      { label: "The tension field", text: '"Replace a relationship, not fix a problem" changed the watch-for entirely. Claude identified the exact risk: he uses you as leverage rather than a replacement.' },
      { label: "Questions that do work", text: '"What did slow turnarounds actually cost you" makes the prospect calculate the problem themselves. Generic questions gather information. These shift the frame.' },
    ]} />

    <Divider />

    {/* ── TASK 5 ── */}
    <TaskHeader num="05" title="Pricing and Proposal Drafts" />
    <Quote>I give Claude the scope. It gives me a draft with three pricing tiers and the rationale for each. I adjust. Done.</Quote>

    <SectionLabel>Template Prompt</SectionLabel>
    <PromptBox>


{"You are helping "}<Ph>YOUR BUSINESS</Ph>{" draft a pricing proposal.\nWhat we do: "}<Ph>one sentence -- what you do and who for</Ph>{"\nTypical client: "}<Ph>size, budget sensitivity, what they care about</Ph>{"\nPricing philosophy: "}<Ph>e.g. we charge for outcomes / we don't discount / we anchor high</Ph>{"\n\nScope:\n"}<Ph>WHAT THEY'VE ASKED FOR</Ph>{"\n\nContext:\n"}<Ph>budget mentioned / competitor pricing / sensitivity</Ph>{"\n\nDraft 3 tiers: Entry, Core, Full.\nFor each: what's in, what's out, the price, and one sentence on why a client would choose it -- written from their perspective, not mine."}
</PromptBox>


    <CopyButton getText={() => 'You are helping [YOUR BUSINESS] draft a pricing proposal.\nWhat we do: [one sentence -- what you do and who for]\nTypical client: [size, budget sensitivity, what they care about]\nPricing philosophy: [e.g. we charge for outcomes / we do not discount / we anchor high]\n\nScope:\n[WHAT THEY HAVE ASKED FOR]\n\nContext:\n[budget mentioned / competitor pricing / sensitivity]\n\nDraft 3 tiers: Entry, Core, Full.\nFor each: what is in, what is out, the price, and one sentence on why a client would choose it -- written from their perspective, not mine.'} />
<SectionLabel>Filled Example -- Marchetti Legal quoting a property developer retainer</SectionLabel>
    <PromptBox>


{"You are helping "}<Ph filled>Marchetti Legal</Ph>{" draft a pricing proposal.\nWhat we do: "}<Ph filled>boutique commercial law -- property, contracts, disputes, Cape Town</Ph>{"\nTypical client: "}<Ph filled>mid-size property developers -- budget-conscious but quality-aware. Usually burned by a cheap firm before.</Ph>{"\nPricing philosophy: "}<Ph filled>we lead with value before price. We don't discount. We'd rather lose a client than race to the bottom.</Ph>{"\n\nScope:\n"}<Ph filled>Monthly retainer -- 3 to 5 property transfers per month plus ad-hoc contract review</Ph>{"\n\nContext:\n"}<Ph filled>Their current firm charges R8,500/transfer. Unhappy with turnaround, not the price. They haven't asked for a discount -- they asked for speed and reliability.</Ph>{"\n\nDraft Entry, Core, Full tiers as above."}
</PromptBox>


    <OutputPair isMobile={mobile}
      bad={<>
        <strong>Proposal for Legal Services</strong><br /><br />
        <strong>Basic -- R5,000/month</strong><br />Standard legal services for your business needs.<br /><br />
        <strong>Standard -- R10,000/month</strong><br />Additional services and priority support for growing businesses.<br /><br />
        <strong>Premium -- R18,000/month</strong><br />Comprehensive legal support and dedicated account management.
      </>}
      good={<>
        <strong>Entry -- R7,500/transfer, no retainer</strong><br />
        In: up to 3 transfers/month, 5-day turnaround guaranteed. Out: contract review.<br />
        <em>Choose this if:</em> you want to test us before committing. No lock-in.<br /><br />
        <strong>Core -- R22,000/month</strong><br />
        In: 5 transfers, 3-day turnaround, 4hrs contract review. Out: dispute work.<br />
        <em>Choose this if:</em> you're doing consistent volume and want a firm that knows your deals before you call.<br /><br />
        <strong>Full -- R34,000/month</strong><br />
        In: unlimited transfers, 48hr turnaround, full contract review, quarterly audit.<br />
        <em>Choose this if:</em> legal delays are currently costing you deals -- this removes the ceiling.
      </>}
    />
    <Breakdown items={[
      { label: "Pricing philosophy", text: '"We don\'t discount" stopped Claude from writing soft pricing. The tiers are confident because the prompt said don\'t race to the bottom.' },
      { label: "Client context", text: '"Unhappy with turnaround, not price" meant Claude anchored on speed. Every tier leads with turnaround time, not a feature list.' },
      { label: "Rationale from their perspective", text: '"A firm that knows your deals before you call" is a reason to buy. "Includes additional services" is not.' },
    ]} />

    {/* CONTEXT FILE CALLOUT */}
    <div style={{
      background: C.black, color: C.offWhite,
      padding: mobile ? "24px 16px" : "28px 28px",
      borderRadius: 3, marginTop: 36,
      overflowWrap: "break-word", wordBreak: "break-word",
    }}>
      <div style={{
        fontFamily: F.mono, fontSize: 9, letterSpacing: "0.2em",
        textTransform: "uppercase", color: C.accent, marginBottom: 10,
      }}>The next level -- a context file</div>
      <p style={{ fontSize: 13, lineHeight: 1.75, color: "#a09b94", margin: 0 }}>
        Everything highlighted yellow across these five prompts -- your business name, your tone, your ICP, your pricing philosophy -- that's your context file. Save it once in a Claude Project and every conversation starts with your business already loaded.{" "}
        <span style={{
          fontFamily: F.mono, fontSize: 11,
          background: "#1e1e1e", color: C.accent,
          padding: "2px 5px", borderRadius: 2,
          display: "inline",
        }}>Business. Team. Tone. Client type. What we don't do.</span>{" "}
        One file. Every prompt gets smarter automatically.
      </p>
    </div>

  </div>

  {/* CTA */}
  <div style={{
    background: C.black,
    padding: mobile ? "36px 16px 44px" : "44px 52px 52px",
    width: "100%", boxSizing: "border-box",
  }}>
    <div style={{
      fontFamily: F.mono, fontSize: 9, letterSpacing: "0.2em",
      textTransform: "uppercase", color: C.accent, marginBottom: 16,
    }}>If two of these landed for you</div>
    <p style={{ fontSize: 14, lineHeight: 1.8, color: "#c0bbb4", marginBottom: 10 }}>
      There's more on the table. The difference between what you've just read and what's actually possible is setup -- how Claude is configured for your business, how your team uses it together, and what gets handed off versus what stays human.
    </p>
    <p style={{ fontSize: 14, lineHeight: 1.8, color: "#c0bbb4", marginBottom: 0 }}>
      <strong style={{ color: "#f0ebe2" }}>I run a 1-day training session for business teams.</strong> By end of day your team has prompts, a context file, and a weekly reporting workflow that runs itself. Most teams save 5 hours per person per week within the first two weeks.
    </p>
    <a href="https://ig.me/m/evolentra" style={{
      display: "inline-block", marginTop: 24,
      padding: "12px 24px",
      background: C.accent, color: C.black,
      fontFamily: F.mono, fontSize: 11,
      letterSpacing: "0.12em", textTransform: "uppercase",
      textDecoration: "none", fontWeight: 500, borderRadius: 2,
    }}>DM me TRAINING on Instagram →</a>
    <div style={{
      marginTop: 28, paddingTop: 20,
      borderTop: "1px solid #222",
      fontSize: 12.5, color: "#b0a89e", lineHeight: 1.65,
    }}>
      <strong style={{ color: "#908b84", display: "block" }}>Aiden Maila</strong>
      Founder, Evolentra LLC<br />
      AI workflow training for business teams
    </div>
  </div>

</div>


);
}