/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.9',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2027-01-01',
  notes: '新增卡密授权激活：电脑端和安卓端首次输入卡密自动绑定设备，之后本地离线校验；同一张卡密换到其他设备无法重复激活。',
  changes: [
    '首次打开若未激活，会进入激活页；页面自动显示本机机器码，输入卡密即可完成绑定并进入主界面。',
    '卡密为一次性批量生成，云端只保存卡密哈希与绑定设备，不保存卡密明文；授权凭证由云函数用 RSA 私钥签发，客户端只带公钥，后续启动离线验签。',
    '同一张卡密绑定一台设备，换设备会被拒绝；需要换机或重装时，可在云端卡密库解绑后用原卡密重新激活。',
    '电脑端与安卓端同步接入激活流程；已激活设备重启后保持激活，不需要每次联网。'
  ],
  apkSha: '5c0a456b5582951e3067423b057b8204dca2e781fa01a7e1a358be584459f68e',
  exeSha: '24c7e9abf779d4549d763bebec1fbe2a48f2a9a268be329ff79ffe0c58aa5f1b',
  apkSize: '1.8 MB',
  exeSize: '37.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;
