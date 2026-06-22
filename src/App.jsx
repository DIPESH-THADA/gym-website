import { useEffect, useState } from 'react'
import heroImage from './assets/brothers-hero.jpg'
import classImage from './assets/brothers-class.jpg'
import coachImage from './assets/brothers-coach.jpg'
import dumbbellImage from './assets/img1.jpg'
import strengthFloorImage from './assets/img2.avif'
import performanceFloorImage from './assets/img3.jpg'
import freeWeightsImage from './assets/img4.png'
import premiumFloorImage from './assets/img5.webp'
import cardioImage from './assets/img6.jpg'
import './App.css'

const programs = [
  { id: 'strength', eyebrow: 'Build power', title: 'Strength Lab', text: 'Progressive barbell training, expert coaching and smart programming for measurable strength.', meta: '50 min · All levels', image: dumbbellImage },
  { id: 'conditioning', eyebrow: 'Move faster', title: 'Engine Room', text: 'High-energy conditioning that blends sleds, rowing, kettlebells and athletic intervals.', meta: '45 min · Intermediate', image: cardioImage },
  { id: 'group', eyebrow: 'Train together', title: 'Brothers Circuit', text: 'A coach-led full-body session powered by teamwork, good music and serious momentum.', meta: '50 min · All levels', image: performanceFloorImage },
  { id: 'personal', eyebrow: 'Made for you', title: 'Personal Coaching', text: 'One-to-one training built around your goals, movement, schedule and real life.', meta: '60 min · Bespoke', image: coachImage },
]

const facilities = [
  { name: 'Main training floor', detail: 'Premium strength and functional equipment', image: premiumFloorImage, className: 'facility-wide' },
  { name: 'Cardio zone', detail: 'Treadmills, bikes and cross trainers', image: cardioImage },
  { name: 'Free weights', detail: 'Full dumbbell and bench collection', image: freeWeightsImage },
  { name: 'Performance floor', detail: 'Open space for focused training', image: performanceFloorImage, className: 'facility-tall' },
  { name: 'Strength machines', detail: 'Plate-loaded and selectorized equipment', image: strengthFloorImage },
  { name: 'Dumbbell studio', detail: 'Weights for every level and goal', image: dumbbellImage },
]

const schedule = {
  Monday: [['06:00', 'Engine Room', 'Maya', '45 min'], ['08:00', 'Strength Lab', 'Alex', '50 min'], ['17:30', 'Brothers Circuit', 'Darius', '50 min'], ['19:00', 'Mobility Reset', 'Nina', '40 min']],
  Tuesday: [['06:30', 'Strength Lab', 'Darius', '50 min'], ['09:00', 'Mobility Reset', 'Nina', '40 min'], ['18:00', 'Engine Room', 'Maya', '45 min'], ['19:15', 'Boxing Conditioning', 'Alex', '50 min']],
  Wednesday: [['06:00', 'Brothers Circuit', 'Alex', '50 min'], ['08:00', 'Engine Room', 'Maya', '45 min'], ['17:30', 'Strength Lab', 'Darius', '50 min'], ['19:00', 'Mobility Reset', 'Nina', '40 min']],
  Thursday: [['06:30', 'Engine Room', 'Maya', '45 min'], ['09:00', 'Strength Lab', 'Alex', '50 min'], ['18:00', 'Brothers Circuit', 'Darius', '50 min'], ['19:15', 'Boxing Conditioning', 'Alex', '50 min']],
  Friday: [['06:00', 'Strength Lab', 'Darius', '50 min'], ['08:00', 'Mobility Reset', 'Nina', '40 min'], ['17:30', 'Engine Room', 'Maya', '45 min'], ['18:45', 'Brothers Circuit', 'Alex', '50 min']],
}

const plans = [
  { name: 'Foundation', monthly: 169, description: 'Everything you need to build a consistent routine.', features: ['Full gym access', '2 group classes / month', 'Training app', 'Free induction'] },
  { name: 'Brotherhood', monthly: 279, description: 'Our complete training experience. No limits, no excuses.', features: ['Unlimited gym access', 'Unlimited group classes', 'Monthly body scan', '1 guest pass / month'], popular: true },
  { name: 'Performance', monthly: 479, description: 'High-touch coaching for your strongest results.', features: ['Everything in Brotherhood', '2 PT sessions / month', 'Nutrition strategy', 'Priority class booking'] },
]

const faqs = [
  ['Do I need gym experience?', 'Not at all. Every new member gets an induction, and every class can be scaled to your current level.'],
  ['Can I try Brothers Fitness first?', 'Yes. Choose “Claim a free pass” and book one complimentary training day—no card required.'],
  ['Are classes included?', 'The Brotherhood and Performance memberships include unlimited classes. Foundation includes two each month.'],
  ['Can I pause or cancel?', 'Yes. Memberships can be paused for travel or injury, and you can cancel with 30 days’ notice.'],
]

const testimonials = [
  { quote: 'I joined for the equipment. I stayed because people actually know your name and want you to win.', name: 'Marcus T.', detail: 'Member since 2023' },
  { quote: 'The coaches made strength training feel simple. Six months later, I am stronger than I thought possible.', name: 'Elena R.', detail: 'Strength Lab member' },
  { quote: 'It has the energy of a serious gym without the ego. That balance is incredibly rare.', name: 'David K.', detail: 'Performance member' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    dumbbell: <><path d="m6.5 6.5 11 11" /><path d="m21 21-1-1" /><path d="m3 3 1 1" /><path d="m18 22 4-4" /><path d="m2 6 4-4" /><path d="m3 10 7-7" /><path d="m14 21 7-7" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" /><path d="M9 3v15M15 6v15" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.74a16 16 0 0 0 6 6l1.28-1.28a2 2 0 0 1 2.11-.45c.85.3 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" fill="currentColor" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.41M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />,
    up: <><path d="m6 15 6-6 6 6" /><path d="M12 9v12" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Brothers Fitness home">
      <span className="logo-mark"><span>B</span><span>F</span></span>
      <span className="logo-copy"><strong>Brothers</strong><small>Fitness</small></span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProgram, setActiveProgram] = useState('all')
  const [activeDay, setActiveDay] = useState('Monday')
  const [annual, setAnnual] = useState(false)
  const [modal, setModal] = useState(null)
  const [selectedItem, setSelectedItem] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const [testimonial, setTestimonial] = useState(0)
  const [bmi, setBmi] = useState(null)
  const [toast, setToast] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('brothers-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    window.localStorage.setItem('brothers-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 600)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const openModal = (type, item = '') => {
    setSelectedItem(item)
    setSubmitted(false)
    setModal(type)
    setMenuOpen(false)
  }

  const closeModal = () => {
    setModal(null)
    setSubmitted(false)
  }

  const handleLeadSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const calculateBmi = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const weight = Number(data.get('weight'))
    const height = Number(data.get('height')) / 100
    if (!weight || !height) return
    const value = weight / (height * height)
    const category = value < 18.5 ? 'Below range' : value < 25 ? 'Healthy range' : value < 30 ? 'Above range' : 'High range'
    setBmi({ value: value.toFixed(1), category })
  }

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3000)
  }

  const visiblePrograms = activeProgram === 'all' ? programs : programs.filter((program) => program.id === activeProgram)

  return (
    <div id="top" className={`site-shell theme-${theme}`}>
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            {['Programs', 'Schedule', 'Coaching', 'Membership'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
            <button className="nav-mobile-cta" onClick={() => openModal('pass')}>Free pass</button>
          </nav>
          <div className="nav-actions">
            <button className="text-button desktop-only" onClick={() => openModal('login')}>Member login</button>
            <button className="theme-toggle" onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={19} />
            </button>
            <button className="button button-small desktop-only" onClick={() => openModal('pass')}>Claim free pass</button>
            <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} size={24} /></button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <img src={heroImage} alt="Two training partners preparing for a barbell workout" className="hero-image" />
          <div className="hero-shade" /><div className="hero-grain" />
          <div className="container hero-content">
            <p className="kicker light"><span /> Stronger together</p>
            <h1>Built by effort.<br /><em>Bound by strength.</em></h1>
            <p className="hero-intro">Premium training without the ego. Expert coaches, serious equipment and a community that shows up for each other.</p>
            <div className="hero-actions">
              <button className="button button-large" onClick={() => openModal('pass')}>Start with a free pass <Icon name="arrow" /></button>
              <a className="button-link light" href="#programs">Explore training <Icon name="arrow" /></a>
            </div>
            <div className="hero-proof">
              <div><strong>4.9</strong><span>★★★★★</span><small>220+ member reviews</small></div>
              <div><strong>05–23</strong><small>Open every weekday</small></div>
              <div><strong>12+</strong><small>Expert coaches</small></div>
            </div>
          </div>
          <a href="#intro" className="scroll-cue" aria-label="Scroll to learn more"><span>Scroll</span><i /></a>
        </section>

        <section id="intro" className="manifesto section">
          <div className="container">
            <div className="row align-items-end g-5">
              <div className="col-lg-7"><p className="kicker"><span /> Our standard</p><h2>More than a gym.<br />A place to <em>belong.</em></h2></div>
              <div className="col-lg-5 manifesto-copy">
                <p>Brothers Fitness was built on a simple belief: training changes more than your body when you do it with the right people.</p>
                <p>Here, ambition is shared. Coaches know your goals. Members learn your name. Every session moves you forward.</p>
                <a className="button-link" href="#coaching">Meet the brotherhood <Icon name="arrow" /></a>
              </div>
            </div>
          </div>
          <div className="container stats-strip row g-0 mx-auto">
            <div className="col-6 col-lg-3"><strong>2,400<sup>+</sup></strong><span>Active members</span></div>
            <div className="col-6 col-lg-3"><strong>85</strong><span>Weekly classes</span></div>
            <div className="col-6 col-lg-3"><strong>1,200<sup>m²</sup></strong><span>Training space</span></div>
            <div className="col-6 col-lg-3"><strong>7</strong><span>Days a week</span></div>
          </div>
        </section>

        <section className="facilities section">
          <div className="container">
            <div className="section-heading split-heading row align-items-end g-4 g-lg-5">
              <div className="col-lg-7"><p className="kicker"><span /> Inside Brothers</p><h2>Everything you need.<br /><em>Room to move.</em></h2></div>
              <p className="col-lg-5">Purpose-built zones, serious equipment and enough space to train your way without waiting around.</p>
            </div>
            <div className="facility-grid">
              {facilities.map((facility, index) => (
                <figure className={facility.className || ''} key={facility.name}>
                  <img src={facility.image} alt={`${facility.name} at Brothers Fitness`} />
                  <div className="facility-shade" />
                  <figcaption>
                    <span>0{index + 1}</span>
                    <div><strong>{facility.name}</strong><small>{facility.detail}</small></div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="programs" className="programs section dark-section">
          <div className="container">
            <div className="section-heading split-heading row align-items-end g-4 g-lg-5">
              <div className="col-lg-7"><p className="kicker light"><span /> Find your training</p><h2>One goal. Many ways<br />to <em>get there.</em></h2></div>
              <p className="col-lg-5">Whether you are lifting your first barbell or chasing a personal best, there is a place for you here.</p>
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Filter programs">
              {[['all', 'All training'], ['strength', 'Strength'], ['conditioning', 'Conditioning'], ['group', 'Group'], ['personal', 'Personal']].map(([id, label]) => <button key={id} className={activeProgram === id ? 'active' : ''} onClick={() => setActiveProgram(id)}>{label}</button>)}
            </div>
            <div className={`program-grid row g-0 ${visiblePrograms.length === 1 ? 'single' : ''}`}>
              {visiblePrograms.map((program, index) => (
                <article className={`program-card ${visiblePrograms.length === 1 ? 'col-12 col-lg-6' : 'col-12 col-sm-6 col-xl-3'}`} key={program.id}>
                  <img src={program.image} alt="" /><div className="program-overlay" /><span className="card-number">0{index + 1}</span>
                  <div className="program-content">
                    <p>{program.eyebrow}</p><h3>{program.title}</h3>
                    <div className="program-reveal">
                      <span>{program.text}</span><small><Icon name="clock" size={16} /> {program.meta}</small>
                      <button onClick={() => openModal('class', program.title)}>View program <Icon name="arrow" size={18} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="schedule" className="schedule section">
          <div className="container">
            <div className="section-heading split-heading row align-items-end g-4 g-lg-5">
              <div className="col-lg-7"><p className="kicker"><span /> This week</p><h2>Make time for<br /><em>yourself.</em></h2></div>
              <p className="col-lg-5">Book a class, show up and let our coaches handle the rest. New sessions are released every Sunday.</p>
            </div>
            <div className="day-tabs" role="tablist" aria-label="Choose schedule day">
              {Object.keys(schedule).map((day, index) => <button key={day} onClick={() => setActiveDay(day)} className={activeDay === day ? 'active' : ''}><span>{day.slice(0, 3)}</span><small>{22 + index}</small></button>)}
            </div>
            <div className="schedule-list">
              {schedule[activeDay].map(([time, name, coach, duration]) => (
                <div className="schedule-row" key={`${time}-${name}`}>
                  <time>{time}</time><div className="class-name"><span>{name}</span><small>with {coach}</small></div>
                  <div className="class-meta"><Icon name="clock" size={17} /> {duration}</div><div className="class-meta spots"><Icon name="users" size={17} /> {Number(time.replace(':', '')) % 7 + 2} spots</div>
                  <button className="outline-button" onClick={() => openModal('booking', `${activeDay} · ${time} · ${name}`)}>Book class</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="coaching" className="coaching">
          <div className="coach-image-wrap"><img src={coachImage} alt="Brothers Fitness personal trainer in the gym" /><div className="floating-badge"><Icon name="dumbbell" size={28} /><span><strong>12+</strong> certified coaches</span></div></div>
          <div className="coach-copy">
            <p className="kicker light"><span /> Personal coaching</p><h2>Your goals.<br />Our <em>game plan.</em></h2>
            <p>Good coaching is personal. We assess where you are, understand where you want to go, and build a clear path between the two.</p>
            <ul><li><Icon name="check" /> Movement and strength assessment</li><li><Icon name="check" /> Training plan built around your life</li><li><Icon name="check" /> Nutrition and recovery guidance</li><li><Icon name="check" /> Progress reviews that keep you moving</li></ul>
            <button className="button button-large" onClick={() => openModal('consultation')}>Book a consultation <Icon name="arrow" /></button>
          </div>
        </section>

        <section className="tools section">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6"><p className="kicker"><span /> Know your starting point</p><h2>A number is not your story.<br />It is just <em>data.</em></h2><p className="tools-intro">Use this quick BMI check as one small reference point, then talk to a coach for a useful, human assessment.</p></div>
              <div className="col-lg-6">
                <form className="bmi-card" onSubmit={calculateBmi}>
                  <div className="bmi-title"><span>Quick BMI check</span><small>Metric units</small></div>
                  <label>Height <span>cm</span><input name="height" type="number" min="100" max="250" placeholder="178" required /></label>
                  <label>Weight <span>kg</span><input name="weight" type="number" min="30" max="300" placeholder="82" required /></label>
                  <button className="button" type="submit">Calculate <Icon name="arrow" /></button>
                  {bmi && <div className="bmi-result" aria-live="polite"><strong>{bmi.value}</strong><span>{bmi.category}<small>BMI is a screening tool, not a diagnosis.</small></span></div>}
                </form>
              </div>
            </div>
          </div>
        </section>

        <section id="membership" className="membership section">
          <div className="container">
            <div className="section-heading centered"><p className="kicker"><span /> Membership</p><h2>Invest in your<br /><em>strongest self.</em></h2><p>Simple memberships. No joining fee. No hidden surprises.</p></div>
            <div className="billing-toggle"><button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button><button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual <span>Save 15%</span></button></div>
            <div className="pricing-grid row g-3 align-items-stretch">
              {plans.map((plan) => {
                const price = annual ? Math.round(plan.monthly * 0.85) : plan.monthly
                return <div className="col-12 col-lg-4 d-flex" key={plan.name}>
                  <article className={`${plan.popular ? 'price-card featured' : 'price-card'} w-100`}>
                    {plan.popular && <span className="popular-tag">Most popular</span>}<p>{plan.name}</p><div className="price"><strong>{price}</strong><sup>RON</sup><span>/ month</span></div><small>{annual ? 'Billed annually' : 'Rolling monthly membership'}</small>
                    <p className="plan-description">{plan.description}</p><ul>{plan.features.map((feature) => <li key={feature}><Icon name="check" size={18} /> {feature}</li>)}</ul>
                    <button className={plan.popular ? 'button' : 'outline-button dark'} onClick={() => openModal('membership', `${plan.name} · ${price} RON/month`)}>Choose {plan.name}</button>
                  </article>
                </div>
              })}
            </div>
          </div>
        </section>

        <section className="testimonials dark-section section">
          <div className="container">
            <div className="testimonial-grid row align-items-end g-5">
              <div className="col-lg-5"><p className="kicker light"><span /> Real members</p><h2>Strength you<br /><em>can feel.</em></h2><div className="testimonial-controls"><button onClick={() => setTestimonial((testimonial + testimonials.length - 1) % testimonials.length)} aria-label="Previous testimonial">←</button><span>{testimonial + 1} / {testimonials.length}</span><button onClick={() => setTestimonial((testimonial + 1) % testimonials.length)} aria-label="Next testimonial">→</button></div></div>
              <blockquote className="col-lg-7"><div className="quote-mark">“</div><p>{testimonials[testimonial].quote}</p><footer><strong>{testimonials[testimonial].name}</strong><span>{testimonials[testimonial].detail}</span></footer></blockquote>
            </div>
          </div>
        </section>

        <section className="faq section">
          <div className="container">
            <div className="faq-grid row g-5">
              <div className="col-lg-5"><p className="kicker"><span /> Good to know</p><h2>Questions,<br /><em>answered.</em></h2><p>Still curious? Call us and a real human will help.</p><a href="tel:+40123456789" className="button-link"><Icon name="phone" /> +40 123 456 789</a></div>
              <div className="accordion col-lg-7">
                {faqs.map(([question, answer], index) => <div className={faqOpen === index ? 'faq-item open' : 'faq-item'} key={question}><button onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} aria-expanded={faqOpen === index}><span>0{index + 1}</span>{question}<i>{faqOpen === index ? '−' : '+'}</i></button><div className="faq-answer"><p>{answer}</p></div></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <img src={classImage} alt="" /><div className="final-overlay" />
          <div className="container final-content"><p className="kicker light"><span /> Your first move</p><h2>Come as you are.<br /><em>Leave stronger.</em></h2><p>One free day. Full access. Zero pressure.</p><button className="button button-large" onClick={() => openModal('pass')}>Claim your free pass <Icon name="arrow" /></button></div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid row g-5">
            <div className="footer-brand col-12 col-md-6 col-lg-4"><Logo /><p>Built by effort.<br />Bound by strength.</p><a href="https://instagram.com" target="_blank" rel="noreferrer"><Icon name="instagram" /> @brothersfitness</a></div>
            <div className="col-6 col-md-3 col-lg-2"><h3>Explore</h3><a href="#programs">Programs</a><a href="#schedule">Class schedule</a><a href="#coaching">Personal training</a><a href="#membership">Memberships</a></div>
            <div className="col-6 col-md-3 col-lg-3"><h3>Visit</h3><p>24 Victory Street<br />Bucharest, Romania</p><a href="#top"><Icon name="map" size={17} /> Get directions</a></div>
            <div className="col-12 col-md-6 col-lg-3"><h3>Hours</h3><p>Mon–Fri <span>05:00–23:00</span><br />Sat–Sun <span>07:00–21:00</span></p><button onClick={() => openModal('pass')}>Try us free <Icon name="arrow" size={17} /></button></div>
          </div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Brothers Fitness</span><span>Privacy · Terms · House rules</span><button onClick={() => showToast('Accessibility mode is always on.')}>Accessibility</button></div>
      </footer>

      {modal && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeModal()}>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={closeModal} aria-label="Close dialog"><Icon name="close" /></button>
          {!submitted ? <>
            <p className="kicker"><span /> Brothers Fitness</p>
            <h2 id="modal-title">{modal === 'login' ? 'Welcome back.' : modal === 'booking' ? 'Book your spot.' : modal === 'membership' ? 'Start your membership.' : modal === 'consultation' ? 'Meet your coach.' : modal === 'class' ? 'Explore the program.' : 'Your free day starts here.'}</h2>
            {selectedItem && <div className="selected-item"><Icon name={modal === 'booking' ? 'calendar' : 'dumbbell'} /> {selectedItem}</div>}
            {modal === 'class' ? <div className="class-modal-copy"><p>Experience a focused, coach-led session built to meet you at your level and move you forward.</p><ul><li><Icon name="check" /> Expert coaching</li><li><Icon name="check" /> Scalable for your level</li><li><Icon name="check" /> All equipment provided</li></ul><button className="button" onClick={() => openModal('pass', selectedItem)}>Try this program free <Icon name="arrow" /></button></div> :
              <form className="lead-form" onSubmit={handleLeadSubmit}>
                {modal !== 'login' && <label>Full name<input type="text" placeholder="Your name" required /></label>}<label>Email address<input type="email" placeholder="you@example.com" required /></label>{modal === 'login' && <label>Password<input type="password" placeholder="Your password" required /></label>}
                {['pass', 'consultation', 'membership'].includes(modal) && <label>Phone number<input type="tel" placeholder="+40 700 000 000" required /></label>}{modal === 'pass' && <label>Primary goal<select defaultValue=""><option value="" disabled>Choose your goal</option><option>Build strength</option><option>Lose body fat</option><option>Improve fitness</option><option>Feel better</option></select></label>}
                <button className="button button-large" type="submit">{modal === 'login' ? 'Sign in' : modal === 'booking' ? 'Confirm booking' : modal === 'membership' ? 'Continue' : 'Send request'} <Icon name="arrow" /></button><small>By continuing, you agree to our terms and privacy policy.</small>
              </form>}
          </> : <div className="success-state"><div><Icon name="check" size={34} /></div><h2>{modal === 'login' ? 'Signed in.' : 'You are all set.'}</h2><p>{modal === 'booking' ? 'Your class is reserved. We sent the details to your inbox.' : modal === 'login' ? 'Welcome back to Brothers Fitness.' : 'Thanks! Our team will contact you shortly with the next step.'}</p><button className="outline-button dark" onClick={closeModal}>Close</button></div>}
        </div>
      </div>}

      {toast && <div className="toast" role="status"><Icon name="check" /> {toast}</div>}
      <button className={`back-to-top ${showBackToTop ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" title="Back to top">
        <Icon name="up" size={21} />
        <span>Top</span>
      </button>
    </div>
  )
}

export default App
