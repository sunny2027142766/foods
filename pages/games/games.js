const store = require('../../utils/store')

Page({
  data: {
    scores: {},
    games: [
      {
        title: '甜点记忆牌',
        desc: '翻开相同的甜点，越快配对越高分。',
        icon: '🍰',
        url: '/pages/game-memory/game-memory',
        scoreKey: 'memory'
      },
      {
        title: '心动反应力',
        desc: '等按钮变亮再点击，测测今天的手速。',
        icon: '💗',
        url: '/pages/game-reaction/game-reaction',
        scoreKey: 'reaction'
      },
      {
        title: '今天吃什么',
        desc: '随机抽一道小奖励，选择困难时交给它。',
        icon: '🎁',
        url: '/pages/game-luck/game-luck',
        scoreKey: 'luck'
      }
    ]
  },

  onShow() {
    const scores = store.getScores()
    this.setData({
      games: this.data.games.map((game) => ({
        ...game,
        best: scores[game.scoreKey] || 0
      })),
      scores
    })
  },

  openGame(event) {
    wx.navigateTo({ url: event.currentTarget.dataset.url })
  }
})
