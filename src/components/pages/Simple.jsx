import { Link } from 'react-router-dom';
import Crumbs from '../Crumbs';
import { REPLY_TIME } from '../../data/meta';
import { GA_ID } from '../../analytics';
import { resumeData } from '../../data/resumeData';

export function NotFound() {
  return (
    <div className="page lost">
      <h1>This page fell in.</h1>
      <p className="lead">There is nothing at this address. It may have moved, or crossed the event horizon.</p>
      <p className="buttons">
        <Link className="button" to="/">Go to the home page</Link>
        <Link className="button quiet" to="/projects">See my work</Link>
      </p>
    </div>
  );
}

export function Thanks() {
  return (
    <div className="page lost">
      <h1>Message sent.</h1>
      <p className="lead">Thanks for writing. I’ll reply within {REPLY_TIME}.</p>
      <p className="buttons">
        <Link className="button" to="/projects/16">Read how Singularity works</Link>
        <Link className="button quiet" to="/">Go to the home page</Link>
      </p>
    </div>
  );
}

export function ContactPage() {
  return <div className="page-contact"><Crumbs /></div>;
}

export function Privacy() {
  const { email } = resumeData.personalInfo;
  return (
    <div className="page">
      <Crumbs />
      <h1>Privacy</h1>
      <div className="prose policy">
        <p>This is a personal portfolio. It has no visitor accounts and no adverts, and I don’t sell or share data about you.</p>
        <h2>If you send a message</h2>
        <p>The contact form sends your name, email address and message to me through <a href="https://formsubmit.co/">FormSubmit</a>, which delivers it to my inbox. I use it only to reply to you. Email me and I’ll delete it.</p>
        <h2>Outside services</h2>
        <p>The site is hosted on GitHub Pages, which logs IP addresses for security. Video thumbnails come from YouTube, so your browser contacts Google to load them. The YouTube player itself loads only when you press play, in YouTube’s privacy-enhanced mode.</p>
        <h2>Analytics</h2>
        <p>
          {GA_ID
            ? 'I use Google Analytics to count visits and see which pages are read. It sets cookies. It does not load if your browser sends a Do Not Track or Global Privacy Control signal.'
            : 'There are no analytics on this site, and it sets no tracking cookies of its own.'}
        </p>
        <h2>Questions</h2>
        <p>Write to <a href={`mailto:${email}`}>{email}</a>. Last updated December 20, 2026.</p>
      </div>
    </div>
  );
}
