import React from 'react'
import './Info.css'

const CARDS = [
  {
    title: 'Feed Strays',
    tag: 'Give a meal',
    text: 'Thousands of stray animals go hungry every day, searching through scraps just to survive. Your small act of kindness can fill an empty stomach and bring comfort to a life on the street. Help us provide regular meals to these voiceless souls who rely on compassionate hearts like yours.',
    href: '#',
    cta: 'Donate',
  },
  {
    title: 'Adopt',
    tag: 'Find a friend',
    text: "Every stray deserves a second chance at life, filled with love, care, and warmth. By choosing to adopt, you're not just saving a life—you're gaining a loyal friend forever. Open your heart and home to one who needs it most.",
    href: '/adopt',
    cta: 'Adopt',
  },
  {
    title: 'Shelter Support',
    tag: 'Build a safe haven',
    text: 'When the streets are no longer safe, shelter becomes hope. Help us build and support safe havens where stray animals can heal, rest, and find the care they deserve. Your contribution creates comfort, protection, and a path to a better life.',
    href: '/contact',
    cta: 'Shelter',
  },
]

export default function Info({ images }) {
  return (
    <section className="resq-section">
      <div className="resq-wrap">
        <div className="resq-grid">
          {CARDS.map((card, i) => (
            <article className="resq-item" key={card.title}>
              <div className="resq-img-wrap">
                <img src={images[i]} className="resq-img" alt={card.title} />
              </div>

              <div className="resq-body">
                <span className="resq-tag">{card.tag}</span>
                <h3 className="resq-title">{card.title}</h3>
                <p className="resq-text">{card.text}</p>

                <a href={card.href} className="resq-btn">
                  {card.cta} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}