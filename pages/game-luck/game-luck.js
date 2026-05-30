const store = require('../../utils/store')

Page({
  data: {
    options: [],
    current: null,
    emoji: '🎁',
    dishName: '点一下抽今天的小奖励',
    dishDesc: '会从已上架菜谱里随机抽取',
    buttonText: '开始抽取',
    spinning: false,
    best: 0
  },

  timer: null,

  onShow() {
    this.setData({
      options: store.getEnabledMenu(),
      best: store.getScores().luck || 0
    })
  },

  onUnload() {
    clearInterval(this.timer)
  },

  draw() {
    const { options } = this.data
    if (!options.length || this.data.spinning) return

    let count = 0
    this.setData({ spinning: true })
    this.timer = setInterval(() => {
      const current = options[Math.floor(Math.random() * options.length)]
      this.setData({
        current,
        emoji: current.emoji,
        dishName: current.name,
        dishDesc: current.desc,
        buttonText: '抽取中'
      })
      count += 1
      if (count > 18) {
        clearInterval(this.timer)
        const score = store.saveScore('luck', (this.data.best || 0) + 1)
        this.setData({ spinning: false, best: score, buttonText: '再抽一次' })
      }
    }, 90)
  }
})
