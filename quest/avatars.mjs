// Original 16-pixel campsite characters. Each row is a stripe on the grid.
const dark='#251e36';
const shapes=[
['#ff9551','#c74c36','..##......##.. .#aa#....#aa#. .#aha####aha#. .#aaaaaaaaaa#. #ahhaaaaaaaab# #aafffffffaab# #aff#ffff#ffb# #aff#ffff#ffb# #aofff##fffoa# .#afffffffab#. ..##rrrrrr##.. .#aarrraffba#. .#abarffffba#. ..#bbffffbb#.. ..#bb####bb#.. ..###....###..'],
['#84db9b','#328569','...##....##... ..#aa#..#aa#.. .#affa##affa#. .#af#a##af#a#. .#aaaaaaaaaa#. #ahhaaaaaaaab# #aaaa#ff#aaab# #aoaaaaaaaaoa# .#affffffffb#. ..##ffffff##.. .#bbrrrrrrbb#. #aabrffffrbba# #abaffffffabb# .##bffffffb##. ..#bb####bb#.. ..###....###..'],
['#fff7da','#d9b8cf','..##.....##... .#fa#...#fa#.. .#fo#...#fo#.. .#fo#...#fo#.. .#ff#####ff#.. .#fffffffff##. #fffffffffabb# #aff#ffff#ffb# #aff#ffff#ffb# #fofff##fffoa# .#ffffffffbb#. ..##rrrrrr##.. .#farffffrfa#. .#bbffffffbb#. ..#bb####bb#.. ..###....###..'],
['#b7a7ff','#6f64b0','.....####..... ...##aaaa##... ..#ahhaaaaa#.. .#ahaaaaaaab#. .#aaaaaaaabb#. .############. #af########fb# #af#fh##fh#fb# #af########fb# .#aaffffffbb#. ..##rrrrrr##.. .#abrrffffba#. .#abaffffaba#. ..#baaaaabb#.. ..#bb####bb#.. ..###....###..'],
['#ffda54','#d78d28','....##..##.... .....#aa#..... ....#aaaa#.... ..##aaaaaa##.. .#ahhaaaaaab#. #ahaaaaaaaabb# #aaa#aaaa#aab# #aaa#aaaa#aab# #aoaaooooaoab# .#aaaaaaaaab#. ..##rrrrrr##.. .#abrrffffba#. .#bbaffffabb#. ..#baaaaabb#.. ..#bb####bb#.. ..###....###..'],
['#86d7e9','#477996','.............. ..###....###.. .#aaa####aaa#. .#aahaaaaaab#. .#ahhaaaaaab#. #aaaaaaaaaaab# #aaa#aaaa#aab# #aaa#aaaa#aab# #aofffffffoab# .#afff##fffb#. ..##rrrrrr##.. .#abrrffffba#. .#bbaffffabb#. ..#baaaaabb#.. ..#bb####bb#.. ..###....###..'],
['#ffa2bf','#b6507c','......##...... .....#aa#..... ....#ahaa#.... ..##ahaaaa##.. .#ahhaaaaaab#. #aaaaaaaaaaab# #aaa#aaaa#aab# #aaa#aaaa#aab# #aofffffffoab# .#afff##fffb#. ..##rrrrrr##.. .#abrrffffba#. .#bbaffffabb#. ..#baaaaabb#.. ..#bb####bb#.. ..###....###..'],
['#ffb263','#884b46','...#......#... ..#a#....#a#.. ..#aa####aa#.. .#aaaaaaaabb#. .#aaaaaaaabb#. #aaaffffffaab# #aff#ffff#ffb# #aff#ffff#ffb# #aofff##fffoa# .#afffffffab#. ..##rrrrrr##.. .#aarrraffba#. .#abarffffba#. ..#bbffffbb#.. ..#bb####bb#.. ..###....###..']
];
export function avatar(i){
 const [a,b,map]=shapes[i], colors={'#':dark,a,b,h:'#fff0bb',f:'#fff8e7',o:'#ff805d',r:['#66e8d1','#ffe658','#ff7650','#5ee1ce'][i%4]};
 let pieces='';
 map.split(' ').forEach((row,y)=>{for(let x=0;x<row.length;){
 const k=row[x],start=x++;while(row[x]===k)x++;
 if(colors[k])pieces+='<rect x="'+start+'" y="'+y+'" width="'+(x-start)+'" height="1" fill="'+colors[k]+'"/>';
 }});
 return '<svg aria-hidden="true" viewBox="0 0 14 16" shape-rendering="crispEdges">'+pieces+'</svg>';
}
