export const VERSION='6.0';
// Endpoint names are the single source for the four-letter type codes.
export const endpointWords=[['Reflection','Dialogue'],['Observation','Experimentation'],['Context','Modeling'],['Branching','Following']];
export const endpointLetters=endpointWords.map(pair=>pair.map(word=>word[0]));
export const typeCode=t=>t.bits.map((bit,axis)=>endpointLetters[axis][bit]).join('');
export const axes=[
  {
    "name": "思路形成",
    "left": "自行酝酿",
    "right": "交互生成",
    "detail": [
      "你更倾向先给自己的想法一点成形的空间，再让别人的视角加入。",
      "你更倾向让对话参与想法的形成，边交换边发现自己想问什么。"
    ],
    "tip": [
      "想法还没完整时，先分享其中一个疑问。",
      "交流之前，给自己留两分钟写下初步想法。"
    ]
  },
  {
    "name": "获取信息",
    "left": "观察推演",
    "right": "试探反馈",
    "detail": [
      "你更倾向利用已有线索，想一想可能发生什么，再选择下一步。",
      "你更倾向通过一次可撤回的小行动，让变化提供下一条信息。"
    ],
    "tip": [
      "给观察设一个终点，安排一次低成本尝试。",
      "行动前先记下预期，方便与实际反馈对照。"
    ]
  },
  {
    "name": "组织理解",
    "left": "情境锚定",
    "right": "关系建模",
    "detail": [
      "一件实际发生的事，往往更容易成为你理解问题的支点。这不等于更注重细节。",
      "把条件和现象联系起来，往往更容易帮助你理解问题。这不等于更理性。"
    ],
    "tip": [
      "给两个具体例子找一个共同联系。",
      "用一个实际例子检查自己的解释。"
    ]
  },
  {
    "name": "注意去向",
    "left": "展开分支",
    "right": "追踪主线",
    "detail": [
      "有余地选择时，你更愿意让新的问题带你转向另一条路。",
      "有余地选择时，你更愿意沿着当前的问题继续走一段。"
    ],
    "tip": [
      "从新出现的方向中选一个，约定下次接着看。",
      "给新冒出的旁支留一个小小的时间窗口。"
    ]
  }
];
export const scenarios=[
  {
    "id": 0,
    "title": "消失的声音",
    "intro": "你和朋友借住在海边的老书店。唱片转着，你走到书架旁，低沉的鼓声忽然轻了。退后一步，它又回来了。你们有一下午可以慢慢找原因。",
    "questions": [
      {
        "id": 0,
        "axis": 0,
        "text": "刚刚发现这个位置，你会怎样开始？",
        "a": "在心里过一遍可能的原因",
        "b": "和朋友轮流说说可能的原因"
      },
      {
        "id": 1,
        "axis": 1,
        "text": "想知道安静的范围有多大，你更想……",
        "a": "看朋友来回走时在哪儿停下来听",
        "b": "自己沿着书架来回走几步听听"
      },
      {
        "id": 2,
        "axis": 2,
        "text": "听了几遍后，你会怎样记下发现？",
        "a": "记下走过书架时声音怎样一路变化",
        "b": "标出几个位置和音量的对应关系"
      },
      {
        "id": 3,
        "axis": 0,
        "text": "朋友说，刚才那段鼓声本来就轻。你会……",
        "a": "先在脑中对照自己的印象",
        "b": "和朋友接着聊，拼出当时的情形"
      },
      {
        "id": 4,
        "axis": 1,
        "text": "书架和窗边都出现过这种变化。你想先……",
        "a": "对照刚才两处的录音",
        "b": "把唱机挪一点，再听两处的声音"
      },
      {
        "id": 5,
        "axis": 3,
        "text": "鼓声的变化有了初步解释。再听一首，你更想……",
        "a": "找找房间里其他有趣的声音",
        "b": "听听换首曲子后那个位置还安静吗"
      }
    ]
  },
  {
    "id": 1,
    "title": "明天的照片",
    "intro": "唱片封套里掉出一张海港照片，背面竟盖着明天的日期。照片里的钟楼还在，旁边却多了一座开满花的拱门。店主借给你们一本旧相册。",
    "questions": [
      {
        "id": 6,
        "axis": 2,
        "text": "翻开相册，你更想怎样理解这些照片？",
        "a": "跟着其中一组照片重走一次拍摄过程",
        "b": "把不同照片里的地标按相对位置连起来"
      },
      {
        "id": 7,
        "axis": 1,
        "text": "拱门可能藏在某个角度。你更愿意……",
        "a": "对照相册里几个角度的街景",
        "b": "拿着照片到街口换几个角度取景"
      },
      {
        "id": 8,
        "axis": 0,
        "text": "你想到一个关于日期的猜测。下一步呢？",
        "a": "先在便签上把猜测写完整",
        "b": "把开头说给朋友听，一起往下想"
      },
      {
        "id": 9,
        "axis": 3,
        "text": "相册里还夹着一张奇怪的船票。你想……",
        "a": "看看船票背后会有什么故事",
        "b": "接着找照片日期的来历"
      },
      {
        "id": 10,
        "axis": 2,
        "text": "店主愿意补充一段说明。你想听哪一段？",
        "a": "某张照片从拍摄到盖章的经过",
        "b": "拍摄日期和盖章日期之间的规律"
      },
      {
        "id": 11,
        "axis": 3,
        "text": "日期的谜底揭开了，你还想翻哪一页？",
        "a": "其他带着神秘记号的物件",
        "b": "同一枚日期章留下的更多印记"
      }
    ]
  },
  {
    "id": 2,
    "title": "没有说明书的盒子",
    "intro": "店主把一只铜盒放到桌上，说这是从前的橱窗玩具，随便试。两个旋钮、一排小齿轮，还有一盏时亮时暗的灯。朋友也凑了过来。",
    "questions": [
      {
        "id": 12,
        "axis": 1,
        "text": "灯正在闪。你会先……",
        "a": "看完一轮齿轮的转动",
        "b": "轻转一个旋钮看灯的反应"
      },
      {
        "id": 13,
        "axis": 0,
        "text": "两个旋钮好像互相牵制。你想怎样理清？",
        "a": "自己在心里模拟它们的动作",
        "b": "和朋友一人接一句推想"
      },
      {
        "id": 14,
        "axis": 2,
        "text": "要向刚进门的人解释亮灯的秘密，你会……",
        "a": "演示一次从转动到亮灯的过程",
        "b": "说明两个旋钮分别怎样影响灯"
      },
      {
        "id": 15,
        "axis": 3,
        "text": "已经能让灯稳定亮起，你还想……",
        "a": "试试盒子上其他机关有什么用",
        "b": "弄清亮灯时间能控制得多准"
      },
      {
        "id": 16,
        "axis": 0,
        "text": "店主请你们留张玩法提示，你更喜欢……",
        "a": "各自先拟一句，再合在一起",
        "b": "一人说半句，另一人接着补"
      },
      {
        "id": 17,
        "axis": 2,
        "text": "提示旁还可以画一幅图，你会画……",
        "a": "某次成功亮灯的连环画",
        "b": "旋钮位置与亮灯状态的对照图"
      }
    ]
  },
  {
    "id": 3,
    "title": "没有地图的小城",
    "intro": "你和朋友沿海散步，离晚饭还早。白墙上画着一只蓝色小鸟。转过街角，它又出现了，这次嘴里还衔着一朵花。",
    "questions": [
      {
        "id": 18,
        "axis": 3,
        "text": "小路分岔了，两边都能回到海边。你想……",
        "a": "去看另一条街上有什么新图案",
        "b": "沿着蓝鸟的踪迹走下去"
      },
      {
        "id": 19,
        "axis": 0,
        "text": "对蓝鸟的来历，你更想……",
        "a": "各自想一个版本，再交换故事",
        "b": "边走边聊，一起编出一个版本"
      },
      {
        "id": 20,
        "axis": 1,
        "text": "你怀疑从拱门望过去能看到下一只鸟。你会……",
        "a": "根据墙面朝向和街景照片推断",
        "b": "走到拱门旁换几个位置看看"
      },
      {
        "id": 21,
        "axis": 2,
        "text": "街坊愿意讲讲这些壁画，你最想知道……",
        "a": "一只蓝鸟是怎样被画上墙的",
        "b": "不同街道的图案有什么联系"
      },
      {
        "id": 22,
        "axis": 3,
        "text": "蓝鸟的作者还制作风铃。你想多问一句……",
        "a": "风铃的声音是怎么选的",
        "b": "蓝鸟嘴里的花是怎么选的"
      },
      {
        "id": 23,
        "axis": 1,
        "text": "天色渐暗，你想知道蓝鸟在灯下会变成什么颜色。你会……",
        "a": "看看墙上已经被灯照亮的部分",
        "b": "用手电照一下旁边的蓝鸟"
      }
    ]
  },
  {
    "id": 4,
    "title": "偏航的纸飞机",
    "intro": "书店阁楼里摆着几架纸飞机。照同一张图折的两架飞机，一架直飞，一架总往左转。纸张充足，窗外也没有风。",
    "questions": [
      {
        "id": 24,
        "axis": 1,
        "text": "你最想先做哪一步？",
        "a": "对着灯比较两架飞机的折痕",
        "b": "把左翼压平一点再飞一次"
      },
      {
        "id": 25,
        "axis": 2,
        "text": "朋友记录了几轮飞行。你想让他怎样展示？",
        "a": "跟着一架飞机看每次调整后的变化",
        "b": "把各架飞机的折法和航线放在一起比较"
      },
      {
        "id": 26,
        "axis": 0,
        "text": "你们都想到一个原因。你会……",
        "a": "先各自画下来，再交换",
        "b": "直接聊起来，让彼此的想法接上"
      },
      {
        "id": 27,
        "axis": 3,
        "text": "左转的原因已经找到。你会用下一张纸……",
        "a": "折一种全新的飞行玩具",
        "b": "看看能不能让这架飞机向右转"
      },
      {
        "id": 28,
        "axis": 0,
        "text": "两个人对一次突然俯冲有不同解释。你倾向……",
        "a": "先各自回想那次飞行再讨论",
        "b": "从分歧处开始互相追问"
      },
      {
        "id": 29,
        "axis": 3,
        "text": "明天还能来阁楼玩，你想留个什么问题？",
        "a": "纸做的东西还能怎样在空中移动？",
        "b": "这架飞机转弯的弧度还能怎样改变？"
      }
    ]
  },
  {
    "id": 5,
    "title": "没写完的信",
    "intro": "离开前，店主递给你们一本旅人留言簿。最后一页夹着一封没有写完的信：“在这座小城，每当钟声响起……”旁边压着一朵小花。",
    "questions": [
      {
        "id": 30,
        "axis": 2,
        "text": "想把这几天的发现写进回信，你更愿意……",
        "a": "选几个亲历的片段串成故事",
        "b": "用几个发现之间的联系组织全文"
      },
      {
        "id": 31,
        "axis": 0,
        "text": "面对那半句话，你想怎样续写？",
        "a": "先默写一个自己喜欢的结尾",
        "b": "和朋友轮流接一句找灵感"
      },
      {
        "id": 32,
        "axis": 1,
        "text": "你怀疑夹花的位置正好遮住了字迹。你想……",
        "a": "先看看纸上的压痕和露出的笔画",
        "b": "轻轻挪开可以移动的花签看看"
      },
      {
        "id": 33,
        "axis": 3,
        "text": "信末提到一座小岛。你更想翻找……",
        "a": "其他旅人写下的岛上见闻",
        "b": "写信人后来有没有补上那句话"
      },
      {
        "id": 34,
        "axis": 2,
        "text": "想留一张线索小卡给下一位旅人，你会画……",
        "a": "一条重现当天经历的路线",
        "b": "一张连接地点、声音和记号的图"
      },
      {
        "id": 35,
        "axis": 1,
        "text": "回信有两种排法。你怎么决定哪种读起来更顺？",
        "a": "先在心里比较两种阅读顺序",
        "b": "动手把便签各排一次读读看"
      }
    ]
  }
];
const axisCounts=[0,0,0,0];
export const questions=scenarios.flatMap(s=>s.questions.map(q=>{const n=axisCounts[q.axis]++,flip=(n+q.axis)%2===1;return {id:q.id,scenario:s.id,axis:q.axis,text:q.text,left:flip?q.b:q.a,right:flip?q.a:q.b,sign:flip?-1:1};}));
export const families=[
 {name:'寻迹家族',color:'#36857d',bg:'#e7f2eb',line:'从一件真实发生的事，打开探索的入口。',names:['漫游观察家','寻踪观察者','线索联络员','共同寻踪者'],en:['Wandering Observer','Trail Observer','Clue Connector','Shared Tracker']},
 {name:'推演家族',color:'#8160ae',bg:'#eee8f6',line:'把零散的信息，连成值得推敲的想法。',names:['灵感漫游者','逻辑解谜者','观点连接者','思路合伙人'],en:['Idea Wanderer','Logic Explorer','Perspective Weaver','Thinking Partner']},
 {name:'实作家族',color:'#bf7950',bg:'#fbede0',line:'从一次小小的行动里，获得新的发现。',names:['即兴试玩家','专注手艺人','行动召集人','默契搭档'],en:['Playful Tinkerer','Focused Maker','Action Gatherer','Hands-on Partner']},
 {name:'建构家族',color:'#4e7ba6',bg:'#e7eef8',line:'让脑中的关系，变成可以试验的东西。',names:['点子发明家','系统搭建者','创意串联者','蓝图合作者'],en:['Idea Inventor','System Builder','Creative Connector','Blueprint Partner']}
];
export const types=families.flatMap((f,fi)=>f.names.map((name,k)=>({id:fi*4+k,name,english:f.en[k],family:fi,bits:[k>>1,fi>>1,fi%2,k%2]})));

export function score(answers){return axes.map((_,axis)=>{const items=questions.filter(q=>q.axis===axis);if(items.some(q=>!Number.isInteger(answers[q.id])||Math.abs(answers[q.id])>3))throw Error('Please complete every question.');return items.reduce((s,q)=>s+answers[q.id]*q.sign,0)/(items.length*3);});}
export function classify(scores,ties={}){const bits=scores.map((v,i)=>v===0?ties[i]:Number(v>0));if(bits.some(v=>v!==0&&v!==1))return null;return types.find(t=>t.bits.every((v,i)=>v===bits[i]));}
export function clarity(scores){return Math.round(scores.reduce((s,v)=>s+Math.abs(v),0)/4*100);}
export function journey(t){const [a,b,c,d]=t.bits;const start=[['你常先自己理一理已有线索','你常先自己做一点小尝试'],['你常从交谈中拼出下一步','你常和别人边尝试边交换发现']][a][b];return start+'，'+(c?'把现象连成解释':'用实际经历建立理解')+'；'+(d?'有了新线索，仍愿意沿当前问题走一段。':'新问题出现时，也愿意转入另一条路。');}
