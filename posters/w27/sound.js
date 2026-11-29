/* =========================================================
   PUZZLE WORLD — NO.27
   ORIGINAL SOUNDTRACK (Web Audio, no audio files)

   장면 타임라인(script.js)에 맞춰 소리가 바뀐다.
   01-02 평범한 세계 → 03 글리치 → 04-06 긴장/빌드업
   07-08 플레이어 모드 드롭 → 09 다시 평온 → 10 마지막 임팩트
========================================================= */

(() => {

    const BPM = 140;
    const B = 60 / BPM;          // 1 beat
    const S = B / 4;             // 16th note
    const END = 56;

    let ctx = null;
    let master = null;
    let verb = null;
    let crush = null;
    let noiseBuf = null;
    let t0 = 0;
    let started = false;

    const note = (n) => 440 * Math.pow(2, (n - 69) / 12);

    /* ---------- setup ---------- */

    function init() {

        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;

        ctx = new AC();

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.ratio.value = 4;
        comp.connect(ctx.destination);

        master = ctx.createGain();
        master.gain.value = 0.6;
        master.connect(comp);

        /* reverb */
        verb = ctx.createConvolver();
        const len = ctx.sampleRate * 2.4;
        const ir = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let c = 0; c < 2; c++) {
            const d = ir.getChannelData(c);
            for (let i = 0; i < len; i++) {
                d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
            }
        }
        verb.buffer = ir;
        const verbGain = ctx.createGain();
        verbGain.gain.value = 0.35;
        verb.connect(verbGain);
        verbGain.connect(master);

        /* bit crusher */
        crush = ctx.createWaveShaper();
        const curve = new Float32Array(1024);
        for (let i = 0; i < 1024; i++) {
            const x = i / 512 - 1;
            curve[i] = Math.round(x * 4) / 4;
        }
        crush.curve = curve;
        crush.connect(master);

        /* noise */
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const nd = noiseBuf.getChannelData(0);
        for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

        return true;
    }

    /* ---------- instruments ---------- */

    function env(g, t, a, peak, d) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + a);
        g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    }

    function tone(type, f, t, dur, vol, opts = {}) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f, t);
        if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
        if (opts.detune) o.detune.value = opts.detune;
        env(g, t, opts.a || 0.005, vol, dur);
        o.connect(g);
        g.connect(opts.dest || master);
        if (opts.wet) {
            const w = ctx.createGain();
            w.gain.value = opts.wet;
            g.connect(w);
            w.connect(verb);
        }
        o.start(t);
        o.stop(t + (opts.a || 0.005) + dur + 0.05);
    }

    function noise(t, dur, vol, type, freq, opts = {}) {
        const s = ctx.createBufferSource();
        s.buffer = noiseBuf;
        const f = ctx.createBiquadFilter();
        f.type = type;
        f.frequency.setValueAtTime(freq, t);
        if (opts.to) f.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
        f.Q.value = opts.q || 1;
        const g = ctx.createGain();
        if (opts.swell) {
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(vol, t + dur);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
        } else {
            env(g, t, opts.a || 0.002, vol, dur);
        }
        s.connect(f);
        f.connect(g);
        g.connect(opts.dest || master);
        s.start(t, Math.random());
        s.stop(t + dur + 0.1);
    }

    const kick = (t, v = 0.9) => tone("sine", 160, t, 0.22, v, { to: 38 });

    function snare(t, v = 0.35) {
        noise(t, 0.14, v, "bandpass", 1900, { q: 0.8 });
        tone("triangle", 190, t, 0.08, v * 0.6, { to: 140 });
    }

    const hat = (t, v = 0.08) => noise(t, 0.035, v, "highpass", 8000);

    function bass(t, n, dur, v = 0.22) {
        const o = ctx.createOscillator();
        const f = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = "sawtooth";
        o.frequency.value = note(n);
        f.type = "lowpass";
        f.frequency.setValueAtTime(1400, t);
        f.frequency.exponentialRampToValueAtTime(220, t + dur);
        f.Q.value = 6;
        env(g, t, 0.004, v, dur);
        o.connect(f); f.connect(g); g.connect(master);
        o.start(t); o.stop(t + dur + 0.05);
    }

    function pad(t, notes, dur, v = 0.05, opts = {}) {
        notes.forEach(n => {
            [-8, 8].forEach(dt => {
                const o = ctx.createOscillator();
                const f = ctx.createBiquadFilter();
                const g = ctx.createGain();
                o.type = "sawtooth";
                o.frequency.value = note(n);
                o.detune.value = dt;
                if (opts.wobble) {
                    const lfo = ctx.createOscillator();
                    const lg = ctx.createGain();
                    lfo.frequency.value = 0.7 + Math.random();
                    lg.gain.setValueAtTime(0, t);
                    lg.gain.linearRampToValueAtTime(opts.wobble, t + dur);
                    lfo.connect(lg); lg.connect(o.detune);
                    lfo.start(t); lfo.stop(t + dur + 0.6);
                }
                f.type = "lowpass";
                f.frequency.value = opts.cut || 1200;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(v, t + (opts.a || 0.8));
                g.gain.setValueAtTime(v, t + dur - 0.4);
                g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.5);
                o.connect(f); f.connect(g); g.connect(master);
                const w = ctx.createGain();
                w.gain.value = 0.6;
                g.connect(w); w.connect(verb);
                o.start(t); o.stop(t + dur + 0.6);
            });
        });
    }

    const bell = (t, n, v = 0.07) =>
        tone("triangle", note(n), t, 0.6, v, { wet: 0.8 });

    function glitch(t) {
        const f = 200 + Math.random() * 2200;
        tone("square", f, t, 0.03 + Math.random() * 0.07, 0.28,
            { dest: crush, to: f * (0.3 + Math.random() * 2) });
    }

    function blip(t) {
        tone("square", 880, t, 0.05, 0.12, { dest: crush });
        tone("square", 1760, t + 0.05, 0.08, 0.1, { dest: crush });
    }

    /* ---------- score ---------- */

    function score() {
        const at = (s) => t0 + s;

        /* 01 (0-5)  평범한 세계 */
        pad(at(0), [48, 55, 60, 64], 10, 0.035, { a: 1.5 });
        const arp = [72, 76, 79, 83, 79, 76];
        for (let i = 0; i < 11; i++) bell(at(0.3 + i * B), arp[i % arp.length]);

        /* 02 (5-10) 뭔가 어긋남: 음이 조금씩 틀어진다 */
        const off = [72, 76, 78, 83, 79, 77, 73, 76];
        for (let i = 0; i < 11; i++) {
            tone("triangle", note(off[i % off.length]) * (1 + (Math.random() - 0.5) * 0.03 * i / 10),
                at(5 + i * B), 0.6, 0.07, { wet: 0.8 });
        }
        pad(at(5), [48, 55, 60, 64], 5, 0.03, { wobble: 60, a: 0.3 });

        /* 03 (10-15) 글리치 확산 */
        let g = 10;
        while (g < 15) {
            glitch(at(g));
            if (Math.random() < 0.3) {
                for (let k = 1; k < 4; k++) glitch(at(g + k * 0.03));
            }
            g += 0.06 + Math.random() * (0.3 - (g - 10) * 0.045);
        }
        tone("sawtooth", 55, at(10), 5, 0.09, { a: 1 });
        noise(at(12), 3, 0.05, "bandpass", 300, { to: 3000, swell: true });

        /* 04 (15-20) 세계의 끝: 어두운 드론 + 심장박동 */
        pad(at(15), [33, 40, 45], 10, 0.05, { cut: 500, a: 1 });
        for (let i = 0; i < 6; i++) {
            kick(at(15 + i * B * 2), 0.6);
            kick(at(15 + i * B * 2 + 0.18), 0.35);
        }
        noise(at(15), 5, 0.03, "lowpass", 600);

        /* 05-06 (20-30) 빌드업 */
        for (let i = 0; i < 18; i++) kick(at(20 + i * B), 0.7);
        for (let i = 0; i < 36; i++) bass(at(25 + i * S * 2), 33, S * 1.6, 0.18);
        let r = 24, step = B;
        while (r < 30) {
            snare(at(r), 0.12 + (r - 24) * 0.035);
            r += step;
            if (r > 26) step = B / 2;
            if (r > 28) step = B / 4;
            if (r > 29.2) step = B / 8;
        }
        noise(at(22), 8, 0.2, "bandpass", 200, { to: 6000, q: 2, swell: true });
        tone("sawtooth", 110, at(26), 4, 0.06, { to: 880, a: 0.5 });

        /* 07-08 (30-44) 플레이어 모드 드롭 */
        const dropStart = 30;
        const bars = Math.floor(14 / (B * 4));
        const riffA = [45, 45, 57, 45, 48, 45, 50, 52];       // A minor
        const riffB = [41, 41, 53, 41, 43, 43, 55, 43];       // F → G
        const lead = [69, 72, 76, 72, 74, 72, 69, 67];
        const leadB = [65, 69, 72, 69, 67, 71, 74, 71];

        kick(at(dropStart), 1);
        noise(at(dropStart), 1.2, 0.3, "lowpass", 3000, { a: 0.001 });

        for (let bar = 0; bar < bars; bar++) {
            const bt = dropStart + bar * B * 4;
            const second = bt >= 38;               // 08: 다른 세계, 하지만 완성
            for (let b = 0; b < 4; b++) {
                kick(at(bt + b * B));
                if (b % 2 === 1) snare(at(bt + b * B), 0.4);
            }
            for (let h = 0; h < 16; h++) hat(at(bt + h * S), h % 2 ? 0.05 : 0.09);
            const riff = second && bar % 2 ? riffB : riffA;
            for (let n = 0; n < 8; n++) bass(at(bt + n * B / 2), riff[n], B / 2 * 0.9);
            const ld = second ? leadB : lead;
            for (let n = 0; n < 8; n++) {
                tone("square", note(ld[n]), at(bt + n * B / 2), B / 2 * 0.8, 0.045,
                    { dest: second ? master : crush, wet: 0.3 });
            }
        }
        /* REALITY COMPLETE. 화음 */
        pad(at(38), [57, 61, 64, 69], 6, 0.045, { a: 0.05, cut: 2500 });

        /* 09 (44-50) 다시 평범하게 */
        kick(at(44), 0.8);
        pad(at(44), [48, 55, 60, 64], 6, 0.035, { a: 1 });
        for (let i = 0; i < 12; i++) bell(at(44.4 + i * B), arp[i % arp.length], 0.06);
        for (let k = 0; k < 4; k++) glitch(at(47.2 + k * 0.04));

        /* 10 (50-56) 마지막 질문 */
        kick(at(50), 1);
        noise(at(50), 2.5, 0.35, "lowpass", 2000, { to: 80 });
        tone("sawtooth", note(33), at(50), 5, 0.1, { a: 0.01, wet: 0.6 });
        pad(at(50), [45, 52, 57, 60, 64], 5.5, 0.05, { a: 0.02, cut: 1800 });
        bell(at(51.5), 81, 0.08);
        bell(at(52.5), 79, 0.06);
        bell(at(53.5), 76, 0.05);

        master.gain.setValueAtTime(0.6, at(END - 1.5));
        master.gain.linearRampToValueAtTime(0.0001, at(END + 0.5));
    }

    /* ---------- hooks ---------- */

    const startBtn = document.querySelector("#startButton");
    if (startBtn) {
        startBtn.addEventListener("click", () => {
            if (started) return;
            if (!init()) return;
            started = true;
            const go = () => {
                t0 = ctx.currentTime + 0.05;
                score();
            };
            if (ctx.state === "suspended") ctx.resume().then(go, go);
            else go();
        });
    }

    const scene7 = document.querySelector("#scene7");
    if (scene7) {
        scene7.addEventListener("click", () => {
            if (!ctx || !scene7.classList.contains("active")) return;
            blip(ctx.currentTime);
        });
    }

})();
