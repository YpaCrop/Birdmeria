/**
 * 鸟利坚共和国 · 首页箴言库
 * ------------------------------------------------------------
 * 每项结构：{ text: '句子', note: '解释' }
 *   - text：显示在首页 Hero 区域，由页面自动加上「」
 *   - note：鼠标悬停在该区域时，在句子下方淡入显示的一行解释或作者或题目
 *
 * zh 与 en 数组按索引一一对应（同一索引含义相同），
 * 语言切换时使用同一个索引，只是换语言。
 *
 * 想加句子时：在 zh 和 en 数组的【同一位置】各加一条即可。
 * ------------------------------------------------------------
 */
window.BIRD_QUOTES = {
  zh: [
    {
      text: '江畔何人初见月？江月何年初照人？',
      note: '—— 春江花月夜'
    },
    {
      text: '感我此言良久立，却坐促弦弦转急。',
      note: '—— 琵琶行 并序'
    },
    {
      text: '花开堪折直须折，莫待无花空折枝。',
      note: '—— 金缕衣'
    },
    {
      text: '秋风起兮白云飞，草木黄落兮雁南归。',
      note: '—— 秋风辞'
    },
    {
      text: '念天地之悠悠，独怆然而涕下！',
      note: '—— 登幽州台歌'
    },
    {
      text: '知否，知否？应是绿肥红瘦。',
      note: '—— 如梦令 · 昨夜雨疏风骤'
    },
    {
      text: '自由、秩序、进步。',
      note: '共和国的三重价值追求：自由有界，秩序有度，进步不息。'
    },
    {
      text: '雁过也，正伤心，却是旧时相识。',
      note: '—— 声声慢'
    },
    {
      text: '关关雎鸠，在河之洲。窈窕淑女，君子好逑。',
      note: '—— 关雎'
    },
    {
      text: '蒹葭苍苍，白露为霜。所谓伊人，在水一方。',
      note: '—— 蒹葭'
    },
    {
      text: '碧云天，黄叶地，秋色连波，波上寒烟翠。',
      note: '—— 苏幕遮·怀旧'
    },
    {
      text: '十年生死两茫茫，不思量，自难忘。',
      note: '—— 江城子·乙卯正月二十日夜记梦'
    },
    {
      text: '问君能有几多愁？恰似一江春水向东流。',
      note: '—— 虞美人'
    },
    {
      text: '年年岁岁花相似，岁岁年年人不同。',
      note: '—— 代悲白头翁'
    },
    {
      text: '桃之夭夭，灼灼其华。',
      note: '—— 桃夭'
    },
    {
      text: '山映斜阳天接水，芳草无情，更在斜阳外。',
      note: '—— 苏幕遮·怀旧'
    },
    {
      text: '青青子衿，悠悠我心。',
      note: '—— 子衿'
    },
    {
      text: '月明星稀，乌鹊南飞。绕树三匝，何枝可依？',
      note: '—— 短歌行'
    },
    {
      text: '有约不来过夜半，闲敲棋子落灯花。',
      note: '—— 约客'
    },
    {
      text: '锦瑟无端五十弦，一弦一柱思华年。',
      note: '—— 锦瑟'
    },
    {
      text: '路漫漫其修远兮，吾将上下而求索。',
      note: '—— 离骚'
    },
    {
      text: '长太息以掩涕兮，哀民生之多艰。',
      note: '—— 离骚'
    },
    {
      text: '亦余心之所善兮，虽九死其犹未悔。',
      note: '—— 离骚'
    },
    {
      text: '大风起兮云飞扬，威加海内兮归故乡。',
      note: '—— 大风歌'
    },
    {
      text: '力拔山兮气盖世，时不利兮骓不逝。',
      note: '—— 垓下歌'
    },
    {
      text: '少壮不努力，老大徒伤悲。',
      note: '—— 长歌行'
    },
    {
      text: '对酒当歌，人生几何！譬如朝露，去日苦多。',
      note: '—— 短歌行'
    },
    {
      text: '老骥伏枥，志在千里。烈士暮年，壮心不已。',
      note: '—— 龟虽寿'
    },
    {
      text: '采菊东篱下，悠然见南山。',
      note: '—— 饮酒·其五'
    },
    {
      text: '羁鸟恋旧林，池鱼思故渊。',
      note: '—— 归园田居·其一'
    },
    {
      text: '海内存知己，天涯若比邻。',
      note: '—— 送杜少府之任蜀州'
    },
    {
      text: '落霞与孤鹜齐飞，秋水共长天一色。',
      note: '—— 滕王阁序'
    },
    {
      text: '春眠不觉晓，处处闻啼鸟。',
      note: '—— 春晓'
    },
    {
      text: '白日依山尽，黄河入海流。欲穷千里目，更上一层楼。',
      note: '—— 登鹳雀楼'
    },
    {
      text: '大漠孤烟直，长河落日圆。',
      note: '—— 使至塞上'
    },
    {
      text: '举头望明月，低头思故乡。',
      note: '—— 静夜思'
    },
    {
      text: '天生我材必有用，千金散尽还复来。',
      note: '—— 将进酒'
    },
    {
      text: '抽刀断水水更流，举杯销愁愁更愁。',
      note: '—— 宣州谢朓楼饯别校书叔云'
    },
    {
      text: '长风破浪会有时，直挂云帆济沧海。',
      note: '—— 行路难·其一'
    },
    {
      text: '安能摧眉折腰事权贵，使我不得开心颜！',
      note: '—— 梦游天姥吟留别'
    },
    {
      text: '桃花潭水深千尺，不及汪伦送我情。',
      note: '—— 赠汪伦'
    },
    {
      text: '孤帆远影碧空尽，唯见长江天际流。',
      note: '—— 黄鹤楼送孟浩然之广陵'
    },
    {
      text: '会当凌绝顶，一览众山小。',
      note: '—— 望岳'
    },
    {
      text: '国破山河在，城春草木深。',
      note: '—— 春望'
    },
    {
      text: '安得广厦千万间，大庇天下寒士俱欢颜。',
      note: '—— 茅屋为秋风所破歌'
    },
    {
      text: '无边落木萧萧下，不尽长江滚滚来。',
      note: '—— 登高'
    },
    {
      text: '随风潜入夜，润物细无声。',
      note: '—— 春夜喜雨'
    },
    {
      text: '露从今夜白，月是故乡明。',
      note: '—— 月夜忆舍弟'
    },
    {
      text: '烽火连三月，家书抵万金。',
      note: '—— 春望'
    },
    {
      text: '沉舟侧畔千帆过，病树前头万木春。',
      note: '—— 酬乐天扬州初逢席上见赠'
    },
    {
      text: '千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。',
      note: '—— 江雪'
    },
    {
      text: '独在异乡为异客，每逢佳节倍思亲。',
      note: '—— 九月九日忆山东兄弟'
    },
    {
      text: '明月松间照，清泉石上流。',
      note: '—— 山居秋暝'
    },
    {
      text: '大江东去，浪淘尽，千古风流人物。',
      note: '—— 念奴娇·赤壁怀古'
    },
    {
      text: '但愿人长久，千里共婵娟。',
      note: '—— 水调歌头'
    },
    {
      text: '竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。',
      note: '—— 定风波'
    },
    {
      text: '回首向来萧瑟处，归去，也无风雨也无晴。',
      note: '—— 定风波'
    },
    {
      text: '不识庐山真面目，只缘身在此山中。',
      note: '—— 题西林壁'
    },
    {
      text: '欲把西湖比西子，淡妆浓抹总相宜。',
      note: '—— 饮湖上初晴后雨'
    },
    {
      text: '山重水复疑无路，柳暗花明又一村。',
      note: '—— 游山西村'
    },
    {
      text: '王师北定中原日，家祭无忘告乃翁。',
      note: '—— 示儿'
    },
    {
      text: '纸上得来终觉浅，绝知此事要躬行。',
      note: '—— 冬夜读书示子聿'
    },
    {
      text: '生当作人杰，死亦为鬼雄。',
      note: '—— 夏日绝句'
    },
    {
      text: '寻寻觅觅，冷冷清清，凄凄惨惨戚戚。',
      note: '—— 声声慢'
    },
    {
      text: '此情可待成追忆，只是当时已惘然。',
      note: '—— 锦瑟'
    },
    {
      text: '相见时难别亦难，东风无力百花残。',
      note: '—— 无题'
    },
    {
      text: '春蚕到死丝方尽，蜡炬成灰泪始干。',
      note: '—— 无题'
    },
    {
      text: '沧海月明珠有泪，蓝田日暖玉生烟。',
      note: '—— 锦瑟'
    },
    {
      text: '身无彩凤双飞翼，心有灵犀一点通。',
      note: '—— 无题'
    },
    {
      text: '何当共剪西窗烛，却话巴山夜雨时。',
      note: '—— 夜雨寄北'
    },
    {
      text: '夕阳无限好，只是近黄昏。',
      note: '—— 登乐游原'
    },
    {
      text: '商女不知亡国恨，隔江犹唱后庭花。',
      note: '—— 泊秦淮'
    },
    {
      text: '千里莺啼绿映红，水村山郭酒旗风。',
      note: '—— 江南春'
    },
    {
      text: '停车坐爱枫林晚，霜叶红于二月花。',
      note: '—— 山行'
    },
    {
      text: '银烛秋光冷画屏，轻罗小扇扑流萤。',
      note: '—— 秋夕'
    },
    {
      text: '江南可采莲，莲叶何田田。',
      note: '—— 江南'
    },
    {
      text: '上邪！我欲与君相知，长命无绝衰。',
      note: '—— 上邪'
    },
    {
      text: '山无陵，江水为竭，冬雷震震，夏雨雪，天地合，乃敢与君绝！',
      note: '—— 上邪'
    },
    {
      text: '胡马依北风，越鸟巢南枝。',
      note: '—— 行行重行行'
    },
    {
      text: '万里赴戎机，关山度若飞。',
      note: '—— 木兰诗'
    },
    {
      text: '相顾无言，惟有泪千行。',
      note: '—— 江城子·乙卯正月二十日夜记梦'
    },
    {
      text: '料得年年肠断处，明月夜，短松冈。',
      note: '—— 江城子·乙卯正月二十日夜记梦'
    },
    {
      text: '十年磨一剑，霜刃未曾试。',
      note: '—— 剑客'
    },
    {
      text: '日暮苍山远，天寒白屋贫。',
      note: '—— 逢雪宿芙蓉山主人'
    },
    {
      text: '柴门闻犬吠，风雪夜归人。',
      note: '—— 逢雪宿芙蓉山主人'
    },
    {
      text: '去年今日此门中，人面桃花相映红。',
      note: '—— 题都城南庄'
    },
    {
      text: '人面不知何处去，桃花依旧笑春风。',
      note: '—— 题都城南庄'
    },
    {
      text: '无可奈何花落去，似曾相识燕归来。',
      note: '—— 浣溪沙'
    },
    {
      text: '昨夜西风凋碧树，独上高楼，望尽天涯路。',
      note: '—— 蝶恋花'
    },
    {
      text: '衣带渐宽终不悔，为伊消得人憔悴。',
      note: '—— 蝶恋花'
    },
    {
      text: '人生自是有情痴，此恨不关风与月。',
      note: '—— 玉楼春'
    },
    {
      text: '落花人独立，微雨燕双飞。',
      note: '—— 临江仙'
    },
    {
      text: '天涯地角有穷时，只有相思无尽处。',
      note: '—— 玉楼春'
    },
    {
      text: '人生若只如初见，何事秋风悲画扇。',
      note: '—— 木兰花·拟古决绝词柬友'
    },
    {
      text: '三十功名尘与土，八千里路云和月。',
      note: '—— 满江红'
    },
    {
      text: '悄悄的我走了，正如我悄悄的来；我挥一挥衣袖，不带走一片云彩。',
      note: '—— 再别康桥'
    },
    {
      text: '轻轻的我走了，正如我轻轻的来；我轻轻的招手，作别西天的云彩。',
      note: '—— 再别康桥'
    },
    {
      text: '我是天空里的一片云，偶尔投影在你的波心。',
      note: '—— 偶然'
    },
    {
      text: '你站在桥上看风景，看风景人在楼上看你。',
      note: '—— 断章'
    },
    {
      text: '明月装饰了你的窗子，你装饰了别人的梦。',
      note: '—— 断章'
    },
    {
      text: '从前的日色变得慢，车，马，邮件都慢，一生只够爱一个人。',
      note: '—— 从前慢'
    },
    {
      text: '从明天起，做一个幸福的人，喂马、劈柴，周游世界。',
      note: '—— 面朝大海，春暖花开'
    },
    {
      text: '陌生人，我也为你祝福，愿你有一个灿烂的前程。',
      note: '—— 面朝大海，春暖花开'
    },
    {
      text: '黑夜给了我黑色的眼睛，我却用它寻找光明。',
      note: '—— 一代人'
    },
    {
      text: '你一会看我，一会看云。我觉得，你看我时很远，你看云时很近。',
      note: '—— 远和近'
    },
    {
      text: '卑鄙是卑鄙者的通行证，高尚是高尚者的墓志铭。',
      note: '—— 回答'
    },
    {
      text: '撑着油纸伞，独自彷徨在悠长、悠长又寂寥的雨巷。',
      note: '—— 雨巷'
    },
    {
      text: '我希望逢着，一个丁香一样地，结着愁怨的姑娘。',
      note: '—— 雨巷'
    },
    {
      text: '乡愁是一湾浅浅的海峡，我在这头，大陆在那头。',
      note: '—— 乡愁'
    },
    {
      text: '小时候，乡愁是一枚小小的邮票，我在这头，母亲在那头。',
      note: '—— 乡愁'
    },
    {
      text: '如何让你遇见我，在我最美丽的时刻。',
      note: '—— 一棵开花的树'
    },
    {
      text: '既然选择了远方，便只顾风雨兼程。',
      note: '—— 热爱生命'
    },
    {
      text: '没有比脚更长的路，没有比人更高的山。',
      note: '—— 山高路远'
    },
    {
      text: '我不知道风是在哪一个方向吹。',
      note: '—— 我不知道风是在哪一个方向吹'
    },
    {
      text: '最是那一低头的温柔，像一朵水莲花不胜凉风的娇羞。',
      note: '—— 沙扬娜拉'
    },
    {
      text: '有的人活着，他已经死了；有的人死了，他还活着。',
      note: '—— 有的人'
    },
    {
      text: '为什么我的眼里常含泪水？因为我对这土地爱得深沉。',
      note: '—— 我爱这土地'
    },
    {
      text: '假如我是一只鸟，我也应该用嘶哑的喉咙歌唱。',
      note: '—— 我爱这土地'
    },
    {
      text: '今夜我不关心人类，我只想你。',
      note: '—— 日记'
    },
    {
      text: '你来人间一趟，你要看看太阳。',
      note: '—— 夏天的太阳'
    },
    { text: '高山仰止，景行行止。', 
      note: '—— 车舝'
    },
    { text: '他山之石，可以攻玉。',
      note: '—— 鹤鸣' 
    },
    { text: '风雨如晦，鸡鸣不已。既见君子，云胡不喜？',
      note: '—— 风雨'
    },
    { text: '巴东三峡巫峡长，猿鸣三声泪沾裳。',
      note: '—— 水经注·江水'
    },
        {
      text: '晚来天欲雪，能饮一杯无？',
      note: '—— 问刘十九'
    },
    {
      text: '绿蚁新醅酒，红泥小火炉。',
      note: '—— 问刘十九'
    },
    {
      text: '山光悦鸟性，潭影空人心。',
      note: '—— 题破山寺后禅院'
    },
    {
      text: '万籁此都寂，但余钟磬音。',
      note: '—— 题破山寺后禅院'
    },
    {
      text: '水何澹澹，山岛竦峙。',
      note: '—— 观沧海'
    },
    {
      text: '树木丛生，百草丰茂。',
      note: '—— 观沧海'
    },
    {
      text: '海日生残夜，江春入旧年。',
      note: '—— 次北固山下'
    },
    {
      text: '乡书何处达？归雁洛阳边。',
      note: '—— 次北固山下'
    },
    {
      text: '木落雁南度，北风江上寒。',
      note: '—— 早寒江上有怀'
    },
    {
      text: '我家襄水曲，遥隔楚云端。',
      note: '—— 早寒江上有怀'
    },
    {
      text: '气蒸云梦泽，波撼岳阳城。',
      note: '—— 望洞庭湖赠张丞相'
    },
    {
      text: '坐观垂钓者，徒有羡鱼情。',
      note: '—— 望洞庭湖赠张丞相'
    },
    {
      text: '野旷天低树，江清月近人。',
      note: '—— 宿建德江'
    },
    {
      text: '大漠穷秋塞草腓，孤城落日斗兵稀。',
      note: '—— 燕歌行'
    },
    {
      text: '战士军前半死生，美人帐下犹歌舞。',
      note: '—— 燕歌行'
    },
    {
      text: '葡萄美酒夜光杯，欲饮琵琶马上催。',
      note: '—— 凉州词'
    },
    {
      text: '秦时明月汉时关，万里长征人未还。',
      note: '—— 出塞'
    },
    {
      text: '洛阳亲友如相问，一片冰心在玉壶。',
      note: '—— 芙蓉楼送辛渐'
    },
    {
      text: '寒雨连江夜入吴，平明送客楚山孤。',
      note: '—— 芙蓉楼送辛渐'
    },
    {
      text: '借问梅花何处落，风吹一夜满关山。',
      note: '—— 塞上听吹笛'
    },
    {
      text: '回看射雕处，千里暮云平。',
      note: '—— 观猎'
    },
    {
      text: '草枯鹰眼疾，雪尽马蹄轻。',
      note: '—— 观猎'
    },
    {
      text: '月出惊山鸟，时鸣春涧中。',
      note: '—— 鸟鸣涧'
    },
    {
      text: '人闲桂花落，夜静春山空。',
      note: '—— 鸟鸣涧'
    },
    {
      text: '泉声咽危石，日色冷青松。',
      note: '—— 过香积寺'
    },
    {
      text: '古木无人径，深山何处钟。',
      note: '—— 过香积寺'
    },
    {
      text: '渡头余落日，墟里上孤烟。',
      note: '—— 辋川闲居赠裴秀才迪'
    },
    {
      text: '倚杖柴门外，临风听暮蝉。',
      note: '—— 辋川闲居赠裴秀才迪'
    },
    {
      text: '山月临窗近，天河入户低。',
      note: '—— 夜宿七盘岭'
    },
    {
      text: '山随平野尽，江入大荒流。',
      note: '—— 渡荆门送别'
    },
    {
      text: '月下飞天镜，云生结海楼。',
      note: '—— 渡荆门送别'
    },
    {
      text: '仍怜故乡水，万里送行舟。',
      note: '—— 渡荆门送别'
    },
    {
      text: '峨眉山月半轮秋，影入平羌江水流。',
      note: '—— 峨眉山月歌'
    },
    {
      text: '夜发清溪向三峡，思君不见下渝州。',
      note: '—— 峨眉山月歌'
    },
    {
      text: '金陵夜寂凉风发，独上高楼望吴越。',
      note: '—— 金陵城西楼月下吟'
    },
    {
      text: '白云映水摇空城，白露垂珠滴秋月。',
      note: '—— 金陵城西楼月下吟'
    },
    {
      text: '孤云独去闲，相看两不厌。',
      note: '—— 独坐敬亭山'
    },
    {
      text: '众鸟高飞尽，孤云独去闲。',
      note: '—— 独坐敬亭山'
    },
    {
      text: '烟笼寒水月笼沙，夜泊秦淮近酒家。',
      note: '—— 泊秦淮'
    },
    {
      text: '一骑红尘妃子笑，无人知是荔枝来。',
      note: '—— 过华清宫绝句'
    },
    {
      text: '清明时节雨纷纷，路上行人欲断魂。',
      note: '—— 清明'
    },
    {
      text: '姑苏城外寒山寺，夜半钟声到客船。',
      note: '—— 枫桥夜泊'
    },
    {
      text: '月落乌啼霜满天，江枫渔火对愁眠。',
      note: '—— 枫桥夜泊'
    },
    {
      text: '今夜月明人尽望，不知秋思落谁家。',
      note: '—— 十五夜望月'
    },
    {
      text: '中庭地白树栖鸦，冷露无声湿桂花。',
      note: '—— 十五夜望月'
    },
    {
      text: '黑云压城城欲摧，甲光向日金鳞开。',
      note: '—— 雁门太守行'
    },
    {
      text: '角声满天秋色里，塞上燕脂凝夜紫。',
      note: '—— 雁门太守行'
    },
    {
      text: '溪云初起日沉阁，山雨欲来风满楼。',
      note: '—— 咸阳城东楼'
    },
    {
      text: '鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。',
      note: '—— 咸阳城东楼'
    },
    {
      text: '回乐烽前沙似雪，受降城外月如霜。',
      note: '—— 夜上受降城闻笛'
    },
    {
      text: '不知何处吹芦管，一夜征人尽望乡。',
      note: '—— 夜上受降城闻笛'
    },
    {
      text: '沾衣欲湿杏花雨，吹面不寒杨柳风。',
      note: '—— 绝句'
    },
    {
      text: '黄梅时节家家雨，青草池塘处处蛙。',
      note: '—— 约客'
    },
    {
      text: '春风又绿江南岸，明月何时照我还。',
      note: '—— 泊船瓜洲'
    },
    {
      text: '不畏浮云遮望眼，自缘身在最高层。',
      note: '—— 登飞来峰'
    },
    {
      text: '春风得意马蹄疾，一日看尽长安花。',
      note: '—— 登科后'
    },
    {
      text: '若待上林花似锦，出门俱是看花人。',
      note: '—— 城东早春'
    },
    {
      text: '零落成泥碾作尘，只有香如故。',
      note: '—— 卜算子·咏梅'
    },
    {
      text: '无意苦争春，一任群芳妒。',
      note: '—— 卜算子·咏梅'
    },
    {
      text: '夜阑风静縠纹平。小舟从此逝，江海寄余生。',
      note: '—— 临江仙'
    },
    {
      text: '人生到处知何似，应似飞鸿踏雪泥。',
      note: '—— 和子由渑池怀旧'
    },
    {
      text: '拣尽寒枝不肯栖，寂寞沙洲冷。',
      note: '—— 卜算子'
    },
    {
      text: '一点浩然气，千里快哉风。',
      note: '—— 水调歌头'
    },
    {
      text: '水是眼波横，山是眉峰聚。',
      note: '—— 卜算子·送鲍浩然之浙东'
    },
    {
      text: '才始送春归，又送君归去。',
      note: '—— 卜算子·送鲍浩然之浙东'
    },
    {
      text: '今宵酒醒何处？杨柳岸，晓风残月。',
      note: '—— 雨霖铃'
    },
    {
      text: '寒蝉凄切，对长亭晚，骤雨初歇。',
      note: '—— 雨霖铃'
    },
    {
      text: '渐霜风凄紧，关河冷落，残照当楼。',
      note: '—— 八声甘州'
    },
    {
      text: '是处红衰翠减，苒苒物华休。',
      note: '—— 八声甘州'
    },
    {
      text: '彩袖殷勤捧玉钟，当年拚却醉颜红。',
      note: '—— 鹧鸪天'
    },
    {
      text: '舞低杨柳楼心月，歌尽桃花扇底风。',
      note: '—— 鹧鸪天'
    },
    {
      text: '从别后，忆相逢，几回魂梦与君同。',
      note: '—— 鹧鸪天'
    },
    {
      text: '今宵剩把银釭照，犹恐相逢是梦中。',
      note: '—— 鹧鸪天'
    },
    {
      text: '春归何处？寂寞无行路。',
      note: '—— 清平乐'
    },
    {
      text: '若有人知春去处，唤取归来同住。',
      note: '—— 清平乐'
    },
    {
      text: '风住尘香花已尽，日晚倦梳头。',
      note: '—— 武陵春'
    },
    {
      text: '小楼昨夜又东风，故国不堪回首月明中。',
      note: '—— 虞美人'
    },
    {
      text: '砌下梨花一堆雪，明年谁此凭栏杆。',
      note: '—— 初冬夜饮'
    },
    {
      text: '东风袅袅泛崇光，香雾空蒙月转廊。',
      note: '—— 海棠'
    },
    {
      text: '只恐夜深花睡去，故烧高烛照红妆。',
      note: '—— 海棠'
    },
    {
      text: '松风吹解带，山月照弹琴。',
      note: '—— 酬张少府'
    },
    {
      text: '兴来每独往，胜事空自知。',
      note: '—— 终南别业'
    },
    {
      text: '明月出天山，苍茫云海间。',
      note: '—— 关山月'
    },
    {
      text: '长风几万里，吹度玉门关。',
      note: '—— 关山月'
    },
    {
      text: '醉后不知天在水，满船清梦压星河。',
      note: '—— 题龙阳县青草湖'
    },
    {
      text: '松花酿酒，春水煎茶。',
      note: '—— 人月圆·山中书事'
    },
    {
      text: '兴亡千古繁华梦，诗眼倦天涯。',
      note: '—— 人月圆·山中书事'
    },
    {
      text: '淮南皓月冷千山，冥冥归去无人管。',
      note: '—— 踏莎行'
    },
    {
      text: '数峰清苦，商略黄昏雨。',
      note: '—— 点绛唇'
    },
    {
      text: '二十四桥仍在，波心荡，冷月无声。',
      note: '—— 扬州慢'
    },
    {
      text: '念桥边红药，年年知为谁生。',
      note: '—— 扬州慢'
    },
    {
      text: '二十四桥明月夜，玉人何处教吹箫。',
      note: '—— 寄扬州韩绰判官'
    },
    {
      text: '秋阴不散霜飞晚，留得枯荷听雨声。',
      note: '—— 宿骆氏亭寄怀崔雍崔衮'
    },
    {
      text: '我打江南走过，那等在季节里的容颜如莲花的开落。',
      note: '—— 错误'
    },
    {
      text: '东风不来，三月的柳絮不飞。',
      note: '—— 错误'
    },
    {
      text: '我有一所房子，面朝大海，春暖花开。',
      note: '—— 面朝大海，春暖花开'
    },
    {
      text: '要有最朴素的生活，与最遥远的梦想。',
      note: '—— 相信未来'
    },
    { text: '式微，式微，胡不归？', note: '—— 式微' },
    { text: '彼采葛兮，一日不见，如三月兮。', note: '—— 采葛' },
    { text: '死生契阔，与子成说。执子之手，与子偕老。', note: '—— 击鼓' },
    { text: '呦呦鹿鸣，食野之苹。', note: '—— 鹿鸣' },
    { text: '兄弟阋于墙，外御其侮。', note: '—— 常棣' },
    { text: '岂曰无衣？与子同袍。', note: '—— 无衣' },
    { text: '悲莫悲兮生别离，乐莫乐兮新相知。', note: '—— 少司命' },
    { text: '袅袅兮秋风，洞庭波兮木叶下。', note: '—— 湘夫人' },
    { text: '日月之行，若出其中；星汉灿烂，若出其里。', note: '—— 观沧海' },
    { text: '明月照高楼，流光正徘徊。', note: '—— 七哀诗' },
    { text: '盛年不重来，一日难再晨。', note: '—— 杂诗' },
    { text: '池塘生春草，园柳变鸣禽。', note: '—— 登池上楼' },
    { text: '天苍苍，野茫茫，风吹草低见牛羊。', note: '—— 敕勒歌' },
    { text: '疾风知劲草，板荡识诚臣。', note: '—— 赐萧瑀' },
    { text: '潮平两岸阔，风正一帆悬。', note: '—— 次北固山下' },
    { text: '绿树村边合，青山郭外斜。', note: '—— 过故人庄' },
    { text: '天意怜幽草，人间重晚晴。', note: '—— 晚晴' },
    { text: '永忆江湖归白发，欲回天地入扁舟。', note: '—— 安定城楼' },
    { text: '春心莫共花争发，一寸相思一寸灰。', note: '—— 无题' },
    { text: '直道相思了无益，未妨惆怅是清狂。', note: '—— 无题' },
    { text: '嫦娥应悔偷灵药，碧海青天夜夜心。', note: '—— 嫦娥' },
    { text: '春风桃李花开日，秋雨梧桐叶落时。', note: '—— 长恨歌' },
    { text: '今人不见古时月，今月曾经照古人。', note: '—— 把酒问月' },
    { text: '浮生若梦，为欢几何？', note: '—— 春夜宴从弟桃花园序' },
    { text: '枝上柳绵吹又少，天涯何处无芳草。', note: '—— 蝶恋花·春景' },
    { text: '多情却被无情恼。', note: '—— 蝶恋花·春景' },
    { text: '小楼一夜听春雨，深巷明朝卖杏花。', note: '—— 临安春雨初霁' },
    { text: '塞上长城空自许，镜中衰鬓已先斑。', note: '—— 书愤' },
    { text: '楼船夜雪瓜洲渡，铁马秋风大散关。', note: '—— 书愤' },
    { text: '出师一表真名世，千载谁堪伯仲间！', note: '—— 书愤' },
    { text: '平生不会相思，才会相思，便害相思。', note: '—— 折桂令·春情' },
    { text: '身似浮云，心如飞絮，气若游丝。', note: '—— 折桂令·春情' },
    { text: '孤村落日残霞，轻烟老树寒鸦，一点飞鸿影下。', note: '—— 天净沙·秋' },
    { text: '青山绿水，白草红叶黄花。', note: '—— 天净沙·秋' },
    { text: '一叶叶，一声声，空阶滴到明。', note: '—— 更漏子' },
    { text: '梧桐树，三更雨，不道离情正苦。', note: '—— 更漏子' },
    { text: '人生自古谁无死？留取丹心照汗青。', note: '—— 过零丁洋' },
    { text: '粉骨碎身浑不怕，要留清白在人间。', note: '—— 石灰吟' },
    { text: '千磨万击还坚劲，任尔东西南北风。', note: '—— 竹石' },
    { text: '落红不是无情物，化作春泥更护花。', note: '—— 己亥杂诗' },
    { text: '我劝天公重抖擞，不拘一格降人才。', note: '—— 己亥杂诗' },
    { text: '苟利国家生死以，岂因祸福避趋之。', note: '—— 赴戍登程口占示家人' },
    { text: '海纳百川，有容乃大；壁立千仞，无欲则刚。', note: '—— 林则徐联' },
    { text: '余霞散成绮，澄江静如练。', note: '—— 晚登三山还望京邑' },
    { text: '行到水穷处，坐看云起时。', note: '—— 终南别业' },
    { text: '江流天地外，山色有无中。', note: '—— 汉江临泛' },
    { text: '空山不见人，但闻人语响。', note: '—— 鹿柴' },
    { text: '独坐幽篁里，弹琴复长啸。', note: '—— 竹里馆' },
    { text: '红豆生南国，春来发几枝。', note: '—— 相思' },
    { text: '劝君更尽一杯酒，西出阳关无故人。', note: '—— 送元二使安西' },
    { text: '忽如一夜春风来，千树万树梨花开。', note: '—— 白雪歌送武判官归京' },
    { text: '春潮带雨晚来急，野渡无人舟自横。', note: '—— 滁州西涧' },
    { text: '天街小雨润如酥，草色遥看近却无。', note: '—— 早春呈水部张十八员外' },
    { text: '日出江花红胜火，春来江水绿如蓝。', note: '—— 忆江南' },
    { text: '人间四月芳菲尽，山寺桃花始盛开。', note: '—— 大林寺桃花' },
    { text: '锄禾日当午，汗滴禾下土。', note: '—— 悯农' },
    { text: '鸡声茅店月，人迹板桥霜。', note: '—— 商山早行' },
    { text: '莫听穿林打叶声，何妨吟啸且徐行。', note: '—— 定风波' },
    { text: '会挽雕弓如满月，西北望，射天狼。', note: '—— 江城子·密州出猎' },
    { text: '夜阑卧听风吹雨，铁马冰河入梦来。', note: '—— 十一月四日风雨大作' },
    { text: '半开花有韵，微醉酒全真。', note: '—— 春日山居好十首·其二' },
    { text: '人世几回伤往事，山形依旧枕寒流。', note: '—— 西塞山怀古' },
    { text: '被酒莫惊春睡重，赌书消得泼茶香，当时只道是寻常。', note: '—— 浣溪沙·谁念西风独自凉' },
    { text: '相思相望不相亲，天为谁春。', note: '—— 画堂春·一生一代一双人' },
    { text: '山际见来烟，竹中窥落日。', note: '—— 山中杂诗' },
    { text: '树树皆秋色，山山唯落晖。', note: '—— 野望' },
    { text: '不觉碧山暮，秋云暗几重。', note: '—— 听蜀僧濬弹琴' },
    { text: '丹阳郭里送行舟，一别心知两地秋。', note: '—— 丹阳送韦参军' },
    { text: '况属高风晚，山山黄叶飞。', note: '—— 山中' },
    { text: '荒城临古渡，落日满秋山。', note: '—— 归嵩山作' },
    { text: '云中君不见，竟夕自悲秋。', note: '—— 楚江怀古三首·其一' },
    { text: '落叶他乡树，寒灯独夜人。', note: '—— 灞上秋居' },
    { text: '一声梧叶一声秋，一点芭蕉一点愁，三更归梦三更后。', note: '—— 水仙子·夜雨' },
    { text: '山风吹空林，飒飒如有人。', note: '—— 暮秋山行' },
    { text: '霜降鸿声切，秋深客思迷。', note: '—— 九日登李明府北楼' },
    { text: '漠漠秋云起，稍稍夜寒生。', note: '—— 微雨夜行' },
    { text: '兰叶春葳蕤，桂华秋皎洁。', note: '—— 感遇·其一' },
    { text: '山明水净夜来霜，数树深红出浅黄。', note: '—— 秋词' },
    { text: '何处秋风至？萧萧送雁群。', note: '—— 秋风引' },
    { text: '野色笼寒雾，山光敛暮烟。', note: '—— 秋日别王长史' },
    { text: '山城过雨百花尽，榕叶满庭莺乱啼。', note: '—— 柳州二月榕叶落尽偶题' },
    { text: '日暮秋烟起，萧萧枫树林。', note: '—— 过三闾庙' },
    { text: '萧萧远树疏林外，一半秋山带夕阳。', note: '—— 书河上亭壁' },
    { text: '只有一枝梧叶，不知多少秋声。', note: '—— 清平乐·候蛩凄断' },
    { text: '十轮霜影转庭梧，此夕羁人独向隅。', note: '—— 中秋月' },
    { text: '千里江山寒色远，芦花深处泊孤舟，笛在月明楼。', note: '—— 望江梅·闲梦远' },
    { text: '微阳下乔木，远色隐秋山。', note: '—— 落日怅望' },
    { text: '乡书不可寄，秋雁又南回。', note: '—— 章台夜思' },
    { text: '日夕凉风至，闻蝉但益悲。', note: '—— 秦中感秋寄远上人' },
    { text: '隔断红尘三十里，白云红叶两悠悠。', note: '—— 秋月' },
    { text: '似此星辰非昨夜，为谁风露立中宵。', note: '—— 绮怀·其十五' },
    { text: '十有九人堪白眼，百无一用是书生。', note: '—— 杂感' },
    { text: '仙佛茫茫两未成，只知独夜不平鸣。', note: '—— 杂感' },
    { text: '有情皓月怜孤影，无赖闲花照独眠。', note: '—— 绮怀·其十六' },
    { text: '惨惨柴门风雪夜，此时有子不如无。', note: '—— 别老母' },
    { text: '搴帷拜母河梁去，白发愁看泪眼枯。', note: '—— 别老母' },
    { text: '风蓬飘尽悲歌气，泥絮沾来薄幸名。', note: '—— 杂感' },
    { text: '九月衣裳未剪裁。', note: '—— 都门秋思四首·其一' },
    { text: '花月即今犹似梦，江山从古不宜秋。', note: '—— 金陵杂感' },
    { text: '一滩复一滩，一滩高十丈。三百六十滩，新安在天上。', note: '—— 新安滩' },
    { text: '斜阳冉冉空山冷，剩得凄凉影。', note: '—— 虞美人·斜阳冉冉空山冷' },
    { text: '我昔来时春水荒，我今去时秋草长。', note: '—— 别蒙自' },
    { text: '一生负气成今日，四海无人对夕阳。', note: '—— 忆故居' },
    { text: '秋叶凄清秋草黄，萧条孤馆对斜阳。', note: '—— 秋感' },
    { text: '鹤山曾住此幽人，鹤去人空剩古津。', note: '—— 过江津怀独秀' },
    { text: '渺渺钟声出远方，依依林影万鸦藏。', note: '—— 忆故居' },
    { text: '破碎山河迎胜利，残馀岁月送凄凉。', note: '—— 忆故居' },
    { text: '天平山上白云泉，云自无心水自闲。', note: '—— 白云泉' },
    { text: '曲港跳鱼，圆荷泻露，寂寞无人见。', note: '—— 永遇乐·彭城夜宿燕子楼' },
    { text: '惆怅东栏一株雪，人生看得几清明。', note: '—— 东栏梨花' },
    { text: '清夜无尘，月色如银。酒斟时，须满十分。', note: '—— 行香子·述怀' },
    { text: '惟有王城最堪隐，万人如海一身藏。', note: '—— 病中闻子由得告不赴商州三首·其一' },
    { text: '空山无人，水流花开。', note: '—— 十八大阿罗汉颂' },
    { text: '雪沫乳花浮午盏，蓼茸蒿笋试春盘。人间有味是清欢。', note: '—— 浣溪沙' },
    { text: '微雨过，小荷翻。榴花开欲然。', note: '—— 阮郎归·初夏' },
    { text: '桥如虹，水如空，一叶飘然烟雨中。', note: '—— 长相思' },
    { text: '晚秋天，一霎微雨洒庭轩。', note: '—— 戚氏' },
    { text: '新月娟娟，夜寒江静衔山斗。起来搔首，梅影横窗瘦。', note: '—— 点绛唇' },
    { text: '碧窗斜月蔼深晖，愁听寒螀泪湿衣。', note: '—— 秋闺思二首' },
    { text: '开门未扫杨花雨，待晚先烧柏子香。', note: '—— 宿芥塘佛祠' },
    { text: '风月平生意，江湖自在身。', note: '—— 观西山怀岳麓以为莫能相上下也聊赋此云' },
    { text: '流光容易把人抛。红了樱桃，绿了芭蕉。', note: '—— 一剪梅·舟过吴江' },
    { text: '泪眼问花花不语，乱红飞过秋千去。', note: '—— 蝶恋花·庭院深深深几许' },
    { text: '可堪孤馆闭春寒，杜鹃声里斜阳暮。', note: '—— 踏莎行·郴州旅舍' },
    { text: '枕上诗书闲处好，门前风景雨来佳。', note: '—— 摊破浣溪沙·病起萧萧两鬓华' },
    { text: '今年花来胜去年，可惜明年花更好，知与谁同？', note: '—— 浪淘沙·把酒祝东风' },
    { text: '金风玉露一相逢，便胜却人间无数。', note: '—— 鹊桥仙·纤云弄巧' },
    { text: '两情若是久长时，又岂在朝朝暮暮。', note: '—— 鹊桥仙·纤云弄巧' },
    { text: '只愿君心似我心，定不负相思意。', note: '—— 卜算子·我住长江头' },
    { text: '只恐双溪舴艋舟，载不动许多愁。', note: '—— 武陵春·春晚' },
    { text: '物是人非事事休，欲语泪先流。', note: '—— 武陵春·春晚' },
    { text: '莫道不销魂，帘卷西风，人比黄花瘦。', note: '—— 醉花阴·薄雾浓云愁永昼' },
    { text: '云中谁寄锦书来，雁字回时，月满西楼。', note: '—— 一剪梅·红藕香残玉簟秋' },
    { text: '此情无计可消除，才下眉头，却上心头。', note: '—— 一剪梅·红藕香残玉簟秋' },
    { text: '花自飘零水自流。一种相思，两处闲愁。', note: '—— 一剪梅·红藕香残玉簟秋' },
    { text: '醉里挑灯看剑，梦回吹角连营。', note: '—— 破阵子·为陈同甫赋壮词以寄之' },
    { text: '了却君王天下事，赢得生前身后名。可怜白发生！', note: '—— 破阵子·为陈同甫赋壮词以寄之' },
    { text: '众里寻他千百度，蓦然回首，那人却在，灯火阑珊处。', note: '—— 青玉案·元夕' },
    { text: '东风夜放花千树，更吹落、星如雨。', note: '—— 青玉案·元夕' },
    { text: '明月别枝惊鹊，清风半夜鸣蝉。', note: '—— 西江月·夜行黄沙道中' },
    { text: '稻花香里说丰年，听取蛙声一片。', note: '—— 西江月·夜行黄沙道中' },
    { text: '七八个星天外，两三点雨山前。', note: '—— 西江月·夜行黄沙道中' },
    { text: '想当年，金戈铁马，气吞万里如虎。', note: '—— 永遇乐·京口北固亭怀古' },
    { text: '凭谁问：廉颇老矣，尚能饭否？', note: '—— 永遇乐·京口北固亭怀古' },
    { text: '青山遮不住，毕竟东流去。', note: '—— 菩萨蛮·书江西造口壁' },
    { text: '江晚正愁余，山深闻鹧鸪。', note: '—— 菩萨蛮·书江西造口壁' },
    { text: '郁孤台下清江水，中间多少行人泪。', note: '—— 菩萨蛮·书江西造口壁' },
    { text: '我见青山多妩媚，料青山见我应如是。', note: '—— 贺新郎·甚矣吾衰矣' },
    { text: '少年不识愁滋味，爱上层楼。爱上层楼，为赋新词强说愁。', note: '—— 丑奴儿·书博山道中壁' },
    { text: '而今识尽愁滋味，欲说还休。欲说还休，却道天凉好个秋。', note: '—— 丑奴儿·书博山道中壁' },
    { text: '千金纵买相如赋，脉脉此情谁诉？', note: '—— 摸鱼儿·更能消几番风雨' },
    { text: '君莫舞，君不见、玉环飞燕皆尘土。', note: '—— 摸鱼儿·更能消几番风雨' },
    { text: '休去倚危栏，斜阳正在，烟柳断肠处。', note: '—— 摸鱼儿·更能消几番风雨' },
    { text: '平生塞北江南，归来华发苍颜。', note: '—— 清平乐·独宿博山王氏庵' },
    { text: '布被秋宵梦觉，眼前万里江山。', note: '—— 清平乐·独宿博山王氏庵' },
    { text: '钟鼎山林都是梦，人间宠辱休惊。只消闲处遇平生。', note: '—— 临江仙·钟鼎山林都是梦' },
    { text: '大鹏一日同风起，扶摇直上九万里。', note: '—— 上李邕' },
    { text: '黯乡魂，追旅思，夜夜除非，好梦留人睡。', note: '—— 苏幕遮·怀旧' },
    { text: '明月楼高休独倚，酒入愁肠，化作相思泪。', note: '—— 苏幕遮·怀旧' },
    { text: '行路难，行路难，多歧路，今安在？', note: '—— 行路难'}
  ],
  en: [
    {
      text: 'Unity is strength; the Republic endures.',
      note: 'Emphasises solidarity and the enduring vitality of the Republic.'
    },
    {
      text: 'Every bird has its own sky.',
      note: 'Every citizen deserves the space to grow and thrive.'
    },
    {
      text: 'Of the people, by the law, with wings.',
      note: 'Rooted in the people, guided by law, lifted by wings.'
    },
    {
      text: 'From Jing to the world.',
      note: 'The capital as a starting point — open, connected, outward-looking.'
    },
    {
      text: "The Republic's tomorrow is written today.",
      note: 'Today\u2019s efforts shape the glory of tomorrow.'
    },
    {
      text: 'Digital governance — service at your fingertips.',
      note: 'Bringing public services closer to every citizen.'
    },
    {
      text: 'Liberty, Order, Progress.',
      note: 'Three pursuits of the Republic: bounded liberty, measured order, unceasing progress.'
    },
    {
      text: 'To the stars, on a single feather.',
      note: 'Even the grandest journeys begin with the smallest step.'
    },
    {
      text: 'Fairness and justice are the pillars of the state.',
      note: 'Fairness and justice are the most fundamental ends of governance.'
    },
    {
      text: "Every citizen's voice shall be heard.",
      note: 'A Republic that listens to each and every citizen.'
    },
    {
      text: 'A nation thrives when the rule of law prevails.',
      note: 'The rule of law is the measure of a nation\u2019s rise.'
    },
    {
      text: 'One heart, one mind, one future.',
      note: 'Together in spirit, together in purpose, together towards tomorrow.'
    },
    {
      text: 'Peace across the land, prosperity for all.',
      note: 'A simple wish: a quiet land and a thriving people.'
    },
    {
      text: 'Every innovation is a wing for the nation.',
      note: 'Innovation drives the Republic forward — a wing for its flight.'
    },
    {
      text: 'VENI VIDI VICI.',
      note: '—— Gaius Julius Caesar'
    },
    {
      text: 'Built on honesty, founded on trust.',
      note: 'Individuals stand on integrity; nations are founded on trust.'
    },
    { text: "Forget about the days when it's been cloudy,But don't forget your hours in the sun.", note: '—— Always Have A Dream' },
    { text: 'To be, or not to be: that is the question.', note: '—— William Shakespeare · Hamlet' },
    { text: 'All the world\'s a stage, and all the men and women merely players.', note: '—— William Shakespeare · As You Like It' },
    { text: 'What\'s in a name? That which we call a rose by any other name would smell as sweet.', note: '—— William Shakespeare · Romeo and Juliet' },
    { text: 'We are such stuff as dreams are made on.', note: '—— William Shakespeare · The Tempest' },
    { text: 'The course of true love never did run smooth.', note: '—— William Shakespeare · A Midsummer Night\'s Dream' },
    { text: 'Parting is such sweet sorrow.', note: '—— William Shakespeare · Romeo and Juliet' },
    { text: 'There is nothing either good or bad, but thinking makes it so.', note: '—— William Shakespeare · Hamlet' },
    { text: 'This above all: to thine own self be true.', note: '—— William Shakespeare · Hamlet' },
    { text: 'Some are born great, some achieve greatness, and some have greatness thrust upon them.', note: '—— William Shakespeare · Twelfth Night' },
    { text: 'The fault, dear Brutus, is not in our stars, but in ourselves.', note: '—— William Shakespeare · Julius Caesar' },
    { text: 'All that glitters is not gold.', note: '—— William Shakespeare · The Merchant of Venice' },
    { text: 'Brevity is the soul of wit.', note: '—— William Shakespeare · Hamlet' },
    { text: 'I wandered lonely as a cloud.', note: '—— William Wordsworth · Daffodils' },
    { text: 'The child is father of the Man.', note: '—— William Wordsworth · My Heart Leaps Up' },
    { text: 'Poetry is the spontaneous overflow of powerful feelings.', note: '—— William Wordsworth' },
    { text: 'A thing of beauty is a joy for ever.', note: '—— John Keats · Endymion' },
    { text: 'Beauty is truth, truth beauty.', note: '—— John Keats · Ode on a Grecian Urn' },
    { text: 'Season of mists and mellow fruitfulness.', note: '—— John Keats · To Autumn' },
    { text: 'If Winter comes, can Spring be far behind?', note: '—— Percy Bysshe Shelley · Ode to the West Wind' },
    { text: 'Our sweetest songs are those that tell of saddest thought.', note: '—— Percy Bysshe Shelley · To a Skylark' },
    { text: 'I met a traveller from an antique land.', note: '—— Percy Bysshe Shelley · Ozymandias' },
    { text: 'She walks in beauty, like the night.', note: '—— Lord Byron · She Walks in Beauty' },
    { text: 'The heart will break, but broken live on.', note: '—— Lord Byron' },
    { text: 'I love not man the less, but Nature more.', note: '—— Lord Byron · Childe Harold\'s Pilgrimage' },
    { text: 'Tis better to have loved and lost than never to have loved at all.', note: '—— Alfred Tennyson · In Memoriam' },
    { text: 'To strive, to seek, to find, and not to yield.', note: '—— Alfred Tennyson · Ulysses' },
    { text: 'Ring out the old, ring in the new.', note: '—— Alfred Tennyson · In Memoriam' },
    { text: 'To see a World in a Grain of Sand.', note: '—— William Blake · Auguries of Innocence' },
    { text: 'Tyger Tyger, burning bright.', note: '—— William Blake · The Tyger' },
    { text: 'The road of excess leads to the palace of wisdom.', note: '—— William Blake' },
    { text: 'A truth that\'s told with bad intent beats all the lies you can invent.', note: '—— William Blake · Auguries of Innocence' },
    { text: 'O my Luve\'s like a red, red rose.', note: '—— Robert Burns · A Red, Red Rose' },
    { text: 'The best-laid schemes o\' mice an\' men gang aft agley.', note: '—— Robert Burns · To a Mouse' },
    { text: 'Water, water, everywhere, nor any drop to drink.', note: '—— Samuel Taylor Coleridge · The Rime of the Ancient Mariner' },
    { text: 'In Xanadu did Kubla Khan a stately pleasure-dome decree.', note: '—— Samuel Taylor Coleridge · Kubla Khan' },
    { text: 'Grow old along with me! The best is yet to be.', note: '—— Robert Browning · Rabbi Ben Ezra' },
    { text: 'A man\'s reach should exceed his grasp, or what\'s a heaven for?', note: '—— Robert Browning · Andrea del Sarto' },
    { text: 'Hope is the thing with feathers.', note: '—— Emily Dickinson' },
    { text: 'Because I could not stop for Death.', note: '—— Emily Dickinson' },
    { text: 'I\'m Nobody! Who are you?', note: '—— Emily Dickinson' },
    { text: 'Tell all the Truth but tell it slant.', note: '—— Emily Dickinson' },
    { text: 'Success is counted sweetest by those who ne\'er succeed.', note: '—— Emily Dickinson' },
    { text: 'I celebrate myself, and sing myself.', note: '—— Walt Whitman · Song of Myself' },
    { text: 'O Captain! My Captain! our fearful trip is done.', note: '—— Walt Whitman · O Captain! My Captain!' },
    { text: 'I sound my barbaric yawp over the roofs of the world.', note: '—— Walt Whitman · Song of Myself' },
    { text: 'Keep your face always toward the sunshine, and shadows will fall behind you.', note: '—— Walt Whitman' },
    { text: 'Let your soul stand cool and composed before a million universes.', note: '—— Walt Whitman · Song of Myself' },
    { text: 'Two roads diverged in a wood, and I took the one less traveled by.', note: '—— Robert Frost · The Road Not Taken' },
    { text: 'Good fences make good neighbors.', note: '—— Robert Frost · Mending Wall' },
    { text: 'The woods are lovely, dark and deep.', note: '—— Robert Frost · Stopping by Woods on a Snowy Evening' },
    { text: 'Home is the place where, when you have to go there, they have to take you in.', note: '—— Robert Frost · The Death of the Hired Man' },
    { text: 'Poetry is what gets lost in translation.', note: '—— Robert Frost' },
    { text: 'In three words I can sum up everything I\'ve learned about life: it goes on.', note: '—— Robert Frost' },
    { text: 'The best way out is always through.', note: '—— Robert Frost · A Servant to Servants' },
    { text: 'Earth\'s the right place for love.', note: '—— Robert Frost · Birches' },
    { text: 'April is the cruellest month.', note: '—— T.S. Eliot · The Waste Land' },
    { text: 'I have measured out my life with coffee spoons.', note: '—— T.S. Eliot · The Love Song of J. Alfred Prufrock' },
    { text: 'This is the way the world ends, not with a bang but a whimper.', note: '—— T.S. Eliot · The Hollow Men' },
    { text: 'We shall not cease from exploration, and the end of all our exploring will be to arrive where we started.', note: '—— T.S. Eliot · Little Gidding' },
    { text: 'Tread softly because you tread on my dreams.', note: '—— W.B. Yeats · He Wishes for the Cloths of Heaven' },
    { text: 'Things fall apart; the centre cannot hold.', note: '—— W.B. Yeats · The Second Coming' },
    { text: 'How can we know the dancer from the dance?', note: '—— W.B. Yeats · Among School Children' },
    { text: 'When you are old and grey and full of sleep.', note: '—— W.B. Yeats · When You Are Old' },
    { text: 'The apparition of these faces in the crowd: Petals on a wet, black bough.', note: '—— Ezra Pound · In a Station of the Metro' },
    { text: 'And the days are not full enough.', note: '—— Ezra Pound · The River-Merchant\'s Wife' },
    { text: 'Stop all the clocks, cut off the telephone.', note: '—— W.H. Auden · Funeral Blues' },
    { text: 'If equal affection cannot be, let the more loving one be me.', note: '—— W.H. Auden · The More Loving One' },
    { text: 'We must love one another or die.', note: '—— W.H. Auden · September 1, 1939' },
    { text: 'Poetry makes nothing happen.', note: '—— W.H. Auden · In Memory of W.B. Yeats' },
    { text: 'i carry your heart with me(i carry it in my heart).', note: '—— E.E. Cummings' },
    { text: 'The earth laughs in flowers.', note: '—— E.E. Cummings' },
    { text: 'since feeling is first.', note: '—— E.E. Cummings' },
    { text: 'Hold fast to dreams, for if dreams die life is a broken-winged bird that cannot fly.', note: '—— Langston Hughes · Dreams' },
    { text: 'I, too, sing America.', note: '—— Langston Hughes · I, Too' },
    { text: 'Let America be America again.', note: '—— Langston Hughes · Let America Be America Again' },
    { text: 'Do not go gentle into that good night.', note: '—— Dylan Thomas' },
    { text: 'And death shall have no dominion.', note: '—— Dylan Thomas' },
    { text: 'Though lovers be lost love shall not.', note: '—— Dylan Thomas' },
    { text: 'Let be be finale of seem.', note: '—— Wallace Stevens · The Emperor of Ice-Cream' },
    { text: 'After the final no there comes a yes.', note: '—— Wallace Stevens · The Well Dressed Man with a Beard' },
    { text: 'What will survive of us is love.', note: '—— Philip Larkin · An Arundel Tomb' },
    { text: 'My candle burns at both ends.', note: '—— Edna St. Vincent Millay · First Fig' },
    { text: 'My heart is like a singing bird.', note: '—— Christina Rossetti · A Birthday' },
    { text: 'Better by far you should forget and smile than that you should remember and be sad.', note: '—— Christina Rossetti · Remember' },
    { text: 'There will come soft rains and the smell of the ground.', note: '—— Sara Teasdale' },
    { text: 'Tell me, what is it you plan to do with your one wild and precious life?', note: '—— Mary Oliver · The Summer Day' },
    { text: 'You do not have to be good.', note: '—— Mary Oliver · Wild Geese' },
    { text: 'Someone I loved once gave me a box full of darkness.', note: '—— Mary Oliver · The Uses of Sorrow' },
    { text: 'The fog comes on little cat feet.', note: '—— Carl Sandburg · Fog' },
    { text: 'so much depends upon a red wheel barrow.', note: '—— William Carlos Williams · The Red Wheelbarrow' },
    { text: 'Between my finger and my thumb the squat pen rests; I\'ll dig with it.', note: '—— Seamus Heaney · Digging' },
    { text: 'Hope is not optimism, which expects things to turn out well, but something rooted in the conviction that there is good worth working for.', note: '—— Seamus Heaney' },
    { text: 'Out of the ash I rise with my red hair and I eat men like air.', note: '—— Sylvia Plath · Lady Lazarus' },
    { text: 'Let life be beautiful like summer flowers and death like autumn leaves.', note: '—— Rabindranath Tagore · Stray Birds' },
    { text: 'The butterfly counts not months but moments, and has time enough.', note: '—— Rabindranath Tagore · Stray Birds' },
    { text: 'Where the mind is without fear and the head is held high.', note: '—— Rabindranath Tagore · Gitanjali' },
    { text: 'If you shed tears when you miss the sun, you also miss the stars.', note: '—— Rabindranath Tagore · Stray Birds' },
    { text: 'Your children are not your children.', note: '—— Kahlil Gibran · The Prophet' },
    { text: 'In the sweetness of friendship let there be laughter, and sharing of pleasures.', note: '—— Kahlil Gibran · The Prophet' },
    { text: 'I want to do with you what spring does with the cherry trees.', note: '—— Pablo Neruda · Sonnet XVII' },
    { text: 'Love is so short, forgetting is so long.', note: '—— Pablo Neruda' },
    { text: 'The wound is the place where the Light enters you.', note: '—— Rumi' },
    { text: 'You are not a drop in the ocean. You are the entire ocean in a drop.', note: '—— Rumi' },
    { text: 'Raise your words, not your voice. It is rain that grows flowers, not thunder.', note: '—— Rumi' },
    { text: 'Let everything happen to you: beauty and terror. Just keep going. No feeling is final.', note: '—— Rainer Maria Rilke' },
    { text: 'Perhaps all the dragons in our lives are princesses who are only waiting to see us act, just once, with beauty and courage.', note: '—— Rainer Maria Rilke · Letters to a Young Poet' },
    { text: 'Within you there is a stillness and a sanctuary to which you can retreat at any time and be yourself.', note: '—— Hermann Hesse · Siddhartha' },
    { text: 'The bird fights its way out of the egg. The egg is the world. Who would be born must first destroy a world.', note: '—— Hermann Hesse · Demian' },
    { text: 'A book must be the axe for the frozen sea within us.', note: '—— Franz Kafka' },
    { text: 'In the depth of winter, I finally learned that within me there lay an invincible summer.', note: '—— Albert Camus' },
    { text: 'You will never be happy if you continue to search for what happiness consists of.', note: '—— Albert Camus' },
    { text: 'Freedom is what you do with what\'s been done to you.', note: '—— Jean-Paul Sartre' },
    { text: 'One is not born, but rather becomes, a woman.', note: '—— Simone de Beauvoir · The Second Sex' },
    { text: 'A woman must have money and a room of her own if she is to write fiction.', note: '—— Virginia Woolf · A Room of One\'s Own' },
    { text: 'For most of history, Anonymous was a woman.', note: '—— Virginia Woolf · A Room of One\'s Own' },
    { text: 'I am rooted, but I flow.', note: '—— Virginia Woolf · The Waves' },
    { text: 'There is no gate, no lock, no bolt that you can set upon the freedom of my mind.', note: '—— Virginia Woolf · A Room of One\'s Own' },
    { text: 'It is never too late to be what you might have been.', note: '—— George Eliot · Middlemarch' },
    { text: 'What do we live for, if it is not to make life less difficult for each other?', note: '—— George Eliot · Middlemarch' },
    { text: 'Only connect! That was the whole of her sermon.', note: '—— E.M. Forster · Howards End' },
    { text: 'The way to love anything is to realize that it may be lost.', note: '—— G.K. Chesterton' },
    { text: 'Not all those who wander are lost.', note: '—— J.R.R. Tolkien · The Fellowship of the Ring' },
    { text: 'Even the smallest person can change the course of the future.', note: '—— J.R.R. Tolkien' },
    { text: 'All we have to decide is what to do with the time that is given us.', note: '—— J.R.R. Tolkien · The Fellowship of the Ring' },
    { text: 'There are far, far better things ahead than any we leave behind.', note: '—— C.S. Lewis' },
    { text: 'You can never get a cup of tea large enough or a book long enough to suit me.', note: '—— C.S. Lewis' },
    { text: 'It is our choices, Harry, that show what we truly are, far more than our abilities.', note: '—— J.K. Rowling · Harry Potter' },
    { text: 'Happiness can be found, even in the darkest of times, if one only remembers to turn on the light.', note: '—— J.K. Rowling · Harry Potter' },
    { text: 'It does not do to dwell on dreams and forget to live.', note: '—— J.K. Rowling · Harry Potter' },
    { text: 'A reader lives a thousand lives before he dies. The man who never reads lives only one.', note: '—— George R.R. Martin' },
    { text: 'The world always seems brighter when you\'ve just made something that wasn\'t there before.', note: '—— Neil Gaiman' },
    { text: 'We are what we pretend to be, so we must be careful about what we pretend to be.', note: '—— Kurt Vonnegut · Mother Night' },
    { text: 'Everything was beautiful and nothing hurt.', note: '—— Kurt Vonnegut · Slaughterhouse-Five' },
    { text: 'I urge you to please notice when you are happy, and exclaim or murmur or think at some point, \'If this isn\'t nice, I don\'t know what is.\'', note: '—— Kurt Vonnegut' },
    { text: 'You don\'t have to burn books to destroy a culture. Just get people to stop reading them.', note: '—— Ray Bradbury' },
    { text: 'You never really understand a person until you consider things from his point of view.', note: '—— Harper Lee · To Kill a Mockingbird' },
    { text: 'The one thing that doesn\'t abide by majority rule is a person\'s conscience.', note: '—— Harper Lee · To Kill a Mockingbird' },
    { text: 'Call me Ishmael.', note: '—— Herman Melville · Moby-Dick' },
    { text: 'I know not all that may be coming, but be it what it will, I\'ll go to it laughing.', note: '—— Herman Melville · Moby-Dick' },
    { text: 'We live as we dream — alone.', note: '—— Joseph Conrad · Heart of Darkness' },
    { text: 'In a time of deceit telling the truth is a revolutionary act.', note: '—— George Orwell' },
    { text: 'It was the best of times, it was the worst of times.', note: '—— Charles Dickens · A Tale of Two Cities' },
    { text: 'Have a heart that never hardens, and a temper that never tires, and a touch that never hurts.', note: '—— Charles Dickens' },
    { text: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.', note: '—— Jane Austen · Pride and Prejudice' },
    { text: 'There is no charm equal to tenderness of heart.', note: '—— Jane Austen · Emma' },
    { text: 'I am no bird; and no net ensnares me: I am a free human being with an independent will.', note: '—— Charlotte Brontë · Jane Eyre' },
    { text: 'Whatever our souls are made of, his and mine are the same.', note: '—— Emily Brontë · Wuthering Heights' },
    { text: 'Everyone thinks of changing the world, but no one thinks of changing himself.', note: '—— Leo Tolstoy' },
    { text: 'The two most powerful warriors are patience and time.', note: '—— Leo Tolstoy · War and Peace' },
    { text: 'All happy families are alike; each unhappy family is unhappy in its own way.', note: '—— Leo Tolstoy · Anna Karenina' },
    { text: 'Beauty will save the world.', note: '—— Fyodor Dostoevsky · The Idiot' },
    { text: 'What is essential is invisible to the eye.', note: '—— Antoine de Saint-Exupéry · The Little Prince' },
    { text: 'All grown-ups were once children... but only few of them remember it.', note: '—— Antoine de Saint-Exupéry · The Little Prince' },
    { text: 'Even the darkest night will end and the sun will rise.', note: '—— Victor Hugo · Les Misérables' },
    { text: 'To love another person is to see the face of God.', note: '—— Victor Hugo · Les Misérables' },
    { text: 'The world breaks everyone and afterward many are strong at the broken places.', note: '—— Ernest Hemingway · A Farewell to Arms' },
    { text: 'Courage is grace under pressure.', note: '—— Ernest Hemingway' },
    { text: 'So we beat on, boats against the current, borne back ceaselessly into the past.', note: '—— F. Scott Fitzgerald · The Great Gatsby' },
    { text: 'There are all kinds of love in this world but never the same love twice.', note: '—— F. Scott Fitzgerald' },
    { text: 'I\'ve learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.', note: '—— Maya Angelou' },
    { text: 'Still I rise.', note: '—— Maya Angelou' },
    { text: 'You may shoot me with your words, you may cut me with your eyes, but still, like air, I\'ll rise.', note: '—— Maya Angelou · Still I Rise' },
    { text: 'We may encounter many defeats but we must not be defeated.', note: '—— Maya Angelou' },
    { text: 'When someone shows you who they are, believe them the first time.', note: '—— Maya Angelou' },
    { text: 'If you\'re always trying to be normal, you will never know how amazing you can be.', note: '—— Maya Angelou' },
    { text: 'The unexamined life is not worth living.', note: '—— Socrates' },
    { text: 'I know that I know nothing.', note: '—— Socrates' },
    { text: 'It is during our darkest moments that we must focus to see the light.', note: '—— Aristotle' },
    { text: 'The whole is greater than the sum of its parts.', note: '—— Aristotle' },
    { text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', note: '—— Will Durant, on Aristotle' },
    { text: 'There is no royal road to geometry.', note: '—— Euclid' },
    { text: 'I think, therefore I am.', note: '—— René Descartes' },
    { text: 'The heart has its reasons of which reason knows nothing.', note: '—— Blaise Pascal' },
    { text: 'Man is born free, and everywhere he is in chains.', note: '—— Jean-Jacques Rousseau' },
    { text: 'Imagination rules the world.', note: '—— Napoleon Bonaparte' },
    { text: 'To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.', note: '—— Ralph Waldo Emerson' },
    { text: 'Do not go where the path may lead, go instead where there is no path and leave a trail.', note: '—— Ralph Waldo Emerson' },
    { text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.', note: '—— Ralph Waldo Emerson' },
    { text: 'Every wall is a door.', note: '—— Ralph Waldo Emerson' },
    { text: 'I went to the woods because I wished to live deliberately.', note: '—— Henry David Thoreau · Walden' },
    { text: 'The mass of men lead lives of quiet desperation.', note: '—— Henry David Thoreau · Walden' },
    { text: 'Go confidently in the direction of your dreams. Live the life you have imagined.', note: '—— Henry David Thoreau · Walden' },
    { text: 'It\'s not what you look at that matters, it\'s what you see.', note: '—— Henry David Thoreau' },
    { text: 'The two most important days in your life are the day you are born and the day you find out why.', note: '—— Mark Twain' },
    { text: 'Whenever you find yourself on the side of the majority, it is time to pause and reflect.', note: '—— Mark Twain' },
    { text: 'Twenty years from now you will be more disappointed by the things that you didn\'t do than by the ones you did do.', note: '—— Mark Twain' },
    { text: 'Kindness is the language which the deaf can hear and the blind can see.', note: '—— Mark Twain' },
    { text: 'Courage is resistance to fear, mastery of fear — not absence of fear.', note: '—— Mark Twain' },
    { text: 'We are all in the gutter, but some of us are looking at the stars.', note: '—— Oscar Wilde · Lady Windermere\'s Fan' },
    { text: 'Be yourself; everyone else is already taken.', note: '—— Oscar Wilde' },
    { text: 'To live is the rarest thing in the world. Most people exist, that is all.', note: '—— Oscar Wilde' },
    { text: 'Experience is simply the name we give our mistakes.', note: '—— Oscar Wilde' },
    { text: 'Life imitates Art far more than Art imitates Life.', note: '—— Oscar Wilde · The Decay of Lying' },
    { text: 'Life isn\'t about finding yourself. Life is about creating yourself.', note: '—— George Bernard Shaw' },
    { text: 'You see things; and you say \'Why?\' But I dream things that never were; and I say \'Why not?\'', note: '—— George Bernard Shaw' },
    { text: 'Imagination is more important than knowledge.', note: '—— Albert Einstein' },
    { text: 'The important thing is not to stop questioning.', note: '—— Albert Einstein' },
    { text: 'Life is like riding a bicycle. To keep your balance, you must keep moving.', note: '—— Albert Einstein' },
    { text: 'Anyone who has never made a mistake has never tried anything new.', note: '—— Albert Einstein' },
    { text: 'Try not to become a man of success, but rather try to become a man of value.', note: '—— Albert Einstein' },
    { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', note: '—— Winston Churchill' },
    { text: 'Courage is what it takes to stand up and speak; courage is also what it takes to sit down and listen.', note: '—— Winston Churchill' },
    { text: 'If you\'re going through hell, keep going.', note: '—— Winston Churchill' },
    { text: 'Whatever you are, be a good one.', note: '—— Abraham Lincoln' },
    { text: 'Give me six hours to chop down a tree and I will spend the first four sharpening the axe.', note: '—— Abraham Lincoln' },
    { text: 'In the end, it\'s not the years in your life that count. It\'s the life in your years.', note: '—— Abraham Lincoln' },
    { text: 'Well done is better than well said.', note: '—— Benjamin Franklin' },
    { text: 'An investment in knowledge pays the best interest.', note: '—— Benjamin Franklin' },
    { text: 'Either write something worth reading or do something worth writing.', note: '—— Benjamin Franklin' },
    { text: 'Be the change that you wish to see in the world.', note: '—— Mahatma Gandhi' },
    { text: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', note: '—— Mahatma Gandhi' },
    { text: 'Happiness is when what you think, what you say, and what you do are in harmony.', note: '—— Mahatma Gandhi' },
    { text: 'Education is the most powerful weapon which you can use to change the world.', note: '—— Nelson Mandela' },
    { text: 'It always seems impossible until it\'s done.', note: '—— Nelson Mandela' },
    { text: 'I learned that courage was not the absence of fear, but the triumph over it.', note: '—— Nelson Mandela · Long Walk to Freedom' },
    { text: 'Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.', note: '—— Martin Luther King Jr.' },
    { text: 'The time is always right to do what is right.', note: '—— Martin Luther King Jr.' },
    { text: 'Faith is taking the first step even when you don\'t see the whole staircase.', note: '—— Martin Luther King Jr.' },
    { text: 'Ask not what your country can do for you — ask what you can do for your country.', note: '—— John F. Kennedy' },
    { text: 'Change is the law of life. And those who look only to the past or present are certain to miss the future.', note: '—— John F. Kennedy' },
    { text: 'We choose to go to the moon in this decade, not because it is easy, but because it is hard.', note: '—— John F. Kennedy' },
    { text: 'The best and most beautiful things in the world cannot be seen or even touched — they must be felt with the heart.', note: '—— Helen Keller' },
    { text: 'Optimism is the faith that leads to achievement. Nothing can be done without hope and confidence.', note: '—— Helen Keller' },
    { text: 'When one door of happiness closes, another opens.', note: '—— Helen Keller' },
    { text: 'How wonderful it is that nobody need wait a single moment before starting to improve the world.', note: '—— Anne Frank' },
    { text: 'In spite of everything I still believe that people are really good at heart.', note: '—— Anne Frank' },
    { text: 'Not all of us can do great things. But we can do small things with great love.', note: '—— Mother Teresa' },
    { text: 'Spread love everywhere you go. Let no one ever come to you without leaving happier.', note: '—— Mother Teresa' },
    { text: 'The future belongs to those who believe in the beauty of their dreams.', note: '—— Eleanor Roosevelt' },
    { text: 'No one can make you feel inferior without your consent.', note: '—— Eleanor Roosevelt' },
    { text: 'Great minds discuss ideas; average minds discuss events; small minds discuss people.', note: '—— Eleanor Roosevelt' },
    { text: 'You have brains in your head. You have feet in your shoes. You can steer yourself any direction you choose.', note: '—— Dr. Seuss · Oh, the Places You\'ll Go!' },
    { text: 'The more that you read, the more things you will know.', note: '—— Dr. Seuss' },
    { text: 'If you have good thoughts, they will shine out of your face like sunbeams and you will always look lovely.', note: '—— Roald Dahl · The Twits' },
    { text: 'Those who don\'t believe in magic will never find it.', note: '—— Roald Dahl' },
    { text: 'You are braver than you believe, stronger than you seem, and smarter than you think.', note: '—— A.A. Milne · Winnie-the-Pooh' },
    { text: 'A day without a friend is like a pot without a single drop of honey left inside.', note: '—— A.A. Milne · Winnie-the-Pooh' },
    { text: 'All our dreams can come true, if we have the courage to pursue them.', note: '—— Walt Disney' },
    { text: 'If you can dream it, you can do it.', note: '—— Walt Disney' },
    { text: 'The way to get started is to quit talking and begin doing.', note: '—— Walt Disney' },
    { text: 'Stay hungry, stay foolish.', note: '—— Steve Jobs' },
    { text: 'Your time is limited, so don\'t waste it living someone else\'s life.', note: '—— Steve Jobs' },
    { text: 'The only way to do great work is to love what you do.', note: '—— Steve Jobs' },
    { text: 'Turn your wounds into wisdom.', note: '—— Oprah Winfrey' },
    { text: 'The biggest adventure you can take is to live the life of your dreams.', note: '—— Oprah Winfrey' },
    { text: 'For beautiful eyes, look for the good in others; for beautiful lips, speak only words of kindness.', note: '—— Audrey Hepburn' },
    { text: 'Nothing is impossible, the word itself says \'I\'m possible\'!', note: '—— Audrey Hepburn' },
    { text: 'The answer, my friend, is blowin\' in the wind.', note: '—— Bob Dylan · Blowin\' in the Wind' },
    { text: 'May you stay forever young.', note: '—— Bob Dylan' },
    { text: 'Imagine all the people living life in peace.', note: '—— John Lennon · Imagine' },
    { text: 'Life is what happens when you\'re busy making other plans.', note: '—— John Lennon' },
    { text: 'Emancipate yourselves from mental slavery; none but ourselves can free our minds.', note: '—— Bob Marley · Redemption Song' },
    { text: 'One love, one heart.', note: '—— Bob Marley' },
    { text: 'There is a crack in everything. That\'s how the light gets in.', note: '—— Leonard Cohen · Anthem' },
    { text: 'Hello darkness, my old friend.', note: '—— Paul Simon · The Sound of Silence' },
    { text: 'When the power of love overcomes the love of power, the world will know peace.', note: '—— Jimi Hendrix' },
    { text: 'Any sufficiently advanced technology is indistinguishable from magic.', note: '—— Arthur C. Clarke' },
    { text: 'The saddest aspect of life right now is that science gathers knowledge faster than society gathers wisdom.', note: '—— Isaac Asimov' },
    { text: 'We are made of star-stuff.', note: '—— Carl Sagan · Cosmos' },
    { text: 'Somewhere, something incredible is waiting to be known.', note: '—— Carl Sagan' },
    { text: 'For small creatures such as we the vastness is bearable only through love.', note: '—— Carl Sagan · Contact' },
    { text: 'However difficult life may seem, there is always something you can do and succeed at.', note: '—— Stephen Hawking' },
    { text: 'Intelligence is the ability to adapt to change.', note: '—— Stephen Hawking' },
    { text: 'Nothing in life is to be feared, it is only to be understood.', note: '—— Marie Curie' },
    { text: 'I never see what has been done; I only see what remains to be done.', note: '—— Marie Curie' },
    { text: 'The present is theirs; the future, for which I really worked, is mine.', note: '—— Nikola Tesla' },
    { text: 'Genius is one percent inspiration and ninety-nine percent perspiration.', note: '—— Thomas Edison' },
    { text: 'I have not failed. I\'ve just found 10,000 ways that won\'t work.', note: '—— Thomas Edison' },
    { text: 'Many of life\'s failures are people who did not realize how close they were to success when they gave up.', note: '—— Thomas Edison' },
    { text: 'Whether you think you can, or you think you can\'t — you\'re right.', note: '—— Henry Ford' },
    { text: 'Coming together is a beginning; keeping together is progress; working together is success.', note: '—— Henry Ford' },
    { text: 'Anyone who stops learning is old, whether at twenty or eighty.', note: '—— Henry Ford' },
    { text: 'Do not let what you cannot do interfere with what you can do.', note: '—— John Wooden' },
    { text: 'It\'s what you learn after you know it all that counts.', note: '—— John Wooden' },
    { text: 'Winners never quit, and quitters never win.', note: '—— Vince Lombardi' },
    { text: 'I\'ve missed more than 9000 shots in my career. I\'ve lost almost 300 games. And that is why I succeed.', note: '—— Michael Jordan' },
    { text: 'You miss 100% of the shots you don\'t take.', note: '—— Wayne Gretzky' },
    { text: 'Never let the fear of striking out keep you from playing the game.', note: '—— Babe Ruth' },
    { text: 'The journey of a thousand miles begins with a single step.', note: '—— Lao Tzu' },
    { text: 'When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it — that is knowledge.', note: '—— Confucius' },
    { text: 'It does not matter how slowly you go as long as you do not stop.', note: '—— Confucius' },
    { text: 'Better to light one small candle than to curse the darkness.', note: '—— Chinese proverb' },
    { text: 'When the winds of change blow, some build walls while others build windmills.', note: '—— Chinese proverb' },
    { text: 'A bird does not sing because it has an answer, it sings because it has a song.', note: '—— Chinese proverb' },
    { text: 'Fall seven times, stand up eight.', note: '—— Japanese proverb' },
    { text: 'The bamboo that bends is stronger than the oak that resists.', note: '—— Japanese proverb' },
    { text: 'You can\'t always get what you want, but if you try sometimes, you just might find you get what you need.', note: '—— The Rolling Stones' },
    { text: 'All you need is love.', note: '—— The Beatles' },
    { text: 'The only thing we have to fear is fear itself.', note: '—— Franklin D. Roosevelt' },
    { text: 'We are the champions, my friends.', note: '—— Queen' },
    { text: 'Keep your eyes on the stars, and your feet on the ground.', note: '—— Theodore Roosevelt' },
    { text: 'The secret of getting ahead is getting started.', note: '—— Mark Twain' },
    { text: 'I have promises to keep, and miles to go before I sleep.', note: '—— Robert Frost · Stopping by Woods on a Snowy Evening' },
    { text: 'If you can keep your head when all about you are losing theirs.', note: '—— Rudyard Kipling · If—' },
    { text: 'Fill the unforgiving minute with sixty seconds\' worth of distance run.', note: '—— Rudyard Kipling · If—' },
    { text: 'The sea does not reward those who are too anxious, too greedy, or too impatient.', note: '—— Anne Morrow Lindbergh · Gift from the Sea' },
    { text: 'What is a friend? A single soul dwelling in two bodies.', note: '—— Aristotle' },
    { text: 'Only the educated are free.', note: '—— Epictetus' },
    { text: 'It is not that we have a short time to live, but that we waste a lot of it.', note: '—— Seneca' },
    { text: 'We suffer more often in imagination than in reality.', note: '—— Seneca' },
    { text: 'The obstacle is the way.', note: '—— Marcus Aurelius' },
    { text: 'You have power over your mind — not outside events. Realize this, and you will find strength.', note: '—— Marcus Aurelius' },
    { text: 'Waste no more time arguing about what a good man should be. Be one.', note: '—— Marcus Aurelius' },
    { text: 'Choose a job you love, and you will never have to work a day in your life.', note: '—— Confucius' },
    { text: 'The art of being wise is the art of knowing what to overlook.', note: '—— William James' },
    { text: 'Act as if what you do makes a difference. It does.', note: '—— William James' },
    { text: 'The deepest principle in human nature is the craving to be appreciated.', note: '—— William James' },
    { text: 'Happiness depends upon ourselves.', note: '—— Aristotle' },
    { text: 'The soul becomes dyed with the colour of its thoughts.', note: '—— Marcus Aurelius' },
    { text: 'Everything has beauty, but not everyone sees it.', note: '—— Confucius' },
    { text: 'Wherever you go, go with all your heart.', note: '—— Confucius' },
    { text: 'He who learns but does not think is lost. He who thinks but does not learn is in great danger.', note: '—— Confucius' },
    { text: 'The wise man belongs to all countries, for the home of a great soul is the whole world.', note: '—— Democritus' },
    { text: 'It is not the mountain we conquer, but ourselves.', note: '—— Edmund Hillary' },
    { text: 'Nothing great is ever achieved without enthusiasm.', note: '—— Ralph Waldo Emerson' },
    { text: 'Do what you can, with what you have, where you are.', note: '—— Theodore Roosevelt' },
    { text: 'Believe you can and you\'re halfway there.', note: '—— Theodore Roosevelt' },
    { text: 'It is hard to fail, but it is worse never to have tried to succeed.', note: '—— Theodore Roosevelt' },
    { text: 'Life shrinks or expands in proportion to one\'s courage.', note: '—— Anaïs Nin' },
    { text: 'We write to taste life twice, in the moment and in retrospect.', note: '—— Anaïs Nin' },
    { text: 'We do not remember days, we remember moments.', note: '—— Cesare Pavese' },
    { text: 'The true mystery of the world is the visible, not the invisible.', note: '—— Oscar Wilde' },
    { text: 'A dream you dream alone is only a dream. A dream you dream together is reality.', note: '—— Yoko Ono' },
    { text: 'Everything you can imagine is real.', note: '—— Pablo Picasso' },
    { text: 'Art washes away from the soul the dust of everyday life.', note: '—— Pablo Picasso' },
    { text: 'Every child is an artist. The problem is how to remain an artist once we grow up.', note: '—— Pablo Picasso' },
    { text: 'Painting is just another way of keeping a diary.', note: '—— Pablo Picasso' },
    { text: 'Music is the shorthand of emotion.', note: '—— Leo Tolstoy' },
    { text: 'Where words leave off, music begins.', note: '—— Heinrich Heine' },
    { text: 'Music expresses that which cannot be said and on which it is impossible to be silent.', note: '—— Victor Hugo' },
    { text: 'If music be the food of love, play on.', note: '—— William Shakespeare · Twelfth Night' },
    { text: 'A painter paints pictures on canvas. But musicians paint their pictures on silence.', note: '—— Leopold Stokowski' },
    { text: 'Science is organized knowledge. Wisdom is organized life.', note: '—— Immanuel Kant' },
    { text: 'Two things fill the mind with ever new and increasing admiration and awe — the starry heavens above me and the moral law within me.', note: '—— Immanuel Kant' },
    { text: 'Dare to know! Have the courage to use your own reason.', note: '—— Immanuel Kant' },
    { text: 'Give me a lever long enough and a fulcrum on which to place it, and I shall move the world.', note: '—— Archimedes' },
    { text: 'Nature is written in the language of mathematics.', note: '—— Galileo Galilei' },
    { text: 'And yet it moves.', note: '—— Galileo Galilei' },
    { text: 'The good thing about science is that it\'s true whether or not you believe in it.', note: '—— Neil deGrasse Tyson' },
    { text: 'We are stardust brought to life, then empowered by the universe to figure itself out.', note: '—— Neil deGrasse Tyson' },
    { text: 'So it goes.', note: '—— Kurt Vonnegut · Slaughterhouse-Five' },
    { text: 'Read, read, read. Read everything.', note: '—— William Faulkner' },
    { text: 'The past is never dead. It\'s not even past.', note: '—— William Faulkner · Requiem for a Nun' },
    { text: 'I dwell in possibility.', note: '—— Emily Dickinson' },
    { text: 'A room without books is like a body without a soul.', note: '—— Marcus Tullius Cicero' },
    { text: 'If you have a garden and a library, you have everything you need.', note: '—— Marcus Tullius Cicero' },
    { text: 'Libraries are not made; they grow.', note: '—— Augustine Birrell' },
    { text: 'There is no friend as loyal as a book.', note: '—— Ernest Hemingway' },
    { text: 'A classic is a book that has never finished saying what it has to say.', note: '—— Italo Calvino' },
    { text: 'The whole world opened to me when I learned to read.', note: '—— Mary McLeod Bethune' },
    { text: 'Once you learn to read, you will be forever free.', note: '—— Frederick Douglass' },
    { text: 'Books are a uniquely portable magic.', note: '—— Stephen King' },
    { text: 'Reading is to the mind what exercise is to the body.', note: '—— Joseph Addison' },
    { text: 'Today a reader, tomorrow a leader.', note: '—— Margaret Fuller' },
    { text: 'You can find magic wherever you look. Sit back and relax, all you need is a book.', note: '—— Dr. Seuss' },
    { text: 'So many books, so little time.', note: '—— Frank Zappa' },
    { text: 'Not all readers are leaders, but all leaders are readers.', note: '—— Harry S. Truman' },
    { text: 'The love of learning, the sequestered nooks, and all the sweet serenity of books.', note: '—— Henry Wadsworth Longfellow' },
    { text: 'Ships at a distance have every man\'s wish on board.', note: '—— Zora Neale Hurston · Their Eyes Were Watching God' },
    { text: 'There are years that ask questions and years that answer.', note: '—— Zora Neale Hurston' },
    { text: 'When it is dark enough, you can see the stars.', note: '—— Ralph Waldo Emerson' },
    { text: 'The sky is the daily bread of the eyes.', note: '—— Ralph Waldo Emerson' }
  ]
};