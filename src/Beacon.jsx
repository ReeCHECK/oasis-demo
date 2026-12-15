import React, { useState } from 'react'
import {
  Activity, Anchor, Check, Compass, Moon, Radio, RotateCcw,
  Sailboat, ShieldCheck, Sparkles, Sun, Waves, Zap
} from 'lucide-react'
import {
  beaconBadge, beaconQuiz, beaconSignals, colors, dockModes,
  effectiveDockMode, encodeMorse, lightQualities, lighthouseSpec,
  moods, personas, radarValues, traitNames
} from './data'
import { Beacon as BeaconArt } from './Journey'
import { Avatar } from './Island'
import './beacon.css'

function MiniRadar({ me }) {
  const values = radarValues(me)
  const vertex = (i, r) => {
    const a = (i * .4 - .5) * Math.PI
    return [90 + r * Math.cos(a), 78 + r * Math.sin(a)]
  }
  const ring = r => traitNames.map((_, i) => vertex(i, r).join(',')).join(' ')
  const shape = traitNames.map((_, i) => vertex(i, 52 * (values[i] ?? 0) / 100).join(',')).join(' ')
  return <svg viewBox="0 0 180 156" className="bc-radar" role="img"
    aria-label={'灯塔五维频谱 ' + traitNames.map((t, i) => `${t}${values[i]}`).join(' ')}>
    {[13, 26, 39, 52].map(r => <polygon key={r} points={ring(r)} fill="#65efe30a" stroke="#88e5f040" strokeWidth=".8"/>)}
    {traitNames.map((t, i) => <path key={t} d={'M90 78L' + vertex(i, 52).join(' ')} stroke="#b6ddf240" strokeDasharray="2 2"/>)}
    <polygon points={shape} stroke="#78f5de" strokeWidth="1.7" fill="#4ae2c042"/>
    {traitNames.map((t, i) => {
      const [x, y] = vertex(i, 52 * values[i] / 100), [a, b] = vertex(i, 68)
      return <g key={t}>
        <circle cx={x} cy={y} r="4.2" fill="#ffce7555"/>
        <circle cx={x} cy={y} r="2.4" fill="#ffe29b"/>
        <text x={a} y={b + 4} textAnchor="middle" fontSize="11.5" fill="#d0e5f2">{t} {values[i]}</text>
      </g>
    })}
  </svg>
}

export function BeaconHub({ me, setMe, lit, setLit, contacts, boats, open, close, notify }) {
  const [tab, setTab] = useState('test')
  const [pulseCount, setPulseCount] = useState(0)
  const [signalDraft, setSignalDraft] = useState(me.signal || '')
  const mode = effectiveDockMode(me, lit)
  const badge = beaconBadge(me)
  const spec = lighthouseSpec(me)
  const activeColor = lit ? spec.color : '#7c94b0'
  const quizAnswers = me.quizAnswers || {}
  const answeredCount = Object.keys(quizAnswers).length

  const sameHzPeers = contacts.filter(p => p.channelHz === spec.hz)
  const sameMoodPeers = contacts.filter(p => p.mood === me.mood)
  const spotlight = (sameHzPeers.length ? sameHzPeers : sameMoodPeers.length ? sameMoodPeers : contacts).slice(0, 3)

  function pickDock(nextMode) {
    if (nextMode === 'quiet') {
      setLit(false)
      setMe({ dockMode: 'quiet' })
      notify('已熄灯并收起木栈桥，进入勿扰潜航')
    } else {
      setLit(true)
      setMe({ dockMode: nextMode })
      notify(nextMode === 'bottle' ? '灯塔柔光常亮 · 仅收顺风纸船' : '灯塔全亮 · 欢迎旅人靠岸')
    }
  }

  function applySignal(text) {
    const clean = text.trim().slice(0, 18)
    setSignalDraft(clean)
    setMe({ signal: clean })
    notify(clean ? `探照灯已发射摩斯光语「${encodeMorse(clean)}」` : '已清空灯塔光语信号')
  }

  function answerQuiz(qid, optIndex) {
    const nextAnswers = { ...quizAnswers, [qid]: optIndex }
    const total = [0, 0, 0, 0, 0]
    const tally = { warm: 0, cool: 0, pulse: 0 }
    beaconQuiz.forEach(q => {
      const pick = nextAnswers[q.id]
      if (pick != null) {
        const opt = q.options[pick]
        tally[opt.light]++
        opt.delta.forEach((d, i) => { total[i] += d })
      }
    })
    const bestLight = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0]
    setMe({ quizAnswers: nextAnswers, calibration: total, lightType: bestLight })
    if (Object.keys(nextAnswers).length === beaconQuiz.length) {
      notify(`光质校准完成：${lightQualities[bestLight].name}`)
    }
  }

  function resetQuiz() {
    setMe({ quizAnswers: {}, calibration: [0, 0, 0, 0, 0], lightType: null })
    notify('已重置光质测试，恢复初始光波')
  }

  function emitPulse() {
    setPulseCount(c => c + 1)
    notify(`探照灯已向 ${spec.rangeNm} 海里发射脉冲，照亮 ${spec.reachCount} 座同频岛屿`)
  }

  return <div className="bc-hub">
    <div className="bc-hero" style={{ '--bc-color': activeColor }}>
      <BeaconArt mood={null} lit={lit} lightType={spec.id} luminosity={spec.luminosity}/>
      <div className="bc-hero-meta">
        <div className="bc-hero-badges">
          <span className="bc-state-chip">
            <i style={{ background: activeColor }}/>
            {spec.name}
          </span>
          <span className="bc-hz-chip"><Radio size={11}/>{spec.hz}</span>
        </div>
        <b>亮度 {spec.luminosity}% · 照亮 {spec.rangeNm} 海里 · 辐散 {spec.reachCount} 岛</b>
        <small className="bc-morse-line" title={me.signal || '当前灯塔光语'}>
          <Zap size={11}/>{encodeMorse(me.signal || spec.short)}
          <span>{me.signal ? `「${me.signal}」` : '向未知海域循环闪烁中'}</span>
        </small>
      </div>
    </div>

    <div className="bc-tabs" role="tablist" aria-label="灯塔中枢模块">
      {[
        ['test', '光质测试', Sparkles],
        ['status', '光语与状态', Radio],
        ['social', '赫兹回响', Waves]
      ].map(([id, label, Icon]) => <button key={id} role="tab" aria-selected={tab === id}
        onClick={() => setTab(id)}><Icon size={14}/>{label}</button>)}
    </div>

    {tab === 'test' && <div className="bc-pane">
      <div className="bc-spectrum-card">
        <div className="flex-1 min-w-0">
          <span className="bc-badge-tag"><Sun size={12}/>{spec.extroLevel} · {personas[me.social ?? 1]}</span>
          <h4>{spec.name}</h4>
          <p>{spec.desc}</p>
          <div className="bc-lum-bar" aria-label={`外向辐散亮度 ${spec.luminosity}%`}>
            <div style={{ width: spec.luminosity + '%', background: spec.color }}/>
          </div>
          <small className="bc-lum-note">越外向光越亮：当前初始辐散 {spec.reachCount} 位旅人</small>
        </div>
        <MiniRadar me={me}/>
      </div>

      <h3>手动切换光质 <small>或通过下方 3 题测出</small></h3>
      <div className="bc-light-row">
        {Object.values(lightQualities).map(q => <button key={q.id} type="button"
          aria-pressed={spec.id === q.id}
          onClick={() => { setMe({ lightType: q.id }); notify('灯塔光质切换为「' + q.name + '」') }}>
          <i style={{ background: q.color }}/>
          <b>{q.short}</b>
          <small>{q.hz}</small>
        </button>)}
      </div>

      <div className="flex items-center justify-between mt-4 mb-2">
        <h3 className="!m-0">测测你的灯塔光质 <small>({answeredCount}/3)</small></h3>
        {answeredCount > 0 && <button type="button" className="bc-reset" onClick={resetQuiz}><RotateCcw size={12}/>重置测验</button>}
      </div>
      <p className="note mb-3">决定灯塔的颜色（暖光 / 冷光 / 脉冲光）与外向照亮范围。</p>

      <div className="bc-quiz-list">
        {beaconQuiz.map((q, qi) => <div key={q.id} className="bc-quiz-item">
          <b>0{qi + 1}. {q.title}</b>
          <div className="bc-quiz-opts">
            {q.options.map((opt, oi) => <button key={opt.label} type="button"
              aria-pressed={quizAnswers[q.id] === oi}
              onClick={() => answerQuiz(q.id, oi)}>
              <span>{opt.label}</span>
              <small>{opt.hint}</small>
            </button>)}
          </div>
        </div>)}
      </div>
    </div>}

    {tab === 'status' && <div className="bc-pane">
      <h3>探照灯 · 摩斯光语信号 <small>传递给未知海域的行船</small></h3>
      <form className="bc-signal-form" onSubmit={e => { e.preventDefault(); applySignal(signalDraft) }}>
        <input aria-label="灯塔光语信号" maxLength={18} placeholder="输入想用探照灯发送的话…"
          value={signalDraft} onChange={e => setSignalDraft(e.target.value)}/>
        <button type="submit">发射光语</button>
      </form>
      <div className="bc-morse-preview">
        <span className="bc-morse-dots" aria-hidden="true">
          {encodeMorse(signalDraft || me.signal || spec.short).split(' ').slice(0, 6).map((g, i) =>
            <i key={i} className={g.includes('—') ? 'dash' : 'dot'}/>)}
        </span>
        <span dir="ltr">{encodeMorse(signalDraft || me.signal || spec.short)}</span>
      </div>
      <div className="bc-presets">
        {beaconSignals.map(s => <button key={s} type="button" aria-pressed={me.signal === s}
          onClick={() => applySignal(me.signal === s ? '' : s)}>{s}</button>)}
      </div>

      <h3>栈桥停泊状态</h3>
      <div className="bc-modes">
        {dockModes.map(d => <button key={d.id} aria-pressed={mode === d.id} onClick={() => pickDock(d.id)}>
          <div className="flex items-center justify-between w-full">
            <span className="flex items-center gap-1.5 font-semibold">
              {d.id === 'quiet' ? <Moon size={14}/> : d.id === 'bottle' ? <Sailboat size={14}/> : <Radio size={14}/>}
              {d.name}
            </span>
            {mode === d.id && <Check size={14} className="text-[var(--gold)]"/>}
          </div>
          <small>{d.desc}</small>
        </button>)}
      </div>

      <h3>灯塔心情色</h3>
      <div className="bc-mood-row">
        {moods.map((m, i) => <button key={m} aria-pressed={me.mood === i}
          onClick={() => { setMe({ mood: i }); notify('灯塔已切换为「' + m + '」波段') }}>
          <i className="gem" style={{ color: colors[i] }}/>{m}
        </button>)}
      </div>
    </div>}

    {tab === 'social' && <div className="bc-pane">
      <div className="bc-pulse-card">
        <button type="button" className={'bc-pulse-btn' + (pulseCount ? ' pulsed' : '')} key={pulseCount} onClick={emitPulse}>
          <Waves size={20}/>
          <span>以 {spec.hz} 发射灯塔脉冲</span>
          <small>{pulseCount ? `已向周边 ${spec.reachCount} 座岛屿照亮 ${pulseCount} 次` : `当前可辐散照亮 ${spec.reachCount} 位同频旅人`}</small>
        </button>
        <div className="bc-metrics">
          <div><b>{sameHzPeers.length}</b><span>同赫兹小岛</span></div>
          <div><b>{spec.rangeNm} nm</b><span>光束半径</span></div>
          <div><b>{boats}/5</b><span>可放小船</span></div>
        </div>
      </div>

      <h3>看见你灯塔的岛屿 <small>赫兹 {spec.hz} 共振</small></h3>
      <div className="bc-peers">
        {spotlight.map(p => <button key={p.name} type="button" className="bc-peer"
          onClick={() => open('neighbor', p)}>
          <span className="bc-peer-face"><Avatar look={p.look}/></span>
          <div className="flex-1 min-w-0 text-start">
            <div className="flex items-center gap-1.5">
              <b>{p.name}</b>
              <span className="bc-peer-score">{p.score}% 同频</span>
              {p.trusted && <ShieldCheck size={13} className="text-[var(--mint)]"/>}
            </div>
            <small className="truncate block">{lightQualities[p.lightType || 'pulse'].short} · {p.channelHz} · 「{p.signal}」</small>
          </div>
          <span className="bc-peer-go">靠岸</span>
        </button>)}
      </div>

      <div className="flex gap-2 mt-4">
        <button type="button" className="soft-btn flex-1" onClick={() => open('match')}><Compass size={15}/>去扬帆速配</button>
        <button type="button" className="soft-btn flex-1" onClick={() => open('safety')}><Anchor size={15}/>守护中心</button>
      </div>
    </div>}

    {close && <button type="button" className="primary mt-4" onClick={close}>完成并返回星海</button>}
  </div>
}
