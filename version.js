/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.3',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-28',
  notes: '新增电脑端「推送云端」，把本机最近 24 小时记录一键上传给手机同步。',
  changes: [
    '设置 → 数据同步新增「推送云端」：把本机最近 24 小时记录里云端缺失或东财名次残缺的小时补传上去，云端已完整的小时不重复上传。',
    '推送时一并更新云端榜单明细与时点连板快照，手机稍后点「立即同步」即可看到本机完整数据。',
    '上传采用单次原子提交，遇到云端自动抓取并发写入时自动重试合并。'
  ],
  apkSha: 'd3b4ffab1335e7fde45f40ba16120aeef70451e6d1f82dd3c8dac889191d17c2',
  exeSha: '3045729f72d236b2f0435ab846bd8ed32d45e5a682c5c3388ebe029aa249586f',
  apkSize: '1.8 MB',
  exeSize: '33.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;