const MENU_KEY = 'girlfriend_menu_items'
const ORDERS_KEY = 'girlfriend_orders'
const REMINDER_KEY = 'girlfriend_meal_reminders'
const SCORES_KEY = 'girlfriend_game_scores'

const defaultMenu = [
  {
    id: 'dish_1',
    name: '番茄牛腩饭',
    category: '主食',
    price: 28,
    emoji: '🍅',
    desc: '酸甜开胃，适合午餐认真吃饱。',
    enabled: true
  },
  {
    id: 'dish_2',
    name: '照烧鸡腿便当',
    category: '主食',
    price: 26,
    emoji: '🍱',
    desc: '甜咸刚好，配一点青菜更舒服。',
    enabled: true
  },
  {
    id: 'dish_3',
    name: '虾仁滑蛋面',
    category: '面食',
    price: 24,
    emoji: '🍜',
    desc: '热乎乎的一碗，适合晚饭放松。',
    enabled: true
  },
  {
    id: 'dish_4',
    name: '草莓酸奶杯',
    category: '甜品',
    price: 16,
    emoji: '🍓',
    desc: '小甜口，饭后奖励一下。',
    enabled: true
  },
  {
    id: 'dish_5',
    name: '菌菇鸡汤',
    category: '小吃',
    price: 18,
    emoji: '🍲',
    desc: '清清爽爽，适合搭配主食。',
    enabled: true
  },
  {
    id: 'dish_6',
    name: '黑椒牛柳意面',
    category: '面食',
    price: 30,
    emoji: '🍝',
    desc: '香一点，适合想吃西式的时候。',
    enabled: true
  },
  {
    id: 'dish_7',
    name: '芒果椰奶西米露',
    category: '甜品',
    price: 15,
    emoji: '🥭',
    desc: '冰冰甜甜，饭后心情加分。',
    enabled: true
  },
  {
    id: 'dish_8',
    name: '柠檬气泡水',
    category: '饮品',
    price: 12,
    emoji: '🍋',
    desc: '清爽解腻，适合配便当。',
    enabled: true
  }
]

const defaultReminders = [
  { id: 'lunch', label: '午餐', time: '11:30', enabled: true },
  { id: 'dinner', label: '晚餐', time: '17:30', enabled: true }
]

function read(key, fallback) {
  const value = wx.getStorageSync(key)
  return value || fallback
}

function write(key, value) {
  wx.setStorageSync(key, value)
  return value
}

function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`
}

function getMenu() {
  const savedMenu = read(MENU_KEY, defaultMenu)
  const savedIds = savedMenu.map((item) => item.id)
  const missingDefaults = defaultMenu.filter((item) => !savedIds.includes(item.id))
  if (missingDefaults.length) {
    return write(MENU_KEY, [...savedMenu, ...missingDefaults])
  }
  return savedMenu
}

function saveMenu(menu) {
  return write(MENU_KEY, menu)
}

function getEnabledMenu() {
  return getMenu().filter((item) => item.enabled)
}

function getOrders() {
  return read(ORDERS_KEY, [])
}

function addOrder(order) {
  const orders = getOrders()
  const nextOrder = {
    id: createId('order'),
    createdAt: new Date().toISOString(),
    status: '待确认',
    ...order
  }
  write(ORDERS_KEY, [nextOrder, ...orders])
  return nextOrder
}

function updateOrderStatus(id, status) {
  const orders = getOrders().map((order) => (order.id === id ? { ...order, status } : order))
  write(ORDERS_KEY, orders)
  return orders
}

function getReminders() {
  return read(REMINDER_KEY, defaultReminders)
}

function saveReminders(reminders) {
  return write(REMINDER_KEY, reminders)
}

function getScores() {
  return read(SCORES_KEY, {})
}

function saveScore(game, score) {
  const scores = getScores()
  const best = scores[game] || 0
  if (score > best) {
    scores[game] = score
    write(SCORES_KEY, scores)
  }
  return scores[game] || score
}

module.exports = {
  addOrder,
  createId,
  getEnabledMenu,
  getMenu,
  getOrders,
  getReminders,
  getScores,
  saveMenu,
  saveReminders,
  saveScore,
  updateOrderStatus
}
