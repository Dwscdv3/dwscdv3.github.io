# 浮点游乐场<span class="ai-byline">本页文字由 AI 撰写</span>

6.5 写成二进制是 110.1₂。把小数点向左移两位，就得到 **1.101₂ × 2²**。最左边的 1 在下面哪一格？

<style>
.fp-lab {
    max-width: 52em;
    padding: clamp(12px, 2vw, 28px);
    margin: 1em auto;
    border: 1px solid #ffffff50;
    background: rgba(9, 9, 25, .78);
    color: #f5f3ff;
    font: 400 clamp(16px, 1.35vw, 20px)/1.6 "Microsoft YaHei", sans-serif;
    container-type: inline-size;
    --sign: #ffc39e;
    --exp: #b5dbff;
    --frac: #9ee8cf;
}
.fp-lab button, .fp-lab input {
    font: inherit;
    color: inherit;
    border: 1px solid #ffffff54;
    background: #ffffff0c;
    border-radius: .28em;
    padding: .2em .58em;
    box-sizing: border-box;
}
.fp-lab button { cursor: pointer; }
.fp-lab button:hover { border-color: currentColor; background: #ffffff24; }
.fp-lab :focus-visible { outline: 2px solid white; outline-offset: 2px; }
.fp-top, .fp-presets, .fp-info { display: flex; align-items: center; gap: .45em .7em; flex-wrap: wrap; }
.fp-top input { font: 1.18em/1.6 Consolas, monospace; width: 12ch; min-width: 0; flex: 1 1 9em; background: #0005; }
.fp-top input[aria-invalid="true"] { border-color: #ff9caa; }
.fp-top output { font: 1.12em/1.6 Consolas, monospace; color: #e3dbff; }
.fp-presets { margin: .75em 0 1.1em; font-size: .9em; }
.fp-note { color: #ffc5cd; }
.fp-fields { display: flex; flex-wrap: wrap; gap: .9em 1.1em; }
.fp-lab .fp-field { min-width: 0; color: var(--bits); }
.fp-field:first-child { --bits: var(--sign); }
.fp-field:nth-child(2) { --bits: var(--exp); flex: 1; }
.fp-field:last-child { --bits: var(--frac); width: 100%; }
.fp-bits { display: grid; gap: 3px; margin: .28em 0; }
.fp-field:first-child .fp-bits { grid-template-columns: 2em; }
.fp-field:nth-child(2) .fp-bits { grid-template-columns: repeat(8, minmax(0, 2.5em)); }
.fp-field:last-child .fp-bits { grid-template-columns: repeat(23, minmax(0, 1fr)); }
.fp-bits button { min-width: 0; padding: .15em 0; font: 600 1em/1.85 Consolas, monospace; border-color: currentColor; }
.fp-bits button[aria-pressed="true"] { background: var(--bits); color: #191725; text-shadow: none; border-color: var(--bits); }
.fp-field small { display: block; color: #e5e4f9; font-size: .88em; }
.fp-answer { margin-top: 1em; border-top: 1px solid #ffffff50; padding-top: .8em; }
.fp-info { justify-content: space-between; }
.fp-info strong { font-weight: 400; color: #ded3ff; }
.fp-equation { margin-top: .4em; font: 1.15em/1.7 Consolas, monospace; overflow-wrap: anywhere; }
.fp-equation mark { color: #181326; background: #ffe3a3; border-radius: .13em; padding: 0 .11em; }
.fp-screen { display: block; max-width: 100%; height: auto; margin: 1em auto; }
@container (max-width: 655px) {
    .fp-field:last-child .fp-bits { grid-template-columns: repeat(12, minmax(0, 1fr)); }
}
@container (max-width: 410px) {
    .fp-field:nth-child(2) { flex-basis: 100%; }
    .fp-field:last-child .fp-bits { grid-template-columns: repeat(8, minmax(0, 1fr)); }
    .fp-field:first-child { display: flex; align-items: center; gap: .6em; }
    .fp-field:first-child .fp-bits { margin: 0; }
    .fp-fields { gap: .6em; }
    .fp-equation { font-size: clamp(14px, 6cqi, 17px); }
}
</style>

<div class="fp-lab" hidden>
  <div class="fp-top">
    <label for="fp-number">十进制</label>
    <input id="fp-number" type="text" value="6.5" spellcheck="false" autocomplete="off" aria-describedby="fp-note">
    <output id="fp-hex" aria-label="十六进制位模式"></output>
  </div>
  <div id="fp-note" class="fp-note" role="alert"></div>
  <div class="fp-presets" role="group" aria-label="示例数值">
    <button type="button" data-word="40D00000">6.5</button>
    <button type="button" data-word="3DCCCCCD">0.1</button>
    <button type="button" data-word="00800000">最小规格化正数</button>
    <button type="button" data-word="007FFFFF">最大非规格化正数</button>
    <button type="button" data-word="00000000">零</button>
    <button type="button" data-word="7F800000">∞</button>
    <button type="button" data-word="7FC00000">NaN</button>
  </div>
  <div class="fp-fields">
    <div class="fp-field">符号 · 1 位<div class="fp-bits" role="group" aria-label="符号位"></div><small id="fp-sign"></small></div>
    <div class="fp-field">指数 · 8 位<div class="fp-bits" role="group" aria-label="指数域"></div><small id="fp-exp"></small></div>
    <div class="fp-field">尾数的小数部分 · 23 位<div class="fp-bits" role="group" aria-label="小数域"></div><small id="fp-frac"></small></div>
  </div>
  <div class="fp-answer" role="status">
    <div class="fp-info"><strong id="fp-kind"></strong><span id="fp-hidden"></span></div>
    <div class="fp-equation"></div>
  </div>
</div>

<script>
(function () {
    const root = document.querySelector('.fp-lab');
    const find = selector => root.querySelector(selector);
    const input = find('#fp-number');
    const data = new DataView(new ArrayBuffer(4));
    const buttons = [];
    const fields = root.querySelectorAll('.fp-bits');
    const output = (id, text) => { find('#fp-' + id).textContent = text; };
    const decimal = value => Object.is(value, -0) ? '-0' : String(value);
    function shortDecimal(value) {
        if (!Number.isFinite(value) || value === 0) return decimal(value);
        for (let digits = 1; digits <= 9; digits++) {
            const candidate = Number(value.toPrecision(digits));
            if (Math.fround(candidate) === value) return String(candidate);
        }
        return decimal(value);
    }
    let word = 0;
    function render(next, keepInput) {
        word = next >>> 0;
        data.setUint32(0, word);
        const value = data.getFloat32(0);
        const sign = word >>> 31;
        const exponent = word >>> 23 & 255;
        const fraction = word & 0x7fffff;
        const special = exponent === 255;
        const bits = fraction.toString(2).padStart(23, '0').replace(/0+$/, '') || '0';
        input.removeAttribute('aria-invalid');
        output('note', '');
        if (!keepInput) input.value = shortDecimal(value);
        output('hex', '0x' + word.toString(16).toUpperCase().padStart(8, '0'));
        buttons.forEach((b, i) => {
            const bit = word >>> (31 - i) & 1;
            b.textContent = bit;
            b.setAttribute('aria-pressed', String(Boolean(bit)));
        });
        output('sign', Number.isNaN(value) ? '符号位为 ' + sign : sign ? '负号' : '正号');
        output('exp', special ? '255，保留给特殊值' : exponent === 0 ? '0，按 −126 计算' :
            exponent + ' − 127 = ' + (exponent - 127));
        output('frac', special ? (fraction ? '小数域非零' : '小数域全零') :
            '小数部分 = ' + fraction + ' / 8388608');
        const eq = find('.fp-equation');
        eq.textContent = '';
        if (special) {
            output('kind', fraction ? '非数值 NaN' : '无穷大');
            output('hidden', '没有隐含位');
            eq.textContent = fraction ? 'NaN' : sign ? '−∞' : '+∞';
            return;
        }
        const power = exponent ? exponent - 127 : -126;
        output('kind', exponent ? '规格化数' : fraction ? '非规格化数' : '零');
        output('hidden', exponent ? '补上隐含的 1' : '前导位是 0');
        const mark = document.createElement('mark');
        mark.textContent = exponent ? '1' : '0';
        const base = document.createElement('sub');
        base.textContent = '2';
        const sup = document.createElement('sup');
        sup.textContent = String(power).replace('-', '−');
        eq.append(sign ? '−' : '', mark, '.' + bits, base, ' × 2', sup, ' = ' + decimal(value));
    }
    for (let i = 0; i < 32; i++) {
        const field = fields[i === 0 ? 0 : i < 9 ? 1 : 2];
        const b = document.createElement('button');
        b.type = 'button';
        b.title = '翻转第 ' + (31 - i) + ' 位';
        b.setAttribute('aria-label', field.getAttribute('aria-label') + '，位 ' + (31 - i));
        b.addEventListener('click', () => render(word ^ (1 << (31 - i))));
        field.appendChild(b);
        buttons.push(b);
    }
    root.querySelectorAll('[data-word]').forEach(b =>
        b.addEventListener('click', () => render(parseInt(b.dataset.word, 16))));
    input.addEventListener('input', () => {
        const s = input.value.trim().replace(/^−/, '-');
        if (!/^[+-]?(?:(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|Infinity|NaN)$/i.test(s)) {
            input.setAttribute('aria-invalid', 'true');
            output('note', '请输入十进制数，如 6.5 或 1e-5。下方保留上一个数的位模式。');
            return;
        }
        const n = /infinity/i.test(s) ? (s[0] === '-' ? -Infinity : Infinity) : Number(s);
        data.setFloat32(0, n);
        render(data.getUint32(0), true);
    });
    render(0x40d00000);
    root.hidden = false;
})();
</script>

翻转任意一位，或在十进制框里输入数字。试试先点 **6.5**，再点符号位，结果就会变成 −6.5。

## 消失的 1

在 6.5 的位模式中，**符号**是 0，**指数**是 10000001₂，也就是十进制的 129。减去偏移量 127，得到实际指数 2。

**尾数**是 1.101₂。规格化的二进制数在小数点前总是 1，所以只要存后面的 101，再补 20 个零。这就让 23 位小数域提供了 24 位有效数字。上面算式中标亮的数字就是从规则补回来的那一位。

## 什么时候不补 1

切换「最小规格化正数」和「最大非规格化正数」。两者都要乘以 2⁻¹²⁶。前者的尾数是 1.000…₂，后者是 0.111…₂，两者恰好相差 2⁻¹⁴⁹。

指数域全为 0 时，前导位是 0。小数域也为 0 时，符号位仍能区分 +0 和 −0。指数域全为 1 时，小数域全零表示无穷大，非零表示 NaN。

## Windows 原版

2019 年 10 月发布的 Floating-Point Playground v0.2.1 支持 32 位单精度浮点数。原版用括号标出 Sign、Exponent 和 Fraction，同时显示这 32 位作为浮点数、带符号整数和十六进制数时的读数。

<img class="fp-screen" src="images/projects/floating-point/binary32.png" width="784" height="261" loading="lazy" alt="Windows 版输入 6.5 后，位模式是 0x40D00000，作为整数读取是 1087373312">

[下载 v0.2.1](https://github.com/Dwscdv3/FloatingPointPlayground/releases/tag/v0.2.1) · [GitHub 源码](https://github.com/Dwscdv3/FloatingPointPlayground) · [IEEE 单精度格式说明](https://docs.oracle.com/cd/E19957-01/806-3568/ncg_math.html) · [返回项目列表](#/projects#浮点游乐场)
