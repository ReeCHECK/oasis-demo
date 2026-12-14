// Three original 15-second miniatures. Each row is one bar.
// Melody cells are MIDI notes, with 0 allowing the previous string to ring.
// Picking patterns address each chord from low to high, with -1 for rests.
const records = [
  { // 落日拨弦 · D Hijaz, paired courses and quick ornaments
    ring: 1.45, spread: 5, attack: .56, echo: .3125,
    chords: [
      [50,57,62,66], [48,55,60,63], [43,50,58,62],
      [50,57,62,66], [48,55,60,63], [50,57,62,66],
    ],
    picking: [0,-1,-1,1, 2,3,-1,1, 0,-1,1,-1, 2,-1,1,-1],
    melody: [
      [62,0,63,66, 67,0,66,63, 62,0,0,0, 57,0,60,0],
      [63,0,0,0, 67,0,69,70, 69,0,67,0, 66,63,62,0],
      [67,0,69,70, 74,0,72,0, 70,0,69,67, 69,0,67,0],
      [66,0,0,0, 62,0,63,66, 69,0,70,0, 69,0,0,0],
      [72,0,70,0, 67,0,66,67, 63,0,0,0, 67,0,66,63],
      [62,0,0,0, 57,0,0,0, 62,0,0,0, 0,0,0,0],
    ],
  },
  { // 零点栈桥 · a slow waltz in C, softly fingerpicked
    ring: 3.6, spread: 2, attack: .17, echo: .75,
    chords: [
      [45,52,60,64], [41,48,57,60], [48,55,60,64],
      [43,50,59,62], [48,55,59,64],
    ],
    picking: [0,1,2,3,1,2],
    melody: [
      [69,0,0,72,71,0], [67,0,65,0,64,0], [67,0,72,0,76,0],
      [74,0,72,71,67,0], [64,0,67,0,60,0],
    ],
  },
  { // 靛蓝初晓 · E major, lilting arpeggios and airy high harmonics
    ring: 2.55, spread: 3, attack: .33, echo: .625,
    chords: [
      [49,56,59,64], [45,52,59,64], [44,52,59,66],
      [47,54,59,64], [45,52,59,61], [40,47,56,64],
    ],
    picking: [0,-1,1,-1,2,-1,3,-1,2,-1,1,-1],
    melody: [
      [68,0,71,0,76,0, 0,75,0,71,0,0],
      [73,0,0,71,0,68, 0,0,66,0,64,0],
      [68,0,71,0,76,0, 78,0,0,76,0,0],
      [75,0,0,71,0,0, 66,0,68,0,71,0],
      [73,0,76,0,80,0, 78,0,76,0,73,0],
      [71,0,0,68,0,0, 76,0,0,0,0,0],
    ],
  },
]

const duration = 15

function schedule(ctx, master, record) {
  const {chords, picking, melody, ring, spread, attack, echo} = record
  const bar = duration / chords.length
  const tick = bar / picking.length
  const start = ctx.currentTime

  const strings = ctx.createGain()
  strings.connect(master)
  // A single dark reflection leaves space for the following phrase.
  const delay = ctx.createDelay()
  const tone = ctx.createBiquadFilter()
  const wet = ctx.createGain()
  delay.delayTime.value = echo
  tone.type = 'lowpass'
  tone.frequency.value = 1600
  wet.gain.value = .16
  strings.connect(delay).connect(tone).connect(wet).connect(master)

  const wave = partials => ctx.createPeriodicWave(new Float32Array(partials.length), new Float32Array(partials))
  const body = wave([0,1,.39,.16,.1,.047,.015])
  const pick = wave([0,0,.17,.38,.26,.18,.14,.11,.045])
  function string(time, hz, cents, volume, tail, timbre) {
    const source = ctx.createOscillator()
    const gain = ctx.createGain()
    source.setPeriodicWave(timbre)
    source.frequency.value = hz
    source.detune.setValueAtTime(cents + 7, time)
    source.detune.linearRampToValueAtTime(cents, time + .05)
    const env = gain.gain
    env.setValueAtTime(0, time)
    env.linearRampToValueAtTime(volume, time + .007)
    env.exponentialRampToValueAtTime(volume * .01, time + tail)
    env.linearRampToValueAtTime(0, time + tail + .02)
    source.connect(gain).connect(strings)
    source.start(time)
    source.stop(Math.min(start + duration, time + tail + .025))
  }

  function pluck(time, note, level, lead) {
    const hz = 440 * 2 ** ((note - 69) / 12)
    const sustain = lead ? ring : ring * .84
    string(time, hz, -spread, level, sustain, body)
    if (lead) string(time + .009, hz, spread, level * .51, sustain * .93, body)
    string(time, hz, 0, level * attack, .19, pick)
  }

  master.gain.setValueAtTime(1, start)
  master.gain.setValueAtTime(1, start + duration - .82)
  master.gain.linearRampToValueAtTime(0, start + duration)
  chords.forEach((chord, b) => {
    melody[b].forEach((note, i) => {
      const time = start + bar * b + tick * i
      // Leave the last beat open so the final tonic can fade naturally.
      if (time >= start + duration - .9) return
      const index = picking[i]
      if (index >= 0) pluck(time, chord[index], index ? .088 : .16, false)
      if (note) pluck(time + .012, note, i % 2 ? .129 : .17, true)
    })
  })
}

// Invoke in the click handler. Stopping a record never advances the player.
export function playRecord(variant, onEnd) {
  const Context = window.AudioContext || window.webkitAudioContext
  const ctx = new Context()
  const master = ctx.createGain()
  let finished = false
  let timer

  function finish(natural) {
    if (finished) return
    finished = true
    clearTimeout(timer)
    const release = () => {
      master.disconnect()
      ctx.close().catch(() => {})
    }
    if (natural || ctx.state !== 'running') release()
    else {
      // A short release avoids a click when switching tracks mid-note.
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(0, ctx.currentTime, .005)
      setTimeout(release, 30)
    }
    if (natural) onEnd?.()
  }

  try {
    master.connect(ctx.destination)
    if (ctx.state === 'suspended') ctx.resume().catch(() => finish(true))
    schedule(ctx, master, records[variant] || records[0])
    timer = setTimeout(() => finish(true), duration * 1000)
  } catch (error) {
    finish(false)
    throw error
  }
  return () => finish(false)
}
