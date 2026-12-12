import type { ArtKind } from "@/lib/data/editorial";

// Vector artwork authored for the concept studies; no stock imagery or fictitious client screenshots.
export default function ConceptArt({kind}:{kind:ArtKind}){
 const palettes={commerce:["#c3ae92","#e9dfce","#493a2e"],operations:["#a7aa91","#e1e4d2","#313d31"],documents:["#bba6a0","#eee4dc","#59413d"],industrial:["#a6a9a5","#e4e3db","#3e4945"]};
 const [ground,paper,ink]=palettes[kind];
 return <svg viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" className="concept-art" role="img" aria-label={`Original ${kind} system concept illustration`}>
 <rect width="900" height="620" fill={ground}/>
 <path d="M0 475 900 275V620H0Z" fill={ink} opacity=".11"/>
 <ellipse cx="456" cy="516" rx="310" ry="38" fill={ink} opacity=".15"/>
 {kind==="commerce"?<>
   <g transform="translate(150 78) rotate(-6 260 200)">
    <rect width="560" height="365" rx="10" fill={ink}/><rect x="9" y="9" width="542" height="347" rx="5" fill={paper}/>
    <path d="M9 54H551" stroke={ink} opacity=".4"/><text x="29" y="39" fontSize="17" fontWeight="bold" fill={ink}>OBJECT / STORE</text>
    <rect x="34" y="77" width="240" height="247" fill={ground}/><path d="M88 240 152 111 223 240Z" fill={ink}/><ellipse cx="155" cy="250" rx="75" ry="13" fill={ink} opacity=".18"/>
    <text x="303" y="115" fontSize="12" fill={ink}>COLLECTION / 01</text><text x="303" y="149" fontSize="28" fill={ink}>Made to last.</text><path d="M303 181H506M303 199H475M303 217H495" stroke={ink} opacity=".45" strokeWidth="4"/><rect x="303" y="258" width="192" height="36" fill={ink}/><text x="326" y="281" fontSize="12" fill={paper}>EXPLORE PRODUCT</text>
   </g>
   <g transform="translate(640 252) rotate(9 75 130)"><rect width="145" height="270" rx="16" fill={ink}/><rect x="7" y="7" width="131" height="256" rx="11" fill={paper}/><rect x="20" y="38" width="105" height="125" fill={ground}/><path d="M46 140 73 65 102 140Z" fill={ink}/><rect x="20" y="192" width="105" height="24" fill={ink}/></g>
 </>:kind==="operations"?<>
   <g transform="translate(106 101)"><rect width="680" height="399" rx="8" fill={ink}/><rect x="8" y="8" width="664" height="383" rx="5" fill={paper}/><rect x="8" y="8" width="146" height="383" fill={ink}/><text x="29" y="50" fontSize="16" fill={paper}>OPERATIONS</text>{[0,1,2,3,4].map(i=><path key={i} d={`M30 ${90+i*43}H120`} stroke={paper} strokeWidth="4" opacity={i===0?1:.35}/>)}
   <text x="184" y="52" fontSize="24" fill={ink}>Work in progress</text>
   {[0,1,2].map(i=><g key={i} transform={`translate(${183+i*155} 86)`}><rect width="143" height="273" fill={ground} opacity=".54"/><text x="13" y="28" fontSize="12" fill={ink}>{["TO DO","IN REVIEW","COMPLETE"][i]}</text>{[0,1,2].slice(0,3-i).map(j=><g key={j} transform={`translate(11 ${44+j*70})`}><rect width="121" height="60" fill={paper}/><path d="M12 19H100M12 31H79" stroke={ink} strokeWidth="3" opacity=".5"/><circle cx="100" cy="46" r="5" fill={ink}/></g>)}</g>)}</g>
 </>:kind==="documents"?<>
   {[0,1,2].map(i=><g key={i} transform={`translate(${130+i*218} ${132+i*36}) rotate(${i*7-7} 100 170)`}><rect width="208" height="310" rx="3" fill={paper} stroke={ink} strokeOpacity=".25"/><text x="20" y="37" fontSize="15" fontWeight="bold" fill={ink}>{["01 / INTAKE","02 / EXTRACT","03 / REVIEW"][i]}</text>{[0,1,2,3,4,5].map(j=><g key={j}><rect x="20" y={66+j*31} width={j%2?124:164} height="5" fill={ink} opacity=".28"/>{i===1&&j%2===0&&<rect x="16" y={59+j*31} width="172" height="20" fill="none" stroke="#946c55"/>}</g>)}<rect x="20" y="261" width="168" height="26" fill={i===2?ink:ground}/><text x="31" y="279" fontSize="12" fill={i===2?paper:ink}>{["SOURCE DOCUMENT","EXTRACTED FIELDS","HUMAN APPROVAL"][i]}</text></g>)}
 </>:<>
   <g transform="translate(103 111)"><path d="M0 273 315 132 678 273 363 418Z" fill={paper}/><path d="M0 273 363 418 363 439 0 294Z" fill="#777e75"/><path d="M363 418 678 273 678 294 363 439Z" fill="#535f56"/>
   {[0,1,2].map(i=><g key={i} transform={`translate(${60+i*177} ${150+i*12})`}><path d="M0 0 120 -44 180 -19 60 27Z" fill="#d7d5c8"/><path d="M0 0 60 27 60 137 0 110Z" fill="#67746c"/><path d="M60 27 180 -19 180 91 60 137Z" fill={ink}/>{[0,1,2].map(j=><path key={j} d={`M77 ${46+j*21} 161 ${13+j*21}`} stroke="#b9c6ac" strokeWidth="5"/>)}</g>)}
   <path d="M96 318 262 384 562 257" stroke="#84674f" strokeWidth="5" fill="none" strokeDasharray="12 7"/></g><g transform="translate(493 60)"><rect width="305" height="173" rx="6" fill={ink}/><rect x="7" y="7" width="291" height="159" fill={paper}/><text x="22" y="31" fontSize="13" fill={ink}>CONNECTED OPERATIONS</text><path d="M23 133 58 111 84 119 120 78 152 97 192 52 232 66 280 42" fill="none" stroke="#667c65" strokeWidth="4"/><path d="M23 144H280" stroke={ink} opacity=".4"/></g>
 </>}
 <text x="38" y="42" fontSize="12" fontWeight="bold" letterSpacing="3" fill={ink}>THE AFTER / CONCEPT STUDY</text><text x="38" y="585" fontSize="11" letterSpacing="2" fill={ink}>ILLUSTRATIVE / NOT A CLIENT DEPLOYMENT</text>
 </svg>;
}
