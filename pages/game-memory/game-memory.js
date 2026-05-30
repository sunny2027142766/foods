const store = require('../../utils/store')

const icons = ['🍓', '🍰', '🍪', '🍮', '🍧', '🍫']

function shuffle(items) {
  return items
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item)
}

Page({
  data: {
    cards: [],
    opened: [],
    matched: 0,
    moves: 0,
    score: 0,
    best: 0,
    locked: false
  },

  onLoad() {
    this.startGame()
  },

  startGame() {
    const cards = shuffle([...icons, ...icons]).map((icon, index) => ({
      id: `${icon}_${index}`,
      icon,
      open: false,
      done: false,
      display: '?',
      className: ''
    }))

    this.setData({
      cards,
      opened: [],
      matched: 0,
      moves: 0,
      score: 0,
      best: store.getScores().memory || 0,
      locked: false
    })
  },

  flip(event) {
    if (this.data.locked) return
    const { id } = event.currentTarget.dataset
    const current = this.data.cards.find((card) => card.id === id)
    if (!current || current.open || current.done) return

    const cards = this.data.cards.map((card) => (card.id === id ? { ...card, open: true } : card))
    const opened = [...this.data.opened, id]
    this.setData({ cards: this.decorateCards(cards), opened })

    if (opened.length === 2) {
      this.checkPair(opened)
    }
  },

  checkPair(opened) {
    const [firstId, secondId] = opened
    const first = this.data.cards.find((card) => card.id === firstId)
    const second = this.data.cards.find((card) => card.id === secondId)
    const moves = this.data.moves + 1

    if (first.icon === second.icon) {
      const matched = this.data.matched + 1
      const cards = this.data.cards.map((card) => (
        opened.includes(card.id) ? { ...card, done: true } : card
      ))
      const score = matched === icons.length ? Math.max(10, 120 - moves * 6) : this.data.score
      const best = matched === icons.length ? store.saveScore('memory', score) : this.data.best

      this.setData({ cards: this.decorateCards(cards), opened: [], matched, moves, score, best })
      if (matched === icons.length) {
        wx.showToast({ title: `完成 ${score} 分`, icon: 'success' })
      }
      return
    }

    this.setData({ moves, locked: true })
    setTimeout(() => {
      const cards = this.data.cards.map((card) => (
        opened.includes(card.id) ? { ...card, open: false } : card
      ))
      this.setData({ cards: this.decorateCards(cards), opened: [], locked: false })
    }, 700)
  },

  decorateCards(cards) {
    return cards.map((card) => ({
      ...card,
      display: card.open || card.done ? card.icon : '?',
      className: `${card.open || card.done ? 'open' : ''} ${card.done ? 'done' : ''}`
    }))
  }
})
