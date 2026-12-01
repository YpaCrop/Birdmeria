/* ==========================================================================
   英文词典 —— 首页与设置面板的英文文案
   --------------------------------------------------------------------------
   为什么是一张"中文 → 英文"的表，而不是给每个元素挂 data-i18n：
   这个页面的文案是手写在 HTML 里的，两百来处。挂 data-i18n 要动两百多行，
   每一处都得编号、还得和维护文案的人同步；而按"原文"查表只要把中文抄进来，
   页面结构怎么写都不用管。代价是同一个中文串只能有一种译法 —— 对这个站来说
   正合适，因为「设置」「主题」这些词在哪儿出现都是同一个意思。

   用法：window.NLJ_EN 由 assets/js/i18n-en.js 提供，applier 在 index.html 里。
   切换语言时 applier 会遍历 DOM：文本节点按 trim 后的整串查表，属性
   （aria-label / title / alt / placeholder）同理；查不到就原样留着 ——
   正文、箴言、鸟国历史这些由脚本按语言另取数据，不走这张表。

   两处例外（在 applier 里特判，不在这张表里）：
     · 首屏主标题与副标题 —— 中英互换：中文态是「中文标题 / 英文副标题」，
       英文态是「英文标题 / 中文副标题」。
     · <title> 与文档标题 —— 见 title 字段。
   ========================================================================== */

window.NLJ_EN = {

  /* <title> 与浏览器标签页标题 */
  title: "Birdem's Republic of Birdmeria",

  /* 文本节点 + 属性共用的主表。键必须与 HTML 里的原文逐字一致
     （含标点、空格、全角括号），否则查不到。 */
  dict: {

    /* ---------- 菜单 ---------- */
    '政府部门': 'Departments',
    '玄羽星际部': 'Ministry of Xuanfeather Interstellar Affairs',
    '科技部': 'Ministry of Science & Technology',
    '教育部': 'Ministry of Education',
    '外交部': 'Ministry of Foreign Affairs',
    '在线服务': 'Online Services',
    '个人办事': 'For Individuals',
    '企业办事': 'For Businesses',
    '身份与户籍': 'Identity & Civil Registry',
    '企业服务': 'Business Services',
    '链接集': 'Links',
    '鸟国历史': 'Birdmerian History',
    '恒简馆': 'Hengjian Library',
    '鸟国新闻网': 'Birdmeria News',
    '设置': 'Settings',
    '打开菜单': 'Open menu',
    '关闭菜单': 'Close menu',
    '打开设置': 'Open settings',
    '主导航': 'Main navigation',
    '退出设置，返回菜单': 'Exit settings and return to the menu',
    '设置分区': 'Settings sections',

    /* ---------- 设置左栏 ---------- */
    '关于本站': 'About This Site',
    '外观': 'Appearance',
    '互动': 'Interaction',
    '语言': 'Language',
    '字体': 'Typography',
    '重置设置': 'Reset Settings',

    /* ---------- 外观 · 整体外观 ---------- */
    '整体外观': 'Overall Appearance',
    '主题': 'Theme',
    '适用于设置页与正文部分': 'Applies to the settings page and the reading view',
    '系统': 'System',
    '浅色': 'Light',
    '深色': 'Dark',
    '自定义': 'Custom',
    '设置页背景颜色': 'Settings Page Background',
    '用于调整当前设置页的背景色': 'Adjust the background colour of this settings page',
    '设置页背景颜色色值': 'Settings page background colour value',
    '确定': 'Apply',
    '正文页背景颜色': 'Reading View Background',
    '用于调整正文页的底色': 'Adjust the background colour of the reading view',
    '正文页背景颜色色值': 'Reading view background colour value',
    '与设置页相同': 'Same as settings page',

    /* ---------- 外观 · 背景素材 ---------- */
    '背景素材': 'Background Assets',
    '自定义首页背景': 'Custom Home Background',
    '自定义首页背景文件': 'Custom home background',
    '选择自定义首页背景文件': 'Choose a custom home background file',
    '用自己的一张图或一段视频替掉首页的背景': 'Replace the home background with your own image or video',
    '还没有选择文件': 'No file selected',
    '支持图片与视频，建议 16:9': 'Images and video supported. 16:9 recommended',
    '移除': 'Remove',
    '自定义背景音乐': 'Custom Background Music',
    '选择自定义背景音乐文件': 'Choose a custom background music file',
    '用自己的一段音频给首页垫上声音': 'Give the home page a soundtrack of your own',
    '支持音频（MP3 / M4A / OGG 等）': 'Audio supported (MP3 / M4A / OGG, etc.)',
    '背景音乐播放进度': 'Background music progress',
    '背景音乐音量': 'Background music volume',
    '暂停背景音乐': 'Pause background music',
    '播放背景音乐': 'Play background music',
    '— 自定义背景打开时，下面「背景元素」暂时不可调。浏览器也不让网页自动出声：第一次要等你点一下页面（或按一下键）才会响。':
      '— With a custom background on, the “Background Elements” below are temporarily unavailable. Browsers also block autoplay: the first sound only plays after you click the page (or press a key).',

    /* ---------- 外观 · 昼夜 ---------- */
    '昼夜': 'Day & Night',
    '跟随系统时间': 'Follow System Time',
    '按本机时刻在昼夜之间过渡（仅首页）': 'Transition between day and night by local time (home page only)',
    '月相': 'Moon Phase',
    '控制月亮的阴晴圆缺变化': 'Control the waxing and waning of the moon',

    /* ---------- 外观 · 背景元素 ---------- */
    '背景元素': 'Background Elements',
    '群山': 'Mountains',
    '首页群山的显示开关': 'Show or hide the mountains on the home page',
    '天空': 'Sky',
    '首页天空的显示开关': 'Show or hide the sky on the home page',
    '星轨': 'Star Trails',
    '首页夜晚星轨的显示开关': 'Show or hide the star trails at night',
    '玻璃碎片': 'Glass Shards',
    '首页夜晚玻璃碎片的显示开关': 'Show or hide the glass shards at night',
    '太阳/月亮': 'Sun / Moon',
    '首页太阳/月亮的显示开关': 'Show or hide the sun and moon on the home page',
    '太阳': 'Sun',
    '太阳光芒': 'Sun Rays',
    '首页太阳光芒的显示开关': 'Show or hide the sun rays on the home page',
    '— 由于网站部署于 GitHub，群山、天空的图片很难加载，默认关闭。':
      '— Because this site is hosted on GitHub, the mountain and sky images are slow to load, so they are off by default.',

    /* ---------- 外观 · 其他 ---------- */
    '其他': 'Other',
    '开场动画': 'Opening Animation',
    '首次进入时的logo动画': 'The logo animation on first arrival',
    '直接进入正文': 'Skip to the Reading View',
    '跳过首页，直接进入正文': 'Skip the home page and go straight to the reading view',
    '动画': 'Animation',
    '动画的调整': 'Animation settings',
    '全部': 'All',
    '电脑': 'Desktop',
    '只要不是太老的': 'Any reasonably modern machine',
    '手机': 'Mobile',
    '近五年的手机都可以吧': 'Anything from the last five years should be fine',
    '大部分': 'Most',
    '没太多差别': 'Barely any difference',
    '少量': 'Few',
    '依旧没太多差别': 'Still barely any difference',
    '无': 'None',
    '学校机房专用（bushi）': 'For school computer labs (just kidding)',
    '主标题': 'Main Title',
    '首页「鸟利坚共和国」的显示开关': 'Show or hide the home page title',
    '副标题': 'Subtitle',
    '首页英文国名的显示开关': 'Show or hide the English country name on the home page',
    '英文界面下不显示副标题': 'Not shown in the English interface',
    '箴言': 'Motto',
    '首页格言/诗词的显示开关': 'Show or hide the home page motto',
    '进入详情页按钮': 'Enter Button',
    '首页「进入详情页」按钮的显示开关（进正文后的「返回」不受影响）':
      'Show or hide the “Enter” button on the home page (the “Back” button in the reading view is unaffected)',

    /* ---------- 语言 ---------- */
    '界面语言': 'Interface Language',
    '切换语言设置': 'Switch the interface language',
    '中文（简体）': 'Chinese (Simplified)',
    '中文（繁体）': 'Chinese (Traditional)',
    '英语': 'English',
    '鸟语': 'Birdish',
    '以此语言显示': 'Displayed in this language',

    /* ---------- 字体 ---------- */
    '正文字体': 'Body Typeface',
    '正文的字体设置': 'Typeface used for body text',
    '无衬线': 'Sans-serif',
    '衬线': 'Serif',
    '字号': 'Text Size',
    '全站的字号设置': 'Text size across the site',
    '小': 'Small',
    '标准': 'Standard',
    '大': 'Large',
    '特大': 'Extra Large',
    '行距': 'Line Spacing',
    '段落与标题的行高设置': 'Line height for paragraphs and headings',
    '紧凑': 'Tight',
    '宽松': 'Loose',

    /* ---------- 互动 ---------- */
    '光芒转动': 'Rotating Rays',
    '在首页滚动页面时太阳的光芒的旋转': 'The sun’s rays rotate as you scroll the home page',
    '标题悬停聚焦': 'Title Hover Focus',
    '控制鼠标悬停标题时的聚焦效果': 'Control the focus effect when hovering the title',
    '滚动阻尼': 'Scroll Damping',
    '滚轮带动的顺滑程度，越松滑得越远': 'How smoothly the wheel carries the page. Looser settings glide further',
    '硬': 'Firm',
    '松': 'Loose',
    '关': 'Off',

    /* ---------- 重置 ---------- */
    '将设置还原为其默认值': 'Restore all settings to their defaults',
    '此操作将清除本站记录的全部设置与阅读偏好，不可恢复。':
      'This will erase every setting and reading preference stored by this site. It cannot be undone.',
    '重置': 'Reset',
    '取消': 'Cancel',

    /* ---------- 关于本站 ---------- */
    '「鸟利坚共和国」的概念最早提出于2022年，最初仅为一部分离散的设定与想象。随着设定的不断积累，设定逐渐变得复杂难懂。本网站的设计初衷是为了系统地梳理鸟利坚自提出以来的所有世界观及设定。':
      'The idea of the “Birdem’s Republic of Birdmeria” first took shape in 2022, as nothing more than a scattering of disconnected settings and imaginings. As the material accumulated it grew dense and hard to follow. This site was built to bring order to all of it: every piece of worldbuilding and lore that Birdmeria has gathered since it began.',
    '实现方式': 'How It Was Made',
    '本网站代码由DeepSeek-V4.1-Flash与DeepSeek-V4-Pro完成，是为AI创作的试验（作者也只是提供了亿点灵感而已）。':
      'The code for this site was written by DeepSeek-V4.1-Flash and DeepSeek-V4-Pro, an experiment in AI authorship (the human author supplied little more than a spark of inspiration).',
    '部分代码与灵感来源于网络，如有侵权请联系作者删除：':
      'Some code and inspiration come from the web. If anything here infringes your rights, please contact the author for removal:',
    '创作者': 'Creators',
    '主要创作者': 'Lead Creator',
    'YpaCrop 的头像': 'YpaCrop’s avatar',
    '在 GitHub 上查看 YpaCrop': 'View YpaCrop on GitHub',
    'DeepSeek 的头像': 'DeepSeek’s avatar',
    '访问 DeepSeek 官网': 'Visit the DeepSeek website',
    'DeepSeek 官网': 'DeepSeek website',

    /* ---------- 免责声明 ---------- */
    '免责声明': 'Disclaimer',
    '生效日期：2026 年 11 月 22 日　·　最后更新：2026 年 11 月 29 日':
      'Effective: 22 November 2026 · Last updated: 29 November 2026',
    '本免责声明适用于「鸟利坚共和国」（Birdem\'s Republic of Birdmeria，以下简称“本站”）及其全部页面、内容、功能与服务。访问、浏览或使用本站，即视为你已阅读、理解并同意本声明的全部内容。如不同意，请停止使用本站。':
      'This disclaimer applies to the “Birdem’s Republic of Birdmeria” (hereinafter “this site”) and to all of its pages, content, features and services. By accessing, browsing or using this site you are deemed to have read, understood and agreed to everything below. If you do not agree, please stop using the site.',
    '一、本站性质：虚构创作项目': '1. Nature of This Site: A Work of Fiction',
    '本站是一个虚构的架空国家创作项目，以网站形式呈现一个名为「鸟利坚共和国」的想象国家。站内出现的国名、政体、政府部门、历史叙述、人物、文献、新闻、箴言、地名、制度、纪年与数据，均为创作设定或艺术加工，不指向任何现实中的国家、政权、组织、团体或个人。':
      'This site is a fictional worldbuilding project that presents an imagined country called the “Birdem’s Republic of Birdmeria” in the form of a website. Every country name, form of government, government department, historical narrative, person, document, news item, motto, place name, institution, calendar and figure that appears here is a creative invention or an artistic elaboration. None of it refers to any real country, regime, organisation, group or individual.',
    '本站不是任何现实国家的官方网站，不提供任何政务服务、政策查询、身份认证或官方信息。若你因搜索而误入本站，请以现实中的官方渠道为准。':
      'This site is not the official website of any real country. It offers no government service, policy lookup, identity verification or official information. If you arrived here by searching, please rely on the real official channels.',
    '站内内容可能包含虚构的历史事件、统计数据、引文与格言。这些内容不具备事实参考价值，不应被引用为现实依据，也不应被当作真实史料、新闻或名人言论传播。':
      'The site may contain invented historical events, statistics, quotations and maxims. Such content has no factual value, must not be cited as evidence about the real world, and must not be circulated as genuine history, news or the words of real people.',
    '若站内文本与现实内容存在字面重合，属巧合或修辞借用，不构成对现实的描述、评价或主张。':
      'Any literal overlap between text on this site and real-world material is coincidental or a rhetorical borrowing; it does not describe, judge or assert anything about reality.',
    '二、不表达现实政治立场': '2. No Real-World Political Stance',
    '本站不以任何形式表达现实政治立场，不对现实中的政治事件、政策、人物、国家关系作出判断、评价或影射。':
      'This site does not express any real-world political position in any form, and makes no judgement, assessment or allusion regarding real political events, policies, figures or international relations.',
    '虚构设定中出现的制度、地名、人名、机构名，与现实无对应关系。读者不应将站内设定与现实中的任何政治实体、民族、宗教或社会群体进行关联解读。':
      'Institutions, place names, personal names and organisations that appear in the fiction have no counterpart in reality. Readers should not read any real political entity, ethnic group, religion or social group into them.',
    '站内若出现看似与现实相似的表述，均应理解为虚构叙事的一部分，不代表本站或创作者对现实问题的态度。':
      'Where wording on this site resembles something real, it should be understood as part of a fictional narrative and does not represent the views of this site or its creator on any real issue.',
    '三、信息准确性与时效性': '3. Accuracy and Currency of Information',
    '本站内容以创作与展示为目的，不保证其准确性、完整性、时效性或适用于任何特定用途。':
      'The content of this site exists for creative and presentational purposes. No guarantee is made as to its accuracy, completeness, currency or fitness for any particular use.',
    '站内内容可能随创作推进而增删、修订或删除，不另行通知，也不承诺保留历史版本或长期存档。':
      'Content may be added to, revised or deleted as the fiction develops, without notice, and no commitment is made to preserve past versions or long-term archives.',
    '本站不对因内容变更、删除或无法访问而造成的任何影响承担责任。':
      'This site accepts no responsibility for any consequence of content being changed, deleted or made unavailable.',
    '四、不构成专业建议': '4. Not Professional Advice',
    '本站内容不构成法律、医疗、金融、投资、税务、心理或其他专业建议。任何依据站内内容作出的决定，风险由使用者自行承担。如有专业需求，请咨询具备相应资质的专业人士。':
      'Nothing here constitutes legal, medical, financial, investment, tax, psychological or other professional advice. Anyone who acts on the content of this site does so at their own risk. If you need professional help, consult a qualified professional.',
    '五、知识产权与素材使用': '5. Intellectual Property and Assets',
    '本站的原创文本、视觉设计、交互效果及代码，其著作权归创作者或相应权利人所有。未经许可，不得用于商业用途或大规模复制传播。':
      'Copyright in the original text, visual design, interaction design and code of this site belongs to the creator or the relevant rights holders. They may not be used commercially or reproduced at scale without permission.',
    '站内引用的图片、字体、图标、视频、音频及其他素材，版权归各自权利人所有，本站仅在创作展示范围内使用。如权利人认为使用不当，可通过本声明末尾的联系方式告知，我们将及时核实并移除相关内容。':
      'Images, fonts, icons, video, audio and other assets referenced on this site remain the property of their respective rights holders and are used here only within the scope of creative presentation. If a rights holder believes the use is improper, they may reach us through the contact details at the end of this statement and we will verify and remove the material promptly.',
    '站内「箴言」栏目中的句子，部分为原创，部分为公有领域文本。标注来源者以标注为准；请勿将站内箴言作为名人名言引用。':
      'Some of the sentences in the site’s “Motto” section are original and some are in the public domain. Where a source is given, that source governs. Please do not quote the motto as the words of a real person.',
    '本站不授予任何商标权、肖像权或其他未明确授予的权利。':
      'This site grants no trademark rights, image rights or any other rights not expressly granted.',
    '六、外部链接': '6. External Links',
    '本站可能包含指向第三方网站或资源的链接。这些链接仅为方便访问而提供，不代表本站对其内容、安全性或可用性的认可。第三方网站的内容、隐私政策与服务条款由该第三方自行负责，本站不承担任何责任。访问外部链接的风险由使用者自行承担。':
      'This site may link to third-party websites or resources. Such links are provided for convenience only and do not imply endorsement of their content, security or availability. Third-party content, privacy policies and terms of service are the responsibility of those third parties. This site accepts no liability for them. Following external links is at the user’s own risk.',
    '七、技术使用与访问风险': '7. Technical Requirements and Access Risk',
    '本站包含动画、图形特效与交互脚本，可能对部分设备、浏览器或网络环境有性能要求。本站不保证在所有设备、浏览器或网络条件下均能正常显示或运行。':
      'This site contains animation, graphical effects and interactive scripts that may place demands on some devices, browsers or network conditions. No guarantee is made that it will display or run correctly on every device, browser or connection.',
    '本站可能依赖第三方内容分发网络（CDN）、字体服务或开源库。若相关服务不可用，部分功能可能无法正常显示。本站不对第三方服务的可用性负责。':
      'This site may rely on third-party content delivery networks (CDNs), font services or open-source libraries. If those services are unavailable, parts of the site may not display correctly. This site is not responsible for the availability of third-party services.',
    '使用者应自行采取合理的安全措施（包括但不限于使用更新版本的浏览器、保持系统安全补丁、使用安全网络环境）。因使用者设备、网络或软件环境导致的问题，本站不承担责任。':
      'Users should take reasonable security precautions themselves, including but not limited to using an up-to-date browser, keeping system patches current and using a secure network. This site accepts no responsibility for problems caused by a user’s device, network or software environment.',
    '本站不保证服务不中断、无错误或完全安全。对于因访问或使用本站而产生的任何直接或间接损失，本站不承担赔偿责任。':
      'This site does not warrant that service will be uninterrupted, error-free or entirely secure. It accepts no liability for any direct or indirect loss arising from accessing or using the site.',
    '八、服务可用性与变更': '8. Availability and Changes',
    '本站可能因维护、升级、迁移或创作调整而暂停、中断或终止全部或部分服务，不另行通知。':
      'This site may suspend, interrupt or terminate all or part of its service for maintenance, upgrades, migration or creative changes, without notice.',
    '本站保留随时修改、删除或新增内容的权利，保留修改站点结构、功能与访问方式的权利。':
      'This site reserves the right to modify, delete or add content at any time, and to change its structure, features and means of access.',
    '本站不承诺长期持续运营。若站点停止运营，本站不承担对使用者的任何补偿或赔偿责任。':
      'No commitment is made to keep the site running indefinitely. If it ceases operation, no compensation or indemnity is owed to users.',
    '九、责任限制': '9. Limitation of Liability',
    '在适用法律允许的最大范围内，本站及其创作者、维护者、贡献者不对因下列原因产生的任何直接、间接、附带、特殊或惩罚性损害承担责任：':
      'To the fullest extent permitted by applicable law, this site and its creator, maintainers and contributors are not liable for any direct, indirect, incidental, special or punitive damages arising from any of the following:',
    '访问、使用或无法使用本站；依赖站内内容作出的任何决定或行为；站内内容的错误、遗漏、变更或删除；第三方链接、第三方服务或第三方素材引发的问题；使用者设备、网络或软件环境引发的问题；不可抗力、网络攻击、服务中断或其他超出合理控制范围的事件。':
      'access to, use of, or inability to use this site; any decision or action taken in reliance on its content; errors, omissions, changes or deletions in that content; problems caused by third-party links, services or assets; problems caused by the user’s device, network or software environment; force majeure, network attacks, service outages or other events beyond reasonable control.',
    '十、未成年人': '10. Minors',
    '本站内容为虚构创作，不含现实政务信息，但部分内容可能涉及历史叙事或复杂设定。未成年人应在监护人指导下访问本站。监护人应负责判断站内内容是否适合未成年人阅读。':
      'The content of this site is fiction and contains no real government information, but some of it may involve historical narrative or elaborate worldbuilding. Minors should visit the site under the guidance of a guardian, who is responsible for judging whether the content is suitable for them.',
    '十一、隐私与 Cookie': '11. Privacy and Cookies',
    '本站可能使用 Cookie 或类似技术以维持基本功能、记录偏好或统计访问情况。具体处理方式请参见本站的《隐私政策》（如有）。若本站未单独设置隐私政策，则本节作为隐私相关说明的补充：本站不会主动收集与创作展示无关的个人信息；使用者通过联系方式主动提供的个人信息，仅用于回应相关请求。':
      'This site may use cookies or similar technologies to maintain basic functionality, remember preferences or measure traffic. For details, see the site’s Privacy Policy (if any). If no separate privacy policy exists, this section serves as a supplementary privacy statement: this site does not actively collect personal information unrelated to its creative presentation; personal information voluntarily provided through the contact details is used only to respond to the relevant request.',
    '十二、用户行为规范': '12. User Conduct',
    '使用者不得利用本站从事违反适用法律法规的行为。':
      'Users must not use this site to engage in any activity that violates applicable laws or regulations.',
    '使用者不得以误导方式将本站内容呈现为现实信息，不得冒用本站名义发布信息，不得将站内虚构内容伪造成官方文件、新闻或史料传播。':
      'Users must not present the content of this site as real information in a misleading way, must not publish information in the site’s name, and must not circulate its fiction as official documents, news or historical records.',
    '使用者不得干扰本站的正常运行，不得尝试未授权访问本站系统或数据。':
      'Users must not interfere with the normal operation of this site, nor attempt unauthorised access to its systems or data.',
    '十三、自定义背景与本地文件': '13. Custom Backgrounds and Local Files',
    '本站的「自定义首页背景」与「自定义背景音乐」允许使用者从本机选择图片、视频或音频文件。这些文件仅在使用者自己的浏览器内读取与播放，通过浏览器的本地存储（IndexedDB）保存在本机，不会被上传、传输或保存到本站，也不会发送给任何第三方。':
      'The “Custom Home Background” and “Custom Background Music” features let users choose image, video or audio files from their own device. Those files are read and played only inside the user’s own browser and are kept on that device through the browser’s local storage (IndexedDB). They are never uploaded, transmitted or stored by this site, and are never sent to any third party.',
    '本站没有后端服务，不接收、不存储、也无法读取使用者选择的自定义文件。清除浏览器数据、更换浏览器或更换设备后，这些文件及其记录会随之消失，本站不作备份，也无法代为恢复。':
      'This site has no backend service: it does not receive, store or have any way to read the files a user selects. If browser data is cleared, or the browser or device is changed, those files and their records disappear with it. This site keeps no backup and cannot restore them.',
    '使用者不得利用自定义背景功能载入、展示或传播任何违反法律法规、公序良俗的内容，包括但不限于淫秽色情、暴力血腥、侮辱诽谤、侵犯他人知识产权或肖像权、宣扬违法犯罪、危害国家安全与社会公共利益的内容。':
      'Users must not use the custom background feature to load, display or disseminate content that violates laws or regulations or public decency, including but not limited to pornography, violence and gore, insult or defamation, infringement of others’ intellectual property or image rights, advocacy of crime, or content endangering national security or the public interest.',
    '自定义背景的内容由使用者自行选择，并自行承担由此产生的全部责任，与本站及创作者无关。使用者将含有上述内容的画面用于录屏、截图、直播或对外传播的，责任同样由使用者自行承担。':
      'The content of a custom background is chosen by the user, who bears full responsibility for it; neither this site nor its creator is involved. The same responsibility applies where a user records, screenshots, livestreams or otherwise disseminates a screen containing such content.',
    '本站不对使用者自行载入的内容进行审查，亦无法对其负责。如发现他人利用本站功能传播不良内容，可通过本声明末尾的联系方式告知。':
      'This site does not review, and cannot be responsible for, content that users load themselves. If you find someone using the site’s features to spread inappropriate content, please report it through the contact details at the end of this statement.',
    '十四、免责声明的变更': '14. Changes to This Disclaimer',
    '本站可能不时更新本免责声明。更新后的声明将在本页面发布，并标注生效日期。使用者应定期查阅本页面。继续使用本站，即视为接受更新后的声明。':
      'This disclaimer may be updated from time to time. The updated version will be published on this page with its effective date. Users should review this page periodically. Continued use of the site constitutes acceptance of the updated disclaimer.',
    '十五、法律适用与争议解决': '15. Governing Law and Dispute Resolution',
    '本声明及因本站产生的争议，适用中华人民共和国法律。因本站产生的争议，双方应首先友好协商解决；协商不成的，可提请本站所在地有管辖权的人民法院处理。若你所在地区有强制性的消费者保护规定，则以该等规定为准。':
      'This statement, and any dispute arising from this site, are governed by the laws of the People’s Republic of China. Disputes should first be resolved through friendly negotiation; if negotiation fails, either party may bring the matter before a competent people’s court in the place where this site is based. Where mandatory consumer protection rules apply in your jurisdiction, those rules prevail.',
    '十六、联系方式': '16. Contact',
    '如对本声明有疑问、异议，或涉及版权、内容更正等事项，请通过以下方式联系：':
      'If you have questions or objections regarding this statement, or matters concerning copyright or content correction, please contact us through the following:',
    '联系邮箱：ladashi1234@outlook.com': 'Email: ladashi1234@outlook.com',
    '联系页面：本站首页「设置 → 关于本站」': 'Contact page: home page → “Settings → About This Site”',
    '特别声明：关于“误认为真实国家”': 'Special Notice: On Being Mistaken for a Real Country',
    '「鸟利坚共和国」不存在。本站不是任何实体国家的官方网站，不提供任何政务服务、政策查询或官方信息。站内政府机构、历史事件、新闻稿件与文献均为虚构创作。请勿将本站内容作为现实依据，也请勿将其伪造成真实信息传播。':
      'The “Birdem’s Republic of Birdmeria” does not exist. This site is not the official website of any real state and offers no government service, policy lookup or official information. Its government bodies, historical events, news reports and documents are all fiction. Please do not treat the content of this site as evidence about reality, and do not circulate it as if it were real information.',

    /* ---------- 首屏 ---------- */
    '搜索': 'Search',
    '站内搜索': 'Site search',
    '进入详情页': 'Enter',
    '切换鸟历与公历': 'Toggle the Bird Calendar and the Gregorian calendar',
    '鸟利坚中央政府': 'Central Government of Birdmeria',
    '暂用鸟国历史填充尴尬': 'Placeholder: Birdmerian history for now',

    /* ---------- 脚本里写死的串（走 t() 查这张表） ---------- */
    '请输入要搜索的关键词': 'Please enter a keyword to search',
    '返回': 'Back',
    '返回，回到鸟国': 'Back to Birdmeria',
    '已选文件': 'File selected',
    '鸟历': 'Bird Calendar',
    '公历': 'Gregorian'
  }
};
