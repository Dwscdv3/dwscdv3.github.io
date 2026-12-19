# Game Boy 作品集<span class="ai-byline">本页文字由 AI 撰写</span>

<style>
.gb-shot {
    display: block;
    width: 320px;
    height: auto;
    margin: 1em auto;
    image-rendering: pixelated;
}
</style>

DMG-Snake、BadBoy 和 gblinez 都是为初代 Game Boy 制作的 ROM。从各自的发布页下载压缩包，解压后用 Game Boy 模拟器打开 `.gb` 文件即可运行。

## DMG-Snake

2014 年的[贪吃蛇](#/project/early-windows#贪吃蛇)使用 C# 和 WPF。六年后，同一款游戏在 Game Boy 上有了汇编版本。按任意方向键开始，四个方向键控制转向。

<img class="gb-shot" src="images/projects/game-boy/snake.png" width="160" height="144" alt="DMG-Snake 的游戏画面，蛇身刚刚拐弯，右上角显示 004">

据 2020 年的开发记录，从查阅文档、绘制素材到编程和调试，共耗时约 28 小时。首个可玩原型于 3 月 22 日发布。3 月 25 日的更新修复了按特定顺序转向时意外结束游戏的问题。

[下载 v0.1.1](https://github.com/Dwscdv3/DMG-Snake/releases/tag/v0.1.1) · [源码](https://github.com/Dwscdv3/DMG-Snake) · [开发记录《贪吃蛇》](#/articles/Snake)

## BadBoy

BadBoy 是 2020 年 4 月发布的影绘视频播放器。它在 Game Boy 的 160 × 144 屏幕上以 160 × 120 播放《Bad Apple!!》，保留原片的 4∶3 比例，画面为四级灰度，无音轨。

影绘里有大片纯黑和纯白的区域。转换工具把每帧切成 8 × 8 像素的图块，相同的图块只需存一份。播放器在显示当前帧时，把下一帧写入另一块缓冲区，写完再切换画面。

[下载 v0.1](https://github.com/Dwscdv3/BadBoy/releases/tag/v0.1) · [源码与优化细节](https://github.com/Dwscdv3/BadBoy#about-optimizing) · [站内文章《有屏幕的地方就有 Bad Apple!!》](#/articles/Bad-Apple)

## gblinez

gblinez 是 Game Boy 上的 Color Lines。它和[网页版七色彩珠](#/project/sevenball)都采用九行九列的棋盘。初代 Game Boy 只有四级灰度，gblinez 用七种花纹区分棋子。项目始于 2020 年 11 月，2021 年 3 月发布的 v1.0 ROM 占 32 KiB。

<img class="gb-shot" src="images/projects/game-boy/gblinez.png" width="160" height="144" alt="gblinez 棋盘上有条纹、方框、圆环等花纹，右侧显示下一组球">

横、竖或斜向连成至少五颗同花纹的球即可消除。用方向键移动光标，按 A 选球，再移到空位按 A。程序通过广度优先搜索寻找一条可达路径。按住 B 可连续移动光标，Start 重新开局。此版本没有音效，也不保存最高分。

[下载 v1.0](https://github.com/Dwscdv3/gblinez/releases/tag/v1.0) · [源码与寻路算法](https://github.com/Dwscdv3/gblinez#pathfindingasm)

## gamecrab

gamecrab 是用 Rust 开发的实验性 Game Boy 模拟器，最早的提交记录在 2023 年 12 月。它可以运行 gblinez，已实现 CPU、内存总线、图形输出和按键输入，尚未支持窗口图层、音频和串口。

[gamecrab 源码](https://github.com/Dwscdv3/gamecrab) · [返回项目列表](#/projects#Game%20Boy%20作品集)
