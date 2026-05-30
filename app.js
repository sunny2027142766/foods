// app.js
App({
  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: wx.cloud.DYNAMIC_CURRENT_ENV,
        traceUser: true
      })
    }
  },

  globalData: {
    // 在微信公众平台配置订阅消息模板后，把模板 ID 填到这里。
    orderTemplateId: 'epvJS60qv7UTJ9xVpcyUc1rtqxhxVwUDWoU263aKrIg'
  }
})
