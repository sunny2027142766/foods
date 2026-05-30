const store = require('../../utils/store')

Page({
  data: {
    status: 'idle',
    message: '准备好后开始，等按钮变绿再点。',
    targetText: '未开始',
    startText: '开始',
    reaction: 0,
    best: 0
  },

  timer: null,
  startAt: 0,

  onLoad() {
    this.setData({ best: store.getScores().reaction || 0 })
  },

  onUnload() {
    clearTimeout(this.timer)
  },

  start() {
    clearTimeout(this.timer)
    const delay = 1200 + Math.floor(Math.random() * 2200)
    this.setData({
      status: 'waiting',
      message: '先别点，等它变绿。',
      targetText: '等待',
      startText: '再来一次',
      reaction: 0
    })

    this.timer = setTimeout(() => {
      this.startAt = Date.now()
      this.setData({
        status: 'ready',
        message: '现在点！',
        targetText: '点我'
      })
    }, delay)
  },

  tapTarget() {
    if (this.data.status === 'waiting') {
      clearTimeout(this.timer)
      this.setData({
        status: 'idle',
        message: '点早啦，再来一次。',
        targetText: '未开始',
        startText: '开始',
        reaction: 0
      })
      return
    }

    if (this.data.status !== 'ready') return

    const reaction = Date.now() - this.startAt
    const score = Math.max(1, 1000 - reaction)
    const best = store.saveScore('reaction', score)
    this.setData({
      status: 'done',
      message: reaction < 260 ? '很快！今天状态不错。' : '完成啦，还可以再刷一次。',
      targetText: '完成',
      startText: '再来一次',
      reaction,
      best
    })
  }
})
