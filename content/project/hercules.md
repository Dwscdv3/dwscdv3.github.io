# Hercules 生命游戏<span class="ai-byline">本页文字由 AI 撰写</span>

<link rel="stylesheet" href="styles/project-frames.css">

这款 DOS 版康威生命游戏用 8086 汇编编写，开发于 2025 年 5 月。程序 `life.com` 只有 **1,166 字节**，两份初始图案各占 5,220 字节。

[GitHub 源码与初始图案](https://github.com/Dwscdv3/GameOfLife-DOS-Hercules)

截图取自 DOSBox 的 Hercules 显存。原始分辨率为 720 × 348，页面按 4∶3 显示，并模拟单色 CRT 的扫描线和荧光效果。

## 从五个细胞开始

每一代，所有格子同时更新。活细胞周围有两个或三个活邻居时存活，否则死亡。空格周围恰好有三个活邻居时，就会诞生新细胞。

<div class="hercules-display" role="radiogroup" aria-label="两组截图的 CRT 荧光颜色">
  <span>荧光颜色</span>
  <label><input type="radio" name="phosphor" value="amber" checked>琥珀色</label>
  <label><input type="radio" name="phosphor" value="green">绿色</label>
</div>

<fieldset class="frame-picker">
  <legend>五格图案 · pntomino.bin</legend>
  <input type="radio" name="life-five" id="life-five-0">
  <label for="life-five-0">初始</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/pntomino0.png" width="720" height="348" alt="屏幕中央聚在一起的五个亮点"></span>
    <figcaption>第 0 代 · 5 个活细胞</figcaption>
  </figure>
  <input type="radio" name="life-five" id="life-five-100">
  <label for="life-five-100">第 100 代</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/pntomino100.png" width="720" height="348" alt="原来的五个亮点已经在中央繁衍出一簇图案"></span>
    <figcaption>第 100 代 · 121 个活细胞</figcaption>
  </figure>
  <input type="radio" name="life-five" id="life-five-750" checked>
  <label for="life-five-750">第 750 代</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/pntomino750.png" width="720" height="348" alt="多个小团块散布在棋盘中心和远处，左上方也出现了孤立的小图形"></span>
    <figcaption>第 750 代 · 189 个活细胞</figcaption>
  </figure>
</fieldset>

这组图案从棋盘中央的五个活细胞开始。第 100 代有 121 个活细胞，主要集中在中央。到第 750 代，部分小群体已移动到棋盘边缘。

## 从一屏雪花开始

随机图案开局时有 20,757 个活细胞，接近棋盘的一半。只过一代，活细胞数就降至 11,693 个。到第 350 代，棋盘上还剩 2,510 个。

<fieldset class="frame-picker">
  <legend>随机图案 · random.bin</legend>
  <input type="radio" name="life-random" id="life-random-0">
  <label for="life-random-0">初始</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/random0.png" width="720" height="348" alt="随机分布的亮点密密麻麻铺满全屏"></span>
    <figcaption>第 0 代 · 20,757 个活细胞</figcaption>
  </figure>
  <input type="radio" name="life-random" id="life-random-10">
  <label for="life-random-10">第 10 代</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/random10.png" width="720" height="348" alt="亮点聚成不规则的线条和小块，露出黑色空隙"></span>
    <figcaption>第 10 代 · 8,133 个活细胞</figcaption>
  </figure>
  <input type="radio" name="life-random" id="life-random-100" checked>
  <label for="life-random-100">第 100 代</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/random100.png" width="720" height="348" alt="亮点进一步散开，棋盘上出现一片片空地"></span>
    <figcaption>第 100 代 · 4,062 个活细胞</figcaption>
  </figure>
  <input type="radio" name="life-random" id="life-random-350">
  <label for="life-random-350">第 350 代</label>
  <figure>
    <span class="hercules-crt"><img src="images/projects/hercules/random350.png" width="720" height="348" alt="黑色背景上只剩一些小团块和零散的亮点"></span>
    <figcaption>第 350 代 · 2,510 个活细胞</figcaption>
  </figure>
</fieldset>

显存快照由测试版在指定世代保存。1,166 字节是原程序的大小，不含截图代码。

## 棋盘与显存

Hercules 的像素在 4∶3 屏幕上呈窄长形。程序用横向 3 个、纵向 2 个像素绘制一个细胞，显示出来接近正方形。整屏可以容纳 240 × 174 格。初始图案每格占一位，41,760 格合计 5,220 字节。

运行时，每格展开为一个字节，前后两代交替存放在两块内存中。计算相邻位置时，两个 3 × 3 区域有两列重合。程序向右移动一格，只需从总数里减去左边移出的一列，再加上右边移入的一列。

## 编译与运行

在源码目录用 NASM 汇编。

```text
nasm -f bin main.asm -o life.com
```

把 `life.com` 和两份 `.bin` 文件放在同一个目录。在 DOSBox 中把显卡设为 `machine=hercules`，进入该目录，任选一条命令运行。程序会一直演化下去。

```text
life.com pntomino.bin
life.com random.bin
```

[返回项目列表](#/projects#生命游戏)
