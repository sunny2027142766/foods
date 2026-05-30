const store = require('../../utils/store')

Page({
  data: {
    unlocked: false,
    pinInput: '',
    menu: [],
    reminders: [],
    orders: [],
    categories: ['主食', '面食', '小吃', '甜品', '饮品'],
    categoryIndex: 0,
    form: {
      name: '',
      price: '',
      emoji: '🍚',
      desc: '',
      category: '主食'
    }
  },

  onShow() {
    this.setData({ unlocked: wx.getStorageSync('girlfriend_admin_unlocked') || false })
    if (this.data.unlocked) {
      this.refresh()
    }
  },

  changePin(event) {
    this.setData({ pinInput: event.detail.value })
  },

  unlock() {
    const savedPin = wx.getStorageSync('girlfriend_admin_pin') || '0520'
    if (this.data.pinInput !== savedPin) {
      wx.showToast({ title: '口令不对', icon: 'none' })
      return
    }
    wx.setStorageSync('girlfriend_admin_unlocked', true)
    this.setData({ unlocked: true, pinInput: '' })
    this.refresh()
  },

  lock() {
    wx.removeStorageSync('girlfriend_admin_unlocked')
    this.setData({ unlocked: false, pinInput: '' })
  },

  refresh() {
    this.setData({
      menu: store.getMenu().map((item) => ({
        ...item,
        statusText: item.enabled ? '下架' : '上架',
        statusLabel: item.enabled ? '已上架' : '已下架',
        dishMeta: `${item.category} · ¥${item.price}`,
        statusClass: item.enabled ? 'enabled' : 'disabled'
      })),
      reminders: store.getReminders().map((item) => ({
        ...item,
        statusText: item.enabled ? '已开启' : '已关闭'
      })),
      orders: store.getOrders().slice(0, 8).map((order) => ({
        ...order,
        noteText: order.note || '无备注'
      }))
    })
  },

  changeForm(event) {
    const { field } = event.currentTarget.dataset
    this.setData({ [`form.${field}`]: event.detail.value })
  },

  changeCategory(event) {
    const categoryIndex = Number(event.detail.value)
    this.setData({
      categoryIndex,
      'form.category': this.data.categories[categoryIndex]
    })
  },

  addDish() {
    const { form } = this.data
    const price = Number(form.price)
    if (!form.name.trim() || !price) {
      wx.showToast({ title: '菜名和价格必填', icon: 'none' })
      return
    }

    const dish = {
      id: store.createId('dish'),
      name: form.name.trim(),
      price,
      emoji: form.emoji.trim() || '🍚',
      desc: form.desc.trim() || '今天也很好吃',
      category: form.category,
      enabled: true
    }
    store.saveMenu([dish, ...store.getMenu()])
    this.setData({
      form: { name: '', price: '', emoji: '🍚', desc: '', category: this.data.categories[this.data.categoryIndex] }
    })
    this.refresh()
    wx.showToast({ title: '已添加', icon: 'success' })
  },

  toggleDish(event) {
    const { id } = event.currentTarget.dataset
    const menu = store.getMenu().map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    store.saveMenu(menu)
    this.refresh()
  },

  deleteDish(event) {
    const { id } = event.currentTarget.dataset
    wx.showModal({
      title: '删除菜品',
      content: '确定从菜谱里移除这道菜吗？',
      success: (res) => {
        if (res.confirm) {
          store.saveMenu(store.getMenu().filter((item) => item.id !== id))
          this.refresh()
        }
      }
    })
  },

  changeReminderTime(event) {
    const { id } = event.currentTarget.dataset
    const reminders = store.getReminders().map((item) => (
      item.id === id ? { ...item, time: event.detail.value } : item
    ))
    store.saveReminders(reminders)
    this.refresh()
  },

  toggleReminder(event) {
    const { id } = event.currentTarget.dataset
    const reminders = store.getReminders().map((item) => (
      item.id === id ? { ...item, enabled: !item.enabled } : item
    ))
    store.saveReminders(reminders)
    this.refresh()
  },

  completeOrder(event) {
    const { id } = event.currentTarget.dataset
    store.updateOrderStatus(id, '已安排')
    this.refresh()
  }
})
