# 项目

<style>
.project-list {
    display: table;
    width: 100%;
    table-layout: fixed;
    margin: .6em auto 2em;
    font-size: clamp(16px, 1.4vw, 21px);
    background: rgba(0, 0, 0, .35);
}
.project-list tr { border-block: 1px solid rgba(255, 255, 255, .3); }
.project-list th, .project-list td { padding: 1em; }
.project-list th { width: 31%; padding-right: 0; }
.project-list tr:nth-child(odd) th { background: rgba(127, 127, 127, .25); }
.project-list img { display: block; width: 100%; height: auto; margin: auto; }
.project-list .logo { max-width: 8em; }
.project-list strong { font: 400 1.2em "Microsoft YaHei", sans-serif; }
.project-list p { margin: .4em 0 .65em; text-wrap: pretty; }
.project-list p span { white-space: nowrap; }
.project-list small { display: block; margin: -.3em 0 .7em; font-size: .88em; }
.project-list .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: .5em 1.2em;
}
.project-links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.2em;
    margin: .65em 0;
    font-size: .9em;
    justify-items: start;
}
.project-links a:first-child { justify-self: end; }
.project-list .play {
    display: inline-block;
    padding: .24em .85em;
    border: 1px solid currentColor;
    border-radius: .3em;
    background: rgba(0, 0, 0, .25);
}
.project-list .play::before { content: "▶"; font-size: .75em; margin-right: .55em; }
@media (max-width: 660px) {
    .project-list, .project-list tbody, .project-list tr { display: block; }
    .project-list td, .project-list th { display: block; width: auto; }
    .project-list th { padding: 1em 1em 0; }
    .project-list td { border: none; }
}
</style>

## 七色彩珠 · 网页重制版

<div class="project-links">
  <a href="#/project/sevenball">项目介绍</a>
  <a href="https://github.com/Dwscdv3/sevenball-web" rel="noopener">GitHub ↗</a>
</div>

<table class="project-list" aria-label="七色彩珠 网页版本对比">
  <tbody>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/sevenball/classic.html" external target="_blank" rel="noopener"><img src="images/projects/sevenball-classic.webp" width="774" height="644" alt="忠实复刻版，经典窗口、木纹棋盘和计分台"></a></th>
      <td>
        <strong>忠实复刻版</strong>
        <p>保留原版木纹棋盘、彩珠跳动动画、计分台和经典 Windows 菜单。</p>
        <div class="actions">
          <a class="play" href="https://dwscdv3.com/play/sevenball/classic.html" external target="_blank" rel="noopener" aria-label="开始游戏，忠实复刻版">开始游戏</a>
          <a href="https://dwscdv3.com/play/sevenball/classic.min.html" external target="_blank" rel="noopener" aria-label="忠实复刻版，无损压缩">最小化版 · 263.6 KB</a>
        </div>
      </td>
    </tr>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/sevenball/modern.html" external><img src="images/projects/sevenball-modern.webp" width="774" height="644" alt="现代重制版，七色彩珠、下一组预告和悔棋按钮"></a></th>
      <td>
        <strong>现代重制版</strong>
        <p>点选或拖动彩珠，横竖斜五连消除。支持路径预览、悔棋和自动续局。</p>
        <div class="actions">
          <a class="play" href="https://dwscdv3.com/play/sevenball/modern.html" external aria-label="开始游戏，现代重制版">开始游戏</a>
          <a href="https://dwscdv3.com/play/sevenball/modern.min.html" external aria-label="现代重制版，无损压缩">最小化版 · 56.1 KB</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 连连看3 · 网页重制版

<div class="project-links">
  <a href="#/project/llk3">项目介绍</a>
  <a href="https://github.com/Dwscdv3/llk3-web" rel="noopener">GitHub ↗</a>
</div>

<table class="project-list" aria-label="连连看3 网页版本对比">
  <tbody>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/llk3/classic.html" external><img src="images/projects/llk3-classic.webp" width="774" height="644" alt="忠实复刻版，Windows 窗口和简单难度棋盘"></a></th>
      <td>
        <strong>忠实复刻版</strong>
        <p>画面追求像素级还原，复现原版 Windows 窗口和菜单栏的操作体验。</p>
        <div class="actions">
          <a class="play" href="https://dwscdv3.com/play/llk3/classic.html" external aria-label="开始游戏，忠实复刻版">开始游戏</a>
          <a href="https://dwscdv3.com/play/llk3/classic.min.html" external aria-label="忠实复刻版，有损压缩">最小化版 · 1.81 MB</a>
        </div>
      </td>
    </tr>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/llk3/modern.html" external><img src="images/projects/llk3-modern.webp" width="774" height="644" alt="现代重制版，普通难度棋盘和触屏操作栏"></a></th>
      <td>
        <strong>现代重制版</strong>
        <p>支持鼠标和触屏，棋盘适配横竖屏。计时挑战和休闲模式独立排行。</p>
        <div class="actions">
          <a class="play" href="https://dwscdv3.com/play/llk3/modern.html" external aria-label="开始游戏，现代重制版">开始游戏</a>
          <a href="https://dwscdv3.com/play/llk3/modern.min.html" external aria-label="现代重制版，有损压缩">最小化版 · 1.62 MB</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 色廊

<div class="project-links">
  <a href="https://github.com/Dwscdv3/pixiv-PERView#第一次运行" rel="noopener">安装说明 ↗</a>
  <a href="https://github.com/Dwscdv3/pixiv-PERView" rel="noopener">GitHub ↗</a>
</div>

<table class="project-list" aria-label="色廊项目介绍">
  <tbody>
    <tr>
      <th scope="row"><a href="https://github.com/Dwscdv3/pixiv-PERView" rel="noopener"><img class="logo" src="images/projects/perview.png" width="256" height="256" alt="色廊"></a></th>
      <td>
        <strong>pixiv 本地画廊</strong>
        <p>同步收藏，跟踪关注作者的新作，按<span>标签</span>、评分和作品类型组合筛选。支持在本地浏览和整理插画、漫画、动图与小说。</p>
        <small>非官方工具。自动访问 pixiv 可能导致账号受限或被封禁。</small>
      </td>
    </tr>
  </tbody>
</table>
