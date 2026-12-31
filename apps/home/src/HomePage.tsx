import './styles.css'

const practiceTracks = [
  {
    number: '01',
    category: 'PRACTICE',
    title: 'Programming',
    description: 'Try and solve real problems to sharpen your logic, aptitude, and approach.',
    link: 'Explore challenges',
    href: '#daily-practice',
  },
  {
    number: '02',
    category: 'AI · TEST',
    title: 'Interactive Quizzes',
    description: 'Test your core skills knowledge with quick, knowledge-checking quizzes.',
    link: 'Browse quizzes',
    href: '#benefits',
    featured: true,
  },
  {
    number: '03',
    category: 'COMPETE',
    title: 'Coding Tournaments',
    description: 'Compete with developers worldwide in real-time coding competitions.',
    link: 'Browse tournaments',
    href: '#benefits',
  },
]

const reasons = [
  {
    number: '01',
    title: 'Enhanced problem-solving',
    description: 'Train logical thinking and algorithmic problem-solving skills.',
  },
  {
    number: '02',
    title: 'Career advancement',
    description: 'Sharpen coding skills and stay ahead in your technical and leadership roles.',
  },
  {
    number: '03',
    title: 'Innovation & creativity',
    description: 'Build creative solutions to problems that matter.',
  },
  {
    number: '04',
    title: 'Future-proof skills',
    description: 'Stay relevant with in-demand skills and tools.',
  },
]

const benefits = [
  {
    label: 'BUILD CONFIDENCE',
    title: 'Transform your skills',
    description: 'Build coding skills, improve speed, and keep track of your progress every day.',
  },
  {
    label: 'GAIN EXPERIENCE',
    title: 'Prepare for interviews',
    description: 'Practice solving real interview questions, choosing trade-offs, and explaining your thought process.',
  },
  {
    label: 'LEVEL UP & IMPROVE',
    title: 'Review and improve',
    description: 'Receive insightful guidance and feedback to decide what to practice next.',
  },
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="TopBrains home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>TopBrains</span>
    </a>
  )
}

function Header() {
  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#why-practice">Challenges</a>
          <a href="#benefits">Quiz</a>
          <a href="#benefits">Tournaments</a>
          <a href="#why-practice">Resources</a>
          <a href="#my-orgs">My Org&apos;s</a>
        </nav>
        <a className="button button-dark sign-in" href="#get-started">Sign in <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  )
}

function PracticeCard({
  number,
  category,
  title,
  description,
  link,
  href,
  featured,
}: (typeof practiceTracks)[number]) {
  return (
    <article className={`practice-card${featured ? ' practice-card-featured' : ''}`}>
      <p className="eyebrow">{number} <span>/</span> {category}</p>
      <h3>{title}</h3>
      <p className="card-copy">{description}</p>
      <a className="text-link" href={href}>{link} <span aria-hidden="true">＋</span></a>
    </article>
  )
}

export default function HomePage() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-lime">THE DAILY PRACTICE PLATFORM</p>
              <h1>Think Fast.<br />Learn Smart.</h1>
              <p className="hero-description">
                Sharpen your skills, challenge your limits, and grow every day with TopBrains.
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#daily-practice">Explore challenges <span aria-hidden="true">↗</span></a>
                <a className="button button-outline" href="#why-practice">Explore learning paths</a>
              </div>
            </div>
            <aside className="challenge-card" aria-label="Featured practice challenge">
              <div className="challenge-top">
                <p className="eyebrow eyebrow-lime">PRACTICE WORKSPACE</p>
                <span>01:00</span>
              </div>
              <p className="challenge-meta">01 <span>/</span> EASY <span>·</span> MATH &amp; LOGIC</p>
              <h2>Two Sum</h2>
              <p className="challenge-description">Find two numbers that add up to a target.</p>
              <div className="challenge-progress"><span /></div>
              <div className="challenge-bottom">
                <span>View map&nbsp; · &nbsp;Solve&nbsp; · &nbsp;Review</span>
                <span aria-hidden="true">↗</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="practice-section section-wrap" id="daily-practice">
          <p className="eyebrow section-eyebrow">01 <span>/</span> DAILY PRACTICE</p>
          <h2 className="section-title">Pick a way to practice.</h2>
          <p className="section-intro">
            Start with a personalized challenge, test yourself with a quiz, or compete in a tournament.
          </p>
          <div className="practice-grid">
            {practiceTracks.map((track) => <PracticeCard key={track.number} {...track} />)}
          </div>
          <article className="org-card" id="my-orgs">
            <div>
              <p className="eyebrow">04 <span>/</span> LEARN TOGETHER</p>
              <h3>My Org&apos;s</h3>
              <p>Join your organization&apos;s learning space for shared content, challenges, and practice.</p>
            </div>
            <a className="button button-dark" href="#get-started">Explore organizations <span aria-hidden="true">↗</span></a>
          </article>
        </section>

        <section className="why-section" id="why-practice">
          <div className="section-wrap why-inner">
            <p className="eyebrow section-eyebrow">02 <span>/</span> THE VALUE</p>
            <h2 className="section-title">Why programming matters</h2>
            <p className="section-intro">Understanding the importance of coding in today&apos;s digital world.</p>
            <div className="reason-grid">
              {reasons.map((reason) => (
                <article className="reason-card" key={reason.number}>
                  <p className="eyebrow">{reason.number}</p>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="benefits-section" id="benefits">
          <div className="section-wrap">
            <p className="eyebrow section-eyebrow">03 <span>/</span> THE DAILY HABIT</p>
            <h2 className="section-title">Benefits of daily practice</h2>
            <div className="benefit-grid">
              {benefits.map((benefit) => (
                <article className="benefit-card" key={benefit.title}>
                  <p className="eyebrow">{benefit.label}</p>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section" id="get-started">
          <div className="section-wrap cta-inner">
            <div>
              <p className="eyebrow eyebrow-lime">READY WHEN YOU ARE</p>
              <h2>Start your coding journey today.</h2>
              <p>Thousands of developers are improving their skills daily.</p>
              <a className="button button-lime" href="mailto:hello@topbrains.com">Sign in <span aria-hidden="true">↗</span></a>
            </div>
            <footer className="site-footer">
              <Brand />
              <nav aria-label="Footer navigation">
                <a href="#daily-practice">Challenges</a>
                <a href="#benefits">Quiz</a>
                <a href="#benefits">Tournaments</a>
                <a href="#why-practice">Learning paths</a>
              </nav>
              <span>© TopBrains</span>
            </footer>
          </div>
        </section>
      </main>
    </div>
  )
}
