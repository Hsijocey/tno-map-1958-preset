// ==UserScript==
// @name         TNO 事件生成器 · 地图预设插件 (含1958现实世界 & KN 1950)
// @namespace    https://hsijocey.github.io/tno-map-1958-preset
// @version      1.3.0
// @description  在 www.tno-event-maker.help 地图模式添加「地图预设」一键切换按钮（内置1958现实世界、KN 1950 欧洲开局 & TNO 1962原版，支持收藏自定义世界观版图预设）。纯本地浏览器运行，不影响原站。
// @author       Hsijocey
// @match        https://www.tno-event-maker.help/*
// @match        https://tno-event-maker.help/*
// @downloadURL  https://hsijocey.github.io/tno-map-1958-preset/tno-map-presets.user.js
// @updateURL    https://hsijocey.github.io/tno-map-1958-preset/tno-map-presets.user.js
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  const STORAGE_KEY = 'tno_map_presets_custom_v1';
  const BUILTIN_1958 = {"format":"tno-event-maker","version":1,"doc":{"type":"map","title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"header":"generic_news_header","nuke":false,"showMinimize":true,"tooltipFor":-1,"picture":{"fit":"cover","zoom":1,"ox":0,"oy":0,"frame":"frame","filter":"super"},"render":{"pad":0,"bg":""},"export":{"ns":"world_1958","num":1},"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","progress":0.15,"pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"groups":[],"sections":[],"laws":[],"scoped":{"event":{"title":"熊已苏醒","desc":"来自§Y乌拉尔前线§!的报告显示，西俄革命阵线已经发动了新一轮攻势。\n\n将军们向我们保证防线能够守住，但§R伤亡报告§!却说明了另一回事。","options":[{"text":"我们坚守阵地。","tooltip":"","effects":""},{"text":"准备撤离鄂木斯克。","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"super":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"tfr_super":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"map":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]}},"focuses":[],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"map":{"region":"世界","focus":"","highlight":"","lang":"zh","mode":"political","rivers":true,"states":true,"provinces":true,"occBorders":false,"width":2000,"tags":{"add":{"ADE":{"zh":"英属亚丁保护国","en":"Aden Protectorate","c":[138,50,52]},"AEF":{"zh":"法属赤道非洲","en":"French Equatorial Africa","c":[80,104,134]},"AUS":{"zh":"奥地利共和国","en":"Republic of Austria","c":[176,174,168]},"BEL":{"zh":"比利时王国","en":"Kingdom of Belgium","c":[145,106,81]},"BSM":{"zh":"英属索马里兰","en":"British Somaliland","c":[138,48,50]},"CZE":{"zh":"捷克斯洛伐克共和国","en":"Czechoslovakia","c":[113,106,107]},"DDR":{"zh":"德意志民主共和国","en":"East Germany","c":[114,78,82]},"ETH":{"zh":"埃塞俄比亚帝国","en":"Ethiopian Empire","c":[116,136,94]},"HOL":{"zh":"荷兰王国","en":"Kingdom of the Netherlands","c":[114,100,89]},"ISR":{"zh":"以色列国","en":"Israel","c":[114,148,184]},"KOR":{"zh":"大韩民国","en":"South Korea","c":[108,132,172]},"LBA":{"zh":"利比亚联合王国","en":"Kingdom of Libya","c":[122,154,116]},"LUX":{"zh":"卢森堡大公国","en":"Luxembourg","c":[134,152,168]},"MON":{"zh":"蒙古人民共和国","en":"Mongolian People's Republic","c":[128,142,106]},"POL":{"zh":"波兰人民共和国","en":"Polish People's Republic","c":[119,70,85]},"POR":{"zh":"葡萄牙共和国","en":"Portuguese Republic","c":[76,102,76]},"PRK":{"zh":"朝鲜民主主义人民共和国","en":"North Korea","c":[148,70,78]},"SOV":{"zh":"苏维埃社会主义共和国联盟","en":"Soviet Union","c":[154,52,58]},"SPR":{"zh":"西班牙国","en":"Spanish State","c":[178,146,84]},"SUD":{"zh":"苏丹共和国","en":"Republic of the Sudan","c":[156,138,102]},"TIM":{"zh":"葡属帝汶","en":"Portuguese Timor","c":[82,108,80]},"YUG":{"zh":"南斯拉夫联邦人民共和国","en":"Yugoslavia","c":[108,96,142]}},"mod":{"AES":{"zh":"西属撒哈拉","en":"Spanish Sahara","c":[174,144,88]},"ALB":{"zh":"阿尔巴尼亚人民共和国","en":"People's Republic of Albania","c":[139,0,0]},"ANG":{"zh":"葡属安哥拉","en":"Portuguese Angola","c":[76,102,76]},"AOF":{"zh":"法属西非","en":"French West Africa","c":[96,118,148]},"ARG":{"zh":"阿根廷共和国","en":"Argentina","c":[120,157,160]},"BAH":{"zh":"英属巴哈马","en":"Bahamas","c":[138,50,52]},"BLZ":{"zh":"英属洪都拉斯","en":"British Honduras","c":[138,50,52]},"BRA":{"zh":"巴西合众国","en":"Brazil","c":[104,137,65]},"BRB":{"zh":"英属巴巴多斯","en":"Barbados","c":[138,50,52]},"BRM":{"zh":"英属百慕大","en":"Bermuda","c":[138,50,52]},"BRU":{"zh":"英属文莱","en":"Brunei","c":[144,56,58]},"BTS":{"zh":"贝专纳兰保护国","en":"Bechuanaland","c":[138,50,52]},"BUL":{"zh":"保加利亚人民共和国","en":"People's Republic of Bulgaria","c":[120,93,93]},"CAN":{"zh":"加拿大","en":"Canada","c":[158,69,76]},"CHI":{"zh":"中华民国","en":"Republic of China","c":[88,128,168]},"CMR":{"zh":"法属科摩罗","en":"French Comoros","c":[92,114,144]},"COG":{"zh":"比属刚果","en":"Belgian Congo","c":[166,150,92]},"CPV":{"zh":"葡属佛得角","en":"Portuguese Cape Verde","c":[78,104,78]},"CUR":{"zh":"荷属安的列斯","en":"Netherlands Antilles","c":[182,118,70]},"CYL":{"zh":"锡兰自治领","en":"Dominion of Ceylon","c":[87,8,37]},"DEN":{"zh":"丹麦王国","en":"Kingdom of Denmark","c":[134,25,40]},"DNG":{"zh":"荷属新几内亚","en":"Netherlands New Guinea","c":[182,118,70]},"EGY":{"zh":"阿拉伯联合共和国","en":"United Arab Republic","c":[137,187,120]},"ENG":{"zh":"联合王国","en":"United Kingdom","c":[125,32,32]},"EQG":{"zh":"西属几内亚","en":"Spanish Guinea","c":[174,144,88]},"FAR":{"zh":"法罗群岛（丹麦）","en":"Faroe Islands","c":[156,98,94]},"FIJ":{"zh":"英属斐济","en":"Fiji","c":[138,50,52]},"FLA":{"zh":"法属阿尔及利亚","en":"French Algeria","c":[84,106,138]},"FRS":{"zh":"法兰西共和国","en":"French Republic","c":[90,110,140]},"GAM":{"zh":"英属冈比亚","en":"British Gambia","c":[138,50,52]},"GER":{"zh":"德意志联邦共和国","en":"West Germany","c":[74,80,88]},"GHA":{"zh":"加纳自治领","en":"Ghana","c":[118,138,102]},"GNB":{"zh":"葡属几内亚","en":"Portuguese Guinea","c":[78,104,78]},"GRE":{"zh":"希腊王国","en":"Kingdom of Greece","c":[121,159,153]},"GRN":{"zh":"格陵兰（丹麦）","en":"Greenland (Denmark)","c":[156,98,94]},"GUC":{"zh":"法属圭亚那","en":"French Guiana","c":[92,114,144]},"GUL":{"zh":"英属波斯湾保护国","en":"Trucial States","c":[142,56,58]},"GUY":{"zh":"英属圭亚那","en":"British Guiana","c":[138,50,52]},"HUN":{"zh":"匈牙利人民共和国","en":"Hungarian People's Republic","c":[175,104,79]},"IEA":{"zh":"意属索马里托管地","en":"Trust Territory of Somaliland","c":[118,148,104]},"ITA":{"zh":"意大利共和国","en":"Italian Republic","c":[109,142,96]},"JAM":{"zh":"英属牙买加","en":"Jamaica","c":[138,50,52]},"JAP":{"zh":"日本国","en":"Japan","c":[130,19,46]},"JOR":{"zh":"约旦哈希姆王国","en":"Jordan","c":[86,108,80]},"KEN":{"zh":"英属肯尼亚","en":"British Kenya","c":[140,52,54]},"LTH":{"zh":"巴苏陀兰（英）","en":"Basutoland","c":[138,50,52]},"MAD":{"zh":"法属马达加斯加","en":"French Madagascar","c":[92,114,144]},"MAL":{"zh":"马来亚联合邦","en":"Federation of Malaya","c":[118,140,108]},"MLN":{"zh":"英属所罗门群岛","en":"British Solomon Islands","c":[138,50,52]},"MOR":{"zh":"摩洛哥王国","en":"Kingdom of Morocco","c":[172,139,108]},"MRI":{"zh":"英属毛里求斯","en":"British Mauritius","c":[138,50,52]},"MZB":{"zh":"葡属莫桑比克","en":"Portuguese Mozambique","c":[72,98,74]},"NAM":{"zh":"西南非洲（南非）","en":"South-West Africa","c":[176,102,76]},"NGA":{"zh":"英属尼日利亚","en":"British Nigeria","c":[136,46,48]},"NOR":{"zh":"挪威王国","en":"Kingdom of Norway","c":[146,86,98]},"PAK":{"zh":"巴基斯坦伊斯兰共和国","en":"Pakistan","c":[86,132,92]},"PAP":{"zh":"澳属巴布亚和新几内亚","en":"Papua and New Guinea","c":[136,166,114]},"PRC":{"zh":"中华人民共和国","en":"People's Republic of China","c":[198,90,66]},"REU":{"zh":"留尼汪（法）","en":"Réunion","c":[92,114,144]},"ROM":{"zh":"罗马尼亚人民共和国","en":"Romanian People's Republic","c":[232,198,111]},"RWA":{"zh":"卢旺达-乌隆迪（比）","en":"Ruanda-Urundi","c":[160,144,88]},"SAO":{"zh":"葡属圣多美","en":"São Tomé and Príncipe","c":[78,104,78]},"SBH":{"zh":"英属北婆罗洲","en":"British North Borneo","c":[140,52,54]},"SHO":{"zh":"英属新加坡","en":"Colony of Singapore","c":[140,52,54]},"SIE":{"zh":"英属塞拉利昂","en":"British Sierra Leone","c":[138,50,52]},"SKN":{"zh":"英属背风群岛","en":"Leeward Islands","c":[138,50,52]},"SRK":{"zh":"英属沙捞越","en":"Crown Colony of Sarawak","c":[136,48,50]},"SUR":{"zh":"荷属苏里南","en":"Suriname","c":[182,118,70]},"SVI":{"zh":"英属向风群岛","en":"Windward Islands","c":[138,50,52]},"SWZ":{"zh":"斯威士兰（英）","en":"Swaziland","c":[138,50,52]},"TAH":{"zh":"法属波利尼西亚","en":"French Polynesia","c":[92,114,144]},"THA":{"zh":"泰国","en":"Thailand","c":[99,108,122]},"TNZ":{"zh":"英属坦噶尼喀","en":"British Tanganyika","c":[134,46,48]},"TON":{"zh":"汤加保护国","en":"Tonga","c":[138,50,52]},"TRI":{"zh":"英属特立尼达","en":"Trinidad and Tobago","c":[138,50,52]},"TUN":{"zh":"突尼斯共和国","en":"Republic of Tunisia","c":[181,70,19]},"UGD":{"zh":"英属乌干达","en":"British Uganda","c":[142,54,56]},"USA":{"zh":"美利坚合众国","en":"United States of America","c":[100,138,190]},"VIC":{"zh":"越南民主共和国","en":"North Vietnam","c":[152,74,72]},"VIN":{"zh":"越南共和国","en":"South Vietnam","c":[174,152,86]},"WSA":{"zh":"西萨摩亚（新西兰）","en":"Western Samoa","c":[124,144,146]},"ZIM":{"zh":"罗得西亚与尼亚萨兰联邦","en":"Federation of Rhodesia and Nyasaland","c":[148,60,62]},"ZZB":{"zh":"桑给巴尔保护国","en":"Zanzibar Protectorate","c":[142,54,56]}},"own":{"1":"FRS","2":"ITA","3":"SWI","4":"AUS","5":"SOV","6":"BEL","7":"HOL","8":"LUX","9":"CZE","10":"POL","11":"SOV","12":"SOV","13":"SOV","14":"FRS","15":"FRS","16":"FRS","17":"FRS","18":"FRS","19":"FRS","20":"FRS","21":"FRS","22":"FRS","23":"FRS","24":"FRS","25":"FRS","26":"FRS","27":"FRS","28":"FRS","29":"FRS","30":"FRS","31":"FRS","32":"FRS","33":"FRS","34":"BEL","35":"HOL","36":"HOL","37":"DEN","38":"SWE","39":"ITA","40":"SOV","41":"SPR","42":"GER","43":"HUN","44":"ALB","45":"YUG","46":"ROM","47":"GRE","48":"BUL","49":"TUR","50":"GER","51":"GER","52":"GER","53":"GER","54":"GER","55":"GER","56":"GER","57":"GER","58":"GER","59":"GER","60":"DDR","61":"DDR","62":"AUS","63":"POL","64":"DDR","65":"DDR","66":"POL","67":"POL","68":"GER","69":"CZE","70":"CZE","71":"CZE","72":"GER","73":"SOV","74":"HOL","75":"CZE","76":"ROM","77":"BUL","78":"SOV","79":"SOV","80":"SOV","81":"ROM","82":"ROM","83":"ROM","84":"ROM","85":"POL","86":"AUS","87":"POL","88":"POL","89":"SOV","90":"POL","91":"SOV","92":"POL","93":"SOV","94":"NOR","95":"SOV","96":"SOV","97":"POL","98":"YUG","99":"DEN","100":"ICE","101":"GRN","102":"YUG","103":"YUG","104":"YUG","105":"YUG","106":"ALB","107":"YUG","108":"YUG","109":"YUG","110":"NOR","111":"FIN","112":"POR","113":"IRE","114":"ITA","115":"ITA","116":"ITA","117":"ITA","118":"SPR","119":"ENG","120":"ENG","121":"ENG","122":"ENG","123":"ENG","124":"SWE","125":"ENG","126":"ENG","127":"ENG","128":"ENG","129":"ENG","130":"ENG","131":"ENG","132":"ENG","133":"ENG","134":"IRE","135":"IRE","136":"ENG","137":"SOV","138":"SWE","139":"SWE","140":"SWE","141":"SWE","142":"NOR","143":"NOR","144":"NOR","145":"FIN","146":"PRC","147":"FIN","148":"FIN","149":"PRC","150":"FIN","151":"SWI","152":"AUS","153":"AUS","154":"HUN","155":"HUN","156":"ITA","157":"ITA","158":"ITA","159":"ITA","160":"ITA","161":"ITA","162":"ITA","163":"GRE","164":"GRE","165":"SPR","166":"SPR","167":"SPR","168":"SPR","169":"SPR","170":"SPR","171":"SPR","172":"SPR","173":"SPR","174":"SPR","175":"SPR","176":"SPR","177":"SPR","178":"SPR","179":"POR","180":"POR","181":"POR","182":"GRE","183":"ENG","184":"GRE","185":"GRE","186":"GRE","187":"GRE","188":"GER","189":"SOV","190":"SOV","191":"SOV","192":"SOV","193":"YUG","194":"SOV","195":"SOV","196":"SOV","197":"SOV","198":"SOV","199":"SOV","200":"SOV","201":"SOV","202":"SOV","203":"YUG","204":"SOV","205":"IND","206":"SOV","207":"SOV","208":"IND","209":"SOV","210":"SOV","211":"BUL","212":"BUL","213":"SOV","214":"SOV","215":"SOV","216":"SOV","217":"SOV","218":"SOV","219":"SOV","220":"PAK","221":"SOV","222":"SOV","223":"IND","224":"SOV","225":"SOV","226":"SOV","227":"SOV","228":"SOV","229":"SOV","230":"SOV","231":"SOV","232":"SOV","233":"YUG","234":"SOV","235":"SOV","236":"PAK","237":"SOV","238":"SOV","239":"SOV","240":"IND","241":"SOV","242":"SOV","243":"SOV","244":"SOV","245":"SOV","246":"SOV","247":"SOV","248":"IND","249":"SOV","250":"SOV","251":"SOV","252":"SOV","253":"PAK","254":"IND","255":"IND","256":"SOV","257":"SOV","258":"IND","259":"SOV","260":"SOV","261":"USA","262":"SOV","263":"SOV","264":"SOV","265":"PAK","266":"PER","267":"AFG","268":"ETH","269":"BSM","270":"CHL","271":"ETH","272":"AOF","273":"LBA","274":"GHA","275":"SAF","276":"CAN","277":"MEX","278":"ARG","279":"CHL","280":"BRA","281":"ENG","282":"JAP","283":"PRC","284":"NZL","285":"AST","286":"VIN","287":"VIC","288":"BUR","289":"THA","290":"MOR","291":"IRQ","292":"SAU","293":"YEM","294":"OMA","295":"COG","296":"GNB","297":"AEF","298":"LIB","299":"ENG","300":"URG","301":"PAR","302":"BOL","303":"PRU","304":"PAN","305":"ECU","306":"COL","307":"VEN","308":"SKN","309":"SUR","310":"GUC","311":"BLZ","312":"HON","313":"GUA","314":"ELS","315":"CUB","316":"COS","317":"NIC","318":"HAI","319":"DOM","320":"IND","321":"POR","322":"PRC","323":"NEP","324":"BHU","325":"PRC","326":"ENG","327":"PHI","328":"PRC","329":"SOV","330":"MON","331":"CAN","332":"CAN","333":"SRK","334":"INS","335":"INS","336":"MAL","337":"FAR","338":"ENG","339":"TUR","340":"TUR","341":"TUR","342":"TUR","343":"TUR","344":"TUR","345":"TUR","346":"TUR","347":"TUR","348":"TUR","349":"TUR","350":"TUR","351":"SOV","352":"TUR","353":"TUR","354":"TUR","355":"TUR","356":"TUR","357":"USA","358":"USA","359":"USA","360":"USA","361":"USA","362":"USA","363":"USA","364":"USA","365":"USA","366":"USA","367":"USA","368":"USA","369":"USA","370":"USA","371":"USA","372":"USA","373":"USA","374":"USA","375":"USA","376":"USA","377":"USA","378":"USA","379":"USA","380":"USA","381":"USA","382":"USA","383":"USA","384":"USA","385":"USA","386":"USA","387":"USA","388":"USA","389":"USA","390":"USA","391":"USA","392":"USA","393":"USA","394":"USA","395":"USA","396":"USA","397":"SOV","398":"SOV","399":"SOV","400":"SOV","401":"SOV","402":"SOV","403":"SOV","404":"SOV","405":"SOV","406":"SOV","407":"SOV","408":"SOV","409":"SOV","410":"PER","411":"PER","412":"PER","413":"PER","414":"PER","415":"AFG","416":"PER","417":"PER","418":"PER","419":"PER","420":"PER","421":"PER","422":"CYL","423":"IND","424":"IND","425":"IND","426":"IND","427":"IND","428":"IND","429":"IND","430":"IND","431":"IND","432":"PAK","433":"PAK","434":"IND","435":"IND","436":"IND","437":"IND","438":"IND","439":"IND","440":"IND","441":"IND","442":"PAK","443":"PAK","444":"PAK","445":"PAK","446":"EGY","447":"EGY","448":"LBA","449":"LBA","450":"LBA","451":"LBA","452":"EGY","453":"EGY","454":"ISR","455":"JOR","456":"EGY","457":"EGY","458":"TUN","459":"FLA","460":"FLA","461":"MOR","462":"MOR","463":"USA","464":"CAN","465":"CAN","466":"CAN","467":"CAN","468":"CAN","469":"CAN","470":"EGY","471":"CAN","472":"CAN","473":"ISR","474":"MEX","475":"MEX","476":"MEX","477":"MEX","478":"MEX","479":"MEX","480":"MEX","481":"MEX","482":"MEX","483":"MEX","484":"MEX","485":"MEX","486":"COL","487":"BOL","488":"VEN","489":"VEN","490":"PRU","491":"PRU","492":"PRU","493":"COL","494":"PRU","495":"BRA","496":"BRA","497":"BRA","498":"BRA","499":"BRA","500":"BRA","501":"BRA","502":"BRA","503":"BRA","504":"BRA","505":"BRA","506":"CHL","507":"CHL","508":"ARG","509":"ARG","510":"ARG","511":"ARG","512":"ARG","513":"FLA","514":"FLA","515":"AOF","516":"SOV","517":"AST","518":"AST","519":"AST","520":"AST","521":"AST","522":"AST","523":"PAP","524":"CHI","525":"KOR","526":"USA","527":"PRK","528":"JAP","529":"JAP","530":"JAP","531":"JAP","532":"JAP","533":"JAP","534":"JAP","535":"JAP","536":"JAP","537":"SOV","538":"AEF","539":"AEF","540":"ANG","541":"NAM","542":"BOL","543":"MAD","544":"MZB","545":"BTS","546":"TNZ","547":"KEN","548":"UGD","549":"SUD","550":"ETH","551":"SUD","552":"EGY","553":"LEB","554":"EGY","555":"JAP","556":"AOF","557":"AOF","558":"NGA","559":"IEA","560":"PRK","561":"SOV","562":"SOV","563":"SOV","564":"SOV","565":"SOV","566":"SOV","567":"SOV","568":"SOV","569":"SOV","570":"SOV","571":"SOV","572":"SOV","573":"SOV","574":"SOV","575":"SOV","576":"SOV","577":"SOV","578":"SOV","579":"SOV","580":"SOV","581":"SOV","582":"SOV","583":"SOV","584":"SOV","585":"SOV","586":"SOV","587":"SOV","588":"SOV","589":"SOV","590":"SOV","591":"PRC","592":"PRC","593":"PRC","594":"PRC","595":"PRC","596":"PRC","597":"PRC","598":"PRC","599":"PRC","600":"PRC","601":"PRC","602":"PRC","603":"PRC","604":"PRC","605":"PRC","606":"PRC","607":"PRC","608":"PRC","609":"PRC","610":"PRC","611":"VIN","612":"PRC","613":"PRC","614":"PRC","615":"PRC","616":"PRC","617":"PRC","618":"PRC","619":"PRC","620":"PRC","621":"PRC","622":"PRC","623":"PHI","624":"PHI","625":"PHI","626":"PHI","627":"PHI","628":"PHI","629":"USA","630":"JAP","631":"JAP","632":"USA","633":"USA","634":"MLN","635":"TAH","636":"FIJ","637":"SOV","638":"USA","639":"JAP","640":"BUR","641":"TAH","642":"JAP","643":"ENG","644":"SOV","645":"USA","646":"USA","647":"USA","648":"USA","649":"ECU","650":"JAP","651":"SOV","652":"SOV","653":"SOV","654":"SOV","655":"KOR","656":"GUL","657":"SOV","658":"GUL","659":"ADE","660":"AEF","661":"LBA","662":"GRE","663":"LBA","664":"CZE","665":"TUN","666":"SWE","667":"INS","668":"INS","669":"DNG","670":"LAO","671":"VIN","672":"INS","673":"INS","674":"AST","675":"IRQ","676":"IRQ","677":"EGY","678":"SAU","679":"SAU","680":"EGY","681":"SAF","682":"CAN","683":"CAN","684":"USA","685":"PAN","686":"USA","687":"GUY","688":"PAR","689":"JAM","690":"BAH","691":"TRI","692":"SVI","693":"BAH","694":"FRS","695":"CUR","696":"BRM","697":"POR","698":"POR","699":"AES","700":"SIE","701":"GAM","702":"CPV","703":"ENG","704":"ENG","705":"SAO","706":"REU","707":"MRI","708":"CMR","709":"ENG","710":"ENG","711":"AST","712":"AST","714":"PRC","715":"PRC","716":"PRC","717":"PRC","718":"COG","719":"SAF","720":"ENG","721":"TIM","722":"MAD","723":"NZL","724":"THA","725":"AST","726":"WSA","727":"USA","728":"VIC","729":"POR","730":"CAN","731":"GRE","732":"SOV","733":"IND","734":"MLN","735":"FRS","736":"YUG","737":"PAP","738":"INS","739":"CAN","740":"CAN","741":"CAM","742":"SOV","743":"ITA","744":"DEN","745":"YUG","746":"YUG","747":"FRS","748":"ZIM","749":"PAK","750":"SOV","751":"SHO","752":"SOV","753":"SOV","754":"SOV","755":"SOV","756":"SOV","757":"SOV","758":"SOV","759":"SOV","760":"SOV","761":"SOV","762":"BUR","763":"IND","764":"PRC","765":"PRC","766":"IND","767":"IND","768":"USA","769":"USA","770":"YUG","771":"HUN","772":"USA","773":"SOV","774":"DEN","775":"GER","776":"DDR","777":"ENG","778":"NAM","779":"AOF","780":"AOF","781":"IRQ","782":"EGY","783":"INS","784":"FLA","785":"FLA","786":"FRS","787":"FRS","788":"FRS","789":"FRS","790":"FRS","791":"FRS","792":"FRS","793":"AEF","794":"INS","795":"INS","796":"INS","797":"INS","798":"INS","799":"INS","800":"MAL","801":"PRC","802":"MAL","803":"MAL","804":"MAL","805":"MAL","806":"MAL","807":"BRU","808":"SBH","809":"SOV","810":"PRC","811":"PRC","812":"PRC","813":"PRC","814":"MON","815":"MON","816":"INS","817":"INS","818":"INS","819":"INS","820":"INS","821":"INS","822":"INS","823":"INS","824":"INS","825":"NGA","826":"NGA","827":"GHA","828":"AOF","829":"AOF","830":"AOF","831":"AOF","832":"AOF","833":"GHA","834":"AOF","835":"AOF","836":"AOF","837":"AOF","838":"AOF","839":"AOF","840":"LAO","841":"CAM","842":"BUR","843":"BUR","844":"SOV","845":"SOV","846":"SOV","847":"SOV","848":"SOV","849":"SOV","850":"SOV","851":"SOV","852":"SOV","853":"SOV","854":"SOV","855":"SOV","856":"SOV","857":"SOV","858":"SOV","859":"SOV","860":"SOV","861":"SOV","862":"SOV","863":"SOV","864":"SOV","865":"SOV","866":"SOV","867":"SOV","868":"SOV","869":"SOV","870":"SOV","871":"SOV","872":"BUR","873":"THA","874":"THA","875":"THA","876":"CAM","877":"LAO","878":"VIN","879":"ZIM","880":"MZB","881":"ZIM","882":"AOF","883":"AOF","884":"BTS","885":"ENG","886":"SOV","887":"SOV","888":"SOV","889":"SOV","890":"SOV","891":"SOV","892":"IND","893":"IND","894":"IND","895":"IND","896":"NOR","897":"NOR","898":"NOR","899":"NOR","900":"SVI","901":"BRB","902":"SVI","903":"SVI","904":"SKN","905":"PRC","906":"PRC","907":"SKN","908":"ADE","909":"ADE","910":"YEM","911":"YEM","912":"YEM","913":"OMA","914":"OMA","915":"OMA","916":"IRQ","917":"SAU","918":"SAU","919":"SAU","920":"SAU","921":"SAU","922":"SAU","923":"SAU","924":"IRQ","925":"ADE","926":"PAK","927":"IND","928":"PAK","929":"PAK","930":"IND","931":"IND","932":"IND","933":"SAF","934":"SAF","935":"LTH","936":"SWZ","937":"SAF","938":"SAF","939":"SAF","940":"SAF","941":"AOF","942":"SAF","943":"SOV","944":"MAD","945":"MAD","946":"MAD","947":"MAD","948":"USA","949":"USA","950":"USA","951":"USA","952":"USA","953":"USA","954":"USA","955":"PRC","956":"PRC","957":"PRC","958":"PRC","959":"PRC","960":"PRC","961":"PRC","962":"KOR","963":"KOR","964":"PRC","965":"EGY","966":"IND","967":"IND","968":"YUG","969":"YUG","970":"CYL","971":"PER","972":"PER","973":"PER","974":"PER","975":"PER","976":"PER","977":"PER","978":"PER","979":"PER","980":"IND","981":"CUB","982":"SPR","983":"SPR","984":"SPR","985":"SPR","986":"SPR","987":"SPR","988":"SPR","989":"SWE","990":"DEN","991":"DEN","992":"USA","993":"SPR","994":"SPR","995":"SPR","996":"SPR","997":"POR","998":"POR","999":"SPR","1000":"POR","1001":"SPR","1002":"SPR","1003":"SPR","1004":"POR","1005":"MOR","1006":"FLA","1007":"FLA","1008":"MOR","1009":"AOF","1010":"AOF","1011":"AOF","1012":"SPR","1013":"SPR","1014":"PRC","1015":"PRC","1016":"PRC","1017":"PRC","1018":"KOR","1019":"PRC","1020":"PRC","1021":"PRC","1022":"PRC","1023":"PRC","1024":"PRK","1025":"AUS","1026":"GER","1027":"NAM","1028":"NAM","1029":"NAM","1030":"ANG","1031":"NAM","1032":"NAM","1033":"ANG","1034":"ANG","1035":"ANG","1036":"ANG","1037":"ANG","1038":"ANG","1039":"ANG","1040":"ANG","1041":"MAD","1042":"MAD","1043":"MAD","1044":"BTS","1045":"BTS","1046":"BTS","1047":"BTS","1048":"BTS","1049":"BTS","1050":"BTS","1051":"ANG","1052":"ZIM","1053":"ZIM","1054":"ZIM","1055":"COG","1056":"COG","1057":"COG","1058":"MZB","1059":"MZB","1060":"MZB","1061":"ZIM","1062":"ZIM","1063":"BTS","1064":"ZIM","1065":"ZIM","1066":"ZIM","1067":"ZIM","1068":"ZIM","1069":"ZIM","1070":"ZIM","1071":"MZB","1072":"MZB","1073":"MZB","1074":"MZB","1075":"ZIM","1076":"MZB","1077":"TNZ","1078":"TNZ","1079":"TNZ","1080":"TNZ","1081":"TNZ","1082":"TNZ","1083":"ZIM","1084":"TNZ","1085":"TNZ","1086":"TNZ","1087":"RWA","1088":"RWA","1089":"UGD","1090":"UGD","1091":"KEN","1092":"KEN","1093":"KEN","1094":"KEN","1095":"KEN","1096":"KEN","1097":"KEN","1098":"ETH","1099":"ETH","1100":"ETH","1101":"ETH","1102":"ETH","1103":"IEA","1104":"ETH","1105":"ETH","1106":"ETH","1107":"ETH","1108":"ETH","1109":"ETH","1110":"BSM","1111":"IEA","1112":"ETH","1113":"IEA","1114":"ETH","1115":"EGY","1116":"EGY","1117":"ETH","1118":"ZZB","1119":"EGY","1120":"SUD","1121":"SUD","1122":"SUD","1123":"SUD","1124":"JOR","1125":"SUD","1126":"JOR","1127":"SUD","1128":"SUD","1129":"SUD","1130":"SUD","1131":"SUD","1132":"SUD","1133":"SUD","1134":"SUD","1135":"SUD","1136":"SUD","1137":"LBA","1138":"GRE","1139":"GRE","1140":"LBA","1141":"LBA","1142":"TUN","1143":"FLA","1144":"FLA","1145":"FLA","1146":"FLA","1147":"FLA","1148":"FLA","1149":"FLA","1150":"MOR","1151":"MOR","1152":"MOR","1153":"MOR","1154":"FLA","1155":"AES","1156":"AES","1157":"AOF","1158":"AOF","1159":"AOF","1160":"EGY","1161":"FLA","1162":"COG","1163":"AEF","1164":"AEF","1165":"AEF","1166":"COG","1167":"COG","1168":"COG","1169":"COG","1170":"COG","1171":"AEF","1172":"COG","1173":"COG","1174":"COG","1175":"COG","1176":"COG","1177":"COG","1178":"COG","1179":"SUD","1180":"COG","1181":"COG","1182":"AEF","1183":"COG","1184":"AEF","1185":"AEF","1186":"AEF","1187":"NGA","1188":"NGA","1189":"NGA","1190":"AOF","1191":"AOF","1192":"AOF","1193":"AOF","1194":"AEF","1195":"AEF","1196":"AEF","1197":"NGA","1198":"NGA","1199":"NGA","1200":"AEF","1201":"AEF","1202":"AEF","1203":"AEF","1204":"AEF","1205":"AEF","1206":"AEF","1207":"AEF","1208":"AOF","1209":"AOF","1210":"AOF","1211":"LIB","1212":"SIE","1213":"NAM","1214":"NAM","1215":"AST","1216":"AOF","1217":"AOF","1218":"AOF","1219":"AOF","1220":"AOF","1221":"AOF","1222":"AOF","1223":"AOF","1224":"AOF","1225":"AOF","1226":"AOF","1227":"AOF","1228":"AOF","1229":"AOF","1230":"AOF","1231":"AOF","1232":"AOF","1233":"AOF","1234":"JAP","1235":"AOF","1236":"CUB","1237":"DOM","1238":"CUB","1239":"CUB","1240":"LEB","1241":"EGY","1242":"EGY","1243":"EGY","1244":"JOR","1245":"JOR","1246":"JOR","1247":"SAU","1248":"EGY","1249":"VEN","1250":"VEN","1251":"VEN","1252":"VEN","1253":"VEN","1254":"VEN","1255":"VEN","1256":"VEN","1257":"VEN","1258":"VEN","1259":"VEN","1260":"VEN","1261":"VEN","1262":"GRE","1263":"GRE","1264":"GRE","1265":"PRC","1266":"IND","1267":"TUR","1268":"BUL","1269":"BUL","1270":"BUL","1271":"YUG","1272":"YUG","1273":"YUG","1274":"YUG","1275":"YUG","1276":"YUG","1277":"YUG","1278":"YUG","1279":"YUG","1280":"YUG","1281":"ROM","1282":"SOV","1283":"ROM","1284":"ROM","1285":"SOV","1286":"SOV","1287":"ROM","1288":"ROM","1289":"ROM","1290":"HUN","1291":"HUN","1292":"HUN","1293":"SOV","1294":"ALB","1295":"ALB","1296":"ENG","1298":"SWI","1299":"SWI","1300":"ENG","1301":"ENG","1302":"PRC","1303":"PAK","1304":"ISR","1305":"JOR","1306":"JOR","1307":"BUR","1308":"BUR","1309":"BUR","1310":"BUR","1311":"BUR","1312":"SAF","1313":"BUR","1314":"IND","1315":"ENG","1316":"PAK","1317":"IND","1318":"IND","1319":"BUR","1320":"ENG","1321":"ENG","1322":"ENG","1323":"ITA","1324":"ITA","1325":"ITA","1326":"YUG","1327":"ENG","1328":"ENG","1329":"FRS","1330":"INS","1331":"DNG","1332":"PAP","1333":"IRQ","1334":"IRQ","1335":"GUL","1336":"OMA","1337":"IND","1338":"IND","1339":"IND","1340":"IND","1341":"SIK","1342":"IND","1343":"IND","1344":"PAK","1345":"PAK","1346":"PAK","1347":"IND","1348":"PAK","1349":"IND","1350":"IND","1351":"IND","1352":"IRE","1353":"IRE","1354":"IRE","1355":"IRE","1356":"IRE","1357":"IRE","1358":"IRE","1359":"SOV","1360":"PER","1361":"PER","1362":"PER","1363":"PER","1364":"SOV","1365":"ISR","1366":"JOR","1367":"ISR","1368":"ISR","1369":"LEB","1370":"EGY","1371":"EGY","1372":"DEN","1373":"GER","1374":"IRE","1375":"ENG","1376":"SNM","1377":"MOC","1378":"PAD","1379":"VAC","1380":"POL","1381":"POL","1382":"POL","1383":"POL","1384":"POL","1385":"POL","1386":"POL","1387":"SOV","1388":"SOV","1389":"POL","1390":"POL","1391":"SOV","1392":"SOV","1393":"SOV","1394":"SOV","1395":"SOV","1396":"SOV","1397":"SOV","1398":"SOV","1399":"SOV","1400":"SOV","1401":"SOV","1402":"SOV","1403":"SOV","1404":"SOV","1405":"SOV","1406":"SOV","1407":"SOV","1408":"MEX","1409":"MEX","1410":"MEX","1411":"MEX","1412":"MEX","1413":"MEX","1414":"MEX","1415":"MEX","1416":"MEX","1417":"MEX","1418":"MEX","1419":"MEX","1420":"MEX","1421":"SOV","1422":"MEX","1423":"MEX","1424":"MEX","1425":"MEX","1426":"SOV","1427":"SOV","1428":"SOV","1429":"SOV","1430":"SOV","1431":"SOV","1432":"CAN","1433":"CAN","1434":"SOV","1435":"SOV","1436":"SOV","1437":"ISR","1438":"PRC","1439":"PRC","1440":"SOV","1441":"SOV","1442":"SOV","1443":"SOV","1444":"IND","1445":"ITA","1446":"EGY","1447":"EGY","1448":"TUR","1449":"EGY","1450":"EGY","1451":"MAL","1452":"VIC","1453":"MAL","1454":"INS","1455":"PHI","1456":"PHI","1457":"PHI","1458":"PHI","1459":"PHI","1460":"PHI","1461":"PHI","1462":"PHI","1463":"PHI","1464":"PRC","1465":"SOV","1466":"SOV","1467":"SOV","1468":"SOV","1469":"AFG","1470":"AFG","1471":"AFG","1472":"AFG","1473":"AFG","1474":"AFG","1475":"PAK","1476":"IND","1477":"PAK","1478":"PAK","1479":"BRA","1480":"BRA","1481":"BRA","1482":"BRA","1483":"BRA","1484":"BRA","1485":"BRA","1486":"BRA","1487":"BRA","1488":"BRA","1489":"BRA","1490":"BRA","1491":"BRA","1492":"BRA","1493":"PAN","1494":"ARG","1495":"ARG","1496":"ARG","1497":"ARG","1498":"ARG","1499":"ARG","1500":"ARG","1501":"ARG","1502":"ARG","1503":"ARG","1504":"ARG","1505":"ARG","1506":"ARG","1507":"ARG","1508":"ARG","1509":"ARG","1510":"ARG","1511":"ARG","1512":"CHL","1513":"CHL","1514":"CHL","1515":"CHL","1516":"CHL","1517":"CHL","1518":"CHL","1519":"CHL","1520":"CHL","1521":"CHL","1522":"CHL","1523":"CHL","1524":"CHL","1525":"CHL","1526":"CHL","1527":"CHL","1528":"CHL","1529":"CHL","1530":"CHL","1531":"BRA","1532":"SOV","1533":"PAK","1534":"PAK","1535":"CAM","1536":"CHL","1537":"PRC","1538":"PRC","1539":"AOF","1540":"AOF","1541":"AOF","1542":"AOF","1543":"AOF","1544":"AEF","1545":"MOR","1546":"MOR","1547":"ENG","1548":"EQG","1549":"EQG","1550":"MEX","1551":"GUY","1552":"SOV","1553":"YUG","1554":"SOV","1555":"YUG","1556":"SOV","1557":"INS","1558":"SOV","1559":"SOV","1560":"SOV","1561":"SOV","1562":"YUG","1563":"YUG","1564":"SOV","1565":"SOV","1566":"ENG","1567":"SOV","1568":"SOV","1569":"AST","1570":"AST","1571":"AST","1572":"AST","1573":"AST","1574":"AST","1575":"ARG","1576":"ARG","1577":"ARG","1578":"ARG","1579":"ARG","1580":"ARG","1581":"ARG","1582":"ARG","1583":"ARG","1584":"ARG","1585":"ARG","1586":"ARG","1587":"ARG","1588":"ARG","1589":"ARG","1590":"ARG","1591":"ARG","1592":"ARG","1593":"CHL","1594":"ARG","1604":"AOF","1605":"ARG","1606":"ARG","1607":"ARG","1608":"CHL","1609":"FRS","1610":"BOL","1611":"FRS","1612":"MOR","1613":"FRS","1614":"ARG","1615":"ARG","1616":"PAR","1617":"PAR","1618":"PAR","1619":"PAR","1620":"PAR","1621":"PAR","1622":"PAR","1623":"PAR","1624":"BOL","1625":"FRS","1626":"FRS","1627":"ENG","1628":"ARG","1629":"URG","1630":"URG","1631":"URG","1632":"URG","1633":"URG","1634":"URG","1635":"FRS","1636":"PRC","1637":"PRC","1638":"PRC","1639":"PRC","1640":"PRC","1641":"PRC","1642":"PRC","1643":"PRC","1644":"SOV","1645":"PRC","1646":"SOV","1647":"PRC","1648":"BOL","1649":"BOL","1650":"COL","1651":"COL","1652":"COL","1653":"COL","1654":"COL","1655":"COL","1656":"COL","1657":"COL","1658":"COL","1659":"COL","1660":"COL","1661":"COL","1662":"COL","1663":"COL","1664":"COL","1665":"COL","1666":"BOL","1667":"BOL","1668":"BOL","1669":"BOL","1670":"BOL","1671":"BOL","1672":"POR","1673":"POR","1674":"POR","1675":"BOL","1676":"ECU","1677":"BOL","1678":"BOL","1679":"PRU","1680":"PRU","1681":"PRU","1682":"PRU","1683":"PRU","1684":"PRU","1685":"PRU","1686":"PRU","1687":"PRU","1688":"PRU","1689":"PRU","1690":"PRU","1691":"PRU","1692":"PRU","1693":"PRU","1694":"PRU","1695":"PRU","1696":"PRU","1697":"PRU","1698":"PRU","1699":"COL","1700":"COL","1701":"SPR","1702":"SPR","1703":"ETH","1704":"YUG","1705":"ADE","1706":"HAI","1707":"DOM","1708":"DOM","1709":"DOM","1710":"DOM","1711":"DOM","1712":"SOV","1713":"PRC","1714":"YUG","1715":"PRC","1716":"FIN","1717":"FIN","1718":"FIN","1719":"YUG","1720":"FIN","1721":"FIN","1722":"FIN","1723":"FIN","1725":"YUG","1726":"YUG","1727":"IND","1728":"HAI","1729":"FRS","1730":"SOV","1731":"YUG","1732":"YUG","1733":"FRS","1734":"BEL","1735":"ANG","1736":"ANG","1737":"VIC","1738":"VIC","1739":"VIC","1740":"VIC","1741":"VIC","1742":"VIC","1743":"VIN","1744":"VIC","1745":"VIN","1746":"VIN","1747":"VIN","1748":"VIN","1749":"VIN","1750":"ZIM","1751":"ZIM","1752":"MZB","1753":"INS","1754":"INS","1755":"INS","1756":"INS","1757":"INS","1758":"FLA","1759":"FLA","1760":"FLA","1761":"FLA","1762":"CZE","1763":"CZE","1764":"INS","1765":"INS","1766":"INS","1767":"INS","1768":"INS","1769":"INS","1770":"INS","1771":"INS","1772":"AUS","1773":"IRQ","1774":"IRQ","1775":"IRQ","1776":"IRQ","1777":"IRQ","1778":"IRQ","1779":"IRQ","1780":"IRQ","1781":"IRQ","1782":"EGY","1783":"EGY","1784":"EGY","1785":"JOR","1786":"JOR","1787":"EGY","1788":"EGY","1789":"GUL","1790":"SWE","1791":"SWE","1792":"SWE","1793":"SWE","1794":"SWE","1795":"SWE","1796":"SWE","1797":"SWE","1798":"SWE","1799":"SWE","1800":"SWE","1801":"SWE","1802":"SOV","1803":"SOV","1804":"SOV","1805":"SOV","1806":"SOV","1807":"SOV","1808":"SOV","1809":"GER","1810":"GER","1811":"GER","1812":"FRS","1813":"DDR","1814":"DDR","1815":"GER","1816":"KOR","1817":"PRK","1818":"KOR","1819":"KOR","1820":"PRK","1821":"JAP","1822":"JAP","1823":"JAP","1824":"JAP","1825":"JAP","1826":"JAP","1827":"JAP","1828":"JAP","1829":"JAP","1830":"JAP","1831":"JAP","1832":"JAP","1833":"JAP","1834":"JAP","1835":"JAP","1836":"JAP","1837":"JAP","1838":"JAP","1839":"JAP","1840":"JAP","1841":"JAP","1842":"JAP","1843":"JAP","1844":"JAP","1845":"JAP","1846":"JAP","1847":"JAP","1848":"JAP","1849":"JAP","1850":"CHI","1851":"CHI","1852":"CHI","1853":"CHI","1854":"CHI","1855":"CHI","1856":"CHI","1857":"MAD","1858":"MAD","1859":"MAD","1860":"MAD","1861":"MAD","1862":"MAD","1863":"MAD","1864":"MAD","1865":"MAD","1866":"MAD","1867":"MAD","1868":"MAD","1869":"MAD","1870":"MAD","1871":"MAD","1872":"MAD","1873":"MAD","1874":"MAD","1875":"MAD","1876":"MAD","1877":"MAD","1878":"MAD","1879":"MAD","1880":"HAI","1881":"HAI","1882":"HAI","1883":"AFG","1884":"AFG","1885":"AFG","1886":"HOL","1887":"SOV","1888":"IND","1889":"PAK","1890":"PAK","1891":"PAK","1892":"PAK","1893":"PAK","1894":"PAK","1895":"PAK","1896":"PAK","1897":"PAK","1898":"PAK","1899":"PAK","1900":"NEP","1901":"NEP","1902":"NEP","1903":"NEP","1904":"CYL","1905":"CYL","1906":"CYL","1907":"CYL","1908":"CYL","1909":"CYL","1910":"CYL","1911":"PAK","1912":"PAK","1913":"PAK","1914":"PAK","1915":"IND","1916":"IND","1917":"IND","1918":"IND","1919":"IND","1920":"IND","1921":"IND","1922":"IND","1923":"IND","1924":"IND","1925":"IND","1926":"IND","1927":"IND","1928":"IND","1929":"IND","1930":"IND","1931":"IND","1932":"IND","1933":"IND","1934":"IND","1935":"IND","1936":"IND","1937":"IND","1938":"IND","1939":"IND","1940":"IND","1941":"IND","1942":"IND","1943":"IND","1944":"IND","1945":"IND","1946":"IND","1947":"IND","1948":"IND","1949":"IND","1950":"IND","1951":"IND","1952":"IND","1953":"IND","1954":"IND","1955":"IND","1956":"IND","1957":"IND","1958":"IND","1959":"IND","1960":"IND","1961":"PRC","1962":"PRC","1963":"IND","1964":"PRC","1965":"SOV","1966":"SOV","1967":"BLZ","1968":"MAD","1969":"MAD","1970":"MAD","1971":"MAD","1972":"MAD","1973":"MAD","1974":"MAD","1975":"MAD","1976":"YUG","1977":"AST","1978":"GRE","1979":"ALB","1980":"YUG","1981":"AST","1982":"BUL","1983":"BUL","1984":"BUL","1985":"YUG","1986":"TUR","1987":"TUR","1988":"TUR","1989":"TUR","1990":"TUR","1991":"TUR","1992":"TUR","1993":"IRQ","1994":"ENG","1995":"ENG","1996":"ENG","1997":"ENG","1998":"ENG","1999":"ENG","2000":"ENG","2001":"ENG","2002":"ENG","2003":"ENG","2004":"ENG","2005":"ENG","2006":"ENG","2007":"ENG","2008":"ENG","2009":"ENG","2010":"ENG","2011":"ENG","2012":"ENG","2013":"ENG","2014":"ENG","2015":"ENG","2063":"NOR","2087":"SAF","2088":"ENG","2089":"NOR","2091":"AST","2093":"AST","2094":"NZL","2095":"NZL","2096":"NOR","2097":"NOR","2098":"SOV","2099":"SOV","2100":"PAR","2101":"BRA","2102":"INS","2103":"CHL","2104":"CHL","2105":"CHL","2106":"USA","2107":"CHL","2108":"CHL","2110":"YUG","2111":"YUG","2112":"MOR","2113":"MOR","2114":"MOR","2115":"AOF","2116":"AOF","2117":"FLA","2118":"FLA","2119":"TUN","2120":"TUN","2121":"TUN","2122":"TUN","2123":"TUN","2124":"PER","2125":"SOV","2126":"PER","2128":"SWI","2129":"SWI","2130":"SWI","2131":"SOV","2132":"NOR","2133":"NOR","2134":"NOR","2135":"NOR","2136":"NOR","2137":"NOR","2138":"NOR","2139":"NOR","2140":"NOR","2141":"NOR","2142":"SWE","2143":"SWE","2144":"SWE","2145":"SWE","2146":"SWE","2147":"SWE","2148":"EGY","2149":"LEB","2150":"LEB","2151":"LEB","2152":"MEX","2153":"ISR","2154":"JOR","2155":"JOR","2156":"SAU","2157":"SAU","2158":"SAU","2159":"SAU","2160":"YEM","2161":"YEM","2162":"ADE","2163":"ADE","2164":"ADE","2165":"OMA","2166":"OMA","2167":"OMA","2168":"OMA","2169":"GUL","2170":"GUL","2171":"GUL","2172":"GUL","2173":"ENG","2174":"ENG","2175":"ENG","2176":"IRE","2177":"IRE","2178":"IRE","2179":"IRE","2180":"IRE","2181":"IRE","2182":"IRE","2183":"IRE","2184":"PER","2185":"AFG","2186":"AFG","2187":"AFG","2188":"AFG","2189":"AFG","2190":"AFG","2191":"AFG","2192":"AFG","2193":"AFG","2194":"SOV","2195":"SOV","2196":"SOV","2197":"SOV","2198":"SOV","2199":"SOV","2200":"SOV","2201":"SOV","2202":"SOV","2203":"SOV","2204":"SOV","2205":"SOV","2206":"PAK","2207":"PAK","2208":"IND","2209":"BHU","2210":"IND","2211":"CZE","2212":"CZE","2213":"BUR","2214":"BUR","2215":"BUR","2216":"BUR","2217":"BUR","2218":"THA","2219":"THA","2220":"THA","2221":"THA","2222":"THA","2223":"THA","2224":"THA","2225":"THA","2226":"THA","2227":"THA","2228":"THA","2229":"CAM","2230":"CAM","2231":"THA","2232":"THA","2233":"THA","2234":"THA","2235":"THA","2236":"THA","2237":"MAL","2238":"LAO","2239":"LAO","2240":"LAO","2241":"LAO","2242":"LAO","2243":"LAO","2244":"LAO","2245":"LAO","2246":"LAO","2247":"CAM","2248":"CAM","2249":"CAM","2250":"CAM","2251":"CAM","2252":"CAM","2253":"VIN","2254":"VIN","2255":"VIN","2256":"VIN","2257":"VIN","2258":"VIN","2259":"MAL","2260":"THA","2261":"POL","2262":"INS","2263":"INS","2264":"INS","2265":"INS","2266":"INS","2267":"INS","2268":"INS","2269":"INS","2270":"INS","2271":"INS","2272":"INS","2273":"INS","2274":"INS","2275":"INS","2276":"INS","2277":"INS","2278":"INS","2279":"INS","2280":"INS","2281":"INS","2282":"INS","2283":"INS","2284":"INS","2285":"INS","2286":"INS","2287":"INS","2288":"INS","2289":"INS","2290":"INS","2291":"INS","2292":"INS","2293":"INS","2294":"SRK","2295":"SRK","2296":"SRK","2297":"SRK","2298":"INS","2299":"BRU","2300":"SBH","2301":"SBH","2302":"SBH","2303":"SBH","2304":"INS","2305":"INS","2306":"INS","2307":"INS","2308":"INS","2309":"INS","2310":"INS","2311":"INS","2312":"INS","2313":"INS","2314":"INS","2315":"INS","2316":"DNG","2317":"DNG","2318":"DNG","2319":"DNG","2320":"PAP","2321":"PAP","2322":"ENG","2323":"ENG","2324":"PHI","2325":"PRC","2326":"PRC","2327":"PRC","2328":"PRC","2329":"PRC","2330":"PRC","2331":"PRC","2332":"PRC","2333":"PRC","2334":"PRC","2335":"PRC","2336":"PRC","2337":"PRC","2338":"PRC","2339":"PRC","2340":"PRC","2341":"PRC","2342":"PRC","2343":"PRC","2344":"PRC","2345":"PRC","2346":"PRC","2347":"PRC","2348":"PRC","2349":"PRC","2350":"PRC","2351":"PRC","2352":"PRC","2353":"PRC","2354":"PRC","2355":"PRC","2356":"PRC","2357":"PRC","2358":"PRC","2359":"PRC","2360":"PRC","2361":"PRC","2362":"PRC","2363":"PRC","2364":"PRC","2365":"PRC","2366":"PRC","2367":"PRC","2368":"PRC","2369":"PRC","2370":"PRC","2371":"PRC","2372":"PRC","2373":"PRC","2374":"PRC","2375":"PRC","2376":"PRC","2377":"PRC","2378":"PRC","2379":"PRC","2380":"PRC","2381":"PRC","2382":"PRC","2383":"PRC","2384":"PRC","2385":"PRC","2386":"PRC","2387":"PRC","2388":"PRC","2389":"PRC","2390":"PRC","2391":"PRC","2392":"PRC","2393":"PRC","2394":"PRC","2395":"PRC","2396":"PRC","2397":"PRC","2398":"PRC","2399":"MON","2400":"MON","2401":"MON","2402":"MON","2403":"MON","2404":"MON","2405":"MON","2406":"PRC","2407":"PRC","2408":"PRC","2409":"PRC","2410":"PRC","2411":"PRC","2412":"PRC","2413":"PRC","2414":"PRC","2415":"PRC","2416":"PRC","2417":"PRC","2418":"PRC","2419":"PRC","2420":"PRC","2421":"PRC","2422":"PRC","2423":"PRC","2424":"PRC","2425":"PRC","2426":"PRC","2427":"PRC","2428":"PRC","2429":"PRC","2430":"PRC","2431":"PRC","2432":"PRC","2433":"PRC","2434":"PRC","2435":"PRC","2436":"PRC","2437":"PRC","2438":"PRC","2439":"PRC","2440":"PRC","2441":"PRC","2442":"GUY","2443":"GUC","2444":"SKN","2445":"COL","2446":"COL","2447":"COL","2448":"COL","2449":"COL","2450":"SOV","2451":"SOV","2452":"SOV","2458":"COL","2459":"PAK","2460":"PAK","2461":"AFG","2462":"SWE","2463":"DEN","2464":"AST","2465":"CAN","2466":"CAN","2467":"CAN","2468":"CAN","2469":"CAN","2470":"CAN","2471":"FRS","2472":"PRC","2473":"PRC","2474":"PRC","2475":"PRC","2476":"IND","2482":"NZL","2483":"NZL","2484":"NZL","2486":"NZL","2487":"JAP","2488":"PRC","2489":"CHI","2490":"USA","2491":"ENG","2492":"MLN","2493":"AST","2494":"NZL","2495":"USA","2496":"TON","2497":"NZL","2498":"TAH","2499":"NZL","2500":"USA","2501":"USA","2502":"USA","2503":"USA","2504":"NZL","2505":"TAH","2506":"TAH","2507":"TAH","2508":"CHL","2509":"CHL","2510":"CHL","2511":"ENG","2512":"BAH","2513":"JAM","2514":"BRA","2515":"CUR","2516":"CUR","2517":"FRS","2518":"USA","2519":"USA","2520":"USA","2521":"CUR","2522":"SKN","2523":"USA","2524":"COL","2525":"COL","2599":"ETH","2600":"ETH","2601":"ETH","2603":"ETH","2619":"SOV"},"del":{"AAA":"","AAB":"","AAC":"","AAF":"","AAG":"","AAJ":"","AAN":"","AAO":"","AAP":"","ADN":"COL","ALT":"SOV","AMR":"SOV","ARM":"SOV","AZH":"IND","BKR":"SOV","BKU":"NGA","BLR":"SOV","BRD":"RWA","BRY":"SOV","CAB":"ANG","CAF":"AEF","CAO":"AEF","CAU":"SOV","CHD":"AEF","CHT":"SOV","CLC":"COL","CLL":"COL","CME":"SOV","CRO":"YUG","DRL":"SOV","EST":"SOV","FAV":"SOV","FPF":"USA","FRC":"AEF","FWI":"ENG","GAB":"AEF","GAN":"PRC","GAY":"SOV","GNG":"PRC","GOR":"SOV","GUX":"PRC","GUZ":"PRC","HUK":"PHI","IBR":"SPR","IME":"ISR","IRK":"SOV","KAZ":"SOV","KEM":"SOV","KLT":"PAK","KMC":"SOV","KOM":"SOV","KRK":"SOV","KRS":"SOV","KYR":"SOV","LAT":"SOV","LIT":"SOV","MAG":"SOV","MAN":"PRC","MCG":"AEF","MCW":"SOV","MEN":"PRC","MGN":"SOV","MLW":"ZIM","MLY":"MAL","MNT":"YUG","NCA":"USA","NOV":"SOV","NRL":"SOV","OMO":"SOV","OMS":"SOV","ONG":"SOV","ORE":"SOV","OST":"SOV","PKT":"GER","PRM":"SOV","QIN":"PRC","SAM":"SOV","SBA":"SOV","SER":"YUG","SHX":"PRC","SLO":"CZE","SNS":"EGY","STC":"BOL","SVR":"SOV","TAJ":"SOV","TAR":"SOV","TIB":"PRC","TNS":"SOV","TOM":"SOV","TOP":"SOV","TRK":"SOV","TYM":"SOV","UKR":"SOV","ULS":"ENG","UPA":"PRU","URL":"SOV","UTL":"SOV","UZB":"SOV","VIS":"PHI","VOL":"SOV","VOR":"SOV","VYT":"SOV","WRS":"SOV","XIK":"PRC","XIN":"PRC","YAK":"SOV","YGR":"SOV","YUN":"PRC","ZAM":"ZIM","ZLT":"SOV","ZZZ":"AOF"},"dmz":{"15":0,"16":0,"183":0,"287":0,"486":0,"493":0,"605":0,"772":0,"788":0,"1005":0,"1328":0,"1452":0,"1467":0,"1625":0,"1626":0,"1635":0,"1650":0,"1737":0,"1739":0,"2078":0,"2322":0,"2323":0,"2368":0,"2369":0,"2370":0,"2371":0,"2372":0,"2373":0,"2389":0,"2438":0,"2447":0,"2448":0,"2449":0},"ctl":{},"fac":{"set":{"ADE":"","AEF":"","AES":"","AFG":"","ALB":"U2","ANG":"","AOF":"","ARG":"","AST":"U3","AUS":"","BAH":"","BEL":"U1","BHU":"","BLZ":"","BOL":"","BRA":"","BRB":"","BRM":"","BRU":"","BSM":"","BTS":"","BUL":"U2","BUR":"","CAM":"","CAN":"U1","CHI":"","CHL":"","CMR":"","COG":"","COL":"","COS":"","CPV":"","CUB":"","CUR":"","CYL":"","CZE":"U2","DDR":"U2","DEN":"U1","DNG":"","DOM":"","ECU":"","EGY":"","ELS":"","ENG":"U1","EQG":"","ETH":"","FAR":"U1","FIJ":"","FIN":"","FLA":"","FRS":"U1","GAM":"","GER":"U1","GHA":"","GNB":"","GRE":"U1","GRN":"U1","GUA":"","GUC":"","GUL":"","GUY":"","HAI":"","HOL":"U1","HON":"","HUN":"U2","ICE":"U1","IEA":"","IND":"","INS":"","IRE":"","IRQ":"","ISR":"","ITA":"U1","JAM":"","JAP":"","JOR":"","KEN":"","KOR":"","LAO":"","LBA":"","LEB":"","LIB":"","LTH":"","LUX":"U1","MAD":"","MAL":"","MEX":"","MLN":"","MOC":"","MON":"","MOR":"","MRI":"","MZB":"","NAM":"","NEP":"","NGA":"","NIC":"","NOR":"U1","NZL":"U3","OMA":"","PAD":"","PAK":"U3","PAN":"","PAP":"U3","PAR":"","PER":"","PHI":"U3","POL":"U2","POR":"U1","PRC":"","PRK":"","PRU":"","REU":"","ROM":"U2","RWA":"","SAF":"","SAO":"","SAU":"","SBH":"","SHO":"","SIE":"","SIK":"","SKN":"","SNM":"","SOV":"U2","SPR":"","SRK":"","SUD":"","SUR":"","SVI":"","SWE":"","SWI":"","SWZ":"","TAH":"","THA":"U3","TIM":"","TNZ":"","TON":"","TRI":"","TUN":"","TUR":"U1","UGD":"","URG":"","USA":"U1","VAC":"","VEN":"","VIC":"","VIN":"","WSA":"","YEM":"","YUG":"","ZIM":"","ZZB":""},"add":{"U1":{"zh":"北大西洋公约组织","en":"NATO","leader":"USA"},"U2":{"zh":"华沙条约组织","en":"Warsaw Pact","leader":"SOV"},"U3":{"zh":"东南亚条约组织","en":"SEATO","leader":"AST"}},"mod":{},"del":{"triumvirate":1,"Organization_of_Free_Nations":1,"Japanese_Co-Prosperity_Sphere":1,"Einheitspakt":1}}}}},"picture":null,"header":null,"politics":{"spirits":[],"ministers":[]},"ttIcons":[],"decImages":{},"skinImages":{},"scopedImages":{}};
  const BUILTIN_KN_EU = {"format":"tno-event-maker","version":1,"doc":{"type":"map","title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"header":"generic_news_header","nuke":false,"showMinimize":true,"tooltipFor":-1,"picture":{"fit":"cover","zoom":1,"ox":0,"oy":0,"frame":"frame","filter":"super"},"render":{"pad":0,"bg":""},"export":{"ns":"kn_1950_europe","num":1},"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","progress":0.15,"pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"groups":[],"sections":[],"laws":[],"scoped":{"event":{"title":"熊已苏醒","desc":"来自§Y乌拉尔前线§!的报告显示，西俄革命阵线已经发动了新一轮攻势。\n\n将军们向我们保证防线能够守住，但§R伤亡报告§!却说明了另一回事。","options":[{"text":"我们坚守阵地。","tooltip":"","effects":""},{"text":"准备撤离鄂木斯克。","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"super":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"tfr_super":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"map":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]}},"focuses":[],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"map":{"region":"欧洲","focus":"","highlight":"","lang":"zh","mode":"political","rivers":true,"states":true,"provinces":true,"occBorders":true,"width":2000,"tags":{"add":{"AUS":{"zh":"内莱塔尼亚联盟","en":"Cisleithanian Union","c":[255,175,185]},"BEL":{"zh":"比利时托管地","en":"Mandate for Belgium","c":[245,95,115]},"CZE":{"zh":"捷克国","en":"Czech State","c":[20,175,110]},"DDR":{"zh":"德意志人民国","en":"German People's State","c":[45,145,55]},"HOL":{"zh":"荷兰托管地","en":"Mandate for the Netherlands","c":[255,105,30]},"LBA":{"zh":"的黎波里塔尼亚共和国","en":"Tripolitanian Republic","c":[145,95,145]},"POL":{"zh":"波兰共和国","en":"Polish Republic","c":[160,235,115]},"SOV":{"zh":"俄罗斯国民人民共和国","en":"Russian National People's Republic","c":[18,110,35]},"SPR":{"zh":"伊比利亚联邦","en":"Iberian Federation","c":[255,130,155]}},"mod":{"ALB":{"zh":"阿尔巴尼亚社会主义共和国","en":"Socialist Republic of Albania","c":[255,20,70]},"BUL":{"zh":"保加利亚沙皇国","en":"Tsardom of Bulgaria","c":[30,155,50]},"CRO":{"zh":"南斯拉夫社会主义共和国","en":"Socialist Republic of Yugoslavia","c":[240,70,50]},"DEN":{"zh":"丹麦王国","en":"Kingdom of Denmark","c":[185,135,75]},"EGY":{"zh":"埃及王国","en":"Kingdom of Egypt","c":[215,190,55]},"ENG":{"zh":"不列颠联盟","en":"Union of Britain","c":[245,35,45]},"FLA":{"zh":"阿尔及利亚人民共和国","en":"People's Republic of Algeria","c":[125,135,145]},"FRS":{"zh":"法兰西公社共和国","en":"French Communal Republic","c":[195,25,55]},"GER":{"zh":"德意志社会主义共和国","en":"German Socialist Republic","c":[165,18,22]},"GRE":{"zh":"希腊王国","en":"Kingdom of Greece","c":[35,215,185]},"HUN":{"zh":"匈牙利国","en":"Hungarian State","c":[185,125,65]},"ICE":{"zh":"冰岛王国","en":"Kingdom of Iceland","c":[105,145,195]},"IRE":{"zh":"爱尔兰共和国","en":"Republic of Ireland","c":[210,180,95]},"IRQ":{"zh":"伊拉克共和国","en":"Republic of Iraq","c":[175,105,60]},"ITA":{"zh":"意大利社会主义共和国","en":"Italian Socialist Republic","c":[220,40,105]},"MOR":{"zh":"摩洛哥王国","en":"Kingdom of Morocco","c":[225,130,50]},"NOR":{"zh":"挪威王国","en":"Kingdom of Norway","c":[155,185,215]},"OMA":{"zh":"阿曼伊玛目国","en":"Imamate of Oman","c":[145,165,195]},"PER":{"zh":"伊朗共和国","en":"Republic of Iran","c":[25,145,105]},"ROM":{"zh":"军团罗马尼亚王国","en":"Legionary Kingdom of Romania","c":[145,195,35]},"SAU":{"zh":"沙特阿拉伯王国","en":"Kingdom of Saudi Arabia","c":[245,195,55]},"SER":{"zh":"南斯拉夫王国","en":"Kingdom of Yugoslavia","c":[105,210,165]},"SLO":{"zh":"斯洛伐克共和国","en":"Slovak Republic","c":[205,220,65]},"SWE":{"zh":"瑞典王国","en":"Kingdom of Sweden","c":[55,135,215]},"SWI":{"zh":"瑞士联邦","en":"Swiss Confederation","c":[235,230,215]},"TUN":{"zh":"突尼斯共和国","en":"Tunisian Republic","c":[190,145,95]},"TUR":{"zh":"土耳其共和国","en":"Turkish Republic","c":[115,165,75]},"YEM":{"zh":"也门王国","en":"Kingdom of Yemen","c":[210,130,60]}},"own":{"1":"FRS","2":"ITA","3":"SWI","4":"AUS","5":"SOV","6":"BEL","7":"HOL","8":"GER","9":"AUS","10":"POL","11":"SOV","12":"SOV","13":"SOV","14":"FRS","15":"FRS","16":"FRS","17":"FRS","18":"FRS","19":"FRS","20":"FRS","21":"FRS","22":"FRS","23":"FRS","24":"FRS","25":"FRS","26":"FRS","27":"FRS","28":"FRS","29":"FRS","30":"FRS","31":"FRS","32":"FRS","33":"FRS","34":"BEL","35":"HOL","36":"HOL","37":"DEN","38":"SWE","39":"AUS","40":"SOV","41":"SPR","42":"GER","43":"HUN","44":"ALB","45":"SER","46":"ROM","47":"GRE","48":"BUL","49":"TUR","50":"GER","51":"GER","52":"GER","53":"GER","54":"GER","55":"GER","56":"GER","57":"GER","58":"GER","59":"GER","60":"GER","61":"GER","62":"AUS","63":"DDR","64":"GER","65":"GER","66":"DDR","67":"DDR","68":"GER","69":"AUS","70":"SLO","71":"SLO","72":"GER","73":"SOV","74":"HOL","75":"CZE","76":"ROM","77":"BUL","78":"ROM","79":"SOV","80":"ROM","81":"ROM","82":"ROM","83":"ROM","84":"ROM","85":"POL","86":"AUS","87":"POL","88":"POL","89":"SOV","90":"POL","91":"SOV","92":"POL","93":"SOV","94":"AUS","95":"SOV","96":"SOV","97":"SOV","98":"CRO","99":"DEN","100":"ICE","101":"DEN","102":"CRO","103":"CRO","104":"CRO","105":"SER","106":"ALB","107":"SER","108":"SER","109":"CRO","110":"NOR","111":"SOV","112":"SPR","113":"IRE","114":"ITA","115":"ITA","116":"ITA","117":"ITA","118":"SPR","119":"IRE","120":"ENG","121":"ENG","122":"ENG","123":"ENG","124":"SWE","125":"ENG","126":"ENG","127":"ENG","128":"ENG","129":"ENG","130":"ENG","131":"ENG","132":"ENG","133":"ENG","134":"IRE","135":"IRE","136":"ENG","137":"SOV","138":"SWE","139":"SWE","140":"SWE","141":"SWE","142":"NOR","143":"NOR","144":"NOR","145":"SOV","147":"SOV","148":"SOV","150":"SOV","151":"SWI","152":"AUS","153":"AUS","154":"HUN","155":"HUN","156":"ITA","157":"ITA","158":"ITA","159":"ITA","160":"ITA","161":"ITA","162":"ITA","163":"GRE","164":"GRE","165":"SPR","166":"SPR","167":"SPR","168":"SPR","169":"SPR","170":"SPR","171":"SPR","172":"SPR","173":"SPR","174":"SPR","175":"SPR","176":"SPR","177":"SPR","178":"SPR","179":"SPR","180":"SPR","181":"SPR","182":"GRE","183":"GRE","184":"BUL","185":"GRE","186":"GRE","187":"GRE","188":"GER","189":"SOV","190":"SOV","191":"SOV","192":"SOV","193":"SER","194":"SOV","195":"SOV","196":"SOV","197":"SOV","198":"SOV","199":"SOV","200":"SOV","201":"SOV","202":"SOV","203":"SER","204":"SOV","206":"SOV","207":"SOV","209":"SOV","210":"SOV","211":"BUL","212":"BUL","213":"SOV","214":"SOV","215":"SOV","216":"SOV","217":"SOV","218":"SOV","219":"SOV","221":"SOV","222":"SOV","224":"SOV","225":"SOV","226":"SOV","227":"SOV","228":"SOV","229":"SOV","230":"SOV","231":"SOV","232":"SOV","233":"CRO","234":"SOV","235":"SOV","237":"SOV","238":"SOV","239":"SOV","241":"SOV","242":"SOV","243":"SOV","244":"SOV","245":"SOV","246":"SOV","247":"SOV","249":"SOV","250":"SOV","251":"SOV","252":"SOV","256":"SOV","257":"SOV","259":"SOV","260":"SOV","262":"SOV","263":"SOV","264":"SOV","266":"PER","272":"SEN","273":"EGY","290":"MOR","291":"IRQ","292":"SAU","293":"YEM","294":"OMA","296":"SPR","333":"NRB","337":"DEN","338":"ENG","339":"TUR","340":"TUR","341":"TUR","342":"TUR","343":"TUR","344":"TUR","345":"TUR","346":"TUR","347":"TUR","348":"TUR","349":"TUR","350":"EGY","351":"SOV","352":"TUR","353":"TUR","354":"TUR","355":"TUR","356":"TUR","397":"SOV","398":"SOV","399":"SOV","400":"SOV","401":"SOV","402":"SOV","403":"SOV","404":"SOV","405":"SOV","406":"SOV","407":"SOV","410":"PER","411":"PER","412":"PER","413":"PER","414":"PER","416":"PER","417":"PER","418":"PER","419":"PER","420":"PER","421":"PER","446":"EGY","447":"EGY","448":"LBA","449":"LBA","450":"EGY","451":"EGY","452":"EGY","453":"EGY","454":"EGY","455":"EGY","456":"EGY","457":"EGY","458":"TUN","459":"FLA","460":"FLA","461":"MOR","462":"MOR","470":"EGY","473":"EGY","513":"FLA","514":"FLA","515":"AYR","516":"SOV","544":"GRO","546":"GRO","548":"GRO","549":"EGY","551":"EGY","552":"EGY","553":"EGY","554":"EGY","556":"GUI","557":"AZW","561":"SOV","562":"SOV","563":"SOV","564":"SOV","565":"SOV","566":"SOV","567":"SOV","568":"SOV","569":"SOV","570":"SOV","571":"SOV","572":"SOV","573":"SOV","574":"SOV","575":"SOV","576":"SOV","577":"SOV","578":"SOV","579":"SOV","580":"SOV","581":"SOV","582":"SOV","583":"SOV","584":"SOV","585":"SOV","586":"SOV","587":"SOV","588":"SOV","589":"SOV","590":"SOV","624":"UPH","625":"UPH","627":"UPH","628":"UPH","637":"SOV","644":"SOV","651":"SOV","652":"SOV","653":"SOV","654":"SOV","656":"IRQ","658":"SAU","659":"YEM","661":"LBA","662":"GRE","663":"EGY","664":"HUN","665":"TUN","666":"SWE","675":"IRQ","676":"IRQ","677":"EGY","678":"SAU","679":"EGY","680":"EGY","697":"SPR","698":"SPR","699":"MOR","701":"SEN","702":"SPR","705":"SPR","708":"GRO","709":"ENG","731":"GRE","732":"SOV","735":"FRS","736":"ITA","742":"SOV","743":"ITA","744":"DEN","745":"SER","746":"CRO","747":"FRS","748":"GRO","750":"SOV","752":"SOV","753":"SOV","754":"SOV","755":"SOV","756":"SOV","757":"SOV","758":"SOV","759":"SOV","760":"SOV","761":"SOV","770":"CRO","771":"HUN","773":"SOV","774":"DEN","775":"GER","776":"GER","777":"ENG","779":"FFR","780":"FFR","781":"IRQ","782":"EGY","784":"FLA","785":"FLA","786":"FRS","787":"FRS","788":"FRS","789":"FRS","790":"FRS","791":"FRS","792":"FRS","807":"NRB","808":"NRB","825":"YOR","828":"GUI","829":"SEN","830":"SEN","831":"HAU","832":"HAU","834":"BKF","835":"HAU","836":"MLI","837":"MLI","838":"GUI","839":"MAU","844":"SOV","845":"SOV","846":"SOV","847":"SOV","848":"SOV","849":"SOV","850":"SOV","851":"SOV","852":"SOV","853":"SOV","854":"SOV","855":"SOV","856":"SOV","857":"SOV","858":"SOV","859":"SOV","860":"SOV","861":"SOV","862":"SOV","863":"SOV","864":"SOV","865":"SOV","866":"SOV","867":"SOV","868":"SOV","869":"SOV","870":"SOV","871":"SOV","879":"GRO","880":"GRO","881":"GRO","882":"DAH","883":"DAH","885":"ENG","886":"SOV","887":"SOV","888":"SOV","889":"SOV","890":"SOV","891":"SOV","896":"NOR","897":"NOR","898":"NOR","899":"NOR","908":"YEM","909":"YEM","910":"YEM","911":"YEM","912":"YEM","913":"OMA","914":"OMA","915":"OMA","916":"IRQ","917":"YEM","918":"YEM","919":"SAU","920":"EGY","921":"EGY","922":"SAU","923":"SAU","924":"IRQ","925":"YEM","941":"DAH","943":"SOV","965":"EGY","968":"SER","969":"SER","971":"PER","972":"PER","973":"PER","974":"PER","975":"PER","976":"PER","977":"PER","978":"PER","979":"PER","982":"SPR","983":"SPR","984":"SPR","985":"SPR","986":"SPR","987":"SPR","988":"SPR","989":"SWE","990":"DEN","991":"DEN","993":"SPR","994":"SPR","995":"SPR","996":"SPR","997":"SPR","998":"SPR","999":"SPR","1000":"SPR","1001":"SPR","1002":"SPR","1003":"SPR","1004":"SPR","1005":"MOR","1006":"FLA","1007":"FLA","1008":"MOR","1009":"MAU","1010":"MAU","1011":"MAU","1012":"SPR","1013":"SPR","1025":"AUS","1026":"GER","1052":"GRO","1053":"GRO","1054":"GRO","1058":"GRO","1059":"GRO","1060":"GRO","1061":"GRO","1062":"GRO","1064":"GRO","1065":"GRO","1066":"GRO","1067":"GRO","1068":"GRO","1069":"GRO","1070":"GRO","1071":"GRO","1072":"GRO","1073":"GRO","1074":"GRO","1075":"GRO","1076":"GRO","1077":"GRO","1078":"GRO","1079":"GRO","1080":"GRO","1081":"GRO","1082":"GRO","1083":"GRO","1084":"GRO","1085":"GRO","1086":"GRO","1087":"GRO","1088":"GRO","1089":"GRO","1090":"GRO","1115":"EGY","1116":"EGY","1118":"GRO","1119":"EGY","1120":"EGY","1121":"EGY","1122":"EGY","1123":"EGY","1124":"EGY","1125":"EGY","1126":"EGY","1127":"EGY","1128":"EGY","1129":"EGY","1130":"EGY","1131":"EGY","1132":"EGY","1133":"EGY","1134":"EGY","1135":"EGY","1136":"EGY","1137":"LBA","1138":"GRE","1139":"GRE","1140":"LBA","1141":"LBA","1142":"TUN","1143":"FLA","1144":"FLA","1145":"FLA","1146":"FLA","1147":"FLA","1148":"FLA","1149":"FLA","1150":"MOR","1151":"MOR","1152":"MOR","1153":"MOR","1154":"FLA","1155":"MOR","1156":"MOR","1157":"MAU","1158":"MAU","1159":"MAU","1160":"EGY","1161":"FLA","1179":"EGY","1188":"YOR","1190":"AYR","1191":"AYR","1192":"AYR","1193":"AYR","1208":"FFR","1209":"FFR","1210":"FFR","1216":"HAU","1217":"BKF","1218":"HAU","1219":"HAU","1220":"HAU","1221":"HAU","1222":"AYR","1223":"SEN","1224":"GUI","1225":"MLI","1226":"HAU","1227":"MLI","1228":"AZW","1229":"AZW","1230":"MLI","1231":"MLI","1232":"AZW","1233":"AZW","1235":"AZW","1240":"EGY","1241":"EGY","1242":"EGY","1243":"EGY","1244":"EGY","1245":"EGY","1246":"EGY","1247":"SAU","1248":"EGY","1262":"GRE","1263":"GRE","1264":"GRE","1267":"TUR","1268":"BUL","1269":"BUL","1270":"BUL","1271":"BUL","1272":"SER","1273":"SER","1274":"SER","1275":"SER","1276":"SER","1277":"SER","1278":"CRO","1279":"CRO","1280":"CRO","1281":"ROM","1282":"SOV","1283":"BUL","1284":"ROM","1285":"ROM","1286":"ROM","1287":"ROM","1288":"ROM","1289":"ROM","1290":"HUN","1291":"HUN","1292":"HUN","1293":"SOV","1294":"GRE","1295":"ALB","1296":"ENG","1298":"SWI","1299":"SWI","1300":"ENG","1301":"ENG","1304":"EGY","1305":"EGY","1306":"EGY","1315":"IRE","1320":"ENG","1321":"ENG","1322":"ENG","1323":"ITA","1324":"ITA","1325":"ITA","1326":"SER","1327":"ITA","1328":"GRE","1333":"IRQ","1334":"IRQ","1335":"SAU","1336":"OMA","1352":"IRE","1353":"IRE","1354":"IRE","1355":"IRE","1356":"IRE","1357":"IRE","1358":"IRE","1359":"SOV","1360":"PER","1361":"PER","1362":"PER","1363":"PER","1365":"EGY","1366":"EGY","1367":"EGY","1368":"EGY","1369":"EGY","1370":"EGY","1371":"EGY","1372":"DEN","1373":"GER","1374":"IRE","1375":"ENG","1376":"ITA","1377":"FRS","1378":"SPR","1379":"ITA","1380":"POL","1381":"POL","1382":"POL","1383":"POL","1384":"POL","1385":"POL","1386":"POL","1387":"SOV","1388":"SOV","1389":"POL","1390":"POL","1391":"SOV","1392":"SOV","1393":"SOV","1394":"SOV","1395":"SOV","1396":"SOV","1397":"SOV","1398":"SOV","1399":"SOV","1400":"SOV","1401":"SOV","1402":"SOV","1403":"SOV","1404":"SOV","1405":"SOV","1406":"SOV","1407":"SOV","1421":"SOV","1426":"SOV","1427":"SOV","1428":"SOV","1429":"SOV","1430":"SOV","1431":"SOV","1434":"SOV","1435":"SOV","1436":"SOV","1437":"EGY","1440":"SOV","1441":"SOV","1442":"SOV","1443":"SOV","1445":"ITA","1446":"EGY","1447":"EGY","1448":"TUR","1449":"EGY","1450":"EGY","1455":"SPH","1456":"SPH","1459":"UPH","1460":"UPH","1461":"UPH","1462":"UPH","1463":"UPH","1466":"SOV","1467":"SOV","1468":"SOV","1532":"SOV","1539":"AZW","1540":"MLI","1541":"BKF","1542":"HAU","1543":"AYR","1545":"SPR","1546":"SPR","1547":"SPR","1548":"SPR","1549":"SPR","1552":"SOV","1553":"SER","1554":"SOV","1555":"SER","1556":"SOV","1558":"SOV","1559":"SOV","1560":"SOV","1561":"SOV","1562":"CRO","1563":"CRO","1564":"SOV","1565":"SOV","1566":"ENG","1567":"SOV","1568":"SOV","1604":"MLI","1609":"FRS","1611":"FRS","1612":"MOR","1613":"FRS","1625":"FRS","1626":"FRS","1635":"FRS","1672":"SPR","1673":"SPR","1674":"SPR","1701":"SPR","1702":"SPR","1704":"BUL","1705":"YEM","1712":"SOV","1714":"BUL","1716":"SOV","1717":"SOV","1718":"SOV","1719":"BUL","1720":"SOV","1721":"SOV","1722":"SOV","1723":"SOV","1725":"CRO","1726":"SER","1730":"SOV","1731":"SER","1732":"SER","1733":"FRS","1734":"BEL","1750":"GRO","1751":"GRO","1752":"GRO","1758":"FLA","1759":"FLA","1760":"FLA","1761":"FLA","1762":"SLO","1763":"SLO","1772":"AUS","1773":"IRQ","1774":"IRQ","1775":"IRQ","1776":"IRQ","1777":"IRQ","1778":"IRQ","1779":"IRQ","1780":"IRQ","1781":"IRQ","1782":"EGY","1783":"EGY","1784":"EGY","1785":"EGY","1786":"EGY","1787":"EGY","1788":"EGY","1789":"SAU","1790":"SWE","1791":"SWE","1792":"SWE","1793":"SWE","1794":"SWE","1795":"SWE","1796":"SWE","1797":"SWE","1798":"SWE","1799":"SWE","1800":"SWE","1801":"SWE","1802":"SOV","1803":"SOV","1804":"SOV","1805":"SOV","1806":"SOV","1807":"SOV","1808":"SOV","1809":"GER","1810":"GER","1811":"GER","1812":"FRS","1813":"GER","1814":"GER","1815":"GER","1886":"HOL","1887":"SOV","1965":"SOV","1966":"SOV","1976":"SER","1978":"GRE","1979":"ALB","1980":"SER","1982":"BUL","1983":"BUL","1984":"BUL","1985":"BUL","1986":"TUR","1987":"TUR","1988":"EGY","1989":"TUR","1990":"TUR","1991":"EGY","1992":"EGY","1993":"IRQ","1994":"ENG","1995":"ENG","1996":"ENG","1997":"ENG","1998":"ENG","1999":"ENG","2000":"ENG","2001":"ENG","2002":"ENG","2003":"ENG","2004":"ENG","2005":"ENG","2006":"ENG","2007":"ENG","2008":"ENG","2009":"ENG","2010":"ENG","2011":"ENG","2012":"ENG","2013":"ENG","2014":"ENG","2015":"ENG","2063":"NOR","2089":"NOR","2096":"NOR","2097":"NOR","2098":"SOV","2099":"SOV","2110":"CRO","2111":"CRO","2112":"MOR","2113":"MOR","2114":"MOR","2115":"MAU","2116":"MAU","2117":"FLA","2118":"FLA","2119":"TUN","2120":"TUN","2121":"TUN","2122":"TUN","2123":"TUN","2124":"PER","2125":"SOV","2126":"PER","2128":"GER","2129":"SWI","2130":"SWI","2131":"SOV","2132":"NOR","2133":"NOR","2134":"NOR","2135":"NOR","2136":"NOR","2137":"NOR","2138":"NOR","2139":"NOR","2140":"NOR","2141":"NOR","2142":"NOR","2143":"SWE","2144":"SWE","2145":"SWE","2146":"SWE","2147":"SWE","2148":"EGY","2149":"EGY","2150":"EGY","2151":"EGY","2153":"EGY","2154":"EGY","2155":"EGY","2156":"EGY","2157":"YEM","2158":"SAU","2159":"SAU","2160":"YEM","2161":"YEM","2162":"YEM","2163":"YEM","2164":"YEM","2165":"OMA","2166":"OMA","2167":"OMA","2168":"OMA","2169":"SAU","2170":"SAU","2171":"SAU","2172":"SAU","2173":"IRE","2174":"IRE","2175":"IRE","2176":"IRE","2177":"IRE","2178":"IRE","2179":"IRE","2180":"IRE","2181":"IRE","2182":"IRE","2183":"IRE","2184":"PER","2194":"SOV","2195":"SOV","2196":"SOV","2197":"SOV","2198":"SOV","2199":"SOV","2200":"SOV","2201":"SOV","2202":"SOV","2203":"SOV","2204":"SOV","2205":"SOV","2211":"SLO","2212":"SLO","2261":"POL","2294":"NRB","2295":"NRB","2296":"NRB","2297":"NRB","2298":"NRB","2299":"NRB","2300":"NRB","2301":"NRB","2302":"NRB","2303":"NRB","2322":"GRE","2323":"GRE","2450":"SOV","2451":"SOV","2452":"SOV","2459":"OMA","2462":"SWE","2463":"DEN","2471":"FRS","2619":"SOV"},"del":{"AES":"","ALT":"","AMR":"","ARM":"","BKR":"","BKU":"","BLR":"","BRY":"","CAU":"","CHT":"","DRL":"","EST":"","FAR":"","FAV":"","FIN":"","GAY":"","GOR":"","GRN":"","GUL":"","IBR":"","IME":"","IRK":"","JOR":"","KAZ":"","KEM":"","KMC":"","KOM":"","KRK":"","KRS":"","KYR":"","LAT":"","LEB":"","LIT":"","MAG":"","MCW":"","MGN":"","MNT":"","MOC":"","NOV":"","NRL":"","OMO":"","OMS":"","ONG":"","ORE":"","OST":"","PAD":"","PRM":"","SAM":"","SBA":"","SNM":"","SNS":"","SVR":"","TAJ":"","TAR":"","TNS":"","TOM":"","TRK":"","TYM":"","UKR":"","ULS":"","URL":"","UTL":"","UZB":"","VAC":"","VOL":"","VOR":"","VYT":"","WRS":"","YAK":"","YGR":"","ZLT":""},"dmz":{"15":0,"16":0,"183":0,"287":0,"486":0,"493":0,"605":0,"772":0,"788":0,"1005":0,"1328":0,"1452":0,"1467":0,"1625":0,"1626":0,"1635":0,"1650":0,"1737":0,"1739":0,"2078":0,"2322":0,"2323":0,"2368":0,"2369":0,"2370":0,"2371":0,"2372":0,"2373":0,"2389":0,"2438":0,"2447":0,"2448":0,"2449":0},"ctl":{"349":"GER","421":"CZE","444":"DDR","469":"DDR","478":"DDR","506":"POL","514":"DDR","537":"DDR","569":"AUS","573":"DDR","599":"CRO","687":"ROM","806":"EGY","936":"BUL","1463":"TUR","3340":"GER","3351":"POL","3414":"CZE","3473":"DDR","3514":"DDR","3526":"BUL","3572":"DDR","3583":"CZE","6236":"DDR","6259":"POL","6321":"POL","6375":"POL","6464":"POL","6485":"CZE","6559":"DDR","6567":"POL","6631":"ITA","7454":"SOV","7530":"TUR","9290":"POL","9316":"POL","9346":"POL","9372":"POL","9388":"GER","9412":"POL","9496":"DDR","9598":"ITA","9837":"BUL","9912":"TUR","10163":"BUL","10403":"SOV","10472":"SOV","10497":"TUR","11366":"DEN","11385":"POL","11386":"POL","11401":"DDR","11414":"DDR","11415":"DDR","11478":"DDR","11492":"POL","11746":"EGY","11753":"SOV","12376":"SOV","12476":"TUR","13278":"CRO","15837":"GER","15838":"POL","15839":"POL","15840":"POL","16236":"TUR","16238":"TUR","16244":"TUR","16246":"EGY","16248":"EGY","16250":"EGY","16256":"EGY","18003":"CRO","18119":"AUS","18122":"AUS","18195":"BUL","18201":"ROM","18462":"SOV"},"fac":{"set":{"AAA":"","AAB":"","AAC":"","AAF":"","AAG":"","AAJ":"","AAN":"","AAO":"","AFG":"","ALB":"U1","ANG":"","ARG":"","AST":"","AUS":"U1","AYR":"","AZH":"","AZW":"","BAH":"","BEL":"U1","BHU":"","BKF":"","BLZ":"","BOL":"","BRA":"","BRB":"","BUL":"U2","BUR":"","CAM":"","CAN":"","CAO":"","CHD":"","CHI":"","CHL":"","CLC":"","CLL":"","COG":"","COL":"","COS":"","CRO":"U1","CUB":"","CYL":"","CZE":"U2","DAH":"","DDR":"U2","DEN":"U4","DOM":"","ECU":"","EGY":"U3","ELS":"","ENG":"U1","FFR":"","FIJ":"","FLA":"","FRS":"U1","FWI":"","GAN":"","GER":"U1","GHA":"","GNG":"","GRE":"U2","GRO":"","GUA":"","GUC":"","GUI":"","GUX":"","GUY":"","GUZ":"","HAI":"","HAU":"","HOL":"U1","HON":"","HUN":"","ICE":"U4","IEA":"","IND":"","INS":"","IRE":"","IRQ":"U3","ITA":"U1","JAM":"","JAP":"","KLT":"","LAO":"","LBA":"U3","LIB":"","MAD":"","MAN":"","MAU":"","MEN":"","MEX":"","MLI":"","MLY":"","MOR":"","NEP":"","NIC":"","NOR":"U4","NRB":"","NZL":"","OMA":"","PAK":"","PAN":"","PAR":"","PER":"U2","PHI":"","POL":"U2","PRC":"","PRU":"","QIN":"","ROM":"U2","SAF":"","SAU":"U3","SEN":"","SER":"U2","SHO":"","SHX":"","SIE":"","SIK":"","SKN":"","SLO":"U2","SOV":"U2","SPH":"","SPR":"U1","STC":"","SUR":"","SVI":"","SWE":"U4","SWI":"","THA":"","TIB":"","TRI":"","TUN":"","TUR":"U2","UPH":"","URG":"","USA":"","VEN":"","VIC":"","VIN":"","XIK":"","XIN":"","YEM":"U3","YOR":"","YUN":""},"add":{"U1":{"zh":"国际工人武装力量 (INFOR)","en":"INFOR","leader":"FRS"},"U2":{"zh":"萨拉托夫公约 (SARPAC)","en":"SARPAC","leader":"SOV"},"U3":{"zh":"开罗条约组织","en":"Cairo Pact","leader":"EGY"},"U4":{"zh":"北大西洋公约 (北欧中立)","en":"North Atlantic Pact","leader":"SWE"}},"mod":{},"del":{"triumvirate":1,"Organization_of_Free_Nations":1,"Japanese_Co-Prosperity_Sphere":1,"Einheitspakt":1}}}}},"picture":null,"header":null,"politics":{"spirits":[],"ministers":[]},"ttIcons":[],"decImages":{},"skinImages":{},"scopedImages":{}};
  const BUILTIN_1962 = {"format":"tno-event-maker","version":1,"doc":{"type":"map","title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"header":"generic_news_header","nuke":false,"showMinimize":true,"tooltipFor":-1,"picture":{"fit":"cover","zoom":1,"ox":0,"oy":0,"frame":"frame","filter":"super"},"render":{"pad":0,"bg":""},"export":{"ns":"tno_1962","num":1},"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","progress":0.15,"pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"groups":[],"sections":[],"laws":[],"scoped":{"event":{"title":"熊已苏醒","desc":"来自§Y乌拉尔前线§!的报告显示，西俄革命阵线已经发动了新一轮攻势。\n\n将军们向我们保证防线能够守住，但§R伤亡报告§!却说明了另一回事。","options":[{"text":"我们坚守阵地。","tooltip":"","effects":""},{"text":"准备撤离鄂木斯克。","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"super":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"tfr_super":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]},"map":{"title":"The Bear Awakens","desc":"Reports from the §YUral front§! indicate that the West Russian Revolutionary Front has begun a new offensive.\n\nOur generals assure us the line will hold, but the §Rcasualty reports§! say otherwise.","options":[{"text":"We stand firm.","tooltip":"","effects":""},{"text":"Prepare the evacuation of Omsk.","tooltip":"","effects":""}],"tooltipFor":-1,"progress":0.15,"country":"大日耳曼国","faction":"团结协定","leader":"阿道夫·希特勒","party":"纳粹党","ideology":"民族社会主义","ideologyIcon":"national_socialism_group","elections":"下一次大选6月 1962","focus":"千年永存","pie":[{"ideology":"national_socialism","value":85},{"ideology":"paternalism","value":3},{"ideology":"liberalism","value":9},{"ideology":"socialist","value":3}],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"focuses":[]}},"focuses":[],"categories":[{"label":"政府首脑","icon":1,"count":1},{"label":"内阁顾问","icon":3,"count":3}],"map":{"region":"世界","focus":"","highlight":"","lang":"zh","mode":"political","rivers":true,"states":true,"provinces":true,"occBorders":false,"width":2000,"tags":{"add":{},"mod":{},"own":{},"del":{},"dmz":{},"ctl":{},"fac":{"set":{},"add":{},"mod":{},"del":{}}}}},"picture":null,"header":null,"politics":{"spirits":[],"ministers":[]},"ttIcons":[],"decImages":{},"skinImages":{},"scopedImages":{}};

  const BUILTIN_PRESETS = [
    {
      id: 'builtin_1958',
      name: '1958 现实世界',
      sub: '冷战版图 · TNO 原版配色 · 北约/华约/SEATO',
      badge: '1958',
      data: BUILTIN_1958,
      filename: '1958_world.tnoevent.json'
    },
    {
      id: 'builtin_kn_eu',
      name: 'KN 1950 欧洲开局 (高精小省版)',
      sub: '赤夜 Krasnacht · 15处HoI4省级精修 · INFOR红 vs SARPAC绿',
      badge: 'KN',
      data: BUILTIN_KN_EU,
      filename: 'kn_1950_europe.tnoevent.json'
    },
    {
      id: 'builtin_1962',
      name: '1962 TNO 原版',
      sub: '恢复默认 TNO 1962 政治与阵营底图',
      badge: '1962',
      data: BUILTIN_1962,
      filename: '1962_tno_default.tnoevent.json'
    }
  ];

  let activePresetId = 'builtin_1962';

  function loadCustomPresets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustomPresets(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      showToast('本地存储空间不足，无法保存该预设：' + (e && e.message ? e.message : e), true);
      return false;
    }
  }

  function showToast(msg, isError) {
    let el = document.getElementById('tno-preset-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'tno-preset-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = isError ? 'tno-preset-toast err show' : 'tno-preset-toast show';
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function applyProjectData(projectObj, filename, label) {
    const input = document.querySelector('.actions input[type="file"]');
    if (!input) {
      showToast('未找到原站导入入口，请确认页面已加载完成', true);
      return false;
    }
    try {
      // Preserve current map view settings (region/lang/mode/rivers/borders/width) if user adjusted them
      const clone = JSON.parse(JSON.stringify(projectObj));
      if (clone && clone.doc && clone.doc.map) {
        const curRegion = document.querySelector('#map_region, #mapRegion, select[data-map="region"]');
        if (curRegion && curRegion.value) clone.doc.map.region = curRegion.value;
      }
      const text = JSON.stringify(clone);
      const file = new File([text], filename || 'preset.tnoevent.json', { type: 'application/json' });
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      showToast('已切换到预设：' + label);
      return true;
    } catch (err) {
      console.error('[TNO Map Presets] Load failed:', err);
      showToast('导入预设失败：' + (err && err.message ? err.message : err), true);
      return false;
    }
  }

  function injectStyles() {
    if (document.getElementById('tno-preset-style')) return;
    const style = document.createElement('style');
    style.id = 'tno-preset-style';
    style.textContent = `
      .tno-preset-wrap {
        position: relative;
        z-index: 5;
        display: inline-flex;
        align-items: center;
      }
      #btnMapPresets {
        position: relative;
        z-index: 5;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        background: #14191d !important;
        color: #f0f4f3 !important;
        border-color: rgba(212, 178, 72, 0.65);
        touch-action: manipulation;
        white-space: nowrap;
      }
      #btnMapPresets.active-1958 {
        background: #1c1a11 !important;
        color: #f7dc84 !important;
        border-color: #e6c35c;
        box-shadow: 0 0 0 1px rgba(230, 195, 92, 0.35) inset;
      }
      .tno-preset-mobbar {
        display: none;
      }
      @media (max-width: 1150px), (hover: none) and (pointer: coarse) {
        .tno-preset-wrap.desktop-only {
          display: none !important;
        }
        body[data-type="map"] .tno-preset-mobbar {
          display: inline-flex !important;
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 60;
          align-items: center;
          gap: 6px;
          pointer-events: auto;
        }
        #btnMapPresetsMob {
          font-size: 13px !important;
          font-weight: 700;
          padding: 6px 12px !important;
          background: rgba(16, 21, 25, 0.94) !important;
          color: #f4f7f6 !important;
          border: 1px solid rgba(230, 195, 92, 0.85) !important;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
          touch-action: manipulation;
          white-space: nowrap;
        }
      }
      .tno-preset-pop {
        position: fixed;
        z-index: 99999;
        width: min(320px, calc(100vw - 20px));
        background: rgba(14, 18, 22, 0.97);
        border: 1px solid rgba(130, 178, 170, 0.45);
        box-shadow: 0 12px 34px rgba(0, 0, 0, 0.65);
        color: #e5eceb;
        font-family: inherit;
        font-size: 12px;
        display: none;
        backdrop-filter: blur(8px);
      }
      .tno-preset-pop.open { display: block; }
      .tno-preset-hd {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 9px 12px;
        border-bottom: 1px solid rgba(130, 178, 170, 0.22);
        font-size: 11px;
        letter-spacing: 0.08em;
        color: #9dc5be;
        text-transform: uppercase;
      }
      .tno-preset-list {
        max-height: 52vh;
        overflow-y: auto;
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .tno-preset-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(130, 178, 170, 0.2);
        cursor: pointer;
        text-align: left;
        color: inherit;
        transition: background 0.12s, border-color 0.12s;
      }
      .tno-preset-item:hover {
        background: rgba(110, 190, 175, 0.12);
        border-color: rgba(140, 215, 200, 0.55);
      }
      .tno-preset-item.is-active {
        background: rgba(230, 195, 92, 0.12);
        border-color: rgba(230, 195, 92, 0.65);
      }
      .tno-preset-badge {
        flex: 0 0 auto;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        font-weight: 700;
        padding: 2px 6px;
        background: rgba(110, 190, 175, 0.16);
        border: 1px solid rgba(110, 190, 175, 0.4);
        color: #b7ebe1;
      }
      .tno-preset-item.is-active .tno-preset-badge {
        background: rgba(230, 195, 92, 0.2);
        border-color: rgba(230, 195, 92, 0.7);
        color: #f4d87d;
      }
      .tno-preset-meta {
        flex: 1 1 auto;
        min-width: 0;
      }
      .tno-preset-name {
        font-size: 13px;
        font-weight: 600;
        color: #f0f6f5;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tno-preset-sub {
        font-size: 11px;
        color: #93aba8;
        margin-top: 2px;
        line-height: 1.3;
      }
      .tno-preset-del {
        flex: 0 0 auto;
        background: transparent;
        border: 1px solid rgba(220, 100, 100, 0.35);
        color: #e48e8e;
        font-size: 11px;
        padding: 2px 6px;
        cursor: pointer;
      }
      .tno-preset-del:hover {
        background: rgba(220, 80, 80, 0.2);
        border-color: #f07b7b;
      }
      .tno-preset-ft {
        padding: 8px;
        border-top: 1px solid rgba(130, 178, 170, 0.22);
        display: flex;
        gap: 6px;
      }
      .tno-preset-ft button {
        flex: 1;
        padding: 6px 8px;
        font-size: 11px;
        background: rgba(110, 190, 175, 0.1);
        border: 1px solid rgba(130, 178, 170, 0.35);
        color: #d8eeea;
        cursor: pointer;
      }
      .tno-preset-ft button:hover {
        background: rgba(110, 190, 175, 0.22);
        border-color: rgba(160, 225, 215, 0.65);
      }
      .tno-preset-toast {
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%) translateY(12px);
        z-index: 100000;
        padding: 8px 16px;
        background: rgba(16, 24, 28, 0.95);
        border: 1px solid rgba(130, 210, 195, 0.65);
        color: #e6f7f4;
        font-size: 12px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.18s, transform 0.18s;
      }
      .tno-preset-toast.err {
        border-color: rgba(235, 105, 105, 0.8);
        color: #ffd5d5;
      }
      .tno-preset-toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
    `;
    document.head.appendChild(style);
  }

  function mount() {
    const pvbar = document.querySelector('div.pvbar');
    const btnTags = document.querySelector('#btnTags');
    if (!pvbar || !btnTags) return false;
    if (document.getElementById('btnMapPresets')) return true;

    injectStyles();

    const wrap = document.createElement('span');
    wrap.className = 'tno-preset-wrap desktop-only only-map';

    const btn = document.createElement('button');
    btn.id = 'btnMapPresets';
    btn.type = 'button';
    btn.className = 'small only-map';
    btn.title = '切换地图版图预设（1958 现实世界 / KN 1950 欧洲开局 / 1962 原版 / 自定义）';
    btn.textContent = '地图预设 ▾';
    wrap.appendChild(btn);

    btnTags.insertAdjacentElement('afterend', wrap);

    // Mobile floating pill inside .stage top-right so it never collides with .pvbar controls
    const stage = document.querySelector('.preview > .stage') || pvbar.parentElement;
    if (stage && getComputedStyle(stage).position === 'static') {
      stage.style.position = 'relative';
    }
    const mobBar = document.createElement('div');
    mobBar.className = 'tno-preset-mobbar only-map';
    const mobBtn = document.createElement('button');
    mobBtn.id = 'btnMapPresetsMob';
    mobBtn.type = 'button';
    mobBtn.className = 'small';
    mobBtn.textContent = '地图预设 ▾';
    mobBar.appendChild(mobBtn);
    (stage || pvbar.parentElement).appendChild(mobBar);

    // Popover panel mounted on body so it never clips inside overflow containers (including mobile)
    const pop = document.createElement('div');
    pop.id = 'tnoMapPresetPop';
    pop.className = 'tno-preset-pop';
    pop.innerHTML = `
      <div class="tno-preset-hd">
        <span>MAP PRESETS // 地图预设</span>
        <span style="opacity:.65">LOCAL ONLY</span>
      </div>
      <div class="tno-preset-list" id="tnoPresetList"></div>
      <div class="tno-preset-ft">
        <button type="button" id="tnoPresetImportAdd">+ 导入并收藏 .tnoevent.json</button>
      </div>
    `;
    document.body.appendChild(pop);

    // Hidden file input for adding custom presets to localStorage
    const customInput = document.createElement('input');
    customInput.type = 'file';
    customInput.accept = '.json,.tnoevent.json';
    customInput.style.display = 'none';
    document.body.appendChild(customInput);

    function renderList() {
      const listEl = pop.querySelector('#tnoPresetList');
      listEl.innerHTML = '';
      const customs = loadCustomPresets();
      const all = [
        ...BUILTIN_PRESETS.map(p => ({ ...p, builtin: true })),
        ...customs.map(p => ({ ...p, builtin: false }))
      ];
      for (const item of all) {
        const row = document.createElement('div');
        row.className = 'tno-preset-item' + (activePresetId === item.id ? ' is-active' : '');
        row.innerHTML = `
          <span class="tno-preset-badge"></span>
          <div class="tno-preset-meta">
            <div class="tno-preset-name"></div>
            <div class="tno-preset-sub"></div>
          </div>
        `;
        row.querySelector('.tno-preset-badge').textContent = item.badge || 'DIY';
        row.querySelector('.tno-preset-name').textContent = item.name;
        row.querySelector('.tno-preset-sub').textContent = item.sub || '自定义收藏预设';
        row.addEventListener('click', (e) => {
          if (e.target && e.target.classList.contains('tno-preset-del')) return;
          if (applyProjectData(item.data, item.filename, item.name)) {
            activePresetId = item.id;
            const lbl = item.id === 'builtin_1958' ? '预设：1958 ▾' : (item.id === 'builtin_kn_eu' ? '预设：KN ▾' : (item.id === 'builtin_1962' ? '地图预设 ▾' : '预设：' + item.name.slice(0, 6) + ' ▾'));
            btn.textContent = lbl;
            mobBtn.textContent = lbl;
            btn.classList.toggle('active-1958', item.id !== 'builtin_1962');
            mobBtn.style.borderColor = item.id !== 'builtin_1962' ? '#e6c35c' : 'rgba(212,178,72,0.65)';
            mobBtn.style.color = item.id !== 'builtin_1962' ? '#f7dc84' : '#f0f4f3';
            pop.classList.remove('open');
            renderList();
          }
        });
        if (!item.builtin) {
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'tno-preset-del';
          delBtn.textContent = '删';
          delBtn.title = '从收藏列表删除';
          delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const next = loadCustomPresets().filter(x => x.id !== item.id);
            saveCustomPresets(next);
            if (activePresetId === item.id) activePresetId = 'builtin_1962';
            renderList();
          });
          row.appendChild(delBtn);
        }
        listEl.appendChild(row);
      }
    }

    function positionPop(anchor) {
      const r = (anchor || btn).getBoundingClientRect();
      const pw = Math.min(320, window.innerWidth - 20);
      let left = r.left;
      if (left + pw > window.innerWidth - 10) left = window.innerWidth - pw - 10;
      if (left < 10) left = 10;
      let top = r.bottom + 6;
      if (top + 280 > window.innerHeight) top = Math.max(10, r.top - 280);
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
    }

    function toggleFrom(anchor) {
      const willOpen = !pop.classList.contains('open');
      if (willOpen) {
        renderList();
        positionPop(anchor);
      }
      pop.classList.toggle('open', willOpen);
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFrom(btn);
    });

    mobBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFrom(mobBtn);
    });

    document.addEventListener('click', (e) => {
      if (pop.classList.contains('open') && !pop.contains(e.target) && e.target !== btn && e.target !== mobBtn) {
        pop.classList.remove('open');
      }
    });

    pop.querySelector('#tnoPresetImportAdd').addEventListener('click', () => {
      customInput.value = '';
      customInput.click();
    });

    customInput.addEventListener('change', () => {
      const file = customInput.files && customInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const obj = JSON.parse(String(reader.result || ''));
          if (!obj || obj.format !== 'tno-event-maker' || !obj.doc || !obj.doc.map) {
            showToast('文件格式不对：请选择 .tnoevent.json 项目文件', true);
            return;
          }
          const defaultName = file.name.replace(/\.tnoevent\.json$|\.json$/i, '');
          const name = (window.prompt('给这个地图预设起个名字：', defaultName) || '').trim();
          if (!name) return;
          const id = 'custom_' + Date.now();
          const list = loadCustomPresets();
          list.push({
            id,
            name,
            sub: '自定义版图 · ' + new Date().toLocaleDateString(),
            badge: 'DIY',
            filename: file.name,
            data: obj
          });
          if (saveCustomPresets(list)) {
            applyProjectData(obj, file.name, name);
            activePresetId = id;
            const lbl = '预设：' + name.slice(0, 6) + ' ▾';
            btn.textContent = lbl;
            mobBtn.textContent = lbl;
            btn.classList.add('active-1958');
            mobBtn.style.borderColor = '#e6c35c';
            mobBtn.style.color = '#f7dc84';
            pop.classList.remove('open');
            renderList();
          }
        } catch (err) {
          showToast('JSON 解析失败：' + (err && err.message ? err.message : err), true);
        }
      };
      reader.readAsText(file);
    });

    return true;
  }

  if (!mount()) {
    const obs = new MutationObserver(() => {
      if (mount()) obs.disconnect();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
