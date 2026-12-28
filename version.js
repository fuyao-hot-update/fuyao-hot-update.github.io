/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.2',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-28',
  notes: '修复手机端东财排名偶发缺失，提升自动抓取与云端同步稳定性。',
  changes: [
    '东财人气榜抓取增加失败重试；连续失败时放弃残缺档并等待下一轮补抓，不再出现东财整列空白。',
    '手机端同步云端记录时保留东财榜外股票与完整东财名次，并自动补全近期缺失东财数据的记录。',
    '本机服务与手机端同步加入东财重试逻辑，减少网络抖动造成的排名缺失。'
  ],
  apkSha: '6c315f2b3b26cc83237b7d55335bad936cb9bba4d5ba0c893d1c98bcfa889cbb',
  exeSha: '13530494fb7be03b78cb3438365756ed6341c762bc35663227ab0d833137072c',
  apkSize: '1.8 MB',
  exeSize: '33.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;