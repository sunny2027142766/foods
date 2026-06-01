const store = require('../../utils/store')

Page({
  data: {
    menu: [],
    menuColumns: [],
    selectedIds: [],
    selectedDishes: [],
    selectedCount: 0,
    selectedNames: '',
    mealTimes: ['午餐', '晚餐', '夜宵', '明天早餐'],
    mealTimeIndex: 0,
    note: '',
    orders: []
  },

  onShow() {
    const menu = store.getEnabledMenu()
    const selectedIds = menu[0] ? [menu[0].id] : []
    const selectedDishes = menu.filter((item) => selectedIds.includes(item.id))
    const decoratedMenu = this.decorateMenu(menu, selectedIds)
    this.setData({
      menu: decoratedMenu,
      menuColumns: this.chunkMenu(decoratedMenu),
      selectedIds,
      selectedDishes,
      selectedCount: selectedDishes.length,
      selectedNames: this.getDishNames(selectedDishes),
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
    const decoratedMenu = this.decorateMenu(this.data.menu, selectedIds)
    this.setData({
      selectedIds,
      selectedDishes,
      selectedCount: selectedDishes.length,
      selectedNames: this.getDishNames(selectedDishes),
      menu: decoratedMenu,
      menuColumns: this.chunkMenu(decoratedMenu)
    })
  },

  recommendMeal() {
    const menu = this.data.menu
    if (!menu.length) return

    const staples = menu.filter((item) => item.category === '主食')
    const staple = staples[Math.floor(Math.random() * staples.length)] || menu[0]
    const others = this.shuffle(menu.filter((item) => item.id !== staple.id)).slice(0, 2)
    const selectedDishes = [staple, ...others]
    const selectedIds = selectedDishes.map((item) => item.id)

    const decoratedMenu = this.decorateMenu(menu, selectedIds)
    this.setData({
      selectedIds,
      selectedDishes,
      selectedCount: selectedDishes.length,
      selectedNames: this.getDishNames(selectedDishes),
      menu: decoratedMenu,
      menuColumns: this.chunkMenu(decoratedMenu)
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
    if (!wx.requestSubscribeMessage) {
      wx.showModal({
        title: '当前微信不支持',
        content: '请升级微信或基础库后再开启通知。',
        showCancel: false
      })
      return
    }

    wx.getSetting({
      withSubscriptions: true,
      complete: () => {
        this.openSubscribePanel(templateId)
      }
    })
  },

  openSubscribePanel(templateId) {
    wx.requestSubscribeMessage({
      tmplIds: [templateId],
      success: (res) => this.handleSubscribeResult(templateId, res),
      fail: (error) => this.showSubscribeError(error)
    })
  },

  handleSubscribeResult(templateId, res) {
    if (res[templateId] !== 'accept') {
      wx.showModal({
        title: '通知没有开启',
        content: `授权结果：${res[templateId] || '未知'}。如果之前拒绝过，请在小程序右上角菜单的设置里打开订阅消息。`,
        showCancel: false
      })
      return
    }
    this.registerSubscriber(templateId)
  },

  showSubscribeError(error) {
    wx.showModal({
      title: '通知授权失败',
      content: error.errMsg || '请确认订阅模板属于当前小程序，且模板 ID 正确。',
      showCancel: false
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
      fail: (error) => {
        wx.showModal({
          title: '订阅登记失败',
          content: error.errMsg || '请确认云函数 registerSubscriber 已部署',
          showCancel: false
        })
      }
    })
  },

  submitOrder() {
    const { selectedDishes, mealTimes, mealTimeIndex, note } = this.data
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
      price: this.sumPrice(selectedDishes),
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
      content: `${order.mealTime} · ${this.data.selectedNames}`,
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
      fail: (error) => {
        wx.showModal({
          title: '通知发送失败',
          content: error.errMsg || '请确认云函数 notifyOrderSuccess 已部署',
          showCancel: false
        })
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

  chunkMenu(menu) {
    const columns = []
    for (let index = 0; index < menu.length; index += 2) {
      columns.push({
        id: `col_${index}`,
        items: menu.slice(index, index + 2)
      })
    }
    return columns
  },

  getDishNames(dishes) {
    return dishes.map((dish) => dish.name).join('、') || '还没选'
  },

  shuffle(list) {
    return list
      .map((item) => ({ item, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ item }) => item)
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
