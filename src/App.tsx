import { whatsappNumber, whatsappUrl } from './content/siteContent'

const register = whatsappUrl('היי עמית, אשמח להצטרף לסדנת ״לצאת מהאוטומט״ בנס ציונה. אפשר לעדכן אותי כשהתאריך והשעה ייסגרו?')
const question = whatsappUrl('היי עמית, יש לי שאלה לגבי סדנת ״לצאת מהאוטומט״.')
const event = [
  { icon: 'calendar', value: '18 או 19 בינואר 2027', note: 'מועד סופי בהמשך' },
  { icon: 'pin', value: 'הבית של דנה', note: 'נס ציונה' },
  { icon: 'clock', value: 'שלוש שעות', note: 'בקבוצה קטנה ואינטימית' },
  { icon: 'heart', value: 'דאנה', note: 'נתינה לפי בחירה' },
] as const

const moments = [
  'הבאתי ארוחת צהריים מהבית. כבר ארבע, היא עדיין במקרר ואני מנשנש מול המחשב.',
  'אמרתי לעצמי שאצא להפסקה אחרי הפגישה. מפגישה לפגישה עבר יום שלם.',
  'הבטחתי לעצמי שהבוקר לא ארים את הקול על הילדים. ואז שוב היינו בלחץ לצאת.',
  'שוב אמרתי ״כן, בטח״ כשבעצם רציתי להגיד שאין לי זמן.',
  'נכנסתי לטלפון רק כדי לענות להודעה. איך עברה חצי שעה?',
  'כבר שבועיים אני דוחה את השיחה הזאת. כל יום אני אומר לעצמי שמחר אתקשר.',
]

const practices = [
  'לזהות את הדפוס האוטומטי שמנהל אותך, לפני שהוא מחליט בשבילך',
  'תרגול מעשי לשינוי מצב תודעתי, דרך הגוף והפוקוס',
  'להבין איך פחד וכעס משפיעים על ההחלטות שלך',
  'לבחור איך להגיב, גם כשהמציאות מאתגרת',
]

const symbols = {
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

function Landscape() {
  return <div className="landscape" aria-hidden="true">
    <div className="sun" />
    <svg className="birds" viewBox="0 0 210 120" fill="currentColor">
      <path d="M8 20Q29 13 50 30Q63 12 89 14Q66 18 51 36Q28 19 8 20Z"/>
      <path d="M98 58Q116 55 131 69Q147 56 165 60Q143 62 131 74Q118 61 98 58Z"/>
      <path d="M161 9Q174 5 185 14Q195 2 209 1Q194 5 185 19Q174 9 161 9Z"/>
    </svg>
    <img src="/brand/waves.webp" alt="" width="889" height="514" />
  </div>
}

export default function App() {
  return <>
    <header className="wrap top">
      <img className="logo" src="/brand/wordmark.webp" alt="עמית בירן — ליווי אישי, הרצאות וסדנאות" width="195" height="78"/>
      <a className="contact" href={question} target="_blank" rel="noreferrer"><Icon name="chat"/>שאלה לעמית</a>
    </header>
    <main>
      <section className="hero" aria-labelledby="title">
        <Landscape/>
        <div className="wrap">
          <p className="eyebrow">סדנת זן ומיינדפולנס להכוונת התודעה</p>
          <h1 id="title">לצאת מהאוטומט</h1>
          <p className="hook">כמה זמן עוד תמשיך כאילו הכול כרגיל,<br/> כשעמוק בפנים אתה יודע שמשהו חייב להשתנות?</p>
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
        <p>מה קורה ברגע הזה שבין מה שהתכוונת לעשות לבין מה שעשית בפועל?</p>
      </section>

      <section className="practice block" id="practice">
        <div className="wrap split">
          <div>
            <h2>בסדנה נתרגל:</h2>
            <ol>{practices.map((point, i) => <li key={point}><span aria-hidden="true">0{i+1}</span>{point}</li>)}</ol>
          </div>
          <img className="room" src="/mindfulness-workshop-room.png" width="1599" height="899" alt="כריות ישיבה מסודרות לתרגול קבוצתי בחדר הסדנה" loading="lazy"/>
        </div>
      </section>

      <section className="block wrap takeaway">
        <p className="eyebrow">מה לוקחים הביתה?</p>
        <h2>איך תופסים את האוטומט בזמן?</h2>
        <p>נבחר רגע שחוזר על עצמו ביום שלך. למשל, פגישה הסתיימה ויש לך עשרים דקות פנויות. תכננת לקום לאכול, אבל היד כבר פותחת את המייל. מה עובר לך בראש באותו רגע? מה אתה מרגיש בגוף?</p>
        <p>בפעם השנייה נעצור לנשימה, נזיז את הגוף ונפנה את תשומת הלב למשהו שאנחנו מכירים עליו תודה. אז נחזור לאותה סיטואציה ונתרגל בזוגות איך היינו רוצים להגיב.</p>
        <p className="key">תצא עם פעולה אחת שתוכל לנסות כבר מחר. למשל, ״כשנגמרת הפגישה של הצהריים, אני סוגר את המחשב וקם לאכול לפני שאני פותח את המייל.״</p>
      </section>

      <section className="audience">
        <div className="wrap block split">
          <h2>למי זה מתאים?</h2>
          <div><p>אם קל לך לפנות זמן לכל מי שצריך אותך, אבל קשה לך לשמור על הזמן שקבעת לעצמך, הסדנה הזאת בשבילך. אפשר להגיע עם הרגל שתרצה לשנות, שיחה שאתה דוחה או רגע בבית שבו היית רוצה להגיב אחרת.</p>
          <strong>אפשר להגיע גם אם זו הפעם הראשונה שלך במדיטציה.</strong></div>
        </div>
      </section>

      <section className="wrap block host">
        <img src="/amit-portrait.png" alt="עמית בירן" width="1121" height="1403" loading="lazy"/>
        <div>
          <p className="eyebrow">מנחה הסדנה</p>
          <h2>נעים להכיר, אני עמית בירן</h2>
          <p>אני מורה מוסמך לדהרמה בדרך הזן ומנחה מוסמך למדיטציה ומיינדפולנס. אני מגיע מעולם ההייטק ומכיר מקרוב את התחושה שתמיד יש עוד משהו להספיק.</p>
          <p>אחת השאלות שאני חוזר אליהן היא כמה מהזמן שלי אני משקיע בלנהל את החיים, וכמה בליצור את החיים שאני רוצה. בסדנה נבדוק יחד איך הבחירה הזאת נראית ברגעים הכי פשוטים של היום.</p>
        </div>
      </section>

      <section id="join" className="join">
        <div className="wrap block split">
          <div>
            <p className="eyebrow">לצאת מהאוטומט</p>
            <h2>פרטים והרשמה</h2>
            <p>ניפגש לשלוש שעות בבית של דנה בנס ציונה. הקבוצה קטנה כדי שיהיה מקום לכל אחד לתרגל ולשאול.</p>
          </div>
          <div className="invitation">
            <h3>{event[0].value}</h3>
            <p>המועד עדיין פתוח. שלח לי הודעה בוואטסאפ ואעדכן אותך ברגע שנסגור יום ושעה.</p>
            <p><strong>השתתפות בדאנה</strong> · אין מחיר קבוע. בסוף המפגש כל אחד בוחר אם וכמה לתת.</p>
            <a className="button" href={register} target="_blank" rel="noreferrer"><Icon name="chat"/>להצטרפות בוואטסאפ</a>
            <a className="phone" href={'tel:+' + whatsappNumber} dir="ltr">052-661-5611</a>
          </div>
        </div>
      </section>
    </main>
  </>
}
