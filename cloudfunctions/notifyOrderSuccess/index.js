const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 当前订阅模板字段：
// thing2=点餐内容，thing17=商品明细，thing9=备注。
function buildTemplateData(order) {
  const dishSummary = order.dishName || '点餐成功'
  const detail = `${order.mealTime || '今日'} · ${dishSummary}`

  return {
    thing2: {
      value: truncate(`${order.mealTime || '今日'}点餐成功`, 20)
    },
    thing17: {
      value: truncate(detail, 20)
    },
    thing9: {
      value: truncate(order.note || '快去看看她想吃什么', 20)
    }
  }
}

function truncate(value, maxLength) {
  const text = String(value || '')
  return text.length > maxLength ? text.slice(0, maxLength) : text
}

async function sendToSubscriber(subscriber, order) {
  try {
    await cloud.openapi.subscribeMessage.send({
      touser: subscriber.openid,
      templateId: subscriber.templateId,
      page: 'pages/order/order',
      data: buildTemplateData(order)
    })

    return {
      openid: subscriber.openid,
      ok: true
    }
  } catch (error) {
    return {
      openid: subscriber.openid,
      ok: false,
      errorCode: error.errCode,
      errorMessage: error.errMsg || error.message
    }
  }
}

exports.main = async (event) => {
  const order = event.order || {}
  let data = []
  try {
    const result = await db.collection('subscribers')
      .where({ enabled: true })
      .get()
    data = result.data || []
  } catch (error) {
    const message = String(error.errMsg || error.message || '')
    if (message.includes('collection not exists') || message.includes('DATABASE_COLLECTION_NOT_EXIST')) {
      return {
        ok: true,
        total: 0,
        success: 0,
        failed: [],
        results: [],
        warning: 'subscribers collection missing'
      }
    }
    throw error
  }

  const results = await Promise.all(data.map((subscriber) => sendToSubscriber(subscriber, order)))

  return {
    ok: true,
    total: data.length,
    success: results.filter((item) => item.ok).length,
    failed: results.filter((item) => !item.ok),
    results
  }
}
