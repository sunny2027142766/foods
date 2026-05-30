const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()
const subscribers = db.collection('subscribers')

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

  const exist = await subscribers.where({ openid: OPENID }).limit(1).get()
  const payload = {
    openid: OPENID,
    templateId,
    enabled: true,
    updatedAt: now
  }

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

  return {
    ok: true,
    openid: OPENID
  }
}
