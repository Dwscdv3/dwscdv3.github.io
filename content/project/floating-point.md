# 浮点游乐场<span class="ai-byline">本页文字由 AI 撰写</span>

<link rel="stylesheet" href="styles/project-frames.css">
<link rel="stylesheet" href="styles/floating-point.css">

从 **6.5** 开始，点亮尾数里 **1/4** 上方的 0。尾数只加了四分之一，为什么结果却多了整整 1？

<fieldset class="frame-picker fp-lab" hidden>
  <legend>IEEE 754</legend>
  <div class="fp-presets fp-formats" role="radiogroup" aria-label="浮点格式">
    <input type="radio" name="fp-format" id="fp-16" value="16"><label for="fp-16">16 位<span>半精度</span></label>
    <input type="radio" name="fp-format" id="fp-32" value="32" checked><label for="fp-32">32 位<span>单精度</span></label>
    <input type="radio" name="fp-format" id="fp-64" value="64"><label for="fp-64">64 位<span>双精度</span></label>
  </div>
  <div class="fp-top">
    <label id="fp-input-label" for="fp-number">十进制</label>
    <input id="fp-number" type="text" value="6.5" aria-describedby="fp-note" spellcheck="false" autocomplete="off">
    <output id="fp-hex" aria-label="十六进制位模式"></output>
    <span id="fp-kind"></span>
  </div>
  <div id="fp-note" role="alert"></div>
  <div class="fp-presets" role="radiogroup" aria-label="切换示例">
    <input type="radio" name="fp-example" id="fp-six" value="6.5"><label for="fp-six">6.5</label>
    <input type="radio" name="fp-example" id="fp-minus" value="-0.75"><label for="fp-minus">−0.75</label>
    <input type="radio" name="fp-example" id="fp-tenth" value="0.1"><label for="fp-tenth">0.1</label>
    <input type="radio" name="fp-example" id="fp-min" value="normal"><label for="fp-min">最小规格化正数</label>
    <input type="radio" name="fp-example" id="fp-max" value="subnormal"><label for="fp-max">最大非规格化正数</label>
    <input type="radio" name="fp-example" id="fp-zero" value="0"><label for="fp-zero">0</label>
    <input type="radio" name="fp-example" id="fp-infinity" value="Infinity"><label for="fp-infinity">∞</label>
    <input type="radio" name="fp-example" id="fp-nan" value="NaN"><label for="fp-nan">NaN</label>
  </div>
  <div class="fp-row" data-part="sign">
    <div class="fp-label">符号<small>1 位</small></div>
    <div class="fp-bits" role="group" aria-label="符号位"></div>
    <div id="fp-sign" class="fp-work"></div>
  </div>
  <div class="fp-row" data-part="exp">
    <div class="fp-label">指数<small id="fp-exp-width"></small></div>
    <div class="fp-bits" role="group" aria-label="指数域"></div>
    <div id="fp-exp" class="fp-work"></div>
  </div>
  <div class="fp-row" data-part="frac">
    <div class="fp-label">尾数<small id="fp-frac-width"></small></div>
    <div class="fp-mantissa">
      <div class="fp-bits" id="fp-fraction-bits" role="group" aria-label="尾数的小数部分">
        <span class="fp-lead"><span id="fp-leading"></span><small id="fp-lead-label"></small></span>
      </div>
      <button id="fp-more" type="button" aria-expanded="false" aria-controls="fp-fraction-bits"></button>
    </div>
    <div id="fp-frac" class="fp-work"></div>
  </div>
  <div class="fp-answer">
    <div id="fp-shift"></div>
    <div class="fp-equation" role="status"></div>
    <details id="fp-exact"><summary>展开精确十进制值</summary><div></div></details>
  </div>
  <blockquote id="fp-change" aria-live="polite"></blockquote>
</fieldset>

## 精度与舍入

<div class="fp-precision" hidden>
  <div class="fp-experiments" role="group" aria-label="精度实验">
    <button type="button" data-demo="tenth">0.1 存成了什么</button>
    <button type="button" data-demo="integer">加 1 为什么没变</button>
    <button type="button" data-demo="sum">连续加 0.1</button>
  </div>
  <div class="fp-controls" hidden>
    <label for="fp-steps"></label>
    <button type="button" id="fp-less" aria-label="减少一步">−</button>
    <input id="fp-steps" type="range" min="0" max="4" step="1">
    <button type="button" id="fp-plus" aria-label="增加一步">+</button>
    <output for="fp-steps" id="fp-count"></output>
  </div>
  <div id="fp-target"></div>
  <div class="fp-interval">
    <button type="button" id="fp-prev" aria-label="前一个浮点数" title="前一个浮点数">←</button>
    <button type="button" id="fp-next" aria-label="后一个浮点数" title="后一个浮点数">→</button>
    <div class="fp-scale" aria-hidden="true">
      <div class="fp-pointer"></div>
      <div class="fp-track"></div>
    </div>
    <div class="fp-endpoints">
      <button id="fp-left" type="button"></button>
      <button id="fp-right" type="button"></button>
    </div>
    <div id="fp-distance"></div>
  </div>
  <div class="fp-history" hidden>
    <div class="fp-y-axis"><span></span><span>0</span><span></span></div>
    <div class="fp-plot">
      <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
        <path class="fp-zero" d="M0 50H600"></path>
        <path class="fp-path"></path>
        <path class="fp-progress"></path>
        <path class="fp-cursor"></path>
        <path class="fp-dot"></path>
      </svg>
    </div>
    <div class="fp-axis"><span>0 次</span><span></span><span></span></div>
  </div>
  <div id="fp-reason" aria-live="polite"></div>
  <div class="fp-compare" role="group" aria-label="切换格式，查看对应的位模式">
    <div class="fp-head"><span>格式</span><span>实际存值</span><span>误差（存值 − 目标值）</span></div>
    <button type="button" data-width="16"><span>16 位</span><span></span><span></span></button>
    <button type="button" data-width="32"><span>32 位</span><span></span><span></span></button>
    <button type="button" data-width="64"><span>64 位</span><span></span><span></span></button>
  </div>
  <button id="fp-return" type="button">↑ 查看对应的位模式</button>
</div>

<script>
(function () {
    const lab = document.querySelector('.fp-lab');
    import('/scripts/floating-point.js').then(module => {
        if (!lab.isConnected) return;
        module.mount(lab);
        // 演示展开后，原先定位的章节会向下移动。
        if (getURLParts().hash) requestAnimationFrame(() => {
            if (lab.isConnected) jumpToHeader();
        });
    });
})();
</script>

## Windows 原版

2019 年 10 月发布的 Floating-Point Playground v0.2.1 支持 32 位单精度浮点数。原版用括号标出 Sign、Exponent 和 Fraction，同时显示这 32 位作为浮点数、带符号整数和十六进制数时的读数。

<img class="fp-screen" src="images/projects/floating-point/binary32.png" width="784" height="261" loading="lazy" alt="Windows 版输入 6.5 后，位模式是 0x40D00000，作为整数读取是 1087373312">

[下载 v0.2.1](https://github.com/Dwscdv3/FloatingPointPlayground/releases/tag/v0.2.1) · [GitHub 源码](https://github.com/Dwscdv3/FloatingPointPlayground) · [IEEE 单精度格式说明](https://docs.oracle.com/cd/E19957-01/806-3568/ncg_math.html) · [返回项目列表](#/projects#浮点游乐场)
