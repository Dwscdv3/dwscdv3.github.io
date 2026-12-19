# 早期 Windows 作品<span class="ai-byline">本页文字由 AI 撰写</span>

<style>
.win-entry, .win-notes {
    font-size: clamp(16px, 1.4vw, 21px);
    text-wrap: pretty;
}
.win-entry {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 36%;
    align-items: center;
    gap: 1.4em;
    padding: 1em 1.3em;
    margin: .9em 0 2em;
    background: rgba(0, 0, 0, .38);
    border-left: .16em solid rgba(213, 202, 255, .65);
}
.win-entry .when {
    font-family: "Microsoft YaHei", sans-serif;
    font-variant-numeric: tabular-nums;
    color: #e1d9ff;
}
.win-entry p { margin: .65em 0 0; }
.win-entry figure { margin: 0; }
.win-entry img { display: block; height: auto; margin: auto; }
.win-entry:has(.player-shots) { grid-template-columns: minmax(0, 1fr) minmax(320px, 36%); }
.win-entry .player-shots { display: flex; flex-wrap: wrap; justify-content: center; gap: .85em; }
.win-entry .board { image-rendering: pixelated; }
.win-entry .snake-screen { width: 100%; max-width: 515px; }
.win-entry .mine-screen { width: 12em; }
.win-entry.text-only { display: block; }
.win-notes { margin: 1.5em 0; }
@media (max-width: 720px) {
    .win-entry { grid-template-columns: minmax(0, 1fr); padding: 1em; gap: 1em; }
}
@media (max-width: 720px), (min-width: 980px) and (max-width: 1060px) {
    .win-entry:has(.player-shots) { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 347px) {
    .win-entry .player-shots { margin-inline: -1em; }
}
</style>

2014 至 2016 年间的七个 Windows 项目中，心算练习和音乐播放器保留了多个版本，四款小游戏记录了从 WinForms 到 WPF 的变化。2016 年的 DreamScene 则把视频播放用在了桌面背景上。

<div class="win-notes">各节按最早留存的记录排序。时间取自源码、编译产物和存档，均为北京时间。日期范围表示现存记录覆盖的时段。配图为旧源码重新编译后的界面。</div>

## 心算练习

<div class="win-entry">
  <div>
    <div class="when">2014.01.30 – 03.12 · VB.NET</div>
    <p>1 月 30 日的程序名为「加减法练习」。3 月 12 日的工程名为「D3数学心算」，主菜单有八种题型，包括 10、20、100 以内的加减法，以及 100 以内的乘法和整除。</p>
  </div>
  <figure><img src="images/projects/early-windows/arithmetic.png" width="266" height="256" alt="心算练习的主菜单，八种题型按难度分成四行"></figure>
</div>

## 音乐播放器

<div class="win-entry">
  <div>
    <div class="when">2014.05.23 – 09.08 · C#</div>
    <p>旧工程目录将 WinForms 版 Music Player 标为「第一个较大规模项目」。更早的一套 WPF 工程始于 5 月 23 日，25 日的代码已包含打开文件、播放、暂停和停止功能。</p>
    <p>WinForms 版最早的记录在 5 月 26 日。6 月 5 日的源码中出现了键盘钩子，6 月 12 日已有独立的设置窗口。按 Ctrl + Alt + ← 或 → 可以切换曲目。播放列表支持读取 MP3 和 FLAC 标签，菜单中的单曲循环叫「单曲洗脑」。</p>
    <p>后期版保留了 7 月 21 日的 Release 构建和 9 月 8 日的 Debug 构建。播放设置里可以调节淡入淡出时间、播放速度和十段均衡器。</p>
  </div>
  <figure class="player-shots">
    <picture>
      <source media="(max-width: 370px)" srcset="images/projects/early-windows/player-compact.png" width="272" height="300">
      <source media="(max-width: 386px)" srcset="images/projects/early-windows/player.png" width="304" height="298">
      <img src="images/projects/early-windows/player-large.png" width="320" height="304" alt="WinForms 版播放器载入 14 首测试曲目，正在播放《像素漫游》">
    </picture>
    <img src="images/projects/early-windows/equalizer.png" width="281" height="230" alt="播放设置中的十段均衡器，频率从 80 Hz 到 16 kHz">
  </figure>
</div>

## 猜数字

<div class="win-entry">
  <div>
    <div class="when">2014.06.27 – 06.28 · C# / WinForms</div>
    <p>每局有十次机会，目标是猜出四个互不重复的数字。数字和位置都正确记作 A，数字正确但位置不对记作 B。截图中，目标为 5729，输入 5927 得到 2A2B。</p>
    <p>解决方案 WindowsFormsApplication4 的记录始于 6 月 27 日 22:17。次日 00:08:53 保存窗体代码，一秒后生成了可执行文件。</p>
  </div>
  <figure><img class="board" src="images/projects/early-windows/guess.png" width="160" height="118" alt="猜数字的四次记录，输入框里是下一次要猜的 5729"></figure>
</div>

## 俄罗斯方块

<div class="win-entry">
  <div>
    <div class="when">2014.07.11 – 07.17 · C# / WinForms</div>
    <p>棋盘有 11 列、20 行。方块下落时以彩色显示，落定后变成灰色。一次消除一至四行的基础分分别为 1、4、9、16，再乘以当前等级。</p>
    <p>7 月 11 日的工程名为 WindowsFormsApplication8。14 日 19:33 的可执行文件仍沿用默认名称，19:47 的版本已改名为「俄罗斯方块」。</p>
    <p>7 月 16 日打包的「源代码共享计划 -Tetris（已完成）.rar」收录了 14 日的两份主要源码。17 日的版本又增加了暂停、计分和结算时的分数提示。最后一次窗体保存和程序编译的时间都是 18:33:16。</p>
  </div>
  <figure><img class="board" loading="lazy" src="images/projects/early-windows/blocks.png" width="176" height="320" alt="11 列宽的棋盘，绿色方块正落向已经变灰的方块堆"></figure>
</div>

## 贪吃蛇

<div class="win-entry">
  <div>
    <div class="when">2014.11.29 – 12.01 · C# / WPF</div>
    <p>右下角的「Snake」由五个按钮组成。S 切换穿墙模式，n 开关障碍物，a、k、e 分别调整蛇身、食物和障碍物的颜色。</p>
    <p>解决方案的时间为 11 月 29 日 19:07。12 月 1 日凌晨 2:02 编译了程序，2:03 又保存了游戏逻辑，2:08 完成打包。压缩包内的源码与目录中的文件一致。</p>
    <p>2020 年的 <a href="#/project/game-boy#DMG-Snake">DMG-Snake</a> 在 Game Boy 上用汇编重新实现了贪吃蛇。<a href="#/articles/Snake">查看当年的开发记录</a></p>
  </div>
  <figure><img class="snake-screen" loading="lazy" src="images/projects/early-windows/snake.png" width="1030" height="640" alt="贪吃蛇第 3 级，蓝色蛇身、绿色食物、黑色障碍，右下角是五个字母按钮"></figure>
</div>

## 扫雷

<div class="win-entry">
  <div>
    <div class="when">2014.12.28 – 2015.01.06 · C# / WPF</div>
    <p>右键用红色叹号标雷。周围的标记数与格内数字相符时，双击数字可展开相邻格。最高预设难度 Lunatic 在 50 × 32 的棋盘上布置了 400 颗雷。</p>
    <p>核心工程最早的记录在 12 月 28 日，29 日凌晨 1:27 已有界面程序。对比次年 1 月 3 日和 6 日的两个版本，游戏逻辑相同，6 日的界面隐藏了调试框，改为显示剩余雷数。</p>
    <p>1 月 6 日 17:38 编译的程序仍有一处计时错误。用时 75 秒通关，右上角显示 75 秒，过关弹窗却只显示 15 秒。17:57 保存的源码将弹窗取值从 <code>Seconds</code> 改为 <code>TotalSeconds</code>。这处修正晚于最后一份可执行文件。</p>
    <p>2015 年 12 月 1 日的源码包收录的仍是 1 月的代码。</p>
  </div>
  <figure><img class="mine-screen" loading="lazy" src="images/projects/early-windows/mines.png" width="340" height="420" alt="扫雷初级棋盘，四个红色叹号标出地雷，右上角显示六颗未标记"></figure>
</div>

## DreamScene

<div class="win-entry text-only">
  <div class="when">2016.03.24 – 08.09 · C# / WPF</div>
  <p>参考 Windows Vista 的 DreamScene，将视频窗口置于最底层，用作动态桌面。工程始于 3 月 24 日，7 月 14 日的版本已支持切换视频、保存播放列表和音量。最后一份程序编译于 8 月 9 日。</p>
  <p><a href="#/articles/2016年终总结">《2016 年终总结》</a>提到，这个项目当时没有上传到 GitHub。</p>
</div>

[返回项目列表](#/projects#早期%20Windows%20作品)
