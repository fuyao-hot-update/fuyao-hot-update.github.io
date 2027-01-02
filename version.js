/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.11',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2027-01-02',
  notes: '修复云端同步在某个 CDN 连接异常时卡在「读取云端索引…」不继续的问题；并保留同步进度条与已有效果。',
  changes: [
    '修复云端同步卡在「读取云端索引…」的问题：任一 CDN 源连接异常（如 cdn.jsdelivr.net 连接被重置）时，同步不再无限等待该源，自动用已返回的源继续并完成同步。',
    '同步进度条保留实时阶段/百分比显示，完成后显示「同步完成 100%」，按钮自动恢复可点。'
  ],
  apkSha: 'd6a9eea3f79105b76d6ad166a62088aa9535ee6b5a08755d022ad3c2c64b5d52',
  exeSha: 'f4f296bcd01cc9862115d38724140e0731468c345b0d9ef00c961fada584a3f8',
  apkSize: '1.8 MB',
  exeSize: '37.8 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;
