/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.10',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2027-01-02',
  notes: '启动、首屏加载与云端同步进度优化：同步时显示实时进度条，启动与首屏响应更快。',
  changes: [
    '云端同步（设置 → 连接与同步 → 云端数据同步）新增实时进度条：显示当前阶段、百分比与已处理/已新增数量；完成后提示“同步完成 100%”再收起。',
    '首屏加载优化：记录列表接口启用 gzip 压缩（约 313KB → 22KB），最新记录/上一档/连板三路并发取数先出主表；分时归档改为异步读写，不再阻塞界面。',
    '启动速度优化：Windows 桌面壳改为本地服务与 WebView2 并行初始化，首次进入加速，开屏收尾更利落。'
  ],
  apkSha: 'f9edc9e696b3113f54a2b8ebb4ec980b898958913a837ccea6114d8d96c3b6b2',
  exeSha: 'c687a0a2c0da834cc783959e765aaf6fb7dc9ee60c152a53ab7c76c0e64ed9b9',
  apkSize: '1.8 MB',
  exeSize: '37.8 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;
