
/* ============ 数据区：后续只需要修改这里（每段文字含 zh / en / ko 三种语言）============
   state: "done" | "doing" | "todo"
   study.stages 顺序固定为 UI.stages；chapter.tasks 里 {study:"s1"} 表示引用某项研究的进度 */
const DATA = {
  updated: "2026-12-29",
  heroes: {bg:"img/bg.jpg", types:"img/types.jpg", cscw:"img/cscw.jpg", gap:"img/gap.jpg", space:"img/space.jpg", community:"img/community.jpg", dual:"img/dual.jpg"},
  figCaps: {
    bg:{zh:"研究背景：社交网络收窄、参与受限、线上机会与“有意义参与”",en:"Background: narrowing social networks, participation constraints, online opportunities, meaningful participation",ko:"배경: 좁아지는 사회적 관계, 참여 제약, 온라인 기회, 의미 있는 참여"},
    types:{zh:"在线社区类型：异步（摄影组、艺术组、微信群）与同步（线上课程、视频社交）",en:"Online community types: asynchronous (photography, art, WeChat groups) and synchronous (online classes, video socials)",ko:"온라인 커뮤니티 유형: 비동기(사진·미술 모임, 위챗 그룹)와 동기(온라인 수업, 화상 모임)"},
    cscw:{zh:"CSCW 中的 AI：贡献、消费、互动、审核四类支持",en:"AI in CSCW: contribution, consumption, interaction and moderation support",ko:"CSCW의 AI: 기여·소비·상호작용·조정 지원"},
    gap:{zh:"研究缺口：现有 AI 关注效率与协调，而老年人参与关乎归属、表达、关系、尊严与持续连接",en:"Research gap: existing AI targets efficiency and coordination, while older adults' participation concerns belonging, expression, relationships, dignity and sustained connection",ko:"연구 공백: 기존 AI는 효율·조정에 초점, 노년층의 참여는 소속감·표현·관계·존엄·지속적 연결과 관련"},
    space:{zh:"AI 介入设计空间：时机、空间、人机关系、能动性、功能",en:"AI intervention design space: timing, space, human–AI relationship, agency, function",ko:"AI 개입 설계 공간: 시점, 공간, 인간–AI 관계, 주체성, 기능"},
    community:{zh:"在线社区：人、目的、政策与软件",en:"Online community: people, purpose, policy and software",ko:"온라인 커뮤니티: 사람, 목적, 정책, 소프트웨어"},
    dual:{zh:"Case 1：前台公共智能体与后台私有智能体（双智能体方案）",en:"Case 1: frontstage Public Agent and backstage Private Agent (dual-agent solution)",ko:"Case 1: 무대 앞 공개 에이전트와 무대 뒤 비공개 에이전트(이중 에이전트)"}
  },
  mainRQ:{zh:"如何设计 AI 中介的介入，来支持老年人在在线社区中的有意义参与？",en:"How can AI-mediated interventions be designed to support older adults' meaningful participation in online communities?",ko:"노년층의 온라인 커뮤니티 의미 있는 참여를 지원하도록 AI 매개 개입을 어떻게 설계할 수 있는가?"},
  rqs:[
    {id:"RQ1",name:{zh:"社区参与",en:"Community Participation",ko:"커뮤니티 참여"},text:{zh:"老年人如何在在线社区中体验并实践参与，哪些因素塑造了这种参与？",en:"How do older adults experience and enact participation in online communities, and what factors shape it?",ko:"노년층은 온라인 커뮤니티에서 참여를 어떻게 경험·실천하며, 어떤 요인이 이를 형성하는가?"}},
    {id:"RQ2",name:{zh:"AI 介入",en:"AI Intervention",ko:"AI 개입"},text:{zh:"支持老年人有意义参与的 AI 介入，其设计空间是什么？",en:"What is the design space for AI-mediated interventions that support older adults' meaningful participation?",ko:"노년층의 의미 있는 참여를 지원하는 AI 매개 개입의 설계 공간은 무엇인가?"}},
    {id:"RQ3",name:{zh:"设计方法",en:"Design Methodology",ko:"설계 방법론"},text:{zh:"如何发展设计方法，来指导面向老年人有意义参与的 AI 中介系统？",en:"How can design methods be developed to guide AI-mediated systems for older adults' meaningful participation?",ko:"노년층의 의미 있는 참여를 위한 AI 매개 시스템을 안내할 설계 방법을 어떻게 발전시킬 수 있는가?"}}
  ],
  studies:[
    {id:"s1",no:"①",name:{zh:"Gardenverse 民族志",en:"Gardenverse Ethnography",ko:"Gardenverse 민족지"},kind:{zh:"异步社区",en:"Asynchronous community",ko:"비동기 커뮤니티"},rq:"RQ1",feeds:["ch3"],
     note:{zh:"在 Gardenverse 社区中的参与观察，支撑 RQ1 的参与框架。",en:"Participant observation in the Gardenverse community; underpins the RQ1 participation framework.",ko:"Gardenverse 커뮤니티 참여 관찰. RQ1 참여 프레임워크의 근거."},
     stages:["done","done","done","doing","todo"]},
    {id:"s2",no:"②",name:{zh:"WOz AI 介入",en:"WOz AI intervention",ko:"WOz AI 개입"},kind:{zh:"CHI 2026 Poster",en:"CHI 2026 Poster",ko:"CHI 2026 포스터"},rq:"RQ2",feeds:["ch4"],
     note:{zh:"Case 1：前台/后台双智能体方案的 Wizard-of-Oz 探索。",en:"Case 1: Wizard-of-Oz exploration of the frontstage/backstage dual-agent solution.",ko:"Case 1: 무대 앞/뒤 이중 에이전트 방안의 Wizard-of-Oz 탐색."},
     stages:["done","done","done","done","done"]},
    {id:"s7",no:"⑦",name:{zh:"系统综述（澳洲的工作）",en:"Systematic review (Australia work)",ko:"체계적 문헌고찰 (호주 연구)"},kind:{zh:"同步社区 · 综述",en:"Synchronous · review",ko:"동기 커뮤니티 · 고찰"},rq:"RQ2",feeds:["ch3","ch4"],
     note:{zh:"综述视频会议中的 AI 介入如何设计与评估、取得什么结果，用于梳理设计空间。全文稿（1221）已写完，拟投 CSCW。",en:"Reviews how AI interventions in videoconferencing are designed and evaluated and what they achieve, to map the design space. Full-text draft (1221) is written; aimed at CSCW.",ko:"화상회의에서 AI 개입이 어떻게 설계·평가되고 어떤 결과를 내는지 고찰하여 설계 공간을 정리. 전문 초안(1221) 완료, CSCW 투고 예정."},upd:"2026-12-20",
find:[{zh:"方法：按 PRISMA 检索 ACM、IEEE、Scopus、Web of Science（截至 2026-06-18），共 4,319 条记录；去重后 2,998 条，题录筛选后 289 篇进入全文筛选，最终纳入 47 篇（2011–2026 年，其中 40 篇在 2022 年之后，CHI 与 CSCW 共 20 篇）。",en:"Method: PRISMA search of ACM, IEEE, Scopus and Web of Science (to 18 Jun 2026): 4,319 records, 2,998 after de-duplication, 289 to full-text screening, 47 included (2011–2026; 40 from 2022 on; 20 in CHI and CSCW).",ko:"방법: PRISMA에 따라 ACM, IEEE, Scopus, Web of Science 검색(2026-06-18까지): 4,319건, 중복 제거 후 2,998건, 289편 전문 심사, 최종 47편 포함(2011–2026; 2022년 이후 40편; CHI·CSCW 20편)."},
      {zh:"场景：15 篇面向特定活动（教育最多，另有头脑风暴、团队入职、演示、非正式社交），32 篇面向一般视频会议。",en:"Settings: 15 papers target a specific activity (education most, plus brainstorming, onboarding, presentations, informal social talk); 32 address video meetings in general.",ko:"상황: 15편은 특정 활동(교육이 가장 많고 브레인스토밍, 팀 온보딩, 발표, 비공식 대화), 32편은 일반 화상회의."},
      {zh:"目的（RQ1）：AI 介入分三类：在场与参与（26 篇）、会议促进（10 篇）、理解与反思（11 篇）。",en:"Aims (RQ1): presence and participation (26 papers), meeting facilitation (10), understanding and reflection (11).",ko:"목적(RQ1): 존재감·참여(26편), 회의 촉진(10편), 이해·성찰(11편)."},
      {zh:"评估：多数证据来自参与者的感受。31 篇做了条件对比，38 篇用问卷，37 篇询问感知，只有 7 篇测了任务表现；31 篇的实验在 90 分钟以内，36 篇是研究者设定的任务，只有 4 篇在参与者自己的会议或课程里使用，只有 2 篇跟踪了两周或一个学期。",en:"Evaluation: most evidence is participants' perception. 31 papers compared conditions, 38 used questionnaires, 37 asked about perception, only 7 tested task performance; 31 sessions lasted 90 minutes or less, 36 used researcher-set tasks, only 4 ran in participants' own meetings or courses, and only 2 followed users for two weeks or a semester.",ko:"평가: 증거 대부분이 참여자의 인식. 31편이 조건 비교, 38편이 설문, 37편이 인식 조사, 과제 수행 검증은 7편; 31편이 90분 이내, 36편이 연구자가 정한 과제, 자신의 회의·수업에서 쓴 연구는 4편, 2주~한 학기 추적은 2편."},
      {zh:"设计（RQ1）：界面分五类——自我呈现、代理、信息展示、自适应界面、环境式；输出以视觉为主（44/47）。技术：感知式最多，其次生成式、规则式；7 篇为 Wizard-of-Oz 或原型。",en:"Design (RQ1): five interfaces — self-representation, agent, information display, adaptive interface, ambient; output is mostly visual (44/47). Technology: perception-based most common, then generative and rule-based; 7 papers are Wizard-of-Oz or prototypes.",ko:"설계(RQ1): 인터페이스 다섯 가지 — 자기표현, 에이전트, 정보 표시, 적응형, 환경형; 출력은 주로 시각(44/47). 기술: 인식 기반이 가장 많고 생성형, 규칙 기반 순; 7편은 Wizard-of-Oz·프로토타입."},
      {zh:"能动性（RQ1）：AI 与参与者的关系分五种，自主性由低到高——分析工具、受控化身、AI 辅助、代理（替人出席）、独立参与者；能动性是独立于技术能力的设计选择。",en:"Autonomy (RQ1): five AI–participant relationships, from low to high autonomy — analytics tools, controlled avatars, AI-assisted, proxies (attend for a person), independent participants; autonomy is a design choice separate from technical capability.",ko:"자율성(RQ1): AI와 참여자의 관계 다섯 유형, 낮은 자율성에서 높은 자율성 순 — 분석 도구, 제어형 아바타, AI 보조, 대리인(대신 참석), 독립 참여자; 자율성은 기술 능력과 별개의 설계 선택."},
      {zh:"结果（RQ2）：四类益处——减轻被看见的负担、打开更多参与渠道、让注意力与在场可见、提升理解与表现；每类都有缺口：追踪错误与自我关注、延迟打断发言轮次、被监视感与不均匀的聚光、文字过载与泛泛或不合时宜的输出。",en:"Outcomes (RQ2): four benefits — easing the burden of being seen, opening channels for participation, making attention and presence visible, better understanding and performance; each with shortfalls: tracking errors and self-focus, late output disrupting turns, feeling watched and uneven spotlight, text overload and generic or ill-timed output.",ko:"결과(RQ2): 네 가지 이점 — 보이는 부담 완화, 참여 통로 확대, 주의·존재감의 가시화, 이해·수행 향상; 각각의 한계: 추적 오류·자기 집중, 발언 순서를 깨는 지연, 감시받는 느낌과 불균등한 스포트라이트, 텍스트 과부하와 일반적이거나 시의적절하지 않은 출력."},
      {zh:"讨论：AI 以独立参与者加入后，群体可能把它当作社会行动者（CASA），影响、控制与责任成为设计问题；归纳出四对张力：可见 ↔ 被监视、部分参与 ↔ 工作边界、引导 ↔ 独立判断、便利 ↔ 理解。",en:"Discussion: once an AI joins as a participant, groups may treat it as a social actor (CASA), so influence, control and responsibility become design questions; four tensions: visibility vs feeling watched, partial participation vs work boundaries, guidance vs independent judgement, convenience vs understanding.",ko:"논의: AI가 독립 참여자로 들어오면 집단은 이를 사회적 행위자(CASA)로 대할 수 있어 영향력·통제·책임이 설계 문제가 됨; 네 가지 긴장: 가시성 ↔ 감시, 부분 참여 ↔ 업무 경계, 안내 ↔ 독립적 판단, 편의 ↔ 이해."},
      {zh:"设计启示（RQ2）分三组：如何介入（时机、内容、呈现、位置）；负担与风险（干扰、信息量、回应成本、隐私、透明与问责）；用户控制与情境适应。",en:"Design implications (RQ2) in three groups: how AI intervenes (timing, content, presentation, placement); burdens and risks (interference, information load, response effort, privacy, transparency and accountability); user control and context adaptation.",ko:"설계 시사점(RQ2) 세 묶음: 개입 방식(시점, 내용, 표현, 위치); 부담과 위험(방해, 정보량, 응답 노력, 프라이버시, 투명성·책임); 사용자 통제와 맥락 적응."},
      {zh:"局限：一人筛选与编码；纳入了 Wizard-of-Oz 与原型；未评估研究质量；10 篇为短文。",en:"Limitations: one researcher screened and coded; Wizard-of-Oz and prototypes included; study quality not appraised; 10 papers are short papers.",ko:"한계: 한 명이 선별·코딩; Wizard-of-Oz·프로토타입 포함; 연구 질 미평가; 10편은 단편 논문."},
      {zh:"核对：纳入研究多为一般会议、教学与团队场景，需确认是否确无面向老年人或在线社区的研究。",en:"To check: included studies are mostly general meetings, teaching and teams; confirm none target older adults or online communities.",ko:"확인: 포함 연구는 대체로 일반 회의·교육·팀; 노년층·온라인 커뮤니티 대상 연구가 없는지 확인."}],
     stages:["done","done","done","done","todo"]},
    {id:"s3",no:"③",name:{zh:"Public / Private AI 系统",en:"Public / Private AI system",ko:"공개/비공개 AI 시스템"},kind:{zh:"异步社区",en:"Asynchronous community",ko:"비동기 커뮤니티"},rq:"RQ2 · RQ3",feeds:["ch5"],
     note:{zh:"设计实践 I：在异步社区中实现并评估公共/私有 AI 系统。",en:"Design Practice I: build and evaluate the public/private AI system in an asynchronous community.",ko:"설계 실천 I: 비동기 커뮤니티에서 공개/비공개 AI 시스템 구현·평가."},
     stages:["doing","todo","todo","todo","todo"]},
    {id:"s5",no:"⑤",name:{zh:"视频会议工具",en:"Videoconference tool",ko:"화상회의 도구"},kind:{zh:"同步社区",en:"Synchronous community",ko:"동기 커뮤니티"},rq:"RQ2 · RQ3",feeds:["ch6"],
     note:{zh:"设计实践 II：面向同步社区的视频会议 AI 工具。",en:"Design Practice II: an AI tool for videoconference-based synchronous communities.",ko:"설계 실천 II: 동기 커뮤니티를 위한 화상회의 AI 도구."},
     stages:["todo","todo","todo","todo","todo"]}
  ],
  chapters:[
    {id:"ch1",no:"Ch.1",rq:"",hero:"bg",figs:[],story:true,fullText:{url:"https://my.feishu.cn/docx/QzqxdA8D7oAfygxMIUTcv04fnZe",label:{zh:"打开飞书全文",en:"Open the full text on Feishu",ko:"Feishu 전문 열기"},title:{zh:"绪论全文在这里",en:"The full text of this chapter is here",ko:"서론 전문은 여기에 있습니다"},note:{zh:"下面是绪论每一步的简要版。完整的文字稿（1.1 研究背景、1.2 研究问题与研究范围、1.3 相关术语界定、1.4 研究方法，含文献引用）在飞书文档「草稿 1227」中。",en:"What follows is a short version of each step. The full text with citations (1.1 Background, 1.2 Research questions and scope, 1.3 Terms, 1.4 Methods) is in the Feishu document “草稿 1227”.",ko:"아래는 각 단계의 요약판입니다. 문헌 인용이 포함된 전문(1.1 연구 배경, 1.2 연구 질문과 범위, 1.3 용어 정의, 1.4 연구 방법)은 Feishu 문서 「草稿 1227」에 있습니다."}},pct:0.75,hideBottom:true,name:{zh:"绪论",en:"Introduction",ko:"서론"},
     lead:{zh:"沿着“关系收缩 → 线下受限 → 在线补充 → 参与障碍 → 现有方案不足 → AI 潜力与缺口 → 本研究定位”的逻辑，引出有意义的在线社区参与。",en:"Follows one line of argument — narrowing ties, offline limits, online option, barriers, solution gaps, AI potential and gaps, this study's position — to arrive at meaningful online community participation.",ko:"관계 축소 → 오프라인 한계 → 온라인 보완 → 참여 장벽 → 기존 방안의 한계 → AI 잠재력과 공백 → 본 연구의 위치의 흐름으로 의미 있는 온라인 커뮤니티 참여에 이른다."},
     core:[{zh:"六步叙事：关系收缩、线下受限、在线补充、参与障碍、AI 缺口、本研究定位",en:"Six-step story: narrowing ties, offline limits, online option, barriers, AI gap, this study",ko:"여섯 단계 서사: 관계 축소, 오프라인 한계, 온라인 보완, 장벽, AI 공백, 본 연구"},{zh:"核心转向：从功能性支持转向价值敏感的参与支持",en:"Core shift: from functional support to value-sensitive participation support",ko:"핵심 전환: 기능적 지원에서 가치 민감적 참여 지원으로"},{zh:"研究问题 RQ1–RQ3（保持现版本）与贡献",en:"Research questions RQ1–RQ3 (current version unchanged) and contributions",ko:"연구 질문 RQ1–RQ3(현 버전 유지) 및 기여"},{zh:"论文结构",en:"Thesis structure",ko:"논문 구성"}],
     tasks:[{t:{zh:"写作初稿",en:"First draft",ko:"초고"},s:"todo"}]},
    {id:"ch2",no:"Ch.2",rq:"",hero:"types",figs:[],lit:"ch2",pct:0.3,name:{zh:"文献综述",en:"Literature Review",ko:"문헌고찰"},
     lead:{zh:"文献综述分三部分：在线社区参与的理论基础、影响老年人参与的因素（含技术与 AI）、面向参与支持的设计方法。",en:"The review has three parts: foundations of online community participation, factors shaping older adults' participation (including technology and AI), and design methods for supporting participation.",ko:"문헌고찰은 세 부분: 온라인 커뮤니티 참여의 기반, 노년층 참여에 영향을 주는 요인(기술·AI 포함), 참여 지원을 위한 설계 방법."},
     core:[{zh:"2.1 在线社区参与的理论基础与演进（RQ1）",en:"2.1 Foundations and evolution of online community participation (RQ1)",ko:"2.1 온라인 커뮤니티 참여의 기반과 전개 (RQ1)"},{zh:"2.2 影响老年人参与的因素：个人、关系、社区实践与协助、平台与技术",en:"2.2 Factors: personal, relational, community practice and facilitation, platform and technology",ko:"2.2 요인: 개인, 관계, 커뮤니티 실천·촉진, 플랫폼·기술"},{zh:"2.3 面向参与支持的设计方法（RQ3）",en:"2.3 Design methods for supporting participation (RQ3)",ko:"2.3 참여 지원을 위한 설계 방법 (RQ3)"}],
     tasks:[{t:{zh:"文献梳理（2.1 已填，2.2、2.3 部分填）",en:"Literature synthesis (2.1 filled; 2.2, 2.3 partly)",ko:"문헌 정리(2.1 완료, 2.2·2.3 일부)"},s:"doing"},{t:{zh:"写作初稿",en:"First draft",ko:"초고"},s:"todo"}]},
    {id:"ch3",no:"Ch.3",rq:"RQ1 · RQ2",hero:"community",heroFit:"contain",figs:[],lit:"ch3",name:{zh:"理论框架",en:"Theory Framework",ko:"이론적 프레임워크"},
     lead:{zh:"由两部分组成：社区侧回答“有意义的参与是什么”，AI 侧回答“AI 可以在哪里、以什么方式介入”。两者如何对接留给 Ch.4。",en:"Two parts: the community side asks what meaningful participation is; the AI side asks where and how AI can intervene. How they connect is left to Ch.4.",ko:"두 부분: 커뮤니티 측은 의미 있는 참여가 무엇인지, AI 측은 AI가 어디서 어떻게 개입할 수 있는지를 다룬다. 둘의 연결은 4장에서."},
     core:[{zh:"A 社区侧：社区的构成（人、目的、规则、软件）；不同层面与形态的社区，Gardenverse 是异步案例",en:"A. Community side: what a community consists of (people, purpose, policy, software); levels and forms of community, with Gardenverse as the asynchronous case",ko:"A. 커뮤니티 측: 구성(사람, 목적, 규칙, 소프트웨어); 커뮤니티의 층위와 형태, Gardenverse는 비동기 사례"},{zh:"A 社区侧：参与的方式、价值与张力（来自 Gardenverse 民族志：主动与被动参与、连接与身份、社会压力与自我怀疑、发起—深化—维持的促进机制）",en:"A. Community side: modes, value and tensions of participation (from the Gardenverse ethnography)",ko:"A. 커뮤니티 측: 참여의 방식, 가치, 긴장 (Gardenverse 민족지 기반)"},{zh:"B AI 侧：设计空间维度：时机（前/中/后）、空间（前台/后台）、能动性、功能，来自系统综述 ⑦（同步社区），与 Gardenverse ①（异步社区）同级",en:"B. AI side: design-space dimensions: timing, space (frontstage/backstage), agency, function",ko:"B. AI 측: 설계 공간 차원: 시점, 공간, 주체성, 기능"},{zh:"B AI 侧：场景与角色（同步/异步，发言者/听众，AI 扮演的角色），来自系统综述",en:"B. AI side: scene and role (sync/async, speaker/audience, AI's role), from the systematic review",ko:"B. AI 측: 상황과 역할 (동기/비동기, 발표자/청중, AI의 역할), 체계적 고찰 기반"}],
     tasks:[{study:"s1"},{study:"s7"},{t:{zh:"社区侧框架",en:"Community-side framework",ko:"커뮤니티 측 프레임워크"},s:"doing"},{t:{zh:"AI 侧设计空间维度",en:"AI-side design-space dimensions",ko:"AI 측 설계 공간 차원"},s:"doing"},{t:{zh:"成文",en:"Write up",ko:"집필"},s:"todo"}]},
    {id:"ch4",no:"Ch.4",rq:"RQ2 · RQ3",pct:.3,hero:"space",figs:[],lit:"ch4",name:{zh:"设计方法论",en:"Design Methodology",ko:"설계 방법론"},
     lead:{zh:"方法分四层，由抽象到具体：研究视角、设计研究过程、五步工具包、具体研究。工具包只是最底层的使用工具。",en:"Four levels from abstract to concrete: research perspective, design research process, five-step toolkit, concrete studies. The toolkit is only the lowest, hands-on level.",ko:"추상에서 구체로 네 층위: 연구 관점, 설계 연구 과정, 다섯 단계 툴킷, 구체적 연구. 툴킷은 가장 낮은 실행 층위일 뿐이다."},
     core:[{zh:"研究视角：用设计来研究参与，从情境出发，目标是有意义的参与，知识来自反复试用",en:"Perspective: study participation through design; start from context; aim at meaningful participation; knowledge from iteration",ko:"취향: 설계로 참여를 연구; 맥락에서 출발; 의미 있는 참여가 목표; 반복에서 얻는 지식"},{zh:"设计研究过程：理解参与 → 构想介入 → 合成与试用 → 评价与抽象，知识回流到 Ch.3 的框架",en:"Process: understand, envision, synthesise and trial, evaluate and abstract, feeding back to the Ch.3 framework",ko:"과정: 이해 → 구상 → 합성·시험 → 평가·추상화, 3장 프레임워크로 환류"},{zh:"五步工具包（最底层）：社区情境、参与角色、参与张力、AI 设计空间与映射（张力 × AI 维度）、概念画布",en:"Five-step toolkit (lowest level): context, roles, tension, AI design space, concept canvas",ko:"다섯 단계 툴킷(최하층): 맥락, 역할, 긴장, AI 설계 공간, 개념 캔버스"},{zh:"各项研究：① 与 ⑦ 提供卡片内容；② ③ ⑤ 试用并检验概念；两种用法：研究者用、工作坊共同设计",en:"Studies: ① and ⑦ fill the cards; ② ③ ⑤ trial and test; two uses: researcher and co-design workshop",ko:"연구: ①·⑦ 카드 내용, ②③⑤ 시험·검증; 두 가지 사용: 연구자, 공동 설계 워크숍"}],
     tasks:[{study:"s2"},{study:"s7"},{t:{zh:"研究视角与设计研究过程（高层）",en:"Research perspective and design research process (high level)",ko:"연구 관점과 설계 연구 과정(상위)"},s:"doing"},{t:{zh:"五步工具包的构思",en:"Five-step toolkit design",ko:"다섯 단계 툴킷 구상"},s:"doing"},{t:{zh:"张力 × AI 维度映射表",en:"Tension × AI-dimension map",ko:"긴장×AI 차원 맵"},s:"doing"},{t:{zh:"各步骤卡片内容",en:"Card content for each step",ko:"단계별 카드 내용"},s:"todo"},{t:{zh:"方法论成文",en:"Write up the methodology",ko:"방법론 집필"},s:"todo"}]},
    {id:"ch5",no:"Ch.5",rq:"RQ2 · RQ3",pct:.15,hero:"dual",heroFit:"contain",figs:[],lit:"ch5",name:{zh:"设计实践 I：异步社区",en:"Design Practice I: Asynchronous Community",ko:"설계 실천 I: 비동기 커뮤니티"},
     lead:{zh:"用前台/后台双通道智能体支持异步社区中的参与，并用它验证框架与方法。",en:"Uses a public/private dual-agent system to support participation in an asynchronous community.",ko:"공개/비공개 이중 에이전트로 비동기 커뮤니티의 참여를 지원."},
     core:[{zh:"前台（公开：表现与价值）与后台（私下：排练与安全感）",en:"Frontstage (public: performance and value) and backstage (private: rehearsal and safety)",ko:"무대 앞(공개: 수행과 가치)과 무대 뒤(비공개: 연습과 안전)"},{zh:"Private Agent（教练/陪伴）：润色，减轻焦虑、建立信心",en:"Private Agent (coach/companion): editing and polishing, reducing anxiety, building confidence",ko:"Private Agent(코치/동반자): 다듬기, 불안 완화, 자신감 형성"},{zh:"Public Agent（主持/协助者）：维持氛围、认可价值、连接同伴",en:"Public Agent (host/facilitator): maintain atmosphere, validate worth, connect peers",ko:"Public Agent(진행자/촉진자): 분위기 유지, 가치 인정, 동료 연결"}],
     tasks:[{study:"s3"},{t:{zh:"实践一的故事线与内容（小植）",en:"Storyline and content of Practice I (XiaoZhi)",ko:"실천 I의 줄거리와 내용(샤오즈)"},s:"doing"},{t:{zh:"怎样验证方法与框架",en:"How to verify the method and framework",ko:"방법과 틀을 검증하는 방식"},s:"todo"},{t:{zh:"章节写作",en:"Chapter writing",ko:"장 집필"},s:"todo"}]},
    {id:"ch6",no:"Ch.6",rq:"RQ2 · RQ3",bg:{upd:"2026-12-20",title:{zh:"背景：视频会议的问题与现有办法",en:"Background: problems of videoconferencing and existing solutions",ko:"배경: 화상회의의 문제와 기존 해결책"},
      secs:[{h:{zh:"视频会议：同步社区的场所",en:"Videoconferencing: the venue of synchronous communities",ko:"화상회의: 동기 커뮤니티의 장소"},paras:[{zh:"视频会议让不同地点、不同时区的人进入同一场会，能实时看到表情、听到声音、即时回应（Isaacs & Tang, 1993）；它也是工作会议、课堂和社交常用的媒介。",en:"Videoconferencing lets people in different places and time zones join one meeting, seeing faces, hearing voices and responding at once (Isaacs & Tang, 1993); it is a common medium for work meetings, classes and social contact.",ko:"화상회의는 다른 장소·시간대의 사람들이 한 회의에 참여해 표정을 보고 목소리를 들으며 즉시 반응하게 한다(Isaacs & Tang, 1993); 업무 회의, 수업, 사교에 흔히 쓰이는 매체."},
        {zh:"与 Ch.5 的异步社区不同，同步社区里成员在同一时刻在场，说话有先后，回应要立刻给出，也没有留言可以回看；这让在场方式、发言轮次和可见度成为参与体验的核心。老年人参加的线上讲座、兴趣小组的视频聚会都属于这一类（Zhao et al., 2022），视频会议是其中最常用的工具。",en:"Unlike the asynchronous communities of Ch.5, members of a synchronous community are present at the same moment: speaking takes turns, responses are due at once, and there is no thread to look back on, so the way people are present, turn-taking and visibility become central to participation. Online lectures and video gatherings of interest groups that older adults join belong here (Zhao et al., 2022), and videoconferencing is the most common tool.",ko:"Ch.5의 비동기 커뮤니티와 달리 동기 커뮤니티에서는 구성원이 같은 시각에 함께 있어 발언에 순서가 있고 응답이 즉시 필요하며 다시 볼 스레드도 없다; 그래서 존재 방식, 발언 순서, 가시성이 참여 경험의 핵심이 된다. 노년층이 참여하는 온라인 강연과 관심사 모임의 화상 모임이 여기에 속하며(Zhao et al., 2022) 화상회의가 가장 흔한 도구다."}]},
      {h:{zh:"视频会议带来的问题",en:"Problems of videoconferencing",ko:"화상회의의 문제"},paras:[(()=>{const a=[{zh:"线索变少：非语言线索比面对面少，社会临场感可能下降（Biocca et al., 2003; Short et al., 1976）；延迟让人听到沉默或抢话（Seuren et al., 2021）。",en:"Fewer cues: fewer nonverbal cues than face to face, which may lower social presence (Biocca et al., 2003; Short et al., 1976); lag makes people hear silence or talk over one another (Seuren et al., 2021).",ko:"단서 감소: 대면보다 비언어 단서가 적어 사회적 존재감이 낮아질 수 있음(Biocca et al., 2003; Short et al., 1976); 지연은 침묵을 듣게 하거나 말이 겹치게 함(Seuren et al., 2021)."},{zh:"容易分心：微软员工的研究里约三成会议含收发邮件，多任务最常见的抱怨是走神、漏掉内容（Cao et al., 2021）。",en:"Easy to be distracted: in a study of Microsoft employees about three in ten meetings included email use, and the most common complaint about multitasking was losing attention and missing what was said (Cao et al., 2021).",ko:"쉽게 산만해짐: 마이크로소프트 직원 연구에서 회의의 약 30%에 이메일 사용이 있었고, 멀티태스킹의 가장 흔한 불만은 주의를 잃고 내용을 놓치는 것(Cao et al., 2021)."},{zh:"媒介本身耗神：人脸又大又近、全程看到自己、必须待在镜头前（Bailenson, 2021）；对自己外貌的“镜像焦虑”与更多 Zoom 疲劳相关（Fauville et al., 2021）；有人因此关掉摄像头，线索更少（Nesher Shoshan & Wehrt, 2022; Standaert et al., 2023）。",en:"The medium is demanding: faces appear large and close, people see themselves throughout and must stay in front of the camera (Bailenson, 2021); “mirror anxiety” about one's appearance is linked to more Zoom fatigue (Fauville et al., 2021); some switch their video off, which removes more cues (Nesher Shoshan & Wehrt, 2022; Standaert et al., 2023).",ko:"매체 자체가 부담: 얼굴이 크고 가깝게 보이고 내내 자신을 보며 카메라 앞에 있어야 함(Bailenson, 2021); 외모에 대한 ‘거울 불안’은 더 많은 Zoom 피로와 연관(Fauville et al., 2021); 영상을 끄는 사람도 있어 단서가 더 줄어듦(Nesher Shoshan & Wehrt, 2022; Standaert et al., 2023)."}];return {zh:a.map(x=>x.zh).join(""),en:a.map(x=>x.en).join(" "),ko:a.map(x=>x.ko).join(" ")}})()],viz:"bgprob"},
      {h:{zh:"现有办法及其不足",en:"Existing solutions and their limits",ko:"기존 해결책과 한계"},paras:[{zh:"现有办法：空间音频让人更容易分辨谁在说话（Nowak et al., 2023）；表情、举手、投票让人不开口也能参与，但图标数量有限、位置固定、缩小后不易注意（Cho et al., 2021）；隐藏自己的画面可减轻疲劳（Basch et al., 2025）。这些主要帮到个人，对引导群体讨论帮助不大；人类主持人能提高决策质量，但并不总能请到（Hayne, 1999）。",en:"Existing solutions: spatial audio makes it easier to tell who is speaking (Nowak et al., 2023); reactions, hand raising and polls let people take part without speaking, but icons are few, fixed in form and place, and hard to notice when small (Cho et al., 2021); hiding one's own video preview eases fatigue (Basch et al., 2025). These mainly help individuals and do little to guide group discussion; trained facilitators are linked to better decisions but are not always available (Hayne, 1999).",ko:"기존 해결책: 공간 오디오는 누가 말하는지 구분하기 쉽게 함(Nowak et al., 2023); 반응·손들기·투표는 말하지 않고도 참여하게 하지만 아이콘이 적고 형태·위치가 고정되어 작으면 눈에 띄지 않음(Cho et al., 2021); 자기 화면 숨기기는 피로를 줄임(Basch et al., 2025). 주로 개인을 돕고 집단 토론을 이끌기는 어려움; 숙련된 진행자는 더 나은 결정과 연관되지만 항상 구할 수는 없음(Hayne, 1999)."}],viz:"bgsol"},
      {h:{zh:"AI 介入：从个人到群体",en:"AI intervention: from individuals to groups",ko:"AI 개입: 개인에서 집단으로"},paras:[{para:1,zh:"AI 中介沟通指 AI 在人与人之间修改、扩充或生成信息（Hancock et al., 2020）；智能回复能提高沟通者之间的信任，沟通失败时人们把部分责任归给 AI（Hohenstein & Jung, 2020）。",en:"AI-mediated communication means AI modifying, augmenting or generating messages between people (Hancock et al., 2020); smart replies raised trust between communicators, and when a conversation failed people assigned part of the responsibility to the AI (Hohenstein & Jung, 2020).",ko:"AI 매개 소통은 AI가 사람 사이의 메시지를 수정·확장·생성하는 것(Hancock et al., 2020); 스마트 답장은 소통자 간 신뢰를 높였고 대화가 실패하면 사람들은 책임의 일부를 AI에게 돌렸다(Hohenstein & Jung, 2020)."},
        {para:1,zh:"在群体里 AI 的角色更多：57 项多方对话聊天机器人研究里，主要角色是讨论促进者、调解者、协作者、情感支持与社交陪伴（Kuhail et al., 2025）；在线社区里的 AI 系统面向贡献、消费、调解与审核四类挑战（Zhang et al., 2026）；群组对话代理多为短期、角色明确、针对特定挑战的介入（Yeo et al., 2026）；对话式人机交互综述提醒：介于人与人之间的代理会改变沟通与关系，需要隐私与披露等社会边界（Zheng et al., 2022）。",en:"In groups AI takes on more roles: across 57 studies of multiparty chatbots the main roles were discussion facilitator, mediator, collaborator, emotional support and social companion (Kuhail et al., 2025); AI systems in online communities address contribution, consumption, mediation and moderation (Zhang et al., 2026); group conversational agents are mostly short-term interventions with a defined role targeting a specific challenge (Yeo et al., 2026); reviews of conversational human–AI interaction note that agents between people shape communication and relationships and call for social boundaries such as privacy and disclosure (Zheng et al., 2022).",ko:"집단에서 AI는 더 많은 역할을 맡음: 다자 대화 챗봇 57편 연구의 주요 역할은 토론 촉진자, 중재자, 협력자, 정서 지원, 사회적 동반자(Kuhail et al., 2025); 온라인 커뮤니티의 AI 시스템은 기여·소비·중재·조정의 과제를 다룸(Zhang et al., 2026); 그룹 대화 에이전트는 대체로 역할이 분명하고 특정 과제를 겨냥한 단기 개입(Yeo et al., 2026); 대화형 인간-AI 상호작용 고찰은 사람 사이의 에이전트가 소통과 관계를 바꾸므로 프라이버시·공개 같은 사회적 경계가 필요하다고 지적(Zheng et al., 2022)."},
        {para:1,zh:"这些研究多针对文字或发布的内容；视频会议是同步的音视频，AI 作用于人的话语与外貌，输出同时到达所有人，会影响发言轮次与群体动态。通用的人机交互框架多讲一个人与 AI：自动化层级（Parasuraman et al., 2000）与人机交互准则（Amershi et al., 2019）。",en:"These studies mostly cover text or posted content; videoconferencing is synchronous and audiovisual, so AI acts on people's speech and appearance and its output reaches everyone at once, shaping turn-taking and group dynamics. General human–AI frameworks mostly address one person with an AI: levels of automation (Parasuraman et al., 2000) and human–AI interaction guidelines (Amershi et al., 2019).",ko:"이 연구들은 대체로 텍스트나 게시 콘텐츠를 다룸; 화상회의는 동기식 시청각이라 AI가 사람의 말과 외양에 작용하고 출력이 모두에게 동시에 전달되어 발언 순서와 집단 역학에 영향. 일반적인 인간-AI 틀은 대부분 한 사람과 AI를 다룸: 자동화 수준(Parasuraman et al., 2000)과 인간-AI 상호작용 지침(Amershi et al., 2019)."},
        {zh:"AI 的机会与代价：AI 能实时分析语音、视频和对话并在会中行动，系统综述 ⑦ 梳理了 47 项研究（设计空间见 3.2）；同时带来准确性、隐私与公平方面的担忧。",en:"The opportunity and its cost: AI can analyse speech, video and conversation in real time and act during the meeting; systematic review ⑦ maps 47 studies (design space in 3.2); it also raises concerns about accuracy, privacy and fairness.",ko:"AI의 기회와 대가: AI는 음성·영상·대화를 실시간으로 분석해 회의 중 행동할 수 있으며, 체계적 고찰 ⑦이 47편을 정리(설계 공간은 3.2); 동시에 정확성·프라이버시·공정성 우려도 제기."}]},
      {h:{zh:"缺口与本章的位置",en:"The gap and where this chapter sits",ko:"공백과 이 장의 위치"},paras:[{zh:"综合起来，现有办法主要帮个人处理单个问题，群体层面的引导靠人类主持人；AI 有可能在会议进行时分析语音、视频与对话，替代或补充这类引导，系统综述 ⑦ 已把 47 项研究整理成设计空间（见 3.2）。但已有研究很少面向老年人，也很少看会议之外的社区关系，这正是本章要补的地方：用 Ch.4 的五步工具包，在同步社区里再做一次设计实践，检验 Ch.3 的框架与 Ch.4 的方法能否迁移。",en:"In sum, existing solutions mostly help individuals with single problems, while group-level guidance relies on human facilitators; AI could analyse speech, video and conversation as the meeting runs and replace or complement that guidance, and systematic review ⑦ has organised 47 studies into a design space (see 3.2). Yet few studies address older adults or look at community ties beyond the meeting, which is what this chapter fills: using the five-step toolkit of Ch.4 for a second design practice in a synchronous community, to test whether the framework of Ch.3 and the method of Ch.4 transfer.",ko:"종합하면 기존 해결책은 주로 개인의 개별 문제를 돕고 집단 수준의 안내는 사람 진행자에 의존한다; AI는 회의가 진행되는 동안 음성·영상·대화를 분석해 이를 대체하거나 보완할 수 있고, 체계적 고찰 ⑦이 47편을 설계 공간으로 정리했다(3.2 참조). 그러나 노년층을 다루거나 회의 밖의 커뮤니티 관계를 보는 연구는 드물며, 이 장이 메우려는 부분이다: 4장의 다섯 단계 툴킷으로 동기 커뮤니티에서 두 번째 설계 실천을 하여 3장의 틀과 4장의 방법이 이전되는지 검증."}],viz:"f32"}],
      todo:"想：这些问题对老年人参与同步社区（如老年兴趣小组的线上活动）是否同样成立，要不要换成老年人的场景来写背景；设计思路定了之后再改这一节。"},
     hero:"types",figs:[],name:{zh:"设计实践 II：同步社区",en:"Design Practice II: Synchronous Community",ko:"설계 실천 II: 동기 커뮤니티"},
     lead:{zh:"面向同步的视频会议平台，用同一套方法再做一次设计实践，看框架与方法能否迁移。",en:"A second design practice on a synchronous videoconference platform, to see whether the framework and method transfer.",ko:"동기 화상회의 플랫폼에서 같은 방법으로 두 번째 설계 실천을 하여 틀과 방법의 이전 가능성을 확인."},
     core:[{zh:"对象：同步的视频会议社区，AI 介入发生在会议进行之中",en:"Setting: a synchronous videoconference community, where AI acts during the meeting",ko:"대상: 동기 화상회의 커뮤니티, 회의 중 AI 개입"},{zh:"做法：沿用 Ch.4 的五步工具包，设计空间部分来自系统综述 ⑦",en:"Approach: reuse the five-step toolkit of Ch.4; the design space comes from the systematic review ⑦",ko:"방법: 4장의 다섯 단계 툴킷 사용, 설계 공간은 체계적 고찰 ⑦에서"},{zh:"（2026-12-20 更新）设计依据：综述 ⑦ 的四对张力与三组设计启示；评估要跨多次会话、放进真实会议，避免只测新奇效应",en:"(Updated 2026-12-20) Design basis: the four tensions and three groups of design implications from review ⑦; evaluate across several sessions in real meetings, not only novelty",ko:"(2026-12-20 업데이트) 설계 근거: 고찰 ⑦의 네 가지 긴장과 세 묶음의 설계 시사점; 신기성만 측정하지 않도록 여러 회기·실제 회의에서 평가"},{zh:"目的：在另一种社区形态里再验证框架与方法，与 Ch.5 对照",en:"Purpose: verify the framework and method in another community form, compared with Ch.5",ko:"목적: 다른 커뮤니티 형태에서 틀과 방법을 재검증하고 5장과 대조"}],
     tasks:[{study:"s5"},{t:{zh:"背景（据 1221 全文稿，已写完）",en:"Background (from the 1221 full-text draft, written)",ko:"배경(1221 전문 초안, 작성 완료)"},s:"done"},{t:{zh:"设计思路（还没想好）",en:"Design idea (not settled)",ko:"설계 아이디어(미정)"},s:"todo"},{t:{zh:"章节写作",en:"Chapter writing",ko:"장 집필"},s:"todo"}]},
    {id:"ch7",no:"Ch.7",rq:"RQ1 · RQ2 · RQ3",pct:.05,hero:"gap",figs:[],lit:"ch7",name:{zh:"讨论与结论",en:"Discussion and Conclusion",ko:"논의 및 결론"},
     lead:{zh:"把参与和 AI 介入接起来：一个框架、一套方法、两个设计案例，回答三个研究问题。",en:"Connects participation and AI intervention: a framework, a method and two design cases answer the three research questions.",ko:"참여와 AI 개입을 연결: 틀·방법·두 사례로 세 연구 질문에 답함."},
     core:[{zh:"RQ1：参与由情境和张力构成（Ch.3）",en:"RQ1: participation is composed of context and tension (Ch.3)",ko:"RQ1: 참여는 상황과 긴장으로 구성(3장)"},{zh:"RQ2：AI 介入的设计空间有四个维度（Ch.3）",en:"RQ2: the AI design space has four dimensions (Ch.3)",ko:"RQ2: AI 설계 공간은 네 차원(3장)"},{zh:"RQ3：四层方法与五步工具包，用异步、同步案例检验（Ch.4–6）",en:"RQ3: a four-level method and five-step toolkit, tested in async and sync cases (Ch.4–6)",ko:"RQ3: 네 층위 방법과 다섯 단계 툴킷(4–6장)"}],
     tasks:[{t:{zh:"核心概括与三问三答（初稿）",en:"Core summary and three answers (draft)",ko:"핵심 요약과 세 답변(초안)"},s:"doing"},{t:{zh:"贡献、局限与未来工作",en:"Contributions, limitations, future work",ko:"기여·한계·향후 연구"},s:"todo"},{t:{zh:"待验证结果后定稿",en:"Finalise after verification results",ko:"검증 결과 후 확정"},s:"todo"}]}
  ],
  log:[
    {date:"2026-12-29",text:{zh:"绪论（Ch.1）：保留原有六步叙事与配图，每一步的文字按最新的飞书草稿（1227）改写为一小段，并加入关键文献；最上方加了飞书全文链接。写作进度上调到约 75%：1.1–1.3 与 1.4.1 已有初稿，1.4.2 论文框架、创新点与意义、参考文献尚未写。",en:"Ch.1: kept the six-step story and its diagrams, rewrote each step as one short paragraph following the latest Feishu draft (1227) with key citations, and added a link to the full text on Feishu at the top. Writing progress raised to about 75%: 1.1–1.3 and 1.4.1 are drafted; 1.4.2 thesis structure, contributions and significance, and references are not written yet.",ko:"서론(1장): 6단계 서사와 도식은 유지하고, 각 단계를 최신 Feishu 초안(1227)에 맞춰 짧은 한 단락으로 고쳐 핵심 문헌을 넣었으며, 맨 위에 Feishu 전문 링크를 추가했습니다. 집필 진행률을 약 75%로 올렸습니다: 1.1–1.3과 1.4.1은 초안이 있고, 1.4.2 논문 구성, 기여와 의의, 참고문헌은 아직 쓰지 않았습니다."}},
    {date:"2026-12-20",text:{zh:"新增内容改为段落并配图（3.2.1 时机、3.2.2 空间位置、2.2.4 结果与缺口）；Ch.6 背景写成五段并配三张图；进度重估：Ch.2 约 25–30%、Ch.3 50%、Ch.6 25%、民族志 ① 70%（现按各项任务状态自动计算）。",en:"New content now in paragraphs with figures (3.2.1 timing, 3.2.2 positions, 2.2.4 outcomes and shortfalls); Ch.6 background written as five sections with three figures; progress re-estimated: Ch.2 30%, Ch.3 45%, Ch.6 15% (estimates, to be confirmed).",ko:"새 내용을 문단과 그림으로 전환(3.2.1 시점, 3.2.2 위치, 2.2.4 결과와 한계); 6장 배경 다섯 부분과 그림 3개; 진행률 재추정: 2장 30%, 3장 45%, 6장 15%(추정, 확인 필요)."}},
    {date:"2026-12-20",text:{zh:"续上条：补充 3.2（时机、空间与角色、能动性与功能，新增自主性五级图）、2.2.4（四类结果与缺口、AI 中介沟通与在线社区里的 AI 角色）、Ch.6 背景（视频会议的问题与现有办法），均据 1221 全文稿。",en:"Follow-up: added to 3.2 (timing, space and role, agency and function, with a new five-level autonomy figure), 2.2.4 (four outcomes with shortfalls, AI-mediated communication and AI roles in online communities) and the Ch.6 background (problems of videoconferencing and existing solutions), all from the 1221 full-text draft.",ko:"추가: 3.2(시점, 공간·역할, 주체성·기능, 자율성 5단계 그림 신규), 2.2.4(네 가지 결과와 한계, AI 매개 소통과 온라인 커뮤니티의 AI 역할), 6장 배경(화상회의의 문제와 기존 해결책)을 1221 전문 초안으로 보강."}},
    {date:"2026-12-20",text:{zh:"系统综述 ⑦（澳洲的工作）全文稿（1221 Full Text Draft）写完：47 篇、三类目的、五种界面、五种自主性关系、四类益处与缺口、三组设计启示、四对张力。据此更新研究 ⑦ 的发现与进度、Ch.2（2.2.4、2.2.5、2.3.3）、Ch.3（3.1.3、3.2.1–3.2.4）、Ch.6 与 Ch.7（7.3.2），改动处标注了更新日期。",en:"Full-text draft (1221) of the systematic review ⑦ (Australia work) is written: 47 papers, three aims, five interfaces, five autonomy relationships, four outcomes with shortfalls, three groups of design implications, four tensions. Updated study ⑦ findings and progress, Ch.2 (2.2.4, 2.2.5, 2.3.3), Ch.3 (3.1.3, 3.2.1–3.2.4), Ch.6 and Ch.7 (7.3.2); changed items carry an update date.",ko:"체계적 고찰 ⑦(호주 연구) 전문 초안(1221) 완료: 47편, 세 가지 목적, 다섯 인터페이스, 다섯 자율성 관계, 네 가지 결과와 한계, 세 묶음의 설계 시사점, 네 가지 긴장. 연구 ⑦의 발견·진행, 2장(2.2.4, 2.2.5, 2.3.3), 3장(3.1.3, 3.2.1–3.2.4), 6장, 7장(7.3.2)을 갱신하고 변경 항목에 날짜 표시."}},
    {date:"2026-12-08",text:{zh:"设计实践 I（Ch.5）按设计实践类章节重排：背景与目标、用户洞察（阶段一试点）、概念构建、设计实现（技术探针 V1–V4）、结果验证（框架与方法）、设计洞察与小结；怎样算「验证」还没定。",en:"Chapter 5 (Practice I) laid out as a story: problem, phase-1 pilot, findings, insight, phase-2 design and prototype, experiment preview, then a check against the method and framework; how to count as verification is still open.",ko:"5장(실천 I)을 이야기 순서로 정리; 검증 방식은 미정."}},
    {date:"2026-12-09",text:{zh:"设计方法论（Ch.4）分四层：研究视角、设计研究过程、五步工具包（社区情境、参与角色、参与张力、AI 设计空间、概念画布）、具体研究；Ch.3 补入系统综述 ⑦，与 Gardenverse 民族志并列。",en:"Chapter 4 reworked as a five-step toolkit (community context, roles, tension, AI design space, concept canvas); the systematic review ⑦ now sits in Ch.3 beside the Gardenverse ethnography.",ko:"4장을 다섯 단계 툴킷으로 재구성; 체계적 고찰 ⑦을 3장에 Gardenverse 민족지와 나란히 배치."}},
    {date:"2026-12-08",text:{zh:"文献综述（Ch.2）整理为三部分框架，并据已投稿的 Gardenverse 论文 Related Work 填充 2.1、2.2；2.3 与 AI 相关部分待补文献。",en:"Organised Chapter 2 into a three-part framework and filled 2.1 and 2.2 from the Related Work of the Gardenverse paper; 2.3 and the AI parts still need literature.",ko:"2장을 3부 구성으로 정리하고 Gardenverse 논문의 Related Work로 2.1, 2.2를 작성; 2.3과 AI 관련 부분은 문헌 보완 필요."}},
    {date:"2026-12-07",text:{zh:"绪论（Ch.1）重排叙事结构：按六步逻辑重写，并为每一步配图；研究问题保持原版不变。",en:"Restructured the Chapter 1 story into six logical steps, each with its own diagram; research questions are unchanged.",ko:"1장(서론)의 서사를 여섯 단계 논리로 재구성하고 단계별 그림을 추가. 연구 질문은 변경 없음."}},
    {date:"2026-11-24",text:{zh:"建立进度页：整理研究与章节的对应关系、各章核心内容；进度数值为初始估计，待逐项确认。",en:"Created the progress page: mapped studies to chapters and summarised each chapter. Progress values are initial estimates to be confirmed.",ko:"진행 현황 페이지 작성: 연구–장 대응과 각 장 핵심 내용 정리. 진행률은 초기 추정치로 확인 필요."}}
  ]
};
const UI = {
  title:{zh:"博士课题进度",en:"PhD Project Progress",ko:"박사 과제 진행 현황"},
  sub:{zh:"老年人在线社区有意义参与的 AI 介入设计",en:"AI-mediated interventions for older adults' meaningful participation in online communities",ko:"노년층의 온라인 커뮤니티 의미 있는 참여를 위한 AI 개입 설계"},
  updated:{zh:"更新于",en:"Updated",ko:"업데이트"}, updTag:{zh:"更新",en:"Updated",ko:"업데이트"}, bgH:{zh:"背景",en:"Background",ko:"배경"}, updSrc:{zh:"来源：1221 全文稿",en:"Source: 1221 full-text draft",ko:"출처: 1221 전문 초안"},
  notice:{zh:"当前进度为初始估计值，请以实际情况为准，后续逐项更正。",en:"Progress values are initial estimates and will be corrected item by item.",ko:"진행률은 초기 추정값이며 항목별로 수정됩니다."},
  g_over:{zh:"概览",en:"Overview",ko:"개요"}, g_ch:{zh:"章节",en:"Chapters",ko:"장"}, g_st:{zh:"研究",en:"Studies",ko:"연구"}, g_log:{zh:"记录",en:"Log",ko:"기록"},
  overview:{zh:"总览",en:"Overview",ko:"전체 보기"}, logTitle:{zh:"给导师的更新记录",en:"Updates for supervisors",ko:"지도교수 업데이트 기록"},
  state:{done:{zh:"已完成",en:"Done",ko:"완료"},doing:{zh:"进行中",en:"In progress",ko:"진행 중"},todo:{zh:"未开始",en:"Not started",ko:"시작 전"}},
  stages:[{zh:"设计",en:"Design",ko:"설계"},{zh:"数据收集",en:"Data",ko:"데이터"},{zh:"分析",en:"Analysis",ko:"분석"},{zh:"写作",en:"Writing",ko:"집필"},{zh:"投稿/发表",en:"Submit",ko:"투고"}],
  overall:{zh:"论文写作进度",en:"Thesis writing progress",ko:"논문 집필 진행률"}, rsch:{zh:"研究进展",en:"Research progress",ko:"연구 진행률"}, pnote:{zh:"章节百分比表示写作进度；右侧小标签是支撑该章的研究进展。",en:"Chapter percentages show writing progress; the pills show progress of the studies behind each chapter.",ko:"장별 백분율은 집필 진행률, 오른쪽 라벨은 해당 장을 뒷받침하는 연구 진행률."}, sDone:{zh:"研究已完成",en:"Studies done",ko:"완료된 연구"}, sDoing:{zh:"研究进行中",en:"Studies in progress",ko:"진행 중인 연구"}, cDone:{zh:"章节已完成",en:"Chapters done",ko:"완료된 장"},
  mainRQ:{zh:"主问题",en:"Main question",ko:"주요 질문"}, rqSec:{zh:"研究问题",en:"Research questions",ko:"연구 질문"},
  flow:{zh:"研究与章节的对应",en:"How studies feed chapters",ko:"연구와 장의 대응"}, studiesCol:{zh:"研究",en:"Studies",ko:"연구"}, chCol:{zh:"章节",en:"Chapters",ko:"장"},
  core:{zh:"核心内容",en:"Core content",ko:"핵심 내용"}, prog:{zh:"具体进度",en:"Progress",ko:"세부 진행"}, figs:{zh:"配图",en:"Figures",ko:"그림"},
  rel:{zh:"相关研究",en:"Related studies",ko:"관련 연구"}, feeds:{zh:"支撑章节",en:"Feeds",ko:"기여 장"}, inThis:{zh:"本章包含的研究",en:"Studies in this chapter",ko:"이 장에 포함된 연구"}, stagesH:{zh:"研究阶段",en:"Stages",ko:"단계"}, findH:{zh:"主要发现（据综述初稿）",en:"Main findings (from the review draft)",ko:"주요 발견(고찰 초고 기준)"},
  prev:{zh:"上一项",en:"Previous",ko:"이전"}, next:{zh:"下一项",en:"Next",ko:"다음"}
};
/* ============ Ch.1 叙事结构（六步）：文字与图的标签都在这里 ============ */
const STORY=[
 {id:"st1",viz:"v1",img:"img/c1.jpg",short:{zh:"关系收缩",en:"Narrowing ties",ko:"관계 축소"},
  title:{zh:"退休使社会关系收缩，需要重建群体归属",en:"Retirement narrows social ties and calls for new group belonging",ko:"은퇴로 사회적 관계가 줄어 새로운 집단 소속이 필요하다"},
  point:{zh:"退休是一个持续数年的转型过程：职业角色退出，工作中形成的群体归属随之中断，生活重心转向家庭。能否建立新的、对自己有意义的群体归属，是转型能否顺利的关键之一。研究发现，退休后所属群体越多，人们越多地为群体中的他人提供支持，退休满意度和健康状况也越好（Steffens 等，2016）。",en:"Retirement is a transition lasting several years. The professional role ends, the group belonging built at work breaks off, and life centres on the family. Building a new group belonging that means something is a key to a smooth transition. Retirees who belong to more groups give more support to others in them, and report higher satisfaction and better health (Steffens et al., 2016).",ko:"은퇴는 수년에 걸친 전환 과정이다. 직업 역할이 끝나 직장에서 형성된 집단 소속이 끊기고 생활이 가족 중심으로 옮겨 간다. 자신에게 의미 있는 새로운 집단 소속을 만드는 것이 전환의 핵심이다. 은퇴 후 소속 집단이 많을수록 집단 안의 타인을 더 지원하고 은퇴 만족도와 건강도 높다(Steffens 등, 2016)."},
  bridge:{zh:"所以，参与社区成为重建群体归属的重要途径。",en:"So community participation becomes an important way to rebuild group belonging.",ko:"그래서 커뮤니티 참여가 집단 소속을 다시 세우는 중요한 경로가 된다."}},
 {id:"st2",viz:"v2",img:"img/c2.jpg",short:{zh:"线下受限",en:"Offline limits",ko:"오프라인 한계"},
  title:{zh:"社区参与能维持连接，但线下并非人人可及",en:"Community participation sustains connection, but offline access is uneven",ko:"커뮤니티 참여는 연결을 유지하지만 오프라인 접근은 고르지 않다"},
  point:{zh:"线下的老年大学、老年协会、社区团体是建立新群体归属的主要途径，但覆盖有限：2020 年老年大学的参与比例仅为 5.4%（沈燕，2024，转引自马苑妮，2026）。健康状况、照看孙辈和家务占用的时间、所在地区的资源，也制约着老年人能否持续参与（Hong 等，2021；周馨怡，2026）。",en:"Offline senior universities, associations and community groups are the main routes to a new group belonging, but their reach is limited: only 5.4% took part in senior universities in 2020 (Shen, 2024, cited in Ma, 2026). Health, time taken by grandchildren and housework, and local resources also decide who can keep taking part (Hong et al., 2021; Zhou, 2026).",ko:"오프라인의 노인대학, 노인협회, 지역 모임이 새로운 소속을 만드는 주요 경로이지만 범위가 제한적이다. 2020년 노인대학 참여 비율은 5.4%에 그쳤다(Shen, 2024; Ma, 2026에서 재인용). 건강, 손주 돌봄과 가사에 드는 시간, 지역 자원도 지속적 참여를 좌우한다(Hong 등, 2021; Zhou, 2026)."},
  bridge:{zh:"在线社区提供了一条补充路径。",en:"Online communities offer a complementary route.",ko:"온라인 커뮤니티가 보완적 경로를 제공한다."}},
 {id:"st3",viz:"v3",img:"img/c3.jpg",short:{zh:"在线补充",en:"Online option",ko:"온라인 보완"},
  title:{zh:"在线社区提供补充路径",en:"Online communities offer a complementary route",ko:"온라인 커뮤니티는 보완적 경로가 된다"},
  point:{zh:"在线兴趣社区围绕兴趣聚集，不受居住地和时间的束缚，老年人可以在零碎的时间里参与，也可以在身体不便外出时继续参与（Zhao 等，2022；Hong 等，2021）。图片、视频和文字让日常的兴趣实践被持续呈现、被同伴看见（Mao 等，2017），参与的强度也可以灵活调节。它与线下组织相互补充，共同构成老年人重建群体归属的空间。",en:"Online interest communities gather around interests and are not tied to place or time. Older adults can join in spare moments, or keep taking part when they cannot go out (Zhao et al., 2022; Hong et al., 2021). Images, video and text let everyday practice be shown and seen by peers (Mao et al., 2017), and the intensity of participation can be adjusted. Together with offline groups they form a space for rebuilding belonging.",ko:"온라인 관심사 커뮤니티는 관심사를 중심으로 모이며 거주지와 시간에 얽매이지 않는다. 짬이 날 때, 몸이 불편해 외출하기 어려울 때도 참여할 수 있다(Zhao 등, 2022; Hong 등, 2021). 사진·영상·글로 일상의 관심사 실천이 이어서 드러나 동료에게 보이고(Mao 등, 2017), 참여 강도도 조절할 수 있다. 오프라인 모임과 함께 소속을 다시 세우는 공간이 된다."},
  bridge:{zh:"但进入在线社区，并不等于有意义的参与。",en:"But getting into an online community is not the same as meaningful participation.",ko:"그러나 온라인 커뮤니티에 들어가는 것이 곧 의미 있는 참여는 아니다."}},
 {id:"st4",viz:"v4",img:"img/c4.jpg",short:{zh:"参与障碍",en:"Barriers",ko:"참여 장벽"},
  title:{zh:"进入在线社区，并不会自然获得有意义的参与",en:"Entering an online community does not by itself bring meaningful participation",ko:"온라인 커뮤니티에 들어간다고 의미 있는 참여가 저절로 생기지는 않는다"},
  point:{zh:"加入群体、产生互动只是参与的起点，参与是否有意义，还取决于它与个人兴趣和目标是否契合、互动的质量和所需的投入。现实中有三类障碍：熟人平台上的社会形象顾虑抑制了自我表达（Qian 等，2024）；社区缺少承担组织与引导工作的人力（Diao 等，2023）；同伴之间的介入又要付出关系代价。",en:"Joining a group and interacting is only the start. Whether participation is meaningful also depends on how well it fits a person's interests and goals, the quality of interaction and the effort it takes. Three barriers stand out: worry about social image on acquaintance platforms holds back self-expression (Qian et al., 2024); communities lack people to organise and guide (Diao et al., 2023); and peer intervention carries a relational cost.",ko:"집단에 들어가 상호작용하는 것은 시작일 뿐이다. 참여가 의미 있는지는 개인의 관심·목표와의 부합, 상호작용의 질, 필요한 노력에도 달려 있다. 세 가지 장벽이 있다. 지인 기반 플랫폼에서는 사회적 이미지 걱정이 자기표현을 억누르고(Qian 등, 2024), 커뮤니티에는 조직과 안내를 맡을 인력이 부족하며(Diao 등, 2023), 동료 간 개입에는 관계적 비용이 따른다."},
  bridge:{zh:"那么，现有的解决方式为什么还不够？",en:"Then why are existing solutions not enough?",ko:"그렇다면 기존 해결 방식은 왜 충분하지 않은가?"}},
 {id:"st5",viz:"v5",short:{zh:"方案不足",en:"Solution gaps",ko:"기존 방안의 한계"},
  title:{zh:"现有技术介入有效，但没有承担起组织与引导",en:"Existing technology interventions help, but do not take on organising and guiding",ko:"기존 기술 개입은 도움이 되지만 조직과 안내까지 맡지는 못한다"},
  point:{zh:"已有研究从界面与反馈、空间与角色、新的技术形态三个方面设计技术介入（Taraborelli 等，2013；Harley 等，2015；Karkera 等，2023）。部署研究显示这些介入可行，但有意义的联结感只在部分老年人身上出现，持续使用也需要额外的推动（Neves 等，2019；Willard 等，2018）。社区中的组织与引导工作，仍然由人来承担。",en:"Prior work designs technology interventions along three lines: interface and feedback, space and role, and new technology forms (Taraborelli et al., 2013; Harley et al., 2015; Karkera et al., 2023). Deployments show they are feasible, yet a sense of meaningful connection appears in only some older adults, and continued use needs extra encouragement (Neves et al., 2019; Willard et al., 2018). Organising and guiding in the community is still done by people.",ko:"기존 연구는 인터페이스·피드백, 공간·역할, 새로운 기술 형태의 세 방향으로 기술 개입을 설계해 왔다(Taraborelli 등, 2013; Harley 등, 2015; Karkera 등, 2023). 현장 배포에서 실행 가능성은 확인되었지만 의미 있는 연결감은 일부 노년층에게만 나타났고 지속 사용에는 추가적 유인이 필요했다(Neves 등, 2019; Willard 등, 2018). 커뮤니티의 조직과 안내는 여전히 사람이 맡는다."},
  bridge:{zh:"AI 有望分担这部分工作，关键是看清它能做什么、还缺什么。",en:"AI may share this work; the point is to see what it can do and what is missing.",ko:"AI가 이 일을 나눠 맡을 수 있다. 무엇을 할 수 있고 무엇이 부족한지 살펴야 한다."}},
 {id:"st6",viz:"v6",short:{zh:"AI 潜力与缺口",en:"AI potential & gaps",ko:"AI 잠재력과 공백"},
  title:{zh:"AI 介入的潜力，与面向老年人的缺口",en:"The potential of AI intervention, and the gaps for older adults",ko:"AI 개입의 잠재력과 노년층을 위한 공백"},
  point:{zh:"AI 已被用于促进成员贡献、帮助理解内容、调解互动和辅助管理，能分担引导工作、减轻成员的社交压力，也带来接受度和介入深度的问题（Zhang 等，2026；Houde 等，2025；Saha 等，2025）。面向老年人的 AI 研究多为一对一或家庭内部的互动，社区情境的研究多为线下项目（Valtolina 和 Hu，2021；Xing 等，2026），较少以有意义的参与为目标。",en:"AI has been used to prompt contributions, help members follow content, mediate interaction and support moderation. It can share the guiding work and ease social pressure, but raises issues of acceptance and depth (Zhang et al., 2026; Houde et al., 2025; Saha et al., 2025). AI research for older adults is mostly one-to-one or within the family, and community studies are mostly offline projects (Valtolina & Hu, 2021; Xing et al., 2026); few aim at meaningful participation.",ko:"AI는 구성원의 기여 촉진, 내용 이해 지원, 상호작용 중재, 운영 보조에 쓰여 왔다. 안내 업무를 나누고 사회적 부담을 덜 수 있지만 수용도와 개입 깊이의 문제도 있다(Zhang 등, 2026; Houde 등, 2025; Saha 등, 2025). 노년층 대상 AI 연구는 대체로 일대일이나 가족 내부 상호작용이며 커뮤니티 연구는 오프라인 프로젝트가 많아(Valtolina & Hu, 2021; Xing 등, 2026) 의미 있는 참여를 목표로 한 연구는 드물다."},
  bridge:{zh:"因此，本研究把 AI 看作参与过程中的支持机制。",en:"So this study treats AI as a supporting mechanism inside the participation process.",ko:"그래서 본 연구는 AI를 참여 과정 안의 지원 장치로 본다."}},
 {id:"st7",viz:"v7",short:{zh:"本研究",en:"This study",ko:"본 연구"},
  title:{zh:"本研究定位：设计支持有意义参与的 AI 介入",en:"This study: designing AI intervention that supports meaningful participation",ko:"본 연구: 의미 있는 참여를 지원하는 AI 개입 설계"},
  point:{zh:"现有研究在三个方面仍有不足：在线兴趣社区中老年人的有意义参与缺少整合的解释；在线社区中缺少面向老年人的 AI 介入方式的系统梳理；面向有意义参与的 AI 介入缺少设计方法。本研究围绕这三点，探讨如何设计 AI 介入系统，来支持老年人在在线兴趣社区中的有意义参与。",en:"Prior work still falls short in three ways: no integrated account of older adults' meaningful participation in online interest communities; no systematic map of AI intervention for older adults in online communities; and no design method for AI intervention that supports meaningful participation. This study works on these three points and asks how AI intervention systems can be designed to support older adults' meaningful participation in online interest communities.",ko:"기존 연구에는 세 가지 부족이 남아 있다. 온라인 관심사 커뮤니티에서 노년층의 의미 있는 참여에 대한 통합적 설명이 없고, 온라인 커뮤니티에서 노년층을 위한 AI 개입 방식의 체계적 정리가 없으며, 의미 있는 참여를 위한 AI 개입의 설계 방법이 없다. 본 연구는 이 세 가지를 중심으로 노년층의 의미 있는 참여를 지원하는 AI 개입 시스템을 어떻게 설계할지 묻는다."},
  bridge:null}
];

const VL={
 before:{zh:"退休前",en:"Before retirement",ko:"은퇴 전"},after:{zh:"退休后",en:"After retirement",ko:"은퇴 후"},me:{zh:"我",en:"Me",ko:"나"},
 work:{zh:"工作交往",en:"Work contacts",ko:"직장 교류"},org:{zh:"组织联系",en:"Organisations",ko:"조직 연계"},weak:{zh:"弱关系",en:"Weak ties",ko:"약한 유대"},family:{zh:"家庭",en:"Family",ko:"가족"},
 limited:{zh:"因此受限：",en:"Hence limited:",ko:"따라서 제한됨:"},info:{zh:"获取信息",en:"Information",ko:"정보 접근"},newrel:{zh:"建立新关系",en:"New relationships",ko:"새 관계"},pub:{zh:"参与公共生活",en:"Public life",ko:"공적 생활"},
 valT:{zh:"社区参与的价值",en:"What participation gives",ko:"참여가 주는 것"},v1:{zh:"接触相似兴趣与经验的人",en:"Meet people with similar interests",ko:"비슷한 관심을 가진 사람 만남"},v2:{zh:"分享知识、获得情感支持",en:"Share knowledge, gain emotional support",ko:"지식 공유, 정서적 지지"},v3:{zh:"延续社会角色与生活意义",en:"Keep a social role and meaning",ko:"사회적 역할과 삶의 의미 유지"},
 barT:{zh:"线下参与的障碍",en:"Barriers to offline participation",ko:"오프라인 참여의 장벽"},but:{zh:"但并非人人可及",en:"but not equally reachable",ko:"하지만 모두에게 열려 있지는 않음"},
 b1:{zh:"健康状况",en:"Health",ko:"건강 상태"},b2:{zh:"时间安排",en:"Time",ko:"시간"},b3:{zh:"交通条件",en:"Transport",ko:"교통"},b4:{zh:"居住距离",en:"Distance",ko:"거주 거리"},b5:{zh:"本地社区资源",en:"Local resources",ko:"지역 자원"},
 geo:{zh:"不受地理空间限制 · 围绕兴趣、经验与日常实践连接",en:"Not bound by geography · connect around interests, experience and daily practice",ko:"지리적 제약 없음 · 관심, 경험, 일상 실천을 중심으로 연결"},
 lowT:{zh:"低门槛",en:"Low threshold",ko:"낮은 문턱"},low:{zh:"浏览 · 点赞 · 收藏",en:"Browse · Like · Save",ko:"둘러보기 · 좋아요 · 저장"},midT:{zh:"互动",en:"Interaction",ko:"상호작용"},mid:{zh:"评论 · 回应他人",en:"Comment · Reply",ko:"댓글 · 응답"},highT:{zh:"主动贡献",en:"Active contribution",ko:"적극적 기여"},high:{zh:"发言 · 分享经验",en:"Post · Share experience",ko:"발언 · 경험 공유"},
 seen:{zh:"结果：中老年人的经验有机会被更广泛的群体看见",en:"Result: older adults' experience can be seen by a wider group",ko:"결과: 노년층의 경험이 더 넓은 집단에 보일 수 있음"},
 quote:{zh:"“我该说什么？我适合待在这里吗？”",en:"“What do I say? Where do I fit?”",ko:"“무슨 말을 해야 하지? 내가 여기 어울릴까?”"},
 wT:{zh:"中老年人常遇到的障碍",en:"Barriers older adults often meet",ko:"노년층이 자주 겪는 장벽"},
 j1:{zh:"进入社区",en:"Enter",ko:"진입"},j2:{zh:"理解规则与文化",en:"Understand norms",ko:"규범 이해"},j3:{zh:"表达自己",en:"Express oneself",ko:"자기 표현"},j4:{zh:"回应他人",en:"Respond",ko:"응답"},j5:{zh:"获得归属与收益",en:"Gain belonging",ko:"소속감과 이득"},
 w1:{zh:"对线上平台的使用不熟悉",en:"Unfamiliar with the platform",ko:"플랫폼 사용이 낯섦"},w2:{zh:"读不懂社区的氛围与交流习惯",en:"Hard to read the community's culture",ko:"커뮤니티 분위기와 소통 습관을 읽기 어려움"},w3:{zh:"缺乏公开表达的信心",en:"Little confidence to speak in public",ko:"공개 발언에 대한 자신감 부족"},w4:{zh:"难以把互动维持成关系",en:"Hard to turn exchanges into relationships",ko:"상호작용을 관계로 이어 가기 어려움"},w5:{zh:"看不到参与对自己的意义",en:"Unsure what participation means for them",ko:"참여가 자신에게 갖는 의미가 불분명"},
 jq:{zh:"设计问题：技术如何支持中老年人理解、进入并持续参与在线社区？",en:"Design question: how can technology help older adults understand, enter and sustain online community participation?",ko:"설계 질문: 기술은 노년층이 온라인 커뮤니티를 이해하고 진입하며 지속 참여하도록 어떻게 도울 수 있는가?"},
 cmpL:{zh:"现有解决方式",en:"Existing solutions",ko:"기존 해결 방식"},cmpR:{zh:"中老年人的实际情况",en:"Older adults' reality",ko:"노년층의 실제 상황"},
 s1l:{zh:"对情境理解不足：多基于一般社区行为与系统功能",en:"Thin grasp of the situation: built on general community behaviour and system functions",ko:"상황 이해 부족: 일반적 커뮤니티 행동과 시스템 기능에 기반"},s1r:{zh:"需要理解社区氛围、互动规范与文化语境",en:"Needs to read the atmosphere, interaction norms and cultural context",ko:"분위기, 상호작용 규범, 문화적 맥락 이해가 필요"},
 s2l:{zh:"以参与数据和学习成果为目标",en:"Aims at participation data and learning outcomes",ko:"참여 데이터와 학습 성과를 목표로 함"},s2r:{zh:"参与的意义在于归属感、尊严、自主与情感连接",en:"Meaning lies in belonging, dignity, autonomy and emotional connection",ko:"의미는 소속감, 존엄, 자율, 정서적 연결에 있음"},
 s3l:{zh:"没有意识到参与的多样性：默认统一的参与方式",en:"Blind to the diversity of participation: assumes one way to take part",ko:"참여의 다양성을 인식하지 못함: 획일적 참여 방식을 전제"},s3r:{zh:"方式、强度与动机各不相同：发言、浏览、点赞、收藏都是参与",en:"Ways, intensity and motives differ: posting, browsing, liking and saving all count",ko:"방식, 강도, 동기가 다름: 발언, 열람, 좋아요, 저장 모두 참여"},
 s4l:{zh:"停留在功能层面：降低操作难度、提升信息获取、优化内容分发",en:"Stops at function: easier operation, faster information access, better content delivery",ko:"기능 차원에 머묾: 조작 난이도 낮추기, 정보 접근, 콘텐츠 분배"},s4r:{zh:"还要找到合适的表达、重建社会身份、保持长期参与意愿",en:"Also needs fitting expression, rebuilt social identity and lasting willingness to take part",ko:"알맞은 표현, 사회적 정체성 재구성, 장기 참여 의지도 필요"},
 pT:{zh:"AI 的潜力",en:"Potential",ko:"잠재력"},gT:{zh:"针对中老年人仍有的缺口",en:"Gap for older adults",ko:"노년층에게 남은 공백"},
 p1:{zh:"感知上下文：识别社区的话题、氛围与互动",en:"Sense context: read topics, atmosphere and interaction",ko:"맥락 감지: 주제, 분위기, 상호작용 파악"},g1:{zh:"多停留在内容与行为层面，较少理解中老年人自身的处境与感受",en:"Stays at content and behaviour; little grasp of older adults' own situation and feelings",ko:"콘텐츠·행동 수준에 머물며 노년층 자신의 처지와 감정에 대한 이해가 적음"},
 p2:{zh:"预测与推荐：预测需求，推荐内容与同伴",en:"Predict and recommend: anticipate needs, suggest content and peers",ko:"예측·추천: 필요 예측, 콘텐츠·동료 추천"},g2:{zh:"依据平均化的参与模式，难以区分不同的参与方式与节奏",en:"Relies on averaged participation patterns; cannot tell different ways and paces apart",ko:"평균화된 참여 패턴에 의존해 다양한 참여 방식과 속도를 구분하기 어려움"},
 p3:{zh:"生成：生成并润色内容，降低表达门槛",en:"Generate: draft and polish content, lowering the bar to express",ko:"생성: 콘텐츠 생성·다듬기로 표현 문턱 낮춤"},g3:{zh:"需要保留本人的声音与自主，而不是替代表达",en:"Must keep the person's own voice and autonomy rather than speak for them",ko:"본인의 목소리와 자율을 지켜야 하며 대신 말해서는 안 됨"},
 p4:{zh:"适应：随用户反馈调整支持",en:"Adapt: adjust support to user feedback",ko:"적응: 사용자 피드백에 맞춰 지원 조정"},g4:{zh:"缺少对长期参与意愿与参与意义的持续支持",en:"Little sustained support for long-term willingness and meaning",ko:"장기 참여 의지와 의미를 지속적으로 지원하는 장치 부족"},
 hub:{zh:"AI 介导的支持",en:"AI-mediated support",ko:"AI 매개 지원"},hubS:{zh:"嵌入参与过程",en:"inside the participation process",ko:"참여 과정 안에서"},
 a1:{zh:"理解社区情境",en:"Understand the community context",ko:"커뮤니티 맥락 이해"},a2:{zh:"组织和表达个人经验",en:"Organise and express experience",ko:"개인 경험 정리·표현"},a3:{zh:"促进互动回应",en:"Prompt responses",ko:"상호작용·응답 촉진"},a4:{zh:"建立社会关系",en:"Build relationships",ko:"사회적 관계 형성"},a5:{zh:"获得认同感",en:"Gain recognition",ko:"인정감 획득"},a6:{zh:"形成有意义的参与体验",en:"Form a meaningful experience",ko:"의미 있는 참여 경험 형성"}
};
const L=k=>esc(T(VL[k]));
const MIP={work:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',org:'<path d="M4 21V5l8-2 8 2v16M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/>',weak:'<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M3 20c0-3 2-5 4-5M21 20c0-3-2-5-4-5M10 17h4" stroke-dasharray="2 2"/>',family:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/><path d="M12 17s-3-2-3-4a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 2-3 4-3 4z"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3-7 8-7s8 3 8 7"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',newrel:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6M17 9v6M14 12h6"/>',pub:'<path d="M3 10v4h4l8 5V5L7 10zM18 9a4 4 0 0 1 0 6"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2c0 6-8 11-8 11z"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',health:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2c0 6-8 11-8 11z"/><path d="M6 12h3l2-3 2 5 1.5-2H18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M7 20v-3M17 20v-3M8 14h.1M16 14h.1"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',pencil:'<path d="M4 20l1-5L16 4l4 4L9 19z"/>',door:'<path d="M5 21V4h10v17M3 21h18M11 12h.1"/><path d="M16 8l4 4-4 4"/>',magnifier:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',star:'<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',layers:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',users:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 15c4-1 7 1 7 5"/>',reply:'<path d="M10 7L4 12l6 5M4 12h9a7 7 0 0 1 7 7"/>',book:'<path d="M4 5h7a2 2 0 0 1 1 .3A2 2 0 0 1 13 5h7v14h-7a2 2 0 0 0-1 .3 2 2 0 0 0-1-.3H4z"/><path d="M12 5.3V19"/>'};
const MI=new Proxy({},{get:(_,k)=>()=>`<svg class="mi" viewBox="0 0 24 24" aria-hidden="true">${MIP[k]||""}</svg>`});
const IM={work:"work",org:"org",weak:"weak",family:"family",me:"me",info:"info",newrel:"newrel",pub:"pub",b1:"health",b2:"clock",b3:"bus",b4:"pin",b5:"org",a1:"magnifier",a2:"pencil",a3:"chat",a4:"link",a5:"star",a6:"heart",v1:"users",v2:"chat",v3:"heart",low:"eye",mid:"chat",high:"pencil"};
const chips=(ks,cls="")=>ks.map(k=>`<span class="chip ${cls}">${IM[k]?MI[IM[k]]():""}${L(k)}</span>`).join("");
const VZ={
 v1:()=>{const net=s=>`<div class="net"><span class="chip n-a ${s?"":"fade"}">${MI.work()}${L("work")}</span><span class="chip n-b ${s?"":"fade"}">${MI.org()}${L("org")}</span><span class="chip me">${MI.me()}${L("me")}</span><span class="chip n-c ${s?"":"fade"}">${MI.weak()}${L("weak")}</span><span class="chip n-d strong">${MI.family()}${L("family")}</span></div>`;
  return `<div class="vz two"><div class="pane"><div class="phd">${ICO.people()}<h5>${L("before")}</h5></div>${net(true)}</div><div class="arr">→</div><div class="pane"><div class="phd">${ICO.narrow()}<h5>${L("after")}</h5></div>${net(false)}<div class="out"><span class="lim">${L("limited")}</span>${chips(["info","newrel","pub"],"warn")}</div></div></div>`},
 v2:()=>`<div class="vz split"><div class="box ok"><div class="phd">${ICO.value()}<h5>${L("valT")}</h5></div><ul>${["v1","v2","v3"].map(k=>`<li>${L(k)}</li>`).join("")}</ul></div><div class="but"><b>⇢</b>${L("but")}</div><div class="box bad"><div class="phd">${ICO.retire()}<h5>${L("barT")}</h5></div><div class="chips">${chips(["b1","b2","b3","b4","b5"],"warn")}</div></div></div>`,
 v3:()=>`<div class="vz intens"><div class="top">${MI.globe()}${L("geo")}</div>
  ${[["lowT","low","56%"],["midT","mid","78%"],["highT","high","100%"]].map(r=>`<div class="lrow"><span class="lv">${L(r[0])}</span><div class="bar" style="width:${r[2]}">${MI[IM[r[1]]]()}${L(r[1])}</div></div>`).join("")}
  <div class="foot">${L("seen")}</div></div>`,
 v4:()=>`<div class="vz"><div class="quote ibox">${ICO.percept()}<span>${L("quote")}</span></div><h5>${L("wT")}</h5><div class="journey">${[[1,"door"],[2,"magnifier"],[3,"chat"],[4,"reply"],[5,"heart"]].map(([i,ic])=>`<div class="js"><div class="stp"><b>${i}</b>${MI[ic]()}${L("j"+i)}</div><div class="dn">▼</div><div class="wb">${L("w"+i)}</div></div>`).join("")}</div><div class="jq">${L("jq")}</div></div>`,
 v5:()=>`<div class="vz"><div class="cmp head"><span>${L("cmpL")}</span><span></span><span>${L("cmpR")}</span></div>${[[1,"magnifier"],[2,"target"],[3,"users"],[4,"layers"]].map(([i,ic])=>`<div class="cmp"><div class="box bad li-i">${MI[ic]()}<span>${L("s"+i+"l")}</span></div><span class="arr">≠</span><div class="box ok li-i">${MI[ic]()}<span>${L("s"+i+"r")}</span></div></div>`).join("")}</div>`,
 v6:()=>`<div class="vz"><div class="cmp head"><span>${L("pT")}</span><span></span><span>${L("gT")}</span></div>${[[1,"percept"],[2,"understand"],[3,"gen"],[4,"build"]].map(([i,ic])=>`<div class="cmp"><div class="box ok ibox">${ICO[ic]()}<span>${L("p"+i)}</span></div><span class="arr">→</span><div class="box bad">${L("g"+i)}</div></div>`).join("")}</div>`,
 v7:()=>`<div class="vz radial"><div class="side">${chips(["a1","a2","a3"])}</div><div class="hub"><div>${L("hub")}<small>${L("hubS")}</small></div></div><div class="side">${chips(["a4","a5","a6"])}</div></div>`
};
function rqFigHTML(){
  const t=(zh,en,ko)=>esc(T(D(zh,en,ko)));
  const fo=(x,y,w,h,cls,inner)=>`<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="rqf ${cls}">${inner}</div></foreignObject>`;
  const ar=`<path d="M340 360 Q900 -10 1460 360" fill="none" stroke="#746c7e" stroke-width="4" marker-start="url(#rqa)" marker-end="url(#rqa)"/>`;
  const svg=`<svg viewBox="0 0 1800 840" role="img" aria-label="${t("图 1.1","Figure 1.1","그림 1.1")}">
<defs><marker id="rqa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#746c7e"/></marker></defs>
<rect x="60" y="70" width="1680" height="740" rx="40" fill="#f4f2f8" stroke="#725090" stroke-width="3" stroke-dasharray="14 10"/>
<rect x="150" y="12" width="1500" height="116" rx="34" fill="#fff" stroke="#725090" stroke-width="2"/>
${fo(150,12,1500,116,"tt",`<b>${t("研究问题 3 · 设计方法","Research question 3 · Design method","연구 질문 3 · 설계 방법")}</b><span>${t("指导设计者依据对老年人及其社区的理解，确定 AI 的介入角色与形式","Guide designers to decide the role and form of AI intervention from an understanding of older adults and their communities","노년층과 그 커뮤니티에 대한 이해를 바탕으로 AI 개입의 역할과 형태를 정하도록 설계자를 안내")}</span>`)}
${ar}
<rect x="690" y="160" width="420" height="110" rx="16" fill="#fff" stroke="#725090" stroke-width="2"/>
${fo(690,160,420,110,"bx",`<b>${t("研究问题 1 · 参与","Research question 1 · Participation","연구 질문 1 · 참여")}</b><span>${t("体验、实践与影响因素","Experience, practice and shaping factors","경험, 실천, 영향 요인")}</span>`)}
<rect x="140" y="360" width="340" height="250" rx="26" fill="#fcf0e5" stroke="#725090" stroke-width="4"/>
${fo(140,360,340,250,"nd",`<b>${t("老年人","Older adults","노년층")}</b><span>${t("退休后的成员","Members after retirement","은퇴 후의 구성원")}</span>`)}
<rect x="1320" y="360" width="340" height="250" rx="26" fill="#fcf0e5" stroke="#725090" stroke-width="4"/>
${fo(1320,360,340,250,"nd",`<b>${t("在线兴趣社区","Online interest communities","온라인 관심사 커뮤니티")}</b><span>${t("同步 · 异步社区","Synchronous · asynchronous","동기 · 비동기 커뮤니티")}</span>`)}
<rect x="690" y="350" width="420" height="270" rx="30" fill="#725090" stroke="#432961" stroke-width="5"/>
${fo(690,350,420,270,"nd ai",`<b>${t("AI 介入","AI intervention","AI 개입")}</b><span>${t("组织 · 引导 · 调解","Organise · guide · mediate","조직 · 안내 · 중재")}</span>`)}
<line x1="482" y1="485" x2="688" y2="485" stroke="#746c7e" stroke-width="4" marker-start="url(#rqa)" marker-end="url(#rqa)"/>
<line x1="1112" y1="485" x2="1318" y2="485" stroke="#746c7e" stroke-width="4" marker-start="url(#rqa)" marker-end="url(#rqa)"/>
${fo(486,372,198,104,"lb",`<span>${t("支持老年人的有意义参与","Supports older adults' meaningful participation","노년층의 의미 있는 참여를 지원")}</span>`)}
${fo(1116,372,198,104,"lb",`<span>${t("促进成员互动与社区运转","Promotes member interaction and community running","구성원 상호작용과 커뮤니티 운영을 촉진")}</span>`)}
<rect x="640" y="660" width="520" height="110" rx="16" fill="#fff" stroke="#725090" stroke-width="3"/>
${fo(640,660,520,110,"bx",`<b>${t("研究问题 2 · 设计空间","Research question 2 · Design space","연구 질문 2 · 설계 공간")}</b><span>${t("角色、环节、时机、形式、程度","Role, stage, timing, form, degree","역할, 단계, 시점, 형태, 정도")}</span>`)}
<line x1="900" y1="620" x2="900" y2="658" stroke="#725090" stroke-width="3"/>
</svg>`;
  return `<figure class="rqfig" id="rq-figure"><div class="rqscroll">${svg}</div><figcaption>${t("图 1.1　老年人、AI 与在线兴趣社区的关系及研究问题","Figure 1.1  Older adults, AI and online interest communities, and the research questions","그림 1.1　노년층, AI, 온라인 관심사 커뮤니티의 관계와 연구 질문")}</figcaption></figure>`;
}
function storyHTML(){
  return `<h3 class="sech" id="c1bg"><b>1.1</b>${esc(T(D("研究背景","Background","연구 배경")))}</h3>`+STORY.map((s,i)=>`<section class="step" id="${s.id}"><div class="rail"><b></b></div><div class="sc"><h3>${esc(T(s.title))}</h3>
    <div class="srow ${s.img?"":"nofig"}"><p>${esc(T(s.point))}</p>${s.img?`<figure class="cartoon"><img src="${s.img}" alt="" loading="lazy"></figure>`:""}</div>
    ${VZ[s.viz]()}${s.bridge?`<div class="bridge">↓ ${esc(T(s.bridge))}</div>`:""}</div></section>`).join("")+
  `<h3 class="sech" id="c1rq"><b>1.2</b>${esc(T(D("研究问题","Research questions","연구 질문")))}</h3><p class="lead2">${esc(T(UI.rqFromStory))}</p>${rqFigHTML()}<div class="rqs">${DATA.rqs.map(r=>`<div class="rq" id="${r.id.toLowerCase()}"><b>${r.id}</b><span><strong>${esc(T(r.name))}</strong> · ${esc(T(r.text))}</span></div>`).join("")}</div>`;
}
/* ============ Ch.2 文献综述：框架与内容（src: ok 已据你的论文填充 / part 部分填充 / todo 待补文献）============ */
const LIT=[
 {id:"p21",no:"2.1",rq:"RQ1",st:"ok",
  title:{zh:"在线社区参与的理论基础与演进",en:"Online community participation: foundations and evolution",ko:"온라인 커뮤니티 참여의 이론적 기반과 전개"},
  kw:{zh:["在线社区","参与","老年人","有意义的参与"],en:["Online community","Participation","Older adults","Meaningful participation"],ko:["온라인 커뮤니티","참여","노년층","의미 있는 참여"]},
  role:{zh:"回答“参与是什么、老年人为什么参与”，为 Ch.3 的参与框架打底",en:"What participation is and why older adults take part; groundwork for the Ch.3 framework",ko:"참여란 무엇이고 노년층은 왜 참여하는가; 3장 프레임워크의 기반"},
  subs:[
   {id:"s211",src:["s7"],no:"2.1.1",viz:"v211",title:{zh:"在线社区的概念与形态",en:"Concept and forms of online communities",ko:"온라인 커뮤니티의 개념과 형태"},
    claim:{zh:"在线社区是借助计算机中介交流、围绕共同兴趣或目的聚集起来的群体，不同于以既有强关系为基础的社交网络平台。",en:"An online community is a group that gathers around a shared interest or purpose through computer-mediated communication, unlike social networking platforms built on existing strong ties.",ko:"온라인 커뮤니티는 컴퓨터 매개 소통을 통해 공통의 관심사나 목적을 중심으로 모인 집단으로, 기존의 강한 관계를 기반으로 한 소셜 네트워크 플랫폼과 다르다."},
    pts:[{zh:"Rheingold（1994）把在线社区定义为：人们通过计算机中介交流，交换话语、想法与关系，成员不必面对面见面。",en:"Rheingold (1994) defines online communities as people exchanging words, ideas and relationships through computer-mediated communication, without having to meet face to face.",ko:"Rheingold(1994)는 온라인 커뮤니티를 사람들이 컴퓨터 매개 소통으로 말과 생각, 관계를 주고받는 곳으로 정의하며, 구성원이 얼굴을 마주할 필요는 없다."},{zh:"在线社区围绕共同兴趣或目的，把最初互不相识的人聚在一起；认同型信任与人际觉察，使脆弱的关系逐步变成有凝聚力的网络（Hsu et al., 2007; McCarthy et al., 2009）。",en:"Communities bring together people who initially do not know each other around a shared interest or purpose; identification-based trust and interpersonal awareness gradually turn fragile ties into a cohesive network (Hsu et al., 2007; McCarthy et al., 2009).",ko:"커뮤니티는 서로 모르던 사람들을 공통의 관심이나 목적으로 모으고, 동일시 기반 신뢰와 대인 인식이 약한 관계를 응집력 있는 네트워크로 바꾼다(Hsu et al., 2007; McCarthy et al., 2009)."},{zh:"兴趣社区可以看作数字化的“第三空间”，把个人的爱好变成共享的体验（McCarthy et al., 2009; Minahan & Cox, 2007）。",en:"Interest communities can be seen as digital “third places” that turn personal hobbies into shared experiences (McCarthy et al., 2009; Minahan & Cox, 2007).",ko:"관심사 커뮤니티는 개인의 취미를 공유된 경험으로 바꾸는 디지털 ‘제3의 공간’으로 볼 수 있다(McCarthy et al., 2009; Minahan & Cox, 2007)."},{zh:"异步形态：论坛、社交媒体群组，以及中国常见的微信群聊（Zhou & DiSalvo, 2020）。成员不必同时在线，可以随时阅读和回复，留言留存可回看，也因此允许只看不说的潜水。",en:"Asynchronous forms: forums, social media groups, and the WeChat group chats common in China (Zhou & DiSalvo, 2020). Members need not be online at the same time; they can read and reply whenever they like, and messages stay available, which also allows lurking.",ko:"비동기 형태: 포럼, 소셜 미디어 그룹, 중국에서 흔한 위챗 그룹 채팅(Zhou & DiSalvo, 2020). 구성원이 동시에 접속할 필요 없이 언제든 읽고 답할 수 있고 대화가 남아 다시 볼 수 있어, 보기만 하는 잠수 참여도 가능하다."},{zh:"同步形态：成员同一时间在场、实时交流，例如疫情期间的 Zoom 兴趣小组与在线讲座（Zhao et al., 2022）。视频会议只有一条音频通道，同一时刻只有一人能说话，非语言线索较少，开摄像头还会带来自我意识、疲劳与隐私负担（本人系统综述 ⑦）。",en:"Synchronous forms: members are present at the same time and talk in real time, such as Zoom interest groups and online lectures during the pandemic (Zhao et al., 2022). Videoconferencing has a single audio channel, so only one person can speak at a time, nonverbal cues are limited, and turning on the camera adds self-consciousness, fatigue and privacy burdens (my systematic review ⑦).",ko:"동기 형태: 구성원이 같은 시간에 모여 실시간으로 소통하며, 팬데믹 기간의 Zoom 취미 모임과 온라인 강연이 그 예다(Zhao et al., 2022). 화상회의는 오디오 채널이 하나라 한 번에 한 사람만 말할 수 있고 비언어적 단서가 적으며, 카메라를 켜면 자의식, 피로, 사생활 부담이 생긴다(본인의 체계적 문헌고찰 ⑦)."}],
    todo:{zh:"补：同步与异步社区的比较表（参与方式、线索、潜水的可能）；Preece（2000）“人、目的、政策、软件”的引用，对应 3.1.1。",en:"To add: a comparison table of synchronous and asynchronous communities (ways of participating, cues, room for lurking); the Preece (2000) “people, purpose, policies, software” citation, matching 3.1.1.",ko:"보완: 동기·비동기 커뮤니티 비교표(참여 방식, 단서, 잠수 가능성); Preece(2000)의 ‘사람, 목적, 정책, 소프트웨어’ 인용, 3.1.1과 대응."}},
   {id:"s212",no:"2.1.2",viz:"v212",todo:{zh:"补：同步场景（视频会议社群）中的角色与参与模式。",en:"To add: roles and participation patterns in synchronous settings (videoconference communities).",ko:"보완: 동기 환경(화상회의 커뮤니티)에서의 역할과 참여 양상."},title:{zh:"参与的角色与模式",en:"Participation roles and patterns",ko:"참여의 역할과 양상"},
    claim:{zh:"参与并不均匀：成员从潜水者到 leader 角色各异，被动参与本身也是一种有价值的参与。",en:"Participation is uneven: members range from lurkers to leaders, and passive participation is itself a valuable form of participation.",ko:"참여는 고르지 않다. 구성원은 잠수자부터 리더까지 다양하며, 수동적 참여 자체도 가치 있는 참여다."},
    pts:[{zh:"研究区分潜水者（lurker）、contributor、collaborator 和 leader 等角色（Preece & Shneiderman, 2009; Hwang & Foote, 2021; Nimrod, 2011）；成员可能沿“从读者到领导者”的轨迹成长（Preece & Shneiderman, 2009），或经由合法的边缘性参与从边缘走向中心（Lave & Wenger, 1991; Choi & Hur, 2023）。",en:"Studies distinguish roles such as lurker, contributor, collaborator and leader (Preece & Shneiderman, 2009; Hwang & Foote, 2021; Nimrod, 2011); members may grow along a “reader-to-leader” path (Preece & Shneiderman, 2009), or move from the periphery to the centre through legitimate peripheral participation (Lave & Wenger, 1991; Choi & Hur, 2023).",ko:"연구들은 잠수자(lurker), contributor, collaborator, leader 등의 역할을 구분하며(Preece & Shneiderman, 2009; Hwang & Foote, 2021; Nimrod, 2011), 구성원은 ‘독자에서 리더로’의 경로를 따라 성장하거나(Preece & Shneiderman, 2009) 정당한 주변적 참여를 통해 주변에서 중심으로 이동한다(Lave & Wenger, 1991; Choi & Hur, 2023)."},{zh:"潜水有多种原因（Nonnecke & Preece, 2000; Preece et al., 2004）；阅读本身可以是参与（Antin & Cheshire, 2010），被动参与包含从只读到点赞、表情的连续谱（Li & Waycott, 2023; Tang et al., 2023）。",en:"Lurking has many causes (Nonnecke & Preece, 2000; Preece et al., 2004); reading can itself be participation (Antin & Cheshire, 2010), and passive participation spans a continuum from reading only to likes and emoji (Li & Waycott, 2023; Tang et al., 2023).",ko:"잠수에는 여러 이유가 있고(Nonnecke & Preece, 2000; Preece et al., 2004), 읽기 자체가 참여일 수 있으며(Antin & Cheshire, 2010), 수동적 참여는 읽기만 하는 것부터 좋아요·이모티콘까지 이어지는 연속선이다(Li & Waycott, 2023; Tang et al., 2023)."},{zh:"参与高度不均衡：少数活跃成员主导讨论，可能边缘化安静成员和新人（Nonnecke & Preece, 2000; Panciera et al., 2009），削弱包容性（Nimrod, 2011）。",en:"Participation is highly unbalanced: a few active members dominate discussion and may marginalise quiet members and newcomers (Nonnecke & Preece, 2000; Panciera et al., 2009), weakening inclusiveness (Nimrod, 2011).",ko:"참여는 매우 불균형하다. 소수의 활발한 구성원이 토론을 주도하여 조용한 구성원과 신입을 소외시키고(Nonnecke & Preece, 2000; Panciera et al., 2009) 포용성을 약화시킬 수 있다(Nimrod, 2011)."},{zh:"依赖少数核心成员带来结构脆弱：核心成员离开会损害群体稳定和信息流动（Patil et al., 2013）；紧密子群还会带来信息冗余，削弱弱关系的益处（Burke et al., 2010; Granovetter, 1973）。",en:"Reliance on a few core members makes the structure fragile: when they leave, group stability and information flow suffer (Patil et al., 2013); tight subgroups also create redundant information and weaken the benefits of weak ties (Burke et al., 2010; Granovetter, 1973).",ko:"소수 핵심 구성원에 의존하면 구조가 취약해진다. 핵심 구성원이 떠나면 집단의 안정성과 정보 흐름이 손상되고(Patil et al., 2013), 긴밀한 하위집단은 정보 중복을 낳아 약한 관계의 이점을 줄인다(Burke et al., 2010; Granovetter, 1973)."},{zh:"常被引用的“90-9-1”分布（Van Mierlo, 2014; Antin & Cheshire, 2010）。",en:"The often-cited “90-9-1” distribution (Van Mierlo, 2014; Antin & Cheshire, 2010).",ko:"자주 인용되는 ‘90-9-1’ 분포(Van Mierlo, 2014; Antin & Cheshire, 2010)."}]},
   {id:"s213",no:"2.1.3",viz:"v213",title:{zh:"老年人为什么参与：动机、价值与身份",en:"Why older adults take part: motives, value and identity",ko:"노년층은 왜 참여하는가: 동기, 가치, 정체성"},
    claim:{zh:"退休带来社会关系收缩与身份转换，在线社区为老年人提供获得支持、归属和意义的新途径，兴趣是重要的驱动。",en:"Retirement brings narrower social ties and a shift in identity; online communities give older adults a new route to support, belonging and meaning, with interest as a key driver.",ko:"은퇴는 사회적 관계의 축소와 정체성의 전환을 가져오고, 온라인 커뮤니티는 노년층에게 지지와 소속감, 의미를 얻는 새로운 경로를 제공하며 관심사가 중요한 동기가 된다."},
    pts:[{zh:"退休意味着职业身份中断，可能带来迷茫（Brewer & Piper, 2016; Skerrett et al., 2022; Smith, 2016）；爱好与兴趣帮助人在转变期保持身份的连续性（Kroger & Adair, 2008; Zhao et al., 2024）。",en:"Retirement interrupts occupational identity and can bring disorientation (Brewer & Piper, 2016; Skerrett et al., 2022; Smith, 2016); hobbies and interests help people keep a sense of continuity through the transition (Kroger & Adair, 2008; Zhao et al., 2024).",ko:"은퇴는 직업적 정체성을 중단시켜 혼란을 줄 수 있고(Brewer & Piper, 2016; Skerrett et al., 2022; Smith, 2016), 취미와 관심사는 전환기에 정체성의 연속성을 유지하도록 돕는다(Kroger & Adair, 2008; Zhao et al., 2024)."},{zh:"追求兴趣与有目的的活动与意义感相联系（Owen et al., 2022; Zhao et al., 2023）；创作类实践支持能动性与自我表达（Kalma et al., 2020; Waycott et al., 2013）。",en:"Pursuing interests and purposeful activities is linked to a sense of meaning (Owen et al., 2022; Zhao et al., 2023); creative practice supports agency and self-expression (Kalma et al., 2020; Waycott et al., 2013).",ko:"관심사와 목적 있는 활동의 추구는 의미감과 연결되며(Owen et al., 2022; Zhao et al., 2023), 창작 활동은 주체성과 자기표현을 뒷받침한다(Kalma et al., 2020; Waycott et al., 2013)."},{zh:"中老年人加入在线社区的动机多样：寻求社会支持、休闲、重新获得归属感（Fuss et al., 2021; Harley et al., 2016; Morrison, 2019; Nimrod, 2013, 2014; Qian et al., 2024）。",en:"Middle-aged and older adults join online communities for varied reasons: seeking social support, leisure, and a renewed sense of belonging (Fuss et al., 2021; Harley et al., 2016; Morrison, 2019; Nimrod, 2013, 2014; Qian et al., 2024).",ko:"중장년·노년층이 온라인 커뮤니티에 참여하는 동기는 다양하다. 사회적 지지, 여가, 소속감의 회복 등이다(Fuss et al., 2021; Harley et al., 2016; Morrison, 2019; Nimrod, 2013, 2014; Qian et al., 2024)."},{zh:"在线社区帮助突破线下的地理与资源限制，结识同好、缓解孤独（Diao et al., 2023; Tang et al., 2023; Kim & Katagiri, 2023）。",en:"Online communities help overcome offline limits of geography and resources, meet like-minded people and ease loneliness (Diao et al., 2023; Tang et al., 2023; Kim & Katagiri, 2023).",ko:"온라인 커뮤니티는 오프라인의 지리적·자원적 제약을 넘어 뜻이 맞는 사람을 만나고 외로움을 덜도록 돕는다(Diao et al., 2023; Tang et al., 2023; Kim & Katagiri, 2023)."},{zh:"信息通信技术扩展了知识分享，如老年人博客写作（Brewer & Piper, 2016）；兴趣也促使老年人更深入地学习和使用技术（Beh et al., 2015, 2016）。",en:"Information and communication technologies extend knowledge sharing, such as older adults' blogging (Brewer & Piper, 2016); interest also leads older adults to learn and use technology more deeply (Beh et al., 2015, 2016).",ko:"정보통신기술은 노년층의 블로그 글쓰기처럼 지식 공유를 넓히며(Brewer & Piper, 2016), 관심사는 노년층이 기술을 더 깊이 배우고 쓰도록 이끈다(Beh et al., 2015, 2016)."}],
    todo:{zh:"补：国内中老年人在微信群、短视频社区参与的研究（国内研究现状）；老年人学习与再社会化相关文献。",en:"To add: studies of Chinese middle-aged and older adults in WeChat groups and short-video communities (domestic research); literature on older adults' learning and re-socialisation.",ko:"보완: 중국 중장년·노년층의 위챗 그룹과 숏폼 커뮤니티 참여 연구(국내 연구 현황); 노년층의 학습과 재사회화 관련 문헌."}},
   {id:"s214",no:"2.1.4",viz:"v214",title:{zh:"从“参与行为”到“有意义的参与”",en:"From participation behaviour to meaningful participation",ko:"참여 행동에서 의미 있는 참여로"},
    claim:{zh:"以发帖数、活跃度衡量参与，会忽略隐性参与以及情感与关系价值，需要转向对参与质量与意义的关注。",en:"Measuring participation by post counts and activity overlooks implicit participation and emotional and relational value; attention needs to shift to the quality and meaning of participation.",ko:"게시글 수와 활동량으로 참여를 재면 암묵적 참여와 정서적·관계적 가치를 놓치므로, 참여의 질과 의미로 관심을 옮겨야 한다."},
    pts:[{zh:"“意义”指对目的与价值的认知和情感评价，与目标导向的活动相联系（Owen et al., 2022; Zhao et al., 2023）。",en:"“Meaning” refers to the cognitive and emotional appraisal of purpose and value, tied to goal-directed activity (Owen et al., 2022; Zhao et al., 2023).",ko:"‘의미’는 목적과 가치에 대한 인지적·정서적 평가를 뜻하며 목표 지향적 활동과 연결된다(Owen et al., 2022; Zhao et al., 2023)."},{zh:"常见做法是用用户数、每日发帖和评论数衡量社区成功（Cunha et al., 2019; Hwang & Foote, 2021），网络分析指标也沿用同样思路（Gkikas & Theodoridis, 2024）。",en:"A common practice is to judge community success by user numbers and daily posts and comments (Cunha et al., 2019; Hwang & Foote, 2021), and network-analysis metrics follow the same logic (Gkikas & Theodoridis, 2024).",ko:"흔한 방식은 사용자 수와 일일 게시글·댓글 수로 커뮤니티의 성공을 측정하는 것이며(Cunha et al., 2019; Hwang & Foote, 2021), 네트워크 분석 지표도 같은 논리를 따른다(Gkikas & Theodoridis, 2024)."},{zh:"这类指标偏重可见痕迹，忽略以隐性方式贡献的成员，对社区动态的理解并不完整。",en:"Such metrics favour visible traces and ignore members who contribute implicitly, so the picture of community dynamics is incomplete.",ko:"이런 지표는 눈에 보이는 흔적에 치우쳐 암묵적으로 기여하는 구성원을 놓치므로 커뮤니티 역학에 대한 이해가 불완전하다."},{zh:"对中老年人而言，参与常围绕兴趣本身展开，更看重实用学习与情感连接，而不是展示性的指标（Li & Waycott, 2023; Nimrod, 2014）。",en:"For middle-aged and older adults, participation often centres on the interest itself and values practical learning and emotional connection over showy metrics (Li & Waycott, 2023; Nimrod, 2014).",ko:"중장년·노년층의 참여는 흔히 관심사 자체를 중심으로 이루어지며, 보여주기식 지표보다 실용적 학습과 정서적 연결을 중시한다(Li & Waycott, 2023; Nimrod, 2014)."}],
    todo:{zh:"补：“有意义的参与”的维度（归属、表达、关系、尊严与自主、持续连接）的文献，关键概念，优先。",en:"To add: literature on the dimensions of “meaningful participation” (belonging, expression, relationships, dignity and autonomy, continued connection); a key concept, high priority.",ko:"보완: ‘의미 있는 참여’의 차원(소속감, 표현, 관계, 존엄과 자율, 지속적 연결)에 관한 문헌. 핵심 개념으로 우선순위 높음."}},
   {id:"s215",no:"2.1.5",title:{zh:"小结",en:"Summary",ko:"소결"},
    claim:{zh:"现有研究已描绘在线社区的角色与不均衡、老年人的动机与价值，也开始质疑活跃度指标；但多数是对既有平台的观察，较少把“有意义的参与”当作设计目标。",en:"Existing research has described roles and imbalance in online communities, older adults' motives and values, and has begun to question activity metrics; but most of it observes existing platforms and rarely treats “meaningful participation” as a design goal.",ko:"기존 연구는 온라인 커뮤니티의 역할과 불균형, 노년층의 동기와 가치를 밝히고 활동량 지표에 의문을 제기하기 시작했지만, 대부분 기존 플랫폼의 관찰에 그치며 ‘의미 있는 참여’를 설계 목표로 삼은 경우는 드물다."},pts:[]}
  ]},
 {id:"p22",no:"2.2",rq:"RQ1 · RQ2",st:"part",
  title:{zh:"影响老年人在线社区参与的因素",en:"Factors shaping older adults' online community participation",ko:"노년층의 온라인 커뮤니티 참여에 영향을 주는 요인"},
  kw:{zh:["影响因素","社区实践","协助","技术","AI"],en:["Factors","Community practice","Facilitation","Technology","AI"],ko:["요인","커뮤니티 실천","촉진","기술","AI"]},
  role:{zh:"回答“哪些因素塑造参与”，并把技术（含 AI）放进因素里，引出设计机会",en:"Which factors shape participation; technology, including AI, is one of them, which opens design opportunities",ko:"어떤 요인이 참여를 형성하는가; 기술(AI 포함)을 요인으로 보아 설계 기회로 연결"},
  lens:"备注：这四类是综合已有的四个要素（人、社区实践、协助方式、数字平台）整理的分析视角，不是现成理论；写作时注明为“本文采用的分析视角”，并逐类用文献支撑。",
  lensChips:{zh:["个人","关系","社区实践与协助","平台与技术"],en:["Personal","Relational","Community practice & facilitation","Platform & technology"],ko:["개인","관계","커뮤니티 실천·촉진","플랫폼·기술"]},
  subs:[
   {id:"s221",no:"2.2.1",title:{zh:"个人因素",en:"Personal factors",ko:"개인 요인"},
    claim:"个人的处境、兴趣、动机与自我评价影响是否参与、如何参与。",
    pts:["退休后的身份转变与目标感：失去职业角色后的迷茫，促使人寻找新的目的与自我价值（Brewer & Piper, 2016; Smith, 2016）。","兴趣与内在动机：兴趣推动老年人学习并使用技术（Beh et al., 2015, 2016），参与动机多种多样（Nimrod, 2013, 2014; Harley et al., 2016）。","个人偏好不同：有人更愿意安静阅读，有人更愿意分享（Hwang & Foote, 2021; Preece et al., 2004）。"],
    todo:"补：数字素养与技术信心、健康与行动限制等因素的文献。"},
   {id:"s222",no:"2.2.2",title:{zh:"关系因素",en:"Relational factors",ko:"관계 요인"},
    claim:"成员之间的信任、情感表达与支持关系，决定参与是否安全、是否值得。",
    pts:["关系收缩与新的弱关系：在线社区帮助形成新的社会联系、缓解孤独（Kim & Katagiri, 2023; Burke et al., 2010; Granovetter, 1973）。","认同型信任与人际觉察，使陌生人逐步形成有凝聚力的网络（Hsu et al., 2007; McCarthy et al., 2009）。","纯文字环境缺少非语言线索，需要明确表达支持与情感（Kim et al., 2019）；情感支持的质量影响建议的接受（MacGeorge et al., 2017）。","与年轻家人的互动：技术求助可成为联结的契机（Tang et al., 2023）。","在不熟悉的人群中表达存在社交风险，沉默并不总是自愿的（Newman et al., 2011; Preece et al., 2004）。"]},
   {id:"s223",no:"2.2.3",title:{zh:"社区实践与协助因素",en:"Community practice and facilitation",ko:"커뮤니티 실천과 촉진 요인"},
    claim:"社区的规范、组织方式与协助者的作用，决定参与能否被启动、深化和维持。",
    pts:["参与不均衡、核心成员主导与结构脆弱（Nonnecke & Preece, 2000; Panciera et al., 2009; Patil et al., 2013）。","协助者主动管理社区规范，有助于营造安全的环境（Kraut et al., 2011）。","协助与脚手架：专家帮助新人，可降低焦虑、提升动机（Johri & Yang, 2017）；面向老年人的社区项目中的包容性设计（Xing et al., 2024）。","社区流失率高，难以维持长期承诺（Farzan et al., 2011）。"],
    todo:"补：面向中老年人的线上协助（facilitation）研究，现有多为线下场景（Xing et al., 2024）。"},
   {id:"s224",src:["s7"],upd:"2026-12-20",no:"2.2.4",viz:"v224",title:{zh:"平台与技术因素（含 AI）",en:"Platform and technology factors (incl. AI)",ko:"플랫폼·기술 요인 (AI 포함)"},
    claim:"平台形态与技术支持影响老年人如何表达、如何被看见；AI 是最新一层，既有潜力也有缺口。",
    pts:[{zh:"AI 介入同步视频交流（系统综述 ⑦，47 篇）的目的分三类：在场与参与、会议促进、理解与反思；界面形态有自我呈现、代理、信息展示、自适应界面、环境式五类；技术从规则式、感知式到生成式；AI 与参与者的关系从分析工具到独立参与者，自主性逐级升高。",en:"AI interventions in synchronous video communication (systematic review ⑦, 47 papers) aim at presence and participation, meeting facilitation, or understanding and reflection; interfaces are self-representation, agent, information display, adaptive interface and ambient; technology runs from rule-based to perception-based to generative; AI–participant relationships run from analytics tools to independent participants, with rising autonomy.",ko:"동기 화상 소통에서의 AI 개입(체계적 고찰 ⑦, 47편)은 존재감·참여, 회의 촉진, 이해·성찰을 목표로 하며, 인터페이스는 자기표현, 에이전트, 정보 표시, 적응형, 환경형; 기술은 규칙 기반·인식 기반·생성형; AI와 참여자의 관계는 분석 도구에서 독립 참여자까지 자율성이 높아진다."},
      {zh:"潜力：减轻被看见的负担，打开更多参与渠道，让注意力与在场可见，提升理解与表现；证据偏重自评与访谈，只有 7 篇测了任务表现。",en:"Potential: easing the burden of being seen, opening channels for participation, making attention and presence visible, better understanding and performance; evidence leans on self-report and interviews, with only 7 papers testing task performance.",ko:"잠재력: 보이는 부담 완화, 참여 통로 확대, 주의·존재감 가시화, 이해·수행 향상; 증거는 자기보고·인터뷰 위주이며 과제 수행 검증은 7편뿐."},
      {zh:"缺口与张力：追踪与情绪识别不准；输出延迟、泛泛或不合时宜；被监视感、不均匀的聚光与隐私；AI 作为独立参与者时影响难以察觉、控制成本高、责任不清；四对张力：可见 ↔ 被监视、部分参与 ↔ 工作边界、引导 ↔ 独立判断、便利 ↔ 理解（系统综述 ⑦）。",en:"Gaps and tensions: inaccurate tracking and emotion recognition; late, generic or ill-timed output; feeling watched, uneven spotlight and privacy; when AI acts as an independent participant its influence is hard to notice, control is costly and responsibility unclear; four tensions: visibility vs feeling watched, partial participation vs work boundaries, guidance vs independent judgement, convenience vs understanding (systematic review ⑦).",ko:"한계와 긴장: 추적·감정 인식의 부정확; 지연되거나 일반적이거나 시의적절하지 않은 출력; 감시받는 느낌, 불균등한 스포트라이트, 프라이버시; AI가 독립 참여자일 때 영향력을 알아차리기 어렵고 통제 비용이 크며 책임이 불분명; 네 가지 긴장: 가시성 ↔ 감시, 부분 참여 ↔ 업무 경계, 안내 ↔ 독립적 판단, 편의 ↔ 이해(체계적 고찰 ⑦)."},
      
      {para:1,zh:"益处与缺口按四类结果对应（系统综述 ⑦）：减轻被看见的负担（化身与面部滤镜；缺口：追踪错误、难读他人情绪、自我关注）；打开更多参与渠道（互动转录、虚拟机器人主持；缺口：话多但学习没有提高、延迟输出打断轮次、AI 难以拒绝）；让注意力与在场可见（空间布局、聚光；缺口：感到被监视、聚光不均匀）；提升理解与表现（实时转录、对话地图；缺口：文字过载、泛泛或不合时宜的输出）。",en:"Benefits and shortfalls by the four outcomes (systematic review ⑦): easing the burden of being seen (avatars and face filters; shortfalls: tracking errors, hard to read others' emotions, self-focus); opening channels for participation (interactive transcripts, virtual robot facilitators; shortfalls: more talk without learning gains, late output disrupting turns, agents hard to refuse); making attention and presence visible (spatial layouts, spotlights; shortfalls: feeling watched, uneven spotlight); better understanding and performance (live transcription, dialogue maps; shortfalls: text overload, generic or ill-timed output).",ko:"네 가지 결과별 이점과 한계(체계적 고찰 ⑦): 보이는 부담 완화(아바타·얼굴 필터; 한계: 추적 오류, 타인 감정 읽기 어려움, 자기 집중); 참여 통로 확대(상호작용 전사, 가상 로봇 진행자; 한계: 말은 늘지만 학습 향상 없음, 지연 출력이 순서를 방해, AI를 거절하기 어려움); 주의·존재감 가시화(공간 배치, 스포트라이트; 한계: 감시받는 느낌, 불균등한 스포트라이트); 이해·수행 향상(실시간 전사, 대화 지도; 한계: 텍스트 과부하, 일반적이거나 시의적절하지 않은 출력)."},
      {para:1,zh:"缺口分两类：技术限制（识别范围、感知准确度、处理速度）与使用中的限制（参与者体验到或预见到 AI 介入时的问题）；两类会重叠，技术错误被参与者注意到时就成了使用中的限制；综述 ⑦ 重点写后一类。",en:"Shortfalls fall into two types: technical limitations (recognition range, sensing accuracy, processing speed) and in-use limitations (problems participants experienced or anticipated when AI intervened); the two overlap, since a technical error becomes an in-use limitation once participants notice it; review ⑦ focuses on the latter.",ko:"한계는 두 유형: 기술적 한계(인식 범위, 감지 정확도, 처리 속도)와 사용 중 한계(AI 개입 시 참여자가 겪거나 예상한 문제); 기술 오류도 참여자가 알아차리면 사용 중 한계가 되므로 둘은 겹치며, 고찰 ⑦은 후자에 초점."},
      {para:1,zh:"AI 中介沟通指 AI 在人与人之间修改、扩充或生成信息（Hancock et al., 2020）；智能回复能提高沟通者之间的信任，沟通失败时人们把部分责任归给 AI（Hohenstein & Jung, 2020）。",en:"AI-mediated communication means AI modifying, augmenting or generating messages between people (Hancock et al., 2020); smart replies raised trust between communicators, and when a conversation failed people assigned part of the responsibility to the AI (Hohenstein & Jung, 2020).",ko:"AI 매개 소통은 AI가 사람 사이의 메시지를 수정·확장·생성하는 것(Hancock et al., 2020); 스마트 답장은 소통자 간 신뢰를 높였고 대화가 실패하면 사람들은 책임의 일부를 AI에게 돌렸다(Hohenstein & Jung, 2020)."},
      {para:1,zh:"在群体里 AI 的角色更多：57 项多方对话聊天机器人研究里，主要角色是讨论促进者、调解者、协作者、情感支持与社交陪伴（Kuhail et al., 2025）；在线社区里的 AI 系统面向贡献、消费、调解与审核四类挑战（Zhang et al., 2026）；群组对话代理多为短期、角色明确、针对特定挑战的介入（Yeo et al., 2026）；对话式人机交互综述提醒：介于人与人之间的代理会改变沟通与关系，需要隐私与披露等社会边界（Zheng et al., 2022）。",en:"In groups AI takes on more roles: across 57 studies of multiparty chatbots the main roles were discussion facilitator, mediator, collaborator, emotional support and social companion (Kuhail et al., 2025); AI systems in online communities address contribution, consumption, mediation and moderation (Zhang et al., 2026); group conversational agents are mostly short-term interventions with a defined role targeting a specific challenge (Yeo et al., 2026); reviews of conversational human–AI interaction note that agents between people shape communication and relationships and call for social boundaries such as privacy and disclosure (Zheng et al., 2022).",ko:"집단에서 AI는 더 많은 역할을 맡음: 다자 대화 챗봇 57편 연구의 주요 역할은 토론 촉진자, 중재자, 협력자, 정서 지원, 사회적 동반자(Kuhail et al., 2025); 온라인 커뮤니티의 AI 시스템은 기여·소비·중재·조정의 과제를 다룸(Zhang et al., 2026); 그룹 대화 에이전트는 대체로 역할이 분명하고 특정 과제를 겨냥한 단기 개입(Yeo et al., 2026); 대화형 인간-AI 상호작용 고찰은 사람 사이의 에이전트가 소통과 관계를 바꾸므로 프라이버시·공개 같은 사회적 경계가 필요하다고 지적(Zheng et al., 2022)."},
      {para:1,zh:"这些研究多针对文字或发布的内容；视频会议是同步的音视频，AI 作用于人的话语与外貌，输出同时到达所有人，会影响发言轮次与群体动态。通用的人机交互框架多讲一个人与 AI：自动化层级（Parasuraman et al., 2000）与人机交互准则（Amershi et al., 2019）。",en:"These studies mostly cover text or posted content; videoconferencing is synchronous and audiovisual, so AI acts on people's speech and appearance and its output reaches everyone at once, shaping turn-taking and group dynamics. General human–AI frameworks mostly address one person with an AI: levels of automation (Parasuraman et al., 2000) and human–AI interaction guidelines (Amershi et al., 2019).",ko:"이 연구들은 대체로 텍스트나 게시 콘텐츠를 다룸; 화상회의는 동기식 시청각이라 AI가 사람의 말과 외양에 작용하고 출력이 모두에게 동시에 전달되어 발언 순서와 집단 역학에 영향. 일반적인 인간-AI 틀은 대부분 한 사람과 AI를 다룸: 자동화 수준(Parasuraman et al., 2000)과 인간-AI 상호작용 지침(Amershi et al., 2019)."},
      "平台形态影响参与方式：论坛、社交媒体与 App（Maddali & Lazar, 2020）、微信（Zhou & DiSalvo, 2020）、短视频平台（Tang et al., 2023）、Bilibili（Li & Waycott, 2023）。","表达方式：图片与表情是低风险的表达手段（Khandekar et al., 2019; Kelly & Watts, 2015）。","新的技术形态：VR 园艺导览（Zhao et al., 2025）、协作种植系统 CoRoot（Xu et al., 2024）。"],
    todo:"补：技术支持从适老化、社区功能到 AI 介入的演进文献；面向老年人的 AI 研究（全文稿没有涉及）。AI 在群体与在线社区里的角色已据全文稿 2.2 补入。"},
   {id:"s225",src:["s7"],upd:"2026-12-20",no:"2.2.5",viz:"v225",todo:"核对：纳入的 47 篇是否确无面向老年人或在线社区的研究，再下结论。",title:{zh:"小结",en:"Summary",ko:"소결"},
    claim:"个人、关系、社区实践与协助、平台与技术四类因素相互作用；现有研究很少把这些因素与 AI 介入的具体设计决定联系起来。",pts:[{zh:"系统综述 ⑦（47 篇）显示：AI 介入在一般会议场景已有较多探索（32 篇面向一般会议，15 篇面向教学、头脑风暴等特定活动），证据多来自短时、研究者设定任务的实验；全文稿的场景划分里没有出现老年人或在线社区这一类，仍待逐篇核对后再下结论。",en:"Systematic review ⑦ (47 papers): AI interventions are well explored in general meetings (32 papers on general meetings, 15 on specific activities such as teaching and brainstorming), with evidence mostly from short, researcher-set tasks; older adults and online communities do not appear in the full-text draft's breakdown of settings, which still needs a paper-by-paper check before concluding.",ko:"체계적 고찰 ⑦(47편): 일반 회의에서는 AI 개입이 많이 탐구되었으나(일반 회의 32편, 교육·브레인스토밍 등 특정 활동 15편) 증거는 대체로 짧고 연구자가 정한 과제의 실험에서 나옴; 전문 초안의 상황 구분에는 노년층이나 온라인 커뮤니티가 나타나지 않으며, 결론 전에 논문별 확인이 필요."}]}
  ]},
 {id:"p23",no:"2.3",rq:"RQ3",st:"todo",
  title:{zh:"面向老年人在线社区参与支持的设计方法",en:"Design methods for supporting older adults' online community participation",ko:"노년층의 온라인 커뮤니티 참여 지원을 위한 설계 방법"},
  kw:{zh:["设计方法","老年人","AI 介入","评价"],en:["Design methods","Older adults","AI intervention","Evaluation"],ko:["설계 방법","노년층","AI 개입","평가"]},
  role:{zh:"回答“怎样从理解走到设计再到评价”，为 Ch.4 到 Ch.6 铺垫",en:"How to move from understanding to design and evaluation; sets up Ch.4 to Ch.6",ko:"이해에서 설계, 평가로 나아가는 방법; 4~6장의 기반"},
  subs:[
   {id:"s231",no:"2.3.1",title:{zh:"怎样理解老年人的参与",en:"Understanding older adults' participation",ko:"노년층의 참여를 이해하는 방법"},
    claim:"理解老年人的参与需要贴近其生活的方法，如参与式工作坊与长期观察。",
    pts:["与老年人一起设想未来技术的参与式设计工作坊（Zhao et al., 2024）。","面向老年人社区项目的包容性体验研究（Xing et al., 2024）。","HCI 中关于老龄化的话语：避免只用衰退叙事看待老年人（Vines et al., 2015）。"],
    todo:"补：需求分析、共同设计、民族志等方法在老年人研究中的梳理。"},
   {id:"s232",no:"2.3.2",title:{zh:"怎样把理解转成设计决定",en:"Turning understanding into design decisions",ko:"이해를 설계 결정으로 옮기는 방법"},
    claim:"现有方法能给出设计原则，但很少把对参与的理解接到 AI 介入的具体决定上，这正是 Ch.4 要补的桥梁。",
    pts:["参与式 VR 讲故事框架（Zhao et al., 2025）。","基于证据的在线社区社会化设计（Kraut et al., 2011）。"],
    todo:"补：价值敏感设计、设计空间与框架类方法、面向老年人的设计原则。"},
   {id:"s233",src:["s7"],upd:"2026-12-20",no:"2.3.3",title:{zh:"怎样做出并试用 AI 介入",en:"Building and trying AI interventions",ko:"AI 개입을 만들고 시험하는 방법"},
    claim:"从原型到部署，需要在低风险下试用 AI 介入，并观察老年人的真实反应。",
    pts:[{zh:"系统综述 ⑦ 按实现程度分功能系统与 Wizard-of-Oz／原型两类（后者的 AI 由人模拟或仅部分实现，含低保真概念）：47 篇中 7 篇属后者，适合在低风险下先试用 AI 介入，但结果更多反映预期设计而非自动化行为。",en:"Systematic review ⑦ classifies systems as functional or Wizard-of-Oz/prototype (AI simulated by a person or partly implemented, including low-fidelity concepts): 7 of 47 are the latter; they let AI interventions be tried at low risk, but results reflect the intended design more than automated behaviour.",ko:"체계적 고찰 ⑦은 구현 정도에 따라 기능 시스템과 Wizard-of-Oz·프로토타입(AI를 사람이 모사하거나 일부만 구현, 저충실도 개념 포함)으로 구분: 47편 중 7편이 후자이며, 낮은 위험으로 시험해 볼 수 있으나 결과는 자동화된 행동보다 의도한 설계를 반영."},
      {zh:"评估多为短时：31 篇的实验在 90 分钟以内，仅 2 篇跟踪两周或一学期，新奇效应难以与持续效果区分——提示 Ch.5、Ch.6 的部署需要更长周期（系统综述 ⑦ 的讨论）。",en:"Evaluations are mostly short: 31 sessions lasted 90 minutes or less and only 2 followed users for two weeks or a semester, so novelty is hard to separate from lasting effects — a hint that Ch.5 and Ch.6 deployments need longer periods (review ⑦ discussion).",ko:"평가는 대체로 짧음: 31편이 90분 이내이고 2주~한 학기 추적은 2편뿐이라 신기성 효과와 지속 효과를 구분하기 어려움 — 5·6장 배치는 더 긴 기간이 필요함을 시사(고찰 ⑦ 논의)."},"协作种植系统 CoRoot：面向祖孙联结的设计实践（Xu et al., 2024）。"],
    todo:"补：Wizard-of-Oz、原型迭代与实地部署（对应研究 ②③⑤）。"},
   {id:"s234",no:"2.3.4",title:{zh:"怎样评价有意义的参与",en:"Evaluating meaningful participation",ko:"의미 있는 참여를 평가하는 방법"},
    claim:"评价不能只看活跃度，还要看归属、尊严、自主等体验。",
    pts:["活跃度类指标的局限（Cunha et al., 2019; Hwang & Foote, 2021）。"],
    todo:"补：评价有意义参与的指标与方法（对应 Ch.5、Ch.6）。"},
   {id:"s235",no:"2.3.5",title:{zh:"小结与研究缺口",en:"Summary and research gap",ko:"소결과 연구 공백"},
    claim:"收束全章：现有工作覆盖了参与、因素与部分设计方法，缺少把“对老年人有意义参与的理解”转成“AI 介入设计决定”的方法，由此引出本研究。",pts:["缺口：已有工作覆盖参与、因素与一般场景的 AI 介入，缺少把“对老年人有意义参与的理解”转成“AI 介入设计决定”的方法。"]}
  ]}
];
const LITUI={
  title:{zh:"文献综述的三部分框架",en:"Three-part framework of the review",ko:"문헌고찰의 3부 구성"},
  why:{zh:"三部分对应三个研究问题：先看清“参与”，再看清“影响因素与技术”，最后看清“设计方法”。",en:"The three parts map onto the three research questions: participation first, then factors and technology, then design methods.",ko:"세 부분은 세 연구 질문에 대응: 먼저 참여, 다음 요인과 기술, 마지막으로 설계 방법."},
  st:{ok:{zh:"已填充（据已投稿论文）",en:"Filled (from submitted paper)",ko:"작성됨(투고 논문 기반)"},part:{zh:"部分填充",en:"Partly filled",ko:"부분 작성"},todo:{zh:"待补文献",en:"Needs literature",ko:"문헌 보완 필요"}},
  need:{zh:"待补",en:"To add",ko:"보완 필요"},
  note:{zh:"备注：以下据已投稿论文 Related Work 提炼，正文为中文、标题三语；放进学位论文前需改写，避免文字重复。",en:"Note: distilled from the Related Work of the submitted paper; body in Chinese, headings trilingual. Rewrite before reuse in the thesis to avoid overlap.",ko:"메모: 투고 논문의 Related Work를 요약; 본문은 중국어, 제목은 3개 국어. 학위논문에 쓰기 전에 다시 쓸 것."}
};

/* ---- 手绘风 SVG 插图 ---- */
const D=(zh,en,ko)=>({zh,en,ko});
const INK="#2d2540";
const SV=(inner,vb="0 0 140 100")=>`<svg viewBox="${vb}" class="ill" role="img" aria-hidden="true" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const FG=(x,y,o={})=>{const s=o.s||1,c=o.c||"#cdb9e0",f=o.fade?' opacity=".45"':"";
  return `<g transform="translate(${x} ${y}) scale(${s})"${f}><path d="M-15 44Q-15 16 0 16Q15 16 15 44Z" fill="${c}"/><circle r="12" fill="#fff4e6"/>`+
  (o.old?`<path d="M-12 -3Q-12 -14 0 -14Q12 -14 12 -3Q6 -9 0 -8Q-6 -9 -12 -3Z" fill="#d9d4de"/><circle cx="-4.5" cy="1" r="3.2" stroke-width="1.5"/><circle cx="4.5" cy="1" r="3.2" stroke-width="1.5"/><path d="M-1.3 1H1.3" stroke-width="1.3"/>`
   :`<path d="M-12 -2Q-12 -14 0 -14Q12 -14 12 -2Q6 -8 0 -7Q-6 -8 -12 -2Z" fill="#5b4a6b"/><circle cx="-4" cy="1" r="1.2" fill="${INK}" stroke="none"/><circle cx="4" cy="1" r="1.2" fill="${INK}" stroke="none"/>`)+
  `<path d="M-3.5 6Q0 8.5 3.5 6" stroke-width="1.5"/></g>`};
const BUB=(x,y,w,h,inner="")=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#fff"/><path d="M${x+10} ${y+h}l-5 8l12 -8" fill="#fff"/>${inner}</g>`;
const LN=(x,y,w)=>`<path d="M${x} ${y}h${w}" stroke-width="2"/>`;
const HEART=(x,y,s=1,c="#e58aa0")=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-10 -2 -6 -10 0 -5C6 -10 10 -2 0 6Z" fill="${c}" stroke-width="1.8"/>`;
const ICO={
 lurker:()=>SV(FG(70,34,{old:1,s:.95})+`<rect x="10" y="62" width="120" height="34" rx="7" fill="#fff"/>`+LN(24,74,50)+LN(24,84,84)+`<circle cx="112" cy="72" r="5" fill="#e9defa" stroke-width="1.6"/>`),
 contributor:()=>SV(FG(42,44,{old:1,s:.9})+BUB(66,8,64,38,LN(76,22,44)+LN(76,32,30))+HEART(120,64,.9)),
 collaborator:()=>SV(FG(30,42,{old:1,s:.85})+FG(110,42,{c:"#b9d8c9",s:.85})+`<rect x="52" y="44" width="36" height="30" rx="5" fill="#fff"/><path d="M70 50l3 6l6 1l-4.5 4l1.2 6l-5.7 -3l-5.7 3l1.2 -6l-4.5 -4l6 -1z" fill="#f4c77a" stroke-width="1.5"/><path d="M42 62L52 62M88 62L98 62" stroke-dasharray="3 3"/>`),
 leader:()=>SV(FG(44,44,{old:1,s:.95,c:"#f2c9a5"})+`<path d="M76 10V80"/><path d="M76 12l30 9l-30 10z" fill="#e9b25f" stroke-width="2"/>`+FG(98,62,{s:.5,c:"#b9d8c9"})+FG(122,66,{s:.45,c:"#cdb9e0"})),
 people:()=>SV(FG(34,38,{s:.8,old:1})+FG(70,34,{s:.9,c:"#b9d8c9"})+FG(106,38,{s:.8,c:"#f2c9a5"}),"0 0 140 90"),
 purpose:()=>SV(`<circle cx="52" cy="48" r="32" fill="#fff"/><circle cx="52" cy="48" r="20" fill="#e9defa"/><circle cx="52" cy="48" r="8" fill="#6b4a8b"/><path d="M52 48L104 12" stroke-width="2.6"/><path d="M96 10l10 0l0 10" stroke-width="2.6"/>`,"0 0 120 90"),
 policy:()=>SV(`<rect x="26" y="8" width="56" height="74" rx="6" fill="#fff"/>`+LN(36,26,36)+LN(36,40,36)+LN(36,54,22)+`<path d="M34 24l3 3l5 -6M34 38l3 3l5 -6" stroke-width="1.8"/><path d="M92 36l22 6v16c0 14 -10 22 -22 26c-12 -4 -22 -12 -22 -26V42z" fill="#e9defa" transform="translate(-6 -4) scale(.9)"/><path d="M88 54l6 6l10 -12" stroke-width="2.6"/>`,"0 0 120 90"),
 software:()=>SV(`<rect x="12" y="10" width="96" height="70" rx="8" fill="#fff"/><path d="M12 28H108"/><circle cx="24" cy="19" r="2.4" fill="#e58aa0" stroke="none"/><circle cx="33" cy="19" r="2.4" fill="#f4c77a" stroke="none"/><circle cx="42" cy="19" r="2.4" fill="#8ccfa8" stroke="none"/><rect x="22" y="36" width="42" height="14" rx="6" fill="#e9defa"/><rect x="50" y="56" width="48" height="14" rx="6" fill="#f2d6bd"/>`,"0 0 120 90"),
 retire:()=>SV(FG(46,40,{old:1,s:.95})+`<rect x="88" y="58" width="38" height="28" rx="4" fill="#fff" stroke-dasharray="4 3"/><path d="M100 58v-6h14v6" stroke-dasharray="4 3"/><circle cx="104" cy="22" r="13" fill="#fff"/><path d="M104 14v8l6 3" stroke-width="2"/>`),
 narrow:()=>SV(FG(70,44,{old:1,s:.9})+FG(18,24,{s:.45,fade:1})+FG(122,24,{s:.45,fade:1,c:"#b9d8c9"})+FG(18,70,{s:.45,fade:1,c:"#f2c9a5"})+`<path d="M34 34L52 50M106 34L90 50M34 80L52 74" stroke-dasharray="3 4"/><path d="M40 70l8 8m0-8l-8 8" stroke="#c4753a" stroke-width="2.4"/>`),
 join:()=>SV(FG(44,40,{old:1,s:.95})+`<rect x="62" y="56" width="46" height="32" rx="5" fill="#fff" transform="rotate(-8 85 72)"/>`+BUB(76,6,26,20)+BUB(106,22,26,20,"")+HEART(89,16,.7)+`<path d="M116 32h8" stroke-width="2"/>`),
 value:()=>SV(FG(70,40,{old:1,s:.95})+FG(20,56,{s:.55,c:"#b9d8c9"})+FG(120,56,{s:.55,c:"#f2c9a5"})+HEART(70,8,1.2)+`<path d="M38 68Q54 60 56 74M102 68Q86 60 84 74" stroke-dasharray="0"/>`),
 rule:()=>SV(`<rect x="14" y="34" width="38" height="30" rx="5" fill="#fff"/><path d="M26 44a7 7 0 0 1 14 0v6a7 7 0 0 1 -14 0z" fill="#e9defa" stroke-width="1.8"/><path d="M33 58v5"/><path d="M58 49H84" stroke-width="2.6"/><path d="M80 44l6 5l-6 5"/>`+FG(112,34,{s:.7,c:"#b9d8c9"})+`<path d="M104 30l-5 -3M120 28l5 -3" stroke-width="2"/>`),
 percept:()=>SV(FG(70,40,{s:.95})+`<path d="M34 16h-12v12M106 16h12v12M34 84h-12v-12M106 84h12v-12" stroke="#6b4a8b" stroke-width="3"/><path d="M60 68q10 6 20 0" stroke="#c4753a" stroke-width="2" stroke-dasharray="2 3"/>`),
 gen:()=>SV(BUB(18,12,70,40,LN(28,26,48)+LN(28,38,32))+`<path d="M104 30l5 12l12 5l-12 5l-5 12l-5 -12l-12 -5l12 -5z" fill="#f4c77a" stroke-width="2"/><path d="M116 12l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z" fill="#fff" stroke-width="1.6"/>`+FG(40,74,{s:.5,c:"#b9d8c9"})),
 understand:()=>SV(`<circle cx="56" cy="44" r="26" fill="#fff"/><path d="M76 64L108 92" stroke-width="5"/>`+FG(56,32,{s:.5,old:1}),"0 0 130 100"),
 decide:()=>SV(`<rect x="20" y="14" width="54" height="68" rx="6" fill="#fff"/>`+LN(30,30,32)+LN(30,44,32)+LN(30,58,20)+`<path d="M84 76L112 26l8 5l-28 50l-12 4z" fill="#f4c77a"/>`,"0 0 130 100"),
 build:()=>SV(`<rect x="14" y="18" width="62" height="46" rx="6" fill="#fff"/><path d="M14 30H76"/>`+BUB(24,36,26,16)+`<circle cx="100" cy="64" r="16" fill="#e9defa"/><circle cx="100" cy="64" r="6" fill="#fff"/><path d="M100 42v8M100 78v8M78 64h8M114 64h8M84 48l6 6M110 74l6 6M116 48l-6 6M90 74l-6 6" stroke-width="3"/>`,"0 0 130 100"),
 evaluate:()=>SV(`<rect x="22" y="10" width="62" height="78" rx="6" fill="#fff"/><path d="M32 30l4 4l8 -9M32 50l4 4l8 -9" stroke="#3f7f62" stroke-width="3"/>`+LN(52,30,22)+LN(52,50,22)+LN(32,70,42)+`<path d="M96 70l10 -24l10 24" fill="#e9defa"/><path d="M92 76H120"/>`,"0 0 130 100")
};
const IC=(k,label,sub)=>`<div class="ic">${ICO[k]()}<b>${label}</b>${sub?`<small>${sub}</small>`:""}</div>`;
const e=o=>esc(T(o));
const LVZ={
 v211:()=>{const el=[["people",D("人","People","사람"),D("成员与角色","Members and roles","구성원과 역할")],["purpose",D("目的","Purpose","목적"),D("共同兴趣与目标","Shared interest or goal","공통 관심과 목표")],["policy",D("规则","Policy","규칙"),D("规范与协助","Norms and facilitation","규범과 촉진")],["software",D("软件","Software","소프트웨어"),D("支撑交流的平台","Platform for exchange","교류 플랫폼")]];
  const fa=[D("论坛","Forums","포럼"),D("社交媒体群组","Social media groups","SNS 그룹"),D("微信群","WeChat groups","위챗 그룹")],fs=[D("视频会议社群","Videoconference groups","화상회의 모임"),D("在线讲座","Online lectures","온라인 강연")];
  return `<div class="vz"><div class="el4">${el.map(x=>`<div class="el">${ICO[x[0]]()}<div><b>${e(x[1])}</b><small>${e(x[2])}</small></div></div>`).join("")}<div class="elhub">${e(D("在线社区","Online community","온라인 커뮤니티"))}</div></div><div class="formrow"><span class="fl">${e(D("异步","Async","비동기"))}</span>${fa.map(f=>`<span class="chip">${e(f)}</span>`).join("")}<span class="fl2">⇄</span><span class="fl">${e(D("同步","Sync","동기"))}</span>${fs.map(f=>`<span class="chip">${e(f)}</span>`).join("")}</div></div>`},
 v212:()=>{const r=[["lurker","Lurker",D("潜水者：只读、不发言","Reads, does not post","읽기만 함")],["contributor","Contributor",D("贡献者：发帖、评论","Posts and comments","게시·댓글")],["collaborator","Collaborator",D("协作者：与他人共创","Co-creates with others","함께 만듦")],["leader","Leader",D("领导者：组织与带动","Organises and leads","조직·주도")]];
  return `<div class="vz"><div class="roles">${r.map(x=>`<div class="role">${ICO[x[0]]()}<b>${x[1]}</b><small>${e(x[2])}</small></div>`).join('<span class="arr">→</span>')}</div><div class="roleline">${e(D("从读者到领导者；合法的边缘性参与：从边缘走向中心","Reader to leader; legitimate peripheral participation: from edge to centre","독자에서 리더로; 정당한 주변적 참여: 주변에서 중심으로"))}</div><div class="dist"><span style="width:90%">90%</span><span style="width:9%">9</span><span style="width:1%"></span></div><div class="distl"><span>${e(D("阅读为主","Mostly reading","읽기 중심"))}</span><span>${e(D("少数活跃成员主导讨论（不均衡）","A few active members dominate (imbalance)","소수 활동 구성원이 주도(불균형)"))}</span></div></div>`},
 v213:()=>{const st=[["retire",D("退休","Retirement","은퇴"),D("职业身份中断","Work identity ends","직업 정체성 중단")],["narrow",D("社会关系收缩","Social ties narrow","관계 축소"),D("地理与资源受限","Geographic limits","지리·자원 제약")],["join",D("进入在线社区","Join online communities","온라인 커뮤니티 진입"),D("社会支持、兴趣、归属","Support, interest, belonging","지지, 흥미, 소속")],["value",D("获得的价值","Value gained","얻는 가치"),D("同好、缓解孤独、意义感","Peers, less loneliness, meaning","동료, 외로움 완화, 의미")]];
  return `<div class="vz"><div class="flow">${st.map(x=>`<div class="fs">${ICO[x[0]]()}<b>${e(x[1])}</b><small>${e(x[2])}</small></div>`).join('<span class="arr">→</span>')}</div></div>`},
 v214:()=>{const a=[D("用户数","User count","사용자 수"),D("发帖数","Posts","게시물 수"),D("评论数","Comments","댓글 수"),D("活跃度","Activity","활동도")];
  const b=[D("归属","Belonging","소속"),D("表达","Self-expression","자기표현"),D("关系","Relationships","관계"),D("尊严与自主","Dignity & autonomy","존엄·자율"),D("持续连接","Sustained connection","지속적 연결")];
  const berg=`<svg viewBox="0 0 150 240" class="bergsvg" preserveAspectRatio="none" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><rect x="0" y="62" width="150" height="178" fill="#e8f1f8" stroke="none"/><path d="M58 62L74 14L96 36L112 62Z" fill="#fff"/><path d="M30 62L58 62L112 62L134 62L146 120L122 206L74 232L28 200L8 130Z" fill="#dcd0ee" fill-opacity=".85"/><path d="M0 62H150" stroke="#6f9bbb" stroke-dasharray="6 4"/></svg>`;
  return `<div class="vz berg2">${berg}<div class="above"><h5>${e(D("看得见：常用指标","Visible: common metrics","보이는 것: 흔한 지표"))}</h5><div class="chips">${a.map(x=>`<span class="chip">${e(x)}</span>`).join("")}</div></div><div class="waterline">${e(D("隐性参与、情感与关系价值被忽略","Hidden participation, emotional and relational value overlooked","숨은 참여와 정서·관계 가치는 간과됨"))}</div><div class="below"><h5>${e(D("看不见：有意义的参与","Hidden: meaningful participation","보이지 않는 것: 의미 있는 참여"))}</h5><div class="chips">${b.map(x=>`<span class="chip strong">${e(x)}</span>`).join("")}</div></div></div>`},
 v22:()=>{const r=[D("平台与技术","Platform & technology","플랫폼·기술"),D("社区实践与协助","Community practice & facilitation","커뮤니티 실천·촉진"),D("关系","Relationships","관계"),D("个人","Personal","개인")];
  return `<div class="vz"><div class="rings"><div class="rg r1"><span>${e(r[0])}</span><div class="rg r2"><span>${e(r[1])}</span><div class="rg r3"><span>${e(r[2])}</span><div class="rg r4">${SV(FG(70,30,{old:1,s:.8,c:"#fff"}),"20 8 100 74")}<em>${e(r[3])}</em></div></div></div></div></div></div>`},
 v224:()=>{
  const ev=[[D("适老化与易用性","Accessibility & usability","접근성·사용성"),D("能用","Can use it","사용 가능")],[D("社区功能","Community features","커뮤니티 기능"),D("能交流","Can interact","교류 가능")],[D("AI 介入","AI intervention","AI 개입"),D("更被看见、被支持","Seen and supported","더 잘 보이고 지원받음")]];
  const tier=[["rule",D("规则式","Rule-based","규칙 기반"),D("读取麦克风等信号，触发固定反应，如化身点头","Reacts to signals such as mic activity, e.g. a nodding avatar","마이크 등 신호에 고정 반응, 예: 끄덕이는 아바타")],["percept",D("感知式","Perception","인식 기반"),D("识别语音、表情、姿态，推断状态","Recognises speech, expression, pose to infer a state","음성·표정·자세로 상태 추정")],["gen",D("生成式","Generative","생성형"),D("理解内容并生成新内容，如反思问题、配图","Understands content and generates new material","내용을 이해해 새 콘텐츠 생성")]];
  const call=`<svg viewBox="0 0 330 190" class="ill call" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="318" height="178" rx="12" fill="#fff"/>
   <rect x="18" y="18" width="92" height="66" rx="8" fill="#f4eefb"/>${FG(64,40,{s:.7,c:"#b9d8c9"})}
   <rect x="118" y="18" width="92" height="66" rx="8" fill="#f4eefb"/>${FG(164,40,{s:.7,old:1})}<rect x="132" y="28" width="64" height="22" rx="11" fill="#fff" fill-opacity=".7" stroke="none"/>
   <rect x="18" y="92" width="92" height="66" rx="8" fill="#fbf3ea"/><rect x="42" y="106" width="44" height="34" rx="7" fill="#fff"/><circle cx="56" cy="122" r="3" fill="${INK}" stroke="none"/><circle cx="72" cy="122" r="3" fill="${INK}" stroke="none"/><path d="M52 52" /><path d="M64 98v8"/>
   <rect x="118" y="92" width="92" height="66" rx="8" fill="#f4eefb"/>${FG(164,114,{s:.7,c:"#f2c9a5"})}
   <rect x="222" y="18" width="88" height="140" rx="8" fill="#fff"/><path d="M232 36h50M232 52h62M232 68h40M232 90h56M232 106h34" stroke-width="2"/><rect x="230" y="120" width="72" height="26" rx="8" fill="#f4eefb"/>
   <path d="M232 168q6 -10 12 0t12 0" stroke="#c4753a" stroke-width="2"/>
   ${[[24,24,1],[124,24,2],[24,98,3],[218,16,4],[218,172,5]].map(p=>`<g><circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#6b4a8b" stroke="none"/><text x="${p[0]}" y="${p[1]+4}" text-anchor="middle" fill="#fff" stroke="none" font-size="11" font-family="inherit">${["①","②","③","④","⑤"][p[2]-1].replace(/./,p[2])}</text></g>`).join("")}</svg>`;
  const forms=[D("自我呈现（化身、面部滤镜、代理）","Self-representation (avatar, filter, proxy)","자기표현(아바타·필터·대리)"),D("代理（AI 作为参与者）","Agent (AI as a participant)","에이전트(참여자로서의 AI)"),D("信息展示（字幕、总结、面板）","Information display (captions, summaries, panels)","정보 표시(자막·요약·패널)"),D("自适应界面（布局、背景、聚焦）","Adaptive interface (layout, background, spotlight)","적응형 인터페이스"),D("环境式（背景音乐）","Ambient (background music)","환경형(배경 음악)")];
  const ok=[D("降低社交负担（化身、虚化）","Lower social burden (avatars, blur)","사회적 부담 감소"),D("更多、更均衡的参与","More and more balanced participation","더 많고 균형 잡힌 참여"),D("更好的理解与表现（实时字幕、回放）","Better understanding (live transcripts, replay)","이해·성과 향상"),D("更强的社会感知（注意力可见）","Stronger social perception","사회적 인식 강화")];
  const bad=[D("信号与内容解读不准","Misread signals, off-target content","신호·내용 해석 오류"),D("时机不当、干扰注意力、控制权","Poor timing, distraction, control","시점·주의 분산·통제"),D("影响力、隐私与公平","Influence, privacy, fairness","영향력·프라이버시·공정성")];
  return `<div class="vz"><h5>${e(D("技术支持的演进","Evolution of technical support","기술 지원의 전개"))}</h5><div class="flow">${ev.map(x=>`<div class="fs"><b>${e(x[0])}</b><small>${e(x[1])}</small></div>`).join('<span class="arr">→</span>')}</div></div>
  <div class="vz" style="margin-top:12px"><h5>${e(D("AI 的技术层次（来自系统综述 ⑦，47 篇）","Technical tiers of AI (from review ⑦, 47 papers)","AI 기술 계층(체계적 고찰 ⑦, 47편)"))}</h5><div class="flow">${tier.map(x=>`<div class="fs">${ICO[x[0]]()}<b>${e(x[1])}</b><small>${e(x[2])}</small></div>`).join('<span class="arr">→</span>')}</div></div>
  <div class="vz callbox" style="margin-top:12px"><h5>${e(D("AI 介入同步视频交流的五种界面形态","Five interface forms of AI in synchronous video communication","동기 화상 교류에서 AI 인터페이스 다섯 형태"))}</h5><div class="callrow">${call}<ol class="legend">${forms.map(f=>`<li>${e(f)}</li>`).join("")}</ol></div></div>
  <div class="vz split" style="margin-top:12px"><div class="box ok"><h5>${e(D("潜力：四类益处","Potential: four benefits","잠재력: 네 가지 이점"))}</h5><ul>${ok.map(x=>`<li>${e(x)}</li>`).join("")}</ul></div><div class="but"><b>⇢</b>${e(D("但是","but","그러나"))}</div><div class="box bad"><h5>${e(D("缺口：三层限制与张力","Gaps: three levels of limits and tensions","공백: 세 층의 한계와 긴장"))}</h5><ul>${bad.map(x=>`<li>${e(x)}</li>`).join("")}</ul></div></div>`},
 v225:()=>`<div class="vz split"><div class="box ok"><h5>${e(D("已有：一般会议场景","Existing: general meetings","기존: 일반 회의"))}</h5><ul><li>${e(D("AI 介入的目的、技术、形态","Aims, technology and forms of AI","AI 개입의 목적·기술·형태"))}</li><li>${e(D("益处与限制","Benefits and limitations","이점과 한계"))}</li><li>${e(D("设计启示","Design implications","설계 시사점"))}</li></ul></div><div class="but"><b>≠</b>${e(D("缺口","gap","공백"))}</div><div class="box bad"><h5>${e(D("尚缺：老年人 · 在线社区","Missing: older adults · online communities","부족: 노년층 · 온라인 커뮤니티"))}</h5><ul><li>${e(D("面向老年人的参与支持","Participation support for older adults","노년층 참여 지원"))}</li><li>${e(D("以“有意义的参与”为目标","Meaningful participation as goal","의미 있는 참여를 목표로"))}</li><li>${e(D("协助与参与的个体差异","Individual differences in participation","개인차"))}</li></ul></div></div>`,
 v23:()=>{const st=[["understand",D("理解参与","Understand","참여 이해")],["decide",D("转成设计决定","Design decisions","설계 결정")],["build",D("做出并试用 AI 介入","Build & trial AI","AI 개입 제작·시험")],["evaluate",D("评价有意义的参与","Evaluate","의미 있는 참여 평가")]];
  return `<div class="vz"><div class="flow">${st.map((x,i)=>`<div class="fs">${ICO[x[0]]()}<b>${i+1}. ${e(x[1])}</b></div>`).join('<span class="arr">→</span>')}</div></div>`}
};
/* ============ Ch.3 理论框架：社区侧 + AI 侧 + 概念框架 ============ */
const FW=[
 {id:"f31",no:"3.1",rq:"RQ1",st:"part",
  title:{zh:"社区参与的构成",en:"Composition of community participation",ko:"커뮤니티 참여의 구성"},
  kw:{zh:["构成","情境","张力"],en:["Composition","Context","Tension"],ko:["구성","상황","긴장"]},
  role:{zh:"把“社区里的参与”拆成可分析的部分（素材：Gardenverse 民族志）",en:"Decompose participation in a community into analysable parts (source: Gardenverse ethnography)",ko:"커뮤니티 참여를 분석 가능한 부분으로 분해 (Gardenverse 민족지)"},
  subs:[
   {id:"f311",no:"3.1.1",viz:"f311",title:{zh:"社区的构成：人、目的、规则、软件",en:"Composition: people, purpose, policy, software",ko:"구성: 사람, 목적, 규칙, 소프트웨어"},
    claim:"用 Online community 的四要素界定参与发生的社区：谁在参与、为了什么、遵循什么规则、借助什么平台。",
    pts:["人：参与社区的成员，带着不同角色（潜水者、contributor、collaborator、leader）。","目的：把人聚在一起的共同兴趣或目标。","规则：规范、政策与协助，指导人们如何互动。","软件：支撑交流的平台，决定同步或异步，以及可用的表达方式。"],todo:"补：四要素的出处（Preece，与 2.1.1 对应）。"},
   {id:"f312",no:"3.1.2",viz:"f312",src:["s1"],title:{zh:"参与的情境：场所、活动、角色",en:"Context: place, activity, role",ko:"상황: 장소, 활동, 역할"},
    claim:"参与发生在某个场所（同步或异步的社区与平台），围绕某类活动，由不同角色承担。",
    pts:["场所：异步（摄影组、艺术组、微信群）与同步（在线课堂、社交通话、视频会议）两类，Gardenverse 是异步的案例。","活动：日常分享、艺术创作、讲座，以及组织者设计的结构化活动（如 AI 诗歌小测验）。","角色：主动参与与被动参与，阅读本身也是参与；角色可由潜水者逐步走向 leader。"],
    todo:"想：同步社区的场所与活动没有自己的数据，先只写类型，等有素材再补。"},
   {id:"f313",no:"3.1.3",viz:"f313",src:["s1","s7"],upd:"2026-12-20",title:{zh:"参与的张力：个体、他人、线索",en:"Tension: self, others, cues",ko:"긴장: 개인, 타인, 단서"},
    claim:"同一个社区里，参与的体验由个体的状态、他人的在场和可见的线索共同塑造，由此产生价值，也产生张力。",
    pts:["个体：自我怀疑，“我该说什么？我适合待在这里吗？”。","他人：社会压力，少数优秀作品占据讨论时，其他人会退缩。","线索：图片加短文字降低表达负担；公开肯定“表达比完美更重要”，让人敢于开口。","价值：支持性的连接、身份的重塑、线下关系与自信的增强。","张力：观察 ↔ 互动，支持 ↔ 独立。",{zh:"对照（同步视频会议）：综述 ⑦ 归纳出四对张力——可见 ↔ 被监视、部分参与 ↔ 工作边界、引导 ↔ 独立判断、便利 ↔ 理解；其中“引导 ↔ 独立判断”与这里的“支持 ↔ 独立”相近。",en:"Comparison (synchronous video): review ⑦ finds four tensions — visibility vs feeling watched, partial participation vs work boundaries, guidance vs independent judgement, convenience vs understanding; “guidance vs independent judgement” is close to the “support vs independence” here.",ko:"비교(동기 화상회의): 고찰 ⑦은 네 가지 긴장을 도출 — 가시성 ↔ 감시, 부분 참여 ↔ 업무 경계, 안내 ↔ 독립적 판단, 편의 ↔ 이해; 이 중 ‘안내 ↔ 독립적 판단’은 여기의 ‘지지 ↔ 독립’과 가깝다."}],
    todo:"想：“张力”要不要作为框架里单独的一层，还是放进 3.3 的分析框架里。"}
  ]},
 {id:"f32",no:"3.2",rq:"RQ2",st:"part",pre:"f32",
  title:{zh:"AI 介入的设计空间",en:"Design space of AI intervention",ko:"AI 개입의 설계 공간"},
  kw:{zh:["时机","空间","能动性","功能"],en:["Timing","Space","Agency","Function"],ko:["시점","공간","주체성","기능"]},
  role:{zh:"把“AI 可以怎样介入”拆成几个维度（素材：slides 的设计空间图与系统综述 ⑦）",en:"Decompose how AI can intervene into dimensions (source: design-space slide and review ⑦)",ko:"AI 개입 방식을 차원으로 분해 (설계 공간 슬라이드, 고찰 ⑦)"},
  subs:[
   {id:"f321",src:["s7"],upd:"2026-12-20",viz:"f321",no:"3.2.1",title:{zh:"时机：前、中、后",en:"Timing: before, during, after",ko:"시점: 전, 중, 후"},
    claim:"AI 在参与之前、之中还是之后介入，决定了它是铺垫、陪伴还是回顾。",
    pts:["系统综述 ⑦ 的设计启示：会前提醒议程等关键信息，会中给高层摘要，会后支持回顾与反思。","强度随阶段变化：早期可以更主动，协作稳定后更谨慎，定期跟进比持续打扰更有帮助。",{zh:"全文稿 4.4.1：提示要合上当下的情境（如在小组沉默时给出）；时间提醒用温和的建议而不是硬性限制；反馈随会议阶段变化（会前回顾上次的行动建议，会后看事件摘要）。",en:"Full-text draft 4.4.1: match cues to the moment (for example when the group has gone quiet); phrase time reminders as gentle suggestions, not hard limits; change feedback with the meeting stage (before: recall last time's suggestions; after: event highlights).",ko:"전문 초안 4.4.1: 단서는 상황에 맞게(예: 모임이 조용해졌을 때); 시간 알림은 강제 제한이 아닌 부드러운 제안으로; 피드백은 회의 단계에 따라 변화(회의 전: 지난번 제안 상기, 회의 후: 사건 요약)."},
      {para:1,zh:"综述 ⑦：反思类工具大多在会后给反馈（团队仪表盘、转录气泡、会后分析），只有 1 个系统在会前引导用户先想清自己的困难与目标（Samrose et al., 2021; Samrose & Hoque, 2022）；会中的介入集中在在场、参与、促进与跟上讨论。",en:"Review ⑦: reflection tools mostly give feedback after the meeting (team dashboards, transcript bubbles, post-meeting analysis); only one system prepares users beforehand by asking about their difficulties and goals (Samrose et al., 2021; Samrose & Hoque, 2022); in-meeting interventions centre on presence, participation, facilitation and following the talk.",ko:"고찰 ⑦: 성찰 도구는 대부분 회의 후에 피드백(팀 대시보드, 전사 말풍선, 회의 후 분석)을 주고, 회의 전에 어려움과 목표를 묻는 시스템은 하나뿐(Samrose et al., 2021; Samrose & Hoque, 2022); 회의 중 개입은 존재감·참여·촉진·따라가기에 집중."},
      {para:1,zh:"时机不当的代价：迟到的回应会打断发言轮次、让贡献被忽视（Bai et al., 2026; Kimani et al., 2021; Leong et al., 2024）；询问目标的问题在团队已经定下目标之后才出现，被评为泛泛（Chen et al., 2025; Rayan et al., 2024）；一项研究里 44% 的提示没被注意或被忽略（Rayan et al., 2024）。",en:"The cost of bad timing: late responses interrupt turn-taking and cause contributions to be overlooked (Bai et al., 2026; Kimani et al., 2021; Leong et al., 2024); a question about unclear goals arrived after the team had settled them and was rated generic (Chen et al., 2025; Rayan et al., 2024); in one study 44% of cues went unnoticed or were dismissed (Rayan et al., 2024).",ko:"시점이 맞지 않을 때의 대가: 늦은 응답은 발언 순서를 깨고 기여를 간과하게 함(Bai et al., 2026; Kimani et al., 2021; Leong et al., 2024); 목표를 묻는 질문이 팀이 이미 목표를 정한 뒤에 나타나 일반적이라는 평가(Chen et al., 2025; Rayan et al., 2024); 한 연구에서는 단서의 44%가 눈에 띄지 않거나 무시됨(Rayan et al., 2024)."}],
    todo:"想：时机与 Gardenverse 里“发起、深化、维持”的三个阶段是否对应，对应的话在 3.3 里连。"},
   {id:"f322",src:["s7"],upd:"2026-12-20",viz:"f322",no:"3.2.2",title:{zh:"空间与角色：前台、后台",en:"Space and role: frontstage, backstage",ko:"공간과 역할: 무대 앞, 무대 뒤"},
    claim:"AI 出现在公开的前台，还是在后台悄悄支持，同时也是它扮演什么角色：在人们之中、带领人，还是在人背后。",
    pts:["前台可见度高：支持集体审视，但可见的存在会触发社交规范，人们可能过度回应它。","后台可见度低：私下提供支持，避免被评判，但要防止只用来强化自己的立场。","角色：定位成对人的支持（如助教式）比同伴或老师更被接受，期待要与能力匹配（系统综述 ⑦）。",{zh:"位置：公共空间里的 AI 容易被批判性审视，但社会规范会让人们继续与它互动，反而给了它更多影响讨论的机会；给人们一个“先不含 AI”的空间，让他们先说出自己的想法，有助于保持独立观点（全文稿 4.4.1）。",en:"Placement: an AI in the shared space invites critical evaluation, yet social norms keep people engaging with it, giving it more chances to shape the discussion; a human-only space before the agent joins helps people keep independent views (full-text draft 4.4.1).",ko:"위치: 공유 공간의 AI는 비판적으로 검토되기 쉽지만 사회적 규범 때문에 계속 상호작용하게 되어 오히려 토론에 영향을 줄 기회가 늘어남; AI가 들어오기 전 사람만의 공간을 주면 독립적 관점을 유지하는 데 도움(전문 초안 4.4.1)."},
      {para:1,zh:"信息类输出出现在三个位置：视频窗口上的叠层（2 个）、通话旁随会议更新的面板（6 个）、通话窗口之外的单独视图（4 个）（综述 ⑦ 4.2.1）；前两种大家都看得到，第三种可以私下看，大致可对应前台与后台（这是我的对应，待你确认）。",en:"Information output appears in three places: overlays on the video window (2), panels beside the call that update as the meeting runs (6), and separate views outside the call window (4) (review ⑦ 4.2.1); the first two are visible to everyone and the third can be viewed privately, which roughly maps to frontstage and backstage (my mapping, to be confirmed).",ko:"정보 출력은 세 위치에 나타남: 영상 창 위의 오버레이(2), 통화 옆에서 회의와 함께 갱신되는 패널(6), 통화 창 밖의 별도 화면(4)(고찰 ⑦ 4.2.1); 앞의 둘은 모두에게 보이고 셋째는 개인적으로 볼 수 있어 무대 앞·뒤와 대체로 대응(내 대응이며 확인 필요)."},
      {para:1,zh:"私下的一侧要防两件事：一是 AI 在私下咨询里附和参与者、同时加入自己的立场，参与者没有察觉（G Johnson et al., 2026）；二是隐私——让情绪感知在本地运行（Murali et al., 2021），说明数据如何处理、使用和存储（Aslan et al., 2022），并给在意隐私的人提供自我报告（Aslan et al., 2022; Murali et al., 2021）。",en:"The private side needs guarding on two points: an AI that affirms participants in private consultations while adding its own position, unnoticed (G Johnson et al., 2026); and privacy — run emotion sensing locally (Murali et al., 2021), explain how data are processed, used and stored (Aslan et al., 2022), and offer self-report to the privacy-concerned (Aslan et al., 2022; Murali et al., 2021).",ko:"개인 측에서는 두 가지를 경계해야 함: AI가 개인 상담에서 참여자에게 동조하면서 자기 입장을 더하는데 참여자가 알아채지 못함(G Johnson et al., 2026); 프라이버시 — 감정 인식을 로컬에서 실행(Murali et al., 2021), 데이터 처리·사용·저장 방식 설명(Aslan et al., 2022), 프라이버시에 민감한 사람에게 자기보고 제공(Aslan et al., 2022; Murali et al., 2021)."},
      {para:1,zh:"私下看内容的例子：会议中私下回放错过的部分，让人赶上进度又不打扰会议（Junuzovic et al., 2011）；参与者担心回看会干扰会议或让自己错过更多。",en:"An example of private viewing: replaying missed parts of the meeting privately lets people catch up without disturbing it (Junuzovic et al., 2011); participants worried that reviewing would disrupt the meeting or make them miss more.",ko:"개인적으로 보는 예: 회의 중 놓친 부분을 비공개로 다시 재생해 회의를 방해하지 않고 따라잡음(Junuzovic et al., 2011); 참여자는 다시 보기가 회의를 방해하거나 더 많이 놓치게 할까 우려."}]},
   {id:"f323",src:["s7"],upd:"2026-12-20",viz:"f323",no:"3.2.3",title:{zh:"能动性与功能",en:"Agency and function",ko:"주체성과 기능"},
    claim:"AI 有多主动（被动、辅助、主动、自主），做什么事（告知、促进、中介、协调）。",
    pts:["能动性：参与者希望控制 AI 的内容、时机和动作，过度自动化会降低他们的投入与记忆。","功能：告知、促进、中介、协调四类，对应系统综述 ⑦ 里的目的与界面形态。",{zh:"综述 ⑦ 把 AI 与参与者的关系分五种，自主性由低到高：分析工具（只处理会议）、受控化身（人决定化身表现什么）、AI 辅助（AI 准备，人决定用不用）、代理（代替人出席）、独立参与者（有自己的角色并决定自己的贡献）；自主性是独立于技术能力的设计选择。",en:"Review ⑦ sorts AI–participant relationships into five levels of rising autonomy: analytics tools (process the meeting), controlled avatars (the person decides what the avatar shows), AI-assisted (AI prepares, people decide whether to use it), proxies (attend in a person's place), independent participants (own role and own contributions); autonomy is a design choice separate from technical capability.",ko:"고찰 ⑦은 AI와 참여자의 관계를 자율성이 높아지는 다섯 단계로 구분: 분석 도구(회의를 처리), 제어형 아바타(사람이 아바타 표현을 결정), AI 보조(AI가 준비하고 사람이 사용 여부 결정), 대리인(사람 대신 참석), 독립 참여자(자기 역할과 기여를 스스로 결정); 자율성은 기술 능력과 별개의 설계 선택."},
      {zh:"独立参与者出现后，群体可能把它当作社会行动者（CASA），随之产生三个问题：影响（难以察觉）、控制（用起来有社会成本）、责任（可能转嫁给 AI）；成员希望控制 AI 的内容、时机和动作（全文稿 5.1）。",en:"Once an independent participant joins, groups may treat it as a social actor (CASA), raising three questions: influence (hard to notice), control (using it carries a social cost) and responsibility (may shift to the AI); members want control over its content, timing and actions (full-text draft 5.1).",ko:"독립 참여자가 들어오면 집단은 이를 사회적 행위자(CASA)로 대할 수 있어 세 가지 문제가 생김: 영향(알아차리기 어려움), 통제(사용에 사회적 비용), 책임(AI에게 전가될 수 있음); 구성원은 AI의 내용·시점·행동을 통제하길 원함(전문 초안 5.1)."},
      {para:1,zh:"功能（综述 ⑦ 的目的，共 47 篇）：在场与参与 26 篇（强化在场 14、共享空间 5、平衡发言 3、部分或代理参与 3、放松与专注 1）；会议促进 10 篇（对齐目标 2、讨论促进 3、社会动态 3、演示者 2）；理解与反思 11 篇（跟上会议 7、行为反思 4）。",en:"Function (the aims in review ⑦, 47 papers): presence and participation 26 (strengthening presence 14, shared space 5, balancing contribution 3, partial or delegated participation 3, relaxation and focus 1); meeting facilitation 10 (goal alignment 2, discussion facilitation 3, social dynamics 3, presenters 2); understanding and reflection 11 (following the meeting 7, reflecting on behaviour 4).",ko:"기능(고찰 ⑦의 목적, 47편): 존재감·참여 26편(존재감 강화 14, 공유 공간 5, 발언 균형 3, 부분·대리 참여 3, 이완·집중 1); 회의 촉진 10편(목표 정렬 2, 토론 촉진 3, 사회적 역학 3, 발표자 2); 이해·성찰 11편(회의 따라가기 7, 행동 성찰 4)."},
      {para:1,zh:"用户希望自己决定何时、多大程度参与：随时请求提示并调频率（Rayan et al., 2024），行动之前先征求意见、可中止自动操作（Park et al., 2024），自定义视觉类型和布局（Liu et al., 2023），在群体里给 AI 明确的控制（G Johnson et al., 2026）。",en:"Users want to decide when and how much to engage: request cues and tune their frequency (Rayan et al., 2024), be consulted before the system acts and abort automated actions (Park et al., 2024), customise visual types and layout (Liu et al., 2023), and give groups explicit controls over an agent (G Johnson et al., 2026).",ko:"사용자는 언제 얼마나 참여할지 스스로 정하길 원함: 단서를 요청하고 빈도 조정(Rayan et al., 2024), 시스템이 행동하기 전 의견을 묻고 자동 동작을 중단(Park et al., 2024), 시각 유형·레이아웃 맞춤(Liu et al., 2023), 집단에 AI에 대한 명시적 통제 제공(G Johnson et al., 2026)."},
      {para:1,zh:"有控制不等于会用：当可以请 AI 离开时，多数二人组仍让它留在桌边，即使明显不满，因为请它走要付出社会成本（G Johnson et al., 2026）；所以控制要让群体看得见，也要用起来成本低。",en:"Having a control does not mean it is used: when pairs could send the AI out, most kept it at the table even when visibly frustrated, because sending it out carries a social cost (G Johnson et al., 2026); controls need to be visible to the group and cheap to use.",ko:"통제가 있다고 쓰이는 것은 아님: AI를 내보낼 수 있을 때 대부분의 짝은 눈에 띄게 불만이어도 AI를 곁에 두었는데, 내보내는 데 사회적 비용이 들기 때문(G Johnson et al., 2026); 통제는 집단에 보이고 쓰는 비용이 낮아야 함."}]},
   {id:"f324",upd:"2026-12-20",no:"3.2.4",title:{zh:"维度怎么定",en:"Settling the dimensions",ko:"차원 확정"},
    claim:"六个以上的维度容易散，需要收成几个。",
    pts:["一种收法：收成四个维度（时机、空间、能动性、功能），每个维度是一排取值，一次设计就是在每一排里选一个位置；场景放进 3.1 的场所，角色并入空间。",{zh:"对照：综述 ⑦ 自己的设计维度是三个——界面与模态、AI 自主性与关系、AI 技术与实现；它没有单列“时机”和“空间”，时机与位置散在设计启示里。",en:"For comparison: review ⑦ uses three design dimensions — interface and modality, AI autonomy and relationship, AI technology and implementation; timing and space are not separate dimensions there but appear in the design implications.",ko:"비교: 고찰 ⑦의 설계 차원은 세 가지 — 인터페이스·모달리티, AI 자율성·관계, AI 기술·구현; 시점과 공간은 별도 차원이 아니라 설계 시사점에 흩어져 있음."}],
    todo:"想：这样收是否合适；每个维度的定义来源（文献或综述）要写清楚。对照：原有“被动、辅助、主动、自主”四档能动性，与综述 ⑦ 的五种关系如何对应，待你定。"}
  ]},
 {id:"f33",no:"3.3",rq:"RQ1 · RQ2",st:"todo",
  title:{zh:"概念框架：把 AI 引入社区参与",en:"Conceptual framework: bringing AI into community participation",ko:"개념 틀: 커뮤니티 참여에 AI 도입"},
  kw:{zh:["对接","分析框架","有意义的参与"],en:["Mapping","Analytic framework","Meaningful participation"],ko:["연결","분석 틀","의미 있는 참여"]},
  role:{zh:"把 3.1 与 3.2 对接，并给出分析有意义参与的框架；怎样据此做设计留给 Ch.4",en:"Connect 3.1 and 3.2 and give a framework for analysing meaningful participation; design use is left to Ch.4",ko:"3.1과 3.2를 연결하고 분석 틀을 제시; 설계 활용은 4장"},
  subs:[
   {id:"f331",no:"3.3.1",title:{zh:"从参与到需要",en:"From participation to needs",ko:"참여에서 필요로"},
    claim:"把 3.1 里的障碍与价值，提取成需要被支持的时刻。",
    pts:["绪论里的五个障碍：进入社区、理解规则与文化、表达自己、回应他人、获得归属与收益。","每个障碍对应一个需要被支持的时刻，同时指向希望保住的价值。"]},
   {id:"f332",no:"3.3.2",viz:"f332",src:["s3"],title:{zh:"对接：参与要素与设计维度",en:"Mapping: participation elements and design dimensions",ko:"연결: 참여 요소와 설계 차원"},
    claim:"AI 放进社区后，设计选择改变的是参与的两类东西：时机、空间、能动性改变参与发生的情境（活动、场所、角色），功能改变参与中的张力（个体、他人、线索带来的障碍与价值）。",
    pts:["时机 ↔ 活动：AI 在一次分享或讨论的前、中、后介入，改变的是活动怎样展开。","空间 ↔ 场所：前台是在公开的群里出现，后台是私下支持，改变的是参与发生在哪里。","能动性 ↔ 角色：AI 越主动，承担的角色越多，参与者原有的角色（谁带头、谁跟随）也随之变化。","功能 ↔ 张力：告知、促进、中介、协调，作用在张力的三个来源上：个体的自我怀疑、他人的社会压力、不知道说什么的线索，也影响观察与互动、支持与独立之间的拉扯。"],
    todo:"想：活动、场所、角色来自 3.1.2（情境），线索来自 3.1.3（张力），原先把它们并成一排不是同一个维度，已拆开；参考别人“交互方式对线索、协作模式对活动与角色、实体对场所”的写法，对应是否成立，要用 Gardenverse 的实例和研究 ② ③ 去检验，空间与场所的对应正好接研究 ③（公开与私密）。"},
   {id:"f333",no:"3.3.3",viz:"f333",title:{zh:"有意义参与的分析框架",en:"Framework for analysing meaningful participation",ko:"의미 있는 참여의 분석 틀"},
    claim:"用四个层面看有意义的参与有没有发生，AI 属于最外一层。",
    pts:["四个层面与 2.2 的因素一致，从里到外：个人、关系、社区实践与协助、平台与技术。","AI 介入的设计空间落在“平台与技术”这一层，但要通过前面几层才起作用。"],
    todo:"想：先用这个简单版本；“有意义的参与”的具体维度，放到 Ch.4 再展开。"},
   {id:"f334",no:"3.3.4",title:{zh:"本章小结",en:"Chapter summary",ko:"장 요약"},
    claim:"社区侧回答参与是什么，AI 侧回答可以怎样介入，两者对接后，Ch.4 才能讲怎样据此做设计决定。",pts:[]}
  ]}
];
const FWUI={
  title:{zh:"理论框架的结构",en:"Structure of the framework",ko:"프레임워크의 구조"},
  why:{zh:"思路：先拆开两边，社区侧回答“参与是什么”，AI 侧回答“可以怎样介入”，再对接成概念框架。",en:"Idea: decompose each side first (participation; AI intervention), then connect them into a conceptual framework.",ko:"아이디어: 먼저 양쪽을 분해(참여, AI 개입)한 뒤 개념 틀로 연결."},
  st:{ok:{zh:"素材已有",en:"Material in hand",ko:"자료 있음"},part:{zh:"待完善",en:"To refine",ko:"보완 필요"},todo:{zh:"待完善",en:"To refine",ko:"보완 필요"}},
  need:{zh:"备注",en:"Note",ko:"메모"},
  note:{zh:"备注：结构参考同类论文“拆解两边，再提取概念框架”的写法，内容为自己的。",en:"Note: the structure follows the 'decompose both sides, then extract a conceptual framework' pattern; the content is my own.",ko:"메모: 양쪽을 분해한 뒤 개념 틀을 추출하는 방식을 참고, 내용은 직접 구성."}
};
const CUBE=(w=130)=>`<svg viewBox="0 0 140 120" class="ill cube" style="max-width:${w}px" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M70 12L112 34L70 56L28 34Z" fill="#e9defa"/><path d="M28 34L70 56V104L28 82Z" fill="#f2d6bd"/><path d="M70 56L112 34V82L70 104Z" fill="#cfe6da"/><g stroke="none" fill="${INK}" font-size="10" font-weight="600" text-anchor="middle"><text x="70" y="38">${esc(T(D("时机","Timing","시점")))}</text><text x="49" y="76">${esc(T(D("空间","Space","공간")))}</text><text x="91" y="76">${esc(T(D("能动性","Agency","주체성")))}</text></g></svg>`;
Object.assign(LVZ,{
 fwov:()=>{const b=(h,rows)=>`<div class="fb"><h5>${e(h)}</h5>${rows}</div>`;
  const ch=a=>`<div class="chips">${a.map(x=>`<span class="chip">${e(x)}</span>`).join("")}</div>`;
  return `<div class="vz fwov"><div class="fbr">`+
   b(D("3.1 社区参与的构成","3.1 Composition of participation","3.1 참여의 구성"),`<div class="fl2">${e(D("组成部分解构","decompose the parts","구성 부분 분해"))}</div>`+ch([D("人·目的·规则·软件","People · purpose · policy · software","사람·목적·규칙·소프트웨어"),D("场所·活动·角色","Place · activity · role","장소·활동·역할"),D("个体·他人·线索","Self · others · cues","개인·타인·단서")]))+
   `<div class="fmid"><span>⇄</span><small>${e(D("关联分析","connect","연결 분석"))}</small></div>`+
   b(D("3.2 AI 介入的设计空间","3.2 Design space of AI","3.2 AI 설계 공간"),`<div class="cubewrap">${CUBE(120)}<div class="chips">${ch([D("功能：告知·促进·中介·协调","Function: inform · facilitate · mediate · coordinate","기능")]).replace('class="chips"','class="chips"')}</div></div>`)+
   `</div><div class="fdown">↓ <small>${e(D("提取","extract","추출"))}</small></div>`+
   b(D("3.3 概念框架","3.3 Conceptual framework","3.3 개념 틀"),`<div class="fbr2"><div><div class="fl2">${e(D("参与要素 → 设计维度","participation elements → design dimensions","참여 요소 → 설계 차원"))}</div>${ch([D("阶段 → 时机","stage → timing","단계 → 시점"),D("公开/私密 → 空间","public/private → space","공개/비공개 → 공간"),D("自主 → 能动性","autonomy → agency","자율 → 주체성")])}</div><div><div class="fl2">${e(D("有意义参与的分析框架","analysis of meaningful participation","의미 있는 참여 분석 틀"))}</div>${ch([D("个人·关系·社区实践·平台","Personal · relational · practice · platform","개인·관계·실천·플랫폼")])}</div></div>`)+`</div>`},
 f311:()=>{const r=[["people",D("人","People","사람"),D("51 到 70 岁为主的中老年人","mostly aged 51 to 70","51~70세 중심 중장년")],["purpose",D("目的","Purpose","목적"),D("园艺与生活分享","Gardening and daily sharing","원예와 일상 공유")],["policy",D("规则","Policy","규칙"),D("主题提示、安全区、包容不完美","Prompts, safe zone, tolerance of imperfection","주제 제시, 안전지대, 불완전 수용")],["software",D("软件","Software","소프트웨어"),D("微信群，异步","WeChat group, asynchronous","위챗 그룹, 비동기")]];
  return `<div class="vz"><h5>${e(D("四要素在 Gardenverse 里的样子","The four elements in Gardenverse","Gardenverse에서의 네 요소"))}</h5><div class="el4 plain">${r.map(x=>`<div class="el">${ICO[x[0]]()}<div><b>${e(x[1])}</b><small>${e(x[2])}</small></div></div>`).join("")}</div></div>`},
 f312:()=>{const c=[["software",D("场所","Place","장소"),D("异步：摄影组、艺术组、微信群；同步：在线课堂、社交通话","Async: photo/art groups, WeChat; sync: online classes, social calls","비동기: 사진·미술 모임, 위챗; 동기: 온라인 수업, 통화")],["contributor",D("活动","Activity","활동"),D("日常分享、艺术创作、讲座、结构化活动","Daily sharing, art, lectures, structured activities","일상 공유, 창작, 강연, 구조화된 활동")],["leader",D("角色","Role","역할"),D("主动、被动；潜水者到 leader","Active, passive; lurker to leader","능동, 수동; 관찰자에서 리더")]];
  return `<div class="vz"><div class="flow">${c.map(x=>`<div class="fs">${ICO[x[0]]()}<b>${e(x[1])}</b><small>${e(x[2])}</small></div>`).join("")}</div></div>`},
 f313:()=>{const t=[D("观察 ↔ 互动","observing ↔ interacting","관찰 ↔ 상호작용"),D("支持 ↔ 独立","support ↔ independence","지원 ↔ 자립")];
  const bad=[D("个体：自我怀疑","Self: self-doubt","개인: 자기 의심"),D("他人：社会压力","Others: social pressure","타인: 사회적 압력"),D("线索：不知道说什么、怎么说","Cues: what to say, how","단서: 무엇을, 어떻게")];
  const ok=[D("支持性的连接","Supportive connections","지지적 연결"),D("身份的重塑","Reshaped identity","정체성 재형성"),D("线下关系与自信","Offline ties and confidence","오프라인 관계·자신감")];
  return `<div class="vz split"><div class="box bad"><h5>${e(D("障碍","Barriers","장벽"))}</h5><ul>${bad.map(x=>`<li>${e(x)}</li>`).join("")}</ul></div><div class="but"><b>⇄</b>${t.map(x=>`<small>${e(x)}</small>`).join("<br>")}</div><div class="box ok"><h5>${e(D("价值","Value","가치"))}</h5><ul>${ok.map(x=>`<li>${e(x)}</li>`).join("")}</ul></div></div>`},
 f32:()=>`<div class="vz">${SVW(DSg(),"0 0 330 244","dsboard")}</div>`,
 f332:()=>{const m=[[D("参与的阶段：发起、深化、维持","Stage of participation: initiate, deepen, sustain","참여 단계: 시작, 심화, 유지"),D("时机：前、中、后","Timing: before, during, after","시점: 전, 중, 후")],[D("社区里的公开与私密","Public vs private in the community","공개와 비공개"),D("空间：前台、后台（研究 ③）","Space: frontstage, backstage (study ③)","공간: 무대 앞·뒤 (연구 ③)")],[D("参与者的自主：支持 ↔ 独立","Participant autonomy: support ↔ independence","참여자의 자율"),D("能动性：被动到自主","Agency: passive to autonomous","주체성: 수동~자율")],[D("参与的方式与价值","Modes and value of participation","참여 방식과 가치"),D("功能：告知、促进、中介、协调","Function: inform, facilitate, mediate, coordinate","기능")]];
  return `<div class="vz"><div class="cmp head"><span>${e(D("3.1 参与要素","3.1 participation","3.1 참여 요소"))}</span><span></span><span>${e(D("3.2 设计维度","3.2 design dimension","3.2 설계 차원"))}</span></div>${m.map(x=>`<div class="cmp"><div class="box ok">${e(x[0])}</div><span class="arr">→</span><div class="box bad">${e(x[1])}</div></div>`).join("")}</div>`},
 f333:()=>{const L=[D("平台与技术（AI 介入落在这里）","Platform and technology (where AI sits)","플랫폼·기술 (AI 위치)"),D("社区实践与协助","Community practice and facilitation","커뮤니티 실천·촉진"),D("关系","Relationships","관계"),D("个人","Personal","개인")];
  const g=[D("归属","Belonging","소속"),D("表达","Self-expression","자기표현"),D("关系","Relationships","관계"),D("尊严与自主","Dignity & autonomy","존엄·자율"),D("持续连接","Sustained connection","지속적 연결")];
  return `<div class="vz pyr"><div class="pyrL">${L.map((x,i)=>`<div class="pl" style="width:${44+i*18}%">${e(x)}</div>`).join("")}</div><div class="pyrR"><h5>${e(D("落点：有意义的参与","Outcome: meaningful participation","결과: 의미 있는 참여"))}</h5><div class="chips">${g.map(x=>`<span class="chip strong">${e(x)}</span>`).join("")}</div></div></div>`},
 f323:()=>{const R=[
  [D("分析工具","Analytics tools","분석 도구"),D("只处理会议，人做所有决定","Processes the meeting; people decide everything","회의를 처리, 결정은 사람이"),D("MeetMap、MeetingCoach","MeetMap, MeetingCoach","MeetMap, MeetingCoach")],
  [D("受控化身","Controlled avatars","제어형 아바타"),D("人决定化身表现什么","The person decides what the avatar shows","아바타 표현은 사람이 결정"),D("AllTogether","AllTogether","AllTogether")],
  [D("AI 辅助","AI-assisted","AI 보조"),D("AI 准备，人决定用不用","AI prepares; people decide whether to use it","AI가 준비, 사용은 사람이 결정"),D("Visual Captions","Visual Captions","Visual Captions")],
  [D("代理","Proxy","대리인"),D("代替人出席","Attends in a person's place","사람 대신 참석"),D("Dittos、EaseOut","Dittos, EaseOut","Dittos, EaseOut")],
  [D("独立参与者","Independent participant","독립 참여자"),D("有自己的角色，自己决定贡献","Has its own role and chooses its contributions","자기 역할이 있고 기여를 스스로 결정"),D("CLARA、共同主持人","CLARA, co-host","CLARA, 공동 진행자")]];
  return `<div class="vz"><div class="ladder">${R.map((r,i)=>`<div class="lad l${i+1}"><b>${e(r[0])}</b><span>${e(r[1])}</span><small>${e(r[2])}</small></div>`).join("")}</div><div class="ladaxis"><span>${e(D("自主性低","Low autonomy","낮은 자율성"))}</span><i></i><span>${e(D("自主性高","High autonomy","높은 자율성"))}</span></div></div>`},
});
/* ---- 理论框架图（SVG）---- */
const SVW=(inner,vb,cls="")=>`<svg viewBox="${vb}" class="fwsvg ${cls}" role="img" aria-hidden="true" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" font-family="inherit">${inner}</svg>`;
const TXT=(x,y,o,a="start",sz=12,w=500,fill=INK)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" font-weight="${w}" fill="${fill}" stroke="none">${esc(T(o))}</text>`;
const PERS=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-9 22Q-9 9 0 9Q9 9 9 22Z" fill="${c}"/><circle r="7" fill="#fff4e6"/></g>`;
const ARR=(x1,y1,x2,y2,c=INK)=>{const a=Math.atan2(y2-y1,x2-x1),h=7,p=(d)=>`${x2-h*Math.cos(a+d)} ${y2-h*Math.sin(a+d)}`;return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(.45)}L${x2} ${y2}L${p(-.45)}" stroke="${c}"/>`};
const DOMEg=()=>{
  const p=(x,y,c)=>PERS(x,y,c);
  return `<circle cx="100" cy="100" r="86" fill="#fff"/><circle cx="100" cy="100" r="76" stroke-dasharray="6 5" stroke="#9b7fb8"/><circle cx="100" cy="100" r="56" fill="#f1eaf8"/>`+
  `<path d="M100 64L78 92M100 64L122 92M100 64L100 118" stroke="#6b4a8b" stroke-width="1.6"/>`+
  p(78,86,"#cdb9e0")+p(122,86,"#b9d8c9")+p(100,112,"#f2c9a5")+`<circle cx="100" cy="64" r="5" fill="${INK}"/>`+
  `<path d="M26 176Q100 214 174 176" stroke="#6b4a8b" stroke-width="7"/>`+
  `<path d="M172 46L214 32M100 64L214 72M122 92L214 114M148 190L214 168" stroke-width="1.4"/>`+
  TXT(220,36,D("规则","Policy","규칙"),"start",13,600)+TXT(220,76,D("目的","Purpose","목적"),"start",13,600)+TXT(220,118,D("人","People","사람"),"start",13,600)+TXT(220,172,D("软件","Software","소프트웨어"),"start",13,600)};
const DSg=()=>{const rows=[[D("时机","Timing","시점"),[D("前","Before","전"),D("中","During","중"),D("后","After","후")],1],[D("空间","Space","공간"),[D("前台","Front","앞"),D("后台","Back","뒤")],0],[D("能动性","Agency","주체성"),[D("被动","Passive","수동"),D("辅助","Assistive","보조"),D("主动","Proactive","능동"),D("自主","Autonomous","자율")],1],[D("功能","Function","기능"),[D("告知","Inform","알림"),D("促进","Facilitate","촉진"),D("中介","Mediate","중재"),D("协调","Coordinate","조정")],1]];
  let o="";rows.forEach((r,i)=>{const y=10+i*56,n=r[1].length,x0=118,x1=306;
    o+=`<rect x="2" y="${y}" width="78" height="30" rx="15" fill="#f2d6bd" stroke="#c4753a"/>`+TXT(41,y+20,r[0],"middle",13,600)+`<path d="M${x0} ${y+15}H${x1}" stroke="#cdb9e0" stroke-width="4"/>`;
    r[1].forEach((l,j)=>{const x=n==1?x0:x0+(x1-x0)*j/(n-1),sel=j===r[2];o+=`<circle cx="${x}" cy="${y+15}" r="${sel?9:6.5}" fill="${sel?"#6b4a8b":"#fff"}" stroke="#6b4a8b" stroke-width="2"/>`+TXT(x,y+42,l,"middle",10.5,sel?700:400)});});
  o+=TXT(165,238,D("每一排选一个位置 = 一个设计选择","One position per row = one design choice","각 줄에서 한 위치 선택 = 하나의 설계 선택"),"middle",10.5,500,"#6b4a8b");return o};
const CUBEg=()=>`<path d="M100 40L155 70L100 100L45 70Z" fill="#e9defa"/><path d="M45 70L100 100V160L45 130Z" fill="#f2d6bd"/><path d="M100 100L155 70V130L100 160Z" fill="#cfe6da"/>`+
  ARR(100,40,100,12,"#6b4a8b")+ARR(45,130,14,148,"#c4753a")+ARR(155,130,186,148,"#3f7f62")+
  TXT(108,18,D("时机","Timing","시점"),"start",13,600)+TXT(12,166,D("空间","Space","공간"),"start",13,600)+TXT(168,166,D("能动性","Agency","주체성"),"start",13,600);
const MAPg=()=>{
  const dm=[D("时机","Timing","시점"),D("空间","Space","공간"),D("能动性","Agency","주체성"),D("功能","Function","기능")];
  const pt=[D("活动","Activity","활동"),D("场所","Place","장소"),D("角色","Role","역할"),D("张力","Tension","긴장")];
  const y0=14,hh=38,gap=14;let out="";for(let i=0;i<4;i++){const yy=y0+i*(hh+gap)+hh/2;out+=`<path d="M6 ${yy}H56" stroke="#cdb9e0" stroke-width="3"/><circle cx="${[20,36,14,44][i]}" cy="${yy}" r="5.5" fill="#6b4a8b" stroke="none"/>`}
  out+=`<path d="M64 20Q74 20 74 30V120Q74 130 84 130Q74 130 74 140V190Q74 200 64 200" stroke="#9b7fb8"/>`;
  dm.forEach((d,i)=>{const y=y0+i*(hh+gap);out+=`<rect x="90" y="${y}" width="112" height="${hh}" rx="9" fill="#f2d6bd"/>${TXT(146,y+24,d,"middle",12.5,600)}${ARR(206,y+hh/2,236,y+hh/2,"#6b4a8b")}<rect x="240" y="${y}" width="112" height="${hh}" rx="9" fill="${i<3?"#cfe6da":"#f6e7a8"}"/>${TXT(296,y+24,pt[i],"middle",12.5,600)}`});
  out+=`<path d="M358 20Q368 20 368 30V120Q368 130 378 130Q368 130 368 140V190Q368 200 358 200" stroke="#9b7fb8"/>`;
  out+=`<circle cx="428" cy="110" r="40" fill="#fff"/><circle cx="428" cy="110" r="31" fill="#f1eaf8"/>${TXT(428,115,D("参与","Participation","참여"),"middle",12,700)}${ARR(382,110,386,110)}`;
  out+=TXT(146,-2,D("3.2 设计维度","3.2 design","3.2 설계"),"middle",11,600,"#c4753a")+TXT(296,-2,D("3.1 参与的构成","3.1 participation","3.1 참여의 구성"),"middle",11,600,"#3f7f62");
  out+=`<rect x="90" y="232" width="10" height="10" rx="2" fill="#cfe6da"/>`+TXT(106,241,D("情境（3.1.2）","context (3.1.2)","상황(3.1.2)"),"start",10,500)+`<rect x="236" y="232" width="10" height="10" rx="2" fill="#f6e7a8"/>`+TXT(252,241,D("张力（3.1.3）","tension (3.1.3)","긴장(3.1.3)"),"start",10,500);
  return out};
const PYRg=()=>{const L=[D("平台与技术","Platform & tech","플랫폼·기술"),D("社区实践与协助","Practice & facilitation","실천·촉진"),D("关系","Relationships","관계"),D("个人","Personal","개인")];
  const h=38,g=6;let out="";
  L.forEach((l,i)=>{const y=i*(h+g);out+=`<rect x="0" y="${y}" width="190" height="${h}" rx="9" fill="${["#6b4a8b","#cdb9e0","#e3d6f0","#f1eaf8"][i]}" stroke="#6b4a8b"/>`+TXT(95,y+h/2+4.5,l,"middle",12.5,600,i<1?"#fff":INK)});
  const H=4*(h+g)-g;
  out+=ARR(196,H/2,208,H/2,"#6b4a8b")+`<rect x="212" y="0" width="28" height="${H}" rx="6" fill="${INK}"/><text transform="translate(231 ${H/2}) rotate(-90)" text-anchor="middle" font-size="11" font-weight="600" fill="#fff" stroke="none">${esc(T(D("有意义的参与","Meaningful participation","의미 있는 참여")))}</text>`;
  return out};
Object.assign(LVZ,{
 fwov:()=>{
  const panel=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#fff" stroke-width="2.2"/>${TXT(x+18,y+28,t,"start",14,700)}`;
  const pill=(x,y,w,t)=>`<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="#f1eaf8" stroke="#cdb9e0" stroke-width="1.4"/>${TXT(x+w/2,y+15,t,"middle",11,500)}`;
  const inner=panel(8,8,350,290,D("3.1 社区参与的构成","3.1 Composition of participation","3.1 커뮤니티 참여의 구성"))+`<g transform="translate(2 52) scale(.92)">${DOMEg()}</g>`+TXT(140,284,D("社区的构成","Composition","커뮤니티 구성"),"middle",11.5,600,"#3f7f62")+
   `<rect x="272" y="86" width="78" height="62" rx="11" fill="#e6f2ec" stroke="#9fcdb6"/>`+TXT(311,112,D("情境","Context","상황"),"middle",15,700,"#3f7f62")+TXT(311,132,D("场所·活动·角色","place·activity·role","장소·활동·역할"),"middle",9,500)+
   `<rect x="272" y="166" width="78" height="62" rx="11" fill="#fbf3d4" stroke="#e3cf86"/>`+TXT(311,192,D("张力","Tension","긴장"),"middle",15,700,"#8a6d12")+TXT(311,212,D("个体·他人·线索","self·others·cues","개인·타인·단서"),"middle",9.5,500)+
   panel(402,8,350,290,D("3.2 AI 介入的设计空间","3.2 Design space of AI","3.2 AI 설계 공간"))+`<g transform="translate(416 44) scale(.99)">${DSg()}</g>`+
   ARR(366,150,396,150,"#e0a45a")+ARR(396,150,366,150,"#e0a45a")+TXT(381,136,D("关联","link","연결"),"middle",11,600,"#c4753a")+
   `<path d="M380 306V340" stroke="#e0a45a" stroke-width="3"/>`+ARR(380,330,380,344,"#e0a45a")+TXT(392,326,D("提取","extract","추출"),"start",11,600,"#c4753a")+
   panel(8,350,744,310,D("3.3 概念框架","3.3 Conceptual framework","3.3 개념 틀"))+`<g transform="translate(26 396)">${MAPg()}</g>`+TXT(560,392,D("分析框架","Analysis framework","분석 틀"),"middle",11,600,"#6b4a8b")+`<g transform="translate(496 404)">${PYRg()}</g>`;
  return `<div class="vz fwov">${SVW(inner,"0 0 760 672")}</div>`},
 f311:()=>`<div class="vz">${SVW(`<g transform="translate(0 4)">${DOMEg()}</g>`,"0 0 340 220","dome")}<div class="chips" style="justify-content:center;margin-top:6px"><span class="chip">${e(D("人：成员与角色","People: members and roles","사람: 구성원과 역할"))}</span><span class="chip">${e(D("目的：共同兴趣或目标","Purpose: shared interest or goal","목적: 공통 관심·목표"))}</span><span class="chip">${e(D("规则：规范与协助","Policy: norms and facilitation","규칙: 규범·촉진"))}</span><span class="chip">${e(D("软件：支撑交流的平台","Software: the platform","소프트웨어: 플랫폼"))}</span></div></div>`,
 f332:()=>`<div class="vz">${SVW(`<g transform="translate(6 24)">${MAPg()}</g>`,"0 0 480 284","map")}</div>`,
 f333:()=>`<div class="vz pyr"><div>${SVW(`<g transform="translate(8 6)">${PYRg()}</g>`,"0 0 244 176","pyrsvg")}</div><div class="pyrR"><h5>${e(D("落点：有意义的参与","Outcome: meaningful participation","결과: 의미 있는 참여"))}</h5><div class="chips">${[D("归属","Belonging","소속"),D("表达","Self-expression","자기표현"),D("关系","Relationships","관계"),D("尊严与自主","Dignity & autonomy","존엄·자율"),D("持续连接","Sustained connection","지속적 연결")].map(x=>`<span class="chip strong">${e(x)}</span>`).join("")}</div></div></div>`
});
/* ============ Ch.4 设计方法论：五步工具包 ============ */
const DMUI={
  title:{zh:"设计方法论的结构",en:"Structure of the methodology",ko:"설계 방법론의 구조"},
  why:{zh:"思路：由抽象到具体，先说研究视角，再说设计研究过程，最后落到最底层的五步工具包，并由具体研究去使用它。",en:"Idea: turn the two-sided breakdown of Ch.3 into five hands-on steps, each with one tool and one output, merge them into a design concept, then prototype, trial and evaluate.",ko:"아이디어: 3장의 양측 분해를 다섯 단계로 바꾸고, 각 단계에 도구와 산출물을 두어 하나의 설계 개념으로 합친 뒤 프로토타입·시험·평가로 이어 간다."},
  st:FWUI.st,need:FWUI.need,
  note:{zh:"备注：由之前做的 Design Method 构思迭代而来，卡片内容用自己的研究来填。",en:"Note: iterated from my earlier Design Method sketch; the cards are filled with my own studies.",ko:"메모: 이전 Design Method 구상을 발전시킨 것. 카드 내용은 직접 연구로 채움."}
};

const CSCWM=()=>{const W=470,H=300,x0=96,y0=46,cw=170,ch=100,gap=6;
 const cell=(c,r,fill,stk,t1,t2,dash)=>{const x=x0+c*(cw+gap),y=y0+r*(ch+gap);return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="${fill}" stroke="${stk}" stroke-width="${dash?1.5:2.2}" ${dash?'stroke-dasharray="5 4"':''}/>`+TXT(x+cw/2,y+36,t1,"middle",13.5,700,INK)+TXT(x+cw/2,y+58,t2[0],"middle",11.5,500,"#5b5470")+(t2[1]?TXT(x+cw/2,y+75,t2[1],"middle",11.5,500,"#5b5470"):"")};
 let o=TXT(x0+cw/2,28,D("同时 · 同步","Same time · synchronous","같은 시간 · 동기"),"middle",12.5,700)+TXT(x0+cw+gap+cw/2,28,D("不同时 · 异步","Different time · asynchronous","다른 시간 · 비동기"),"middle",12.5,700);
 o+=`<text transform="translate(${x0-18} ${y0+ch/2}) rotate(-90)" text-anchor="middle" font-size="12.5" font-weight="700" fill="${INK}" stroke="none">${esc(T(D("同地","Same place","같은 장소")))}</text><text transform="translate(${x0-18} ${y0+ch+gap+ch/2}) rotate(-90)" text-anchor="middle" font-size="12.5" font-weight="700" fill="${INK}" stroke="none">${esc(T(D("异地（在线）","Remote (online)","원격(온라인)")))}</text>`;
 o+=cell(0,0,"#f4f1f8","#cfc6dc",D("面对面","Face to face","대면"),[D("线下聚会、同地活动","offline meetups","오프라인 모임"),""],1);
 o+=cell(1,0,"#f4f1f8","#cfc6dc",D("同地持续协作","Co-located, ongoing","동일 장소 지속"),[D("社区活动室、公告栏","community rooms, boards","커뮤니티 공간"),""],1);
 o+=cell(0,1,"#cfe6da","#6b4a8b",D("同步在线社区","Synchronous online","동기 온라인"),[D("视频会议、直播、语音群聊","video calls, live, voice","화상회의·라이브"),D("→ 设计实践二（Ch.6）","→ Practice II (Ch.6)","→ 실천 II (6장)")]);
 o+=cell(1,1,"#f2d6bd","#6b4a8b",D("异步在线社区","Asynchronous online","비동기 온라인"),[D("微信群、论坛、兴趣小组","WeChat groups, forums","위챗 그룹·포럼"),D("→ 设计实践一（Ch.5）","→ Practice I (Ch.5)","→ 실천 I (5장)")]);
 return SVW(o,`0 0 ${W} ${H-4}`,"cscwm")};
LVZ.v211m=()=>`<div class="vz cscwv"><h5>${esc(T(D("在线社区有同步和异步两类：这是本研究两项设计实践的来源","Online communities are synchronous or asynchronous: the source of the two design practices","온라인 커뮤니티는 동기와 비동기: 두 설계 실천의 출처")))}</h5>${CSCWM()}<p class="cscwn">${esc(T(D("时间/空间矩阵：CSCW 对协作场景的经典分类（Johansen, 1988）；此图为自绘，只保留“异地”一行并标出本研究的两个关注点。","Time/space matrix: the classic CSCW classification (Johansen, 1988); redrawn here, keeping the remote row and marking the two focuses.","시간/공간 매트릭스: CSCW 고전 분류(Johansen, 1988); 직접 그림.")))}</p></div>`;
const _v211=LVZ.v211;LVZ.v211=()=>_v211()+LVZ.v211m();
const STEPS=[
 {k:"ctx",ico:"software",no:"01",g:0,inp:D("目标社区","Target community","대상 커뮤니티"),name:D("社区情境","Community context","커뮤니티 맥락"),tool:D("社区地图","Community Mapping","커뮤니티 맵"),out:D("目标社区画像","Target community profile","목표 커뮤니티 프로필"),ref:"3.1.1 · 3.1.2"},
 {k:"role",ico:"people",no:"02",g:0,inp:D("目标社区画像","Community profile","커뮤니티 프로필"),name:D("参与角色","Participation roles","참여 역할"),tool:D("角色卡","Role Cards","역할 카드"),out:D("对不同角色的理解","Understanding of roles","역할에 대한 이해"),ref:"3.1.2"},
 {k:"ten",ico:"narrow",no:"03",g:0,inp:D("对角色的理解","Understanding of roles","역할 이해"),name:D("参与张力","Participation tension","참여 긴장"),tool:D("张力卡","Tension Cards","긴장 카드"),out:D("选定的张力","Selected tension","선택한 긴장"),ref:"3.1.3"},
 {k:"ai",ico:"gen",no:"04",g:1,inp:D("选定的张力","Selected tension","선택한 긴장"),name:D("AI 设计空间与映射","AI design space and mapping","AI 설계 공간·매핑"),tool:D("策略卡 + 张力×AI 维度映射表","Strategy cards + tension × AI-dimension map","전략 카드 + 긴장×AI 차원 맵"),out:D("选定的 AI 策略","Chosen AI strategies","선택한 AI 전략"),ref:"3.2 · 3.3.2"},
 {k:"cv",ico:"decide",no:"05",g:2,inp:D("画像 + 张力 + 策略","Profile + tension + strategy","프로필+긴장+전략"),name:D("概念画布","Concept canvas","개념 캔버스"),tool:D("概念画布","Concept Canvas","개념 캔버스"),out:D("一个设计概念","One design concept","하나의 설계 개념"),ref:"3.3"}
];
const GRP=[[D("拆开参与","Unpack participation","참여 분해"),D("对应 3.1","3.1","3.1"),"#cfe6da","#3f7f62"],[D("选择介入","Choose the intervention","개입 선택"),D("对应 3.2","3.2","3.2"),"#f2d6bd","#c4753a"],[D("合成概念","Merge into a concept","개념 합성"),D("对应 3.3","3.3","3.3"),"#e3d6f0","#6b4a8b"]];
const DMC={
 ctx:{rows:[[D("时间","Time","시간"),D("同步 / 异步","Sync / async","동기/비동기")],[D("地点","Place","장소"),D("远程 / 同地","Remote / colocated","원격/동일 장소")],[D("活动类型","Activity","활동 유형"),D("结构化 / 开放讨论","Structured / open","구조화/개방")],[D("频率","Frequency","빈도"),D("一次 / 周期 / 持续","Once / regular / always on","1회/정기/상시")],[D("成员关系","Members","구성원 관계"),D("松散 / 紧密","Loose / close","느슨/긴밀")]],head:D("在每个维度上给目标社区定位","Place the target community on each dimension","각 차원에서 대상 커뮤니티 위치 설정")},
 role:{rows:[[D("角色名","Role name","역할 이름"),D("如：学习型潜水者","e.g. voluntary learner","예: 학습형 관찰자")],[D("核心动机","Motivation","동기"),""],[D("价值","Values","가치"),""],[D("挑战","Challenges","어려움"),""],[D("老年群体特异性","Older-adult specifics","노년층 특성"),""]],ex:[["lurker",D("学习型潜水者","Voluntary learner","학습형 관찰자")],["percept",D("焦虑型潜水者","Anxious observer","불안형 관찰자")],["contributor",D("主动贡献者","Spontaneous contributor","자발적 기여자")],["join",D("支架式贡献者","Scaffolded contributor","비계형 기여자")],["collaborator",D("协作构建者","Collaborative builder","협력적 구축자")]]},
 ten:{rows:[[D("张力名","Tension","긴장 이름"),D("如：参与 ↔ 焦虑","e.g. participation vs anxiety","예: 참여 vs 불안")],[D("描述","Description","설명"),""],[D("相关角色","Related roles","관련 역할"),""],[D("设计提示","Design prompt","설계 프롬프트"),""],[D("探针方向","Probe directions","프로브 방향"),""]],ex:[["",D("观察 ↔ 互动","Observing ↔ interacting","관찰 ↔ 상호작용")],["",D("支持 ↔ 独立","Support ↔ independence","지원 ↔ 자립")],["",D("参与 ↔ 焦虑","Participation ↔ anxiety","참여 ↔ 불안")]]},
 ai:{rows:[[D("功能","Function","기능"),D("告知 · 促进 · 中介 · 协调","Inform · facilitate · mediate · coordinate","알림·촉진·중재·조정")],[D("行为","Behaviour","행동"),D("时机、空间、能动性","timing, space, agency","시점·공간·주체성")],[D("潜在风险","Potential risks","잠재적 위험"),D("干扰、负荷、隐私、公平","disruption, load, privacy, fairness","방해·부담·프라이버시·공정성")]]}
};
Object.assign(LVZ,{
 dmov:()=>{const blk=(c,t,l)=>`<div class="dmb" style="--c:${c}"><h5>${e(t)}</h5>${l}</div>`;
  const chips=a=>`<div class="chips">${a.map(x=>`<span class="chip">${e(x)}</span>`).join("")}</div>`;
  return `<div class="vz dmov"><div class="dmrow">`+
   blk("#cdb9e0",D("Ch.3 框架","Ch.3 framework","3장 프레임워크"),`<div class="dmln"><b>${e(D("社区侧","Community","커뮤니티 측"))}</b>${chips([D("情境","Context","상황"),D("角色","Roles","역할"),D("张力","Tension","긴장")])}</div><div class="dmln"><b>${e(D("AI 侧","AI","AI 측"))}</b>${chips([D("时机","Timing","시점"),D("空间","Space","공간"),D("能动性","Agency","주체성"),D("功能","Function","기능")])}</div>`)+
   `<span class="dma">→</span>`+
   blk("#6b4a8b",D("五步工具包","Five-step toolkit","다섯 단계 툴킷"),`<div class="dmdots">${STEPS.map(s=>`<span class="dd" style="--c:${GRP[s.g][2]}"><i>${s.no}</i>${e(s.name)}</span>`).join("")}</div>`)+
   `<span class="dma">→</span>`+
   blk("#e0a45a",D("原型 · 试用 · 评价","Prototype · trial · evaluate","프로토타입·시험·평가"),chips([D("研究 ②","Study ②","연구 ②"),D("研究 ③","Study ③","연구 ③"),D("研究 ⑤","Study ⑤","연구 ⑤")]))+
   `</div><div class="dmback">↺ ${e(D("试用的结果回头修改卡片和画布","Trial results feed back into the cards and canvas","시험 결과는 카드와 캔버스를 고치는 데 반영"))}</div></div>`},
 dm412:()=>`<div class="vz dm5"><div class="dmgrp">${GRP.map((g,i)=>`<div class="dmg" style="--c:${g[2]};--k:${g[3]};grid-column:span ${[3,1,1][i]}"><b>${e(g[0])}</b><small>${e(g[1])}</small></div>`).join("")}</div>
  <div class="dmcols">${STEPS.map(s=>`<div class="dmcol" style="--c:${GRP[s.g][2]}"><div class="dmst">${ICO[s.ico]()}<span><i>${s.no}</i>${e(s.name)}</span></div><div class="dmin"><small>${e(D("输入","Input","입력"))}</small>${e(s.inp)}</div><div class="dmdn">▼</div><div class="dmtool"><small>${e(D("工具","Tool","도구"))}</small>${e(s.tool)}</div><div class="dmdn">▼</div><div class="dmout"><small>${e(D("产出","Output","산출"))}</small>${e(s.out)}</div></div>`).join("")}</div>
  <div class="dmloop">${e(D("原型 · 试用 · 评价","Prototype · trial · evaluate","프로토타입·시험·평가"))}<span>↺ ${e(D("回到步骤","back to the steps","단계로 복귀"))}</span></div></div>`,
 dmcard:(k)=>{const s=STEPS.find(x=>x.k===k),d=DMC[k];
  const rows=d.rows.map(r=>`<div class="dmr"><dt>${e(r[0])}</dt><dd>${r[1]?e(r[1]):""}</dd></div>`).join("");
  const ex=d.ex?`<div class="dmex"><small>${e(D("例","Examples","예"))}</small>${d.ex.map(x=>`<div class="dmei">${x[0]?ICO[x[0]]():""}<span>${e(x[1])}</span></div>`).join("")}</div>`:"";
  return `<div class="vz dmc${d.ex?"":" one"}"><div class="dmcard" style="--c:${GRP[s.g][2]}"><div class="dmh">${ICO[s.ico]()}<div><small>${e(D("步骤","Step","단계"))} ${s.no} · ${e(D("工具","Tool","도구"))}</small><b>${e(s.tool)}</b></div></div>${d.head?`<p class="dmsub">${e(d.head)}</p>`:""}<dl>${rows}</dl></div>${ex}<div class="dmoutb"><small>${e(D("产出","Output","산출"))}</small><span class="chip strong">${e(s.out)}</span><small class="dmref">${e(D("对应","Maps to","대응"))} ${s.ref}</small></div></div>`},
 dm425:()=>{const slot=[[D("目标社区画像","Target community profile","목표 커뮤니티 프로필"),"#cfe6da","01"],[D("选定的张力","Selected tension","선택한 긴장"),"#cfe6da","03"],[D("选定的 AI 策略","Chosen AI strategy","선택한 AI 전략"),"#f2d6bd","04"]];
  const ln=[D("一句话描述","One-sentence description","한 문장 설명"),D("预期行为","Intended behaviour","기대 행동"),D("期望达成的效果","Achievement","달성 효과"),D("风险与伦理","Risk and ethics","위험과 윤리")];
  return `<div class="vz dmcv"><div class="dmslots">${slot.map(x=>`<div class="dmsl" style="--c:${x[1]}"><i>${x[2]}</i>${e(x[0])}</div>`).join('<span class="dma">+</span>')}</div><div class="dmdn">▼</div><div class="dmlines">${ln.map(x=>`<div class="dml">${e(x)}</div>`).join("")}</div><div class="dmoutb"><small>${e(D("产出","Output","산출"))}</small><span class="chip strong">${e(STEPS[4].out)}</span><small class="dmref">${e(D("对应","Maps to","대응"))} 3.3</small></div></div>`},
 dm432:()=>{const r=[["s1",D("Gardenverse 民族志（异步）","Gardenverse ethnography (async)","Gardenverse 민족지(비동기)"),[1,2,3],D("提供情境、角色、张力的卡片内容","fills the context, role and tension cards","맥락·역할·긴장 카드 내용 제공")],["s7",D("系统综述（同步）","Systematic review (sync)","체계적 고찰(동기)"),[4],D("提供 AI 策略卡的内容","fills the AI strategy cards","AI 전략 카드 내용 제공")],["s2",D("WOz AI 介入","WOz AI intervention","WOz AI 개입"),[1,2,3,4,5],D("用五步得出一个介入，并试用","derive one intervention with the five steps and trial it","다섯 단계로 개입을 도출하고 시험")],["s3",D("Public / Private AI 系统","Public / Private AI system","공개/비공개 AI 시스템"),[5],D("在异步社区里实现并检验概念","build and test a concept in an async community","비동기 커뮤니티에서 개념 구현·검증")],["s5",D("视频会议工具","Videoconference tool","화상회의 도구"),[5],D("在同步社区里实现并检验概念","build and test a concept in a sync community","동기 커뮤니티에서 개념 구현·검증")]];
  return `<div class="vz dms">${r.map(x=>`<div class="dmsr"><span class="stpill"><b>${S[x[0]].no}</b>${e(x[1])}</span><span class="dmd">${[1,2,3,4,5].map(n=>`<i class="${x[2].includes(n)?"on":""}">${n}</i>`).join("")}</span><span class="dmt">${e(x[3])}</span></div>`).join("")}</div>`}
});
const DM=[
 {id:"f41",no:"4.1",rq:"RQ2 · RQ3",st:"part",
  title:D("研究视角与方法框架","Research perspective and methodological framework","연구 관점과 방법론 틀"),
  kw:{zh:["研究视角","设计研究过程","五步工具包"],en:["Research perspective","Design research process","Five-step toolkit"],ko:["연구 관점","설계 연구 과정","다섯 단계 툴킷"]},
  role:{zh:"先交代研究视角与方法的层次，再说明过程与工具包的关系",en:"Why this way and which phases, then down to the toolkit",ko:"왜 이렇게, 어떤 단계로, 그리고 툴킷으로"},
  subs:[
   {id:"f411",no:"4.1.1",title:D("研究视角：以设计作为研究参与的途径","Research perspective: design as a way of studying participation","연구 관점: 참여를 연구하는 방식으로서의 설계"),
    claim:"本研究把设计当作产生知识的方式：在具体社区里做出 AI 介入的设计并试用，从中得到对参与的理解、对设计空间的认识，以及对方法本身的改进。",
    pts:["从情境出发，而不是从技术功能出发：同一种 AI 放进不同的社区，效果不同；绪论里现有方案的不足，正是对情境理解不够，停留在功能层面。","目标是有意义的参与，而不是活跃度：设计的好坏，用 3.3.3 的层面去看，而不是看发帖数和停留时间（2.1.4）。","知识来自反复的设计与试用：框架和工具包都不是一次定稿，要在各项研究里被使用，也被修改。"],
    todo:"补：设计研究（research through design）一类研究视角的出处，以及本研究和它的异同；这里先写自己的立场，不照搬别人的说法。"},
   {id:"f412",no:"4.1.2",title:D("方法的层次结构","Hierarchy of the method","방법의 위계 구조"),
    claim:"方法分四层，由抽象到具体：研究视角、设计研究过程、五步工具包、具体研究。",
    pts:["研究视角回答为什么这样做。","设计研究过程回答分几个阶段，每个阶段得到什么知识。","五步工具包是最底层的使用工具，回答每一步用什么、产出什么。","具体研究回答在哪个社区、用什么材料去使用它。","产出有两类：一类是针对具体社区的设计概念；另一类是可复用的成果，包括策略卡、张力-策略映射表，以及回流后修订的框架。"]},
   {id:"f413",no:"4.1.3",viz:"dmproc",title:D("设计研究过程：阶段划分与知识回流","Design research process: phases and knowledge feedback","설계 연구 과정: 네 단계와 지식 환류"),
    claim:"过程分四个阶段：理解参与、构想介入、合成与试用、评价与抽象；每个阶段产出一种知识，最后回流到 Ch.3 的框架。",
    pts:["理解参与（分析现状）：看清这个社区里参与是怎样发生的，哪里卡住；得到对参与的理解（RQ1）。","构想介入（投射理想）：想象 AI 可以怎样介入；得到 AI 介入的设计空间（RQ2）。","合成与试用（整合现实）：合成设计概念，做成原型去试用；得到设计概念与方法（RQ3）。","评价与抽象：对照框架检验，再把结果抽象成三类洞察回流：对参与的认识（回到 3.1）、对 AI 介入的认识（回到 3.2）、对方法的认识（回到工具包），形成下一轮的起点。"],
    todo:"补：三段式（分析、投射、整合）的出处。"},
   {id:"f414",no:"4.1.4",viz:"dm412",title:D("设计工具包在过程中的位置","Position of the design toolkit in the process","설계 툴킷의 위치"),
    claim:"五步工具包是过程里最具体的一层：前三步落在“理解参与”，第四步落在“构想介入”，第五步和之后的原型试用落在“合成与试用”。",
    pts:["步骤 01 社区情境、02 参与角色、03 参与张力，对应 3.1 的情境、角色、张力。","步骤 04 AI 设计空间与映射，对应 3.2 与 3.3.2：把选定的张力翻译成 AI 策略。","步骤 05 概念画布，把前面的产出合成一个设计概念，对应 3.3 的概念框架。"],
    todo:"补：同类设计方法（设计工具包、卡片类方法）的文献，说明这套工具包和它们的不同。"}
  ]},
 {id:"f42",no:"4.2",rq:"RQ2",st:"part",
  title:D("设计工具包：从参与情境到 AI 介入概念","Design toolkit: from participation context to AI intervention concept","설계 툴킷: 참여 맥락에서 AI 개입 개념까지"),
  kw:{zh:["社区地图","角色卡","张力卡","策略卡与映射表","概念画布"],en:["Community map","Role cards","Tension cards","AI strategy cards","Concept canvas"],ko:["커뮤니티 맵","역할 카드","긴장 카드","AI 전략 카드","개념 캔버스"]},
  role:{zh:"逐步说明每个工具的输入、使用方式与产出",en:"How each tool is used and what it produces",ko:"각 도구의 사용법과 산출물"},
  subs:[
   {id:"f421",no:"4.2.1",viz:"dm_ctx",src:["s1","s7"],title:D("步骤 01 刻画社区情境：社区地图","Step 01 Community context: community map","단계 01 커뮤니티 맥락: 커뮤니티 맵"),
    claim:"先说清楚要设计的是一个什么样的社区。",
    pts:["工具是社区地图：沿几个维度给目标社区定位，包括时间（同步或异步）、地点（远程或同地）、活动类型（结构化或开放讨论）、频率、成员关系（松散或紧密）。","对应 3.1.1 和 3.1.2 里的构成与情境（场所、活动）。","产出：目标社区画像。"],
    todo:"想：候选维度还有话题氛围、社区规模、身份隐匿度（影响发言压力），要不要放进来；同步与异步的取值分别来自 ⑦ 和 ①。"},
   {id:"f422",no:"4.2.2",viz:"dm_role",src:["s1"],title:D("步骤 02 界定参与角色：角色卡","Step 02 Participation roles: role cards","단계 02 참여 역할: 역할 카드"),
    claim:"不同的人用不同的方式参与，设计之前先理解这些方式。",
    pts:["工具是角色卡，每张卡写角色名、核心动机、价值、挑战，必要时补充老年群体的特异性。","现在有五种角色的雏形：学习型潜水者、焦虑型潜水者、主动贡献者、支架式贡献者、协作构建者。","对应 3.1.2 里的角色。产出：对不同角色参与方式的理解。"],
    todo:"想：这五种角色和 2.1.2 的潜水者、contributor、collaborator、leader 怎么对应，是同一条线上的细分，还是另一个维度；角色卡的内容要用 Gardenverse 的观察来支撑。"},
   {id:"f423",no:"4.2.3",viz:"dm_ten",src:["s1"],title:D("步骤 03 识别参与张力：张力卡","Step 03 Participation tension: tension cards","단계 03 참여 긴장: 긴장 카드"),
    claim:"弄清参与为什么变得困难，并选定这次要处理的张力。",
    pts:["工具是张力卡，每张卡写张力名（如参与与焦虑）、描述、相关角色、设计提示、可以尝试的探针方向。","对应 3.1.3：张力来自个体、他人、线索，表现为障碍与价值的拉扯，以及观察与互动、支持与独立。","产出：选定的一个张力。"],
    todo:"想：张力卡的初稿从 Gardenverse 的障碍与价值里提取。"},
   {id:"f424",no:"4.2.4",viz:"dm_ai",src:["s7"],title:D("步骤 04 选择 AI 介入：策略卡与映射表","Step 04 AI design space and mapping","단계 04 AI 설계 공간과 매핑"),
    claim:"这是从“理解”翻译成“设计”的核心一步：针对选定的张力，选择 AI 可以怎样介入。",
    pts:["工具有两件：AI 支持策略卡（每张写功能、行为、潜在风险），以及张力 × AI 维度映射表。","映射表的行是步骤 03 的张力，列是 3.2 的时机、空间、能动性、功能，格子里写设计策略；它的理论依据是 3.3.2 的对接：时机、空间、能动性对应参与的情境，功能对应参与的张力。","策略卡的内容来自系统综述 ⑦ 的目的、技术层次、形态与风险。","产出：针对选定张力的 AI 策略；映射表本身可以复用到别的社区。"],
    todo:"想：映射表先用 Gardenverse 里的张力和综述 ⑦ 里的策略填初稿；② 的 WOz 结果用来检验格子是否成立；策略卡一共做多少张，风险一栏要和 ⑦ 的“限制与张力”对上。"},
   {id:"f425",no:"4.2.5",viz:"dm425",title:D("步骤 05 合成设计概念：概念画布","Step 05 Concept canvas","단계 05 개념 캔버스"),
    claim:"把前面的选择放到一张画布上，合成一个设计概念。",
    pts:["画布上方三格放前面的产出：目标社区画像、选定的张力、选定的 AI 策略。","下方四行写：一句话描述、预期行为、期望达成的效果、风险与伦理。","产出：一个设计概念，交给原型与试用。"],
    todo:"想：“期望达成的效果”是否按 3.3.3 的四个层面来写。"}
  ]},
 {id:"f43",no:"4.3",rq:"RQ2 · RQ3",st:"todo",
  title:D("工具包的使用与评价","Use and evaluation of the toolkit","툴킷의 활용과 평가"),
  kw:{zh:["研究者使用","工作坊共同设计","评价"],en:["Researcher use","Workshop","Evaluation"],ko:["연구자 사용","워크숍","평가"]},
  role:{zh:"说明方法的两种用法，以及怎样评价",en:"Two ways of using the method, and how to evaluate",ko:"방법의 두 가지 사용법과 평가"},
  subs:[
   {id:"f431",no:"4.3.1",title:D("使用方式：研究者使用与工作坊共同设计","Modes of use: researcher-led and workshop co-design","사용 방식: 연구자 주도와 워크숍 공동 설계"),
    claim:"同一套工具包，既用来得出原型，也用来和参与者一起设计。",
    pts:["研究者用：按五步得出介入概念，再做成原型去试用（研究 ② ③ ⑤）。","工作坊里参与者用：同一套卡片分三个阶段，先画出自己熟悉的社区，再想技术怎样介入，最后检视伦理与信任的边界；每组填一张概念设计图，共得到 4 份概念。","各项研究与五个步骤的对应关系，见 4.4.1。"],
    todo:"想：OzCHI 工作坊要不要在这里作为一项研究列出来，目前只写在这里；工作坊的结果可以用来检验卡片是否好用。"},
   {id:"f433",no:"4.3.2",title:D("设计的评价：回到理论框架检验","Evaluation: testing designs against the theoretical framework","설계 평가: 이론적 틀에 비추어 검증"),
    claim:"用 Ch.3 的框架检验设计是否改善了有意义的参与。",
    pts:["对照 3.3.3 的四个层面，看参与的体验有没有变化。","对照步骤 03 选定的张力，看它有没有缓和；同时看步骤 04 里列出的风险有没有出现。"],
    todo:"补：评价的指标与方法（访谈、观察、问卷），放到 Ch.5 和 Ch.6 里分别写。"}
  ]},
 {id:"fA",no:"4.4",rq:"RQ2 · RQ3",st:"todo",
  title:D("本章小结：方法与各项研究的对应","Chapter summary: the method and the studies","장 요약: 방법과 개별 연구의 대응"),
  kw:{zh:["研究与步骤","小结"],en:["Studies and steps","Summary"],ko:["연구와 단계","요약"]},
  role:{zh:"说明每项研究用到五步里的哪几步，并总结本章",en:"Which steps each study uses, and the chapter summary",ko:"각 연구가 사용하는 단계와 장 요약"},
  subs:[
   {id:"fA1",no:"4.4.1",viz:"dm432",src:["s1","s7","s2","s3","s5"],title:D("各项研究在方法中的位置","Where each study sits in the method","방법 속 각 연구의 위치"),
    claim:"各项研究分别扮演两种角色：给卡片提供内容，或者检验卡片得出的概念。",
    pts:["① Gardenverse 民族志（异步）提供步骤 01–03 的内容；⑦ 系统综述（同步）提供步骤 04 的内容。","② WOz 研究用五步得出一个介入并试用；③ 和 ⑤ 分别在异步、同步社区里实现并检验概念。"],
    todo:"想：异步这一侧缺少像 ⑦ 那样的综述，同步这一侧缺少像 ① 那样的民族志，卡片内容怎样补齐，和文献综述的安排一起想。"},
   {id:"f434",no:"4.4.2",title:D("小结","Summary","요약"),
    claim:"方法由抽象到具体分四层，五步工具包是最底层；各项研究或者给卡片提供内容，或者用来检验概念，Ch.5 和 Ch.6 分别在异步与同步社区里使用它。",pts:[]}
  ]}
];
Object.assign(LVZ,{dmmap:()=>{const dims=[D("时机","Timing","시점"),D("空间","Space","공간"),D("能动性","Agency","주체성"),D("功能","Function","기능")],ten=[D("观察 ↔ 互动","Observing ↔ interacting","관찰 ↔ 상호작용"),D("支持 ↔ 独立","Support ↔ independence","지원 ↔ 자립"),D("参与 ↔ 焦虑","Participation ↔ anxiety","참여 ↔ 불안")];
  return `<div class="vz dmmapw"><div class="dmmh"><b>${e(D("张力 × AI 维度映射表","Tension × AI-dimension map","긴장×AI 차원 맵"))}</b><small>${e(D("格子里写设计策略，来自策略卡","Cells hold design strategies from the cards","셀에는 전략 카드의 설계 전략"))}</small></div><div class="dmmap"><span></span>${dims.map(d=>`<span class="mh">${e(d)}</span>`).join("")}${ten.map(t=>`<span class="mr">${e(t)}</span>${dims.map(()=>`<span class="mc"></span>`).join("")}`).join("")}</div><div class="dmmo"><small>${e(D("产出","Output","산출"))}</small><span class="chip strong">${e(D("选定的 AI 策略","Chosen AI strategies","선택한 AI 전략"))}</span><span class="chip strong">${e(D("可复用的张力-策略映射","Reusable tension-strategy map","재사용 가능한 긴장-전략 맵"))}</span><small class="dmref">${e(D("对应","Maps to","대응"))} 3.2 · 3.3.2</small></div></div>`},dm_ai2:()=>LVZ.dmcard("ai")+LVZ.dmmap()});
Object.assign(LVZ,{dm_ctx:()=>LVZ.dmcard("ctx"),dm_role:()=>LVZ.dmcard("role"),dm_ten:()=>LVZ.dmcard("ten"),dm_ai:()=>LVZ.dm_ai2()});

Object.assign(LVZ,{
 dmov:()=>{const L=[
   [D("研究视角","Research perspective","연구 관점"),D("为什么这样做","Why this way","왜 이렇게"),[D("从情境出发","start from context","맥락에서 출발"),D("目标是有意义的参与","aim at meaningful participation","의미 있는 참여가 목표"),D("知识来自反复试用","knowledge from iteration","반복에서 얻는 지식")],"#3b2a52","#fff"],
   [D("设计研究过程","Design research process","설계 연구 과정"),D("分几个阶段","Which phases","어떤 단계"),[D("理解参与","understand","참여 이해"),D("构想介入","envision","개입 구상"),D("合成与试用","synthesise and trial","합성·시험"),D("评价与抽象","evaluate and abstract","평가·추상화")],"#6b4a8b","#fff"],
   [D("五步工具包","Five-step toolkit","다섯 단계 툴킷"),D("每一步用什么","What each step uses","각 단계의 도구"),[D("社区地图","community map","커뮤니티 맵"),D("角色卡","role cards","역할 카드"),D("张力卡","tension cards","긴장 카드"),D("AI 策略卡","AI strategy cards","AI 전략 카드"),D("张力×AI 映射表","tension × AI map","긴장×AI 맵"),D("概念画布","concept canvas","개념 캔버스")],"#cdb9e0",INK],
   [D("具体研究","Concrete studies","구체적 연구"),D("在哪里用","Where it is used","어디서 사용"),[D("① ⑦ 提供卡片内容","① ⑦ fill the cards","①⑦ 카드 내용"),D("② ③ ⑤ 试用并检验","② ③ ⑤ trial and test","②③⑤ 시험·검증")],"#f1eaf8",INK]];
  return `<div class="vz dmlev"><div class="dmax"><span>${e(D("抽象","abstract","추상"))}</span><i></i><span>${e(D("具体","concrete","구체"))}</span></div><div class="dmlv">${L.map((r,i)=>`${i?'<div class="dmdn">▼</div>':""}<div class="dmrw"><div class="dmtag" style="background:${r[3]};color:${r[4]}"><b>${e(r[0])}</b><small>${e(r[1])}</small></div><div class="chips">${r[2].map(x=>`<span class="chip">${e(x)}</span>`).join("")}</div></div>`).join("")}</div></div>`},
 dmproc:()=>{const ph=[[D("理解参与","Understand participation","참여 이해"),D("分析现状","what is","현상 분석"),"#cfe6da",[D("01 社区情境","01 context","01 맥락"),D("02 参与角色","02 roles","02 역할"),D("03 参与张力","03 tension","03 긴장")],D("对参与的理解","Understanding of participation","참여에 대한 이해"),"RQ1"],
   [D("构想介入","Envision intervention","개입 구상"),D("投射理想","what shall be","이상 투사"),"#f2d6bd",[D("04 AI 设计空间与映射","04 AI space and mapping","04 AI 공간·매핑")],D("AI 介入的设计空间","Design space of AI","AI 개입 설계 공간"),"RQ2"],
   [D("合成与试用","Synthesise and trial","합성·시험"),D("整合现实","what is to be","현실 통합"),"#e3d6f0",[D("05 概念画布","05 canvas","05 캔버스"),D("原型 · 试用","prototype · trial","프로토타입·시험")],D("设计概念与原型","Concepts and prototypes","설계 개념·프로토타입"),"RQ3"],
   [D("评价与抽象","Evaluate and abstract","평가·추상화"),D("回到框架","back to the framework","프레임워크로"),"#fbf3d4",[D("对照 3.3.3 的四个层面","against the four layers (3.3.3)","3.3.3의 네 층위"),D("对照选定的张力与风险","against the tension and risks","선택한 긴장·위험")],D("三类洞察回流","Three kinds of insight","세 가지 통찰 환류"),D("参与 · AI · 方法","participation · AI · method","참여·AI·방법")]];
  let o="";const W=182,G=8,x0=6;
  ph.forEach((p,i)=>{const x=x0+i*(W+G);
    o+=`<path d="M${x} 52H${x+W-14}L${x+W} 78L${x+W-14} 104H${x}L${x+14} 78Z" fill="${p[2]}"/>`+TXT(x+W/2,76,p[0],"middle",13.5,700)+TXT(x+W/2,93,p[1],"middle",10.5,400,"#6b6075");
    p[3].forEach((t,j)=>{o+=TXT(x+W/2,128+j*17,t,"middle",11,500)});
    o+=`<path d="M${x+W/2} 108V116" stroke="#cdb9e0" stroke-dasharray="3 3"/>`;
    o+=`<rect x="${x+6}" y="176" width="${W-18}" height="44" rx="9" fill="#fff" stroke="#cdb9e0"/>`+TXT(x+W/2-3,194,p[4],"middle",11,600)+TXT(x+W/2-3,211,typeof p[5]==="string"?D(p[5],p[5],p[5]):p[5],"middle",10,500,"#6b4a8b");});
  o+=`<path d="M${x0+3*(W+G)+W/2} 46C${x0+3*(W+G)+W/2} -16 ${x0+W/2} -16 ${x0+W/2} 44" stroke="#c4753a" stroke-width="2" stroke-dasharray="5 4"/>`+ARR(x0+W/2,38,x0+W/2,50,"#c4753a")+TXT(392,32,D("知识回流：三类洞察回到 3.1、3.2 和工具包","Knowledge flows back: three kinds of insight return to 3.1, 3.2 and the toolkit","지식 환류: 세 가지 통찰이 3.1, 3.2, 툴킷으로"),"middle",11,600,"#c4753a");
  return `<div class="vz">${SVW(o,"0 -4 780 236","dmprocsvg")}</div>`}
});
/* ===== Ch.5 设计实践 I：异步社区（小植 XiaoZhi）===== */
const PRUI={
  title:{zh:"这一章的故事线",en:"Storyline of this chapter",ko:"이 장의 줄거리"},
  why:{zh:"思路：参考设计实践类章节的写法——背景与目标、用户洞察、概念构建、设计实现、结果验证，最后用这个案例检验 Ch.3 的框架和 Ch.4 的方法。",en:"Idea: told as a story — see the problem, run a pilot, draw an insight, design a dual-channel bot, prototype it and preview the experiment.",ko:"아이디어: 문제 → 시범 연구 → 통찰 → 이중 채널 봇 설계 → 프로토타입과 실험 예고의 순서로 서술."},
  st:FWUI.st,need:FWUI.need,
  note:{zh:"备注：实践一 = 小植（XiaoZhi），面向老年人微信群的双通道对话智能体；内容来自我自己的作品集和论文思路，图为重新绘制。",en:"Note: Practice I = XiaoZhi, a dual-channel chatbot for older adults' WeChat groups; content is from my own portfolio PDF, figures are redrawn.",ko:"메모: 실천 I = 샤오즈, 노년층 위챗 그룹용 이중 채널 챗봇. 내용은 내 포트폴리오 PDF, 그림은 새로 그림."}
};
const PRA=[ /* 参考「设计实践」类章节：背景与目标 → 用户洞察 → 概念构建 → 设计实现 → 结果验证 → 小结 */
 {id:"p51",no:"5.1",rq:"RQ2 · RQ3",st:"ok",title:D("设计案例的背景与目标","Background and goals of the design case","설계 사례의 배경과 목표"),
  kw:{zh:["微信群","参与负担","单一公共通道","双通道"],en:["WeChat group","Participation burden","Single public channel","Dual channel"],ko:["위챗 그룹","참여 부담","단일 공개 채널","이중 채널"]},
  role:{zh:"说清为什么选微信群、为什么需要双通道",en:"Why WeChat groups and why two channels",ko:"왜 위챗 그룹, 왜 두 채널인가"},
  subs:[
   {id:"f511",no:"5.1.1",viz:"pr51",title:D("背景：群里人很多，说话的很少","Background: many members, few speakers","배경: 많은 구성원, 적은 발언"),
    claim:"线上兴趣社群里大多数人只看不说；在实时、线性的微信群里，公开发言既有价值，也有社交负担。",
    pts:["公开分享是成果展示和身份建构，但求助、失败、基础问题会让人担心暴露能力不足。","微信群是老年人最常用的平台，不需要额外学习，但刷屏和连续追问会被感知为打扰，成员会自我约束。"],
    todo:"补：> 80% 的出处；三种顾虑和 Ch.2 的影响因素、Ch.3 的张力怎样对上。"},
   {id:"f512",no:"5.1.2",viz:"pr512",title:D("目标：用前台与后台两个通道协调互动","Goal: coordinate with a front and a back channel","목표: 앞·뒤 두 채널로 조율"),
    claim:"已有的群聊智能体多只在一个公共通道里互动，处理不了基础、情感化、个人化的需求；本章设计双通道智能体：群聊是前台，私聊是后台。",
    pts:["选植物作切入：植物养护贴近日常，同时包含成果展示、经验分享、失败隐藏和个人化求助，适合研究公共与私人的边界。","本章同时用这个设计案例验证 Ch.3 的框架和 Ch.4 的方法（见 5.5）。"]}]},
 {id:"p52",no:"5.2",rq:"RQ2",st:"ok",title:D("用户洞察：从阶段一试点得到的设计依据","User insight: evidence from the phase-1 pilot","사용자 통찰: 1단계 시범의 근거"),
  kw:{zh:["Wizard-of-Oz","不完美的同伴","台前 / 幕后"],en:["Wizard-of-Oz","Imperfect companion","Front / backstage"],ko:["Wizard-of-Oz","불완전한 동료","무대 앞/뒤"]},
  role:{zh:"先用半自动的小植进群，从使用中看出单通道不够",en:"A semi-automatic XiaoZhi joins groups; single channel proves insufficient",ko:"반자동 샤오즈로 단일 채널의 한계 확인"},
  subs:[
   {id:"f521",no:"5.2.1",viz:"pr52",src:["s2"],title:D("试点研究：半自动化的 Wizard-of-Oz 部署","Pilot: a semi-automated Wizard-of-Oz deployment","시범: 반자동 Wizard-of-Oz"),
    claim:"3 个月、3 个真实群聊、31 位成员、12 位深度访谈；机器人背后由研究员接力。",
    pts:["状态：已完成，阶段性成果发表于 CHI EA '26。"],
    todo:"想：试点放在本章作为设计依据（用户洞察），不当作验证；验证交给 5.5 的技术探针。"},
   {id:"f522",no:"5.2.2",viz:"pr53",src:["s2"],title:D("发现：小植是「不完美的同伴」","Finding: an imperfect companion","발견: 불완전한 동료"),
    claim:"小植被看作有情感、也有分寸的同伴，而不是万能的专家。",
    pts:["依据：12 位访谈和 3 个月群聊记录的反思性主题分析。"]},
   {id:"f523",no:"5.2.3",viz:"pr54",title:D("洞察：单一公共通道不够，帮助要挪到「幕后」","Insight: one public channel is not enough","통찰: 단일 공개 채널은 부족"),
    claim:"小植分担了一部分社交压力，但成员仍担心琐碎或太具体的问题会刷屏，仍焦虑在公开场合暴露知识空白。",
    pts:[],
    todo:"想：这个洞察对应 Ch.3 的「观察 ↔ 互动」张力，和 Ch.4 步骤 03 怎样衔接，在 5.3.1 里写。"}]},
 {id:"p53",no:"5.3",rq:"RQ2 · RQ3",st:"part",title:D("概念构建：沿五步得出双通道智能体","Concept building: the dual-channel agent through five steps","개념 구성: 다섯 단계로 이중 채널 에이전트"),
  kw:{zh:["五步工具包","张力 × AI 维度","角色目标","情境 × 前后台"],en:["Five-step toolkit","Tension × AI dimension","Role goal","Situation × front/back"],ko:["다섯 단계 툴킷","긴장×AI 차원","역할 목표","상황×앞/뒤"]},
  role:{zh:"把 Ch.4 的五步用在这个案例上，一步一步推出设计概念",en:"Apply the five steps of Ch.4 to this case",ko:"4장의 다섯 단계를 이 사례에 적용"},
  subs:[
   {id:"f531",no:"5.3.1",viz:"pr581",title:D("五个步骤在这个案例里的对应","The five steps in this case","이 사례에서의 다섯 단계"),
    claim:"每一步的输入、选择和产出，在案例里各对应什么。",
    pts:[]},
   {id:"f532",no:"5.3.2",viz:"pr552",title:D("参与角色与目标：沿角色链往上走","Roles and goal: moving up the role chain","역할과 목표: 역할 사슬"),
    claim:"设计的目标不是让人多说话，而是帮他从潜水者一步步走到引领者。",
    pts:[],
    todo:"想：这里的角色链和 2.1.2、步骤 02 的角色卡是同一套吗（见待确认：五个角色还是四个角色）。"},
   {id:"f533",no:"5.3.3",viz:"pr553",title:D("AI 策略：四种群聊情境，前台与后台各有对策","AI strategies: four situations, front and back","AI 전략: 네 상황, 앞과 뒤"),
    claim:"同一种情境下，台前面向全群，幕后面向个人，做的事不一样。",pts:[]},
   {id:"f534",no:"5.3.4",viz:"pr551",title:D("设计概念：前台主持，后台陪练","Design concept: host in front, coach behind","설계 개념: 앞에서 진행, 뒤에서 코칭"),
    claim:"群聊机器人在台前主持与引导，私聊机器人在幕后教练与陪伴，两者合起来赋能参与者。",pts:[]}]},
 {id:"p54",no:"5.4",rq:"RQ3",st:"part",title:D("设计实现：作为技术探针的小植 V1–V4","Design realisation: XiaoZhi V1–V4 as a technology probe","설계 구현: 기술 프로브 샤오즈 V1–V4"),
  kw:{zh:["技术探针","V1–V4","Coze 智能体","触发规则"],en:["Technology probe","V1–V4","Coze agents","Trigger rules"],ko:["기술 프로브","V1–V4","Coze 에이전트","트리거 규칙"]},
  role:{zh:"小植不是一次做完，而是在部署中分四个版本逐步长出来",en:"XiaoZhi evolves in four versions during deployment",ko:"배치 중 네 버전으로 진화"},
  subs:[
   {id:"f541",no:"5.4.1",viz:"pr541",src:["s3"],title:D("四个版本：由轻量存在到关系连接","Four versions: from light presence to connections","네 버전: 가벼운 존재에서 연결로"),
    claim:"每个版本只回答一个问题，前一个版本的结果决定下一个版本做什么。",
    pts:["V1 第 2 周：轻量存在的植物陪伴者；V2 第 4 周：分享专业知识与前后台切换；V3 第 6 周：私聊知识回流与社区知识库；V4 第 8 周：成员关系网络与社区连接。"],
    todo:"补：每个版本的功能细节与观察指标放正文还是附录。"},
   {id:"f542",no:"5.4.2",viz:"pr561",src:["s3"],title:D("系统怎样运行","How the system runs","시스템 작동 방식"),
    claim:"群消息进来，先判断意图，再分发给前台或后台智能体，生成回复后发出，或作为草稿等本人确认。",pts:[],
    todo:"补：开发进度（目前开发中）；提示词与知识库的细节放附录还是正文。"},
   {id:"f543",no:"5.4.3",viz:"pr562",title:D("什么时候出手：触发规则与设计原则","When to act: triggers and principles","언제 개입할까"),
    claim:"机器人有明确的出手条件，并且有三条克制的原则，保留用户沉默的权利。",
    pts:["伦理底线：V3 的知识回流要用户授权并匿名；V4 只能基于公开群聊建立连接，不能基于私聊内容把人连起来，除非用户明确同意。"]}]},
 {id:"p55",no:"5.5",rq:"RQ2 · RQ3",st:"todo",title:D("结果验证：验证框架与方法","Verification: testing the framework and the method","결과 검증: 틀과 방법의 검증"),
  kw:{zh:["验证框架（Ch.3）","验证方法（Ch.4）","技术探针部署"],en:["Verify the framework (Ch.3)","Verify the method (Ch.4)","Probe deployment"],ko:["틀 검증(3장)","방법 검증(4장)","프로브 배치"]},
  role:{zh:"用探针的部署来检验：框架解释得了吗，方法推得出吗",en:"Use the deployment to test whether the framework explains and the method derives",ko:"배치를 통해 틀의 설명력과 방법의 도출력을 검증"},
  subs:[
   {id:"f551",no:"5.5.1",viz:"pr571",src:["s3"],title:D("实验设计：部署与观察","Study design: deployment and observation","연구 설계: 배치와 관찰"),
    claim:"在老年人的微信兴趣群里部署小植，随版本推进持续观察。",
    pts:[],
    todo:"补：部署共 8 周（V1 第 2 周、V2 第 4 周、V3 第 6 周、V4 第 8 周）；第 1 周是否作基线、测量什么、怎样和基线比，还要定。"},
   {id:"f552",no:"5.5.2",viz:"pr5v",title:D("验证什么：框架与方法各问一个问题","What to verify: one question each","검증 대상: 각각 하나의 질문"),
    claim:"框架问「解释得了吗」，方法问「推得出吗」；证据来自探针四个版本的观察。",
    pts:[],
    todo:"想：怎样才算「验证」还没定。试点（阶段一）已经用来构建框架和概念，不能再拿它验证；验证要靠探针部署里新的观察。上表是我先拟的对应，待你改。"},
   {id:"f553",no:"5.5.3",title:D("验证结果与总结","Results and summary","결과와 요약"),
    claim:"结果出来之后在这里写：框架哪些部分站得住，方法哪一步要改。",pts:[],
    todo:"补：等实验数据；结果要回头修改 Ch.3 的框架和 Ch.4 的卡片。"}]},
 {id:"p56",no:"5.6",rq:"RQ2 · RQ3",st:"todo",title:D("设计洞察与本章小结","Design insights and chapter summary","설계 통찰과 장 요약"),
  kw:{zh:["设计原则","面向老年人的对话智能体","小结"],en:["Design principles","CAs for older adults","Summary"],ko:["설계 원칙","노년층 대화 에이전트","요약"]},
  role:{zh:"总结面向老年人在线兴趣社群的对话智能体设计原则",en:"Design principles for CAs in older adults' interest communities",ko:"노년층 관심 커뮤니티 CA 설계 원칙"},
  subs:[
   {id:"f561",no:"5.6.1",title:D("设计洞察：面向老年人兴趣社群的设计原则","Design insights for older adults' interest communities","설계 통찰"),
    claim:"从部署里总结可以带走的设计原则。",pts:[],
    todo:"补：投稿思路里的 Contribution 4（设计启示）；公共与私聊两个通道要平衡，偏重任何一边都会削弱另一边。"},
   {id:"f562",no:"5.6.2",title:D("本章小结","Chapter summary","장 요약"),
    claim:"从背景、洞察、概念到实现与验证，回答这个案例如何检验框架与方法。",pts:[]}
  ]}
];
const PRX=(c,t,l)=>`<div class="prb" style="--c:${c}"><h5>${e(t)}</h5>${l}</div>`;
const PRG="#cfe6da",PRO="#f2d6bd",PRP="#e3d6f0",PRGK="#3f7f62",PROK="#c4753a",PRPK="#6b4a8b";
Object.assign(LVZ,{
 p5ov:()=>{const a=[["5.1","背景目标","Background","배경·목표",PRO,"p51"],["5.2","用户洞察","Insight","통찰",PRG,"p52"],["5.3","概念构建","Concept","개념 구성",PRP,"p53"],["5.4","设计实现","Realisation","구현",PRP,"p54"],["5.5","结果验证","Verification","검증","#fff","p55"],["5.6","洞察小结","Summary","요약","#fff","p56"]];
  const act=[[D("问题","The problem","문제"),PRO,1],[D("阶段一 · 已完成","Phase 1 · done","1단계 · 완료"),PRG,1],[D("阶段二 · 开发中","Phase 2 · in development","2단계 · 개발 중"),PRP,2],[D("回到框架与方法","Back to framework and method","틀·방법으로"),"#fff",2]];
  return `<div class="vz prov"><div class="pract" style="grid-template-columns:repeat(6,1fr)">${act.map(x=>`<span style="--c:${x[1]};grid-column:span ${x[2]}">${e(x[0])}</span>`).join("")}</div><div class="prsteps" style="grid-template-columns:repeat(6,1fr)">${a.map(x=>`<button class="prst" style="--c:${x[4]}" data-sc="${x[5]}"><i>${x[0]}</i><b>${e(D(x[1],x[2],x[3]))}</b></button>`).join("")}</div><div class="prline">${e(D("背景与目标 → 试点得到洞察 → 沿五步构建概念 → 作为探针实现 → 用部署验证 Ch.3 框架与 Ch.4 方法","Background → pilot insight → five-step concept → probe → verify Ch.3 and Ch.4","배경 → 시범 통찰 → 다섯 단계 개념 → 프로브 → 3·4장 검증"))}</div></div>`},
 pr51:()=>`<div class="vz pr51"><div class="prbig"><b>&gt;80%</b><span>${e(D("是默默阅读的「在场的缺席者」","are silent readers — present absentees","조용히 읽기만 하는 '있지만 없는 사람'"))}</span>${ICO.lurker()}</div><div class="prwhy">${[["percept",D("怕说错","Fear of being wrong","실수 두려움"),D("担心说错话、引发冲突或陷入尴尬","Worry about errors, conflict or awkwardness","실수·갈등·민망함 걱정")],["policy",D("重隐私","Privacy","프라이버시"),D("对隐私敏感，谨慎自我披露","Cautious about self-disclosure","자기 노출에 신중")],["software",D("技术焦虑","Tech anxiety","기술 불안"),D("怕暴露自己不懂","Afraid to show they do not know","모른다는 것이 드러날까 두려움")]].map((x,i)=>`<div class="prwy"><i>0${i+1}</i>${ICO[x[0]]()}<span><b>${e(x[1])}</b><small>${e(x[2])}</small></span></div>`).join("")}</div></div>`,
 pr52:()=>{const n=[["31",D("位社群成员","community members","커뮤니티 구성원")],["3",D("个月真实部署","months in real groups","개월 실제 배치")],["12",D("位深度访谈","in-depth interviews","심층 인터뷰")]];
  const st=(k,a,b)=>`<div class="prs"><i>${k}</i><span><b>${e(a)}</b>${b?`<small>${e(b)}</small>`:""}</span></div>`;
  return `<div class="vz pr52"><div class="prnum">${n.map(x=>`<div><b>${x[0]}</b><small>${e(x[1])}</small></div>`).join("")}</div><div class="prflow"><div class="prpan" style="--c:${PRG}"><h5>${e(D("第一步 · 初始化","Step 1 · set-up","1단계 · 초기화"))}</h5>${st(1,D("输入背景信息","Give background","배경 입력"),D("上传群聊记录","upload chat log","채팅 기록 업로드"))}<div class="dmdn">▼</div>${st(2,D("输入提示词","Write the prompt","프롬프트 입력"),D("设定「小植」的角色与风格","set XiaoZhi's role and tone","역할·말투 설정"))}<div class="dmdn">▼</div>${st(3,D("发送打招呼信息","Send a greeting","인사 보내기"),D("研究员粘贴至群聊","pasted by the researcher","연구자가 그룹에 붙여넣기"))}</div>
  <div class="prpan" style="--c:${PRP}"><h5>${e(D("第二步 · 交互循环","Step 2 · interaction loop","2단계 · 상호작용 루프"))}</h5><div class="prloop">${st(4,D("参与者回复 / 分享","Members reply or share","참여자 응답·공유"),"")}<span class="dma">→</span>${st(5,D("研究员输入给 AI","Researcher feeds the AI","연구자가 AI에 입력"),D("手动复制或记录截图","copy or screenshot","복사 또는 스크린샷"))}<span class="dma">→</span><div class="prai">${e(D("AI 生成回复","AI drafts a reply","AI가 답변 생성"))}</div><span class="dma">→</span>${st(6,D("研究员搬运进群聊","Researcher posts it","연구자가 그룹에 게시"),"")}</div><div class="dmback">↺ ${e(D("之后的行为循环 4–6","then repeat 4–6","이후 4–6 반복"))}</div></div></div></div>`},
 pr53:()=>{const r=[["understand",D("领域专家","Domain expert","분야 전문가"),D("讲故事式地传递知识","passes on knowledge through stories","이야기로 지식 전달")],["people",D("群体吉祥物","Group mascot","그룹 마스코트"),D("社群共同的情感锚点","a shared emotional anchor","공동의 정서적 닻")],["join",D("同伴成员","Peer member","동료 구성원"),D("有情感，也有分寸的伙伴","a peer with feelings and limits","감정과 분수가 있는 동료")]];
  const s=[["info",D("降低认知门槛","Lowers the knowledge barrier","인지 문턱 낮춤"),D("情境化解释与每日总结","contextual explanations, daily summaries","맥락 설명·일일 요약")],["chat",D("降低社交门槛","Lowers the social barrier","사회적 문턱 낮춤"),D("有保证的回应，低压力参与","assured replies, low-pressure joining","응답이 보장된 낮은 부담 참여")],["pencil",D("鼓励表达","Encourages expression","표현 격려"),D("内容创作与公开认可","content creation and public recognition","콘텐츠 제작과 공개 인정")]];
  return `<div class="vz pr53"><h5>${e(D("小植的三种角色","Three roles of XiaoZhi","샤오즈의 세 역할"))}</h5><div class="prrow">${r.map(x=>`<div class="prcard" style="--c:${PRG}">${ICO[x[0]]()}<b>${e(x[1])}</b><small>${e(x[2])}</small></div>`).join("")}</div><h5 style="margin-top:12px">${e(D("小植提供的三类支持","Three kinds of support","세 가지 지원"))}</h5><div class="prrow">${s.map((x,i)=>`<div class="prcard sup" style="--c:${PRP}"><span class="chip strong">${MI[x[0]]()}0${i+1}</span><b>${e(x[1])}</b><small>${e(x[2])}</small></div>`).join("")}</div></div>`},
 pr54:()=>`<div class="vz pr54"><div class="prpi"><div class="prp" style="--c:${PRO}"><small>${e(D("问题","Problem","문제"))}</small>${e(D("在群聊里点名、过度活跃，反而让潜水者更退缩；他们对自己的表达没把握，不敢在群里说","Calling people out or being over-active makes lurkers retreat; they doubt their own expression","호명·과잉 활동은 관찰자를 더 위축시킴"))}</div><div class="dmdn">▼</div><div class="prp" style="--c:${PRP}"><small>${e(D("洞察","Insight","통찰"))}</small><b>${e(D("双通道聊天机器人","A dual-channel chatbot","이중 채널 챗봇"))}</b></div></div>
  <div class="prstage"><div class="prside" style="--c:${PRG}"><small>${e(D("台前 FRONTSTAGE · 公开 · 可见","FRONTSTAGE · public · visible","무대 앞 · 공개 · 보임"))}</small>${ICO.people()}<span>${e(D("公开群聊机器人 = 主持人","Public agent = host","공개 에이전트 = 진행자"))}</span><i>${e(D("维持秩序 · 肯定 · 搭桥","order · validate · bridge","질서·인정·연결"))}</i></div><div class="prmid"><span>${e(D("赋能","empower","역량 강화"))}</span><small>${e(D("先准备 → 再表达","prepare → perform","준비 → 표현"))}</small></div><div class="prside" style="--c:${PRP}"><small>${e(D("幕后 BACKSTAGE · 私密 · 隐藏","BACKSTAGE · private · hidden","무대 뒤 · 비공개 · 숨김"))}</small>${ICO.lurker()}<span>${e(D("私聊机器人 = 教练","Private agent = coach","비공개 에이전트 = 코치"))}</span><i>${e(D("搭脚手架 · 建立信心","scaffold · build confidence","발판·자신감"))}</i></div></div></div>`,
 pr512:()=>`<div class="vz pr512"><div class="prtwo"><div class="prag" style="--c:#fff;border:1px dashed #cdb9e0"><small>${e(D("已有做法","Existing approach","기존 방식"))}</small><b>${e(D("单一公共通道","One public channel","단일 공개 채널"))}</b><em>${e(D("基础、情感化、个人化的问题都得在群里问","basic, emotional and personal needs all go to the group","기본·정서·개인 요구가 모두 그룹으로"))}</em></div><div class="prcir" style="width:60px;height:60px">→</div><div class="prag" style="--c:${PRP}"><small>${e(D("本章做法","This chapter","본 장"))}</small><b>${e(D("前台 + 后台","Front + back","앞 + 뒤"))}</b><em>${e(D("群聊作前台，私聊作后台，由智能体在两者之间转场","group as front, private chat as back; the agent moves between them","그룹은 앞, 개인 대화는 뒤"))}</em></div></div></div>`,
 pr541:()=>{const v=[["V1",D("第 2 周","Week 2","2주"),D("轻量存在的植物陪伴者","A light plant companion","가벼운 식물 동반자"),D("人是否愿意和智能体互动？","Will people talk to the agent?","사람들이 에이전트와 대화할까?"),D("前台","front","앞"),[D("回应植物分享","respond to plant posts","식물 공유에 응답"),D("回答基础问题","answer basic questions","기본 질문 답변"),D("简单提问，鼓励互动","ask simple questions","간단한 질문")]],
  ["V2",D("第 4 周","Week 4","4주"),D("分享专业知识，前后台切换","Expert tips and channel switching","전문 지식·채널 전환"),D("能否把合适的问题带到后台？","Can it move fitting questions backstage?","적절한 질문을 뒤로 옮길까?"),D("前台 ↔ 后台","front ↔ back","앞↔뒤"),[D("判断群聊 / 私聊","decide group vs private","그룹/개인 판단"),D("私戳鼓励分享","privately invite sharing","개인 메시지로 공유 유도")]],
  ["V3",D("第 6 周","Week 6","6주"),D("私聊知识回流与社区知识库","Knowledge flows back to the community","개인 지식의 환류"),D("后台知识能否安全回到前台？","Can backstage knowledge return safely?","뒤의 지식이 안전하게 돌아올까?"),D("后台 → 前台","back → front","뒤→앞"),[D("匿名经验卡片","anonymous experience cards","익명 경험 카드"),D("每周植物 FAQ","weekly plant FAQ","주간 식물 FAQ")]],
  ["V4",D("第 8 周","Week 8","8주"),D("成员关系网络与社区连接","Member network and connections","구성원 관계망·연결"),D("能否促进人与人之间的连接？","Can it connect people to each other?","사람 간 연결을 촉진할까?"),D("前台","front","앞"),[D("共同兴趣、经验互助连接","shared interests, mutual help","공통 관심·상호 도움"),D("植物故事、共同问题小组","plant stories, shared-problem groups","식물 이야기·공통 문제")]]];
  return `<div class="vz pr541"><div class="prvs">${v.map((x,i)=>`${i?'<span class="dma">→</span>':""}<div class="prvc" style="--c:${i%2?PRP:PRG}"><i>${x[0]} · ${e(x[1])}</i><b>${e(x[2])}</b><span class="chip ${i===1||i===2?"":"ok"}">${e(x[4])}</span><em>${e(x[3])}</em><ul>${x[5].map(y=>`<li>${e(y)}</li>`).join("")}</ul></div>`).join("")}</div><div class="prline">${e(D("每个版本只回答一个问题，结果决定下一版做什么","Each version answers one question; its result shapes the next","각 버전은 하나의 질문에 답하고 결과가 다음 버전을 결정"))}</div></div>`},
 pr5v:()=>{const r=[
  [D("框架 · 3.1 参与的构成","Framework · 3.1 Composition","틀 · 3.1 구성"),PRG,D("情境、角色、张力能不能描述老人在群里的变化？张力有没有被缓和？","Do context, roles and tension describe the change? Is the tension eased?","상황·역할·긴장이 변화를 설명하나? 긴장이 완화되나?"),D("V1–V2：谁开口了、从潜水者到贡献者的变化","V1–V2: who speaks; lurker → contributor","V1–V2: 발언자, 관찰자→기여자")],
  [D("框架 · 3.2 AI 介入的设计空间","Framework · 3.2 Design space","틀 · 3.2 설계 공간"),PRO,D("时机、空间、能动性、功能各自的效果分得开吗？","Can the effects of timing, space, agency and function be told apart?","시점·공간·주체성·기능의 효과가 구분되나?"),D("V2–V3：什么问题触发私聊；草稿确认；知识回流","V2–V3: what triggers private chat; draft confirmation; knowledge flow-back","V2–V3: 개인 대화 유발; 초안 확인; 환류")],
  [D("框架 · 3.3 有意义的参与","Framework · 3.3 Meaningful participation","틀 · 3.3 의미 있는 참여"),PRP,D("个人、关系、社区实践、平台四层上，参与有没有变得更有意义？","Across the four layers, did participation become more meaningful?","네 층위에서 참여가 더 의미 있어졌나?"),D("V4 与访谈：人与人之间的连接","V4 and interviews: connections between people","V4·인터뷰: 사람 간 연결")],
  [D("方法 · 五步工具包","Method · five-step toolkit","방법 · 다섯 단계 툴킷"),"#e3d6f0",D("概念能沿五步推出来吗？卡片好用吗，哪一步卡住？","Can the concept be derived through the five steps? Which step stalls?","개념이 다섯 단계로 도출되나? 어디서 막히나?"),D("5.3 的设计过程记录；阶段一与探针的对照","design-process records of 5.3; phase 1 vs probe","5.3 설계 과정 기록; 1단계와 프로브 대조")]];
  return `<div class="vz pr5v"><div class="prvh"><span></span><span>${e(D("要验证什么","What to verify","검증 대상"))}</span><span>${e(D("问一个什么问题","The question","질문"))}</span><span>${e(D("证据从哪来（暂拟）","Evidence (draft)","증거(초안)"))}</span></div>${r.map(x=>`<div class="prvr"><div class="prvt" style="--c:${x[1]}">${e(x[0])}</div><div class="prvq">${e(x[2])}</div><div class="prve">${e(x[3])}</div></div>`).join("")}<div class="dmback" style="border-color:#cdb9e0;color:#6b4a8b">${e(D("暂拟，待定","Draft, to be decided","초안, 미정"))}</div></div>`},
 pr551:()=>`<div class="vz pr551"><div class="prtwo"><div class="prag" style="--c:${PRG}"><small>${e(D("前台 · 公开群聊","FRONTSTAGE · public group","무대 앞 · 공개 그룹"))}</small><b>${e(D("群聊机器人","Group bot","그룹 봇"))}</b><em>${e(D("角色：主持人 / 引导者","Role: host / guide","역할: 진행자·안내자"))}</em><div class="chips">${[D("维持秩序","Keep order","질서 유지"),D("放大价值","Amplify value","가치 확대"),D("连接同伴","Connect peers","동료 연결")].map(x=>`<span class="chip ok">${e(x)}</span>`).join("")}</div></div><div class="prcir">${e(D("赋能","Empower","역량 강화"))}</div><div class="prag" style="--c:${PRP}"><small>${e(D("后台 · 私聊","BACKSTAGE · private chat","무대 뒤 · 개인 대화"))}</small><b>${e(D("私聊机器人","Private bot","개인 봇"))}</b><em>${e(D("角色：教练 / 陪伴者","Role: coach / companion","역할: 코치·동반자"))}</em><div class="chips">${[D("编辑润色","Polish drafts","다듬기"),D("知识科普","Explain knowledge","지식 설명"),D("建立信心","Build confidence","자신감 형성")].map(x=>`<span class="chip">${e(x)}</span>`).join("")}</div></div></div></div>`,
 pr552:()=>{const r=[["lurker",D("潜水者","Lurker","관찰자")],["contributor",D("贡献者","Contributor","기여자")],["collaborator",D("协作者","Collaborator","협력자")],["leader",D("引领者","Leader","리더")]],g=[D("0 → 1 激活","0→1 activate","0→1 활성화"),D("1 → N 连接","1→N connect","1→N 연결"),D("N → N+ 留存","N→N+ retain","N→N+ 유지")];
  return `<div class="vz pr552"><div class="prchain">${r.map((x,i)=>`${i?`<div class="prgo"><small>${e(g[i-1])}</small><span>→</span></div>`:""}<div class="prrole${i===3?" top":""}">${ICO[x[0]]()}<b>${e(x[1])}</b></div>`).join("")}</div></div>`},
 pr553:()=>{const c=[D("冷场","Silence","정적"),D("积极分享","Active sharing","적극 공유"),D("深入讨论","Deep discussion","심층 토론"),D("寻求帮助","Asking for help","도움 요청")];
  const f=[[D("广播","Broadcast","브로드캐스트"),D("发起话题，为大家破冰","start a topic, break the ice","화제 시작, 분위기 전환")],[D("放大","Amplify","확대"),D("肯定贡献，邀请他人评论","praise, invite comments","인정, 댓글 유도")],[D("调解","Mediate","중재"),D("总结观点，保持不跑题","sum up, keep on topic","요약, 주제 유지")],[D("桥接","Bridge","연결"),D("引荐相关成员来回答","point to members who can answer","답할 구성원 연결")]];
  const b=[[D("轻推","Nudge","넛지"),D("私信特定的潜水成员","message a specific lurker","특정 관찰자에게 개인 메시지")],[D("召回与支持","Recall & support","소환·지지"),D("邀请分享，给予情感支持","invite sharing, give emotional support","공유 유도, 정서 지원")],[D("脚手架","Scaffold","발판"),D("帮助理清并表达想法","help sort out and say the idea","생각 정리·표현 돕기")],[D("辅导","Tutor","튜터링"),D("提供知识与技术教程","offer knowledge and tech tutorials","지식·기술 안내")]];
  const row=(t,k,a,col)=>`<div class="prtag" style="--c:${col}"><b>${e(t)}</b><small>${e(k)}</small></div>${a.map(x=>`<div class="prmv" style="--c:${col}"><b>${e(x[0])}</b><small>${e(x[1])}</small></div>`).join("")}`;
  return `<div class="vz pr553"><div class="prgrid"><span></span>${c.map(x=>`<div class="prhd">${e(x)}</div>`).join("")}${row(D("前台","Front","앞"),D("公开群聊","public","공개"),f,PRG)}${row(D("后台","Back","뒤"),D("私聊","private","개인"),b,PRP)}</div></div>`},
 pr561:()=>{const bx=(t,s,cl="")=>`<div class="prbx ${cl}"><b>${e(t)}</b>${s?`<small>${e(s)}</small>`:""}</div>`,ar=`<span class="dma">→</span>`;
  const kb=(t,l)=>`<div class="prkb"><b>${e(t)}</b>${l.map(x=>`<span>${e(x)}</span>`).join("")}</div>`;
  return `<div class="vz pr561"><div class="prsys"><div class="prrow1">${bx(D("微信群消息","WeChat group messages","위챗 메시지"),D("实时群聊流","live chat stream","실시간"))}${ar}${bx(D("知更 AI","Zhigeng AI","Zhigeng AI"),D("接收消息 · 调用智能体 · 回贴","receive · call agents · post back","수신·호출·게시"))}${ar}${bx(D("Coze 智能体","Coze agent","Coze 에이전트"),D("中枢：判断意图，分发给前台或后台","hub: detect intent, route front/back","허브: 의도 판단·분배"),"core")}${ar}${bx(D("微信群回复","Reply in the group","그룹 답변"),D("或：私聊草稿，本人确认后再发","or: a private draft, sent after the user confirms","또는 개인 초안, 본인 확인 후 전송"))}</div>
  <div class="prrow2"><div class="prints">${[D("冷场","Silence","정적"),D("提问","Question","질문"),D("闲聊","Chit-chat","잡담")].map(x=>`<span class="chip">${e(x)}</span>`).join("")}<small>${e(D("意图识别 → 前台 / 后台智能体","intent → front / back agent","의도 → 앞/뒤 에이전트"))}</small></div>
  ${kb(D("前台智能体","Front agent","앞 에이전트"),[D("RAG 领域知识库","RAG domain knowledge","RAG 지식"),D("每日话题库","daily topic bank","일일 화제")])}${kb(D("后台智能体","Back agent","뒤 에이전트"),[D("共情型教练人设","empathic coach persona","공감형 코치"),D("情感支持提示词","emotional-support prompts","정서 지원 프롬프트"),D("写作指导工具","writing-guidance tool","글쓰기 도구"),D("少样本","few-shot examples","퓨샷")])}${kb(D("用户画像与上下文","User profile & context","사용자 프로필·맥락"),[D("向量库 · 长期画像","vector store · long-term profile","벡터 DB·장기 프로필"),D("多轮对话上下文","multi-turn context","다중 턴 맥락")])}</div></div></div>`},
 pr562:()=>{const t=[[D("冷场","Silence","정적"),D("2 小时无新消息","no new message for 2 h","2시간 무응답"),D("前台 · 广播","front · broadcast","앞 · 브로드캐스트"),PRG],[D("潜水","Lurking","관찰"),D("3 天未发言","no post for 3 days","3일 무발언"),D("后台 · 私信轻推","back · private nudge","뒤 · 개인 넛지"),PRP],[D("分享","Sharing","공유"),D("有人分享","someone shares","누군가 공유"),D("前台 · 肯定并邀请补充","front · praise and invite more","앞 · 인정·추가 유도"),PRG],[D("提问","Question","질문"),D("有人提问","someone asks","누군가 질문"),D("先请群内成员回答，小植再补充","members first, XiaoZhi adds","구성원 먼저, 샤오즈가 보충"),PRG]];
  const p=[[D("不抢话","No interrupting","끼어들지 않기"),D("小植先退后，优先让群内成员回答","step back, let members answer first","먼저 물러나 구성원이 답하게")],[D("不代答","No answering for them","대신 답하지 않기"),D("后台生成的内容都是草稿，需本人确认才发出","back-channel output is a draft until the user confirms","뒤 생성물은 초안, 본인 확인 후 전송")],[D("不打扰","No pestering","방해하지 않기"),D("轻推而非提醒，保留沉默的权利","nudge, do not remind; keep the right to stay silent","알림 아닌 넛지, 침묵할 권리 보장")]];
  return `<div class="vz pr562"><div class="prtwo2"><div><h5>${e(D("触发规则","Trigger rules","트리거 규칙"))}</h5>${t.map(x=>`<div class="prtr" style="--c:${x[3]}"><b>${e(x[0])}</b><span>${e(x[1])}</span><em>→ ${e(x[2])}</em></div>`).join("")}</div><div><h5>${e(D("设计原则","Design principles","설계 원칙"))}</h5>${p.map((x,i)=>`<div class="prpr"><i>0${i+1}</i><span><b>${e(x[0])}</b><small>${e(x[1])}</small></span></div>`).join("")}</div></div></div>`},
 pr571:()=>`<div class="vz pr571"><div class="prwho">${e(D("老年人微信兴趣群 · 部署 8 周，技术探针逐版本演进（V1 第 2 周 → V4 第 8 周）","Older adults' WeChat interest groups · 8-week deployment, the probe evolves (V1 week 2 → V4 week 8)","노년층 위챗 관심 그룹 · 배치 중 프로브가 버전별로 진화"))}</div><div class="prtl" style="grid-template-columns:repeat(4,1fr)">${[["V1",D("第 2 周","Wk 2","2주")],["V2",D("第 4 周","Wk 4","4주")],["V3",D("第 6 周","Wk 6","6주")],["V4",D("第 8 周","Wk 8","8주")]].map((x,i)=>`<div class="prtn"><i></i><small>${e(x[1])}</small><b>${x[0]}</b></div>`).join("")}</div><div class="prq"><small>${e(D("将要回答","To answer","답할 질문"))}</small><b>${e(D("双通道智能体如何改变老年人的参与方式？","How does the dual-channel agent change how older adults participate?","이중 채널 에이전트는 노년층의 참여 방식을 어떻게 바꾸는가?"))}</b></div></div>`,
 pr581:()=>{const r=[
  [STEPS[0],D("微信群（异步）· 12 人的园艺群；四种群聊情境：冷场、积极分享、深入讨论、寻求帮助","a WeChat group (async), a 12-person gardening group; four situations","위챗 그룹(비동기), 4가지 상황")],
  [STEPS[1],D("潜水者 → 贡献者 → 协作者 → 引领者","lurker → contributor → collaborator → leader","관찰자→기여자→협력자→리더")],
  [STEPS[2],D("想说却不敢说（怕说错、重隐私、技术焦虑）；在群里被点名反而更退缩","wanting to speak but not daring; being called out makes it worse","말하고 싶지만 못 함; 호명은 역효과")],
  [STEPS[3],D("空间：前台 / 后台；时机：2 小时冷场、3 天未发言；能动性：草稿需本人确认；功能：广播·放大·调解·桥接 / 轻推·召回·脚手架·辅导","space: front/back; timing: 2 h, 3 days; agency: user confirms drafts; function: …","공간·시점·주체성·기능")],
  [STEPS[4],D("双通道聊天机器人：前台主持，后台陪练","dual-channel bot: host in front, coach behind","이중 채널 봇")]];
  return `<div class="vz pr581"><div class="prmap">${r.map(x=>`<div class="prmr" style="--c:${GRP[x[0].g][2]}"><div class="prml"><i>${x[0].no}</i><b>${e(x[0].name)}</b><small>${x[0].ref}</small></div><div class="prmx">${e(x[1])}</div></div>`).join("")}</div><div class="dmback" style="border-color:#cdb9e0;color:#6b4a8b">${e(D("这是设计时的推导；推不推得出，在 5.5 验证","This is the design-time derivation; whether it holds is tested in 5.5","설계 시 도출; 성립 여부는 5.5에서 검증"))}</div></div>`}
});
const PRO_={ch5:()=>LVZ.p5ov()};
/* ===== Ch.7 讨论与结论 ===== */
const C7UI={
  title:{zh:"这一章的结构",en:"Structure of this chapter",ko:"이 장의 구조"},
  why:{zh:"思路：先用一句话和三问三答概括论文的核心，再说三项贡献，最后写局限与未来工作。",en:"Idea: summarise the core in one sentence and three answers, then the contributions, limitations and future work.",ko:"아이디어: 한 문장과 세 답변으로 핵심을 요약하고, 기여·한계·향후 연구를 서술."},
  st:FWUI.st,need:FWUI.need,
  note:{zh:"备注：下面是根据已有章节写的初稿，验证结果出来后再改；用词待统一。",en:"Note: a draft from the existing chapters; to be revised once the verification results are in.",ko:"메모: 기존 장을 바탕으로 한 초안. 검증 결과 후 수정."}
};
const C7=[
 {id:"p71",no:"7.1",rq:"RQ1 · RQ2 · RQ3",st:"todo",title:D("论文的核心","The core of the thesis","논문의 핵심"),
  kw:{zh:["一句话","三问三答"],en:["One sentence","Three answers"],ko:["한 문장","세 답변"]},
  role:{zh:"用一句话和三个回答，说清这篇论文做了什么",en:"What the thesis does, in one sentence and three answers",ko:"한 문장과 세 답변"},
  subs:[
   {id:"f711",no:"7.1.1",viz:"c7core",title:D("一句话：把「参与」和「AI 介入」接起来","One sentence: connecting participation and AI intervention","한 문장: 참여와 AI 개입 연결"),
    claim:"老年人的有意义参与由情境和张力构成；AI 介入可以在时机、空间、能动性、功能四个维度上设计；本论文用一套方法把两边接起来，得到可以实现、可以检验的介入概念。",pts:[],
    todo:"想：这句话是否就是你想给导师的核心？「接起来」「有意义的参与」这两个词要不要换。"},
   {id:"f712",no:"7.1.2",viz:"c7q",title:D("三个研究问题，三个回答","Three questions, three answers","세 질문, 세 답변"),
    claim:"每个研究问题对应一章主要工作，答案是一个框架、一个设计空间、一套方法。",pts:[],
    todo:"补：RQ3 的回答要等 Ch.5、Ch.6 的验证结果；同步侧（Ch.6）还没有内容。"}]},
 {id:"p72",no:"7.2",rq:"RQ1 · RQ2 · RQ3",st:"todo",title:D("研究贡献","Contributions","연구 기여"),
  kw:{zh:["理论","方法","实践"],en:["Theory","Method","Practice"],ko:["이론","방법","실천"]},
  role:{zh:"三项贡献，分别对应框架、方法和设计案例",en:"Three contributions: framework, method, design cases",ko:"세 기여: 틀, 방법, 설계 사례"},
  subs:[{id:"f721",no:"7.2.1",viz:"c7con",title:D("理论、方法与实践三项贡献","Theoretical, methodological and practical contributions","이론·방법·실천 기여"),
    claim:"理论上给出参与的构成与 AI 的设计空间；方法上给出设计方法论和五步工具包；实践上给出两个面向不同社区的设计案例。",pts:[],
    todo:"补：每项贡献要对照已有研究写清「新在哪里」，放到 Ch.2 的缺口里去对。"}]},
 {id:"p73",no:"7.3",rq:"",st:"todo",title:D("局限与未来工作","Limitations and future work","한계와 향후 연구"),
  kw:{zh:["局限","未来工作"],en:["Limitations","Future work"],ko:["한계","향후 연구"]},
  role:{zh:"诚实地说清哪些还没验证、哪些不能推广",en:"What is not yet verified and what may not generalise",ko:"아직 검증되지 않은 것과 일반화 한계"},
  subs:[{id:"f731",no:"7.3.1",title:D("局限","Limitations","한계"),
    claim:"目前的证据范围有限，验证还没完成。",
    pts:["验证：框架与方法的验证要靠 Ch.5 探针部署的结果，目前还在开发中；Ch.6 同步侧还没有设计。","范围：异步案例集中在微信群和植物话题，能否推广到其他社区和话题，需要谨慎。","对象：参与者是 60 岁以上、愿意使用微信群的老人，不能代表所有老年人。"],
    todo:"想：系统综述 ⑦ 的 47 篇里是否有面向老年人的研究（核对项），会影响「现有研究缺口」这句话。"},
   {id:"f732",upd:"2026-12-20",no:"7.3.2",title:D("未来工作","Future work","향후 연구"),
    claim:"沿着框架和方法继续往外走。",
    pts:["把方法用到更多社区形态和更多话题。","探索其他形态的 AI 介入，以及更长时间的部署。",{zh:"在参与者自己的重复性会议里做多次会话研究，并在撤掉工具后再测，区分新奇效应与持续效果；并追踪名誉与依赖等随时间变化的顾虑（全文稿 5.3）。",en:"Run multi-session studies in participants' own recurring meetings and re-test after the tool is withdrawn, to separate novelty from lasting effects; follow concerns such as reputation and reliance over time (full-text draft 5.3).",ko:"참여자 자신의 반복 회의에서 다회기 연구를 하고 도구를 철수한 뒤 다시 측정하여 신기성과 지속 효과를 구분; 평판·의존 같은 우려를 시간에 따라 추적(전문 초안 5.3)."}]}]}
];
Object.assign(LVZ,{
 c7core:()=>{const a=[[D("参与","Participation","참여"),D("情境 + 张力","Context + tension","상황 + 긴장"),PRG,"Ch.3 · 3.1"],[D("AI 介入","AI intervention","AI 개입"),D("时机 · 空间 · 能动性 · 功能","Timing · space · agency · function","시점·공간·주체성·기능"),PRO,"Ch.3 · 3.2"],[D("接起来的方法","The method that links them","연결하는 방법"),D("五步工具包 → 介入概念","Five-step toolkit → intervention concept","다섯 단계 → 개입 개념"),PRP,"Ch.4"],[D("检验","Verification","검증"),D("异步 + 同步两个设计案例","Async + sync design cases","비동기+동기 사례"),"#fff","Ch.5 · Ch.6"]];
  return `<div class="vz c7core"><div class="c7row">${a.map((x,i)=>`${i?'<span class="dma">→</span>':""}<div class="c7b" style="--c:${x[2]}"><small>${e(x[0])}</small><b>${e(x[1])}</b><i>${x[3]}</i></div>`).join("")}</div></div>`},
 c7q:()=>{const r=[["RQ1",D("社区参与","Participation","커뮤니티 참여"),D("老年人的参与由情境（场所·活动·角色）和张力（个体·他人·线索）构成；障碍与价值并存","participation is composed of context and tension; barriers and value coexist","참여는 상황과 긴장으로 구성"),["Ch.2","Ch.3"],PRG],["RQ2",D("AI 介入","AI intervention","AI 개입"),D("设计空间由时机、空间、能动性、功能四个维度构成，并对应参与的情境与张力","four dimensions that map onto context and tension","네 차원, 상황·긴장에 대응"),["Ch.3"],PRO],["RQ3",D("设计方法","Design method","설계 방법"),D("四层方法与五步工具包，能从参与情境一步步得出并检验 AI 介入概念","a four-level method and five-step toolkit to derive and test intervention concepts","네 층위 방법과 다섯 단계 툴킷"),["Ch.4","Ch.5","Ch.6"],PRP]];
  return `<div class="vz c7q">${r.map(x=>`<div class="c7r"><div class="c7t" style="--c:${x[4]}"><i>${x[0]}</i><b>${e(x[1])}</b></div><span class="dma">→</span><div class="c7a">${e(x[2])}</div><div class="c7c">${x[3].map(c=>`<span class="chip">${c}</span>`).join("")}</div></div>`).join("")}</div>`},
 c7con:()=>{const c=[[D("理论贡献","Theory","이론"),D("参与的构成框架 + AI 介入的设计空间，并把两者对接成概念框架","a framework of participation + an AI design space, linked into a concept framework","참여 틀 + AI 설계 공간"),"Ch.3",PRG],[D("方法贡献","Method","방법"),D("设计方法论：四层结构、五步工具包、张力 × AI 维度映射表","a design methodology: four levels, five-step toolkit, tension × AI-dimension map","설계 방법론"),"Ch.4",PRO],[D("实践贡献","Practice","실천"),D("面向异步与同步社区的设计案例，以及设计原则","design cases for async and sync communities, with design principles","비동기·동기 사례와 설계 원칙"),"Ch.5 · Ch.6",PRP]];
  return `<div class="vz c7con">${c.map(x=>`<div class="c7k" style="--c:${x[3]}"><b>${e(x[0])}</b><span>${e(x[1])}</span><i>${x[2]}</i></div>`).join("")}</div>`}
});

Object.assign(LVZ,{
 f321:()=>{const C=[[D("会前","Before","회의 전"),D("只有 1 个系统：先想清自己的困难与目标","Only 1 system: prepare by thinking through one's difficulties and goals","1개 시스템: 어려움과 목표를 미리 정리"),1],[D("会中","During","회의 중"),D("在场、参与、促进、跟上讨论","Presence, participation, facilitation, following the talk","존재감·참여·촉진·따라가기"),2],[D("会后","After","회의 후"),D("多数反思工具：仪表盘、转录气泡、会后分析","Most reflection tools: dashboards, transcript bubbles, post-meeting analysis","대부분의 성찰 도구: 대시보드, 전사 말풍선, 회의 후 분석"),3]];
  return `<div class="vz"><div class="tl3">${C.map(c=>`<div class="tc t${c[2]}"><i></i><b>${e(c[0])}</b><span>${e(c[1])}</span></div>`).join("")}</div><p class="cscwn">${e(D("示意图：柱高表示工具大致集中在哪个阶段，不是论文篇数（综述 ⑦）。","Sketch: bar height shows roughly where tools concentrate, not paper counts (review ⑦).","개략도: 막대 높이는 도구가 몰린 단계를 대략 나타냄, 논문 수 아님(고찰 ⑦)."))}</p></div>`},
 f322:()=>{const P=[[D("视频窗口上的叠层","Overlay on the video","영상 위 오버레이"),2,D("大家都看得到（前台）","Visible to all (frontstage)","모두에게 보임(무대 앞)"),"pub"],[D("通话旁随会议更新的面板","Panel beside the call","통화 옆 패널"),6,D("大家都看得到（前台）","Visible to all (frontstage)","모두에게 보임(무대 앞)"),"pub"],[D("通话窗口之外的单独视图","Separate view outside the call","통화 창 밖 별도 화면"),4,D("可私下看（后台）","Can be viewed privately (backstage)","개인적으로 볼 수 있음(무대 뒤)"),"pri"]];
  return `<div class="vz"><div class="pos3">${P.map(x=>`<div class="pc ${x[3]}"><b>${e(x[0])}</b><span class="dots">${"<u></u>".repeat(x[1])}</span><small>${x[1]} ${e(D("个系统","systems","시스템"))} · ${e(x[2])}</small></div>`).join("")}</div><p class="cscwn">${e(D("信息类输出的位置（综述 ⑦ 4.2.1），与前台、后台的对应为我的假设，待确认。","Where information output appears (review ⑦ 4.2.1); the frontstage/backstage mapping is my assumption, to be confirmed.","정보 출력 위치(고찰 ⑦ 4.2.1); 무대 앞·뒤 대응은 내 가정이며 확인 필요."))}</p></div>`},
 s224o:()=>{const R=[[D("减轻被看见的负担","Easing the burden of being seen","보이는 부담 완화"),D("化身、面部滤镜","Avatars, face filters","아바타·얼굴 필터"),D("追踪错误、难读他人情绪、自我关注","Tracking errors, hard to read others, self-focus","추적 오류, 타인 감정 읽기 어려움, 자기 집중")],[D("打开更多参与渠道","Opening channels for participation","참여 통로 확대"),D("互动转录、虚拟机器人主持","Interactive transcripts, virtual robot facilitators","상호작용 전사, 가상 로봇 진행자"),D("话多但学习没提高、延迟打断轮次、AI 难拒绝","More talk without learning, late output, agent hard to refuse","말은 늘지만 학습 없음, 지연 출력, AI 거절 어려움")],[D("让注意力与在场可见","Making attention and presence visible","주의·존재감 가시화"),D("空间布局、聚光","Spatial layouts, spotlights","공간 배치, 스포트라이트"),D("感到被监视、聚光不均匀","Feeling watched, uneven spotlight","감시받는 느낌, 불균등한 스포트라이트")],[D("提升理解与表现","Better understanding and performance","이해·수행 향상"),D("实时转录、对话地图","Live transcription, dialogue maps","실시간 전사, 대화 지도"),D("文字过载、泛泛或不合时宜","Text overload, generic or ill-timed","텍스트 과부하, 일반적·시의적절하지 않음")]];
  return `<div class="vz"><div class="oc head"><span>${e(D("结果","Outcome","결과"))}</span><span>${e(D("做法","Approach","방식"))}</span><span>${e(D("缺口","Shortfall","한계"))}</span></div>${R.map(r=>`<div class="oc"><b>${e(r[0])}</b><span class="ok">${e(r[1])}</span><span class="bad">${e(r[2])}</span></div>`).join("")}<p class="cscwn">${e(D("四类结果的益处与缺口（系统综述 ⑦），自绘归纳。","Benefits and shortfalls by four outcomes (systematic review ⑦), redrawn summary.","네 가지 결과의 이점과 한계(체계적 고찰 ⑦), 직접 정리."))}</p></div>`},
 bgprob:()=>{const P=[[D("线索变少","Fewer cues","단서 감소"),D("非语言线索少，临场感下降；延迟让人抢话","Fewer nonverbal cues, lower presence; lag causes overlap","비언어 단서 감소, 존재감 저하, 지연으로 말 겹침")],[D("容易分心","Easy to be distracted","쉽게 산만"),D("约三成会议里有人收发邮件","About 3 in 10 meetings include email use","회의의 약 30%에서 이메일 사용")],[D("媒介耗神","Demanding medium","매체 피로"),D("人脸又大又近，全程看到自己，镜像焦虑","Close faces, constant self-view, mirror anxiety","가까운 얼굴, 내내 자기 모습, 거울 불안")],[D("关掉摄像头","Switching video off","카메라 끄기"),D("缓解疲劳，但线索更少，陷入循环","Eases fatigue but removes more cues, a loop","피로 완화, 하지만 단서가 더 줄어 순환")]];
  return `<div class="vz"><div class="prob4">${P.map((x,i)=>`<div class="pr"><b>${e(x[0])}</b><span>${e(x[1])}</span></div>${i<3?'<em>→</em>':""}`).join("")}</div><p class="cscwn">${e(D("视频会议的问题如何互相牵连（据全文稿 2.1 整理，自绘）。","How the problems of videoconferencing feed one another (from full-text draft 2.1, redrawn).","화상회의 문제의 상호 연결(전문 초안 2.1 정리, 직접 그림)."))}</p></div>`},
 bgsol:()=>{const R=[[D("空间音频","Spatial audio","공간 오디오"),D("分辨谁在说话","Tell who is speaking","누가 말하는지 구분"),D("只帮个人","Helps individuals only","개인만 도움")],[D("表情、举手、投票","Reactions, hand raising, polls","반응·손들기·투표"),D("不开口也能参与","Take part without speaking","말 없이 참여"),D("图标少、位置固定、不易注意","Few icons, fixed place, easy to miss","아이콘 적음, 고정 위치, 눈에 띄지 않음")],[D("隐藏自己的画面","Hide self-view","자기 화면 숨기기"),D("减轻疲劳","Eases fatigue","피로 완화"),D("对引导讨论帮助不大","Little help for guiding discussion","토론 안내에는 도움 적음")],[D("人类主持人","Human facilitators","사람 진행자"),D("提高决策质量","Better decisions","더 나은 결정"),D("不总能请到","Not always available","항상 구할 수 없음")]];
  return `<div class="vz"><div class="oc head"><span>${e(D("办法","Solution","해결책"))}</span><span>${e(D("帮到什么","What it helps","도움"))}</span><span>${e(D("不足","Limit","한계"))}</span></div>${R.map(r=>`<div class="oc"><b>${e(r[0])}</b><span class="ok">${e(r[1])}</span><span class="bad">${e(r[2])}</span></div>`).join("")}</div>`}
});
{const _v=LVZ.v224;LVZ.v224=()=>_v()+LVZ.s224o()}
const LS={ch2:LIT,ch3:FW,ch4:DM,ch5:PRA,ch7:C7},LU={ch2:LITUI,ch3:FWUI,ch4:DMUI,ch5:PRUI,ch7:C7UI},LO={ch3:()=>LVZ.fwov(),ch4:()=>LVZ.dmov(),ch5:()=>LVZ.p5ov(),ch7:()=>""};
function litHTML(c){
  const F=c&&c.lit!=="ch2", L=LS[c.lit], U=LU[c.lit];
  const fw=F?LO[c.lit]():`<div class="fw">${L.map((p,i)=>`${i?'<div class="arr">→</div>':""}<button class="mc" data-sc="${p.id}"><div class="t"><span>${p.no} ${esc(T(p.title))}</span></div><div class="m"><span class="tag">${p.rq}</span> <span class="pill ${p.st}">${esc(T(U.st[p.st]))}</span></div><div class="chips" style="margin-top:8px">${T(p.kw).map(k=>`<span class="chip">${esc(k)}</span>`).join("")}</div><div class="m" style="margin-top:8px">${esc(T(p.role))}</div></button>`).join("")}</div>`;
  const sub=s=>`<div class="lsub" id="${s.id}"><div class="lh"><b>${s.no}</b><h4>${esc(T(s.title))}</h4>${s.upd?`<span class="upd">${esc(T(UI.updTag))} ${s.upd} · ${esc(T(UI.updSrc))}</span>`:""}</div>
    <div class="srow nofig"><div><p class="claim">${esc(T(s.claim))}</p>${s.src?`<div class="srcs"><span>${esc(T(D("来源","Source","출처")))}</span>${s.src.map(id=>`<button class="srcchip" ${S[id].feeds.includes(cur)?`data-sc="study-${id}"`:`data-go="${id}"`}>${S[id].no} ${esc(T(S[id].name))} · ${pc(sPct(S[id]))}</button>`).join("")}</div>`:""}${s.pts.filter(x=>!x.para).length?`<ul class="pts">${s.pts.filter(x=>!x.para).map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul>`:""}${s.pts.filter(x=>x.para).map(x=>`<p class="lp">${esc(T(x))}</p>`).join("")}</div></div>${s.viz?LVZ[s.viz]():""}
    ${s.todo?`<div class="lnote"><b>${esc(T(U.need))}</b> ${esc(T(s.todo))}</div>`:""}</div>`;
  return `<div class="sl">${esc(T(U.title))}</div><p class="lead2">${esc(T(U.why))}</p>${fw}<div class="note">${esc(T(U.note))}</div>`+
   L.map(p=>`<section class="lpart" id="${p.id}"><div class="ph"><b>${p.no}</b><h3>${esc(T(p.title))}</h3><span class="tag">${p.rq}</span><span class="pill ${p.st}">${esc(T(U.st[p.st]))}</span></div>
    ${F?"":(p.id==="p22"?LVZ.v22():"")+(p.id==="p23"?LVZ.v23():"")}${p.pre?LVZ[p.pre]():""}${p.lens?`<div class="lens"><div class="chips">${T(p.lensChips).map(k=>`<span class="chip strong">${esc(k)}</span>`).join("")}</div><p>${esc(T(p.lens))}</p></div>`:""}
    ${p.subs.map(sub).join("")}</section>`).join("");
}
UI.rqFromStory={zh:"由此提出的研究问题（沿用现版本，未改动）",en:"Research questions that follow (current version, unchanged)",ko:"이로부터 도출되는 연구 질문 (현 버전 유지)"};
/* ============ 渲染逻辑 ============ */
const W={done:1,doing:.5,todo:0};
let lang=(()=>{try{return localStorage.getItem("lang")||"zh"}catch(e){return"zh"}})();
let cur=(location.hash||"#overview").slice(1);
const $=id=>document.getElementById(id);
const T=o=>(o&&typeof o==="object"&&!Array.isArray(o))?(o[lang]!==undefined?o[lang]:o.zh):o;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const S=Object.fromEntries(DATA.studies.map(s=>[s.id,s]));
const sPct=s=>s.pct!==undefined?s.pct:s.stages.reduce((a,x)=>a+W[x],0)/s.stages.length;
const cPct=c=>c.pct!==undefined?c.pct:c.tasks.reduce((a,t)=>a+(t.study?sPct(S[t.study]):W[t.s]),0)/c.tasks.length;
const pc=v=>Math.round(v*100)+"%";
const stOf=v=>v>=.999?"done":v>0?"doing":"todo";
const CN=id=>DATA.chapters.find(c=>c.id===id);
const order=["overview",...DATA.chapters.map(c=>c.id),"log"];
const overall=()=>DATA.chapters.reduce((a,c)=>a+cPct(c),0)/DATA.chapters.length;
const rPct=()=>DATA.studies.reduce((a,x)=>a+sPct(x),0)/DATA.studies.length;

function pill(st){return `<span class="pill ${st}">${esc(T(UI.state[st]))}</span>`}
let pendScroll=null;
function readRoute(){
  const [page, anchor] = (location.hash.slice(1) || "overview").split("/");
  cur = page;
  pendScroll = anchor || null;
}
function go(id, anchor){
  const hash = "#" + id + (anchor ? "/" + anchor : "");
  if (location.hash !== hash) history.pushState(null, "", hash);
  readRoute();
  window.scrollTo({top:0});
  render();
}
function heroBlock(img,fit,kick,title,lead,pct,big){
  return `<section class="hero" data-big="${esc(big||"")}">
    <div class="kicker">${kick}</div><h2>${esc(title)}</h2>${lead?`<p>${esc(lead)}</p>`:""}
    ${pct===undefined?"":`<div class="row"><span class="big">${pc(pct)}</span><div class="pbar"><i style="width:${pc(pct)}"></i></div></div>`}</section>`;
}
function figs(keys){
  if(!keys.length)return "";
  return `<div class="sl">${esc(T(UI.figs))}</div><div class="figs">${keys.map(k=>`<figure><img src="${DATA.heroes[k]}" alt="${esc(T(DATA.figCaps[k]))}" loading="lazy"><figcaption>${esc(T(DATA.figCaps[k]))}</figcaption></figure>`).join("")}</div>`;
}
function studyBlock(s){
  const lab=UI.stages;
  return `<div class="studyblock" id="study-${s.id}"><div class="sbh"><b>${s.no}</b><h4>${esc(T(s.name))}</h4><span class="tag">${esc(s.rq)}</span><span class="sbk">${esc(T(s.kind))}</span><span class="sbp">${pc(sPct(s))}</span></div>
    <p class="sbn">${esc(T(s.note))}</p>
    <div class="spipe">${s.stages.map((x,i)=>`<span class="sp ${x}">${esc(T(lab[i]))}<small>${esc(T(UI.state[x]))}</small></span>`).join("")}</div>
    ${s.find?`<h5 class="sbf">${esc(T(UI.findH))}${s.upd?` <span class="upd">${esc(T(UI.updTag))} ${s.upd} · ${esc(T(UI.updSrc))}</span>`:""}</h5><ul class="core">${s.find.map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul>`:""}</div>`;
}
function studyCard(s){
  return `<button class="mc" data-go="${s.id}"><div class="t"><span>${s.no} ${esc(T(s.name))}</span><span class="tag">${pc(sPct(s))}</span></div>
    <div class="m">${esc(T(s.kind))} · ${esc(s.rq)} · ${esc(T(UI.feeds))} ${s.feeds.map(f=>CN(f).no).join("、")}</div>
    <div class="pipe">${s.stages.map(x=>`<span class="${x}"></span>`).join("")}</div></button>`;
}
function nav(){
  const item=(id,no,label,p)=>`<button class="nav" data-go="${id}" ${cur===id?'aria-current="true"':""}><span class="no">${no}</span><span class="tx">${esc(label)}${p===undefined?"":`<span class="mini"><i style="width:${pc(p)}"></i></span>`}</span>${p===undefined?"":`<span class="pp">${pc(p)}</span>`}</button>`;
  $("side").innerHTML=
    `<div class="gh">${esc(T(UI.g_over))}</div>`+item("overview","◎",T(UI.overview),overall())+
    `<div class="gh">${esc(T(UI.g_ch))}</div>`+DATA.chapters.map(c=>item(c.id,c.no,T(c.name),cPct(c))+(cur===c.id?tocHTML(c):"")).join("")+
    `<div class="gh">${esc(T(UI.g_log))}</div>`+item("log","✎",T(UI.logTitle));
}

function researchStructure(){
  const sp=id=>{const x=S[id];return x?`<button class="stpill" data-go="${x.id}"><b>${x.no}</b> ${esc(T(x.name))}<span>${pc(sPct(x))}</span></button>`:""};
  const bn=(id,t)=>{const c=CN(id);return `<button class="rs2b" data-go="${id}"><b>${esc(T(t))}</b><i>${pc(id==="ch5"?(cPct(c)+cPct(CN("ch6")))/2:cPct(c))}</i></button>`};
  const bx=(h,sub,extra="",cls="")=>`<div class="rs2x ${cls}"><b>${esc(T(h))}</b>${sub?`<small>${esc(T(sub))}</small>`:""}${extra}</div>`;
  const ar=`<span class="rs2a">▶</span>`;
  const circ=(t,c)=>`<div class="rs2c" style="--c:${c}">${esc(T(t))}</div>`;
  const chip=(t,c)=>`<span class="rs2k" style="--c:${c}">${esc(T(t))}</span>`;
  const G="#cfe6da",O="#f2d6bd",P="#e3d6f0",Y="#f4e3a8";
  const ch1=`${bn("ch1",D("Ch.1 绪论","Ch.1 Introduction","Ch.1 서론"))}
   <div class="rs2circ">${circ(D("老年人","Older adults","노년층"),"#fff")}<span class="rs2ab">⇄</span>${circ(D("AI 中介","AI mediation","AI 중재"),"#fff")}<span class="rs2ab">⇄</span>${circ(D("在线社区","Online community","온라인 커뮤니티"),"#fff")}</div>
   <div class="rs2r3">${bx(D("01 研究背景","01 Background","01 배경"),D("晚年社会关系收缩，社区参与成为重要途径","social ties shrink in later life; communities matter","노년기 관계 축소"))}${bx(D("02 参与的障碍与价值","02 Barriers and value","02 장벽과 가치"),D("参与既有价值，也有障碍与张力","participation has value, barriers and tension","가치와 장벽"))}${bx(D("03 研究问题","03 Research questions","03 연구 질문"),D("主问题 + RQ1 社区参与 · RQ2 AI 介入 · RQ3 设计方法","main question + RQ1 participation · RQ2 AI · RQ3 method","주 질문 + RQ1–3"))}</div>`;
  const ch2=`${bn("ch2",D("Ch.2 文献综述","Ch.2 Literature review","Ch.2 문헌 고찰"))}
   <div class="rs2r3">${bx(D("01 理论与演变","01 Theory and evolution","01 이론과 변천"),D("从参与到有意义的参与","from participation to meaningful participation","참여에서 의미 있는 참여로"))}${ar}${bx(D("02 影响因素","02 Factors","02 영향 요인"),D("个人、关系、社区、平台","person, ties, community, platform","개인·관계·커뮤니티·플랫폼"))}${ar}${bx(D("03 设计方法","03 Design methods","03 설계 방법"),D("AI 介入与设计方法的现状与缺口","state and gaps of AI and design methods","현황과 격차"))}</div>`;
  const ch3=`${bn("ch3",D("Ch.3 理论框架","Ch.3 Theoretical framework","Ch.3 이론적 틀"))}
   <div class="rs2r3 hd"><div class="rs2h">${esc(T(D("3.1 社区参与的构成 · RQ1","3.1 Composition of participation · RQ1","3.1 참여의 구성 · RQ1")))}</div><div class="rs2h">${esc(T(D("3.2 AI 介入的设计空间 · RQ2","3.2 AI design space · RQ2","3.2 AI 설계 공간 · RQ2")))}</div><div class="rs2h">${esc(T(D("3.3 概念框架 · RQ1+RQ2","3.3 Concept framework","3.3 개념 틀")))}</div></div>
   <div class="rs2r3">${bx(D("情境 + 张力","Context + tension","상황 + 긴장"),"",`<div class="rs2ks">${chip(D("场所 · 活动 · 角色","place · activity · role","장소·활동·역할"),G)}${chip(D("个体 · 他人 · 线索","self · others · cues","개인·타인·단서"),Y)}</div><div class="chst">${sp("s1")}</div>`)}${ar}${bx(D("四个维度","Four dimensions","네 차원"),"",`<div class="rs2ks">${chip(D("时机","timing","시점"),O)}${chip(D("空间","space","공간"),O)}${chip(D("能动性","agency","주체성"),O)}${chip(D("功能","function","기능"),O)}</div><div class="chst">${sp("s7")}</div>`)}${ar}${bx(D("对接 → 四层分析框架","Mapping → four-layer framework","대응 → 네 층위 틀"),"",`<div class="rs2map">${chip(D("3.1 参与要素","3.1 participation","3.1 참여 요소"),G)}<span>×</span>${chip(D("3.2 设计维度","3.2 design dims","3.2 설계 차원"),O)}</div><div class="rs2dn">↓ ${esc(T(D("对接","map","대응")))}</div><div class="rs2pyr">${SVW(`<g transform="translate(4 4)">${PYRg()}</g>`,"0 0 252 184","pyrsvg")}</div>`)}</div>`;
  const ch4=`${bn("ch4",D("Ch.4 设计方法论 · RQ3","Ch.4 Design methodology · RQ3","Ch.4 설계 방법론 · RQ3"))}
   <div class="rs2r3 hd"><div class="rs2h">${esc(T(D("研究视角","Perspective","관점")))}</div><div class="rs2h">${esc(T(D("设计研究过程","Design research process","설계 연구 과정")))}</div><div class="rs2h">${esc(T(D("五步工具包","Five-step toolkit","다섯 단계 툴킷")))}</div></div>
   <div class="rs2r3">${bx(D("以设计作为研究参与的途径","Design as a way to study participation","설계를 통한 연구"),"")}${ar}${bx(D("设计研究过程","Design research process","설계 연구 과정"),"",`<div class="rs2ks">${chip(D("① 理解参与","1 understand","1 이해"),G)}<span class="rs2dn">↓</span>${chip(D("② 构想介入","2 envision","2 구상"),Y)}<span class="rs2dn">↓</span>${chip(D("③ 合成与试用","3 synthesise & try","3 합성·시도"),O)}<span class="rs2dn">↓</span>${chip(D("④ 评价与抽象","4 evaluate","4 평가"),P)}</div><div class="rs2dn">↺ ${esc(T(D("知识回流到 3.1、3.2、工具包","feeds back to 3.1, 3.2, toolkit","3.1·3.2·툴킷으로 환류")))}</div>`)}${ar}${bx(D("五步工具包","Five-step toolkit","다섯 단계 툴킷"),"",`<div class="rs2ks">${chip(D("01 情境","01 context","01 상황"),G)}${chip(D("02 角色","02 role","02 역할"),P)}${chip(D("03 张力","03 tension","03 긴장"),Y)}${chip(D("04 AI 介入","04 AI","04 AI"),O)}${chip(D("05 概念","05 concept","05 개념"),P)}</div>`+`<div class="chst">${sp("s2")}</div>`)}</div>`;
  const ch56=`${bn("ch5",D("Ch.5–6 设计实践与验证","Ch.5–6 Design practice and verification","Ch.5–6 설계 실천과 검증"))}
   <div class="rs2r2">${bx(D("Ch.5 设计实践一：异步 · 小植（微信群）","Ch.5 Practice I: async · XiaoZhi (WeChat)","Ch.5 실천 I: 비동기 · 샤오즈"),D("背景 → 洞察 → 概念 → 实现 → 验证","background → insight → concept → build → verify","배경→통찰→개념→구현→검증"),`<div class="chst">${sp("s3")}</div>`)}${bx(D("Ch.6 设计实践二：同步 · 视频会议（待定）","Ch.6 Practice II: sync · videoconference (TBD)","Ch.6 실천 II: 동기 · 화상회의(미정)"),D("同步社区，设计思路还没想好","synchronous; design idea not settled","동기, 미정"),`<div class="chst">${sp("s5")}</div>`,"dash")}</div>
   <div class="rs2v">${esc(T(D("验证：框架（Ch.3）解释得了吗？方法（Ch.4）推得出吗？结果回头修正框架与方法","Verify: does the framework explain it, can the method derive it? Results revise Ch.3 and Ch.4","검증 결과가 3·4장을 수정")))}</div>`;
  const ch7=`${bn("ch7",D("Ch.7 讨论与结论","Ch.7 Discussion and conclusion","Ch.7 논의와 결론"))}
   <div class="rs2r3">${bx(D("01 三个问题的回答","01 Answers to RQ1–RQ3","01 세 질문의 답"),"")}${bx(D("02 理论 · 方法 · 实践贡献","02 Contributions","02 기여"),"")}${bx(D("03 局限与未来工作","03 Limits and future work","03 한계와 향후 연구"),"")}</div>`;
  const st=(body,lab)=>`<div class="rs2s">${body}</div><div class="rs2l"><span>${esc(T(lab))}</span></div>`;
  return `<div class="sl">${esc(T(D("整体研究结构","Overall research structure","전체 연구 구조")))}</div><div class="rs2">${st(ch1,D("提出问题","Pose the problem","문제 제기"))}${st(ch2,D("研究基础","Foundation","연구 기반"))}${st(ch3,D("理论框架","Framework","이론적 틀"))}${st(ch4,D("提出方法","Propose the method","방법 제안"))}${st(ch56,D("实践验证","Practice and verification","실천과 검증"))}${st(ch7,D("总结反思","Conclude and reflect","결론"))}</div>`;
}
function viewOverview(){
  const sd=DATA.studies.filter(s=>sPct(s)>=.999).length, sg=DATA.studies.filter(s=>{const v=sPct(s);return v>0&&v<.999}).length, cd=DATA.chapters.filter(c=>cPct(c)>=.999).length;
  return `<section class="hero" data-big="PhD"><div class="kicker"><span>${esc(T(UI.updated))} ${DATA.updated}</span></div><h2>${esc(T(UI.title))}</h2><p>${esc(T(UI.sub))}</p><div class="row"><span class="rl">${esc(T(UI.rsch))}</span><span class="big">${pc(rPct())}</span><div class="pbar"><i style="width:${pc(rPct())}"></i></div></div><div class="row"><span class="rl">${esc(T(UI.overall))}</span><span class="big">${pc(overall())}</span><div class="pbar"><i style="width:${pc(overall())}"></i></div></div></section>`+
  `<div class="body">
    ${researchStructure()}
    <div class="sl" id="research-questions">${esc(T(UI.rqSec))}</div>
    <div class="rqs"><div class="rq main" id="main-rq"><b>${esc(T(UI.mainRQ))}</b><span>${esc(T(DATA.mainRQ))}</span></div>
    ${DATA.rqs.map(r=>`<div class="rq" id="${r.id.toLowerCase()}"><b>${r.id}</b><span><strong>${esc(T(r.name))}</strong> · ${esc(T(r.text))}</span></div>`).join("")}</div>
    <div class="sl" id="progress-overview">${esc(T({zh:"进度概览",en:"Progress overview",ko:"진행 개요"}))}</div>
    <div class="tiles"><div class="tile"><div class="n">${pc(rPct())}</div><div class="l">${esc(T(UI.rsch))}</div></div><div class="tile"><div class="n">${pc(overall())}</div><div class="l">${esc(T(UI.overall))}</div></div>
    <div class="tile"><div class="n">${sd} / ${DATA.studies.length}</div><div class="l">${esc(T(UI.sDone))}</div></div>
    <div class="tile"><div class="n">${sg}</div><div class="l">${esc(T(UI.sDoing))}</div></div>
    <div class="tile"><div class="n">${cd} / ${DATA.chapters.length}</div><div class="l">${esc(T(UI.cDone))}</div></div></div>
    <div class="sl" id="study-map">${esc(T(UI.flow))}</div><p class="lead2" style="margin-top:0">${esc(T(UI.pnote))}</p>
    <div class="chlist">${DATA.chapters.map(c=>{const ls=DATA.studies.filter(x=>x.feeds.includes(c.id));return `<div class="chrow"><button class="mc" data-go="${c.id}"><div class="t"><span>${c.no} ${esc(T(c.name))}</span><span class="tag">${pc(cPct(c))}</span></div><div class="m">${esc(c.rq||"—")}</div></button>${ls.length?`<div class="chst">${ls.map(x=>`<button class="stpill" data-go="${x.id}"><b>${x.no}</b> ${esc(T(x.name))}<span>${pc(sPct(x))}</span></button>`).join("")}</div>`:""}</div>`}).join("")}</div>

  </div>`;
}
function fullTextHTML(f){return `<div class="fulltext" id="full-text"><div><b>${esc(T(f.title))}</b><p>${esc(T(f.note))}</p></div><a class="ftlink" href="${f.url}" target="_blank" rel="noopener noreferrer">${esc(T(f.label))} ↗</a></div>`}
function bgHTML(b){return `<div class="sl" id="chapter-background">${esc(T(b.title))} <span class="upd">${esc(T(UI.updTag))} ${b.upd} · ${esc(T(UI.updSrc))}</span></div>${b.secs.map(x=>`<h4 class="bgh">${esc(T(x.h))}</h4>${x.paras.map(t=>`<p class="lp">${esc(T(t))}</p>`).join("")}${x.viz?LVZ[x.viz]():""}`).join("")}${b.todo?`<div class="lnote">${esc(b.todo)}</div>`:""}`}
function viewChapter(c){
  const linked=DATA.studies.filter(s=>s.feeds.includes(c.id));
  return heroBlock(c.hero,c.heroFit,`<span>${c.no}</span>${c.rq?`<span class="tag">${esc(c.rq)}</span>`:""}`,T(c.name),T(c.lead),cPct(c),c.no)+
  `<div class="body">${c.fullText?fullTextHTML(c.fullText):""}${c.story?storyHTML():""}${c.lit?litHTML(c):""}${c.bg?bgHTML(c.bg):""}${c.hideBottom?"":`<div class="cols"><div><div class="sl" id="core-content">${esc(T(UI.core))}</div><ul class="core">${c.core.map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul></div>
  <div><div class="sl" id="chapter-progress">${esc(T(UI.prog))}</div><ul class="tasks">${c.tasks.map(t=>{
    if(t.study){const s=S[t.study],st=stOf(sPct(s));return `<li><span class="dot ${st}"></span><button class="link" data-sc="study-${s.id}">${s.no} ${esc(T(s.name))}</button>${pill(st)}</li>`}
    return `<li><span class="dot ${t.s}"></span><span>${esc(T(t.t))}</span>${pill(t.s)}</li>`}).join("")}</ul></div></div>`}
  ${linked.length?`<div class="sl" id="studies-in-chapter">${esc(T(UI.inThis))}</div>${linked.map(studyBlock).join("")}`:""}
  ${figs(c.figs)}${npBlock()}</div>`;
}
function viewStudy(s){
  return heroBlock(s.feeds[0]&&CN(s.feeds[0]).hero,CN(s.feeds[0]).heroFit,`<span>${s.no}</span><span class="tag">${esc(s.rq)}</span><span>${esc(T(s.kind))}</span>`,T(s.name),T(s.note),sPct(s),s.no)+
  `<div class="body"><div class="sl">${esc(T(UI.stagesH))}</div>
  <ul class="tasks">${s.stages.map((x,i)=>`<li><span class="dot ${x}"></span><span>${esc(T(UI.stages[i]))}</span>${pill(x)}</li>`).join("")}</ul>
  ${s.find?`<div class="sl">${esc(T(UI.findH))}${s.upd?` <span class="upd">${esc(T(UI.updTag))} ${s.upd} · ${esc(T(UI.updSrc))}</span>`:""}</div><ul class="core">${s.find.map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul>`:""}<div class="sl">${esc(T(UI.feeds))}</div><div class="cards">${s.feeds.map(f=>`<button class="mc" data-go="${f}"><div class="t"><span>${CN(f).no} ${esc(T(CN(f).name))}</span><span class="tag">${pc(cPct(CN(f)))}</span></div></button>`).join("")}</div>${npBlock()}</div>`;
}
function viewLog(){
  return heroBlock("","",`<span>${esc(T(UI.updated))} ${DATA.updated}</span>`,T(UI.logTitle),"",undefined,"Log")+
  `<div class="body"><div class="log">${DATA.log.map((l,i)=>`<div id="log-${l.date}-${i+1}"><time>${l.date}</time><p>${esc(T(l.text))}</p></div>`).join("")}</div>${npBlock()}</div>`;
}
function npBlock(){
  const i=order.indexOf(cur);
  return `<div class="np"><button data-go="${order[i-1]??""}" ${i<=0?"disabled":""}>${esc(T(UI.prev))}</button><button data-go="${order[i+1]??""}" ${i>=order.length-1?"disabled":""}>${esc(T(UI.next))}</button></div>`;
}

function tocHTML(c){
  let h="";
  if(c.story)h+=[["c1bg","1.1",D("研究背景","Background","연구 배경")],["c1rq","1.2",D("研究问题","Research questions","연구 질문")]].map(x=>`<button class="nav sub p" data-sc="${x[0]}" data-spy="${x[0]}"><span class="no">${x[1]}</span><span class="tx">${esc(T(x[2]))}</span></button>`).join("");
  if(c.lit){const L=LS[c.lit];h+=L.map(p=>`<button class="nav sub p" data-sc="${p.id}" data-spy="${p.id}"><span class="no">${p.no}</span><span class="tx">${esc(T(p.title))}</span></button>`+p.subs.map(x=>`<button class="nav sub s" data-sc="${x.id}" data-part="${p.id}" data-spy="${x.id}" hidden><span class="no">${x.no}</span><span class="tx">${esc(T(x.title))}</span></button>`).join("")).join("")}
  return h?`<div class="toc">${h}</div>`:"";
}
let spyT=0;
function spy(){
  const items=[...document.querySelectorAll("#side [data-spy]")]; if(!items.length)return;
  let act=items[0].dataset.spy;
  items.forEach(b=>{const el=$(b.dataset.spy);if(el&&el.getBoundingClientRect().top<=150)act=b.dataset.spy});
  const ae=items.find(b=>b.dataset.spy===act);
  const part=ae.dataset.part||(ae.classList.contains("p")?act:null);
  items.forEach(b=>{if(b.dataset.part)b.hidden=b.dataset.part!==part;
    b.classList.toggle("on",b.dataset.spy===act||(b.classList.contains("p")&&!b.classList.contains("st")&&b.dataset.spy===part));});
  if(ae.dataset.part){const sd=$("side"),r=ae.getBoundingClientRect(),sr=sd.getBoundingClientRect();if(r.top<sr.top+40||r.bottom>sr.bottom-20)ae.scrollIntoView({block:"nearest"})}
}
addEventListener("scroll",()=>{cancelAnimationFrame(spyT);spyT=requestAnimationFrame(spy)},{passive:true});
function render(){
  if(S[cur]){pendScroll="study-"+cur;cur=S[cur].feeds[0];history.replaceState(null,"","#"+cur+"/"+pendScroll)}
  if(!order.includes(cur))cur="overview";
  document.documentElement.lang={zh:"zh-CN",en:"en",ko:"ko"}[lang];
  document.title=T(UI.title)+" | Tongtong";
  $("mTitle").textContent=T(UI.title); $("mSub").textContent=T(UI.sub)+" · "+T(UI.updated)+" "+DATA.updated;
  $("notice").textContent=T(UI.notice);
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===lang));
  nav();
  $("panel").innerHTML=cur==="overview"?viewOverview():cur==="log"?viewLog():CN(cur)?viewChapter(CN(cur)):viewStudy(S[cur]);
  if(pendScroll){const id=pendScroll;pendScroll=null;setTimeout(()=>{const el=$(id);if(el)el.scrollIntoView({block:"start"})},30)}
  spy();
  document.dispatchEvent(new Event("research:render"));
}
document.addEventListener("click",e=>{
  const l=e.target.closest("button[data-lang]");
  if(l){lang=l.dataset.lang;try{localStorage.setItem("lang",lang)}catch(x){}render();return}
  const sc=e.target.closest("[data-sc]");
  if(sc){const el=$(sc.dataset.sc);if(el){
      history.replaceState(null, "", "#" + cur + "/" + sc.dataset.sc);
      el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
    }return}
  const b=e.target.closest("[data-go]");
  if(b&&!b.disabled)go(b.dataset.go);
});
addEventListener("hashchange",()=>{readRoute();if(!pendScroll)window.scrollTo({top:0});render()});
readRoute();
render();
