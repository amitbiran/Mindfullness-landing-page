import { useState } from 'react'
import { whatsappNumber, whatsappUrl } from './content/siteContent'

const workshopDate = '18 בינואר 2027'
const workshopTime = '19:00–22:00'
const workshopAddress = 'הבנים 21ב׳, נס ציונה'
const register = whatsappUrl(`היי עמית, אשמח להצטרף לסדנת ״לצאת מהאוטומט״ ב־${workshopDate} בשעות ${workshopTime} בבית של דנה, ${workshopAddress}.`)
const question = whatsappUrl('היי עמית, יש לי שאלה לגבי סדנת ״לצאת מהאוטומט״.')
const event = [
  { icon: 'calendar', value: workshopDate, note: 'יום שני' },
  { icon: 'pin', value: 'הבית של דנה', note: workshopAddress },
  { icon: 'clock', value: <bdi dir="ltr">{workshopTime}</bdi>, note: 'שלוש שעות' },
  { icon: 'heart', value: 'דאנה', note: 'נתינה לפי בחירה' },
] as const

const moments = [
  'שוב הרמת את הקול על הילדים בבוקר.',
  'שוב אמרת כן כשאין לך זמן.',
  'השיחה הזאת מחכה כבר שבועיים.',
  'שוב דילגת על ארוחת הצהריים.',
  'יום שלם עבר בלי הפסקה.',
  'ידעת מה לעשות, ושוב דחית למחר.',
]

const practices = [
  'לזהות את הדפוס האוטומטי שמנהל אותך, לפני שהוא מחליט בשבילך',
  'תרגול מעשי לשינוי מצב תודעתי, דרך הגוף והפוקוס',
  'להבין איך פחד וכעס משפיעים על ההחלטות שלך',
  'לבחור איך להגיב, גם כשהמציאות מאתגרת',
]

const symbols = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1.15" fill="currentColor" stroke="none"/></>,
  mail: <><rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2"/></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></>,
  clock: <><circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/></>,
  heart: <path d="M12 21S2 14.5 2 8.7C2 3.1 8.5 1.3 12 6c3.5-4.7 10-2.9 10 2.7C22 14.5 12 21 12 21Z"/>,
  down: <path d="M12 3v17m-7-7 7 7 7-7"/>,
  left: <path d="M21 12H3m7-7-7 7 7 7"/>,
  chat: <><path d="M5 18a9.5 9.5 0 1 1 3.4 2.5L3 22Z"/><path d="M8 8.2c0 3.5 4.3 7.8 7.8 7.8l1-2-2.6-1.3-1.1 1a8.7 8.7 0 0 1-3-3l1-1.1L10 7Z"/></>,
}
function Icon({ name }: { name: keyof typeof symbols }) {
  return <svg aria-hidden="true" width="24" height="24" fill="none" viewBox="0 0 24 24"
    stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{symbols[name]}</svg>
}

function ContactLinks() {
  return <nav className="social" aria-label="דרכים נוספות ליצירת קשר">
    <a href="https://www.instagram.com/amitbiran.mind/" aria-label="@amitbiran.mind באינסטגרם" target="_blank" aria-describedby="new-tab" rel="noreferrer">
      <Icon name="instagram"/><span dir="ltr">@amitbiran.mind</span>
    </a>
    <a href="mailto:amit.biran.mind@gmail.com">
      <Icon name="mail"/><span dir="ltr">amit.biran.mind@gmail.com</span>
    </a>
  </nav>
}

type Hero = 'horizon' | 'wash' | 'portrait' | 'sunrise' | 'compare'

export default function App({ hero = 'sunrise' }: { hero?: Hero }) {
  const [showSunrise, setShowSunrise] = useState(hero === 'sunrise' || hero === 'compare')
  const layout = hero === 'compare' || hero === 'sunrise' ? 'wash' : hero
  return <>
    <header className="wrap top">
      <a href="/" aria-label="חזרה לעמוד הבית של עמית בירן">
        <img className="logo" src="/brand/amit-biran.webp" alt="עמית בירן — ליווי אישי, הרצאות וסדנאות" width="1893" height="831"/>
      </a>
      <a className="contact" href={question} target="_blank" aria-describedby="new-tab" rel="noreferrer"><Icon name="chat"/>שאלה לעמית</a>
    </header>
    {hero === 'compare' && (
      <div className="comparison" role="group" aria-label="השוואת עיצוב הפתיחה">
        <button type="button" aria-pressed={!showSunrise} onClick={() => setShowSunrise(false)}>גלים בלבד</button>
        <button type="button" aria-pressed={showSunrise} onClick={() => setShowSunrise(true)}>עם שמש וציפורים</button>
      </div>
    )}
    <main id="content" tabIndex={-1}>
      <section className={`hero ${layout}`} aria-labelledby="title">
        {hero === 'portrait' && <img className="hero-portrait" src="/amit-portrait.png" width="1121" height="1403" alt="עמית בירן"/>}
        {showSunrise && <img className="sunrise" src="/brand/sunrise.webp" alt="" width="960" height="640"/>}
        <img className="waves" src="/brand/waves.webp" alt="" width="889" height="514"/>
        <div className="wrap">
          <p className="eyebrow">סדנת זן ומיינדפולנס להכוונת התודעה</p>
          <h1 id="title">לצאת מהאוטומט</h1>
          <p className="hook">כמה זמן עוד תמשיך כאילו הכול כרגיל,<br/> כשעמוק בפנים אתה יודע שמשהו חייב להשתנות?</p>
          <p className="group-note">שלוש שעות בקבוצה קטנה ואינטימית</p>
          <div className="actions">
            <a className="button" href="#join">לפרטים ולהרשמה <Icon name="left"/></a>
            <a className="more" href="#practice">מה נתרגל? <Icon name="down"/></a>
          </div>
        </div>
      </section>

      <aside className="facts" aria-label="פרטי המפגש">
        <ul className="wrap">
          {event.map(({ icon, value, note }) => <li key={icon}><Icon name={icon}/>
            <div><strong>{value}</strong><span>{note}</span></div></li>)}
        </ul>
      </aside>

      <section className="wrap block pains" aria-labelledby="moments">
        <h2 id="moments">מכיר את זה?</h2>
        <ul className="moments">
          {moments.map(moment => <li key={moment}>{moment}</li>)}
        </ul>
        <p>מה קורה ברגע שבין מה שהתכוונת לעשות לבין מה שעשית בפועל?</p>
      </section>

      <section className="practice block" id="practice" tabIndex={-1}>
        <div className="wrap split">
          <div>
            <h2>בסדנה נתרגל:</h2>
            <ol>{practices.map((point, i) => <li key={point}><span aria-hidden="true">0{i+1}</span>{point}</li>)}</ol>
            <p className="practice-note">בסיום הסדנה תקבל כלים פשוטים להמשך תרגול בבית.</p>
          </div>
          <img className="room" src="/mindfulness-workshop-room.png" width="1599" height="899" alt="כריות ישיבה מסודרות לתרגול קבוצתי בחדר הסדנה" loading="lazy"/>
        </div>
      </section>

      <section className="audience">
        <div className="wrap block split">
          <h2>למי הסדנה מתאימה?</h2>
          <div>
            <ul>
              <li>למי שמרגיש שהימים שלו עוברים על אוטומט.</li>
              <li>למי שיודע מה הוא רוצה לשנות, אבל חוזר לאותם הרגלים.</li>
              <li>למי שרק בדיעבד מבין איך היה רוצה להגיב.</li>
              <li>ולמי שרוצה לעצור לכמה שעות, לתרגל ולהקשיב לעצמו.</li>
            </ul>
            <strong>אין צורך בניסיון קודם במיינדפולנס או במדיטציה.</strong>
          </div>
        </div>
      </section>

      <section className="wrap block host">
        <img src="/amit-portrait.png" alt="עמית בירן" width="1121" height="1403" loading="lazy"/>
        <div>
          <p className="eyebrow">מנחה הסדנה</p>
          <h2>נעים להכיר, אני עמית בירן</h2>
          <p>אני מגיע מעולם ההייטק. למיינדפולנס הגעתי כשחיפשתי דרך להתמודד עם הלחץ שהרגשתי במבחנים ובראיונות עבודה.</p>
          <p>אני מתרגל מדיטציה כבר יותר מעשור. היום אני מורה מוסמך לדהרמה בדרך הזן ומנחה מוסמך למדיטציה ומיינדפולנס.</p>
          <ContactLinks/>
        </div>
      </section>

      <section id="join" tabIndex={-1} className="join">
        <div className="wrap block split">
          <div>
            <p className="eyebrow">לצאת מהאוטומט</p>
            <h2>פרטים והרשמה</h2>
            <p>ניפגש לשלוש שעות של תרגול בקבוצה קטנה בבית של דנה, ברחוב {workshopAddress}.</p>
            <p>הסדנה מתקיימת בקומת הקרקע. בכניסה יש כמה מדרגות. לשאלות על נגישות, <a href={whatsappUrl('היי עמית, אשמח לברר לגבי הנגישות בסדנת ״לצאת מהאוטומט״ ב־18 בינואר.')} target="_blank" aria-describedby="new-tab" rel="noreferrer"><u>כתבו לי בוואטסאפ</u></a> ונמצא יחד פתרון.</p>
          </div>
          <div className="invitation">
            <h3>{event[0].note}, {event[0].value}<br/>{event[2].value}</h3>
            <p><strong>ההשתתפות בדאנה.</strong> אין מחיר קבוע. בסוף המפגש תוכלו לבחור אם וכמה לתת.</p>
            <p className="notice">מסירת פרטים היא לבחירתכם. אשתמש בפרטי הקשר ובהודעה כדי להשיב ולתאם את ההרשמה. בלי דרך לחזור אליכם לא אוכל לאשר מקום. <a href="/privacy/" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">מדיניות הפרטיות</a> · <a href="/terms/#january" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">תנאי ההשתתפות</a></p>
            <a className="button" href={register} target="_blank" aria-describedby="new-tab" rel="noreferrer"><Icon name="chat"/>להצטרפות בוואטסאפ</a>
            <a className="phone" href={'tel:+' + whatsappNumber} dir="ltr">052-661-5611</a>
          </div>
        </div>
      </section>
    </main>
  </>
}
