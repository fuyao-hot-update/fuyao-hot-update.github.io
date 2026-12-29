/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.7',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-29',
  notes: '修复云端同步偶尔拉不到最新记录：电脑端与手机端都改为按更新时间选最新云端索引，不再被滞后的 CDN 旧缓存误判为“已全部覆盖”。',
  changes: [
    '电脑端「立即同步」按云端索引的更新时间选最新源，旧 CDN 缓存不会再因为条数更多而压过最新索引；本机缺少的整点记录会自动补齐。',
    '手机端云端同步改为按真实时间戳比较各源更新时间（兼容小时不补零），同一天不同小时更新也能选对最新一份。',
    '补充云端选源回归测试，覆盖旧缓存时间更早但条数更多、同天 9:45 与 14:45 比较、相同时刻选去重后小时点更多等场景。'
  ],
  apkSha: '0ed3592a7800715636f359179d7ab0fd0e0270d28de477cf6040b9b44bbcbab2',
  exeSha: 'f96373ccbda7a80c20c3fbe935f7b584e5d8a0dee26aefc14e1ba0e30f94590a',
  apkSize: '1.8 MB',
  exeSize: '37.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;