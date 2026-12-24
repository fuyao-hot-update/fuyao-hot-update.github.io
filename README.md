<div align="center">
  <img src="icon-512.png" width="112" alt="聚焦应用图标">
  <h1>聚焦 · 固定更新清单</h1>
  <p>固定更新清单托管 · 安装包与使用说明在主仓库</p>
  <p>
    <a href="https://dzm520.github.io/ths-fupangongju-fuyao-24h/download/"><img alt="下载页" src="https://img.shields.io/badge/下载页-GitHub%20Pages-e8384f?style=flat-square"></a>
    <a href="https://dzm520.github.io/ths-fupangongju-fuyao-24h/manual/"><img alt="使用说明" src="https://img.shields.io/badge/使用说明-看这一份-e99043?style=flat-square"></a>
    <a href="https://fuyao-hot-update.github.io/version.js"><img alt="固定更新清单" src="https://img.shields.io/badge/更新清单-version.js-0078d4?style=flat-square"></a>
    <img alt="Public Read Only" src="https://img.shields.io/badge/访问-公开只读-6b7280?style=flat-square">
  </p>
</div>

---

## 这是什么

`fuyao-hot-update` 是「聚焦」的独立固定更新托管组织。这里核心只放一个 `version.js`，用来让客户端检查最新版本；以后更换 GitHub 用户名或主仓库名时，固定更新地址不受影响。

## 界面预览

![高频页面预览](preview.jpg)

## 文件说明

| 文件 | 用途 |
| --- | --- |
| [`version.js`](version.js) | 客户端检查更新用的最新版本号、更新说明与安装包地址 |
| [`icon-512.png`](icon-512.png) / [`preview.jpg`](preview.jpg) | README 展示用的应用图标与界面预览图 |

- 固定更新地址：<https://fuyao-hot-update.github.io/version.js>
- 安装包与使用说明仍在主仓库：[DZM520/ths-fupangongju-fuyao-24h](https://github.com/DZM520/ths-fupangongju-fuyao-24h)
- 下载页：<https://dzm520.github.io/ths-fupangongju-fuyao-24h/download/>

## 维护方式

- 发版后把主仓库的 `public\version.js` 同步到本仓库根目录 `version.js`。
- 本组织和仓库名不要修改，否则固定更新地址会失效。
- 只有 Owner 可以写入；其他用户只能读取，不能修改。

## 安全与声明

- 本仓库只存放公开更新清单和 README 展示图，不含 API Key、用户数据或安装包。
- 本项目仅供学习研究，不构成投资建议。
