import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { AlarmClock, CalendarCheck2, Check, ChevronDown, CircleCheck, Hourglass, LockKeyhole, MessageSquare, Puzzle, ShieldCheck } from "lucide-react";
import PageSeo from "../components/PageSeo.jsx";
import { DUE_OR_DIE_PIXEL_ID, trackDueOrDiePageView } from "../analytics/dueOrDiePixel.js";
import { ANDROID_DOWNLOAD_URL, IOS_DOWNLOAD_URL, dueOrDieFaqs, dueOrDieMetadata, dueOrDieMontage } from "./dueOrDieContent.js";
import "./DueOrDie.css";

function StoreIcon({ android = false }) {
  return android ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m6.8 6.1-1.4-2.4.9-.5 1.4 2.4a9.7 9.7 0 0 1 8.6 0l1.4-2.4.9.5-1.4 2.4A8 8 0 0 1 21 12H3a8 8 0 0 1 3.8-5.9ZM8 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM3 14h18v5a2 2 0 0 1-2 2h-1v2h-2v-2H8v2H6v-2H5a2 2 0 0 1-2-2v-5Z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.1 12.8c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.5-.2-2.9.9-3.7.9-.7 0-1.9-.9-3.1-.8C7.2 7.6 5.6 8.6 4.7 10c-1.8 3.1-.5 7.7 1.2 10.2.8 1.2 1.8 2.5 3.1 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.4-2.8-.1 0-2.7-1-2.7-4.6ZM14.6 5.9c.7-.9 1.2-2.2 1.1-3.4-1.1 0-2.4.7-3.2 1.6-.7.8-1.3 2.1-1.1 3.3 1.2.1 2.4-.6 3.2-1.5Z" /></svg>
  );
}

function DownloadButtons() {
  return (
    <div className="dod-downloads">
      <a className="dod-store dod-store-ios" href={IOS_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" aria-label="Download Due or Die for iOS on the App Store">
        <StoreIcon /><span><small>Download for iOS</small><strong>App Store</strong></span>
      </a>
      <a className="dod-store dod-store-android" href={ANDROID_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" aria-label="Download Due or Die for Android on Google Play">
        <StoreIcon android /><span><small>Download for Android</small><strong>Google Play</strong></span>
      </a>
    </div>
  );
}

function Brand({ footer = false }) {
  return <a className="dod-brand" href="#top" aria-label="Due or Die home"><img src="/due-or-die/icon.png" alt="" width="44" height="44" /><span>due or die<span className="dod-brand-period">.</span></span>{footer && <span className="dod-brand-aside">Your excuses have consequences.</span>}</a>;
}

function TaskPreview() {
  return (
    <figure className="dod-product-preview" aria-label="Illustrative preview of a missed deadline and punishment lockout">
      <div className="dod-preview-stamp"><LockKeyhole size={15} /> Deadline missed. Nice work.</div>
      <div className="dod-phone">
        <div className="dod-phone-status" aria-hidden="true"><span>9:41</span><span className="dod-phone-island" /><span>••• ▰</span></div>
        <div className="dod-phone-heading"><div><span className="dod-micro">EXCELLENT PROCRASTINATION.</span><p>Nice work<span>.</span></p></div><img src="/due-or-die/icon.png" alt="Due or Die mint mascot" width="60" height="60" fetchPriority="high" /></div>
        <div className="dod-preview-tabs" aria-hidden="true"><span>Overdue <b>1</b></span><span>Upcoming</span></div>
        <div className="dod-preview-task dod-preview-task-urgent"><div className="dod-task-top"><span className="dod-task-circle" /><strong>Finish the thing.</strong><LockKeyhole size={15} /></div><p>That was due. You weren’t ready.</p><div className="dod-task-time"><span>DEADLINE MISSED</span><strong>00:00:00</strong></div><div className="dod-task-progress" /></div>
        <div className="dod-preview-task"><div className="dod-task-top"><span className="dod-task-circle" /><strong>Send that email</strong></div><div className="dod-task-meta"><span>Today, 4:00 PM</span><AlarmClock size={14} /></div></div>
        <div className="dod-preview-task dod-preview-task-done"><div className="dod-task-top"><CircleCheck size={18} /><strong>Make a plan. Actually.</strong></div><p>A plan. Adorable. Now follow it.</p></div>
        <div className="dod-preview-blocking dod-preview-punishment"><LockKeyhole size={18} /><div><strong>Your apps stay locked.</strong><span>Finish the task. Clear the penalty.</span></div><LockKeyhole size={15} /></div>
        <div className="dod-phone-bottom" aria-hidden="true"><span>Tasks</span><span>Screen Time</span><span>Settings</span></div>
        <div className="dod-phone-home" aria-hidden="true" />
      </div>
      <figcaption>Illustrative punishment state. Example tasks.</figcaption>
    </figure>
  );
}

function subscribeToReducedMotion(callback) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return true;
}

function MontagePreview() {
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotionSnapshot, getServerReducedMotionSnapshot);
  const [playbackOverride, setPlaybackOverride] = useState(null);
  const playing = playbackOverride ?? !reducedMotion;

  return (
    <section className="dod-shell dod-section dod-montage" id="mean-montage" aria-labelledby="dod-montage-title">
      <div className="dod-section-heading">
        <p className="dod-eyebrow">THE ATTITUDE COMES STANDARD.</p>
        <h2 id="dod-montage-title">Your excuses.<br /><span>Its material.</span></h2>
        <p>Missed tasks. Unsolicited commentary. A mascot getting progressively less impressed. See the attitude and a punishment challenge in this 14.5-second montage.</p>
        <p>Automatic punishment is optional. Giving you a hard time? That comes with the app.</p>
      </div>
      <figure className="dod-montage-preview">
        <img id="dod-montage-image" src={playing ? dueOrDieMontage.src : dueOrDieMontage.poster} alt={dueOrDieMontage.description} width={dueOrDieMontage.width} height={dueOrDieMontage.height} loading="lazy" decoding="async" aria-describedby="dod-montage-caption" />
        <div className="dod-montage-controls">
          <button type="button" className="dod-montage-toggle" aria-controls="dod-montage-image" aria-pressed={playing} onClick={() => setPlaybackOverride(!playing)}>{playing ? "Stop montage" : "Play montage"}</button>
          <a href={dueOrDieMontage.src}>Open GIF (35 MB)</a>
        </div>
        <figcaption id="dod-montage-caption">Illustrative app montage. Example tasks, editorial zooms and transitions. Loops automatically. Use Stop montage for a still preview.</figcaption>
      </figure>
    </section>
  );
}

const tools = [
  { Icon: Hourglass, title: "The lockout gets longer.", text: "More missed deadlines in a day can mean a longer post-completion lockout. Finishing late doesn’t magically erase the consequences. Nice attempt, though." },
  { Icon: Puzzle, title: "Solve your way out.", text: "Clear a randomized challenge: math, a game, a CAPTCHA, or an optional selfie challenge. You had time to scroll. Find time for this." },
  { Icon: MessageSquare, title: "The mascot has opinions.", text: "Missed-task taunts. Sarcastic commentary. A mascot whose mood changes as deadlines slip. Your excuses finally have an audience." },
  { Icon: CalendarCheck2, title: "Still a proper to-do app.", text: "Exact deadlines, recurring tasks, reminders, and live countdowns on the Lock Screen and Dynamic Island. Plenty of tools. Fewer places to hide." },
];

export default function DueOrDie() {
  const trackedPageView = useRef(false);

  useEffect(() => {
    // StrictMode replays effects in development; count each page mount once.
    if (trackedPageView.current) return;
    trackedPageView.current = true;
    trackDueOrDiePageView();
  }, []);

  useEffect(() => {
    // The project card sits near the bottom of the portfolio. Open the product
    // at its introduction while preserving direct links to individual sections.
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  return (
    <div className="dod-page" id="top">
      <PageSeo metadata={dueOrDieMetadata} />
      <noscript dangerouslySetInnerHTML={{ __html: `<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${DUE_OR_DIE_PIXEL_ID}&ev=PageView&noscript=1" />` }} />
      <a className="dod-skip-link" href="#dod-main">Skip to content</a>
      <header className="dod-header">
        <nav className="dod-shell dod-nav" aria-label="Due or Die navigation">
          <Brand />
          <div className="dod-nav-links"><a href="#how-it-works">How it works</a><a href="#punishments">The punishments</a><a href="#faq">FAQs</a></div>
          <a className="dod-nav-download" href="#download">Get the app</a>
        </nav>
      </header>
      <main id="dod-main">
        <section className="dod-shell dod-hero" aria-labelledby="dod-title">
          <div className="dod-hero-copy">
            <p className="dod-eyebrow"><span className="dod-asterisk" aria-hidden="true">✳</span> THE TO-DO APP THAT BITES BACK</p>
            <h1 id="dod-title">Miss a deadline. <span className="dod-consequence">Get punished.</span></h1>
            <p className="dod-lead">You said you’d do it.<br />The app remembers.</p>
            <p className="dod-hero-description">Due or Die is the mean to-do app and app blocker for serial procrastinators. Miss a deadline with punishment enabled and your selected distractions stay locked. Finish the task. Clear the penalty. Earn your apps back.</p>
            <p className="dod-punishment-note">Punishment is optional. The attitude comes standard.</p>
            <DownloadButtons />
            <p className="dod-download-note">Free to download. In-app purchases available.<br />Available for iPhone and Android.</p>
          </div>
          <TaskPreview />
        </section>

        <div className="dod-manifesto"><div className="dod-shell"><span>“Just five more minutes.”</span><span className="dod-manifesto-divider" aria-hidden="true" /><strong>That’s how you got here.</strong><img src="/due-or-die/icon.png" alt="" width="48" height="48" loading="lazy" /></div></div>

        <MontagePreview />

        <section className="dod-shell dod-section" id="how-it-works" aria-labelledby="dod-how-title">
          <div className="dod-section-heading"><p className="dod-eyebrow">ENABLE PUNISHMENT. TEST YOUR EXCUSES.</p><h2 id="dod-how-title">You had a deadline.<br /><span>You chose scrolling.</span></h2><p>Set a task, an exact deadline, and the distractions to block. Turn on punishment. Here’s what happens when “I’ll do it later” becomes “oops.”</p></div>
          <ol className="dod-steps dod-punishment-steps">
            <li><AlarmClock aria-hidden="true" /><h3>Miss the deadline.</h3><p>The task goes overdue. The app notices. It’s considerably less impressed with your excuses than you are.</p></li>
            <li><LockKeyhole aria-hidden="true" /><h3>Lose the distractions.</h3><p>Your selected apps and websites stay behind Screen Time blocking. That next scroll can wait. Apparently, your task couldn’t.</p></li>
            <li><Puzzle aria-hidden="true" /><h3>Clear the penalty.</h3><p>Finish the overdue work and clear your punishment before distractions unlock. More misses in a day can mean a longer lockout after you finish.</p></li>
          </ol>
        </section>

        <section className="dod-blocker-section" id="punishments" aria-labelledby="dod-blocker-title">
          <div className="dod-shell dod-blocker-grid">
            <div className="dod-screenshot-pair"><img className="dod-shot-tasks" src="/due-or-die/tasks.png" alt="Due or Die App Store screenshot showing overdue tasks and deadline countdowns" width="221" height="480" loading="lazy" decoding="async" /><img className="dod-shot-blocker" src="/due-or-die/app-blocker.png" alt="Due or Die app blocking screen: Instagram is blocked until you complete your tasks" width="221" height="480" loading="lazy" decoding="async" /><span className="dod-shot-caption">Actual App Store screenshots</span></div>
            <div className="dod-blocker-copy"><p className="dod-eyebrow"><LockKeyhole size={16} aria-hidden="true" /> NO, YOU CAN’T JUST SCROLL PAST THIS.</p><h2 id="dod-blocker-title">Your apps.<br /><span>On probation.</span></h2><p>Open your favorite distraction after missing a deadline and meet the consequences of your own excellent decision-making. Due or Die uses an iPhone app blocker to keep selected apps, categories, and websites out of reach while you deal with the work and its penalty.</p><ul className="dod-checklist"><li><Check aria-hidden="true" /> Finish the task you were so creatively avoiding.</li><li><Check aria-hidden="true" /> Clear the punishment challenge and any remaining lockout.</li><li><Check aria-hidden="true" /> Miss more deadlines and the consequences escalate.</li></ul><div className="dod-control-note"><ShieldCheck size={22} aria-hidden="true" /><p><strong>You asked for this. Literally.</strong> Automatic punishment is optional. You choose the interventions and can change Screen Time access in iOS Settings.</p></div></div>
          </div>
        </section>

        <section className="dod-shell dod-section dod-features" id="features" aria-labelledby="dod-features-title">
          <div className="dod-section-heading"><p className="dod-eyebrow">THE PUNISHMENT MENU</p><h2 id="dod-features-title">More misses.<br /><span>Less mercy.</span></h2><p>Optional punishments for the deadlines you ignore. A running commentary for the excuses you invent. The app has range.</p></div>
          <div className="dod-tools">{tools.map((tool) => {
            const Icon = tool.Icon;
            return <article key={tool.title}><Icon aria-hidden="true" /><h3>{tool.title}</h3><p>{tool.text}</p></article>;
          })}</div>
          <figure className="dod-selfie-proof">
            <img src="/due-or-die/selfie-punishment.png" alt="Due or Die App Store screenshot titled Cruel and unusual punishment, showing The face of a slacker optional selfie challenge" width="221" height="480" loading="lazy" decoding="async" />
            <figcaption>
              <p className="dod-eyebrow">YES, THIS IS A REAL PUNISHMENT.</p>
              <h3>The face of<br /><span>a slacker.</span></h3>
              <p>The optional selfie challenge, straight from the App Store. You wanted accountability. Say cheese.</p>
              <span className="dod-selfie-source">Actual App Store screenshot</span>
            </figcaption>
          </figure>
        </section>

        <section className="dod-shell dod-section dod-faq" id="faq" aria-labelledby="dod-faq-title">
          <div className="dod-section-heading"><p className="dod-eyebrow">READ THE FINE PRINT. FOR ONCE.</p><h2 id="dod-faq-title">Yes, it’s mean.<br />{" "}<span>Any questions?</span></h2><p>Here’s what you’re signing yourself up for. You’re still in control. We just have opinions about your time management.</p></div>
          <div className="dod-questions">{dueOrDieFaqs.map(({ question, answer }) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </section>

        <section className="dod-final" id="download" aria-labelledby="dod-download-title"><div className="dod-shell dod-final-inner"><img src="/due-or-die/icon.png" alt="" width="100" height="100" loading="lazy" /><p className="dod-eyebrow">YOU KNOW EXACTLY WHY YOU’RE HERE.</p><h2 id="dod-download-title">Get the app.<br /><span>Lose the excuses.</span></h2><p className="dod-final-copy">Your next deadline deserves a better ending than “tomorrow.”</p><DownloadButtons /><p className="dod-download-note">Due or Die for iPhone · Free to download with in-app purchases.<br />Also available for Android on Google Play.</p></div></section>
      </main>
      <footer className="dod-shell dod-footer"><Brand footer /><div><Link to="/">Made by Marcus Taylor</Link><Link to="/contact">Contact & support</Link><a href={IOS_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">App Store</a></div></footer>
    </div>
  );
}
