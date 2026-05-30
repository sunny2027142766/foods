const store = require('../../utils/store')

Page({
  data: {
    menu: [],
    selectedIds: [],
    selectedDishes: [],
    selectedCount: 0,
    totalPrice: 0,
    mealTimes: ['午餐', '晚餐', '夜宵', '明天早餐'],
    mealTimeIndex: 0,
    note: '',
    orders: []
  },

  onShow() {
    const menu = store.getEnabledMenu()
    const selectedIds = menu[0] ? [menu[0].id] : []
    const selectedDishes = menu.filter((item) => selectedIds.includes(item.id))
    this.setData({
      menu: this.decorateMenu(menu, selectedIds),
      selectedIds,
      selectedDishes,
      selectedCount: selectedDishes.length,
      totalPrice: this.sumPrice(selectedDishes),
      orders: this.decorateOrders(store.getOrders().slice(0, 5))
    })
  },

  selectDish(event) {
    const { id } = event.currentTarget.dataset
    const exists = this.data.selectedIds.includes(id)
    const selectedIds = exists
      ? this.data.selectedIds.filter((item) => item !== id)
      : [...this.data.selectedIds, id]
    const selectedDishes = this.data.menu.filter((item) => selectedIds.includes(item.id))
    this.setData({
      selectedIds,
      selectedDishes,
      selectedCount: selectedDishes.length,
      totalPrice: this.sumPrice(selectedDishes),
      menu: this.decorateMenu(this.data.menu, selectedIds)
    })
  },

  changeMealTime(event) {
    this.setData({ mealTimeIndex: Number(event.detail.value) })
  },

  changeNote(event) {
    this.setData({ note: event.detail.value })
  },

  requestReminderPermission() {
    const templateId = getApp().globalData.orderTemplateId
    if (!templateId) {
      wx.showToast({ title: '先接入订阅模板', icon: 'none' })
      return
    }

    wx.requestSubscribeMessage({
      tmplIds: [templateId],
      success: (res) => {
        if (res[templateId] !== 'accept') {
          wx.showToast({ title: '没有获得通知授权', icon: 'none' })
          return
        }
        this.registerSubscriber(templateId)
      },
      fail: () => {
        wx.showToast({ title: '通知授权失败', icon: 'none' })
      }
    })
  },

  registerSubscriber(templateId) {
    if (!wx.cloud) {
      wx.showToast({ title: '请先开通云开发', icon: 'none' })
      return
    }

    wx.cloud.callFunction({
      name: 'registerSubscriber',
      data: { templateId },
      success: () => {
        wx.showToast({ title: '通知已开启', icon: 'success' })
      },
      fail: () => {
        wx.showToast({ title: '订阅登记失败', icon: 'none' })
      }
    })
  },

  submitOrder() {
    const { selectedDishes, mealTimes, mealTimeIndex, note, totalPrice } = this.data
    if (!selectedDishes.length) {
      wx.showToast({ title: '先选想吃的菜', icon: 'none' })
      return
    }

    const order = store.addOrder({
      dishes: selectedDishes.map((dish) => ({
        id: dish.id,
        name: dish.name,
        price: dish.price,
        emoji: dish.emoji,
        category: dish.category
      })),
      dishId: selectedDishes[0].id,
      dishName: selectedDishes.map((dish) => dish.name).join('、'),
      price: totalPrice,
      emoji: selectedDishes.map((dish) => dish.emoji).join(''),
      mealTime: mealTimes[mealTimeIndex],
      note
    })

    this.setData({
      note: '',
      orders: this.decorateOrders(store.getOrders().slice(0, 5))
    })

    wx.showModal({
      title: '点餐成功',
      content: `${order.mealTime}想吃 ${this.data.selectedCount} 道菜，合计 ¥${order.price}，已经记下啦。`,
      showCancel: false
    })

    this.notifyOrderSuccess(order)
  },

  notifyOrderSuccess(order) {
    if (!wx.cloud) return

    wx.cloud.callFunction({
      name: 'notifyOrderSuccess',
      data: { order },
      success: (res) => {
        const result = res.result || {}
        if (result.total && !result.success) {
          wx.showToast({ title: '通知未发送成功', icon: 'none' })
        }
      },
      fail: () => {
        wx.showToast({ title: '通知发送失败', icon: 'none' })
      }
    })
  },

  decorateMenu(menu, selectedIds) {
    return menu.map((item) => {
      const active = selectedIds.includes(item.id)
      return {
        ...item,
        active,
        className: active ? 'active' : '',
        selectText: active ? '已选' : '加菜'
      }
    })
  },

  sumPrice(dishes) {
    return dishes.reduce((total, dish) => total + Number(dish.price || 0), 0)
  },

  decorateOrders(orders) {
    return orders.map((order) => ({
      ...order,
      noteText: order.note || '无备注'
    }))
  }
})
