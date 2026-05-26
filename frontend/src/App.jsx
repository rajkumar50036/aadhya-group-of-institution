import { Link, NavLink, Route, Routes } from "react-router-dom";
import aadhyaLogo from "./assets/aadhya-logo.svg";

const address =
  "Sy No: 302/3, Plot no 38, ECIL Cross Roads, opposite to Xenia Hospital, ECIL, Laxmi Garden, Cherlapalli, Secunderabad, Telangana 500062";

const mapQuery = encodeURIComponent(address);
const directionsUrl =
  "https://www.google.com/maps?sca_esv=99513d74162e8fb9&sxsrf=ANbL-n5w1crGTvSzSOpywATbU6XKUMwUiw:1779784800157&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KaWtdMV9m8s7MSvOK_ho5_JL&daddr=Sy+No:+302+/3,+Plot+no+38,+ECIL+Cross+Roads,+opposite+to+Xenia+Hospital,+ECIL,+Laxmi+Garden,+Cherlapalli,+Secunderabad,+Telangana+500062";

const highlights = [
  "Quality Education",
  "Expert Faculty",
  "Modern Infrastructure",
  "Career Opportunities",
  "Global Exposure",
  "Internship Opportunities"
];

const intermediatePrograms = [
  "MPC + IIT-JEE / EAPCET",
  "BiPC + NEET / EAPCET",
  "MEC + CA Foundation / CMA / CLAT",
  "CEC + CLAT / IPMAT / CUET",
  "ACE - Accounts, Commerce and Economics + Next Gen Program"
];

const degreePrograms = [
  "B.Com General",
  "B.Com Computer Applications",
  "B.Com Honors",
  "B.Com Taxation",
  "BBA Program",
  "BCA Program"
];

const courses = [
  ["MPC Intensive", "2 Years", "Maths, Physics, Chemistry, IIT-JEE and EAPCET preparation", "Engineering, research, technology and analytics"],
  ["BiPC Medical", "2 Years", "Biology, Physics, Chemistry, NEET and EAPCET preparation", "Medicine, pharmacy, life sciences and healthcare"],
  ["Commerce Edge", "2 Years", "MEC/CEC with CA Foundation, CMA, CLAT, IPMAT and CUET", "Finance, law, management and public policy"],
  ["ACE Program", "2 Years", "Accounts, Commerce, Economics and next generation business skills", "Accounting, commerce, entrepreneurship, banking and business careers"],
  ["B.Com Programs", "3 Years", "General, Computer Applications, Honors and Taxation", "Accounting, banking, taxation and commerce careers"],
  ["BBA Program", "3 Years", "Management, entrepreneurship, marketing and business analytics", "Management, startups, consulting and operations"],
  ["BCA Program", "3 Years", "Programming, databases, web technology and computer applications", "Software, IT services, data and product roles"]
];

const faculty = [
  ["Dr. Kavitha Rao", "Principal and Commerce Mentor", "Ph.D., M.Com", "18 years"],
  ["Prof. Arjun Reddy", "Science Department", "M.Sc Physics", "14 years"],
  ["Ms. Neha Sharma", "Career Programs", "MBA, CA Inter", "11 years"],
  ["Mr. Imran Khan", "Computer Applications", "M.Tech CSE", "10 years"]
];

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Admissions", "/admissions"],
  ["Courses", "/courses"],
  ["Faculty", "/faculty"],
  ["Campus Life", "/campus-life"],
  ["Placements", "/placements"],
  ["Contact", "/contact"]
];

function Seo({ title, description }) {
  document.title = `${title} | Aadhya Group of Institutions`;
  document
    .querySelector("meta[name='description']")
    ?.setAttribute("content", description);
  return null;
}

function Layout() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Aadhya home">
          <img className="brand-logo" src={aadhyaLogo} alt="Aadhya Group of Institutions logo" />
          <span>
            <strong>AADHYA</strong>
            <small>Group of Institutions</small>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <NavLink key={href} to={href}>
              {label}
            </NavLink>
          ))}
        </nav>
        <a className="nav-call" href="tel:8500250200">Call 8500250200</a>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/campus-life" element={<CampusLife />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <CtaStrip />
      <Footer />
    </>
  );
}

function Hero({ eyebrow, title, text, children }) {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-copy">{text}</p>
        {children}
      </div>
    </section>
  );
}

function Section({ eyebrow, title, text, children, tone = "" }) {
  return (
    <section className={`section ${tone}`}>
      <div className="section-head">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </section>
  );
}

function Home() {
  return (
    <main>
      <Seo title="Home" description="Shape your future with Aadhya College in Hyderabad." />
      <Hero
        eyebrow="Admissions Open 2026"
        title="Shape Your Future with Aadhya College"
        text="Empowering Minds. Inspiring Futures."
      >
        <div className="hero-actions">
          <Link className="btn primary" to="/contact">Visit College</Link>
          <Link className="btn secondary" to="/courses">Explore Courses</Link>
          <Link className="btn ghost" to="/contact">Contact Us</Link>
        </div>
      </Hero>
      <Section
        eyebrow="Why Aadhya"
        title="A campus designed for ambition"
        text="Focused academics, industry-connected programs, and a student-first culture."
      >
        <div className="highlight-grid">
          {highlights.map((item) => <article className="mini-card" key={item}>{item}</article>)}
        </div>
      </Section>
    </main>
  );
}

function About() {
  return (
    <main>
      <Seo title="About Us" description="Vision, mission and story of Aadhya Group of Institutions." />
      <PageBanner title="About Aadhya" text="Connecting academia with industry through practical, purposeful education." />
      <Section eyebrow="Foundation" title="Vision, mission and history">
        <div className="two-col">
          <article>
            <h3>Vision</h3>
            <p>To build confident learners who lead with skill, integrity and curiosity.</p>
            <h3>Mission</h3>
            <p>To deliver rigorous academics, career guidance and real-world exposure for every student.</p>
          </article>
          <article>
            <h3>College History</h3>
            <p>Aadhya Group of Institutions was built around one promise: connect classroom learning with career direction from day one.</p>
            <h3>Chairman Message</h3>
            <p>Our students deserve education that is personal, disciplined and future-facing. Aadhya exists to make that standard visible every day.</p>
          </article>
        </div>
      </Section>
      <Section eyebrow="Impact" title="Achievements and success stories" tone="cream">
        <div className="card-grid">
          {["Strong academic mentoring", "Competitive exam guidance", "Campus leadership programs", "Student success stories"].map((item) => (
            <article className="card" key={item}><h3>{item}</h3><p>Structured support helps students discover strengths and move toward ambitious goals.</p></article>
          ))}
        </div>
      </Section>
    </main>
  );
}

function Admissions() {
  return (
    <main>
      <Seo title="Admissions" description="Admissions open 2026 at Aadhya Group of Institutions." />
      <PageBanner title="Admissions Open 2026" text="Limited Seats Available. Visit the campus, meet our counsellors, and choose the right academic path." />
      <Section eyebrow="Programs" title="Intermediate and degree admissions">
        <div className="two-col">
          <ProgramList title="Intermediate Programs" items={intermediatePrograms} />
          <ProgramList title="Degree Programs" items={degreePrograms} />
        </div>
      </Section>
      <Section eyebrow="Visit" title="Plan your college visit" tone="cream">
        <div className="info-row">
          {["Eligibility criteria", "Required documents", "Fee structure guidance", "Campus tour with counselling"].map((item) => (
            <article className="mini-card" key={item}>{item}</article>
          ))}
        </div>
        <Link className="btn primary center-btn" to="/contact">Book a College Visit</Link>
      </Section>
    </main>
  );
}

function Courses() {
  return (
    <main>
      <Seo title="Courses" description="Intermediate and degree courses offered by Aadhya College." />
      <PageBanner title="Courses" text="Structured pathways for science, commerce, management and computer applications." />
      <Section eyebrow="Academics" title="Choose your path">
        <div className="card-grid">
          {courses.map(([name, duration, subjects, career]) => (
            <article className="card course-card" key={name}>
              <h3>{name}</h3>
              <p><strong>Duration:</strong> {duration}</p>
              <p><strong>Subjects:</strong> {subjects}</p>
              <p><strong>Careers:</strong> {career}</p>
              <Link className="text-link" to="/contact">Enquire now</Link>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}

function Faculty() {
  return (
    <main>
      <Seo title="Faculty" description="Faculty profiles and department details at Aadhya College." />
      <PageBanner title="Faculty" text="Experienced mentors with strong subject depth and student-focused guidance." />
      <Section eyebrow="Mentors" title="Faculty profiles">
        <div className="card-grid">
          {faculty.map(([name, dept, qualification, experience]) => (
            <article className="card" key={name}>
              <div className="avatar">{name.charAt(0)}</div>
              <h3>{name}</h3>
              <p>{dept}</p>
              <p>{qualification}</p>
              <strong>{experience} experience</strong>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}

function CampusLife() {
  return (
    <main>
      <Seo title="Campus Life" description="Student activities, workshops, sports and campus culture." />
      <PageBanner title="Campus Life" text="An active environment for learning, confidence, teamwork and creativity." />
      <Section eyebrow="Life at Aadhya" title="Beyond the classroom">
        <div className="gallery-grid">
          {["Student Activities", "Workshops", "Sports", "Clubs", "Events", "Gallery"].map((item) => (
            <article className="gallery-tile" key={item}><span>{item}</span></article>
          ))}
        </div>
      </Section>
    </main>
  );
}

function Placements() {
  return (
    <main>
      <Seo title="Placements & Internship" description="Career opportunities, internships and industry exposure at Aadhya." />
      <PageBanner title="Placements & Internship" text="Career readiness through internships, company interaction and guided skill development." />
      <Section eyebrow="Careers" title="Industry connected learning">
        <div className="stats">
          <article><strong>85%</strong><span>Career readiness participation</span></article>
          <article><strong>40+</strong><span>Industry and internship conversations</span></article>
          <article><strong>100%</strong><span>Guidance for eligible students</span></article>
        </div>
        <div className="logo-strip">
          {["Finance", "IT", "Commerce", "Healthcare", "Law", "Startups"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </Section>
    </main>
  );
}

function Contact() {
  return (
    <main>
      <Seo title="Contact & Directions" description="Contact Aadhya College and get directions to ECIL Hyderabad campus." />
      <PageBanner title="Contact & Directions" text="Visit our campus at ECIL X Roads, Hyderabad." />
      <Section eyebrow="Campus" title="Find Aadhya College">
        <div className="contact-layout">
          <div>
            <iframe
              title="Aadhya College location map"
              className="map"
              loading="lazy"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            />
            <a className="btn primary" href={directionsUrl} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
          <aside className="contact-panel">
            <h3>Contact Details</h3>
            <p><strong>Phone:</strong> <a href="tel:8500250200">8500250200</a></p>
            <p><strong>Email:</strong> <a href="mailto:aadhyacollegeofcommerce@gmail.com">aadhyacollegeofcommerce@gmail.com</a></p>
            <p><strong>Website:</strong> <a href="http://www.aadhyacollege.edu.in">www.aadhyacollege.edu.in</a></p>
            <p><strong>Address:</strong> {address}</p>
            <h3>Nearby Landmarks</h3>
            <p>ECIL X Roads, Xenia Hospital, Kushiguda and ECIL main junction.</p>
          </aside>
        </div>
      </Section>
      <Section eyebrow="Visit" title="Book a college visit" tone="cream">
        <form className="contact-form">
          <input aria-label="Student name" placeholder="Student name" />
          <input aria-label="Phone number" placeholder="Phone number" />
          <input aria-label="Course interest" placeholder="Course interested in" />
          <textarea aria-label="Message" placeholder="Preferred visit date or message" />
          <button className="btn primary" type="button">Submit Visit Request</button>
        </form>
      </Section>
    </main>
  );
}

function ProgramList({ title, items }) {
  return (
    <article className="program-list">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

function PageBanner({ title, text }) {
  return (
    <section className="page-banner">
      <p className="eyebrow">Aadhya Group of Institutions</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

function CtaStrip() {
  return (
    <section className="cta-strip">
      <h2>Admissions Open 2026</h2>
      <p>Limited seats available for Intermediate and Degree programs.</p>
      <Link className="btn light" to="/contact">Visit College</Link>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>AADHYA Group of Institutions</strong>
        <p>Connecting Academia with Industry</p>
      </div>
      <div>
        <a href="tel:8500250200">8500250200</a>
        <a href="mailto:aadhyacollegeofcommerce@gmail.com">aadhyacollegeofcommerce@gmail.com</a>
      </div>
    </footer>
  );
}

export default Layout;
