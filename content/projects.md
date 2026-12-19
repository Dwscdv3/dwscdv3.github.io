# 项目<span class="ai-byline">本页文字由 AI 撰写</span>

<link rel="stylesheet" href="styles/project-frames.css">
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
.project-credit {
    margin: .55em 0;
    font: 400 clamp(15px, 1.25vw, 19px)/1.6 "Microsoft YaHei", sans-serif;
    text-align: center;
    text-wrap: balance;
}
.project-list .logo { max-width: 8em; }
.project-list .gb-screen { max-width: 320px; image-rendering: pixelated; }
.project-list .weather { max-height: 13em; object-fit: contain; }
.project-list .player { width: auto; max-width: 100%; }
@media (min-width: 661px) and (max-width: 1365px) {
    .project-list:has(.player) th { width: 304px; }
}
.project-list .pixel-sample { max-width: 256px; image-rendering: pixelated; }
.project-list .loop-shot { image-rendering: pixelated; }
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
.web-experiments {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: .5em 1.6em;
    margin: 1em 0 2em;
    font-size: clamp(16px, 1.4vw, 21px);
}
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
@media (max-width: 335px) {
    .project-list th:has(.player) { padding-inline: 0; }
}
</style>

## Game Boy 作品集

<table class="project-list" aria-label="Game Boy 作品集">
  <tbody>
    <tr>
      <th scope="row"><a href="#/project/game-boy"><img class="gb-screen" src="images/projects/game-boy/gblinez.png" width="160" height="144" alt="gblinez，九行九列的棋盘上用不同花纹区分彩珠"></a></th>
      <td>
        <strong>从汇编游戏到 Rust 模拟器</strong>
        <p>初代 Game Boy 只能显示四级灰度，棋盘游戏 gblinez 用七种花纹区分棋子。作品集还收录了贪吃蛇、影绘视频播放器 BadBoy 和实验性模拟器 gamecrab。</p>
        <div class="actions">
          <a href="#/project/game-boy">查看作品</a>
          <a href="https://github.com/Dwscdv3/gblinez/releases/tag/v1.0" rel="noopener">gblinez ROM ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 生命游戏

<table class="project-list" aria-label="Hercules 生命游戏">
  <tbody>
    <tr>
      <th scope="row"><a href="#/project/hercules"><span class="hercules-crt"><img src="images/projects/hercules/random100.png" width="720" height="348" alt="随机开局的第 100 代，按 4∶3 显示的琥珀色 Hercules 画面"></span></a></th>
      <td>
        <strong>Hercules 上的康威生命游戏</strong>
        <p>这款 DOS 程序用 8086 汇编实现，在 240 × 174 的网格上演算细胞的生灭。程序占 1,166 字节，每份初始图案占 5,220 字节。</p>
        <div class="actions">
          <a href="#/project/hercules">对照不同世代</a>
          <a href="https://github.com/Dwscdv3/GameOfLife-DOS-Hercules" rel="noopener">GitHub ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## WindowsLoop

<p class="project-credit">2026.11 · Vibe Coding · 代码由 AI 编写，关卡由 Dwscdv3 设计</p>

<table class="project-list" aria-label="WindowsLoop">
  <tbody>
    <tr>
      <th scope="row"><a href="#/project/windowsloop"><img class="loop-shot" src="images/projects/windowsloop/boxes-0.png" width="600" height="400" alt="箱子 2，角色、压力板和木箱在同一座平台上，右边是宝石"></a></th>
      <td>
        <strong>拖动桌面窗口，把两段路接起来</strong>
        <p>每个窗口里都有一块独立的地图。把两个窗口的边缘贴在一起，角色就能走过接缝。这个 Windows 版本改编自 SardineFish 的同名游戏，还带有关卡和图块编辑器。</p>
        <div class="actions">
          <a href="#/project/windowsloop">窗口拼接与操作说明</a>
          <a href="https://github.com/Dwscdv3/WindowsLoop-Remake" rel="noopener">GitHub ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 早期 Windows 作品

<table class="project-list" aria-label="早期 Windows 作品回顾">
  <tbody>
    <tr>
      <th scope="row"><a href="#/project/early-windows#猜数字"><img loading="lazy" src="images/projects/early-windows/snake.png" width="1030" height="640" alt="2014 年的贪吃蛇，彩色的 Snake 五个字母都是按钮"></a></th>
      <td>
        <strong>四个 Windows 小游戏</strong>
        <p>2014 年 6 月至 2015 年 1 月的四款游戏，依次为猜数字、俄罗斯方块、贪吃蛇和扫雷。时间线对比了不同版本的源码，记录了俄罗斯方块何时加入计分，以及扫雷为何会把 75 秒显示成 15 秒。</p>
        <div class="actions"><a href="#/project/early-windows#猜数字">小游戏时间线</a></div>
      </td>
    </tr>
    <tr>
      <th scope="row"><a href="#/project/early-windows#音乐播放器"><picture>
        <source media="(max-width: 367px)" srcset="images/projects/early-windows/player-compact.png" width="272" height="300">
        <img class="player" loading="lazy" src="images/projects/early-windows/player.png" width="304" height="298" alt="Music Player 正在播放测试曲目《像素漫游》，当前进度 1 分 02 秒">
      </picture></a></th>
      <td>
        <strong>音乐播放器</strong>
        <p>2014 年的 Music Player 留存了 WPF 和 WinForms 两套工程。后期的 WinForms 版支持播放列表、曲目标签、全局热键和十段均衡器。</p>
        <div class="actions">
          <a href="#/project/early-windows#音乐播放器">版本沿革</a>
          <a href="#/project/early-windows">旧作时间线 · 2014–2016</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 浮点游乐场

<table class="project-list" aria-label="浮点游乐场">
  <tbody>
    <tr>
      <th scope="row"><a href="#/project/floating-point"><img loading="lazy" src="images/projects/floating-point/binary32.png" width="1568" height="522" alt="Windows 版浮点游乐场显示 6.5 的符号位、指数和小数部分"></a></th>
      <td>
        <strong>同一个数，三种精度</strong>
        <p>在网页上切换 16、32 和 64 位，翻转任意一位，看符号、指数和尾数怎样决定结果。试试连续加十次 0.1，哪一种会恰好得到 1？</p>
        <div class="actions">
          <a href="#/project/floating-point">在线翻位与图解</a>
          <a href="#/project/floating-point#精度与舍入">精度与舍入</a>
          <a href="https://github.com/Dwscdv3/FloatingPointPlayground/releases/tag/v0.2.1" rel="noopener">Windows 版 v0.2.1 ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## BitmapCode

<table class="project-list" aria-label="BitmapCode">
  <tbody>
    <tr>
      <th scope="row"><a href="images/projects/bitmap-code/Hue4.bmp" external download><img class="pixel-sample" loading="lazy" src="images/projects/bitmap-code/Hue4.bmp" width="16" height="10" alt="用 Hue4 编码的 16 × 10 位图，点击下载原始 BMP"></a></th>
      <td>
        <strong>把文字和文件存进像素</strong>
        <p>「像素排成一行，文字藏在其中。」这句话用 UTF-8 编码占 42 字节。图中最上方的四行记录编码类型和数据长度，从第五行开始，每个彩色像素存 4 位数据。</p>
        <p>下面四张原始 BMP 都能解码出同一句话。缩放或转成 JPEG 可能破坏数据。</p>
        <div class="actions">
          <a href="images/projects/bitmap-code/Monochrome.bmp" external download>黑白 BMP</a>
          <a href="images/projects/bitmap-code/Hue2.bmp" external download>Hue2</a>
          <a href="images/projects/bitmap-code/Hue4.bmp" external download>Hue4</a>
          <a href="images/projects/bitmap-code/RGB24.bmp" external download>RGB24</a>
          <a href="https://github.com/Dwscdv3/BitmapCode" rel="noopener">源码与图形界面 ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## CM 2D

<table class="project-list" aria-label="CustomMap2D">
  <tbody>
    <tr>
      <th scope="row"><a href="images/projects/cm2d/-1000.png" external download><img class="pixel-sample" loading="lazy" src="images/projects/cm2d/-1000.png" width="256" height="128" alt="用 1.16 色表绘制的 Julia 集分形，宽度正好占两张地图"></a></th>
      <td>
        <strong>CustomMap2D · Minecraft 地图画生成器</strong>
        <p>把图片处理成指定色表，宽高都取 128 的整数倍，再用负整数命名。示例图 -1000.png 宽 256、高 128，转换后左半张是 map_-1000.dat，右半张是 map_-1001.dat。</p>
        <p>v1.1 面向 Minecraft 1.16，v1.0 面向 1.12。示例使用 1.16 的 Full 色表。</p>
        <div class="actions">
          <a href="images/projects/cm2d/-1000.png" external download>下载示例 PNG</a>
          <a href="https://github.com/Dwscdv3/CustomMap2D/releases/tag/v1.1" rel="noopener">v1.1 ↗</a>
          <a href="https://github.com/Dwscdv3/CustomMap2D/releases/tag/v1.0" rel="noopener">v1.0 ↗</a>
          <a href="https://github.com/Dwscdv3/CustomMap2D#how-to-use" rel="noopener">使用说明 ↗</a>
          <a href="https://github.com/Dwscdv3/CustomMap2D/tree/master/extra" rel="noopener">色表 ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 七色彩珠 · 网页重制版

<p class="project-credit">2026.12 · Vibe Coding · 网页版代码由 AI 编写</p>

<div class="project-links">
  <a href="#/project/sevenball">项目介绍</a>
  <a href="https://github.com/Dwscdv3/sevenball-web" rel="noopener">GitHub ↗</a>
</div>

<table class="project-list" aria-label="七色彩珠 网页版本对比">
  <tbody>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/sevenball/classic.html" external data-replace><img loading="lazy" src="images/projects/sevenball-classic.webp" width="774" height="644" alt="忠实复刻版，经典窗口、木纹棋盘和计分台"></a></th>
      <td>
        <strong>忠实复刻版</strong>
        <p>保留原版木纹棋盘、彩珠跳动动画、计分台和经典 Windows 菜单。</p>
        <div class="actions">
          <a class="play" href="https://dwscdv3.com/play/sevenball/classic.html" external data-replace aria-label="开始游戏，忠实复刻版">开始游戏</a>
          <a href="https://dwscdv3.com/play/sevenball/classic.min.html" external data-replace aria-label="忠实复刻版，无损压缩">最小化版 · 263.6 KB</a>
        </div>
      </td>
    </tr>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/sevenball/modern.html" external><img loading="lazy" src="images/projects/sevenball-modern.webp" width="774" height="644" alt="现代重制版，七色彩珠、下一组预告和悔棋按钮"></a></th>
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

<p class="project-credit">2026.12 · Vibe Coding · 网页版代码由 AI 编写</p>

<div class="project-links">
  <a href="#/project/llk3">项目介绍</a>
  <a href="https://github.com/Dwscdv3/llk3-web" rel="noopener">GitHub ↗</a>
</div>

<table class="project-list" aria-label="连连看3 网页版本对比">
  <tbody>
    <tr>
      <th scope="row"><a href="https://dwscdv3.com/play/llk3/classic.html" external><img loading="lazy" src="images/projects/llk3-classic.webp" width="774" height="644" alt="忠实复刻版，Windows 窗口和简单难度棋盘"></a></th>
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
      <th scope="row"><a href="https://dwscdv3.com/play/llk3/modern.html" external><img loading="lazy" src="images/projects/llk3-modern.webp" width="774" height="644" alt="现代重制版，普通难度棋盘和触屏操作栏"></a></th>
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

<p class="project-credit">2026.11 · Vibe Coding · 代码由 AI 编写</p>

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

## 微天气

<p class="project-credit">2026.10 · Vibe Coding · 代码由 AI 编写</p>

<table class="project-list" aria-label="微天气">
  <tbody>
    <tr>
      <th scope="row"><a href="images/projects/miniweather.png" external target="_blank" rel="noopener"><img class="weather" loading="lazy" src="images/projects/miniweather.png" width="462" height="726" alt="放大查看微天气的城市标签、逐小时温度曲线和七天预报"></a></th>
      <td>
        <strong>Windows 桌面天气预报</strong>
        <p>同一窗口显示天气实况、未来 24 小时的气温和降水量，以及七天预报。界面使用 Win32 和 GDI 绘制。</p>
        <small>默认使用 Open-Meteo，无需密钥。也可以配置和风天气。</small>
        <div class="actions">
          <a href="images/projects/miniweather.png" external target="_blank" rel="noopener">查看原图</a>
          <a href="https://github.com/Dwscdv3/miniweather-win32#构建" rel="noopener">源码与构建说明 ↗</a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 网页实验

<div class="web-experiments">
  <a href="https://www2.dwscdv3.com/WebWTF/startrail/" external target="_blank" rel="noopener">星轨 ↗</a>
  <a href="https://www2.dwscdv3.com/WebWTF/GenderField/" external target="_blank" rel="noopener">无序选择器 ↗</a>
  <a href="https://www2.dwscdv3.com/Text2Image/" external target="_blank" rel="noopener">文字排版预览 ↗</a>
</div>
