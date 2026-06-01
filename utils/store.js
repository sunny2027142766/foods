const MENU_KEY = 'girlfriend_menu_items'
const ORDERS_KEY = 'girlfriend_orders'
const REMINDER_KEY = 'girlfriend_meal_reminders'
const SCORES_KEY = 'girlfriend_game_scores'

const defaultMenu = [
  {
    id: 'dish_1',
    name: '番茄牛腩饭',
    category: '热菜',
    price: 28,
    emoji: '🍅',
    desc: '酸甜开胃',
    enabled: true
  },
  {
    id: 'dish_2',
    name: '照烧鸡腿便当',
    category: '快餐',
    price: 26,
    emoji: '🍱',
    desc: '甜咸刚好',
    enabled: true
  },
  {
    id: 'dish_3',
    name: '虾仁滑蛋面',
    category: '主食',
    price: 24,
    emoji: '🍜',
    desc: '热乎暖胃',
    enabled: true
  },
  {
    id: 'dish_4',
    name: '草莓酸奶杯',
    category: '甜品',
    price: 16,
    emoji: '🍓',
    desc: '饭后甜口',
    enabled: true
  },
  {
    id: 'dish_5',
    name: '菌菇鸡汤',
    category: '热菜',
    price: 18,
    emoji: '🍲',
    desc: '清爽热汤',
    enabled: true
  },
  {
    id: 'dish_6',
    name: '黑椒牛柳意面',
    category: '主食',
    price: 30,
    emoji: '🍝',
    desc: '浓香黑椒',
    enabled: true
  },
  {
    id: 'dish_7',
    name: '芒果椰奶西米露',
    category: '甜品',
    price: 15,
    emoji: '🥭',
    desc: '冰甜清爽',
    enabled: true
  },
  {
    id: 'dish_8',
    name: '柠檬气泡水',
    category: '饮品',
    price: 12,
    emoji: '🍋',
    desc: '清爽解腻',
    enabled: true
  },
  {
    id: 'dish_9',
    name: '番茄炒蛋',
    category: '热菜',
    price: 18,
    emoji: '🍳',
    desc: '家常快手',
    enabled: true
  },
  {
    id: 'dish_10',
    name: '青椒肉丝',
    category: '热菜',
    price: 22,
    emoji: '🌶️',
    desc: '咸香下饭',
    enabled: true
  },
  {
    id: 'dish_11',
    name: '鱼香肉丝',
    category: '热菜',
    price: 24,
    emoji: '🐟',
    desc: '酸甜咸辣',
    enabled: true
  },
  {
    id: 'dish_12',
    name: '宫保鸡丁',
    category: '热菜',
    price: 25,
    emoji: '🥜',
    desc: '香辣微甜',
    enabled: true
  },
  {
    id: 'dish_13',
    name: '清炒西兰花',
    category: '热菜',
    price: 18,
    emoji: '🥦',
    desc: '低脂清爽',
    enabled: true
  },
  {
    id: 'dish_14',
    name: '蒜蓉油麦菜',
    category: '热菜',
    price: 16,
    emoji: '🥬',
    desc: '脆嫩解腻',
    enabled: true
  },
  {
    id: 'dish_15',
    name: '红烧排骨',
    category: '热菜',
    price: 32,
    emoji: '🍖',
    desc: '酱香软烂',
    enabled: true
  },
  {
    id: 'dish_16',
    name: '可乐鸡翅',
    category: '热菜',
    price: 28,
    emoji: '🍗',
    desc: '甜香入味',
    enabled: true
  },
  {
    id: 'dish_17',
    name: '清蒸鲈鱼',
    category: '热菜',
    price: 36,
    emoji: '🐟',
    desc: '鲜而不腥',
    enabled: true
  },
  {
    id: 'dish_18',
    name: '水煮肉片',
    category: '热菜',
    price: 34,
    emoji: '🌶️',
    desc: '麻辣鲜香',
    enabled: true
  },
  {
    id: 'dish_19',
    name: '麻婆豆腐',
    category: '热菜',
    price: 20,
    emoji: '🧈',
    desc: '麻辣下饭',
    enabled: true
  },
  {
    id: 'dish_20',
    name: '土豆炖牛腩',
    category: '热菜',
    price: 35,
    emoji: '🥔',
    desc: '汤菜合一',
    enabled: true
  },
  {
    id: 'dish_21',
    name: '豆角炖肉',
    category: '热菜',
    price: 28,
    emoji: '🫘',
    desc: '肉香浓郁',
    enabled: true
  },
  {
    id: 'dish_22',
    name: '酸辣土豆丝',
    category: '热菜',
    price: 16,
    emoji: '🥔',
    desc: '脆爽开胃',
    enabled: true
  },
  {
    id: 'dish_23',
    name: '香菇滑鸡',
    category: '热菜',
    price: 30,
    emoji: '🍄',
    desc: '原汁原味',
    enabled: true
  },
  {
    id: 'dish_24',
    name: '韭菜炒鸡蛋',
    category: '热菜',
    price: 18,
    emoji: '🥚',
    desc: '鲜香快手',
    enabled: true
  },
  {
    id: 'dish_25',
    name: '爆炒花甲',
    category: '热菜',
    price: 26,
    emoji: '🐚',
    desc: '香辣过瘾',
    enabled: true
  },
  {
    id: 'dish_26',
    name: '干锅菜花',
    category: '热菜',
    price: 22,
    emoji: '🥬',
    desc: '干香微辣',
    enabled: true
  },
  {
    id: 'dish_27',
    name: '冬瓜丸子汤',
    category: '热菜',
    price: 24,
    emoji: '🍜',
    desc: '清淡暖胃',
    enabled: true
  },
  {
    id: 'dish_28',
    name: '芹菜炒香干',
    category: '热菜',
    price: 18,
    emoji: '🥬',
    desc: '爽口低脂',
    enabled: true
  },
  {
    id: 'dish_29',
    name: '回锅肉',
    category: '热菜',
    price: 30,
    emoji: '🥓',
    desc: '川式经典',
    enabled: true
  },
  {
    id: 'dish_30',
    name: '糖醋里脊',
    category: '热菜',
    price: 28,
    emoji: '🍖',
    desc: '酸甜酥嫩',
    enabled: true
  },
  {
    id: 'dish_31',
    name: '红烧茄子',
    category: '热菜',
    price: 18,
    emoji: '🍆',
    desc: '软嫩入味',
    enabled: true
  },
  {
    id: 'dish_32',
    name: '丝瓜炒蛋',
    category: '热菜',
    price: 18,
    emoji: '🥒',
    desc: '清甜爽口',
    enabled: true
  },
  {
    id: 'dish_33',
    name: '辣子鸡',
    category: '热菜',
    price: 32,
    emoji: '🐔',
    desc: '干香麻辣',
    enabled: true
  },
  {
    id: 'dish_34',
    name: '杏鲍菇炒肉片',
    category: '热菜',
    price: 26,
    emoji: '🍄',
    desc: '口感丰富',
    enabled: true
  },
  {
    id: 'dish_35',
    name: '木耳炒山药',
    category: '热菜',
    price: 20,
    emoji: '🫓',
    desc: '清淡养生',
    enabled: true
  },
  {
    id: 'dish_36',
    name: '爆炒肥肠',
    category: '热菜',
    price: 35,
    emoji: '🥩',
    desc: '重口够味',
    enabled: true
  },
  {
    id: 'dish_37',
    name: '萝卜炖羊肉',
    category: '热菜',
    price: 38,
    emoji: '🍲',
    desc: '暖身滋补',
    enabled: true
  },
  {
    id: 'dish_38',
    name: '蒜蓉粉丝娃娃菜',
    category: '热菜',
    price: 22,
    emoji: '🥬',
    desc: '鲜美蒸菜',
    enabled: true
  },
  {
    id: 'dish_39',
    name: '蛋炒饭',
    category: '主食',
    price: 18,
    emoji: '🍚',
    desc: '颗粒分明',
    enabled: true
  },
  {
    id: 'dish_40',
    name: '扬州炒饭',
    category: '主食',
    price: 24,
    emoji: '🍚',
    desc: '荤素搭配',
    enabled: true
  },
  {
    id: 'dish_41',
    name: '酱油拌饭',
    category: '主食',
    price: 12,
    emoji: '🍚',
    desc: '极简鲜香',
    enabled: true
  },
  {
    id: 'dish_42',
    name: '番茄鸡蛋焖饭',
    category: '主食',
    price: 22,
    emoji: '🍅',
    desc: '一锅出',
    enabled: true
  },
  {
    id: 'dish_43',
    name: '腊肠煲仔饭',
    category: '主食',
    price: 28,
    emoji: '🍚',
    desc: '锅巴香',
    enabled: true
  },
  {
    id: 'dish_44',
    name: '南瓜焖饭',
    category: '主食',
    price: 20,
    emoji: '🎃',
    desc: '软糯清甜',
    enabled: true
  },
  {
    id: 'dish_45',
    name: '肉丝炒面',
    category: '主食',
    price: 22,
    emoji: '🍜',
    desc: '饱腹解馋',
    enabled: true
  },
  {
    id: 'dish_46',
    name: '番茄肉酱意面',
    category: '主食',
    price: 26,
    emoji: '🍝',
    desc: '酸甜浓郁',
    enabled: true
  },
  {
    id: 'dish_47',
    name: '葱油拌面',
    category: '主食',
    price: 16,
    emoji: '🍜',
    desc: '简单鲜香',
    enabled: true
  },
  {
    id: 'dish_48',
    name: '韩式泡菜炒饭',
    category: '主食',
    price: 24,
    emoji: '🍚',
    desc: '酸辣开胃',
    enabled: true
  },
  {
    id: 'dish_49',
    name: '烤肠',
    category: '小吃',
    price: 8,
    emoji: '🌭',
    desc: '煎烤都行',
    enabled: true
  },
  {
    id: 'dish_50',
    name: '手抓饼',
    category: '小吃',
    price: 12,
    emoji: '🥞',
    desc: '百搭小吃',
    enabled: true
  },
  {
    id: 'dish_51',
    name: '煎饼果子',
    category: '小吃',
    price: 10,
    emoji: '🥞',
    desc: '经典街头',
    enabled: true
  },
  {
    id: 'dish_52',
    name: '肉夹馍',
    category: '小吃',
    price: 14,
    emoji: '🥙',
    desc: '香酥多汁',
    enabled: true
  },
  {
    id: 'dish_53',
    name: '凉皮',
    category: '小吃',
    price: 12,
    emoji: '🥗',
    desc: '酸辣爽口',
    enabled: true
  },
  {
    id: 'dish_54',
    name: '凉面',
    category: '小吃',
    price: 12,
    emoji: '🍜',
    desc: '消暑主食',
    enabled: true
  },
  {
    id: 'dish_55',
    name: '臭豆腐',
    category: '小吃',
    price: 10,
    emoji: '🧆',
    desc: '特色小吃',
    enabled: true
  },
  {
    id: 'dish_56',
    name: '关东煮',
    category: '小吃',
    price: 18,
    emoji: '🍢',
    desc: '煮汤即食',
    enabled: true
  },
  {
    id: 'dish_57',
    name: '炸薯条',
    category: '小吃',
    price: 12,
    emoji: '🍟',
    desc: '配番茄酱',
    enabled: true
  },
  {
    id: 'dish_58',
    name: '鸡米花',
    category: '小吃',
    price: 16,
    emoji: '🍗',
    desc: '追剧小食',
    enabled: true
  },
  {
    id: 'dish_59',
    name: '香酥鸡排',
    category: '小吃',
    price: 16,
    emoji: '🍗',
    desc: '酥脆满口',
    enabled: true
  },
  {
    id: 'dish_60',
    name: '狼牙土豆',
    category: '小吃',
    price: 10,
    emoji: '🥔',
    desc: '川味小吃',
    enabled: true
  },
  {
    id: 'dish_61',
    name: '蒸饺',
    category: '小吃',
    price: 12,
    emoji: '🥟',
    desc: '鲜香软糯',
    enabled: true
  },
  {
    id: 'dish_62',
    name: '水煎包',
    category: '小吃',
    price: 12,
    emoji: '🥟',
    desc: '底部焦脆',
    enabled: true
  },
  {
    id: 'dish_63',
    name: '烧麦',
    category: '小吃',
    price: 14,
    emoji: '🥟',
    desc: '糯米肉馅',
    enabled: true
  },
  {
    id: 'dish_64',
    name: '章鱼小丸子',
    category: '小吃',
    price: 18,
    emoji: '🐙',
    desc: '外酥里软',
    enabled: true
  },
  {
    id: 'dish_65',
    name: '糖炒栗子',
    category: '小吃',
    price: 16,
    emoji: '🌰',
    desc: '秋冬经典',
    enabled: true
  },
  {
    id: 'dish_66',
    name: '烤红薯',
    category: '小吃',
    price: 10,
    emoji: '🍠',
    desc: '香甜软糯',
    enabled: true
  },
  {
    id: 'dish_67',
    name: '炸串（素菜）',
    category: '小吃',
    price: 14,
    emoji: '🍢',
    desc: '素菜炸串',
    enabled: true
  },
  {
    id: 'dish_68',
    name: '炸串（荤菜）',
    category: '小吃',
    price: 18,
    emoji: '🍢',
    desc: '荤串过瘾',
    enabled: true
  },
  {
    id: 'dish_69',
    name: '红糖糍粑',
    category: '甜品',
    price: 12,
    emoji: '🍡',
    desc: '软糯香甜',
    enabled: true
  },
  {
    id: 'dish_70',
    name: '麻团',
    category: '甜品',
    price: 10,
    emoji: '🍡',
    desc: '外脆里糯',
    enabled: true
  },
  {
    id: 'dish_71',
    name: '馄饨',
    category: '小吃',
    price: 14,
    emoji: '🥟',
    desc: '清汤红油都行',
    enabled: true
  },
  {
    id: 'dish_72',
    name: '鸭血粉丝汤',
    category: '小吃',
    price: 18,
    emoji: '🍜',
    desc: '暖胃鲜香',
    enabled: true
  },
  {
    id: 'dish_73',
    name: '桂林米粉',
    category: '主食',
    price: 18,
    emoji: '🍜',
    desc: '卤香米粉',
    enabled: true
  },
  {
    id: 'dish_74',
    name: '原味珍珠奶茶',
    category: '饮品',
    price: 16,
    emoji: '🧋',
    desc: '经典醇厚',
    enabled: true
  },
  {
    id: 'dish_75',
    name: '芋泥奶茶',
    category: '饮品',
    price: 18,
    emoji: '🧋',
    desc: '绵密香甜',
    enabled: true
  },
  {
    id: 'dish_76',
    name: '红豆奶茶',
    category: '饮品',
    price: 16,
    emoji: '🧋',
    desc: '软糯丰富',
    enabled: true
  },
  {
    id: 'dish_77',
    name: '乌龙奶盖茶',
    category: '饮品',
    price: 18,
    emoji: '🧋',
    desc: '咸甜奶盖',
    enabled: true
  },
  {
    id: 'dish_78',
    name: '四季春水果茶',
    category: '饮品',
    price: 18,
    emoji: '🍹',
    desc: '清爽解腻',
    enabled: true
  },
  {
    id: 'dish_79',
    name: '柠檬红茶',
    category: '饮品',
    price: 14,
    emoji: '🍋',
    desc: '酸甜冰饮',
    enabled: true
  },
  {
    id: 'dish_80',
    name: '金桔柠檬',
    category: '饮品',
    price: 14,
    emoji: '🍋',
    desc: '低脂清爽',
    enabled: true
  },
  {
    id: 'dish_81',
    name: '蜜桃乌龙',
    category: '饮品',
    price: 16,
    emoji: '🍑',
    desc: '果香茶香',
    enabled: true
  },
  {
    id: 'dish_82',
    name: '葡萄啵啵茶',
    category: '饮品',
    price: 18,
    emoji: '🍇',
    desc: 'Q弹啵啵',
    enabled: true
  },
  {
    id: 'dish_83',
    name: '抹茶拿铁',
    category: '饮品',
    price: 18,
    emoji: '🍵',
    desc: '微苦回甘',
    enabled: true
  },
  {
    id: 'dish_84',
    name: '鲜榨西瓜汁',
    category: '饮品',
    price: 16,
    emoji: '🍉',
    desc: '夏季解暑',
    enabled: true
  },
  {
    id: 'dish_85',
    name: '芒果牛奶',
    category: '饮品',
    price: 16,
    emoji: '🥭',
    desc: '浓郁顺滑',
    enabled: true
  },
  {
    id: 'dish_86',
    name: '百香果蜂蜜水',
    category: '饮品',
    price: 12,
    emoji: '🍯',
    desc: '酸甜养生',
    enabled: true
  },
  {
    id: 'dish_87',
    name: '绿豆汤',
    category: '饮品',
    price: 10,
    emoji: '🥣',
    desc: '消暑甜汤',
    enabled: true
  },
  {
    id: 'dish_88',
    name: '银耳雪梨汤',
    category: '饮品',
    price: 14,
    emoji: '🥣',
    desc: '润喉清甜',
    enabled: true
  },
  {
    id: 'dish_89',
    name: '双皮奶',
    category: '甜品',
    price: 16,
    emoji: '🥛',
    desc: '奶香浓郁',
    enabled: true
  },
  {
    id: 'dish_90',
    name: '龟苓膏',
    category: '甜品',
    price: 14,
    emoji: '🍮',
    desc: '清热降火',
    enabled: true
  },
  {
    id: 'dish_91',
    name: '杨枝甘露',
    category: '甜品',
    price: 22,
    emoji: '🥭',
    desc: '港式经典',
    enabled: true
  },
  {
    id: 'dish_92',
    name: '布丁',
    category: '甜品',
    price: 12,
    emoji: '🍮',
    desc: '软滑香甜',
    enabled: true
  },
  {
    id: 'dish_93',
    name: '蛋挞',
    category: '甜品',
    price: 12,
    emoji: '🥧',
    desc: '酥皮蛋香',
    enabled: true
  },
  {
    id: 'dish_94',
    name: '奶油蛋糕',
    category: '甜品',
    price: 24,
    emoji: '🍰',
    desc: '日常甜点',
    enabled: true
  },
  {
    id: 'dish_95',
    name: '雪媚娘',
    category: '甜品',
    price: 14,
    emoji: '🍡',
    desc: '软糯 Q 弹',
    enabled: true
  },
  {
    id: 'dish_96',
    name: '烧仙草',
    category: '甜品',
    price: 16,
    emoji: '🍮',
    desc: '料多丰富',
    enabled: true
  },
  {
    id: 'dish_97',
    name: '糯米糍',
    category: '甜品',
    price: 12,
    emoji: '🍡',
    desc: '便携小甜品',
    enabled: true
  },
  {
    id: 'dish_98',
    name: '南瓜饼',
    category: '甜品',
    price: 12,
    emoji: '🎃',
    desc: '香甜软糯',
    enabled: true
  },
  {
    id: 'dish_99',
    name: '汉堡',
    category: '快餐',
    price: 18,
    emoji: '🍔',
    desc: '牛肉鸡肉都可',
    enabled: true
  },
  {
    id: 'dish_100',
    name: '炸鸡套餐',
    category: '快餐',
    price: 28,
    emoji: '🍗',
    desc: '炸鸡薯条可乐',
    enabled: true
  },
  {
    id: 'dish_101',
    name: '螺蛳粉',
    category: '快餐',
    price: 20,
    emoji: '🍜',
    desc: '酸辣重口',
    enabled: true
  },
  {
    id: 'dish_102',
    name: '麻辣烫',
    category: '快餐',
    price: 24,
    emoji: '🍲',
    desc: '自选荤素',
    enabled: true
  },
  {
    id: 'dish_103',
    name: '冒菜',
    category: '快餐',
    price: 24,
    emoji: '🍲',
    desc: '一锅煮川味',
    enabled: true
  },
  {
    id: 'dish_104',
    name: '鱼香茄子盖饭',
    category: '快餐',
    price: 22,
    emoji: '🍛',
    desc: '快餐经典',
    enabled: true
  },
  {
    id: 'dish_105',
    name: '卤肉盖饭',
    category: '快餐',
    price: 24,
    emoji: '🍛',
    desc: '香而不腻',
    enabled: true
  },
  {
    id: 'dish_106',
    name: '意式披萨',
    category: '快餐',
    price: 32,
    emoji: '🍕',
    desc: '烤至焦香',
    enabled: true
  },
  {
    id: 'dish_107',
    name: '日式拉面',
    category: '快餐',
    price: 30,
    emoji: '🍜',
    desc: '汤浓面劲',
    enabled: true
  },
  {
    id: 'dish_108',
    name: '韩式石锅拌饭',
    category: '快餐',
    price: 26,
    emoji: '🍲',
    desc: '锅巴香脆',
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
