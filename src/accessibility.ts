import { whatsappNumber } from './content/siteContent'

const link = document.querySelector<HTMLAnchorElement>('.site-footer a[href="/accessibility/"]')
if (link && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const opener = document.createElement('button')
  opener.type = 'button'
  opener.textContent = link.textContent
  opener.setAttribute('aria-haspopup', 'dialog')
  opener.setAttribute('aria-controls', 'access-notice')

  const dialog = document.createElement('dialog')
  dialog.id = 'access-notice'
  dialog.dir = 'rtl'
  dialog.setAttribute('aria-labelledby', 'access-title')
  dialog.setAttribute('aria-describedby', 'access-exemption access-help')
  dialog.innerHTML = `
    <h2 id="access-title" tabindex="-1" autofocus>נגישות</h2>
    <p id="access-exemption">העסק זכאי לפטור מהנגשת שירותי אינטרנט בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות.</p>
    <p id="access-help">ככל שקיים קושי בקבלת המידע באתר, ניתן לפנות אלינו באמצעות <a href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">וואטסאפ</a> לקבלת מענה מותאם.</p>
    <a href="/accessibility/" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">הצהרת נגישות</a>
    <form method="dialog"><button>סגירה</button></form>
  `
  document.body.append(dialog)
  link.replaceWith(opener)
  opener.addEventListener('click', () => dialog.showModal())
  dialog.addEventListener('close', () => opener.focus({ preventScroll: true }))
  // Native modality makes the page inert. Wrap Tab at the browser chrome boundary.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return
    const first = dialog.querySelector('a')!
    const last = dialog.querySelector('button')!
    const onTitle = document.activeElement === dialog.querySelector("h2")
    if ((event.shiftKey && onTitle) || document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const next = event.shiftKey ? last : first
      next.focus()
    }
  })
}
