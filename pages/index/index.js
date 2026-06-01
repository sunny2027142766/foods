const store = require('../../utils/store')

Page({
  data: {
    reminders: [],
    latestOrder: null,
    featuredDishes: [],
    recommendedMeal: [],
    nextMeal: null,
    orderStatus: '还没点餐',
    scores: {},
    greeting: '',
    isAdmin: false
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const orders = store.getOrders()
    const hour = new Date().getHours()
    const greeting = hour < 11 ? '早安，今天也要好好吃饭' : hour < 17 ? '午餐时间，挑点喜欢的' : '晚上好，来点热乎的'
    const latestOrder = orders[0] || null
    const menu = store.getEnabledMenu()
    const recommendedMeal = this.getRecommendedMeal(menu)
    const reminders = store.getReminders().filter((item) => item.enabled)

    this.setData({
      reminders,
      nextMeal: this.getNextMeal(reminders),
      latestOrder: latestOrder ? {
        ...latestOrder,
        noteText: latestOrder.note || '没有备注'
      } : null,
      featuredDishes: menu.slice(0, 3),
      recommendedMeal,
      orderStatus: latestOrder ? `${latestOrder.mealTime}已点` : '还没点餐',
      scores: store.getScores(),
      greeting,
      isAdmin: wx.getStorageSync('girlfriend_admin_unlocked') || false
    })
  },

  goOrder() {
    wx.switchTab({ url: '/pages/order/order' })
  },

  goGames() {
    wx.switchTab({ url: '/pages/games/games' })
  },

  goAdmin() {
    wx.navigateTo({ url: '/pages/admin/admin' })
  },

  openAdminLogin() {
    wx.navigateTo({ url: '/pages/admin/admin' })
  },

  getRecommendedMeal(menu) {
    if (!menu.length) return []
    const staples = menu.filter((item) => item.category === '主食')
    const staple = staples[0] || menu[0]
    return [staple, ...menu.filter((item) => item.id !== staple.id).slice(0, 2)]
  },

  getNextMeal(reminders) {
    if (!reminders.length) return null
    const now = new Date()
    const currentMinutes = now.getHours() * 60 + now.getMinutes()
    const meals = reminders.map((item) => {
      const parts = item.time.split(':')
      const minutes = Number(parts[0]) * 60 + Number(parts[1])
      return {
        ...item,
        minutes,
        sortValue: minutes >= currentMinutes ? minutes : minutes + 24 * 60
      }
    }).sort((a, b) => a.sortValue - b.sortValue)

    return meals[0]
  }
})
