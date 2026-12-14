'use strict';

const face = (x,y) => `<g transform="translate(${x} ${y})" fill="#542947" stroke="none">
<ellipse cx="-10" cy="0" rx="2.7" ry="4"/><ellipse cx="10" cy="0" rx="2.7" ry="4"/>
<path d="M-4 3Q0 9 4 3" stroke="#542947" stroke-width="2.6" fill="none"/>
<g fill="#ff8397"><ellipse cx="-16" cy="5" rx="4.3" ry="2.7"/><ellipse cx="16" cy="5" rx="4.3" ry="2.7"/></g></g>`;
const cherry = (x,y) => `<g transform="translate(${x} ${y})"><path d="M1 0Q-1-12 10-16" fill="none" stroke="#7d492b"/><circle r="9" fill="url(#red)"/><path d="M-5-2q1-4 5-4" stroke="white" fill="none"/></g>`;
const shine = (x,y) => `<path d="M${x} ${y}q2-6 9-7" fill="none" stroke="#fff" stroke-opacity=".88" stroke-width="5"/>`;

const designs = [
 ['クリームソーダ', `<path d="M54 57V89M38 92H70" stroke-width="8"/><path d="M54 56V89M38 92H70" stroke="#fef4ff" stroke-width="4"/>
 <path d="M64 55L79 18H88" stroke-width="8" fill="none"/><path d="M64 55L79 18H88" stroke="#fc7e9c" stroke-width="4" fill="none"/>
 <path d="M23 38H83L72 70Q68 80 53 80T34 70Z" fill="url(#mint)"/>
 <path d="M29 43L37 69" stroke="white" stroke-width="4" opacity=".7"/>
 <path d="M23 41Q18 33 29 31Q31 12 52 15Q69 14 73 33Q84 31 83 41Q78 48 69 43Q66 57 58 44Q48 49 42 44Q38 51 32 44Z" fill="url(#cream)"/>
 ${cherry(38,21)}${face(54,61)}<g fill="white" stroke="none"><circle cx="40" cy="51" r="2"/><circle cx="67" cy="71" r="2"/></g>`],
 ['プリン', `<ellipse cx="54" cy="81" rx="42" ry="14" fill="url(#blue)"/><path d="M18 75L27 36H81L90 75Q87 87 54 87T18 75Z" fill="url(#yellow)"/>
 <path d="M25 43Q22 25 54 25T83 43L74 45Q69 61 64 46Q47 51 42 45Q38 55 32 44Z" fill="url(#brown)"/>
 <path d="M36 32Q29 23 44 22Q50 12 62 22Q77 24 72 32Q58 39 36 32Z" fill="url(#cream)"/>${cherry(60,19)}${shine(28,57)}${face(54,64)}`],
 ['いちごハート', `<path d="M54 94Q-3 53 12 27Q33 2 54 32Q75 2 96 27Q111 53 54 94Z" fill="url(#pink)"/>${shine(22,34)}${face(54,53)}
 <path d="M83 21Q83 32 72 32Q83 32 83 43Q83 32 94 32Q83 32 83 21Z" fill="white" stroke="none"/>`],
 ['白うさぎ', `<path d="M24 47C1-7 43-10 46 39H62C65-10 107-7 84 47Q104 67 86 85Q76 96 54 96T22 85Q4 67 24 47Z" fill="url(#cream)"/>
 <path d="M29 18Q27 28 34 37M79 18Q81 28 74 37" stroke="#ffa4af" stroke-width="7" fill="none"/>
 ${face(54,66)}<path d="M73 40Q52 25 55 47Q52 69 73 51Q93 64 90 43Q89 26 73 40Z" fill="url(#pink)"/><circle cx="73" cy="45" r="6" fill="url(#red)"/>`],
 ['星のキャンディ', `<path d="M54 73L71 98" stroke-width="9"/><path d="M54 73L71 98" stroke="#fff3ec" stroke-width="4"/>
 <path d="M44 17Q54-2 64 17L70 29L89 32Q104 35 91 49L78 61L81 76Q82 92 68 84L54 77L40 84Q26 92 27 76L30 61L17 49Q4 35 19 32L38 29Z" fill="url(#yellow)"/>${shine(47,24)}${face(54,50)}`],
 ['さくらんぼ', `<path fill="none" stroke="#724128" stroke-width="5" d="M30 65Q33 38 66 12L58 22L76 58"/><path d="M56 21Q25 1 15 24Q43 37 56 21Z" fill="url(#mint)"/>
 <circle cx="32" cy="69" r="23" fill="url(#red)"/><circle cx="76" cy="65" r="23" fill="url(#red)"/>${shine(18,61)}${shine(63,57)}
 <g transform="translate(32 71) scale(.77)">${face(0,0)}</g><g transform="translate(76 67) scale(.77)">${face(0,0)}</g>`],
 ['しろくま', `<circle cx="27" cy="31" r="17" fill="url(#blue)"/><circle cx="81" cy="31" r="17" fill="url(#blue)"/>
 <circle cx="27" cy="31" r="8" fill="url(#pink)"/><circle cx="81" cy="31" r="8" fill="url(#pink)"/>
 <path d="M13 63C12 10 96 10 95 63C98 104 10 104 13 63Z" fill="url(#blue)"/>${shine(28,43)}
 <ellipse cx="54" cy="66" rx="17" ry="13" fill="#fff8ef" stroke="none"/>${face(54,56)}`],
 ['ドーナツ', `<path fill="url(#brown)" fill-rule="evenodd" d="M12 56a42 40 0 1 0 84 0a42 40 0 1 0-84 0M41 56a13 13 0 1 0 26 0a13 13 0 1 0-26 0"/>
 <path fill="url(#pink)" fill-rule="evenodd" d="M12 55C7-4 99-4 96 55Q93 76 78 64Q70 83 53 72Q34 86 27 66Q12 76 12 55M41 52a13 12 0 1 0 26 0a13 12 0 1 0-26 0"/>
 <g stroke-width="5"><path d="M27 42l5 4m22-21 4 4m19 11 5-3" stroke="#fffc98"/><path d="M39 28l-4 3m43 20-3 4M28 54l-2 4" stroke="#7df9f7"/></g>`],
 ['にじ', `<path d="M22 70C22 8 86 8 86 70" fill="none" stroke-width="32"/><path d="M22 70C22 8 86 8 86 70" fill="none" stroke="#ff77a3" stroke-width="26"/>
 <path d="M26 70C26 17 82 17 82 70" fill="none" stroke="#ffdc75" stroke-width="17"/>
 <path d="M31 70C31 27 77 27 77 70" fill="none" stroke="#7be4db" stroke-width="8"/>
 <path d="M13 86Q1 84 9 70Q10 54 25 61Q41 55 41 70Q51 87 30 87Z M95 86Q107 84 99 70Q98 54 83 61Q67 55 67 70Q57 87 78 87Z" fill="url(#cream)"/>`],
 ['いちごショート', `<path d="M14 37L67 13L92 40V79L63 93L14 81Z" fill="url(#cream)"/><path d="M14 59L63 70L92 55V65L63 81L14 69Z" fill="url(#pink)"/>
 <path d="M14 37L63 50L92 40M63 50V93" fill="none"/>
 <path d="M41 39Q28 21 49 14Q68 2 73 24Q69 40 41 39Z" fill="url(#red)"/>${shine(44,28)}
 <path d="M60 15L63 5L69 11L80 8L72 23Z" fill="url(#mint)"/>`],
 ['ほっとミルク', `<path d="M75 40C102 23 108 81 74 71" stroke-width="13" fill="none"/><path d="M75 40C102 23 108 81 74 71" stroke="#ffc7eb" stroke-width="7" fill="none"/>
 <ellipse cx="49" cy="84" rx="41" ry="10" fill="url(#pink)"/><path d="M14 35H84L78 71Q67 94 49 85Q31 94 20 71Z" fill="url(#pink)"/>
 <ellipse cx="49" cy="35" rx="35" ry="10" fill="url(#cream)"/>${face(49,61)}
 <path d="M38 19Q27 15 38 7M55 19Q44 15 55 7" stroke="#ae7c75" fill="none" stroke-width="4"/>`],
 ['リボン', `<path d="M50 55L27 86L39 83L44 95L58 58L76 94L81 82L94 85L66 45Z" fill="url(#red)"/>
 <path d="M49 37Q4-10 10 49Q4 93 48 60H60Q104 93 98 49Q104-10 59 37Z" fill="url(#pink)"/>
 <path d="M27 38L49 48L25 55M81 38L59 48L83 55" stroke="#c82a6d" fill="none"/><rect x="41" y="34" width="26" height="29" rx="10" fill="url(#pink)"/>${shine(18,32)}${shine(47,44)}`]
];

function graphic(index) {
  const shades = {red:['#ffabb1','#ff3652','#a81549'],pink:['#ffe5f3','#ff87c6','#d93680'],mint:['#d4ffdc','#54edcb','#23988d'],blue:['#fff','#b6eeff','#6d9fdd'],brown:['#f8b557','#c86130','#8a3927'],cream:['#fff','#fff9da','#efbe8d'],yellow:['#fffbc1','#ffe05a','#f49627']};
  const gradients=Object.entries(shades).map(([id,colors]) => `<radialGradient id="${id}" cx=".35" cy=".28" r=".8"><stop stop-color="${colors[0]}"/><stop offset=".6" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></radialGradient>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="324" height="324" viewBox="0 0 108 108"><defs>${gradients}</defs><g stroke="#703446" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${designs[index][1]}</g></svg>`;
}
