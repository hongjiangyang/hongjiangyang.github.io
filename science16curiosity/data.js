export const VERSION='9.0';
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
        "text": "鼓声刚变轻，你会怎样形成第一个猜想？",
        "a": "各自想一会儿，再交换猜想",
        "b": "轮流接话，一起想出猜想"
      },
      {
        "id": 1,
        "axis": 1,
        "text": "想知道安静的范围，你会先……",
        "a": "听店主沿书架录下的声音",
        "b": "沿书架换几个位置试听"
      },
      {
        "id": 2,
        "axis": 2,
        "text": "给这段声音写条笔记，你会记下……",
        "a": "走过书架时鼓声变化的过程",
        "b": "站立位置与鼓声音量的对应关系"
      },
      {
        "id": 3,
        "axis": 0,
        "text": "朋友记得窗边也有类似变化。你想怎样解释这两次经历？",
        "a": "各自整理解释，再一起对照",
        "b": "从彼此的回忆中接着往下推"
      },
      {
        "id": 4,
        "axis": 1,
        "text": "想知道唱机的位置有没有影响，你会……",
        "a": "听店主上次移动唱机前后的录音",
        "b": "把唱机挪到旧位置再听一次"
      },
      {
        "id": 5,
        "axis": 3,
        "text": "离开前还能多听一首曲子，你想……",
        "a": "找找书店里还有哪些声音现象",
        "b": "听听书架旁变轻的还有哪些乐器"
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
        "text": "相册里也有那座拱门。哪种线索更方便你理解它的位置？",
        "a": "一位路人从钟楼走到拱门的记录",
        "b": "钟楼、街口和拱门的相对位置图"
      },
      {
        "id": 7,
        "axis": 1,
        "text": "想确定照片是从哪里拍的，你会先……",
        "a": "对照相册里几个角度的街景",
        "b": "去街口换几个角度试拍"
      },
      {
        "id": 8,
        "axis": 0,
        "text": "要给未来日期想个解释，你希望朋友什么时候参与？",
        "a": "各自写下一个猜想后再交流",
        "b": "刚冒出一点想法就一起推敲"
      },
      {
        "id": 9,
        "axis": 3,
        "text": "相册里掉出一张也盖着章的船票。你先查……",
        "a": "这张船票背后的航行故事",
        "b": "船票能否说明照片日期的来历"
      },
      {
        "id": 10,
        "axis": 2,
        "text": "要解释照片上的日期，哪份资料更合你心意？",
        "a": "一张照片从拍摄到盖章的完整记录",
        "b": "多张照片的拍摄日与盖章日对照表"
      },
      {
        "id": 11,
        "axis": 3,
        "text": "店主愿意再拿一本册子给你，你想翻看……",
        "a": "城里其他奇特印记的收藏册",
        "b": "这枚日期章历年的使用记录"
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
        "text": "铜盒里的灯刚闪了一下，你会先……",
        "a": "看一轮齿轮转动时灯怎样变化",
        "b": "转动一个旋钮看灯怎样变化"
      },
      {
        "id": 13,
        "axis": 0,
        "text": "你和朋友都想知道齿轮怎么传动。你更喜欢……",
        "a": "先各自在脑中推演，再交换看法",
        "b": "一人补一步，一起推演传动过程"
      },
      {
        "id": 14,
        "axis": 2,
        "text": "向店主解释亮灯的秘密，你会从哪里讲起？",
        "a": "刚才让灯亮起的那次操作",
        "b": "两个旋钮的位置与灯光的关系"
      },
      {
        "id": 15,
        "axis": 3,
        "text": "灯已经能亮了，还有五分钟可以玩。你想……",
        "a": "找找盒子上还有哪些机关",
        "b": "试试能把亮灯时间控制得多准"
      },
      {
        "id": 16,
        "axis": 0,
        "text": "要一起写张玩法提示，你更愿意……",
        "a": "各自先拟一句，再一起修改",
        "b": "从第一个词开始一起构思"
      },
      {
        "id": 17,
        "axis": 2,
        "text": "提示旁只能放一幅小图。哪种图更能帮你理解玩法？",
        "a": "一次成功亮灯的分步图",
        "b": "旋钮位置和亮灯状态的对照图"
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
        "text": "路口有两条同样长的小巷。你想走哪条？",
        "a": "画着另一组陌生图案的小巷",
        "b": "能继续追踪蓝鸟踪迹的小巷"
      },
      {
        "id": 19,
        "axis": 0,
        "text": "你们决定给蓝鸟编个故事，你想……",
        "a": "各自构思一个开头，再一起编",
        "b": "从第一句起就轮流接着编"
      },
      {
        "id": 20,
        "axis": 1,
        "text": "有人说从拱门下能看见两只鸟重合。你想……",
        "a": "对照已有的多角度街景照片",
        "b": "站到拱门下换几个位置试试"
      },
      {
        "id": 21,
        "axis": 2,
        "text": "想弄懂壁画的布局，你愿意先读哪一页？",
        "a": "画家沿街画下蓝鸟的那天",
        "b": "各条街上的蓝鸟位置与朝向"
      },
      {
        "id": 22,
        "axis": 3,
        "text": "画家的笔记只来得及读一节。你更想看……",
        "a": "这座城里他还画过哪些作品",
        "b": "眼前这只蓝鸟经历了哪些修改"
      },
      {
        "id": 23,
        "axis": 1,
        "text": "听说鸟翼在侧光下会显出暗纹。你会……",
        "a": "观察斜阳照到的几处鸟翼",
        "b": "用手电从侧面照几处鸟翼"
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
        "text": "想知道左转是否与折痕有关，你先……",
        "a": "比较现有飞机的折痕与飞行录像",
        "b": "调整左翼折痕再试飞一次"
      },
      {
        "id": 25,
        "axis": 2,
        "text": "整理试飞记录时，哪种方式更方便你理解偏航？",
        "a": "跟着一架飞机回看每次调整",
        "b": "把不同折法和航线放在一起比较"
      },
      {
        "id": 26,
        "axis": 0,
        "text": "你们想设计一架能绕圈的飞机，准备怎样构思？",
        "a": "先各自画草图，再交换想法",
        "b": "共用一张纸，边聊边画"
      },
      {
        "id": 27,
        "axis": 3,
        "text": "左转的原因有了眉目，你还想试什么？",
        "a": "探索一种新的纸制飞行玩具",
        "b": "让这架飞机按预想的弧度转弯"
      },
      {
        "id": 28,
        "axis": 0,
        "text": "朋友对转弯另有解释。你想怎样形成新判断？",
        "a": "各自重新想一遍，再讨论",
        "b": "从分歧处互相追问，边聊边想"
      },
      {
        "id": 29,
        "axis": 3,
        "text": "阁楼里有一本飞行手册。你会给哪一页夹上书签？",
        "a": "纸张在空中运动的其他方式",
        "b": "机翼折角如何改变转弯半径"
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
        "text": "要把旅途中的发现写给下一位旅人，你会按什么顺序写？",
        "a": "沿着亲历的几个片段写",
        "b": "顺着几个发现之间的联系写"
      },
      {
        "id": 31,
        "axis": 0,
        "text": "你和朋友想给这封信续一句。你喜欢……",
        "a": "各自先想一句，再交换灵感",
        "b": "轮流接几个词，一起找灵感"
      },
      {
        "id": 32,
        "axis": 1,
        "text": "信末有几个褪色的字。你会先……",
        "a": "对照同一人留下的其他笔迹",
        "b": "改变光线角度看笔画的变化"
      },
      {
        "id": 33,
        "axis": 3,
        "text": "留言簿还剩几页没翻，你想找……",
        "a": "其他旅人留下的海港奇遇",
        "b": "写信人后来有没有补上那句话"
      },
      {
        "id": 34,
        "axis": 2,
        "text": "信里反复提到钟声。哪种附图更能帮你读懂它？",
        "a": "旅人某天听到钟声的行走路线",
        "b": "地点、时刻和钟声的关系图"
      },
      {
        "id": 35,
        "axis": 1,
        "text": "店主留下两种便签排序方案。你想怎么判断哪种更通顺？",
        "a": "看着两张排列草图推想读起来的效果",
        "b": "把便签按两种顺序摆出来试读"
      }
    ]
  }
];
export function makeBank(scenarios){
const axisCounts=[0,0,0,0];
return scenarios.flatMap(s=>s.questions.map(q=>{const n=axisCounts[q.axis]++,flip=(n+q.axis)%2===1;return {id:q.id,scenario:s.id,axis:q.axis,text:q.text,left:flip?q.b:q.a,right:flip?q.a:q.b,sign:flip?-1:1};}));
}
export const questions=makeBank(scenarios)
export const families=[
 {name:'寻迹家族',color:'#36857d',bg:'#e7f2eb',line:'从一件真实发生的事，打开探索的入口。',names:['漫游观察家','寻踪观察者','线索联络员','共同寻踪者'],en:['Wandering Observer','Trail Observer','Clue Connector','Shared Tracker']},
 {name:'推演家族',color:'#8160ae',bg:'#eee8f6',line:'把零散的信息，连成值得推敲的想法。',names:['灵感漫游者','逻辑解谜者','观点连接者','思路合伙人'],en:['Idea Wanderer','Logic Explorer','Perspective Weaver','Thinking Partner']},
 {name:'实作家族',color:'#bf7950',bg:'#fbede0',line:'从一次小小的行动里，获得新的发现。',names:['即兴试玩家','专注手艺人','行动召集人','默契搭档'],en:['Playful Tinkerer','Focused Maker','Action Gatherer','Hands-on Partner']},
 {name:'建构家族',color:'#4e7ba6',bg:'#e7eef8',line:'让脑中的关系，变成可以试验的东西。',names:['点子发明家','系统搭建者','创意串联者','蓝图合作者'],en:['Idea Inventor','System Builder','Creative Connector','Blueprint Partner']}
];
export const types=families.flatMap((f,fi)=>f.names.map((name,k)=>({id:fi*4+k,name,english:f.en[k],family:fi,bits:[k>>1,fi>>1,fi%2,k%2]})));

export function score(answers,bank=questions){return axes.map((_,axis)=>{const items=bank.filter(q=>q.axis===axis);if(items.some(q=>!Number.isInteger(answers[q.id])||Math.abs(answers[q.id])>3))throw Error('Please complete every question.');return items.reduce((s,q)=>s+answers[q.id]*q.sign,0)/(items.length*3);});}
export function classify(scores,ties={}){const bits=scores.map((v,i)=>v===0?ties[i]:Number(v>0));if(bits.some(v=>v!==0&&v!==1))return null;return types.find(t=>t.bits.every((v,i)=>v===bits[i]));}
export function clarity(scores){return Math.round(scores.reduce((s,v)=>s+Math.abs(v),0)/4*100);}
export function journey(t){const [a,b,c,d]=t.bits;const start=[['你常先自己理一理已有线索','你常先自己做一点小尝试'],['你常从交谈中拼出下一步','你常和别人边尝试边交换发现']][a][b];return start+'，'+(c?'把现象连成解释':'用实际经历建立理解')+'；'+(d?'有了新线索，仍愿意沿当前问题走一段。':'新问题出现时，也愿意转入另一条路。');}
