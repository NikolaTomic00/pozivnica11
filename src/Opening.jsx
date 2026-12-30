import { useLayoutEffect, useRef } from 'react'
import { BottomFold, Couple, Fillet, Wax } from './Envelope'
import { assetPath } from './lib/assetPath'
import './opening.css'

function TopFlap() {
  return (
    <div className="hinge north">
      <div className="lid">
        <div className="outside">
          <div className="cut stock"><Fillet /></div>
          <Wax />
        </div>
        <div className="inside cut stock"><span /></div>
      </div>
    </div>
  )
}

function SunPocket() {
  return (
    <div className="sun-pocket" aria-hidden="true">
      <div className="pocket-back stock" />
      <TopFlap />
      <div className="sunlight" />
      <div className="sun-print">
        <img src={assetPath('profilepic.jpg')} alt="" />
        <div className="glint" />
      </div>
      <div className="pocket-front">
        <div className="fold left stock" />
        <div className="fold right stock" />
        <BottomFold />
      </div>
    </div>
  )
}

const soft = 'cubic-bezier(.22,.68,.24,1)'
const glide = 'cubic-bezier(.45,0,.18,1)'

function movePrint(print, box, target, play) {
  const rect = target.getBoundingClientRect()
  const crop = getComputedStyle(target.querySelector('img'))
  const img = print.querySelector('img')
  img.style.objectPosition = crop.objectPosition
  img.style.filter = crop.filter
  const initialHeight = box.height * .78
  const initialWidth = initialHeight * .65
  const start = {
    width: initialWidth + 'px', height: initialHeight + 'px',
    left: (box.width - initialWidth) / 2 + 'px',
    top: (box.height - initialHeight) / 2 + 'px',
  }
  const end = {
    width: rect.width + 'px', height: rect.height + 'px',
    left: rect.left - box.left + 'px', top: rect.top - box.top + 'px',
    borderRadius: getComputedStyle(target).borderRadius,
    outlineColor: 'transparent', borderWidth: '0px', boxShadow: 'none',
  }
  print.style.visibility = 'visible'
  play(print, [
    { ...start, easing: 'cubic-bezier(.37,0,.55,.96)' },
    { ...start, top: box.height * .27 + 'px', offset: .3, easing: glide },
    end,
  ], 130, 2370, 'linear')
  const arrival = 2500
  play(target, { opacity: [0, 1] }, arrival - 450, 340)
  return play(print, { opacity: [1, 0] }, arrival - 150, 300)
}

function liftPortrait(stage, cover, play) {
  const pocket = stage.querySelector('.sun-pocket')
  const print = pocket.querySelector('.sun-print')
  const box = pocket.getBoundingClientRect()
  const move = (y, s) => 'translateY(' + y + 'px) scale(' + s + ')'
  const last = movePrint(print, box, cover.querySelector('.portrait'), play)
  play(pocket.querySelector('.lid'), [
    { transform: 'rotateX(0)', easing: 'cubic-bezier(.48,0,.85,.52)' },
    { transform: 'rotateX(90deg)', offset: .42, easing: 'cubic-bezier(.16,.65,.25,1)' },
    { transform: 'rotateX(179deg)' },
  ], 150, 1100, 'linear')
  play(pocket.querySelector('.hinge'), { zIndex: [4, 1] }, 150, 462, 'steps(1,end)')
  for (const layer of pocket.querySelectorAll('.pocket-front,.pocket-back,.hinge')) {
    play(layer, [
      { transform: move(0, 1), easing: 'cubic-bezier(.42,0,.6,.82)' },
      { transform: move(.22 * box.height, 1), offset: .38, easing: 'cubic-bezier(.38,.06,.46,1)' },
      { transform: move(innerHeight - box.top + box.height, 1) },
    ], 130, 1840, 'linear')
  }
  play(stage.querySelector('.silk'), { opacity: [1, 0], transform: ['scale(1)', 'scale(1.11)'] }, 1200, 1190, glide)
  play(pocket.querySelector('.sunlight'), [
    { opacity: 0, transform: 'scale(.4)' },
    { opacity: .85, transform: 'scale(1)', offset: .42 },
    { opacity: 0, transform: 'scale(1.45)' },
  ], 585, 1300, 'ease-in-out')
  play(print.querySelector('.glint'), { transform: ['translateX(-100%)', 'translateX(100%)'] }, 1340, 1260, glide)
  return last
}


export default function Opening({ design, onOpen }) {
  const stageRef = useRef(null)
  const started = useRef(false)
  const animations = useRef([])
  useLayoutEffect(() => () => {
    for (const animation of animations.current) animation.cancel()
  }, [])

  async function open() {
    if (started.current) return
    started.current = true
    const stage = stageRef.current
    const cover = stage.nextElementSibling.querySelector('.cover')
    const image = stage.querySelector('.sun-print img')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !stage.animate) return onOpen()
    stage.querySelector('button').setAttribute('aria-disabled', 'true')
    try {
      await Promise.race([image.decode(), new Promise(resolve => setTimeout(resolve, 650))])
      if (!stage.isConnected) return
      if (!image.naturalWidth) return onOpen()
      const play = (el, frames, delay, duration, easing = soft) => {
        const anim = el.animate(frames, { duration, delay, easing, fill: 'both' })
        animations.current.push(anim)
        return anim
      }
      play(stage.querySelector('.stamp'), { transform: ['scale(1)', 'scale(.91)', 'scale(1)'] }, 0, 320)
      play(stage.querySelector('.dedication'), { opacity: [1, 0], translate: ['0 0', '0 -22px'] }, 0, 410)
      play(stage.querySelector('.break-seal'), { opacity: [1, 0] }, 0, 240)

      const last = liftPortrait(stage, cover, play)
      // Finish at the new layout if the guest rotates the screen mid-flight.
      const finish = () => last.finish()
      const observer = new ResizeObserver(([entry]) => {
        if (entry.contentRect.width !== size.width || entry.contentRect.height !== size.height) finish()
      })
      const size = stage.getBoundingClientRect()
      observer.observe(stage)
      reduced.addEventListener('change', finish)
      try {
        await last.finished
      } finally {
        observer.disconnect()
        reduced.removeEventListener('change', finish)
      }
    } catch {
      // A cancelled animation or unavailable photograph must never block the invitation.
    }
    if (stage.isConnected) onOpen()
  }

  return (
    <section ref={stageRef} className="envelope-stage couture" aria-label="Otvaranje pozivnice">
      <div className="silk" />
      <div className="stationery">
        <div className="dedication">
          <p className="caps">Pozivnica za venčanje</p>
          <Couple design={design} />
        </div>
        <SunPocket />
        <button className="break-seal" onClick={open} aria-label={'Otvori pozivnicu · ' + design.names.join(' i ')}>
          <span>Dodirnite pečat za otvaranje</span>
        </button>
      </div>
    </section>
  )
}

