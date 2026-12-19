# WindowsLoop<span class="ai-byline">本页文字由 AI 撰写</span>

<link rel="stylesheet" href="styles/project-frames.css">
<style>
.frame-picker .loop-pair {
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1240 / 520;
}
.frame-picker .loop-pair img {
    width: 48.3871%;
    margin: 0;
    image-rendering: pixelated;
}
.frame-picker .loop-apart { justify-content: space-between; }
.frame-picker .loop-apart img:first-child { align-self: flex-start; }
.frame-picker .loop-apart img:last-child { align-self: flex-end; }
.frame-picker .loop-pair:not(.loop-apart) img:first-child { transform: translateY(5%); }
.frame-picker .loop-pair:not(.loop-apart) img:last-child { transform: translateY(-5%); }
.loop-controls { margin: 1em auto; font-size: clamp(16px, 1.4vw, 21px); }
.loop-controls th { text-align: left; white-space: nowrap; }
.loop-controls td, .loop-controls th { padding: .4em .8em; }
</style>

在平台尽头按 **N** 新开一个窗口，按住鼠标左键拖动它，让两边的地面一样高。松手之后，沿着平台向右走，角色就能从一个窗口走进另一个窗口。

## 起点与洞穴

<fieldset class="frame-picker">
  <legend>经典第 1 关</legend>
  <input type="radio" name="loop-step" id="loop-apart" checked>
  <label for="loop-apart">两个窗口</label>
  <figure>
    <div class="loop-pair loop-apart">
      <img src="images/projects/windowsloop/apart-0.png" width="600" height="400" alt="人物站在左窗的草地上，窗口边缘为金色">
      <img src="images/projects/windowsloop/apart-1.png" width="600" height="400" alt="右窗比左窗低，两个平台之间有空隙">
    </div>
    <figcaption>两个窗口各有金色边框，平台还没连上。</figcaption>
  </figure>
  <input type="radio" name="loop-step" id="loop-joined">
  <label for="loop-joined">对齐平台</label>
  <figure>
    <div class="loop-pair">
      <img src="images/projects/windowsloop/joined-0.png" width="600" height="400" alt="人物仍在左侧，右边框消失">
      <img src="images/projects/windowsloop/joined-1.png" width="600" height="400" alt="右侧的地面与左侧齐平，外圈亮起青色边框">
    </div>
    <figcaption>把右窗拖到比左窗高一格的位置，让草地齐平。两窗吸附后，外框变成青色。</figcaption>
  </figure>
  <input type="radio" name="loop-step" id="loop-across">
  <label for="loop-across">走过接缝</label>
  <figure>
    <div class="loop-pair">
      <img src="images/projects/windowsloop/across-0.png" width="600" height="400" alt="左窗只剩下起点和草地">
      <img src="images/projects/windowsloop/across-1.png" width="600" height="400" alt="人物已经走进右窗，站在靠近左边缘的草地上">
    </div>
    <figcaption>按住 D 向右走。角色越过原来的窗口边缘，进入洞穴所在的地图。</figcaption>
  </figure>
</fieldset>

## 操作

<table class="loop-controls" aria-label="键盘与鼠标操作">
  <tbody>
    <tr><th scope="row">鼠标左键拖动</th><td>移动窗口，让边缘吸附或分开</td></tr>
    <tr><th scope="row">鼠标右键</th><td>打开菜单</td></tr>
    <tr><th scope="row">A / D</th><td>向左或向右移动</td></tr>
    <tr><th scope="row">空格</th><td>跳跃</td></tr>
    <tr><th scope="row">N</th><td>新开窗口，数量上限由关卡决定</td></tr>
    <tr><th scope="row">R / M / Esc</th><td>重开本关、切换静音、退出</td></tr>
  </tbody>
</table>

## 版本与关卡

WindowsLoop-Remake 改编自 [SardineFish 的 WindowsLoop](https://github.com/SardineFish/WindowsLoop)。2026 年 11 月的重制版采用 Vibe Coding 方式开发，代码由 AI 编写，关卡由 Dwscdv3 设计。

[这一版的 10 份关卡文件](https://github.com/Dwscdv3/WindowsLoop-Remake/tree/7210cdd1bf8103ee5ecaacefceda4879101cb9bf/src/WindowsLoop/assets/levels)包括选关地图、四关推箱子，以及「起点与洞穴」「1」「第 2 关」「777」和「蛋糕是个谎言」。

[游戏和两个编辑器的源码](https://github.com/Dwscdv3/WindowsLoop-Remake) · [返回项目列表](#/projects#WindowsLoop)
