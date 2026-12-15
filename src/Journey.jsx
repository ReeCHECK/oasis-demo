import {quickChange} from './Hayyo'
import React, { useId } from 'react'
import { ArrowRight, Check, ScanFace } from 'lucide-react'
import { Island, skinColors } from './Island'
import { colors, interests } from './data'
import './journey.css'

const shores = [
  ['海滩篝火', '和大家笑闹着玩 Ludo'],
  ['棕榈海岸', '听吉他与乌德琴合奏'],
  ['玻璃凉亭', '守着一盏暖灯，安静坐坐'],
  ['无人白沙滩', '独自慢慢散步，看星海'],
]
const tides = [
  ['琥珀金', '想找人热聊'],
  ['海风青', '随缘听歌'],
  ['星夜蓝', '安静树洞'],
  ['珊瑚橘', '找人开黑'],
]
const keepsakes = ['吉他', '咖啡壶', '小狐狸', '游戏手柄']

function Star({x, y, size = 1, color = '#ffdf9d'}) {
  return <path d="M0-6Q.6-.7 4 0Q.6.5 0 6Q-.6.5-4 0Q-.6-.7 0-6" fill={color} transform={`translate(${x} ${y}) scale(${size})`} />
}

function Palm({x, y, scale = 1, flip = false}) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
    <path d="M-4 0Q-5-44 20-67Q-1-35 4 0" fill="#1e2337" />
    <path d="M1-3Q0-43 19-66Q0-34 4-5" fill="#ae6f51"/>
    <g transform="translate(19 -64)" fill="#112f3b">
      <path d="M0 0Q-20-14-40 4L-24 0L-25-3L-18-1L-16-4L-13-1Z"/>
      <path d="M0 0Q-21-2-29 24L-21 14L-23 10L-19 11L-13 6L-16 4Z"/>
      <path d="M1 0Q-2-21-31-20L-21-14L-20-16L-16-11L-9-8L-10-11Z"/>
      <path d="M0 0Q1-20 26-25L17-17L14-19L14-14L7-8L6-11Z"/>
      <path d="M0 0Q19-16 41 0L29-3L28-6L26-3L18-3L17-6L14-4Z"/>
      <path d="M0-2Q25-5 28 21L19 11L21 8L17 9L11 4L10 0L9 3Z"/>
      <path d="M0-2Q12 6 3 27L1 16L4 14L0 13Z"/>
      <path d="M0 0Q18-13 39 0Q15-9 0 0Q16-1 25 14Q14 3 0 0M0 0Q-1-16-27-20Q-2-19 0 0" fill="#276066"/>
    </g>
  </g>
}

function SkyStars({wide = false}) {
  return Array.from({length: wide ? 66 : 34}, (_, i) => {
    const x = (i * 41.7 + Math.cos(i) * 13) % (wide ? 342 : 164)
    const y = (i * i * 9.1 + 7.1) % (wide ? 125 : 64)
    return i % 8 === 0
      ? <Star key={i} x={x} y={y} size={.42 + (i % 5) * .11} />
      : <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? .95 : .52} fill="#fff0c6" opacity={.39 + (i % 4) * .17}/>
  })
}

// Each shore is a full-bleed atmospheric 3D-lit diorama card.
function Shore({index}) {
  const uid = useId().replace(/:/g, '')
  const paint = id => `url(#${uid}${id})`
  const [skyTop, skyMid, sandTop, sandBot, glow] = [
    ['#132245', '#d97a5b', '#e29e6f', '#362328', '#ff9838'],
    ['#102447', '#387f94', '#dfab78', '#2c3045', '#ffd78e'],
    ['#122449', '#3f628c', '#b78b6b', '#23283d', '#ffba52'],
    ['#141e44', '#4d5b93', '#d0d2cc', '#1e2c44', '#7bfef0'],
  ][index]
  return <svg viewBox="0 0 164 176" preserveAspectRatio="xMidYMid slice" className="jy-shore-art" aria-hidden="true">
    <defs>
      <linearGradient id={uid+'sky'} x2="0" y2="1">
        <stop offset="0" stopColor="#0b1530"/><stop offset=".26" stopColor={skyTop}/><stop offset=".5" stopColor={skyMid}/><stop offset=".51" stopColor="#1b7f92"/><stop offset=".72" stopColor="#10394f"/><stop offset="1" stopColor="#091529"/>
      </linearGradient>
      <linearGradient id={uid+'shore'} x2="0" y2="1">
        <stop offset="0" stopColor={sandTop}/><stop offset=".55" stopColor={sandBot}/><stop offset="1" stopColor="#091224"/>
      </linearGradient>
      <radialGradient id={uid+'glow'}><stop stopColor={glow}/><stop offset=".45" stopColor={glow} stopOpacity=".38"/><stop offset="1" stopColor={glow} stopOpacity="0"/></radialGradient>
      <linearGradient id={uid+'log'} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#e89b62"/><stop offset=".45" stopColor="#945036"/><stop offset="1" stopColor="#45231e"/>
      </linearGradient>
      <linearGradient id={uid+'glassPane'} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fff8d6" stopOpacity=".58"/><stop offset=".5" stopColor="#8ef7ec" stopOpacity=".18"/><stop offset="1" stopColor="#ffca7d" stopOpacity=".32"/>
      </linearGradient>
    </defs>
    <path fill={paint('sky')} d="M0 0H164V176H0Z"/>
    <SkyStars />
    <path fill="#182d49" opacity=".62" d="M0 44Q23 45 32 56L54 62Q61 54 66 60T92 64Q116 62 131 53T164 43V66H0Z"/>
    <path d="M0 56Q22 54 47 64H102Q138 50 164 54V67H0Z" fill="#0e3349"/>
    <g stroke="#85fff2" strokeLinecap="round">
      {Array.from({length: 30}, (_, i) => <path key={i} strokeWidth={.5 + (i%3) * .33} opacity={(i%4+1)*.16} d={`M${(i*27.1)%165} ${66 + (i*i*3.7)%34}h${i%10 + 3}`}/>)}
    </g>
    {index !== 3 && <path d="M-4 90Q74 71 170 87L170 176H-4Z" fill={paint('shore')}/>}
    {index < 2 && <>
      <Palm x={10} y={88} scale={.78}/>
      <Palm x={160} y={88} scale={.62} flip/>
      <path d="M20 42Q83 80 148 39" stroke="#463132" strokeWidth="1" fill="none" opacity=".75"/>
      {Array.from({length: 9}, (_, i) => {
        const x = 26 + i * 14, y = 62 - ((x - 83)/14)**2 * 1.06
        return <g key={i}><circle cx={x} cy={y} r="10" fill={paint('glow')}/><circle cx={x} cy={y} r="1.7" fill="#fff9cf"/></g>
      })}
    </>}
    {index === 0 && <>
      <ellipse cx="82" cy="94" rx="64" ry="22" fill={paint('glow')} opacity=".85"/>
      <circle cx="82" cy="70" r="44" fill={paint('glow')} className="jy-glint"/>
      <g>
        <path d="M22 86 Q20 82 26 81 L54 91 Q57 93 53 97 L24 89 Z" fill={paint('log')}/>
        <path d="M142 86 Q144 82 138 81 L110 91 Q107 93 111 97 L140 89 Z" fill={paint('log')}/>
        <ellipse cx="53" cy="94" rx="2.6" ry="3.4" fill="#d98952"/>
        <ellipse cx="111" cy="94" rx="2.6" ry="3.4" fill="#d98952"/>
        <path d="M64 84L96 93M98 84L66 93" stroke="#532d25" strokeWidth="6" strokeLinecap="round"/>
      </g>
      <path fill="#ff7326" d="M66 79Q65 71 67 67Q69 72 73 72C67 59 85 57 78 39C96 49 91 63 87 68Q93 66 94 59C109 86 73 98 66 79"/>
      <path fill="#ffd563" d="M73 83Q69 79 72 73L76 76Q74 68 83 57Q83 67 89 73C96 87 79 89 73 83"/>
      <path fill="#fff8cb" d="M78 84Q75 80 82 72Q82 77 85 80Q88 85 78 84"/>
      <g fill="#ffe194"><circle cx="70" cy="46" r="1.6"/><circle cx="91" cy="36" r="1.2"/><circle cx="76" cy="27" r="1"/></g>
    </>}
    {index === 1 && <>
      <circle cx="82" cy="71" r="46" fill={paint('glow')} opacity=".62"/>
      <ellipse cx="75" cy="96" rx="26" ry="4.5" fill="#121828" opacity=".52"/>
      <g transform="translate(47 22) scale(.96)"><CharmArt number={8}/></g>
      <path d="M48 61V46L63 43V56M48 49L63 46M111 72V60Q117 64 117 68" fill="none" stroke="#ffe7ad" strokeWidth="1.9" strokeLinecap="round"/>
      <g fill="#ffe7ad"><ellipse cx="45" cy="61" rx="4.2" ry="3"/><ellipse cx="60" cy="56" rx="4.2" ry="3"/><ellipse cx="108" cy="72" rx="4.2" ry="3"/></g>
    </>}
    {index === 2 && <>
      <Palm x={2} y={89} scale={.68}/>
      <Palm x={165} y={91} scale={.72} flip/>
      <path d="M67 86L97 86L129 144H33Z" fill={paint('shore')}/>
      <path d="M66 91H98M62 96H102M59 101H105M54 107H110" stroke="#36282a" opacity=".55" strokeWidth="2"/>
      <path d="M38 83H126V89H38Z" fill="#5e3c38"/>
      <path d="M46 49H118V83H46Z" fill={paint('glassPane')}/>
      <circle className="jy-glint" cx="82" cy="70" r="38" fill={paint('glow')}/>
      <path d="M62 79H102V83H62Z" fill="#facb88"/>
      <path d="M42 48H122M46 48V84M118 48V84M64 48V81M100 48V81M82 33V58" stroke="#7c4b3d" strokeWidth="3" strokeLinecap="round"/>
      <path d="M44 48Q48 58 47 69Q51 77 47 84H60L53 70Q65 59 65 48M120 48Q116 58 117 69Q113 77 117 84H104L111 70Q99 59 99 48" fill="#fff0cc" opacity=".92"/>
      <path d="M33 49Q51 37 82 21Q108 35 131 49" fill="#c78a5d"/>
      <path d="M33 49Q53 38 82 21L62 49M99 49L82 21L131 49" fill="#815141"/>
      <path d="M34 49H130L119 52H45Z" fill="#ffd288"/>
      <rect x="75.5" y="57" width="13" height="15" rx="4.5" fill="#fff9cf" stroke="#d48942" strokeWidth="1.6"/>
      <circle cx="82" cy="64" r="3.5" fill="#ffffff"/>
    </>}
    {index === 3 && <>
      <circle cx="71" cy="33" r="36" fill={paint('glow')} opacity=".58"/>
      <path fill="#fff5cc" d="M75 18A15 15 0 1 0 84 41A14 14 0 0 1 75 18"/>
      <path stroke="#ccfff7" opacity=".88" strokeLinecap="round" d="M64 68H78M67 71H82M61 74H75M54 78H78M62 82H79M64 85H74M49 90H72M60 95H77"/>
      <path d="M165 71Q100 79 86 96Q76 114 8 114L0 176H165Z" fill={paint('shore')}/>
      <path d="M165 71Q100 79 86 96Q76 114 8 114" fill="none" stroke="#64f4e4" strokeWidth="5" opacity=".52"/>
      <path d="M165 71Q100 79 86 96Q76 114 8 114" fill="none" stroke="#e4fffb" strokeWidth="1.6"/>
      <Palm x={160} y={84} scale={.74} flip/>
      <g fill="#454a5c" opacity=".6" transform="rotate(28 110 93)">
        {Array.from({length: 7},(_,i)=><ellipse key={i} cx={126-i*5} cy={74 + i * 6 + (i%2)*3} rx={1+i*.1} ry={1.6+i*.22}/>)}
      </g>
    </>}
  </svg>
}

// Unified 3D clay/glass icon artwork (consistent top-left key light, specular highlights, soft AO, no harsh dark strokes).
function CharmArt({number}) {
  const uid = useId().replace(/:/g, '')
  const g = k => `url(#${uid}${k})`
  return <>
    <defs>
      <radialGradient id={uid+'gold'} cx=".28" cy=".22" r=".86"><stop stopColor="#fff9d6"/><stop offset=".42" stopColor="#ffd478"/><stop offset=".85" stopColor="#e58e42"/><stop offset="1" stopColor="#a8562b"/></radialGradient>
      <radialGradient id={uid+'teal'} cx=".28" cy=".22" r=".88"><stop stopColor="#d9fff8"/><stop offset=".38" stopColor="#6be8d9"/><stop offset=".82" stopColor="#208e99"/><stop offset="1" stopColor="#104966"/></radialGradient>
      <radialGradient id={uid+'coral'} cx=".28" cy=".22" r=".88"><stop stopColor="#ffe5d9"/><stop offset=".4" stopColor="#ff9a76"/><stop offset=".85" stopColor="#df5858"/><stop offset="1" stopColor="#8c2d45"/></radialGradient>
      <radialGradient id={uid+'cream'} cx=".3" cy=".22" r=".88"><stop stopColor="#ffffff"/><stop offset=".55" stopColor="#fff2d2"/><stop offset="1" stopColor="#d8b98a"/></radialGradient>
      <radialGradient id={uid+'night'} cx=".3" cy=".24" r=".88"><stop stopColor="#4f6ca8"/><stop offset=".55" stopColor="#243a69"/><stop offset="1" stopColor="#111d3a"/></radialGradient>
      <radialGradient id={uid+'fur'} cx=".3" cy=".24" r=".88"><stop stopColor="#ffe7aa"/><stop offset=".48" stopColor="#f8a75b"/><stop offset="1" stopColor="#c45935"/></radialGradient>
    </defs>
    {number === 0 && <g transform="rotate(-11 40 40)">
      <circle cx="36" cy="43" r="27" fill={g('night')}/>
      <circle cx="36" cy="43" r="25" fill="none" stroke="#85f3e5" strokeOpacity=".45" strokeWidth="1.4"/>
      <circle cx="36" cy="43" r="20" fill="none" stroke="#6d8cc2" strokeOpacity=".45" strokeWidth="4.5" strokeDasharray="28 32"/>
      <circle cx="36" cy="43" r="15" fill="none" stroke="#99b6e6" strokeOpacity=".35" strokeWidth="1"/>
      <circle cx="36" cy="43" r="10.5" fill={g('coral')}/>
      <circle cx="36" cy="43" r="5" fill="#fff7da"/>
      <circle cx="36" cy="43" r="2.2" fill="#16233b"/>
      <path d="M20 27 A20 20 0 0 1 43 22" fill="none" stroke="#ffffff" strokeOpacity=".4" strokeWidth="2.5" strokeLinecap="round"/>
      <path fill={g('gold')} d="M48 37V13L73 9V34H68V19L53 21V38Z"/>
      <path d="M50 14.5L71 11" stroke="#fff9d9" strokeWidth="1.8" strokeLinecap="round"/>
      <ellipse cx="46" cy="38" rx="6.8" ry="4.8" fill={g('gold')}/>
      <ellipse cx="67" cy="35" rx="6.8" ry="4.8" fill={g('gold')}/>
    </g>}
    {number === 1 && <g transform="rotate(-8 40 40)">
      <path d="M13 25Q40 10 67 25L40 41Z" fill={g('cream')}/>
      <path d="M13 25L40 41V71L13 55Z" fill={g('coral')}/>
      <path d="M40 41L67 25V55L40 71Z" fill={g('teal')}/>
      <path d="M14 25L40 41L66 25M40 41V70" fill="none" stroke="#ffffff" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round"/>
      <ellipse cx="40" cy="25.5" rx="5.2" ry="3" fill="#df5d49"/>
      <g fill="#fff8dd">
        <ellipse cx="21" cy="38" rx="3.2" ry="3.8"/><ellipse cx="32" cy="56" rx="3.2" ry="3.8"/>
        <ellipse cx="59" cy="37" rx="3.2" ry="3.8"/><ellipse cx="47" cy="45" rx="3.2" ry="3.8"/>
        <ellipse cx="59" cy="51" rx="3.2" ry="3.8"/><ellipse cx="47" cy="59" rx="3.2" ry="3.8"/>
      </g>
    </g>}
    {number === 2 && <>
      <circle cx="39" cy="41" r="31" fill="none" stroke="#f7cf86" strokeOpacity=".45" strokeDasharray="2 3.5" strokeWidth="1.2"/>
      <circle cx="39" cy="41" r="27" fill={g('night')} stroke="#ffd995" strokeOpacity=".6" strokeWidth="1.4"/>
      <path d="M37 19A22 22 0 1 0 59 47Q40 54 37 19" fill={g('gold')}/>
      <path d="M37 19A22 22 0 0 0 17 41A22 22 0 0 0 39 63Q21 58 22 40Q23 25 37 19" fill="#fff7d4" opacity=".9"/>
      <Star x={52} y={32} size={2} color="#fff7d6"/><Star x={69} y={16} size={1.3}/><Star x={32} y={49} size={.8} color="#f3aa6b"/>
    </>}
    {number === 3 && <g transform="rotate(-10 40 40)">
      <path d="M23 32Q1 21 20 14T57 24T70 28" fill="none" stroke={g('coral')} strokeWidth="3.2" strokeLinecap="round"/>
      <rect x="8" y="23" width="64" height="43" rx="10" fill={g('cream')}/>
      <rect x="8" y="33" width="64" height="26" fill={g('teal')}/>
      <rect x="15" y="19" width="11" height="5" rx="2.5" fill={g('gold')}/>
      <rect x="52" y="27" width="11" height="6" rx="2.5" fill="#133349"/>
      <circle cx="37" cy="46" r="17.5" fill={g('night')} stroke="#ffe49e" strokeWidth="2.6"/>
      <circle cx="37" cy="46" r="11.5" fill={g('teal')}/>
      <circle cx="37" cy="46" r="6" fill="#0d233a"/>
      <path d="M30 43Q32 37 38 38" stroke="#e4ffff" strokeWidth="2.6" strokeLinecap="round" fill="none"/>
      <circle cx="61" cy="41" r="3" fill="#ffd27a"/>
    </g>}
    {number === 4 && <>
      <path d="M15 36Q9 4 21 14L34 24Q41 22 47 24L61 14Q71 5 65 36Q80 66 40 68Q0 66 15 36" fill={g('fur')}/>
      <path d="M18 30L17 18L27 26M61 30L62 18L52 26" fill="#e67e6a"/>
      <path d="M18 58Q23 49 31 49Q37 47 40 36Q45 48 49 49Q59 50 63 58C58 69 22 72 18 58" fill="#fff4d8"/>
      <path d="M34 23L35 29M41 23V30M47 24L46 29" stroke="#bf663c" strokeWidth="2.6" strokeLinecap="round"/>
      <ellipse cx="24" cy="50" rx="4.2" ry="2.5" fill="#ff9f8e" opacity=".62"/>
      <ellipse cx="56" cy="50" rx="4.2" ry="2.5" fill="#ff9f8e" opacity=".62"/>
      <g stroke="#3f2428" fill="none" strokeLinecap="round" strokeWidth="2.5">
        <path d="M22 44Q27 39 31 44M48 44Q53 39 57 44M40 51Q36 57 33 53M40 51Q44 57 47 53"/>
        <path d="M23 51L10 48M23 54L9 56M57 51L70 48M57 54L71 56" strokeWidth="1.4" opacity=".65"/>
      </g>
      <path d="M36 48Q40 46 44 48L40 52" fill="#99493b"/>
    </>}
    {number === 5 && <g transform="rotate(6 40 40)">
      <rect x="11" y="26" width="58" height="42" rx="6" fill={g('teal')}/>
      <path d="M11 26H69V36H11Z" fill={g('cream')}/>
      <path d="M12 36L19 26H27L20 36M29 36L36 26H44L37 36M46 36L53 26H61L54 36" fill="#1e2f4b"/>
      <g transform="rotate(-16 11 26)"><rect x="11" y="16" width="58" height="10" rx="3" fill={g('cream')}/>
        <path d="M12 16L19 26H27L20 16M29 16L36 26H44L37 16M46 16L53 26H61L54 16" fill="#1e2f4b"/></g>
      <path d="M20 43Q29 40 40 46Q50 40 60 43V59Q50 56 40 62Q30 56 20 59Z" fill="#fff2cf"/>
      <path d="M40 46V61" stroke="#cf844b" strokeWidth="1.8"/>
      <path d="M46 44V54L49 51L52 54V42" fill={g('coral')}/>
    </g>}
    {number === 6 && <>
      <ellipse cx="37" cy="62" rx="31" ry="7" fill="#c9894b"/><ellipse cx="37" cy="60" rx="28" ry="5" fill={g('gold')}/>
      <path d="M52 34Q75 25 69 43Q64 55 48 54" fill="none" stroke={g('cream')} strokeWidth="5.5" strokeLinecap="round"/>
      <path d="M11 30Q11 58 29 62H43Q60 57 60 30" fill={g('cream')}/>
      <path d="M13 41Q36 50 58 41L56 48Q34 57 15 48" fill={g('teal')}/>
      <ellipse cx="35.5" cy="31" rx="24.5" ry="7" fill="#6f3b2e" stroke="#fff7df" strokeWidth="2.2"/>
      <path d="M34 33Q23 29 29 28Q33 27 35 30Q39 26 42 28Q46 31 34 33" fill="#ffdf9b"/>
      <path d="M31 20Q24 16 31 10M40 19Q35 12 42 7" stroke="#e9f3f2" strokeOpacity=".75" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </>}
    {number === 7 && <>
      <circle cx="48" cy="28" r="18" fill={g('gold')}/>
      <path d="M4 59L25 21L50 59Z" fill={g('teal')}/>
      <path d="M24 23L25 59H50" fill="#174d61" opacity=".55"/>
      <path d="M61 28L31 63H77Z" fill={g('teal')}/>
      <path d="M61 28L57 64H77Z" fill="#133d4f" opacity=".58"/>
      <path d="M17 35L25 21L36 38L27 34L24 39L21 33M51 40L61 28L67 41L61 37L58 42L56 38" fill="#fff9e2"/>
      <path d="M12 63L35 37L56 63" fill={g('gold')}/>
      <path d="M34 37L24 63H44Z" fill="#4f2e2b"/>
      <path d="M34 37L45 63H56Z" fill={g('coral')}/>
      <path d="M34 37V25L46 30L34 34" fill="#ff925c"/>
    </>}
    {number === 8 && <g transform="rotate(29 40 40)">
      <rect x="35" y="4" width="10" height="16" rx="4" fill="#b47144"/>
      <path d="M33 9H47M33 14H47" stroke="#ffe7ad" strokeWidth="2.8" strokeLinecap="round"/>
      <path d="M40 37C27 33 23 39 25 48C27 53 18 54 20 63Q21 76 40 76Q59 76 60 63C62 54 53 53 55 48C57 39 53 33 40 37" fill={g('gold')}/>
      <path d="M27 52Q24 66 36 72" fill="none" stroke="#fff8d6" strokeOpacity=".5" strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M40 17V50" stroke="#5b3428" strokeWidth="7.5" strokeLinecap="round"/>
      <circle cx="40" cy="51" r="8" fill="#46292a" stroke="#ffe1a0" strokeWidth="1.8"/>
      <path d="M33 65H47" stroke="#46292a" strokeWidth="3.8" strokeLinecap="round"/>
      <path d="M39 16V65M41 16V65" stroke="#fff4cb" strokeWidth=".6"/>
    </g>}
    {number === 9 && <>
      <path d="M53 34Q75 24 70 47Q68 57 55 60" stroke={g('gold')} strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M31 38Q19 38 6 19Q10 52 29 54L22 65Q42 73 61 65Q63 52 54 44L54 25H31Z" fill={g('gold')}/>
      <path d="M35 35V45Q27 56 32 65H40L41 32" fill="#ffe7a8" opacity=".82"/>
      <path d="M22 60Q42 66 60 60V66Q41 72 22 65ZM30 34H55V39H30Z" fill="#9c562c"/>
      <path d="M24 28Q30 13 42 13Q55 14 61 28Z" fill={g('gold')}/>
      <circle cx="42" cy="10" r="4.8" fill={g('gold')}/>
    </>}
    {number === 10 && <>
      <path d="M14 44L10 9L33 23L40 22L47 23L70 9L66 44L76 52L40 71L4 52Z" fill={g('fur')}/>
      <path d="M17 32L15 18L26 26M63 32L65 18L54 26" fill="#994338"/>
      <path d="M6 52Q23 40 40 60Q57 40 74 52L40 71Z" fill="#fff4d6"/>
      <path d="M21 44Q26 37 31 44M49 44Q54 37 59 44" stroke="#482829" strokeWidth="3.2" strokeLinecap="round" fill="none"/>
      <path d="M34 56Q40 54 46 56Q40 66 34 56" fill="#46292a"/>
    </>}
    {number === 11 && <g transform="rotate(-9 40 40)">
      <path d="M8 42Q8 19 23 19H57Q72 19 72 42Q81 78 61 61L51 50H29L19 61Q-1 78 8 42" fill="#cfb095"/>
      <path d="M8 41Q8 17 23 17H57Q72 17 72 41Q78 69 61 56L51 46H29L19 56Q2 69 8 41" fill={g('cream')}/>
      <path d="M24 26V42M16 34H32" stroke="#225369" strokeWidth="5.8" strokeLinecap="round"/>
      <circle cx="52" cy="37" r="5" fill={g('coral')}/><circle cx="62" cy="30" r="5" fill={g('teal')}/>
    </g>}
  </>
}

export function Charm({number}) {
  return <svg viewBox="0 0 80 80" aria-hidden="true"><CharmArt number={number}/></svg>
}

export function Beacon({mood, lit = true, lightType = 'pulse', luminosity = 72}) {
  const key = useId().replace(/:/g, '')
  const paint = id => `url(#${key}${id})`
  const qualityColor = lightType === 'warm' ? '#FFBE54' : lightType === 'cool' ? '#73C5FF' : '#56DED0'
  const color = lit ? (mood != null ? colors[mood] : qualityColor) : '#748da8'
  const beamOpacity = lit ? Math.max(.42, Math.min(.95, luminosity / 100)) : 0
  return <svg viewBox="0 0 342 206" className={'jy-beacon' + (lit && lightType === 'pulse' ? ' is-pulse' : '')} aria-hidden="true" style={{color}}>
    <defs>
      <radialGradient id={key+'haze'}><stop stopColor="currentColor" stopOpacity=".74"/><stop offset=".45" stopColor="currentColor" stopOpacity=".24"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient>
      <linearGradient id={key+'tower'} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#857882"/><stop offset=".35" stopColor="#fff4db"/><stop offset=".68" stopColor="#ffd7a3"/><stop offset="1" stopColor="#a8684b"/></linearGradient>
      <linearGradient id={key+'stripe'} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#8f3d3e"/><stop offset=".38" stopColor="#ff8863"/><stop offset=".75" stopColor="#e86248"/><stop offset="1" stopColor="#89393c"/></linearGradient>
      <linearGradient id={key+'light'}><stop stopColor="currentColor" stopOpacity=".62"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient>
      <radialGradient id={key+'water'}><stop stopColor="#72f8df" stopOpacity=".62"/><stop offset=".55" stopColor="#2ad2c5" stopOpacity=".22"/><stop offset="1" stopColor="#14738e" stopOpacity="0"/></radialGradient>
      <linearGradient id={key+'rock'} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6a7f96"/><stop offset="1" stopColor="#1c2c47"/></linearGradient>
    </defs>
    <SkyStars wide/>
    <ellipse cx="171" cy="166" rx="170" ry="40" fill={paint('water')} opacity={lit ? 1 : .42}/>
    {lit && <g opacity={beamOpacity}>
      <circle cx="171" cy="53" r={lightType === 'warm' ? 72 : 62} fill={paint('haze')}/>
      <path d={lightType === 'warm' ? 'M183 45L340 -6V88L183 59Z' : 'M183 47L334 4V76L183 57Z'} fill={paint('light')} className="jy-sweep"/>
      <path d={lightType === 'warm' ? 'M183 48L340 0V88L183 57Z' : 'M183 50L340 9V78L183 55Z'} fill={paint('light')} transform="translate(342 98) scale(-1)" opacity={lightType === 'cool' ? .62 : .45}/>
      {lightType === 'pulse' && <>
        <circle cx="171" cy="51" r="24" fill="none" stroke="currentColor" strokeOpacity=".42" strokeWidth="1.2" strokeDasharray="4 4"/>
        <circle cx="171" cy="51" r="40" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="1" strokeDasharray="3 6"/>
      </>}
    </g>}
    <g fill="none" strokeLinecap="round" stroke="#9dfff0">
      <ellipse cx="171" cy="161" rx="110" ry="19" strokeDasharray="37 7 17 10 61 3" opacity=".45"/>
      <ellipse cx="171" cy="160" rx="92" ry="14" strokeDasharray="13 2 25 8" opacity=".72"/>
      {Array.from({length: 25}, (_, i) => <path key={i} opacity={.22 + (i%4)*.12} d={`M${26 + (i*23.3)%275} ${143 + (i*i*9.7)%48}h${i%10 + 4}`}/>)}
    </g>
    <path d="M72 160Q102 135 128 134Q145 120 172 122Q208 124 240 140L271 161Q220 176 140 174Z" fill="#1e2d48"/>
    <path d="M111 140Q138 125 170 124Q205 124 238 142Q207 159 164 154Z" fill="#467c79"/>
    <path d="M120 139Q150 128 198 131L229 141Q194 151 155 146Z" fill="#f3c87e"/>
    <Palm x={110} y={146} scale={.68} />
    <Palm x={235} y={145} scale={.55} flip/>
    <path d="M101 155Q84 138 84 130Q92 128 98 140Q98 119 110 118Q116 127 109 138Q129 122 129 135L111 152M237 157Q217 148 219 132Q232 134 236 144Q240 126 252 127Q255 141 237 157" fill="#23897c"/>
    <path d="M115 152Q99 133 98 143Q104 156 118 154Q146 133 123 141ZM214 147Q221 130 209 127Q204 132 214 147Q231 135 239 144Z" fill="#6cc799"/>
    <path d="M159 65H183L195 139Q177 147 147 139Z" fill={paint('tower')}/>
    <path d="M157 79Q172 82 186 79L189 96Q172 101 154 96M151 113Q173 119 191 113L193 128Q171 134 149 128Z" fill={paint('stripe')}/>
    <path d="M173 142V128A5.5 5.5 0 0 1 184 128V141Z" fill="#462b34"/>
    <circle cx="171" cy="106" r="2.6" fill="currentColor" stroke="#5c3633" strokeWidth="1.5"/>
    <circle cx="171" cy="86" r="2.6" fill="currentColor" stroke="#5c3633" strokeWidth="1.5"/>
    <path d="M148 60Q171 64 194 60L184 70Q171 73 158 70Z" fill="#61373d"/>
    <rect x="159" y="39" width="24" height="22" rx="3" fill={lit ? 'currentColor' : '#1b3152'}/>
    <path d="M149 39Q171 21 193 39Z" fill={paint('stripe')}/>
    <path d="M171 24V18M151 40H191M149 60Q171 64 193 60M150 61V54Q171 58 192 54V61M165 40V61M177 40V61" stroke="#573339" fill="none" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="171" cy="16" r="3.2" fill="#ffd983"/>
    {lit && <>
      <circle className="jy-glint" cx="171" cy="51" r="35" fill={paint('haze')}/>
      <circle cx="171" cy="51" r="5.5" fill="#fffde4"/>
    </>}
    <path d="M77 158Q97 143 121 150L128 161Q152 149 176 157Q200 146 216 151Q242 142 264 161Q222 167 166 174Z" fill={paint('rock')}/>
    <path d="M81 157Q97 145 118 150L105 159ZM125 161Q148 150 151 151L144 162ZM197 152Q209 144 227 148L220 156ZM243 144L254 152L245 159Z" fill="#a28f7b" opacity=".7"/>
    <path d="M79 162Q120 172 149 171M244 165L204 171" stroke="#a6fff0" fill="none" strokeWidth="2" strokeLinecap="round"/>
    <ellipse cx="171" cy="182" rx="55" ry="11" fill={paint('haze')} opacity={lit ? '.55' : '.16'}/>
    <path d="M148 175H194M160 179H185M166 184H178M169 189H180" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".75"/>
    <Star x={86} y={167} size={1.1}/><Star x={223} y={178} size={.83}/>
  </svg>
}

function Checkbox({active}) {
  return <span aria-hidden="true" className="jy-tick">{active && <Check size={13} strokeWidth={3}/>}</span>
}

function ChooseShore({me, update}) {
  return <>
    <p className="jy-note">夜航船靠近一片荧光海湾，远处传来不同的声音，</p>
    <h1>你会把船划向哪里？</h1>
    <div className="jy-shores">
      {shores.map(([name, sub], index) => <button key={name} onClick={() => update({social:index})} aria-pressed={me.social === index}>
        <Shore index={index}/>
        <Checkbox active={me.social === index}/>
        <span className="jy-caption"><b>{name}</b><small>{sub}</small></span>
      </button>)}
    </div>
    <div className="jy-fortune" aria-live="polite">
      {me.social != null && <span key={me.social}>海岛人格 <b>·</b> {me.persona}</span>}
    </div>
  </>
}

function ChooseCharms({me, update, notify}) {
  const choices = me.interests
  function toggle(index) {
    if (choices.includes(index)) update({interests:choices.filter(i => i !== index)})
    else if (choices.length < 3) update({interests:[...choices, index]})
    else notify('码头已挂满，取下一件就能更换')
  }
  return <>
    <h1>想在码头挂上哪些信物？</h1>
    <p className="jy-note">选 3 件代表你的信物，遇见同好</p>
    <div className="jy-rope" aria-hidden="true">
      <svg viewBox="0 0 342 93" preserveAspectRatio="none">
        <path d="M0 6Q171 49 342 6" fill="none" stroke="#98765c" strokeWidth="2"/>
        <path d="M0 5Q171 48 342 5" fill="none" stroke="#f9d393" strokeWidth="1.2" strokeDasharray="4 2"/>
        <Star x={31} y={33} size={.85}/><Star x={314} y={48} size={1.25}/>
        <Star x={216} y={16} size={.6}/><Star x={56} y={11} size={.63}/>
      </svg>
      {[0, 1, 2].map(i => <span key={i} className={choices[i] != null ? 'jy-hung' : ''}>
        {choices[i] != null && <Charm key={choices[i]} number={choices[i]}/>}
      </span>)}
    </div>
    <div className="jy-charms">
      {interests.map((name, i) => <button key={name} onClick={() => toggle(i)} aria-pressed={choices.includes(i)}>
        <Charm number={i}/><span>{name}</span>
        {choices.includes(i) && <Checkbox active/>}
      </button>)}
    </div>
    <div className="jy-fortune" aria-live="polite">已选择 {choices.length} / 3</div>
  </>
}

function ChooseTide({me, update}) {
  return <>
    <h1>今晚，点亮哪盏灯？</h1>
    <p className="jy-note">选一种灯塔心情色，让同频的旅人找到你</p>
    <Beacon mood={me.mood}/>
    <div className="jy-tides">
      {tides.map(([name, label], i) => <button key={name} aria-pressed={me.mood === i}
        onClick={() => update({mood:i})} style={{'--tide':colors[i]}}>
        <span aria-hidden="true" className="jy-pearl"/>
        <strong>{label}</strong><small className="ms-auto">{name}</small><Checkbox active={me.mood === i}/>
      </button>)}
    </div>
  </>
}

const features = [
  ['gender', '形象', ['女', '男']],
  ['style', '面容', ['自然', '柔和', '棱角']],
  ['skin', '肤色', ['浅杏色', '暖蜜色', '小麦色', '深棕色']],
  ['outfit', '服饰', ['亚麻度假衬衫', '宽松长袍', '山系夹克']],
  ['hat', '头饰', ['草帽', '棒球帽', 'Hijab 轻纱', '无']],
  ['item', '信物', keepsakes],
]

function Workshop({me, update, customize}) {
  const color = colors[me.mood] || colors[0]
  return <>
    <h1>{me.title}</h1>
    <div className="jy-rank">{me.persona} · 同频磁场已校准</div>
    <div className="jy-island">
      <Island look={me.look} variant={me.social} mood={color} decor={me.decor} className="jy-preview"/>
      <button className="hy-open" onClick={customize}><ScanFace size={16}/>精细捏脸</button>
    </div>
    <div className="jy-wardrobe">
      {features.map(([key, label, options]) => <div key={key} className={'jy-row jy-'+key} role="group" aria-label={label}>
        <span>{label}</span>
        {options.map((option, i) => {
          const value = key === 'gender' ? option : i
          const selected = (me.look[key]??0) === value
          return <button key={option} aria-pressed={selected} aria-label={option}
            onClick={() => update({look:quickChange(me.look,{[key]:value})})}>
            {key === 'item' && <Charm number={i+8}/>}
            {key === 'skin' ? <span style={{backgroundColor:skinColors[i]}}>{selected && <Check size={16} strokeWidth={2.75} color={i < 2 ? '#692f1d' : '#fff4e2'}/>}</span> : option}
          </button>
        })}
      </div>)}
    </div>
  </>
}

const screens = [null, ChooseShore, ChooseCharms, ChooseTide, Workshop]
const steps = ['', '社交偏好', '兴趣信物', '情绪潮汐']
export function Journey({page, customize, me, update, next, notify}) {
  const Screen = screens[page]
  const ready = [null, me.social != null, me.interests.length === 3, me.mood != null, true][page]
  const button = page === 4 ? '形象完成 · 停靠我的专属岛屿' : page === 3 ? '生成我的小岛' : '继续航行'
  return <section key={page} className={'jy-screen jy-page-' + page + ' flex-1 min-h-0 overflow-y-auto'}>
    <div className="jy-page">
      {page < 4 && <div className="jy-progress">
        <span>迷雾航行</span><b dir="ltr">0{page} / 03</b>
        <span className="sr-only">{steps[page]}</span>
      </div>}
      <Screen customize={customize} me={me} update={update} notify={notify}/>
      <button className="primary" disabled={!ready} onClick={() => next()}>
        {button}<ArrowRight size={19} strokeWidth={2} className="rtl:rotate-180"/>
      </button>
    </div>
  </section>
}
