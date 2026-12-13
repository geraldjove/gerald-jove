// Work → Gallery viewer. Progressive enhancement: without this module every tile
// is a plain link to its full-size file. With it, the same links open a modal
// <dialog>, which supplies Escape-to-close, focus containment and the backdrop.
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]')
const tiles = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-gallery-tile]'))
const find = <T extends HTMLElement>(selector: string) => dialog?.querySelector<T>(selector) ?? null
const stage = find<HTMLElement>('[data-lightbox-stage]')
const counter = find<HTMLElement>('[data-lightbox-status]')
const caption = find<HTMLElement>('[data-lightbox-caption]')
const failure = find<HTMLElement>('[data-lightbox-error]')
const previous = find<HTMLButtonElement>('[data-lightbox-previous]')
const next = find<HTMLButtonElement>('[data-lightbox-next]')
const closeButton = find<HTMLButtonElement>('[data-lightbox-close]')

if (dialog && typeof dialog.showModal === 'function' && stage && counter && caption && failure && previous && next && closeButton && tiles.length) {
  const template = counter.dataset.template ?? '{current} / {total}'
  const image = document.createElement('img')
  image.decoding = 'async'
  stage.prepend(image)
  image.addEventListener('error', () => { image.hidden = true; failure.hidden = false })

  let current = 0
  const show = (index: number) => {
    current = (index + tiles.length) % tiles.length
    const tile = tiles[current]
    const thumbnail = tile.querySelector('img')
    image.hidden = false
    failure.hidden = true
    image.alt = thumbnail?.alt ?? ''
    caption.textContent = tile.dataset.label ?? ''
    counter.textContent = template.replace('{current}', String(current + 1)).replace('{total}', String(tiles.length))
    // The thumbnail file is the whole image at a smaller size and is usually
    // cached already: show it at once, then swap in the full file when it lands.
    const placeholder = thumbnail?.currentSrc
    image.src = placeholder || tile.href
    if (placeholder) {
      const full = new Image()
      full.addEventListener('load', () => { if (tiles[current] === tile && dialog.open) image.src = full.src })
      full.src = tile.href
    }
  }

  tiles.forEach((tile, index) => tile.addEventListener('click', event => {
    // Leave modified clicks alone: open-in-new-tab must keep working.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    show(index)
    dialog.showModal()
  }))
  previous.addEventListener('click', () => show(current - 1))
  next.addEventListener('click', () => show(current + 1))
  closeButton.addEventListener('click', () => dialog.close())
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1) }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1) }
  })
  // A click on empty space around the image closes the viewer.
  dialog.addEventListener('click', event => { if (event.target === dialog || event.target === stage) dialog.close() })
  dialog.addEventListener('close', () => {
    image.removeAttribute('src')
    // Return focus to the image the visitor ended on, not the one they opened.
    tiles[current].focus()
  })
}
