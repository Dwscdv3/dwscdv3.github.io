// 数值用 n × 10^(-places) 表示。先保留十进制输入，切换格式时只舍入一次。
export const formats = [16, 32, 64].map((width, i) => {
    const exp = [5, 8, 11][i], frac = width - exp - 1, bias = 2 ** (exp - 1) - 1;
    const unit = 1n << BigInt(frac);
    return { width, exp, frac, bias, unit, sign: 1n << BigInt(width - 1),
        infinity: BigInt(2 * bias + 1) * unit, digits: [13, 14, 20][i] };
});
const abs = n => n < 0n ? -n : n;
const minus = n => String(n).replace(/-/g, '−');
const pow2 = e => '2<sup>' + minus(e) + '</sup>';
const factor = e => e >= 0 && e <= 12 ? String(2 ** e) : e < 0 && e >= -7 ? '1/' + 2 ** -e : pow2(e);
const term = (part, text) => '<span class="fp-term" data-part="' + part + '">' + text + '</span>';

export function parseDecimal(text) {
    const s = text.trim().replace(/^−/, '-').replace('∞', 'Infinity');
    const negative = s[0] === '-';
    if (/^[+-]?(Infinity|NaN)$/i.test(s)) {
        return { negative, special: /nan/i.test(s) ? 'NaN' : 'Infinity' };
    }
    const parts = /^[+-]?(\d*\.?\d*)(?:e([+-]?\d+))?$/i.exec(s);
    if (!parts || !/\d/.test(parts[1])) return null;
    const [whole, tail = ''] = parts[1].split('.');
    const magnitude = BigInt(whole + tail);
    const places = magnitude ? tail.length - Number(parts[2] || 0) : 0;
    if (!Number.isSafeInteger(places)) return null;
    return { n: negative ? -magnitude : magnitude, negative, places, text: s };
}

function combine(a, b, subtract = false) {
    if (!a.n) return {n: subtract ? -b.n : b.n, places: b.places};
    if (!b.n) return {n: a.n, places: a.places};
    const places = Math.max(a.places, b.places);
    const scale = x => x.n * 10n ** BigInt(places - x.places);
    return {n: scale(a) + (subtract ? -scale(b) : scale(b)), places};
}

function binaryDecimal(m, e) {
    return e >= 0 ? {n: m << BigInt(e), places: 0} : {n: m * 5n ** BigInt(-e), places: -e};
}

// 取相邻的两个整数，距离相同时选最低位为 0 的一个。
function nearest(a, b) {
    const q = a / b, twice = (a % b) * 2n;
    return twice > b || (twice === b && (q & 1n)) ? q + 1n : q;
}

export function encode(x, fmt) {
    const {sign, infinity, unit, bias, frac} = fmt;
    const prefix = x.negative || x.n < 0n ? sign : 0n;
    if (x.special) return prefix | infinity | (x.special === 'NaN' ? unit / 2n : 0n);
    if (!x.n) return prefix;
    const order = abs(x.n).toString().length - x.places - 1;
    if (order > 308) return prefix | infinity;
    if (order < -324) return prefix;
    let a = abs(x.n), b = 1n;
    if (x.places > 0) b = 10n ** BigInt(x.places);
    else a *= 10n ** BigInt(-x.places);
    let power = a.toString(2).length - b.toString(2).length;
    if (power >= 0 ? a < (b << BigInt(power)) : (a << BigInt(-power)) < b) power--;
    if (power > bias) return prefix | infinity;
    power = Math.max(1 - bias, power);
    const shift = BigInt(frac - power);
    const m = shift >= 0n ? nearest(a << shift, b) : nearest(a, b << -shift);
    // 包含前导位的整数 m 与指数合并，舍入产生的进位会自然进入指数域。
    return prefix | (BigInt(power + bias - 1) * unit + m);
}

export function decode(word, fmt) {
    const {sign, unit, bias, frac, infinity} = fmt;
    const negative = Boolean(word & sign), magnitude = word & (sign - 1n);
    const exponent = Number(magnitude / unit), fraction = magnitude % unit;
    const special = magnitude >= infinity ? (fraction ? 'NaN' : 'Infinity') : '';
    const power = (exponent || 1) - bias, lead = exponent ? 1 : 0;
    const m = (lead ? unit : 0n) + fraction;
    const value = special ? {negative, special} :
        {...binaryDecimal(negative ? -m : m, power - frac), negative};
    return {word, fmt, exponent, fraction, negative, special, power, lead, value,
        mantissa: binaryDecimal(m, -frac)};
}

// 显示时保留足够区分相邻浮点数的位数。省略号只用于显示，计算始终使用完整数值。
function decimal(x, limit = Infinity) {
    const sign = x.n < 0n || x.negative ? '−' : '';
    if (x.special) return x.special === 'NaN' ? 'NaN' : (sign || '+') + '∞';
    if (!x.n) return sign + '0';
    const raw = abs(x.n).toString();
    let point = raw.length - x.places;
    const digits = raw.replace(/0+$/, '');
    const scientific = limit !== Infinity && (point > 21 || point < -5 || !Number.isSafeInteger(point));
    const suffix = scientific ? 'e' + minus(point - 1) : '';
    if (scientific) point = 1;
    const short = digits.slice(0, Math.max(point, limit));
    const text = point <= 0 ? '0.' + '0'.repeat(-point) + short :
        point >= short.length ? short.padEnd(point, '0') : short.slice(0, point) + '.' + short.slice(point);
    return sign + text + (short.length < digits.length ? '…' : '') + suffix;
}

export function neighbor(n, direction) {
    if (n.special) return null;
    const {word, negative, value, fmt} = n;
    const next = value.n === 0n ? (direction < 0 ? fmt.sign : 0n) | 1n :
        word + BigInt(negative ? -direction : direction);
    const result = decode(next, fmt);
    return result.special ? null : result;
}

const tenth = parseDecimal('0.1');
const sums = new Map();
export function sumTenths(fmt, count) {
    // 每种格式先存下 0.1，随后每加一次都按相同格式舍入。
    const addend = decode(encode(tenth, fmt), fmt).value;
    if (!sums.has(fmt)) sums.set(fmt, [0n]);
    const words = sums.get(fmt);
    while (words.length <= count) {
        const prior = decode(words[words.length - 1], fmt).value;
        words.push(encode(combine(prior, addend), fmt));
    }
    return words[count];
}


const bitValue = (fmt, i) => i <= fmt.exp ? 2 ** (fmt.exp - i) : factor(fmt.exp - i);
const bitTerm = (fmt, i) => '<span data-index="' + i + '">' + bitValue(fmt, i) + '</span>';

function binaryPoint({fmt, power, fraction, lead, negative}, selected) {
    const digits = lead + fraction.toString(2).padStart(fmt.frac, '0');
    const end = Math.max(digits.replace(/0+$/, '').length, selected > fmt.exp ? selected - fmt.exp + 1 : 0);
    function binary(shift) {
        const point = 1 + shift;
        const length = Math.max(end, shift ? point : 2);
        let number = negative ? term('sign', '−') : '';
        for (let i = Math.min(point - 1, 0); i < length; i++) {
            if (i === point) number += '.';
            if (i < 0) number += '0';
            else if (i === 0) number += '<mark>' + lead + '</mark>';
            else number += '<span data-index="' + (i + fmt.exp) + '">' + digits[i] + '</span>';
        }
        return '<span class="fp-binary">' + number + '<sub>2</sub></span>';
    }
    if (!power) return binary(0);
    if (Math.abs(power) > 8) return binary(0) + term('exp', '× ' + pow2(power));
    return binary(0) + term('exp', '小数点' + (power > 0 ? '右' : '左') + '移 ' +
        Math.abs(power) + ' 位 →') + binary(power);
}

function guidance(n) {
    if (n.special) return n.fraction ?
        '试着把小数部分的 1 全部关掉，NaN 就会变成无穷大。' :
        '保持指数全为 1，点亮任意一个小数位，就会得到 NaN。';
    const minPower = minus(1 - n.fmt.bias);
    if (!n.exponent) return n.fraction ?
        '指数全为 0，不补 1。点亮指数最右一位，实际指数仍是 ' + minPower + '，尾数却会多出 1。' :
        '指数和小数部分都是 0。翻转符号位可切换正零和负零。';
    if (n.exponent === 1) return '关掉指数最右一位。实际指数仍是 ' + minPower + '，但尾数开头的 1 会变成 0。';
    if (n.word === encode(tenth, n.fmt)) return '0.1 写成二进制是 0.000110011…，0011 不断重复。只存 ' + n.fmt.frac + ' 位小数时，末位需要舍入。';
    return '';
}

function changeText(before, n, i) {
    const fmt = n.fmt;
    const change = decimal(before.value, fmt.digits) + ' → ' + decimal(n.value, fmt.digits);
    if (!i && n.special) return n.fraction ? '改变符号位，结果仍是 NaN。' : '无穷大的符号改变了。' + change;
    if (n.special || before.special) return change + '。' + guidance(n);
    if (!i) return '符号位变了，指数和尾数都没变。' + change;
    if (i <= fmt.exp) {
        if (n.exponent + before.exponent === 1) return '实际指数仍是 ' + minus(1 - fmt.bias) +
            '，尾数开头的 ' + before.lead + ' 变成了 ' + n.lead + '。' + change;
        if (!before.exponent || !n.exponent) return '指数域' + (n.exponent ? '不再全为 0，补回开头的 1' :
            '变为全 0，开头的 1 变为 0') + '。' + change;
        return '指数位的权重是 ' + bitValue(fmt, i) + '，实际指数从 ' + minus(before.power) + ' 变成 ' +
            minus(n.power) + '，数值' + (n.power > before.power ? '乘以 ' : '除以 ') +
            factor(Math.abs(n.power - before.power)) + '。' + change;
    }
    const added = n.fraction > before.fraction;
    const weight = term('frac', bitValue(fmt, i));
    return '尾数' + (added ? '加上 ' : '减去 ') + weight + '，结果' +
        (added !== n.negative ? '增加 ' : '减少 ') + weight + ' × ' +
        term('exp', factor(n.power)) + ' = ' + factor(n.power + fmt.exp - i) + '。' + change;
}


function errorOf(stored, target) {
    if (stored.special || target.special) return null;
    return combine(stored, target, true);
}

function smallNumber(x, precision = 5) {
    const digits = abs(x.n).toString();
    const order = digits.length - x.places - 1;
    if (order >= -3 && order <= 18) return decimal(x, 10);
    // 先分离指数，最小的双精度舍入误差也可能小于 Number.MIN_VALUE。
    const coefficient = Number(digits[0] + '.' + digits.slice(1, 9));
    const rounded = Number(coefficient.toPrecision(precision));
    const power = order + (rounded === 10 ? 1 : 0);
    const exponent = String(power).split('').map(c =>
        c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join('');
    return (x.n < 0n ? '−' : '') + (rounded === 10 ? 1 : rounded) + ' × 10' + exponent;
}

function signed(error) {
    return error ? (error.n > 0n ? '+' : '') + (error.n ? smallNumber(error) : '0') : '—';
}

function positionWithin(distance, gap) {
    const scale = gap.places - distance.places;
    if (!distance.n || scale < -distance.n.toString().length - 6) return 0;
    const ratio = scale >= 0 ? distance.n * 10n ** BigInt(scale) * 100000n / gap.n :
        distance.n * 100000n / (gap.n * 10n ** BigInt(-scale));
    return Number(ratio) / 1000;
}

function showInterval(panel, n, target, error) {
    const get = selector => panel.querySelector(selector);
    const interval = get('.fp-interval');
    const reason = get('#fp-reason');
    interval.hidden = true;
    if (target.special) {
        reason.textContent = '无穷大和 NaN 没有有限的舍入误差。';
        return;
    }
    if (n.special) {
        reason.textContent = '这个数超出了 ' + n.fmt.width + ' 位格式的有限范围，舍入后溢出为 ' + decimal(n.value) + '。';
        return;
    }
    let left = n, right = neighbor(n, 1);
    get('#fp-prev').disabled = !neighbor(n, -1);
    get('#fp-next').disabled = !right;
    if (error.n > 0n || (!right && !error.n)) {
        left = neighbor(n, -1);
        right = n;
    }
    if (!left || !right) {
        reason.textContent = '舍入到了有限数的边界 ' + decimal(n.value, n.fmt.digits) + '。';
        return;
    }
    const gap = combine(right.value, left.value, true);
    const distance = {...error, n: abs(error.n)};
    const offset = positionWithin(distance, gap);
    const pickedLeft = n === left;
    const pos = pickedLeft ? offset : 100 - offset;
    interval.hidden = false;
    interval.style.setProperty('--position', pos + '%');
    interval.dataset.chosen = pickedLeft ? 'left' : 'right';
    for (const [id, point] of [['left', left], ['right', right]]) {
        const button = get('#fp-' + id);
        const label = decimal(point.value, Math.min(n.fmt.digits, 18));
        button.textContent = label;
        button.title = '查看 ' + decimal(point.value) + ' 的位模式';
        button.setAttribute('aria-label', (point === n ? '当前存值' : '相邻值') + '，选取 ' + label);
    }
    const power = Math.min(left.power, right.power);
    const step = power - n.fmt.frac;
    get('#fp-distance').innerHTML = '相邻间距　' + term('exp', pow2(power)) +
        ' × ' + term('frac', pow2(-n.fmt.frac)) +
        (step >= -9 && step <= 20 ? ' = ' + decimal(gap) : ' ≈ ' + smallNumber(gap));
    const side = pickedLeft ? '左' : '右';
    if (!error.n) reason.textContent = '输入值可以精确表示。点左右箭头，移到相邻的浮点数。';
    else if (!n.value.n) reason.textContent = '输入值的绝对值不超过最小正数的一半，舍入为 ' + decimal(n.value) + '。';
    else if (offset === 50 && combine({...distance, n: distance.n * 2n}, gap, true).n === 0n)
        reason.textContent = '正好在中点，两边一样近。' + side + '边的尾数末位是 0，所以选' + side + '边。';
    else reason.textContent = '输入值离' + side + '边更近，向' + side + '舍入。';
    return [left, right];
}

function showHistory(panel, fmt, count, error) {
    const history = panel.querySelector('.fp-history');
    const end = Math.max(10, Math.ceil(count / 10) * 10);
    const errors = Array.from({length: end + 1}, (_, i) => {
        const stored = decode(sumTenths(fmt, i), fmt).value;
        return Number(decimal(errorOf(stored, {n: BigInt(i), places: 1})).replace('−', '-'));
    });
    const bound = Math.max(...errors.map(Math.abs));
    const scale = 44 / bound;
    const x = count / end;
    const tick = smallNumber(parseDecimal(bound.toPrecision(3)), 3);
    history.querySelector('.fp-y-axis :first-child').textContent = '+' + tick;
    history.querySelector('.fp-y-axis :last-child').textContent = '−' + tick;
    history.querySelector('.fp-axis :nth-child(2)').textContent = end / 2;
    history.querySelector('.fp-axis :last-child').textContent = end + ' 次';
    const points = errors.map((e, i) => (i * 600 / end).toFixed(2) + ',' + (50 - e * scale).toFixed(3));
    history.querySelector('.fp-path').setAttribute('d', 'M' + points.join('L'));
    history.querySelector('.fp-progress').setAttribute('d', 'M' + points.slice(0, count + 1).join('L'));
    history.querySelector('.fp-cursor').setAttribute('d', 'M' + (x * 600) + ' 0v100');
    history.querySelector('.fp-dot').setAttribute('d', 'M' + points[count] + 'h0');
    panel.querySelector('#fp-reason').textContent = '每次相加都按 ' + fmt.width +
        ' 位舍入。第 ' + count + ' 次的误差' + (error.n ? '约为 ' + signed(error) : '为 0') + '。';
}

function showPrecision(panel, n, experiment) {
    const {mode, count, base, target} = experiment;
    const get = selector => panel.querySelector(selector);
    const sum = mode === 'sum';
    const error = errorOf(n.value, target);
    panel.querySelectorAll('[data-demo]').forEach(el =>
        el.setAttribute('aria-pressed', String(el.dataset.demo === mode)));
    get('.fp-controls').hidden = !(sum || mode === 'integer');
    get('label[for="fp-steps"]').textContent = sum ? '累加次数' : '加数';
    const steps = get('#fp-steps');
    steps.max = sum ? 100 : 4;
    steps.value = count;
    get('#fp-count').textContent = count;
    get('#fp-less').disabled = count === 0;
    get('#fp-plus').disabled = count === Number(steps.max);
    const expression = sum ? '0.1 × ' + count + ' = ' :
        mode === 'integer' ? base + ' + ' + count + ' = ' : '';
    get('#fp-target').textContent = n.fmt.width + ' 位　' + (sum ? '精确和 ' : '输入 ') + expression + decimal(target, 21);
    get('.fp-history').hidden = !sum;
    const points = sum ? null : showInterval(panel, n, target, error);
    if (sum) {
        get('.fp-interval').hidden = true;
        showHistory(panel, n.fmt, count, error);
    }
    for (const row of panel.querySelectorAll('[data-width]')) {
        const fmt = formats.find(f => f.width === Number(row.dataset.width));
        const active = fmt === n.fmt;
        const value = active ? n.value : decode(sum ? sumTenths(fmt, count) : encode(target, fmt), fmt).value;
        row.setAttribute('aria-pressed', String(active));
        row.children[1].textContent = decimal(value, fmt.digits);
        row.children[1].title = decimal(value);
        row.children[2].textContent = signed(errorOf(value, target));
    }
    return points;
}


export function mount(root) {
    const find = selector => root.querySelector(selector);
    const panel = root.parentNode.querySelector('.fp-precision');
    const input = find('#fp-number');
    const fields = root.querySelectorAll('.fp-bits');
    const examples = root.querySelectorAll('[name="fp-example"]');
    const more = find('#fp-more');
    const equation = find('.fp-equation');
    const exact = find('#fp-exact');
    const note = find('#fp-change');
    const buttons = [];
    const experiment = {mode: 'input', count: 0, base: 0n, target: parseDecimal(input.value)};
    let fmt, current, last, explanation, points;
    const mask = index => 1n << BigInt(fmt.width - 1 - index);

    function highlight(index) {
        root.querySelectorAll('.fp-lit').forEach(el => el.classList.remove('fp-lit'));
        if (index == null) return;
        const part = index === 0 ? 'sign' : index <= fmt.exp ? 'exp' : 'frac';
        root.querySelectorAll('.fp-answer [data-part="' + part + '"], [data-index="' + index + '"]')
            .forEach(el => el.classList.add('fp-lit'));
    }

    function preview(index) {
        highlight(index);
        note.innerHTML = '翻转预览　' + changeText(current, decode(current.word ^ mask(index), fmt), index);
    }

    function restore() {
        highlight(last);
        note.innerHTML = explanation;
    }

    function showWork(n) {
        const {exponent, fraction, lead, power, special, mantissa, value, negative} = n;
        const sign = negative ? '−1' : '+1';
        find('#fp-kind').textContent = special ? (fraction ? '非数值 NaN' : '无穷大') :
            exponent ? '规格化数' : fraction ? '非规格化数' : '零';
        find('#fp-sign').innerHTML = special === 'NaN' ? '仍为 NaN' :
            (negative ? '取负' : '取正') + ' <b>' + sign + '</b>';
        find('#fp-leading').textContent = special ? '–' : lead;
        find('#fp-leading').toggleAttribute('data-special', Boolean(special));
        find('#fp-lead-label').textContent = special ? '无' : lead ? '隐含' : '前导';
        const e = find('#fp-exp'), f = find('#fp-frac'), shift = find('#fp-shift');
        exact.hidden = true;
        exact.open = false;
        if (special) {
            e.textContent = fmt.exp + ' 位全为 1，指数域是 ' + exponent + '，表示特殊值。';
            f.textContent = fraction ? '小数部分非零，表示 NaN。' : '小数部分全为 0，表示无穷大。';
            shift.textContent = '没有隐含位，也不参与普通的乘法计算。';
            equation.textContent = decimal(value);
            return;
        }
        const ones = buttons.map((_, i) => i).filter(i => n.word & mask(i));
        const exps = ones.filter(i => i > 0 && i <= fmt.exp);
        const fracs = ones.filter(i => i > fmt.exp);
        const bit = i => bitTerm(fmt, i);
        const expSum = exps.map(bit).join(' + ');
        e.innerHTML = exponent ?
            '<b>' + expSum + (exps.length > 1 ? ' = ' + exponent : '') + '</b><br>' +
            '<span>减去偏移量　<b>' + exponent + ' − ' + fmt.bias + ' = ' + minus(power) + '</b></span>' :
            fmt.exp + ' 位全为 0，实际指数按 <b>' + minus(power) + '</b> 计算。';
        if (power >= -7 && power <= 12) e.innerHTML += '<br><span>缩放倍数　<b>' + pow2(power) + ' = ' + factor(power) + '</b></span>';
        const expanded = fields[2].classList.contains('expanded');
        const terms = ['<mark>' + lead + '</mark>', ...fracs.map(bit)];
        const sumText = !expanded && fracs.some(i => i > fmt.exp + 7) && fracs.length > 3 ?
            terms.slice(0, 3).concat('…') : terms;
        const shownM = decimal(mantissa, fmt.digits);
        const rounded = shownM.includes('…');
        f.innerHTML = '<span>' + (lead ? '小数点前的 1 固定，无需存储' : '指数全为 0，前导位为 0') + '</span><br><b>' +
            sumText.join(' + ') + (fracs.length ? (rounded ? ' ≈ ' : ' = ') + shownM : '') + '</b>';
        shift.innerHTML = value.n === 0n ? '' : binaryPoint(n, last);
        const full = decimal(value);
        const compact = full.length > Math.max(15, fmt.digits) || rounded;
        const shown = compact ? decimal(value, fmt.digits) : full;
        equation.innerHTML = term('sign', '(' + sign + ')') + ' × ' + term('exp', factor(power)) +
            ' × ' + term('frac', shownM) + (rounded || shown.includes('…') ? ' ≈ ' : ' = ') +
            '<strong>' + shown + '</strong>';
        if (compact) {
            exact.hidden = false;
            exact.querySelector('div').textContent = full;
        }
    }

    function presetValue(name) {
        if (name === 'normal' || name === 'subnormal') {
            return decode(name === 'normal' ? fmt.unit : fmt.unit - 1n, fmt).value;
        }
        return parseDecimal(name);
    }

    function render(word, index, keepInput = false) {
        const previous = current;
        current = decode(word, fmt);
        last = index;
        if (!keepInput) {
            const source = experiment.mode === 'sum' ? current.value : experiment.target;
            input.value = source.special ? (source.negative ? '-' : '') + source.special :
                source.text || decimal(source).replace('−', '-');
            input.scrollLeft = 0;
        }
        input.removeAttribute('aria-invalid');
        find('#fp-note').textContent = '';
        find('#fp-hex').textContent = '0x' + word.toString(16).padStart(fmt.width / 4, '0').toUpperCase();
        examples.forEach(b => b.checked = encode(presetValue(b.value), fmt) === word);
        buttons.forEach((button, i) => {
            const pressed = Boolean(word & mask(i));
            button.firstElementChild.textContent = pressed ? '1' : '0';
            button.setAttribute('aria-pressed', String(pressed));
            button.classList.toggle('is-changed', i === index);
        });
        const hidden = fmt.frac - 7;
        const rest = (current.fraction % (1n << BigInt(hidden))).toString(2).split('1').length - 1;
        more.textContent = '后 ' + hidden + ' 位' + (rest ? '中有 ' + rest + ' 个 1' : '全为 0');
        showWork(current);
        explanation = index == null ? guidance(current) : changeText(previous, current, index);
        restore();
        points = showPrecision(panel, current, experiment);
    }

    function setValue(target, keepInput = false) {
        experiment.target = target;
        experiment.mode = target.n === 1n && target.places === 1 ? 'tenth' : 'input';
        render(encode(target, fmt), undefined, keepInput);
    }

    function buildBits() {
        buttons.forEach(button => button.remove());
        buttons.length = 0;
        root.dataset.format = fmt.width;
        find('#fp-exp-width').textContent = fmt.exp + ' 位';
        find('#fp-frac-width').textContent = '存 ' + fmt.frac + ' 位';
        for (let i = 0; i < fmt.width; i++) {
            const group = i === 0 ? 0 : i <= fmt.exp ? 1 : 2;
            const button = document.createElement('button');
            const label = i === 0 ? '符号位' : i <= fmt.exp ? '指数位，权重 ' + bitValue(fmt, i) :
                '尾数小数第 ' + (i - fmt.exp) + ' 位，权重为二的负 ' + (i - fmt.exp) + ' 次方';
            button.type = 'button';
            button.setAttribute('aria-label', label);
            button.innerHTML = '<span></span>' + (i ? '<small>' + bitValue(fmt, i) + '</small>' : '');
            button.addEventListener('click', () => {
                const word = current.word ^ mask(i);
                experiment.target = decode(word, fmt).value;
                experiment.mode = 'input';
                render(word, i);
            });
            button.addEventListener('pointerenter', event => {
                if (event.pointerType === 'mouse') preview(i);
            });
            button.addEventListener('pointerleave', restore);
            button.addEventListener('focus', () => preview(i));
            button.addEventListener('blur', restore);
            fields[group].appendChild(button);
            buttons.push(button);
        }
        fields[0].appendChild(find('.fp-key'));
    }


    function selectFormat(width) {
        const next = formats.find(f => f.width === Number(width));
        if (fmt === next) return;
        fmt = next;
        find('#fp-' + width).checked = true;
        buildBits();
        if (experiment.mode === 'sum') render(sumTenths(fmt, experiment.count));
        else render(encode(experiment.target, fmt), undefined, !input.hasAttribute('aria-invalid'));
    }

    function setCount(count) {
        experiment.count = count;
        if (experiment.mode === 'sum') {
            experiment.target = {n: BigInt(count), places: 1};
            render(sumTenths(fmt, count));
        } else {
            experiment.target = {n: experiment.base + BigInt(count), places: 0};
            render(encode(experiment.target, fmt));
        }
    }

    fields[0].insertAdjacentHTML('beforeend', '<span class="fp-key">0 取正，1 取负</span>');
    const rows = root.querySelectorAll('.fp-row');
    function showSource(part) {
        rows.forEach(row => row.classList.toggle('fp-match', row.dataset.part === part));
    }
    equation.addEventListener('pointerover', event => showSource(event.target.closest('[data-part]')?.dataset.part));
    equation.addEventListener('pointerleave', () => showSource());
    more.addEventListener('click', event => {
        const expanded = fields[2].classList.toggle('expanded');
        more.setAttribute('aria-expanded', String(expanded));
        showWork(current);
        highlight(last);
        if (expanded && event.detail === 0) buttons[fmt.exp + 8].focus();
    });
    examples.forEach(b => b.addEventListener('click', () => setValue(presetValue(b.value))));
    input.addEventListener('input', () => {
        const target = parseDecimal(input.value);
        if (!target) {
            input.setAttribute('aria-invalid', 'true');
            find('#fp-note').textContent = '请输入十进制数，例如 6.5 或 1e-5。下方暂时保留上一次的结果。';
            return;
        }
        setValue(target, true);
    });
    root.querySelectorAll('[name="fp-format"]').forEach(el => el.addEventListener('change', () => selectFormat(el.value)));
    panel.querySelectorAll('[data-width]').forEach(el => el.addEventListener('click', () => selectFormat(el.dataset.width)));
    panel.querySelectorAll('[data-demo]').forEach(el => el.addEventListener('click', () => {
        experiment.mode = el.dataset.demo;
        if (experiment.mode === 'tenth') setValue(tenth);
        else if (experiment.mode === 'integer') {
            experiment.base = 2n * fmt.unit;
            setCount(1);
        } else setCount(10);
    }));
    const steps = panel.querySelector('#fp-steps');
    steps.addEventListener('input', () => setCount(Number(steps.value)));
    panel.querySelector('#fp-less').addEventListener('click', () => setCount(experiment.count - 1));
    panel.querySelector('#fp-plus').addEventListener('click', () => setCount(experiment.count + 1));
    panel.querySelector('#fp-left').addEventListener('click', () => setValue(points[0].value));
    panel.querySelector('#fp-right').addEventListener('click', () => setValue(points[1].value));
    panel.querySelector('#fp-prev').addEventListener('click', () => setValue(neighbor(current, -1).value));
    panel.querySelector('#fp-next').addEventListener('click', () => setValue(neighbor(current, 1).value));
    panel.querySelector('#fp-return').addEventListener('click', () => {
        root.scrollIntoView({block: 'start'});
        find('#fp-' + fmt.width).focus({preventScroll: true});
    });
    selectFormat(32);
    root.hidden = false;
    panel.hidden = false;
}
