import { useEffect, useMemo, useState } from 'react'
import './App.css'

const brandOptions = [
  {
    name: 'Mercedes',
    models: [
      { name: 'C63s', years: ['2024'] },
      { name: 'CLA 45', years: ['2024'] },
      { name: 'Gle 63s', years: ['2024'] },
      { name: 'Glc 63s', years: ['2024'] },
    ],
  },
]

const kits = [
  {
    brand: 'BMW',
    model: 'M4 G82',
    year: '2024',
    name: 'M4 G82 Aero Kit',
    price: '₪ 8,400',
    rating: '★★★★★',
    fitment: 'מתאים ל־BMW M4 G82',
    description:
      'ערכת M4 G82 כוללת פגוש קדמי חדש, ספויילר אחורי, כנפוני צד ושדרוג אווירודינמי עם גימור קרבוני מעודכן.',
    features: [
      'פגוש קדמי מודרני',
      'ספויילר אחורי מותאם',
      'כנפוני צד אווירודינמיים',
      'גימור קרבוני איכותי',
    ],
    images: [
      '/77d1ccdff972d4a7ae3ccd4fa33c09b3.jpg',
      '/d6cbd130078beb549f7c1ac5580f571a.png',
      '/ddba65081396e21c22983b5326edac8f.png',
      '/f35f38f7b9e84ca1d413076c7805428d.png',
    ],
    image: '/77d1ccdff972d4a7ae3ccd4fa33c09b3.jpg',
  },
  {
    brand: 'Mercedes',
    model: 'CLE 53',
    year: '2024',
    name: 'CLE 53 Front Kit',
    price: '₪ 7,900',
    rating: '★★★★★',
    fitment: 'מתאים ל־Mercedes CLE 53',
    image:
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    brand: 'Mercedes',
    model: 'C63s',
    year: '2024',
    name: 'C63s Carbon Kit',
    price: '₪ 8,200',
    rating: '★★★★★',
    fitment: 'מתאים ל־Mercedes C63s',
    image:
      'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=80',
  },
]

const reviews = [
  { title: 'ערכת גוף מדויקת', text: 'הספוילר והפגוש התחברו בפנים ונראה שהם יצאו מהמפעל.', author: 'יוסי, תל אביב' },
  { title: 'LED היגוי מושלם', text: 'ההגה עם תאורת LED הפך כל נהיגה בלילה לחריגה ומרשימה.', author: 'נועה, חיפה' },
  { title: 'Forged איכותית', text: 'החלקים forged נראים חזקים ובנויים לעמידות כבישית.', author: 'רועי, ירושלים' },
  { title: 'Custom שונה', text: 'קיבלתי קיט מותאם אישית שלא דומה לשום גוף סטנדרטי.', author: 'דני, ראשון לציון' },
  { title: 'ספוילר מוביל', text: 'הספוילר האחורי יושב נכון ומשפר את תחושת היציבות.', author: 'עמית, בני ברק' },
  { title: 'פגוש קדמי חד', text: 'הפגוש נתן לרכב קו תוקפני וכל החזית נראית רצינית.', author: 'מור, הרצליה' },
  { title: 'התקנה מקצועית', text: 'הטכנאים שמרו על ניקיון ודיוק לאורך כל תהליך ההתקנה.', author: 'שלומי, קרית שמונה' },
  { title: 'אבזור LED מעולה', text: 'ה‑LED בהגה והסמלים הפכו את תא הנהיגה לקלאסה ספורטיבית.', author: 'ליאור, חולון' },
  { title: 'קיט גוף מרשים', text: 'הערכה כיסתה את הכנפונים והפגושים בצורה מושלמת.', author: 'גיל, גבעתיים' },
  { title: 'נראות גבוהה', text: 'המערכת גורמת לרכב להיראות יקר יותר ופחות סטנדרטי.', author: 'אור, תל אביב' },
  { title: 'פורג׳ד חזק', text: 'החלקים forged נשמעים טוב ומרגישים בקשיחות משמעותית.', author: 'תמר, פתח תקווה' },
  { title: 'יציבות איירודינמית', text: 'הספוילר והכנפונים ממש מרגישים במנהרת רוח.', author: 'אביגדור, אשדוד' },
  { title: 'גוף חזק', text: 'הקיט מתאים לכל פנייה ומעניק תחושת שבטיחות.', author: 'רן, באר שבע' },
  { title: 'אין חיבורים רופפים', text: 'החלקים מחוברים באופן יציב ובלי רעשים מיותרים.', author: 'יעל, גבעתיים' },
  { title: 'מראה מודרני', text: 'כל הפגושים והכנפונים נותנים לנסיעה נוכחות אחרת.', author: 'בר, תל אביב' },
  { title: 'LED פנימי מרשים', text: 'ההגה עם תאורת ה‑LED מראה מקצועיות גם בתוך הרכב.', author: 'רז, לוד' },
  { title: 'שילוב ספורטיבי', text: 'הקיט והספוילר יוצרים חבילה ספורטיבית אחת.', author: 'עדו, כפר סבא' },
  { title: 'פגוש חלק', text: 'הפגוש הקדמי והאחורי דומים לספורט חדש.', author: 'דידי, ירושלים' },
  { title: 'טווח ראות משופר', text: 'ה‑LED שולל ביורק משפיע על תחושת בטיחות ביום ובלילה.', author: 'מיכאל, נתניה' },
  { title: 'מראה דומיננטי', text: 'הקיט נותן לאוטו לוק שתופס את העין.', author: 'רותם, קרית אונו' },
  { title: 'הרגשה קשיחה', text: 'החלקים מורגשים חזקים ונראים כבישים.', author: 'אלון, רמת גן' },
  { title: 'שירות מקצועי', text: 'התהליך היה חלק והכל הוסבר לפני ההתקנה.', author: 'עינב, לוד' },
  { title: 'בדיקות איכות', text: 'הקיט עשה רושם של מוצר שעבר בדיקות ונמצא טוב.', author: 'שי, ראשון לציון' },
  { title: 'ייצור מותאם', text: 'הקיט התאמן לרכב שלי והרגיש לא אמין בכלל.', author: 'פנינה, ירושלים' },
  { title: 'עיצוב חד', text: 'הספוילר והכנפונים מעניקים תחושת מהירות גם בחנייה.', author: 'ציון, קרית שמונה' },
  { title: 'פונוית מדויקת', text: 'כל חיבור והתקן מרגיש מושלם ללא בולטות.', author: 'מנשה, אשקלון' },
  { title: 'קיט מותאם אישית', text: 'לקחתי קיט custom בדיוק לפי הרכב שלי.', author: 'מיכל, תל אביב' },
  { title: 'יציבות בכביש', text: 'הספוילר והכנפונים שיפרו את אחיזת הכביש.', author: 'מתי, גבעתיים' },
  { title: 'הגה מדויק', text: 'ההגה עם LED נותן לי תחושת שליטה טובה יותר.', author: 'גדי, נתניה' },
  { title: 'ספוילר אלגנטי', text: 'הספוילר מסיים את המראה בצורה נקייה ואיכותית.', author: 'עדי, חיפה' },
  { title: 'התוצאה מדברת', text: 'כל מי שמביט שואל איפה עשיתי את השדרוג.', author: 'דני, באר שבע' },
  { title: 'פגוש מרשים', text: 'החזית קיבלה נוכחות חדשה ומדויקת.', author: 'אביב, פתח תקווה' },
  { title: 'הגה נוח', text: 'ה‑LED בהגה משדר יוקרה ומתוחכמות.', author: 'רונן, אשדוד' },
  { title: 'חומר איכותי', text: 'המשטח של חלקי הגוף משדר איכות גבוהה.', author: 'רחל, ירושלים' },
  { title: 'Forged בולט', text: 'החלקים forged נראים במיוחד ומחזיקים בכבישים.', author: 'שלמה, קרית שמונה' },
  { title: 'Custom ייחודי', text: 'השדרוג נראה כמו יצירת אומנות פרטית.', author: 'ירון, אשקלון' },
  { title: 'מראה ספורטיבי', text: 'כל הקווים החדשים מעלים את התדמית של הרכב.', author: 'ליבי, כפר סבא' },
  { title: 'קונספט חדש', text: 'העיצוב עושה את הרכב לנוכחות על הכביש.', author: 'סיון, לוד' },
  { title: 'נראות בלעדית', text: 'אין שניים לזה בחנייה עם הספוילר הזה.', author: 'אריה, גבעתיים' },
  { title: 'קשיחות גבוהה', text: 'ההתקנה עמידה ולא נראית שבירה.', author: 'משה, תל אביב' },
  { title: 'עבודה חלקה', text: 'הצוות סגר הכל טוב וסיים בזמן.', author: 'יוליה, חולון' },
  { title: 'מראה מדויק', text: 'הקיט יושב בדיוק לפי קווי הרכב שלי.', author: 'ידידיה, ראשון לציון' },
  { title: 'מראה בלעדי', text: 'הספוילר והפגוש יוצרים נוכחות ראשונה חזקה.', author: 'רונה, נתניה' },
  { title: 'תחושת כביש טובה', text: 'החלקים משפיעים על תחושת הנהיגה במהירות.', author: 'אופק, באר שבע' },
  { title: 'LED פנימי מדויק', text: 'ההגה משנה את התחושה בתא הנהיגה.', author: 'נוי, פתח תקווה' },
  { title: 'מערכת גוף מלאה', text: 'כל קיט כולל ספוילר, כנפונים ופגוש קדמי מדויק.', author: 'גרי, גבעתיים' },
  { title: 'סגנון ייחודי', text: 'הקיט נותן לרכב האישיות שלו.', author: 'אמיר, רמת גן' },
  { title: 'איירודינמיקה טובה', text: 'הספוילרים משפרים את תחושת היציבות בכביש מהיר.', author: 'אבא, חיפה' },
  { title: 'קיט איכותי', text: 'הגרסה החדשה של הגוף נראית מושלמת.', author: 'רבקה, אשדוד' },
  { title: 'מקצועיות מלאה', text: 'הקיט נראה כאילו יוצר במיוחד עבורי.', author: 'עתוש, כפר סבא' }
];

const galleryImages = [
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
  '/ChatGPT Image Jul 6, 2026, 01_34_31 AM.png',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState('Mercedes')
  const [selectedModel, setSelectedModel] = useState('C63s')
  const [selectedYear, setSelectedYear] = useState('2024')
  const [selectedDetailKit, setSelectedDetailKit] = useState(null)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [selectedKitImageIndex, setSelectedKitImageIndex] = useState(0)

  const activeBrand = useMemo(
    () => brandOptions.find((brand) => brand.name === selectedBrand) ?? brandOptions[0],
    [selectedBrand],
  )

  const modelOptions = activeBrand.models
  const yearOptions = modelOptions.find((model) => model.name === selectedModel)?.years ?? []

  const filteredKits = kits.filter(
    (kit) =>
      kit.brand === selectedBrand && kit.model === selectedModel && kit.year === selectedYear,
  )

  const selectedKit = filteredKits[0]
  const detailKit = selectedDetailKit ?? selectedKit
  const selectedKitImage = detailKit?.images?.[selectedKitImageIndex] ?? detailKit?.image

  const heroTopImage = '/bmw-before-after.png'

  const visibleReviews = showAllReviews ? reviews : reviews.slice(0, 15)
  const hiddenCount = Math.max(0, reviews.length - 15)

  useEffect(() => {
    setSelectedKitImageIndex(0)
  }, [selectedBrand, selectedModel, selectedYear, selectedDetailKit])

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home">
            <span className="brand-mark">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <polygon points="32 4 60 18 60 46 32 60 4 46 4 18" fill="#d4af37" opacity="0.15" />
                <polygon points="32 10 54 20 54 44 32 54 10 44 10 20" fill="none" stroke="#d4af37" strokeWidth="4" />
                <path d="M22 44 L28 24 L36 44 L30 44 L28 36 L26 44 Z" fill="#d4af37" />
              </svg>
            </span>
            <span>Alpha Kits</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="פתח תפריט"
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home">בית</a>
          <a href="#before-after">לפני / אחרי</a>
          <a href="#gallery">גלריה</a>
          <a href="#reviews">ביקורות</a>
          <a href="#contact">צור קשר</a>
        </nav>
      </header>

      <main>
        {!selectedDetailKit && (
          <>
            <section id="home" className="hero-section" style={{ backgroundImage: "url('/ChatGPT Image Jul 6, 2026, 12_00_55 AM.png')" }}>
              <div className="hero-overlay" />

              <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow">ערכות גוף פרימיום</p>
              <h1>שדרגו את הסגנון עם קיטים, ספוילרים ו־LED מותאמים</h1>
              <p className="hero-text">
                ערכות גוף מותאמות אישית, הגאים עם תאורת LED, ספוילרים forged וקיטים
                custom שמגבירים נוכחות בכל כביש.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#shop">
                  התחל שדרוג גוף
                </a>
                <a className="btn btn-secondary" href="#reviews">
                  קרא ביקורות
                </a>
              </div>
            </div>

            <div className="hero-card">
              {heroTopImage && (
                <div className="hero-model-photo">
                  <img
                    src={heroTopImage}
                    alt="Mercedes CLE 53 Front Kit"
                  />
                </div>
              )}

              <h2>בחר את הרכב שלך</h2>
              <label>
                <span>בחר מותג</span>
                <select value={selectedBrand} onChange={(event) => setSelectedBrand(event.target.value)}>
                  <option value="Mercedes">Mercedes</option>
                </select>
              </label>
              <label>
                <span>בחר דגם</span>
                <select value={selectedModel} onChange={(event) => setSelectedModel(event.target.value)}>
                  <option value="C63s">C63s</option>
                  <option value="CLA 45">CLA 45</option>
                  <option value="Gle 63s">Gle 63s</option>
                  <option value="Glc 63s">Glc 63s</option>
                </select>
              </label>
              <label>
                <span>בחר שנה</span>
                <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)}>
                  {yearOptions.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </section>

        </>
        )}

        {selectedDetailKit ? (
          <section id="kit-details" className="kit-details-section">
            <button
              type="button"
              className="btn btn-secondary back-btn"
              onClick={() => setSelectedDetailKit(null)}
            >
              חזור לחנות
            </button>
            <div className="kit-details-image">
              <img src={selectedKitImage} alt={detailKit.name} />
              <div className="kit-thumbnails">
                {detailKit.images?.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={`kit-thumb ${index === selectedKitImageIndex ? 'active' : ''}`}
                    onClick={() => setSelectedKitImageIndex(index)}
                  >
                    <img src={src} alt={`${detailKit.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="kit-details-copy">
              <p className="eyebrow">ערכת גוף</p>
              <h2>{detailKit.name}</h2>
              <p>{detailKit.description}</p>
              <ul>
                {detailKit.features?.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="price-row kit-price-row">
                <span className="price">{detailKit.price}</span>
                <button type="button" className="btn btn-primary">
                  רכש ערכה
                </button>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section id="before-after" className="showcase-section">
          <div className="before-after-panel">
            <div className="before-after-frame">
              <figure className="before-after-card">
                <img
                  className="comparison-photo"
                  src="/ChatGPT Image Jul 5, 2026, 11_26_11 PM.png"
                  alt="רכב אחרי שדרוג"
                />
                <figcaption className="before-after-caption">אחרי</figcaption>
              </figure>
            </div>
          </div>

          <div className="showcase-copy">
            <p className="eyebrow">לפני / אחרי</p>
            <h2>תמורה חזותית ואווירודינמית עם ערכת גוף מושלמת.</h2>
            <p>
              ערכות גוף שלנו משדרגות את המראה, משפרות זרימת אוויר ומעניקות
              תחושת מכונית מותאמת אישית לכל נגיעה ולכל קו.
            </p>
            <ul>
              <li>פיתוח מדויק להתאמה מושלמת</li>
              <li>חומרים קלים ועמידים</li>
              <li>תמיכה בהתקנה ובגימור מקצועי</li>
            </ul>
          </div>
        </section>

        <section id="gallery" className="gallery-section">
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div key={image} className={`gallery-card ${index === 0 ? 'wide' : ''}`}>
                <img
                  src={image}
                  alt={`התקנת ערכת גוף או ספוילר ${index + 1}`}
                  className={
                    image === '/ChatGPT Image Jul 6, 2026, 01_34_31 AM.png' ? 'gallery-image-clear' : ''
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section id="reviews" className="reviews-section">
          <div className="section-heading">
            <p className="eyebrow">ביקורות לקוחות</p>
            <h2>לקוחות שממליצים על השדרוג של ערכת הגוף שלהם.</h2>
          </div>
          <div className="review-grid">
            {visibleReviews.map((review) => (
              <article key={review.author} className="review-card">
                <div className="stars">★★★★★</div>
                <h3>{review.title}</h3>
                <p>{review.text}</p>
                <span>{review.author}</span>
              </article>
            ))}

            {!showAllReviews && hiddenCount > 0 && (
              <article className="review-card review-stack-card">
                <div className="stars">★★★★★</div>
                <h3>עוד {hiddenCount} ביקורות</h3>
                <p>לחצו כאן כדי לראות את כל הביקורות הנוספות.</p>
                <button
                  type="button"
                  className="review-toggle-btn"
                  onClick={() => setShowAllReviews(true)}
                >
                  הצג את כל הביקורות
                </button>
              </article>
            )}
          </div>

          {reviews.length > 15 && !showAllReviews && (
            <button
              type="button"
              className="review-toggle-btn review-toggle-btn-inline"
              onClick={() => setShowAllReviews(true)}
            >
              הצג את כל הביקורות
            </button>
          )}

          {showAllReviews && reviews.length > 15 && (
            <button
              type="button"
              className="review-toggle-btn review-toggle-btn-inline"
              onClick={() => setShowAllReviews(false)}
            >
              הצג פחות ביקורות
            </button>
          )}
        </section>
          </>
        )}
      </main>

      <a className="whatsapp-btn" href="https://wa.me/972501112233" target="_blank" rel="noreferrer">
        צריכים עזרה? דברו איתנו בוואטסאפ
      </a>

      <footer id="contact" className="footer">
        <div>
          <h2>Alpha Kits</h2>
          <p>משדרגים bodykits, spoilers, LED והגאים forged.</p>
        </div>
        <a className="btn btn-primary" href="mailto:hello@alphakits.com">
          צור קשר
        </a>
      </footer>
    </div>
  )
}

export default App
