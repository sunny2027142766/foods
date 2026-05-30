# 恋爱小饭桌小程序

给女朋友使用的多功能微信小程序 MVP，包含点餐、菜谱管理、饭点提醒配置和内置小游戏。

## 当前功能

- 首页：展示饭点提醒、最近订单、今日推荐和快捷入口。
- 点餐：选择菜品、饭点、备注并生成点餐记录。
- 管理：默认口令 `0520`，支持新增菜品、上下架、删除、设置午餐/晚餐提醒时间、处理订单。
- 小游戏：甜点记忆牌、心动反应力、今天吃什么，最高分保存在本地。

## 开发运行

1. 使用微信开发者工具打开当前目录。
2. AppID 可先使用游客或测试号。
3. 编译后从底部 Tab 进入各功能页面。
4. 项目已把本地调试基础库设为 `2.29.2`，并把 Skyline 生效起始版本设为 `2.29.2`。上线前还需要在微信公众平台设置线上最低基础库版本，避免低版本客户端走 WebView 时出现差异。

## 后续接入真实通知

当前版本是纯前端 MVP，饭点提醒时间和订阅授权入口已经做好。微信小程序不能只靠前端在后台定时给用户发消息，正式发送需要接入：

- 云开发数据库：保存用户、菜谱、订单、提醒时间。
- 订阅消息模板：在 `app.js` 的 `orderTemplateId` 填入模板 ID。
- 云函数定时触发器：按提醒时间扫描需要通知的用户并调用订阅消息接口。

这样就能实现饭点自动提醒女朋友点餐。

### 接入步骤

1. 在微信公众平台开通“订阅消息”，选择一个饭点提醒类模板，拿到模板 ID。
2. 把模板 ID 填到 `app.js` 的 `globalData.orderTemplateId`。
3. 在微信开发者工具里开通云开发，创建云环境。
4. 上传并部署 `cloudfunctions/registerSubscriber` 和 `cloudfunctions/notifyOrderSuccess` 两个云函数，部署时安装依赖。
5. 你和女朋友各自进入点餐页，点击“开启饭点订阅提醒”，同意授权后会写入 `subscribers` 集合。
6. 之后任意一方点餐成功，小程序会调用 `notifyOrderSuccess` 云函数，给 `subscribers` 集合里所有启用的用户发送点餐成功通知。

当前已实现的通知场景：

- 触发时机：点餐提交成功后。
- 接收人：所有点击过“开启饭点订阅提醒”并同意授权的用户。
- 数据集合：`subscribers`。
- 云函数：`registerSubscriber` 负责登记订阅人，`notifyOrderSuccess` 负责群发。

建议的数据表：

- `users`：`openid`、昵称、是否允许提醒。
- `menus`：菜名、分类、价格、描述、上下架状态。
- `orders`：`openid`、菜品数组、饭点、备注、订单状态。
- `reminders`：`openid`、午餐时间、晚餐时间、是否启用、最近发送时间。

发送逻辑要注意：订阅消息不是永久授权，用户每次授权通常只能发送一次对应模板消息；如果要长期饭点提醒，需要在合适的交互点反复引导授权，或使用服务通知/企业微信等更适合长期触达的方案。

`notifyOrderSuccess` 里的模板字段目前按你的订阅模板写：

- `thing2`：点餐内容
- `thing17`：商品明细
- `thing9`：备注

如果你的模板关键词不是这些字段，修改 `cloudfunctions/notifyOrderSuccess/index.js` 里的 `buildTemplateData` 即可。

官方文档入口：

- `wx.requestSubscribeMessage`：https://developers.weixin.qq.com/miniprogram/dev/api/open-api/subscribe-message/wx.requestSubscribeMessage.html
- 订阅消息发送：小程序服务端 `subscribeMessage.send`
- 云开发定时触发器：微信云开发 Cloud Functions Triggers
