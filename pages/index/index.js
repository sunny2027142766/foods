const store = require('../../utils/store')

Page({
  data: {
    reminders: [],
    latestOrder: null,
    featuredDishes: [],
    scores: {},
    greeting: ''
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const orders = store.getOrders()
    const hour = new Date().getHours()
    const greeting = hour < 11 ? '早安，今天也要好好吃饭' : hour < 17 ? '午餐时间，挑点喜欢的' : '晚上好，来点热乎的'
    const latestOrder = orders[0] || null

    this.setData({
      reminders: store.getReminders().filter((item) => item.enabled),
      latestOrder: latestOrder ? {
        ...latestOrder,
        noteText: latestOrder.note || '没有备注'
      } : null,
      featuredDishes: store.getEnabledMenu().slice(0, 3),
      scores: store.getScores(),
      greeting
    })
  },

  goOrder() {
    wx.switchTab({ url: '/pages/order/order' })
  },

  goGames() {
    wx.switchTab({ url: '/pages/games/games' })
  },

  goAdmin() {
    wx.switchTab({ url: '/pages/admin/admin' })
  }
})
