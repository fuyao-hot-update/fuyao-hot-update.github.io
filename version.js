/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.1',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-27',
  notes: '修复开机自启或藏到托盘后窗口空白、打开很慢的问题，启动与唤起更稳定。',
  changes: [
    '修复开机自启（--min）在首次页面加载未完成时提前隐藏并挂起 WebView2，导致唤起后只剩底色和顶部时钟的空白问题。',
    '托盘恢复时同步窗口与网页控件的可见状态，并自动校验画面；检测到空白会自动重新加载恢复。',
    '首次页面加载完成前不再自动收起窗口；加载中途点击图标会保持窗口打开并正常显示，不再卡在后台挂起。'
  ],
  apkSha: '8f40614debfe8fb709483db0a70d9643756552b6c3b79d65d92d21fe0b9ce3e8',
  exeSha: '76922fece00a9dd659ce70933cfafa905b35e01fa7f62f16d0cddb873f38f724',
  apkSize: '1.8 MB',
  exeSize: '33.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;