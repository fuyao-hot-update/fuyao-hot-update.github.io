/* 本机更新清单：电脑端服务随项目一起升级，手机 App 通过它判断是否有新版。 */
window.FuyaoVersion = {
  version: '13.9.6',
  apk: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotLocal.apk',
  exe: 'https://github.com/huuohuo/fuyao-hot/releases/latest/download/FuyaoHotSetupCN.exe',
  date: '2026-12-29',
  notes: '修复电脑端 USB 数据线识别（安装包补齐 adb 并优化检测反馈），同时修复手机端云端同步与 USB 同步：缺少的记录会并发补齐并显示进度。',
  changes: [
    '电脑端安装包与同步脚本携带 adb，插线并开启 USB 调试后自动建立 USB 直连；「检测 USB」按钮增加检测中与结果提示。',
    '手机端「与电脑同步」识别 USB 直连的 127.0.0.1，并发拉取并显示同步进度，不再逐条拉取导致长时间没反应。',
    '手机端同步遇到之前删除过的记录会提示「恢复并同步」，设置页也提供「恢复已删除记录」入口，不再只同步剩下几条。',
    '手机端云端同步改为并行选择最新源，取消每次最多 120 条的限制，记录并发下载并显示已处理进度，一次补齐全部缺档。',
    '手机端记录下载优先走 GitHub raw / Pages，jsDelivr 遇到 50MB 包限制返回 403 时快速切换其他源并在本次同步内跳过失败源。'
  ],
  apkSha: '65e1f3d76bf3038def2234973aa526cc1f3b96e6b9c3bcbfa4897d316f29d290',
  exeSha: '73f7e77f0ba4aabc2e9d7216fdef6361b90763769596beae4ea5836c1bc9fe2d',
  apkSize: '1.8 MB',
  exeSize: '37.7 MB',
  url: 'https://huuohuo.github.io/fuyao-hot/download/'
};
// 页面自身版本：所有页面的「当前版本」都以这个文件为唯一来源，不再各处硬编码
window.APP_VERSION = window.FuyaoVersion.version;