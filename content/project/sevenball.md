# 七色彩珠 · 网页重制版<span class="ai-byline">本页文字由 AI 撰写</span>

《七色彩珠》是杨春林制作的 Windows 小游戏。它的玩法可以追溯到 Gamos 在 1992 年推出的《Color Lines》。Ivan Golubev 在 1998 年制作的 Windows 版名为 [Color Linez](https://www.mobygames.com/game/68104/color-linez/)。

两个网页版本以《七色彩珠》V1.0 为参照，均于 2026 年 12 月采用 Vibe Coding 方式开发，网页实现代码由 AI 编写。

- 现代重制版　<a href="https://dwscdv3.com/play/sevenball/modern.html" external>标准版</a> · <a href="https://dwscdv3.com/play/sevenball/modern.min.html" external>最小化版</a>
- 忠实复刻版　<a href="https://dwscdv3.com/play/sevenball/classic.html" external data-replace>标准版</a> · <a href="https://dwscdv3.com/play/sevenball/classic.min.html" external data-replace>最小化版</a>

两个版本都是单文件网页，保存后可以离线游玩。最小化版采用无损压缩，需要浏览器支持 DecompressionStream。两版各自保存成绩，记录仅保留在当前浏览器和设备上。

[GitHub 源码](https://github.com/Dwscdv3/sevenball-web)

另一款采用相同玩法的游戏是 [Game Boy 版 Color Lines](#/project/game-boy#gblinez)。它在四级灰度的屏幕上用花纹区分七种球。

## 游戏规则

在九行九列的棋盘上，点选彩珠，再点一个空格。彩珠只能沿空格上下左右移动。横、竖或斜向连成至少五颗同色彩珠就能消除，每颗得 2 分，交点只算一次。

没有得分时，按预告补入最多三颗彩珠。补珠形成的连线会自动消除，不计分。棋盘填满时结算。

## 忠实复刻版

保留原来的木纹图块、跳动动画、计分台和前三名排行榜，重现经典 Windows 窗口和菜单的操作方式。初始五颗彩珠只会出现在左上方八行八列内。寻路沿用原程序的四种试走方式，有些需要绕远的路线会被判定为走不通。

关闭主窗口或选择“开始 → 退出”会直接请求关闭当前标签页。若浏览器禁止自动关闭，游戏会保留当前对局并提示手动关页。

## 现代重制版

可以点选、拖动，也可以用方向键和空格操作。选中彩珠后，悬停或拖动可预览最短路径。开局时整个棋盘都可能出现彩珠。设置中可以为七种颜色加上不同的图形标记。

自动保存未完成的对局，支持撤回最近 100 手。悔棋也会恢复预告和随机顺序，重走同一步会得到相同的结果。排行榜保留本地前十名。

## 测试与构建

安装 Node.js 20 或更高版本后，运行 `node --test test/classic.test.cjs test/modern.test.cjs` 测试游戏规则。打包网页需要 Python 和自备素材，详见[构建说明](https://github.com/Dwscdv3/sevenball-web/blob/main/BUILD.md)。

## 版权与许可

《七色彩珠》V1.0 的关于窗口标注该软件免费。游戏、美术、文字和 Windows 提示音的权利归各自权利人所有。源码仓库不含原程序、游戏素材或打包后的网页。

原创代码采用 [MIT 许可](https://github.com/Dwscdv3/sevenball-web/blob/main/LICENSE)。经典窗口样式部分改自 [98.css](https://github.com/jdan/98.css)，许可声明保留在样式中。署名补充和素材移除请求可通过 [GitHub Issues](https://github.com/Dwscdv3/sevenball-web/issues) 提交。
