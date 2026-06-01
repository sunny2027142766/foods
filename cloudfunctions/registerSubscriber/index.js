const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext()
  const now = db.serverDate()
  const templateId = event.templateId || ''

  if (!templateId) {
    return {
      ok: false,
      message: 'missing templateId'
    }
  }

  const payload = {
    openid: OPENID,
    templateId,
    enabled: true,
    updatedAt: now
  }

  try {
    const subscribers = db.collection('subscribers')
    const exist = await subscribers.where({ openid: OPENID }).limit(1).get()

    if (exist.data.length) {
      await subscribers.doc(exist.data[0]._id).update({
        data: payload
      })
    } else {
      await subscribers.add({
        data: {
          ...payload,
          createdAt: now
        }
      })
    }
  } catch (error) {
    return {
      ok: false,
      errorCode: error.errCode,
      errorMessage: error.errMsg || error.message || 'register subscriber failed'
    }
  }

  return {
    ok: true,
    openid: OPENID
  }
}
