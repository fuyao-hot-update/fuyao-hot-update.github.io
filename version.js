/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.5',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-28',
  notes: '电脑端「推送云端」把同小时只留离整点最近记录的规则扩展到全部历史，自动清理云端历史旧档。',
  changes: [
    '推送云端每次会检查全部云端历史：同一小时只保留离整点最近的一条，其余旧档及其对应的记录文件与时点索引一并清理。',
    '清理只删除会被手机同步忽略的重复旧档，不改变手机看到的历史数据；最近 24 小时缺失或东财残缺的小时仍照常补传。',
    '替换保留规则与手机同步一致：按小时比较分钟数，分钟越小越靠近整点；这一小时只有一条记录时原样保留。'
  ],
  apkSha: 'bfd983910dd7a8ddd412cbdf2c957d42d74c56f65c5563de442f7c6345175452',
  exeSha: '3db5b808457f60d604c414748883b4c507e4fc27999f4abbcc5996de16eaa0a0',
  apkSize: '1.8 MB',
  exeSize: '33.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;