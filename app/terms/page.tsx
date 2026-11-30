import type { ReactNode } from "react";
import SiteNav from "../components/SiteNav";

export default function TermsPage() {
  return (
    <main className="guide">
      <SiteNav solid />

      <div className="t-wrap">
        <header className="t-head">
          <p className="g-eyebrow">The small print</p>
          <h1 className="g-title">Terms <i>and</i>{" "}privacy</h1>
          <p className="g-lede" style={{ marginBottom: "1.25rem" }}>
            This page explains what you&rsquo;re agreeing to when you upload an observation, what we do with it and what we keep about you, which is very little.
          </p>
          <p className="t-updated">Last updated November 2026</p>
        </header>

        <Sec n="1" title="What Subsurface is">
          <p>Subsurface is a citizen science project that helps people build low-cost underwater cameras, put them in the water responsibly and add what they find to a shared map. It&rsquo;s non-commercial and exists for environmental research and education.</p>
        </Sec>

        <Sec n="2" title="Who can upload observations">
          <p>Anyone can upload an observation through the Subsurface map, and by doing so you&rsquo;re confirming that you&rsquo;re over 13. If you&rsquo;re under 18, you should get permission from a parent or guardian before you upload any footage or location data.</p>
        </Sec>

        <Sec n="3" title="What you’re agreeing to">
          <p>When you upload an observation, you agree to the following.</p>
          <ul className="g-list">
            <li><strong>It&rsquo;s yours.</strong>{" "}Everything you upload, including footage, photos and notes, was made by you, or you have clear permission to upload it, and you won&rsquo;t upload someone else&rsquo;s footage without their say-so.</li>
            <li><strong>You were allowed to be there.</strong>{" "}You recorded it from somewhere the public can access, or from private land with the landowner&rsquo;s permission, and you didn&rsquo;t trespass to get it.</li>
            <li><strong>Nobody can be identified.</strong>{" "}Your footage doesn&rsquo;t show identifiable people without their consent, and if someone appears in the background by accident you won&rsquo;t upload it unless their face and anything else that could identify them can&rsquo;t be seen.</li>
            <li><strong>You looked after the place.</strong>{" "}You followed the Subsurface deploy guidelines, kept disturbance to the water and wildlife to a minimum and took all your kit away afterwards, and you won&rsquo;t upload anything from a deployment that damaged a habitat or harmed wildlife.</li>
            <li><strong>It&rsquo;s accurate.</strong>{" "}The location and the observation are as accurate as you can make them, and you won&rsquo;t upload anything deliberately false or misleading.</li>
          </ul>
        </Sec>

        <Sec n="4" title="How your upload is used">
          <p>Once we&rsquo;ve approved an upload, it&rsquo;s published on the public Subsurface map and may be used for:</p>
          <ul className="g-list">
            <li>showing on the map as a public observation</li>
            <li>environmental research, education and raising awareness</li>
            <li>looking at conditions across the UK&rsquo;s waterways as a whole</li>
          </ul>
          <p>We won&rsquo;t use your upload for advertising and we won&rsquo;t sell it to anyone. The Subsurface team reviews every upload before it goes live, and we can reject or remove anything that doesn&rsquo;t meet these terms.</p>
        </Sec>

        <Sec n="5" title="Location">
          <p>When you upload an observation you give an approximate location by clicking on the map, and that location is stored in our database and shown publicly on the map. Please don&rsquo;t upload observations at your home address or anywhere else private that you don&rsquo;t want people to see.</p>
          <p>We&rsquo;d suggest giving a rough location, like the nearest named river or lake, rather than an exact GPS position.</p>
        </Sec>

        <Sec n="6" title="Privacy">
          <p>When you upload an observation we collect:</p>
          <ul className="g-list">
            <li>an approximate location, as the latitude and longitude you picked on the map</li>
            <li>the tags, time of day and weather you chose</li>
            <li>the notes you wrote</li>
            <li>any photos or video you uploaded</li>
            <li>the date you uploaded it</li>
          </ul>
          <p>We don&rsquo;t collect your name, your email address or any account details, so uploads are anonymous unless you put something that identifies you in your notes, which we&rsquo;d advise against.</p>
          <p>Your data is stored securely with Supabase, a GDPR-compliant data provider, and uploaded files are kept in Supabase&rsquo;s file storage. We don&rsquo;t share your data with anyone else unless the law requires us to.</p>
          <p>Under UK GDPR you can ask us to delete your upload at any time, by emailing <a className="g-link" href="mailto:hello@subsurface.org.uk">hello@subsurface.org.uk</a>.</p>
        </Sec>

        <Sec n="7" title="Cookies and tracking">
          <p>Subsurface doesn&rsquo;t use advertising cookies or third-party tracking. The map runs on Mapbox, which may set the cookies it needs to draw the map, and we don&rsquo;t pass anything personal to Mapbox beyond what it needs to do that.</p>
        </Sec>

        <Sec n="8" title="Moderation">
          <p>The Subsurface team reviews every upload before it appears on the public map, and we can reject anything that:</p>
          <ul className="g-list">
            <li>doesn&rsquo;t meet the terms above</li>
            <li>contains offensive, harmful or inappropriate content</li>
            <li>is clearly made up or misleading</li>
            <li>could identify private individuals without their consent</li>
          </ul>
          <p>Rejected uploads aren&rsquo;t published and are deleted from our database.</p>
        </Sec>

        <Sec n="9" title="If these terms change">
          <p>We may update these terms now and then, and the date at the top of the page shows when they last changed. If you keep using the upload form after a change, you&rsquo;re agreeing to the updated terms.</p>
        </Sec>

        <Sec n="10" title="Get in touch">
          <p>If you have any questions about these terms, or you&rsquo;d like your data deleted, email <a className="g-link" href="mailto:hello@subsurface.org.uk">hello@subsurface.org.uk</a>.</p>
        </Sec>

        <div style={{ paddingTop: "3rem" }}>
          <a href="/map" className="btn btn-skip">&larr; Back to the map</a>
        </div>
      </div>
    </main>
  );
}

function Sec({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="t-sec g-body">
      <h2><span aria-hidden="true">{n}</span>{title}</h2>
      {children}
    </section>
  );
}
