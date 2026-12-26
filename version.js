/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.0',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-27',
  notes: '分时数据改为按月压缩存储，体积与文件数大幅下降；托盘隐藏自动释放内存，安装更新更稳更省心。',
  changes: [
    '分时明细改为按月压缩存储（月包），文件数从 31 万降至约 2.2 万、占用减少约八成；读取兼容旧数据，存储统计与归档计划更快。',
    '分时归档先回读校验再删除源文件，删除失败会明确记录，不再静默忽略。',
    '桌面端隐藏到托盘时自动挂起并降低 WebView2 内存占用，重新打开自动恢复显示。',
    '内置 Node 运行时升级到 22.23.2，修复运行环境相关兼容问题。',
    '清理第三方网盘残留配置与旧二维码，安装包统一下载地址为 GitHub Release 直链。',
    '新增发布前自动回归测试与每日服务探活，更新检查与日志更可靠。'
  ],
  apkSha: '052771c21ec1875f2d9154598fb4410853e5fdf806438d6423f85a454c5d4566',
  exeSha: 'c876d08edf417796425e521f9270a1ff0f1869a08cc2c2a12d844a92c0bc47ca',
  apkSize: '1.8 MB',
  exeSize: '33.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;