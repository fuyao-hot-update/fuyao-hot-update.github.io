/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.8',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-29',
  notes: '高频页、排名页和手机端高频页新增「综合」名次口径：与 24h 页同一套同花顺/东财加权算法（默认 70/30），长按或右键「综合」可调节同花顺与东财占比，手机和电脑共用同一权重。',
  changes: [
    '电脑端高频页、排名页与手机端高频页新增「综合」口径，综合名次 = 同花顺名次 × 权重 + 东财名次 ×（1−权重），只有单一数据源的股票直接使用该源名次。',
    '长按或右键「综合」按钮可打开权重浮层，5%~95% 按 5% 步进调节同花顺与东财占比，支持恢复默认 70%；权重在三页与 24h 页之间实时共用。',
    '综合口径下，上榜档数、前 N 名次数、区间最好/最新名次、名次序列与排名走势图都按综合名次计算；与同花顺、东财口径可随时切换。',
    '高频页与排名页的股票统计改为分别显示同花顺、东财各自的最好名次，修复在东财口径下把同花顺最好名次标成东财的问题。'
  ],
  apkSha: 'c753136030f1dd3fb4d89553f0d9a5894a6ed1773b2c24130857dcd5a2be7b7f',
  exeSha: '81e750a67572a3c8a8874629d61810f1a5f1a8344d518dd28ddb8e0eb0fa95fa',
  apkSize: '1.8 MB',
  exeSize: '37.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;