/* eslint-disable react-refresh/only-export-components */
import { ANDROID_DOWNLOAD_URL, IOS_DOWNLOAD_URL } from "../pages/dueOrDieContent.js";
import "./DueOrDieAccountabilityPost.css";

export const meta = {
  title: "Due or Die: the mean to-do app that makes procrastination cost you",
  seoTitle: "Due or Die: Mean To-Do App & App Blocker With Punishments",
  desc: "Meet Due or Die, the mean to-do app and iPhone app blocker with optional punishments, escalating lockouts, and accountability for missed deadlines.",
  slug: "mean-to-do-app-blocker-punishments",
  date: "2026-12-06",
  modified: "2026-12-08",
  author: "Marcus Taylor",
  tag: "Projects",
  socialImage: "/due-or-die/social-preview.png",
  socialImageAlt: "Due or Die: Miss a deadline. Get punished. A mean to-do app and app blocker for iPhone.",
  socialImageWidth: 1200,
  socialImageHeight: 630,
};

export default function DueOrDieAccountabilityPost() {
  return (
    <div className="due-or-die-post">
      <p>
        You put the task on your to-do list. You gave it a deadline. You even admired how organized
        the list looked. Then you opened Instagram. Excellent administrative work. Shame about the task.
      </p>
      <p>
        I built <a href="/DueOrDie">Due or Die</a> for that gap between knowing what to do and actually
        doing it. It is a mean to-do app and app blocker for iPhone that connects your deadlines to
        your distractions. With automatic punishment enabled, missing a deadline means finishing
        the overdue work, clearing a penalty, and waiting out any remaining lockout before your
        selected apps unlock. The accountability has teeth. The mascot has opinions.
      </p>

      <nav className="dod-post-contents" aria-label="In this article">
        <strong>In this article</strong>
        <ol>
          <li><a href="#mean-to-do-list">Why make a to-do list mean?</a></li>
          <li><a href="#punishments">What happens when you miss a deadline?</a></li>
          <li><a href="#negative-reinforcement">How negative reinforcement fits</a></li>
          <li><a href="#accountability">The accountability beyond the punishment</a></li>
          <li><a href="#competitors">Due or Die vs. other productivity apps</a></li>
          <li><a href="#getting-started">How to try it</a></li>
          <li><a href="#questions">Common questions</a></li>
        </ol>
      </nav>

      <h2 id="mean-to-do-list">Why make a to-do list mean?</h2>
      <p>
        A reminder can tell you that something matters. It cannot make you care about that thing
        more than the video already playing on your phone. If you routinely dismiss notifications
        and renegotiate your own deadlines, adding another reminder can become another opportunity
        to practice ignoring one.
      </p>
      <p>
        Due or Die puts a consequence next to the commitment. You choose the task, its exact
        deadline, the distractions to block, and when blocking starts. The work and access to those
        distractions become connected. Opening a blocked app brings you back to the task you were
        avoiding, right where the temptation happens.
      </p>
      <p>
        The mean streak makes that connection memorable: sarcastic commentary, missed-task taunts,
        and a mascot whose mood changes as deadlines slip. A tiny drill sergeant lives in your
        phone now. Apparently, management has concerns.
      </p>

      <h2 id="punishments">What happens when you miss a deadline?</h2>
      <p>
        With automatic punishment enabled, an overdue task creates more to deal with than an
        overdue label. The punishment system combines restrictions on your selected distractions
        with challenges and potentially longer waits before access returns.
      </p>
      <ol>
        <li>
          <strong>The task goes overdue.</strong> Your deadline has a consequence under the
          interventions you enabled. Your selected distracting apps, categories, and websites
          can stay blocked through Apple&apos;s Screen Time system.
        </li>
        <li>
          <strong>You still owe the work.</strong> Completing a punishment challenge does not
          substitute for completing the task you missed.
        </li>
        <li>
          <strong>You clear the penalty too.</strong> Short randomized challenges can include
          math, a game, a CAPTCHA, or an optional selfie challenge. You found time to scroll.
          Now you have some arithmetic to attend to.
        </li>
        <li>
          <strong>Repeated misses can extend the lockout.</strong> More missed deadlines in a
          day can mean a longer post-completion lock. Finishing late does not automatically
          wipe away the penalty.
        </li>
      </ol>
      <p>
        Suppose you set a deadline to send an application and select a social app as a distraction.
        If you miss the deadline with punishment on, sending the application late still leaves
        the penalty and any remaining lockout to clear. That is the distinction that matters:
        the app remembers the missed commitment after you finally do the work.
      </p>

      <figure className="dod-post-screenshots">
        <div className="dod-post-screenshot-grid">
          <img src="/due-or-die/tasks.png" alt="Due or Die task list with overdue work and deadline countdowns" width="221" height="480" loading="lazy" decoding="async" />
          <img src="/due-or-die/app-blocker.png" alt="Due or Die blocking Instagram until tasks are completed" width="221" height="480" loading="lazy" decoding="async" />
          <img src="/due-or-die/selfie-punishment.png" alt="The optional selfie punishment challenge, titled The face of a slacker" width="221" height="480" loading="lazy" decoding="async" />
        </div>
        <figcaption>
          Actual App Store screenshots: deadlines, app blocking, and the optional selfie challenge.
          Camera access is optional; challenge photos stay on-device and are deleted immediately.
        </figcaption>
      </figure>

      <h2 id="negative-reinforcement">Negative reinforcement: earn your distractions back</h2>
      <p>
        People often use &ldquo;negative reinforcement&rdquo; to mean punishment. There is a useful
        distinction. In psychology, negative reinforcement means encouraging a behavior by removing
        something unpleasant after that behavior, as the{" "}
        <a href="https://dictionary.apa.org/negative-reinforcement">APA Dictionary of Psychology explains</a>.
        Punishment is a consequence intended to discourage a behavior.
      </p>
      <p>
        Due or Die is designed around both ideas. Missing a deadline adds a penalty intended to
        discourage procrastination. Doing the work and clearing the requirements provides a path
        out of the restriction. That relief is the negative-reinforcement side of the design:
        finish what you committed to and earn access back.
      </p>
      <p>
        The appeal is practical. The thing competing with your task is often an app on the same
        phone. Restricting that distraction makes the unfinished commitment harder to sidestep.
        Whether that pressure helps you is personal; a mean mascot is a product choice, not proof
        that everyone works better under pressure.
      </p>

      <h2 id="accountability">The accountability system starts before you get punished</h2>
      <p>
        Punishments give missed deadlines a cost. The planning and feedback tools help you see
        those deadlines coming and notice when the same problems keep happening.
      </p>
      <ul>
        <li>
          <strong>Specific commitments.</strong> Exact due dates and times make the finish line
          clear. Recurring tasks give repeated responsibilities a place in the same system.
        </li>
        <li>
          <strong>Visible time pressure.</strong> Reminders and live countdowns on the Lock
          Screen and Dynamic Island keep the deadline in view before it becomes overdue.
        </li>
        <li>
          <strong>Consequences where you get distracted.</strong> Task-linked app blocking
          connects the work to the apps you would otherwise escape into.
        </li>
        <li>
          <strong>A record of how it went.</strong> Morning planning nudges, evening check-ins,
          and a weekly accountability report covering missed tasks and time spent locked out
          give you something concrete to review.
        </li>
      </ul>
      <p>
        Together, these features support a simple routine: commit, see the deadline approaching,
        face the consequences if you miss it, and review what happened. The report can help you
        notice that you keep missing the same task or setting unrealistic deadlines. Your mascot
        may call it an excuse. You can use the information to make a better plan.
      </p>

      <h2 id="competitors">Due or Die vs. to-do lists, app blockers, and accountability apps</h2>
      <p>
        Productivity apps create accountability in different ways. Task managers organize
        commitments. App blockers restrict distractions. Gamified habit trackers put progress
        inside a game. Financial commitment tools attach money to a goal. Due or Die combines a
        task list with app blocking and optional penalties tied to missed deadlines.
      </p>
      <div className="dod-post-comparison" role="region" aria-label="Productivity app comparison" tabIndex={0}>
        <table>
          <caption>How the approaches differ</caption>
          <thead>
            <tr><th scope="col">Category and example</th><th scope="col">Its approach</th><th scope="col">Due or Die&apos;s emphasis</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Task managers: Todoist</th>
              <td><a href="https://www.todoist.com/features">Todoist</a> offers task capture, recurring dates, reminders, projects, and collaboration.</td>
              <td>Connect a personal task deadline to selected distractions and optional missed-deadline penalties.</td>
            </tr>
            <tr>
              <th scope="row">Focus and app blockers: Opal</th>
              <td><a href="https://opalapp.com/">Opal</a> offers app-blocking rules, a focus timer, and rewards for focus milestones.</td>
              <td>Make completing the associated work and clearing any penalty part of getting access back.</td>
            </tr>
            <tr>
              <th scope="row">Gamified productivity: Habitica</th>
              <td><a href="https://habitica.com/static/front">Habitica</a> uses in-game rewards and punishments, avatar progression, and social play.</td>
              <td>Put consequences on access to your selected distracting apps, alongside randomized challenges and sarcastic feedback.</td>
            </tr>
            <tr>
              <th scope="row">Financial commitment: Beeminder</th>
              <td><a href="https://www.beeminder.com/">Beeminder</a> tracks quantifiable goals and charges your payment method when you cross its commitment line.</td>
              <td>Use app lockouts and challenges as the missed-deadline consequence. The punishment is separate from the price of app access.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        These are comparisons of the approaches described on each product&apos;s official site,
        checked December 6, 2026. Habitica already includes punishments; Beeminder already puts
        real stakes on goals. Due or Die&apos;s pitch is the particular combination of deadlines,
        restricted distractions, escalating penalties, and a deliberately confrontational personality.
      </p>
      <p>
        If your main problem is organizing a shared project, Todoist&apos;s collaboration tools may
        matter more. If you want a defined focus session, Opal&apos;s timer is relevant. If you
        want the phone to push back when a task goes overdue, that is the problem Due or Die is
        built around. Choose the kind of accountability you will actually respond to.
      </p>

      <h2 id="getting-started">Start with one task you keep avoiding</h2>
      <p>
        Pick something specific enough to finish: &ldquo;send the application&rdquo; is clearer than
        &ldquo;fix my entire career.&rdquo; Give it a realistic deadline, select the apps that tend to
        pull you away, and choose when blocking should begin. Enable automatic punishment if you
        want missed deadlines to carry that additional consequence.
      </p>
      <p>
        Afterward, review whether the setup helped you complete the work. Adjust the deadline,
        task size, or interventions for the next attempt. The point is a system that helps you
        follow through. Even a drill sergeant needs a usable assignment.
      </p>

      <h2 id="questions">Common questions about Due or Die&apos;s punishments</h2>
      <h3>Can I turn automatic punishment off?</h3>
      <p>
        Yes. Automatic punishment is optional. You choose your interventions and can change
        Screen Time access in iOS Settings. You can use tasks, deadlines, reminders, and countdowns
        with the level of accountability you choose.
      </p>
      <h3>Does finishing late immediately unlock my apps?</h3>
      <p>
        With punishment enabled, late completion does not erase the penalty. You also need to
        clear the punishment requirements and any remaining lockout. More missed deadlines in
        a day can lengthen the post-completion lock.
      </p>
      <h3>Can the ordinary &ldquo;How much time do you need?&rdquo; prompt bypass a punishment?</h3>
      <p>
        The ordinary reminder flow can offer timed access, but required task, punishment,
        work, or focus locks take priority. A timed break does not override an active required
        lock. I explain the distinction in the{" "}
        <a href="/blog/ios-screen-time-timed-access">&ldquo;How much time do you need?&rdquo; Screen Time debugging post</a>.
      </p>
      <h3>Is Due or Die free, and is it on Android?</h3>
      <p>
        Due or Die is available for iPhone and Android. It is free to download, with paid
        app access and in-app purchases. Check the{" "}
        <a href={IOS_DOWNLOAD_URL}>App Store listing</a> or{" "}
        <a href={ANDROID_DOWNLOAD_URL}>Google Play listing</a> for current access options,
        trial eligibility, and regional pricing.
      </p>

      <p className="dod-post-cta">
        <strong>Your to-do list can have consequences.</strong> If reminders alone keep losing to
        your distractions, download Due or Die for{" "}
        <a href={IOS_DOWNLOAD_URL}>iPhone</a> or{" "}
        <a href={ANDROID_DOWNLOAD_URL}>Android</a>, or{" "}
        <a href="/DueOrDie">explore the app and its punishment system</a>. Set the deadline.
        Do the work. Give the mascot less material.
      </p>
    </div>
  );
}
