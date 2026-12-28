/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.4',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-28',
  notes: '电脑端「推送云端」遇到同一小时多条记录时，只保留离整点最近的一条，替换云端旧档，与手机同步逻辑一致。',
  changes: [
    '推送云端按小时比较本机与云端记录：保留离整点最近的一条，同时清理云端同小时其余旧档及其时点索引。',
    '云端最近档已完整且不比本机远时不再重复上传；本机整点档更近时直接替换云端旧档，手机同步结果与电脑一致。',
    '云端缺失或东财名次残缺的小时仍会补传，手机稍后点「立即同步」即可看到完整数据。'
  ],
  apkSha: '788bcf5178f1e635a847e329873b7d11a0b2e928e980fd669ad9be416454431a',
  exeSha: '6d50ea6e7c45c0c335336eac608f681652534b31a887c87416eb805d4c0902b7',
  apkSize: '1.8 MB',
  exeSize: '33.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;