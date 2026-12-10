// All copy and chat scripts, one block per language. Everything here is fictional.
// Source of truth for wording: Paper file "Pinejay Showcase Site", page 「提案 · 待评审」.
const NANOCLAW = 'https://github.com/qwibitai/nanoclaw';
const SNAPSHOT = 'https://github.com/gegeji/pinejay-snapshot';

window.CONTENT = {
  en: {
    htmlLang: 'en',
    ui: {
      tagline: "A personal assistant, used mostly through Telegram",
      tryPanel: 'Try it yourself',
      tryPanelSub: 'Demo mode, data generated in your browser',
      nav: {"home": "Home", "chronicle": "Journal", "review": "Review", "widgets": "Interactive diagrams", "course": "Course", "weather": "Weather", "built": "How it's built"},
      replay: 'Replay',
      pause: 'Pause',
      play: 'Play',
      step: (n, t) => `Step ${n} of ${t}`,
      close: 'Close',
    },
    home: {
      "title": "A personal assistant built around me",
      "body": [
        "Pinejay is a personal assistant I built. I mostly chat with it in Telegram: I jot down what happened today, ask it questions, or have it remind me of something.",
        "I tell it about my day and it keeps a journal, so it can find things for me when I need them. In the morning it tells me what to watch for in today’s weather; in the evening it goes over what I said I’d do but haven’t."
      ],
      "aside": "Pinejay isn’t meant to be another coding agent, nor an agent harness built from scratch. Low-level mechanics like context caching, context management, and LLM APIs evolve fast, and each framework has its own ecosystem that one person can hardly keep up with. So I built a thin interface on top of the mature Claude and Codex SDKs and put my effort into the assistant features I actually use. In an era where generating code is easy, I want to build human-centered tools for my own daily life rather than copying someone else’s software.",
      "chat": {
        "avatar": "P",
        "name": "Pinejay",
        "sub": "Thursday"
      },
      "by": {
        "journal": "Journal",
        "review": "Review",
        "weather": "Weather"
      },
      "keys": [
        "Remind me",
        "No thanks"
      ],
      "keyReplies": [
        "OK, I’ll remind you at the end of March.",
        "OK, no reminder."
      ],
      "script": [
        {
          "from": "me",
          "time": "12:40",
          "text": [
            "Back in Seabright today. Grilled fish by the pier. I want to come again when the cherry blossoms are out."
          ]
        },
        {
          "from": "bot",
          "by": "journal",
          "time": "12:41",
          "text": [
            "Noted. Your last visit was Sep 27, and you said the same then. Remind you to book the ferry at the end of March?"
          ],
          "keyboard": "remind"
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:00",
          "text": [
            "On Monday you said you’d send section 3 to your advisor. It hasn’t gone out yet. Remind you at 9 tomorrow?"
          ]
        },
        {
          "from": "me",
          "time": "21:02",
          "text": [
            "Make it 10, I have a group meeting."
          ]
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:02",
          "text": [
            "OK, I’ll remind you at 10 tomorrow to send section 3."
          ]
        },
        {
          "from": "bot",
          "by": "weather",
          "time": "Next day 07:00",
          "text": [
            "6° colder than yesterday, wear a jacket."
          ]
        }
      ],
      "timeline": [
        [
          0,
          "12:40",
          "Jot it down"
        ],
        [
          1,
          "12:41",
          "It recalls and replies"
        ],
        [
          2,
          "21:00",
          "Evening review"
        ],
        [
          5,
          "07:00",
          "Morning weather"
        ]
      ],
      "featuresTitle": "Five things it mainly helps me with",
      "demo": "Demo",
      "features": [
        [
          "chronicle",
          "Journal",
          "Whatever I mention in chat goes into my journal, linking places, plans, and experiences along a timeline."
        ],
        [
          "review",
          "Review",
          "Every evening it goes over the day’s chats and reminds me of what I said I’d do but haven’t."
        ],
        [
          "widgets",
          "Interactive diagrams",
          "When text alone isn’t clear enough, it draws an interactive diagram right in the reply and walks me through it."
        ],
        [
          "course",
          "Course",
          "It builds a course from my own material and adjusts the pace and difficulty as I learn."
        ],
        [
          "weather",
          "Weather",
          "A morning report each day calling out only the weather changes worth watching."
        ]
      ],
      "howTitle": "How it works",
      "how": [
        [
          "Pinejay is built on the open-source project ",
          {
            "text": "NanoClaw",
            "href": "https://github.com/qwibitai/nanoclaw"
          },
          ". The reference source code is available at ",
          { "text": "pinejay-snapshot", "href": SNAPSHOT },
          "."
        ],
        "I talk to Pinejay mostly in a Telegram group. Each topic in the group is handled by its own assistant, running in its own isolated environment (Docker or Apple Container). API credentials stay on the host; assistants call models through a gateway and never touch sensitive credentials.",
        "Why not run directly on the whole computer like other agents? Because these assistants can run commands and edit files on their own, with wide access. Kept in an isolated environment, an assistant that makes a mistake or is misled by malicious web content can at most break its own environment without affecting the others. The trade-off is that they can’t freely use apps and files on the computer; every permission has to be configured carefully."
      ],
      "diagram": {
        "you": [
          "",
          "Me",
          "Telegram, WeChat, web"
        ],
        "host": [
          "Always on, on a server",
          "Host",
          "Passes messages on, keeps the records, publishes diagrams as web pages, runs scheduled tasks"
        ],
        "records": [
          "Kept by the host",
          "Records",
          "Journal, course plans, reminders, in a database"
        ],
        "model": [
          "Claude or Codex",
          "Model",
          "Understands what I say, writes the reply"
        ],
        "group": "Each assistant works in its own sealed-off space",
        "agents": [
          "Course assistant",
          "Weather assistant",
          "Journal assistant"
        ],
        "agentDesc": "Only its own files and notes",
        "arrows": {
          "message": "Send a message",
          "toAgent": "To that topic’s assistant",
          "asks": "Calls the model",
          "returns": "Returns the result",
          "handsBack": "Hands back the reply and diagram",
          "reply": "Reply, sometimes with a diagram",
          "keeps": "Save"
        }
      }
    },
    course: {
      title: "Take a course built from my own material",
      body: [
        "I tell it what I want to learn and hand over the material I have. It drafts a course plan first, and the course starts once I’ve settled on the plan.",
        "Each lesson has four quick actions under it: next lesson, explain it another way, give an example, practice. If I want to ask something else midway, I just ask; it answers, notes the question on the plan and carries on. It also watches how I answer and adjusts the pace and difficulty.",
      ],
      chat: { avatar: 'F', name: 'Reading a forecast', sub: 'Lesson 3, chance of rain' },
      keys: { next: 'Got it, next', differently: 'Explain differently', example: 'Give an example', practice: 'Practice' },
      script: [
        { from: 'bot', time: '07:42', title: 'Lesson 3: Chance of rain', text: ['40% does not mean 40% of the area or of the day. On days like this one, about 4 in 10 bring rain to this spot.'], keyboard: 'lesson' },
        { from: 'me', time: '07:44', text: ['Cycling by the river tomorrow, 3 to 6 pm. The forecast says 40%. Rain jacket?'], side: true },
        { from: 'bot', time: '07:44', text: ['That 40% is for the whole day. During your ride it is 10 to 25%; the rain comes after 8 pm. A thin jacket is enough.'], chart: 'ride', after: ['Back to lesson 3.'] },
      ],
      branches: {
        next: { from: 'bot', time: '07:46', title: 'Lesson 4: Cold fronts', text: ['A cold front is the edge of a mass of cold air. When it passes, the rain usually comes first and the cold follows. The next lesson explains why.'], advance: true },
        nextEnd: { from: 'bot', time: '07:47', text: ['That is the end of this demo course. Press Replay to start again.'] },
        differently: { from: 'bot', time: '07:45', text: ["Take 100 past days whose forecast looked like tomorrow's. It rained here on about 40 of them. Tomorrow is one more day like those."] },
        example: { from: 'bot', time: '07:45', text: ['Two towns both get 40%. In one, a single storm passes at 5 pm. In the other, light drizzle comes and goes all day. The number is the same; the afternoons are very different.'] },
        practice: { from: 'bot', time: '07:45', title: 'Practice', text: ['The forecast says 70% for the day, but 5% between 9 and 11 am. You have a picnic from 9 to 11. What do you do?'], keyboard: 'practice' },
      },
      practice: {
        options: ['Cancel it', 'Go, watch the sky', 'Bring a big umbrella'],
        correct: 1,
        right: 'Right. The 70% applies to another part of the day. Your two hours are almost dry.',
        wrong: 'The daily 70% is misleading here. From 9 to 11 it is only 5%, so the picnic is fine.',
      },
      chart: { title: 'Chance of rain tomorrow, by hour', left: '1 pm', mid: 'your ride, 3–6 pm', right: '8 pm' },
      map: {
        label: 'Course plan',
        lessons: ['Where clouds come from', 'Pressure and wind', 'Chance of rain', 'Cold fronts', 'Reading a typhoon track', 'A full forecast, start to end'],
        done: 'Done',
        now: 'Now',
        side: "Asked midway what 40% means; answered in this lesson.",
      },
    },
    weather: {
      "title": "Only what’s worth knowing about today’s weather",
      "body": [
        "Every morning it sends one card for the places I follow, calling out only what’s worth watching today: a cold snap, heat, rain, bad air, strong sun, wind, or fog. Quiet days show only icons and temperatures.",
        "During the day it messages again only if rain is coming that the morning card missed, or when an official weather warning is issued, raised, or lifted."
      ],
      "chat": {
        "avatar": "W",
        "name": "Weather",
        "sub": "Every morning at 7"
      },
      "card": {
        "date": "11/21",
        "hours": "Day 8:00 to 18:00　Night 18:00 to 8:00 next day",
        "places": [
          {
            "name": "Northbank",
            "line": "6° colder than yesterday, wear a jacket this morning",
            "detail": "High 14° today, 20° yesterday",
            "icons": ["cloud", "cloud"], "day": [
              "Day cloudy",
              "9~14°"
            ],
            "night": [
              "Night cloudy",
              "6~9°"
            ]
          },
          {
            "name": "East Lake",
            "line": "Rain likely 14:00 to 20:00, take an umbrella",
            "detail": "About 12 mm more today, chance up to 80%",
            "icons": ["rain", "rain"], "day": [
              "Day rain",
              "11~15°"
            ],
            "night": [
              "Night rain",
              "9~11°"
            ]
          },
          {
            "name": "South Port",
            "air": "Good, today up to AQI 31",
            "icons": ["sun", "moon"], "day": [
              "Day sunny",
              "13~19°"
            ],
            "night": [
              "Night clear",
              "10~13°"
            ]
          }
        ]
      },
      "script": [
        {
          "from": "bot",
          "time": "07:00",
          "card": true,
          "text": [
            [
              {
                "b": "Northbank"
              },
              ": 6° colder than yesterday, wear a jacket this morning"
            ],
            [
              {
                "b": "East Lake"
              },
              ": Rain likely 14:00 to 20:00, take an umbrella"
            ]
          ]
        },
        {
          "from": "bot",
          "time": "13:52",
          "text": [
            [
              {
                "b": "Riverside"
              },
              ": rain forecast 16:00 to 18:00"
            ],
            "About 6 mm in this period, chance up to 70%."
          ]
        }
      ],
      "rules": {
        "label": "When it sends a message",
        "rows": [
          [
            "07:00",
            "Morning card",
            "Once a day, focused on the changes that matter. Anything already discussed in the topic isn’t repeated."
          ],
          [
            "13:52",
            "Rain reminder",
            "Sent only for noticeable rain that wasn’t in the morning card. Quiet from late night until the next morning."
          ],
          [
            "Anytime",
            "Official warning",
            "Sent when a local warning is issued, raised, or lifted, once per change."
          ]
        ]
      }
    },
    chronicle: {
      title: "Turning what I say in chat into a journal",
      body: [
        "Things I mention in passing in chat get split into separate records: what happened, what I think, and what I plan to do, then organized along a timeline.",
        "Long afterwards I can ask about a place, a person, or a week, and it answers from these records. Each record opens to show what I actually said at the time.",
        "With its memory and setup (prompts, skills, and more), it can also chat about everyday life like a friend.",
      ],
      steps: { said: (d) => `Said in chat, ${d}`, statements: (n) => `${n} record${n === 1 ? '' : 's'}`, timeline: 'On the timeline', asked: 'Asked months later' },
      hint: "Tap a record to see which words of the original it came from. Tap an event on the timeline to open it.",
      kinds: { event: 'Event', view: 'View', plan: 'Plan' },
      planLabel: 'Plan',
      events: [
        { date: '09-14', said: 'Sep 14', title: 'Planning a Seabright weekend', plan: true,
          original: [{ t: 'Thinking of ' }, { t: 'a weekend in Seabright, two nights near the lighthouse', s: 0 }, { t: '. ' }, { t: 'Ferry tickets go on sale Monday', s: 1 }, { t: '.' }],
          statements: [{ kind: 'plan', text: 'A weekend in Seabright, two nights near the lighthouse.' }, { kind: 'event', text: 'Ferry tickets to Seabright go on sale on Monday.' }] },
        { date: '09-27', said: 'Sep 27', title: 'Seabright, day one',
          original: [{ t: 'Took ' }, { t: 'the 8:10 ferry to Seabright', s: 0 }, { t: '. Found ' }, { t: 'a tiny noodle shop in the old town, Harbour Lane Noodles', s: 1 }, { t: ', ' }, { t: 'best fish soup in years', s: 2 }, { t: '. Walked up to ' }, { t: 'the lighthouse at sunset', s: 3 }, { t: '.' }],
          statements: [{ kind: 'event', text: 'You took the 8:10 ferry to Seabright.' }, { kind: 'event', text: 'You found Harbour Lane Noodles in the old town.' }, { kind: 'view', text: 'You thought its fish soup was the best in years.' }, { kind: 'event', text: 'You walked to the lighthouse at sunset.' }] },
        { date: '09-28', said: 'Sep 28', title: 'Seabright, day two',
          original: [{ t: 'Rained all morning, so ' }, { t: 'we stayed in the bookshop by the pier', s: 0 }, { t: '. ' }, { t: 'Bought a tide table for the bay', s: 1 }, { t: '.' }],
          statements: [{ kind: 'event', text: 'Rain kept you in the bookshop by the pier all morning.' }, { kind: 'event', text: 'You bought a tide table for the bay.' }] },
        { date: '04-05', said: 'Oct 2', title: 'Back for the cherry blossom', plan: true,
          original: [{ t: 'Want to ' }, { t: 'go back to Seabright in early April', s: 0 }, { t: ', when ' }, { t: 'the cherry trees by the lighthouse bloom', s: 1 }, { t: '.' }],
          statements: [{ kind: 'plan', text: 'Go back to Seabright in early April.' }, { kind: 'view', text: 'The cherry trees by the lighthouse bloom in early April.' }] },
      ],
      defaultEvent: 1,
      qa: {
        q: 'What was that noodle place in Seabright with the great fish soup?',
        a: 'Harbour Lane Noodles, in the old town. You found it on Sep 27, the first day of the trip, and said its fish soup was the best in years.',
        link: 'Show the original',
        event: 1,
        statement: 1,
      },
    },
    review: {
      title: "Every evening, a pass\nover chats and journal",
      body: [
        "Every evening it goes through my recent chats, my journal, and the articles I’ve read, picking out recurring issues, unfinished plans, and places where I contradicted myself.",
        "When it finds something worth flagging, it sends it to me quoting what I said at the time. Quick actions underneath let me reply right there: remind me later, or drop it so it won’t come up again.",
      ],
      chat: { avatar: 'R', name: 'Review', sub: 'Every evening at 9' },
      script: [
        { from: 'bot', time: '21:00', title: 'Unfinished', text: ['You planned to go back to Seabright in early April. The ferry booking you mentioned has not come up since.'], quotes: [['“Want to go back to Seabright in early April.”', 'Oct 2, journal']], keyboard: 'f1' },
        { from: 'bot', time: '21:00', title: "Said two different things", text: ['On Monday you asked the course to slow down. On Thursday you asked it for two lessons a day.'], quotes: [['“Let’s take it slower this week.”', 'Mon, course'], ['“Can we do two lessons a day?”', 'Thu, course']], keyboard: 'f2' },
      ],
      keys: { f1: [['remind', 'Remind me in March'], ['drop', 'Dropped it']], f2: [['slow', 'Keep it slow'], ['two', 'Two a day']] },
      replies: {
        remind: 'I’ll remind you on March 1 to book the ferry.',
        drop: 'Removed from your plans. It won’t come up again.',
        slow: 'The course stays at one lesson a day.',
        two: 'From tomorrow the course sends two lessons a day.',
      },
      side: {
        label: "What it reads",
        rows: [["Chats", "What I said in Telegram, the terminal and coding tools."], ["Journal and RSS feeds", "What happened, what I plan to do, what I read."], ["On this day", "The same week last year, and opinions that have changed since."]],
      },
    },
    widgets: {
      title: "If it’s hard to explain, it draws a diagram",
      body: ["When a question is easier to explain with a picture, it puts a diagram in the answer and talks me through it.", "Once I open the diagram I can play with it directly, for example dragging the time slider to watch the typhoon move forward step by step."],
      chat: {"avatar": "F", "name": "Reading a forecast", "sub": "Lesson 5, typhoon tracks"},
      script: [
        { from: 'me', time: '20:31', text: ["What does the cone on a typhoon track map mean, the one that keeps getting wider? Does the typhoon get bigger?"] },
        { from: 'bot', time: '20:31', widget: true, text: ["That doesn’t mean the typhoon is getting bigger. The cone shows where its centre could go: the further ahead the forecast, the less certain it is, so the circles get bigger.", "By day three the circle already covers South Port, but the centre line runs to the east of it. So the typhoon could hit South Port directly or just brush past it; we have to wait until it’s closer to tell."] },
      ],
      widget: {"title": "Typhoon Haiou, next 72 hours", "issued": "Issued 8 Nov, 20:00", "place": "South Port", "labels": ["Now", "24 h", "48 h", "72 h"], "legend": ["Where the centre could go", "Forecast track", "Track so far"], "open": "Open the interactive version", "slider": "Hours from now", "unit": "h", "states": ["Right now the centre is out at sea, about {km} km from South Port.", "In a day the centre should be somewhere in this small circle, about {km} km from South Port.", "In two days the centre should be somewhere in this circle, about {km} km from South Port. The circle is twice the size of the 24-hour one, because the further ahead, the harder it is to say exactly where the typhoon will go.", "In three days South Port is inside the circle, but the centre line passes to the east. A direct hit and a near miss are both possible."]},
      steps: {
        label: "How a diagram is made",
        rows: [
          ['Plan', "When a diagram would help, it sketches out a few ways to present the idea."],
          ["Style", "It picks one style so the diagrams don’t all look the same."],
          ["Review", "Another model checks a screenshot of the draft for mistakes or anything hard to follow."],
          ['Send', "Only drafts that pass are sent: an image in the chat and a link to an interactive page."],
        ],
      },
    },
    built: {
      title: "How Pinejay is built",
      body: [
        "I decide what to build and how it should work. The actual design, coding, verification, and deployment are handled by Claude Code and Codex.",
        "Every change is registered as a work item with clear acceptance criteria. The AI that wrote the code can’t sign off on its own work; another AI checks it independently, and it ships only after every criterion passes.",
        ["The reference source code is available at ", { text: "pinejay-snapshot", href: SNAPSHOT }, "."],
      ],
      label: "Example: a weather digest update",
      demo: {
        id: 'DEV-4f2a91c0',
        title: "The digest covers more than rain",
        quoteLabel: "Me: ",
        quote: "“Shouldn’t it mention haze, cold snaps and sun protection?”",
        acceptLabel: 'Acceptance criteria',
        stages: ['Ask', 'Register', 'Design', 'Implement', 'Verify', 'Ship', 'Observe'],
        conditions: ["On dry days it no longer says “No rain expected today”.", "Rain alerts missed by the morning digest should still fire during the day.", "Weather data read by the digest is accurate."],
        states: { open: 'Open', met: 'Met', failed: 'Failed' },
        who: { me: 'me', cc: 'Claude Code', cx: 'Codex', sys: 'the system' },
        statuses: ['Asked', 'Registered', 'Design picked', 'Submitted', 'Back to the author', 'Fixed', 'Verified', 'Live', 'Observing'],
        logs: ['Asked in Telegram.', 'Registered with three acceptance criteria.', "Picked the digest layout in Paper.", "Submitted changes with tests.", "Criterion 2 failed: rain missed by the digest was marked as already reported (inconsistent state). Sent back.", "Fixed and resubmitted.", "Another AI checked it: all three criteria met.", "Merged and deployed. Service checked.", "Next morning: the digest mentioned the cold and sun protection."],
      },
    },
  },

  'zh-CN': {
    htmlLang: 'zh-CN',
    ui: {
      tagline: "Telegram 里的私人助手",
      tryPanel: '亲手试试',
      tryPanelSub: '演示模式，数据由浏览器本地生成',
      nav: {"home": "首页", "chronicle": "日记", "review": "回顾", "widgets": "交互式说明图", "course": "课程", "weather": "天气", "built": "开发方式"},
      replay: '从头播放',
      pause: '暂停',
      play: '继续',
      step: (n, t) => `第 ${n} 步，共 ${t} 步`,
      close: '关闭',
    },
    home: {
      "title": "给自己做的\n私人助手",
      "body": [
        "Pinejay 是我自己做的私人助手。平时主要在 Telegram 里找它：随手记下今天的事、问问题，或者定个提醒。",
        "每天发生的事随手发给它，它帮我整理成日记，以后想找随时能翻出来。早上它会提醒我今天天气有什么要注意的，晚上再帮我过一遍今天提过但还没做的事。"
      ],
      "aside": "Pinejay 没打算再造一个写代码的工具（Coding Agent），也没从零造 Agent 运行时（Agent Harness）底层轮子。上下文缓存、上下文管理、LLM API 接口这类底层机制迭代很快，各家框架生态也不同，一个人很难长期跟进。所以我基于成熟的 Claude SDK 和 Codex SDK 封装了一层接口，把精力都花在自己顺手的助手功能上。在生产代码如此简单的时代，我想设计的是真正“以人为本”、我日常能用的小工具，而不是把别人的软件功能照搬一遍。",
      "chat": {
        "avatar": "P",
        "name": "Pinejay",
        "sub": "星期四"
      },
      "by": {
        "journal": "日记",
        "review": "回顾",
        "weather": "天气"
      },
      "keys": [
        "好，提醒我",
        "不用"
      ],
      "keyReplies": [
        "好，三月底提醒你订船票。",
        "好，不提醒了。"
      ],
      "script": [
        {
          "from": "me",
          "time": "12:40",
          "text": [
            "今天又去了海明镇，在码头边吃了烤鱼。想四月樱花开的时候再来一次。"
          ]
        },
        {
          "from": "bot",
          "by": "journal",
          "time": "12:41",
          "text": [
            "记下了。你上次来海明镇是 9 月 27 日，那次也说过想再来。三月底提醒你订船票？"
          ],
          "keyboard": "remind"
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:00",
          "text": [
            "你周一说要把论文第 3 节发给导师，到今天还没发。明早 9 点提醒你？"
          ]
        },
        {
          "from": "me",
          "time": "21:02",
          "text": [
            "改到 10 点吧，早上有组会。"
          ]
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:02",
          "text": [
            "好，明早 10 点提醒你发第 3 节。"
          ]
        },
        {
          "from": "bot",
          "by": "weather",
          "time": "第二天 07:00",
          "text": [
            "比昨天冷 6°，出门加件外套。"
          ]
        }
      ],
      "timeline": [
        [
          0,
          "12:40",
          "记一笔"
        ],
        [
          1,
          "12:41",
          "它接上旧事回复"
        ],
        [
          2,
          "21:00",
          "晚上回顾"
        ],
        [
          5,
          "07:00",
          "早上天气"
        ]
      ],
      "featuresTitle": "它主要帮我做这五件事",
      "demo": "演示",
      "features": [
        [
          "chronicle",
          "日记",
          "聊天里随手说的事，它会记进日记，按时间把地方、计划和经历串起来。"
        ],
        [
          "review",
          "回顾",
          "每天晚上过一遍当天的对话，提醒我哪些事说了还没做。"
        ],
        [
          "widgets",
          "交互式说明图",
          "文字讲不清的时候，直接画一张可以交互的图，边看边讲。"
        ],
        [
          "course",
          "课程",
          "用手头的材料生成专属课程，再按我的学习情况调整快慢和难度。"
        ],
        [
          "weather",
          "天气",
          "每天早上发一份天气早报，只提今天真正需要留意的变化。"
        ]
      ],
      "howTitle": "技术原理",
      "how": [
        [
          "Pinejay 基于开源项目 ",
          {
            "text": "NanoClaw",
            "href": "https://github.com/qwibitai/nanoclaw"
          },
          " 开发。参考实现源码可通过 ",
          { "text": "pinejay-snapshot", "href": SNAPSHOT },
          " 访问。"
        ],
        "我平时主要在一个 Telegram 群里和 Pinejay 对话。群里每个话题对应一个独立的助手，各自跑在自己的隔离环境（Docker 或 Apple Container）里。API 凭据只留在主机上，助手通过网关调用模型，碰不到敏感凭据。",
        "为什么不像其他 Agent 直接跑在整台电脑上？因为这些助手自己能执行命令、改文件，权限很大。关在隔离环境里，就算某个助手出错，或者被网页上的恶意内容误导，最多弄坏自己的环境，不会波及其他助手。代价是它们没法随手访问电脑上的软件和文件，每项权限都需要精细配置。"
      ],
      "diagram": {
        "you": [
          "",
          "我",
          "Telegram、微信、网页"
        ],
        "host": [
          "一直运行在服务器上",
          "主机",
          "传递消息，保存记录，把说明图发布成网页，调度定时任务"
        ],
        "records": [
          "由主机保存",
          "记录",
          "日记、课程计划、提醒，存在数据库里"
        ],
        "model": [
          "Claude 或 Codex",
          "模型",
          "理解我说的话，写出回复"
        ],
        "group": "每个助手在自己的隔离环境里工作",
        "agents": [
          "课程助手",
          "天气助手",
          "日记助手"
        ],
        "agentDesc": "只有自己的文件和笔记",
        "arrows": {
          "message": "发消息",
          "toAgent": "交给该话题的助手",
          "asks": "调用模型",
          "returns": "返回结果",
          "handsBack": "交回回复和说明图",
          "reply": "回复，可带说明图",
          "keeps": "保存"
        }
      }
    },
    course: {
      title: "用自己的材料\n上一门课",
      body: [
        "把想学的主题和手头的材料交给它，它会先出一份课程计划，我确认了再开讲。",
        "每讲下面有四个快捷按钮：下一讲、换个讲法、举个例子、练一下。中途有疑问直接打断就行，它答完会把问题记进课程计划里，再接着往下讲，也会根据我的回答情况调整节奏和难度。",
      ],
      chat: { avatar: '天', name: '看懂天气预报', sub: '第 3 讲：降水概率' },
      keys: { next: '懂了，下一讲', differently: '换个讲法', example: '举个例子', practice: '练一下' },
      script: [
        { from: 'bot', time: '07:42', title: '第 3 讲：降水概率', text: ['40% 不是 40% 的地方会下雨，也不是 40% 的时间在下雨。意思是：和今天相似的日子里，大约 10 天有 4 天这里会下雨。'], keyboard: 'lesson' },
        { from: 'me', time: '07:44', text: ['明天下午 3 点到 6 点在江边骑车，预报 40%，带雨衣吗？'], side: true },
        { from: 'bot', time: '07:44', text: ['40% 是全天的数。你骑车那三小时只有 10% 到 25%，雨在晚上 8 点后才来。带件薄雨衣就够了。'], chart: 'ride', after: ['回到第 3 讲。'] },
      ],
      branches: {
        next: { from: 'bot', time: '07:46', title: '第 4 讲：冷锋', text: ['冷锋是一团冷空气的前沿。它经过时，通常先下雨，后降温。下一讲解释原因。'], advance: true },
        nextEnd: { from: 'bot', time: '07:47', text: ['演示课程到这里结束。点「从头播放」可以重新开始。'] },
        differently: { from: 'bot', time: '07:45', text: ['找出过去 100 个预报和明天差不多的日子，其中大约 40 天这里下了雨。明天就是这样的一天。'] },
        example: { from: 'bot', time: '07:45', text: ['两个地方都是 40%。一个是下午 5 点过一场暴雨，另一个是一整天断断续续下毛毛雨。数字相同，下午的情况完全不同。'] },
        practice: { from: 'bot', time: '07:45', title: '练一下', text: ['预报全天 70%，但上午 9 点到 11 点只有 5%。你 9 点到 11 点要野餐，怎么办？'], keyboard: 'practice' },
      },
      practice: {
        options: ['取消', '照去，留意天色', '带把大伞'],
        correct: 1,
        right: '对。70% 落在一天里别的时段，你那两个小时几乎不会下雨。',
        wrong: '全天 70% 在这里会误导你。9 点到 11 点只有 5%，野餐没问题。',
      },
      chart: { title: '明天逐时降水概率', left: '13 时', mid: '骑车 15–18 时', right: '20 时' },
      map: {
        label: '课程计划',
        lessons: ['云从哪里来', '气压与风', '降水概率', '冷锋', '台风路径图', '读一张完整预报'],
        done: '学过',
        now: '正在讲',
        side: "中途问了 40% 降水概率是什么意思，已在这讲里解答。",
      },
    },
    weather: {
      "title": "只报今天\n值得留意的天气",
      "body": [
        "每天早上，它会给我关注的几个地方发一张天气早报。只挑今天真正要留意的提醒，比如降温、高温、下雨、空气差、紫外线强、大风或起雾；平常的好天气只保留图标和气温，不额外打扰。",
        "白天只在两种情况下补发消息：早报没提到但马上要下雨了，或者当地的官方气象预警发布、升级、解除。"
      ],
      "chat": {
        "avatar": "晴",
        "name": "天气",
        "sub": "每天早上 7 点"
      },
      "card": {
        "date": "11/21",
        "hours": "日间 08 至 18 时　夜间 18 至次日 08 时",
        "places": [
          {
            "name": "江北区",
            "line": "比昨天冷 6°，早上出门加件外套",
            "detail": "今天最高 14°，昨天最高 20°",
            "icons": ["cloud", "cloud"], "day": [
              "日间 阴",
              "9~14°"
            ],
            "night": [
              "夜间 阴",
              "6~9°"
            ]
          },
          {
            "name": "东湖",
            "line": "14 时至 20 时可能下雨，记得带伞",
            "detail": "今天还有约 12 mm，概率最高 80%",
            "icons": ["rain", "rain"], "day": [
              "日间 雨",
              "11~15°"
            ],
            "night": [
              "夜间 雨",
              "9~11°"
            ]
          },
          {
            "name": "南港",
            "air": "优，今天最高 AQI 31",
            "icons": ["sun", "moon"], "day": [
              "日间 晴",
              "13~19°"
            ],
            "night": [
              "夜间 晴",
              "10~13°"
            ]
          }
        ]
      },
      "script": [
        {
          "from": "bot",
          "time": "07:00",
          "card": true,
          "text": [
            [
              {
                "b": "江北区"
              },
              "：比昨天冷 6°，早上出门加件外套"
            ],
            [
              {
                "b": "东湖"
              },
              "：14 时至 20 时可能下雨，记得带伞"
            ]
          ]
        },
        {
          "from": "bot",
          "time": "13:52",
          "text": [
            [
              {
                "b": "江边"
              },
              "：预报 16 时至 18 时可能下雨"
            ],
            "这段时间约 6 mm，概率最高 70%。"
          ]
        }
      ],
      "rules": {
        "label": "什么时候发消息",
        "rows": [
          [
            "07:00",
            "早报",
            "每天一次，只写最需要留意的变化。最近在话题里聊过的天气不再重复。"
          ],
          [
            "13:52",
            "下雨提醒",
            "早报没提到、但马上要下的明显降雨才会补发。深夜到第二天早报前保持安静。"
          ],
          [
            "随时",
            "官方预警",
            "当地预警发布、升级或解除时通知，每次变化只发一次。"
          ]
        ]
      }
    },
    chronicle: {
      title: "把聊天里说的事\n记成日记",
      body: [
        "聊天里随手提到的事，它会拆成一条条记录存起来：发生了什么、我怎么看、打算做什么，再按时间线排好。",
        "过很久以后再问起某个地方、某个人或某一周，它能直接从这些记录里翻出答案，每条记录都能点开看我当时的原话。",
        "配合记忆和设定（Prompt、Skill 等），它也能像朋友一样陪我聊聊日常。",
      ],
      steps: { said: (d) => `${d}，在聊天里说的`, statements: (n) => `${n} 条记录`, timeline: '时间线', asked: '几个月后再问' },
      hint: "点一条记录，看它出自原话里的哪几个字。点时间线上的事件可以打开它。",
      kinds: { event: '发生', view: '看法', plan: '计划' },
      planLabel: '计划',
      events: [
        { date: '09-14', said: '9 月 14 日', title: '计划去海明镇过周末', plan: true,
          original: [{ t: '想' }, { t: '找个周末去海明镇，在灯塔附近住两晚', s: 0 }, { t: '。' }, { t: '船票周一开售', s: 1 }, { t: '。' }],
          statements: [{ kind: 'plan', text: '找个周末去海明镇，在灯塔附近住两晚。' }, { kind: 'event', text: '去海明镇的船票周一开售。' }] },
        { date: '09-27', said: '9 月 27 日', title: '海明镇，第一天',
          original: [{ t: '坐' }, { t: '8:10 的船到了海明镇', s: 0 }, { t: '。在老城' }, { t: '找到一家小面馆，叫港巷面馆', s: 1 }, { t: '，' }, { t: '鱼汤是这几年喝过最好的', s: 2 }, { t: '。傍晚' }, { t: '走到灯塔看日落', s: 3 }, { t: '。' }],
          statements: [{ kind: 'event', text: '你坐 8:10 的船到了海明镇。' }, { kind: 'event', text: '你在老城找到港巷面馆。' }, { kind: 'view', text: '你觉得那里的鱼汤是这几年喝过最好的。' }, { kind: 'event', text: '你傍晚走到灯塔看日落。' }] },
        { date: '09-28', said: '9 月 28 日', title: '海明镇，第二天',
          original: [{ t: '上午一直下雨，' }, { t: '就待在码头边的书店', s: 0 }, { t: '。' }, { t: '买了一张海湾的潮汐表', s: 1 }, { t: '。' }],
          statements: [{ kind: 'event', text: '上午下雨，你待在码头边的书店。' }, { kind: 'event', text: '你买了一张海湾的潮汐表。' }] },
        { date: '04-05', said: '10 月 2 日', title: '樱花开时再去', plan: true,
          original: [{ t: '想' }, { t: '四月初再去一次海明镇', s: 0 }, { t: '，那时' }, { t: '灯塔边的樱花正开', s: 1 }, { t: '。' }],
          statements: [{ kind: 'plan', text: '四月初再去一次海明镇。' }, { kind: 'view', text: '灯塔边的樱花四月初开。' }] },
      ],
      defaultEvent: 1,
      qa: { q: '海明镇那家鱼汤很好喝的面馆叫什么？', a: '港巷面馆，在老城。是 9 月 27 日旅行第一天找到的，你说那里的鱼汤是这几年喝过最好的。', link: '查看原句', event: 1, statement: 1 },
    },
    review: {
      title: "每天晚上\n翻一遍聊天和日记",
      body: [
        "每天晚上，它会把最近的聊天、日记和我读过的文章翻一遍，挑出反复出现的问题、开了头没做完的事，或者我前后说法矛盾的地方。",
        "翻出来值得提醒的内容就发给我，并引用原话。消息下面有快捷按钮，可以直接点「到时候再提醒」或者「不做了」，说不做了以后就不再提。",
      ],
      chat: { avatar: '回', name: '回顾', sub: '每天晚上 9 点' },
      script: [
        { from: 'bot', time: '21:00', title: '没做完', text: ['你打算四月初再去海明镇，但之后再没提过订船票。'], quotes: [['“想四月初再去一次海明镇。”', '10 月 2 日，日记']], keyboard: 'f1' },
        { from: 'bot', time: '21:00', title: "前后说法不一致", text: ['周一你让课程放慢，周四又要每天上两讲。'], quotes: [['“这周慢一点吧。”', '周一，课程'], ['“能不能一天上两讲？”', '周四，课程']], keyboard: 'f2' },
      ],
      keys: { f1: [['remind', '三月提醒我'], ['drop', '不去了']], f2: [['slow', '保持慢节奏'], ['two', '一天两讲']] },
      replies: { remind: '3 月 1 日提醒你订船票。', drop: '已从计划里去掉，之后不再提。', slow: '课程保持每天一讲。', two: '从明天起，课程每天发两讲。' },
      side: {
        label: "它会看这些内容",
        rows: [["对话", "Telegram、终端和编程工具里说过的话。"], ["日记和 RSS", "发生的事、打算做的事，以及读过的文章。"], ["往年今日", "去年这时候的记录，以及后来改了主意的想法。"]],
      },
    },
    widgets: {
      title: "讲不清的地方，\n画张图解释",
      body: ["有些问题光靠文字讲不清，它会在回答里配一张图，再对着图讲。", "点开还能直接交互，比如拖动时间条，看台风一步步往前走。"],
      chat: {"avatar": "天", "name": "看懂天气预报", "sub": "第 5 讲：台风路径图"},
      script: [
        { from: 'me', time: '20:31', text: ["台风路径图上那个越画越宽的锥形是什么意思？是说台风会越变越大吗？"] },
        { from: 'bot', time: '20:31', widget: true, text: ["不是台风变大的意思。锥形画的是台风中心可能经过的范围：预报越往后越说不准，所以圈越画越大。", "三天后的圈已经把南港包进去了，但中心线在南港东边。所以台风正面经过和擦过去南港都有可能，要等离得更近再看。"] },
      ],
      widget: {"title": "台风「海鸥」未来 72 小时", "issued": "11 月 8 日 20 时发布", "place": "南港", "labels": ["现在", "24 小时", "48 小时", "72 小时"], "legend": ["中心可能经过的范围", "预报路径", "走过的路"], "open": "打开交互版", "slider": "从现在起的小时数", "unit": "小时", "states": ["现在中心在海上，离南港约 {km} 公里。", "一天后，中心大概在这个小圈里，离南港约 {km} 公里。", "两天后，中心大概在这个圈里的某个位置，离南港约 {km} 公里。圈比 24 小时那个大了一倍，表示越往后越说不准台风精确的走向。", "三天后，南港已经在圈里，但中心线在东边。正面经过和擦过去都有可能。"]},
      steps: {
        label: "这张图是怎么画出来的",
        rows: [
          ["定画法", "觉得画图更好懂时，先拟出几种不同的表现方式。"],
          ["选风格", "从中选一种画法，不至于每次画出来都一个样。"],
          ["核查", "交给另一个模型看成图截图，检查有没有画错或不好理解的地方。"],
          ["发送", "检查通过再发给我：聊天里是一张图，附带可交互的网页链接。"],
        ],
      },
    },
    built: {
      title: "Pinejay\n是怎么开发的",
      body: ["做什么、做成什么样由我提出，具体的设计、写代码、验收和上线都交给 Claude Code 和 Codex。", "每个改动都会先登记成事项，写清验收标准。写代码的 AI 不能自己判通过，需要由另一个 AI 独立检查一遍，所有条件都过了才能上线。", ["参考实现源码可通过 ", { text: "pinejay-snapshot", href: SNAPSHOT }, " 访问。"]],
      label: "举例：一次天气早报的改动",
      demo: {
        id: 'DEV-4f2a91c0',
        title: "早报不只讲下雨",
        quoteLabel: "我：",
        quote: "“雾霾、降温、防晒这些都不写吗？”",
        acceptLabel: "验收标准",
        stages: ['提出', '登记', '设计', '实现', '验收', '上线', '观察'],
        conditions: ["没雨的日子不再写“今天预计没有雨”。", "早报没写到的“雨天注意”信息，白天应该照样提醒。", "早报读取的天气数据准确。"],
        states: { open: '待验', met: '通过', failed: '未通过' },
        who: { me: '我', cc: 'Claude Code', cx: 'Codex', sys: '系统' },
        statuses: ['已提出', '已登记', '已选定设计', '已提交', '退回作者', '已修复', '验收通过', '已上线', '观察中'],
        logs: ['在 Telegram 里提出。', '登记，写了三条验收条件。', "在 Paper 里选定早报样式。", "提交改动并附上测试。", "第 2 条没通过：早报没写的“雨天注意”也被当成写过了，状态不一致，退回。", "改好后重新提交。", "另一个 AI 检查，三条都通过。", "合入并上线，检查了服务。", "第二天早上：早报写了降温和防晒。"],
      },
    },
  },

  'zh-HK': {
    htmlLang: 'zh-HK',
    ui: {
      tagline: "Telegram 裡的私人助理",
      tryPanel: '親手試試',
      tryPanelSub: '示範模式，資料由瀏覽器本地生成',
      nav: {"home": "首頁", "chronicle": "日記", "review": "回顧", "widgets": "互動說明圖", "course": "課程", "weather": "天氣", "built": "開發方式"},
      replay: '從頭播放',
      pause: '暫停',
      play: '繼續',
      step: (n, t) => `第 ${n} 步，共 ${t} 步`,
      close: '關閉',
    },
    home: {
      "title": "給自己做的\n私人助理",
      "body": [
        "Pinejay 是我自己做的私人助理。平時主要在 Telegram 裡找它：隨手記下今天的事、問問題，或者定個提醒。",
        "每天發生的事隨手發給它，它幫我整理成日記，以後想找隨時能翻出來。早上它會提醒我今天天氣有甚麼要注意，晚上再幫我過一遍今天提過但還沒做的事。"
      ],
      "aside": "Pinejay 沒打算再造一個寫程式的工具（Coding Agent），也沒從零造 Agent 執行時（Agent Harness）底層輪子。上下文快取、上下文管理、LLM API 介面這類底層機制迭代很快，各家框架生態也不同，一個人很難長期跟進。所以我基於成熟的 Claude SDK 和 Codex SDK 封裝了一層介面，把精力都花在自己順手的助理功能上。在生成程式碼如此簡單的時代，我想設計的是真正「以人為本」、我日常能用的小工具，而不是把別人的軟件功能照搬一遍。",
      "chat": {
        "avatar": "P",
        "name": "Pinejay",
        "sub": "星期四"
      },
      "by": {
        "journal": "日記",
        "review": "回顧",
        "weather": "天氣"
      },
      "keys": [
        "好，提醒我",
        "不用"
      ],
      "keyReplies": [
        "好，三月底提醒你訂船票。",
        "好，不提醒了。"
      ],
      "script": [
        {
          "from": "me",
          "time": "12:40",
          "text": [
            "今天又去了海明鎮，在碼頭邊吃了烤魚。想四月櫻花開的時候再來一次。"
          ]
        },
        {
          "from": "bot",
          "by": "journal",
          "time": "12:41",
          "text": [
            "記下了。你上次來海明鎮是 9 月 27 日，那次也說過想再來。三月底提醒你訂船票？"
          ],
          "keyboard": "remind"
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:00",
          "text": [
            "你星期一說要把論文第 3 節發給導師，到今天還沒發。明早 9 時提醒你？"
          ]
        },
        {
          "from": "me",
          "time": "21:02",
          "text": [
            "改到 10 時吧，早上要開組會。"
          ]
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:02",
          "text": [
            "好，明早 10 時提醒你發第 3 節。"
          ]
        },
        {
          "from": "bot",
          "by": "weather",
          "time": "翌日 07:00",
          "text": [
            "比昨天冷 6°，出門加件外套。"
          ]
        }
      ],
      "timeline": [
        [
          0,
          "12:40",
          "記一筆"
        ],
        [
          1,
          "12:41",
          "它接上舊事回覆"
        ],
        [
          2,
          "21:00",
          "晚上回顧"
        ],
        [
          5,
          "07:00",
          "早上天氣"
        ]
      ],
      "featuresTitle": "它主要幫我做這五件事",
      "demo": "示範",
      "features": [
        [
          "chronicle",
          "日記",
          "聊天裡隨手說的事，它會記進日記，按時間把地方、計劃和經歷串起來。"
        ],
        [
          "review",
          "回顧",
          "每天晚上過一遍當天的對話，提醒我哪些事說了還沒做。"
        ],
        [
          "widgets",
          "互動說明圖",
          "文字講不清的時候，直接畫一張可以互動的圖，邊看邊講。"
        ],
        [
          "course",
          "課程",
          "用手頭的材料生成專屬課程，再按我的學習情況調整快慢和難度。"
        ],
        [
          "weather",
          "天氣",
          "每天早上發一份天氣早報，只提今天真正需要留意的變化。"
        ]
      ],
      "howTitle": "技術原理",
      "how": [
        [
          "Pinejay 以開源項目 ",
          {
            "text": "NanoClaw",
            "href": "https://github.com/qwibitai/nanoclaw"
          },
          " 為基礎開發。參考實現原始碼可透過 ",
          { "text": "pinejay-snapshot", "href": SNAPSHOT },
          " 存取。"
        ],
        "我平時主要在一個 Telegram 群組裡和 Pinejay 對話。群組裡每個話題對應一個獨立的助理，各自跑在自己的隔離環境（Docker 或 Apple Container）裡。API 憑證只留在主機上，助理透過網關呼叫模型，碰不到敏感憑證。",
        "為甚麼不像其他 Agent 直接跑在整部電腦上？因為這些助理自己能執行指令、改檔案，權限很大。關在隔離環境裡，就算某個助理出錯，或者被網頁上的惡意內容誤導，最多弄壞自己的環境，不會波及其他助理。代價是它們沒法隨手存取電腦上的軟件和檔案，每項權限都需要精細設定。"
      ],
      "diagram": {
        "you": [
          "",
          "我",
          "Telegram、微信、網頁"
        ],
        "host": [
          "一直在伺服器上運行",
          "主機",
          "傳遞訊息，保存紀錄，把說明圖發布成網頁，排程定時任務"
        ],
        "records": [
          "由主機保存",
          "紀錄",
          "日記、課程計劃、提醒，存在資料庫裡"
        ],
        "model": [
          "Claude 或 Codex",
          "模型",
          "理解我說的話，寫出回覆"
        ],
        "group": "每個助理在自己的隔離環境裡工作",
        "agents": [
          "課程助理",
          "天氣助理",
          "日記助理"
        ],
        "agentDesc": "只有自己的檔案和筆記",
        "arrows": {
          "message": "發訊息",
          "toAgent": "交給該話題的助理",
          "asks": "呼叫模型",
          "returns": "返回結果",
          "handsBack": "交回回覆和說明圖",
          "reply": "回覆，可附說明圖",
          "keeps": "保存"
        }
      }
    },
    course: {
      title: "用自己的材料\n上一個課程",
      body: [
        "把想學的主題和手頭的材料交給它，它會先出一份課程計劃，我確認了再開講。",
        "每課下面有四個快捷按鈕：下一課、換個講法、舉個例子、做練習。中途有疑問直接打斷就行，它答完會把問題記進課程計劃裡，再接著往下講，也會根據我的回答情況調整節奏和難度。",
      ],
      chat: { avatar: '天', name: '看懂天氣預報', sub: '第 3 課：降雨概率' },
      keys: { next: '明白了，下一課', differently: '換個講法', example: '舉個例子', practice: '做練習' },
      script: [
        { from: 'bot', time: '07:42', title: '第 3 課：降雨概率', text: ['40% 不是指 40% 的地區會下雨，也不是指 40% 的時間在下雨，而是在與今天相似的日子中，大約每 10 天有 4 天這裏會下雨。'], keyboard: 'lesson' },
        { from: 'me', time: '07:44', text: ['明天下午 3 時至 6 時在海濱踏單車，預報說 40%，需要帶雨衣嗎？'], side: true },
        { from: 'bot', time: '07:44', text: ['40% 是全日的數字。你踏單車那三小時只有 10% 至 25%，雨要到晚上 8 時後才來。帶一件輕便雨衣就足夠。'], chart: 'ride', after: ['回到第 3 課。'] },
      ],
      branches: {
        next: { from: 'bot', time: '07:46', title: '第 4 課：冷鋒', text: ['冷鋒是冷空氣團的前緣。冷鋒經過時，通常先下雨，然後才降溫。下一課會解釋原因。'], advance: true },
        nextEnd: { from: 'bot', time: '07:47', text: ['示範課程到此為止。按「從頭播放」可重新開始。'] },
        differently: { from: 'bot', time: '07:45', text: ['找出過去 100 個預報與明天相近的日子，其中約 40 天這裏下了雨。明天就是這樣的一天。'] },
        example: { from: 'bot', time: '07:45', text: ['兩個地方都是 40%。一個在下午 5 時下一場大雨，另一個整天斷斷續續下毛毛雨。數字相同，下午的情況卻截然不同。'] },
        practice: { from: 'bot', time: '07:45', title: '練習', text: ['預報全日 70%，但上午 9 時至 11 時只有 5%。你上午 9 時至 11 時要去野餐，應該怎樣做？'], keyboard: 'practice' },
      },
      practice: {
        options: ['取消', '照去，留意天色', '帶一把大雨傘'],
        correct: 1,
        right: '答對了。70% 屬於一天中的其他時段，你那兩小時幾乎不會下雨。',
        wrong: '全日 70% 在這裏容易誤導。9 時至 11 時只有 5%，野餐不成問題。',
      },
      chart: { title: '明天每小時降雨概率', left: '13 時', mid: '踏單車 15–18 時', right: '20 時' },
      map: {
        label: '課程計劃',
        lessons: ['雲從何而來', '氣壓與風', '降雨概率', '冷鋒', '颱風路徑圖', '讀懂一份完整預報'],
        done: '已完成',
        now: '進行中',
        side: "中途問了 40% 降雨概率是甚麼意思，已在這課裡解答。",
      },
    },
    weather: {
      "title": "只報今天\n值得留意的天氣",
      "body": [
        "每天早上，它會給我關注的幾個地方發一張天氣早報。只挑今天真正要留意的提醒，例如降溫、高溫、下雨、空氣差、紫外線強、大風或起霧；平常的好天氣只保留圖示和氣溫，不額外打擾。",
        "日間只在兩種情況下補發訊息：早報沒提到但馬上要下雨了，或者當地的官方氣象警告發出、升級、解除。"
      ],
      "chat": {
        "avatar": "晴",
        "name": "天氣",
        "sub": "每天早上 7 時"
      },
      "card": {
        "date": "11/21",
        "hours": "日間 08 至 18 時　夜間 18 至翌日 08 時",
        "places": [
          {
            "name": "江北區",
            "line": "比昨天冷 6°，早上出門加件外套",
            "detail": "今天最高 14°，昨天最高 20°",
            "icons": ["cloud", "cloud"], "day": [
              "日間 陰",
              "9~14°"
            ],
            "night": [
              "夜間 陰",
              "6~9°"
            ]
          },
          {
            "name": "東湖",
            "line": "14 時至 20 時可能下雨，記得帶傘",
            "detail": "今天還有約 12 mm，概率最高 80%",
            "icons": ["rain", "rain"], "day": [
              "日間 雨",
              "11~15°"
            ],
            "night": [
              "夜間 雨",
              "9~11°"
            ]
          },
          {
            "name": "南港",
            "air": "良好，今天最高 AQI 31",
            "icons": ["sun", "moon"], "day": [
              "日間 晴",
              "13~19°"
            ],
            "night": [
              "夜間 晴",
              "10~13°"
            ]
          }
        ]
      },
      "script": [
        {
          "from": "bot",
          "time": "07:00",
          "card": true,
          "text": [
            [
              {
                "b": "江北區"
              },
              "：比昨天冷 6°，早上出門加件外套"
            ],
            [
              {
                "b": "東湖"
              },
              "：14 時至 20 時可能下雨，記得帶傘"
            ]
          ]
        },
        {
          "from": "bot",
          "time": "13:52",
          "text": [
            [
              {
                "b": "海濱"
              },
              "：預報 16 時至 18 時可能下雨"
            ],
            "這段時間約 6 mm，概率最高 70%。"
          ]
        }
      ],
      "rules": {
        "label": "何時發送訊息",
        "rows": [
          [
            "07:00",
            "早報",
            "每天一次，只寫最需要留意的變化。最近在話題裡聊過的天氣不再重複。"
          ],
          [
            "13:52",
            "下雨提醒",
            "早報沒提到、但馬上要下的明顯降雨才會補發。深夜至翌日早報前保持安靜。"
          ],
          [
            "隨時",
            "官方警告",
            "當地警告發出、升級或解除時通知，每次變化只發一次。"
          ]
        ]
      }
    },
    chronicle: {
      title: "把聊天說過的事\n記成日記",
      body: [
        "聊天裡隨手提到的事，它會拆成一條條紀錄存起來：發生了甚麼、我怎麼看、打算做甚麼，再按時間線排好。",
        "過很久以後再問起某個地方、某個人或某一星期，它能直接從這些紀錄裡翻出答案，每條紀錄都能點開看我當時的原話。",
        "配合記憶和設定（Prompt、Skill 等），它也能像朋友一樣陪我聊聊日常。",
      ],
      steps: { said: (d) => `${d}，在聊天中提到`, statements: (n) => `${n} 條紀錄`, timeline: '時間線', asked: '數個月後再問' },
      hint: "按一條紀錄，查看它出自原話中的哪幾個字。按時間線上的事件即可打開。",
      kinds: { event: '發生', view: '看法', plan: '計劃' },
      planLabel: '計劃',
      events: [
        { date: '09-14', said: '9 月 14 日', title: '計劃到海明鎮度週末', plan: true,
          original: [{ t: '想' }, { t: '找個週末到海明鎮，在燈塔附近住兩晚', s: 0 }, { t: '。' }, { t: '船票星期一開售', s: 1 }, { t: '。' }],
          statements: [{ kind: 'plan', text: '找個週末到海明鎮，在燈塔附近住兩晚。' }, { kind: 'event', text: '往海明鎮的船票星期一開售。' }] },
        { date: '09-27', said: '9 月 27 日', title: '海明鎮，第一天',
          original: [{ t: '乘' }, { t: '8:10 的船到了海明鎮', s: 0 }, { t: '。在舊城' }, { t: '找到一家小麵館，名叫港巷麵館', s: 1 }, { t: '，' }, { t: '魚湯是這幾年喝過最好的', s: 2 }, { t: '。傍晚' }, { t: '走到燈塔看日落', s: 3 }, { t: '。' }],
          statements: [{ kind: 'event', text: '你乘 8:10 的船到了海明鎮。' }, { kind: 'event', text: '你在舊城找到港巷麵館。' }, { kind: 'view', text: '你認為那裏的魚湯是這幾年喝過最好的。' }, { kind: 'event', text: '你傍晚走到燈塔看日落。' }] },
        { date: '09-28', said: '9 月 28 日', title: '海明鎮，第二天',
          original: [{ t: '上午一直下雨，' }, { t: '於是留在碼頭旁的書店', s: 0 }, { t: '。' }, { t: '買了一張海灣的潮汐表', s: 1 }, { t: '。' }],
          statements: [{ kind: 'event', text: '上午下雨，你留在碼頭旁的書店。' }, { kind: 'event', text: '你買了一張海灣的潮汐表。' }] },
        { date: '04-05', said: '10 月 2 日', title: '櫻花開時再去', plan: true,
          original: [{ t: '想在' }, { t: '四月初再到海明鎮一次', s: 0 }, { t: '，那時' }, { t: '燈塔旁的櫻花正盛開', s: 1 }, { t: '。' }],
          statements: [{ kind: 'plan', text: '四月初再到海明鎮一次。' }, { kind: 'view', text: '燈塔旁的櫻花在四月初盛開。' }] },
      ],
      defaultEvent: 1,
      qa: { q: '海明鎮那家魚湯很好喝的麵館叫甚麼？', a: '港巷麵館，位於舊城。這是你在 9 月 27 日旅程第一天找到的，你說那裏的魚湯是這幾年喝過最好的。', link: '查看原句', event: 1, statement: 1 },
    },
    review: {
      title: "每天晚上\n翻一遍聊天和日記",
      body: [
        "每天晚上，它會把最近的聊天、日記和我讀過的文章翻一遍，挑出反覆出現的問題、開了頭沒做完的事，或者我前後說法矛盾的地方。",
        "翻出來值得提醒的內容就發給我，並引用原話。訊息下面有快捷按鈕，可以直接點「到時再提醒」或者「不做了」，說不做了以後就不再提。",
      ],
      chat: { avatar: '回', name: '回顧', sub: '每天晚上 9 時' },
      script: [
        { from: 'bot', time: '21:00', title: '未完成', text: ['你計劃四月初再到海明鎮，但之後沒有再提及訂船票。'], quotes: [['「想在四月初再到海明鎮一次。」', '10 月 2 日，日記']], keyboard: 'f1' },
        { from: 'bot', time: '21:00', title: "前後說法不一致", text: ['星期一你要求課程放慢，星期四又要求每天上兩課。'], quotes: [['「這星期放慢一點吧。」', '星期一，課程'], ['「可以每天上兩課嗎？」', '星期四，課程']], keyboard: 'f2' },
      ],
      keys: { f1: [['remind', '三月提醒我'], ['drop', '不去了']], f2: [['slow', '保持慢節奏'], ['two', '每天兩課']] },
      replies: { remind: '3 月 1 日會提醒你訂船票。', drop: '已從計劃中刪除，之後不會再提。', slow: '課程維持每天一課。', two: '由明天起，課程每天發送兩課。' },
      side: {
        label: "它會看這些內容",
        rows: [["對話", "在 Telegram、終端機和編程工具中說過的話。"], ["日記和 RSS", "發生的事、打算做的事，以及讀過的文章。"], ["往年今日", "去年這時候的紀錄，以及後來改了主意的想法。"]],
      },
    },
    widgets: {
      title: "講不清的地方，\n畫張圖解釋",
      body: ["有些問題光靠文字講不清，它會在回答裡配一張圖，再對著圖講。", "點開還能直接互動，例如拖動時間條，看颱風一步步往前走。"],
      chat: {"avatar": "天", "name": "看懂天氣預報", "sub": "第 5 課：颱風路徑圖"},
      script: [
        { from: 'me', time: '20:31', text: ["颱風路徑圖上那個越畫越闊的錐形是甚麼意思？是說颱風會越變越大嗎？"] },
        { from: 'bot', time: '20:31', widget: true, text: ["不是颱風變大的意思。錐形畫的是颱風中心可能經過的範圍：預報越往後越說不準，所以圈越畫越大。", "三天後的圈已經把南港包進去了，但中心線在南港東邊。所以颱風正面吹襲和擦過南港都有可能，要等距離更近再看。"] },
      ],
      widget: {"title": "颱風「海鷗」未來 72 小時", "issued": "11 月 8 日 20 時發布", "place": "南港", "labels": ["現在", "24 小時", "48 小時", "72 小時"], "legend": ["中心可能經過的範圍", "預報路徑", "走過的路"], "open": "打開互動版", "slider": "從現在起的小時數", "unit": "小時", "states": ["現在中心在海上，離南港約 {km} 公里。", "一天後，中心大概在這個小圈裡，離南港約 {km} 公里。", "兩天後，中心大概在這個圈裡的某個位置，離南港約 {km} 公里。圈比 24 小時那個大了一倍，表示越往後越說不準颱風準確的走向。", "三天後，南港已經在圈裡，但中心線在東邊。正面吹襲和擦過都有可能。"]},
      steps: {
        label: "這張圖是怎樣畫出來的",
        rows: [
          ["定畫法", "覺得畫圖更好懂時，先擬出幾種不同的表現方式。"],
          ["選風格", "從中選一種畫法，不至於每次畫出來都一個樣。"],
          ["核查", "交給另一個模型看成圖截圖，檢查有沒有畫錯或不好理解的地方。"],
          ["發送", "檢查通過再發給我：聊天裡是一張圖，附帶可互動的網頁連結。"],
        ],
      },
    },
    built: {
      title: "Pinejay\n是怎樣開發的",
      body: ["做甚麼、做成甚麼樣由我提出，具體的設計、寫程式、驗收和上線都交給 Claude Code 和 Codex。", "每個改動都會先登記成事項，寫清驗收標準。寫程式的 AI 不能自己判通過，需要由另一個 AI 獨立檢查一遍，所有條件都過了才能上線。", ["參考實現原始碼可透過 ", { text: "pinejay-snapshot", href: SNAPSHOT }, " 存取。"]],
      label: "舉例：一次天氣早報的改動",
      demo: {
        id: 'DEV-4f2a91c0',
        title: "早報不只講下雨",
        quoteLabel: "我：",
        quote: "「霧霾、降溫、防曬這些都不寫嗎？」",
        acceptLabel: "驗收標準",
        stages: ['提出', '登記', '設計', '實現', '驗收', '上線', '觀察'],
        conditions: ["沒雨的日子不再寫「今天預計沒有雨」。", "早報沒寫到的「雨天注意」資訊，白天應該照樣提醒。", "早報讀取的天氣數據準確。"],
        states: { open: '待驗', met: '通過', failed: '未通過' },
        who: { me: '我', cc: 'Claude Code', cx: 'Codex', sys: '系統' },
        statuses: ['已提出', '已登記', '已選定設計', '已提交', '退回作者', '已修正', '驗收通過', '已上線', '觀察中'],
        logs: ['在 Telegram 提出。', '已登記，並寫下三項驗收條件。', "在 Paper 選定早報樣式。", "提交改動並附上測試。", "第 2 項未通過：早報沒寫的「雨天注意」也被當成寫過了，狀態不一致，已退回。", "修正後重新提交。", "另一個 AI 檢查，三項均通過。", "合併並上線，已檢查服務。", "翌日早上：早報提到了降溫和防曬。"],
      },
    },
  },

  ja: {
    htmlLang: 'ja',
    ui: {
      tagline: "Telegram で使うパーソナルアシスタント",
      tryPanel: '触ってみる',
      tryPanelSub: 'ブラウザ内で生成したデータで動くデモ',
      nav: {"home": "ホーム", "chronicle": "日記", "review": "ふりかえり", "widgets": "操作できる図解", "course": "コース", "weather": "天気", "built": "作り方"},
      replay: '最初から',
      pause: '一時停止',
      play: '再生',
      step: (n, t) => `${t} ステップ中 ${n}`,
      close: '閉じる',
    },
    home: {
      "title": "自分用に作り込んだ\nアシスタント",
      "body": [
        "Pinejay は自分で作ったパーソナルアシスタントです。主に Telegram でやり取りしています。その日のことをメモしたり、質問したり、何かをリマインドしてもらったりします。",
        "その日のことを話すと日記に残してくれて、必要なときに探し出してくれます。朝は今日の天気で気をつけることを教えてくれて、夜はその日言ったのにまだやっていないことをふりかえります。"
      ],
      "aside": "Pinejay は新しいコーディングエージェント（Coding Agent）ではなく、エージェント実行基盤（Agent Harness）を一から作り直すものでもありません。コンテキストキャッシュやコンテキスト管理、LLM API といった低レベルの仕組みは変化が速く、フレームワークごとにエコシステムも異なるため、個人で追い続けるのは困難です。そこで成熟した Claude SDK と Codex SDK の上に薄いインターフェースを被せ、自分が毎日使いたいアシスタント機能に力を注いでいます。コードを書くこと自体が簡単になった今、他人のソフトをそのまま模倣するのではなく、自分の暮らしになじむ道具を作りたいと考えています。",
      "chat": {
        "avatar": "P",
        "name": "Pinejay",
        "sub": "木曜日"
      },
      "by": {
        "journal": "日記",
        "review": "ふりかえり",
        "weather": "天気"
      },
      "keys": [
        "お願い",
        "いらない"
      ],
      "keyReplies": [
        "わかりました。3 月末にリマインドします。",
        "わかりました。リマインドはしません。"
      ],
      "script": [
        {
          "from": "me",
          "time": "12:40",
          "text": [
            "今日また海明町へ。桟橋のそばで焼き魚を食べた。4 月の桜の頃にもう一度来たい。"
          ]
        },
        {
          "from": "bot",
          "by": "journal",
          "time": "12:41",
          "text": [
            "記録しました。前回の海明町は 9 月 27 日で、そのときもまた来たいと言っていました。3 月末にフェリーの予約をリマインドしますか？"
          ],
          "keyboard": "remind"
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:00",
          "text": [
            "月曜に論文の第 3 節を指導教員に送ると言っていましたが、まだ送っていません。明日の朝 9 時にリマインドしますか？"
          ]
        },
        {
          "from": "me",
          "time": "21:02",
          "text": [
            "10 時にして。朝はゼミがある。"
          ]
        },
        {
          "from": "bot",
          "by": "review",
          "time": "21:02",
          "text": [
            "わかりました。明日 10 時に第 3 節を送るようリマインドします。"
          ]
        },
        {
          "from": "bot",
          "by": "weather",
          "time": "翌日 07:00",
          "text": [
            "昨日より 6° 寒いので、上着を一枚。"
          ]
        }
      ],
      "timeline": [
        [
          0,
          "12:40",
          "メモする"
        ],
        [
          1,
          "12:41",
          "前の話につなげて返信"
        ],
        [
          2,
          "21:00",
          "夜のふりかえり"
        ],
        [
          5,
          "07:00",
          "朝の天気"
        ]
      ],
      "featuresTitle": "主に任せている 5 つのこと",
      "demo": "デモ",
      "features": [
        [
          "chronicle",
          "日記",
          "チャットで何気なく話したことを日記に残します。整理するときに場所・予定・出来事を時系列でつなげます。"
        ],
        [
          "review",
          "ふりかえり",
          "毎晩その日の会話をすべて読み返し、言ったのにまだやっていないことを教えてくれます。"
        ],
        [
          "widgets",
          "操作できる図解",
          "図で説明したほうがわかりやすい質問には、操作できる図を回答の中に直接描いて説明します。"
        ],
        [
          "course",
          "コース",
          "自分で用意した資料からコースを作り、学習の進み具合に合わせて速さと難しさを調整します。"
        ],
        [
          "weather",
          "天気",
          "毎朝の天気レポートで、今日気をつけたい天気を知らせます。"
        ]
      ],
      "howTitle": "しくみ",
      "how": [
        [
          "Pinejay はオープンソースの ",
          {
            "text": "NanoClaw",
            "href": "https://github.com/qwibitai/nanoclaw"
          },
          " をもとに開発しています。参照実装のソースコードは ",
          { "text": "pinejay-snapshot", "href": SNAPSHOT },
          " から閲覧できます。"
        ],
        "普段は Telegram のグループで Pinejay とやり取りしています。グループのトピックごとに独立したアシスタントがいて、それぞれ自分の隔離環境（Docker または Apple Container）で動きます。API の認証情報はホストにだけ置き、アシスタントはゲートウェイ経由でモデルを呼ぶため、認証情報に直接触れません。",
        "なぜほかのエージェントのようにパソコン全体で直接動かさないのか。アシスタントは自分でコマンドを実行し、ファイルを書き換えられるので、権限が大きいからです。隔離環境の中なら、ミスをしたり、Web ページの悪意ある内容にだまされたりしても、壊れるのはそのアシスタントの環境だけで、ほかのアシスタントには影響しません。その代わり、パソコンのアプリやファイルは自由に使えず、権限を細かく設定する必要があります。"
      ],
      "diagram": {
        "you": [
          "",
          "私",
          "Telegram、WeChat、Web"
        ],
        "host": [
          "サーバーで常時稼働",
          "ホスト",
          "メッセージを渡し、記録を保存し、図解を Web ページとして公開し、定期タスクを実行"
        ],
        "records": [
          "ホストが保管",
          "記録",
          "日記、コース計画、リマインダーをデータベースに保存"
        ],
        "model": [
          "Claude または Codex",
          "モデル",
          "私の言葉を理解し、返信を書く"
        ],
        "group": "アシスタントはそれぞれ自分の隔離環境で動く",
        "agents": [
          "コースのアシスタント",
          "天気のアシスタント",
          "日記のアシスタント"
        ],
        "agentDesc": "自分のファイルとメモだけ",
        "arrows": {
          "message": "メッセージを送る",
          "toAgent": "そのトピックのアシスタントへ",
          "asks": "モデルを呼ぶ",
          "returns": "結果を返す",
          "handsBack": "返信と図解を戻す",
          "reply": "返信（図解つきのことも）",
          "keeps": "保存"
        }
      }
    },
    course: {
      title: "手持ちの資料で\n講座を受ける",
      body: [
        "学びたいことと手持ちの資料を伝えると、まずコース計画を作ってくれます。計画が決まってから講座が始まります。",
        "各回の下には四つのクイック操作があります。次の回へ、別の説明、例を見る、練習する。途中でほかのことを聞きたくなったらそのまま聞けば、答えたあと質問を計画に書き留めて、続きに戻ります。私の答え方を見て、ペースや難しさも調整します。",
      ],
      chat: { avatar: '天', name: '天気予報を読む', sub: '第 3 回：降水確率' },
      keys: { next: 'わかった、次へ', differently: '別の説明で', example: '例を見る', practice: '練習する' },
      script: [
        { from: 'bot', time: '07:42', title: '第 3 回：降水確率', text: ['40% は、地域の 40% で降る、一日の 40% の時間降る、という意味ではありません。今日と似た日のうち、およそ 10 日に 4 日はここで雨が降る、という意味です。'], keyboard: 'lesson' },
        { from: 'me', time: '07:44', text: ['明日 15 時から 18 時まで川沿いをサイクリング。予報は 40%。レインジャケットはいる？'], side: true },
        { from: 'bot', time: '07:44', text: ['40% は一日全体の数字です。走る 3 時間は 10〜25% で、雨は 20 時以降。薄手のジャケットで十分です。'], chart: 'ride', after: ['第 3 回に戻ります。'] },
      ],
      branches: {
        next: { from: 'bot', time: '07:46', title: '第 4 回：寒冷前線', text: ['寒冷前線は冷たい空気の塊の先端です。通過するとき、たいてい先に雨が降り、そのあと寒くなります。理由は次の回で説明します。'], advance: true },
        nextEnd: { from: 'bot', time: '07:47', text: ['デモのコースはここまでです。「最初から」で最初から見られます。'] },
        differently: { from: 'bot', time: '07:45', text: ['明日と似た予報だった過去の 100 日のうち、約 40 日はここで雨が降りました。明日もそういう日の一つです。'] },
        example: { from: 'bot', time: '07:45', text: ['二つの町がどちらも 40%。一方は 17 時に強い雨が一度だけ、もう一方は一日中小雨が降ったりやんだり。数字は同じでも、午後の様子はまったく違います。'] },
        practice: { from: 'bot', time: '07:45', title: '練習', text: ['予報は一日 70%、でも 9 時から 11 時は 5%。9 時から 11 時にピクニックの予定です。どうしますか？'], keyboard: 'practice' },
      },
      practice: {
        options: ['中止する', '行く、空を見ながら', '大きな傘を持つ'],
        correct: 1,
        right: '正解です。70% は一日の別の時間帯の数字で、あなたの 2 時間はほぼ降りません。',
        wrong: '一日 70% という数字にまどわされています。9 時から 11 時は 5% だけなので、ピクニックは大丈夫です。',
      },
      chart: { title: '明日の時間ごとの降水確率', left: '13 時', mid: 'サイクリング 15–18 時', right: '20 時' },
      map: {
        label: 'コース計画',
        lessons: ['雲はどこから来るか', '気圧と風', '降水確率', '寒冷前線', '台風の進路図', '予報を最初から最後まで読む'],
        done: '済み',
        now: 'いまここ',
        side: "途中で「40% とはどういう意味か」と聞き、この回の中で答えました。",
      },
    },
    weather: {
      "title": "今日の天気の\n要点だけ",
      "body": [
        "毎朝、登録した地点の天気カードを一枚送ります。冷え込み、暑さ、雨、空気の悪さ、強い紫外線、強風、霧など、今日本当に気をつけたい点だけを取り上げ、穏やかな日はアイコンと気温だけにとどめます。",
        "日中に追加で送るのは二つの場合だけです。朝のカードで触れなかった雨が近づいたとき、そして地域の公式警報が出た・上がった・解除されたとき。"
      ],
      "chat": {
        "avatar": "晴",
        "name": "天気",
        "sub": "毎朝 7 時"
      },
      "card": {
        "date": "11/21",
        "hours": "日中 8 時から 18 時　夜間 18 時から翌日 8 時",
        "places": [
          {
            "name": "江北区",
            "line": "昨日より 6° 寒い、朝は上着を一枚",
            "detail": "今日の最高 14°、昨日は 20°",
            "icons": ["cloud", "cloud"], "day": [
              "日中 くもり",
              "9~14°"
            ],
            "night": [
              "夜間 くもり",
              "6~9°"
            ]
          },
          {
            "name": "東湖",
            "line": "14 時から 20 時に雨の可能性、傘を忘れずに",
            "detail": "今日はあと約 12 mm、確率は最高 80%",
            "icons": ["rain", "rain"], "day": [
              "日中 雨",
              "11~15°"
            ],
            "night": [
              "夜間 雨",
              "9~11°"
            ]
          },
          {
            "name": "南港",
            "air": "良好、今日の最高 AQI 31",
            "icons": ["sun", "moon"], "day": [
              "日中 晴れ",
              "13~19°"
            ],
            "night": [
              "夜間 晴れ",
              "10~13°"
            ]
          }
        ]
      },
      "script": [
        {
          "from": "bot",
          "time": "07:00",
          "card": true,
          "text": [
            [
              {
                "b": "江北区"
              },
              "：昨日より 6° 寒い、朝は上着を一枚"
            ],
            [
              {
                "b": "東湖"
              },
              "：14 時から 20 時に雨の可能性、傘を忘れずに"
            ]
          ]
        },
        {
          "from": "bot",
          "time": "13:52",
          "text": [
            [
              {
                "b": "川沿い"
              },
              "：16 時から 18 時に雨の予報"
            ],
            "この時間帯で約 6 mm、確率は最高 70%。"
          ]
        }
      ],
      "rules": {
        "label": "いつメッセージを送るか",
        "rows": [
          [
            "07:00",
            "朝のカード",
            "一日一回、気をつけたい変化だけを送ります。トピックで最近話した内容は繰り返しません。"
          ],
          [
            "13:52",
            "雨のお知らせ",
            "朝のカードになかった、まとまった雨が近づいたときだけ送ります。深夜から翌朝までは静かにします。"
          ],
          [
            "随時",
            "公式の警報",
            "地域の警報が出た・上がった・解除されたとき、変化ごとに一度だけ送ります。"
          ]
        ]
      }
    },
    chronicle: {
      title: "話したことを\n日記に残す",
      body: [
        "チャットで何気なく話したことを、起きたこと・自分の考え・これからの予定という一件ずつの記録に分け、時系列に整理します。",
        "ずっとあとで、ある場所、ある人、ある週について聞くと、これらの記録から答えます。どの記録も開けば、そのとき実際に話した言葉が見られます。",
        "記憶と設定（Prompt や Skill など）を組み合わせれば、友人のように日々の雑談相手にもなってくれます。",
      ],
      steps: { said: (d) => `${d}、チャットで話したこと`, statements: (n) => `記録 ${n} 件`, timeline: 'タイムライン', asked: '数か月後に聞く' },
      hint: "記録をタップすると、元の発言のどの言葉から来たかがわかります。タイムラインの出来事をタップすると開きます。",
      kinds: { event: '出来事', view: '考え', plan: '予定' },
      planLabel: '予定',
      events: [
        { date: '09-14', said: '9 月 14 日', title: '汐見で週末を過ごす計画', plan: true,
          original: [{ t: '週末に汐見へ行って、灯台の近くに 2 泊したい', s: 0 }, { t: '。' }, { t: 'フェリーの切符は月曜発売', s: 1 }, { t: '。' }],
          statements: [{ kind: 'plan', text: '週末に汐見へ行き、灯台の近くに 2 泊する。' }, { kind: 'event', text: '汐見行きのフェリーの切符は月曜に発売される。' }] },
        { date: '09-27', said: '9 月 27 日', title: '汐見、一日目',
          original: [{ t: '8:10 のフェリーで汐見に着いた', s: 0 }, { t: '。旧市街で' }, { t: '小さな食堂「港小路食堂」を見つけた', s: 1 }, { t: '。' }, { t: '魚のスープはここ数年でいちばん', s: 2 }, { t: '。夕方は' }, { t: '灯台まで歩いて夕日を見た', s: 3 }, { t: '。' }],
          statements: [{ kind: 'event', text: '8:10 のフェリーで汐見に着いた。' }, { kind: 'event', text: '旧市街で港小路食堂を見つけた。' }, { kind: 'view', text: '魚のスープがここ数年でいちばんだと思った。' }, { kind: 'event', text: '夕方、灯台まで歩いて夕日を見た。' }] },
        { date: '09-28', said: '9 月 28 日', title: '汐見、二日目',
          original: [{ t: '午前中ずっと雨で、' }, { t: '桟橋のそばの本屋で過ごした', s: 0 }, { t: '。' }, { t: '湾の潮見表を買った', s: 1 }, { t: '。' }],
          statements: [{ kind: 'event', text: '雨のため、午前中は桟橋のそばの本屋で過ごした。' }, { kind: 'event', text: '湾の潮見表を買った。' }] },
        { date: '04-05', said: '10 月 2 日', title: '桜の季節にもう一度', plan: true,
          original: [{ t: '4 月の初めにもう一度汐見へ行きたい', s: 0 }, { t: '。そのころ' }, { t: '灯台のそばの桜が咲く', s: 1 }, { t: '。' }],
          statements: [{ kind: 'plan', text: '4 月の初めにもう一度汐見へ行く。' }, { kind: 'view', text: '灯台のそばの桜は 4 月の初めに咲く。' }] },
      ],
      defaultEvent: 1,
      qa: { q: '汐見で魚のスープがおいしかった食堂、なんて名前だっけ？', a: '港小路食堂です。旧市街にあります。旅行初日の 9 月 27 日に見つけて、魚のスープがここ数年でいちばんだと話していました。', link: '元の文を見る', event: 1, statement: 1 },
    },
    review: {
      title: "毎晩、チャットと\n日記を見返す",
      body: [
        "毎晩、最近のチャット、日記、読んだ記事にひととおり目を通し、繰り返し出てくる問題、始めたまま終わっていないこと、前と言っていることが矛盾しているところを拾い上げます。",
        "知らせるべき内容が見つかれば、元の発言を引用して送ってきます。下のクイック操作から、あとでもう一度リマインドするか、もうやらないと伝えられます。",
      ],
      chat: { avatar: 'ふ', name: 'ふりかえり', sub: '毎晩 21 時' },
      script: [
        { from: 'bot', time: '21:00', title: 'やりかけ', text: ['4 月初めにまた汐見へ行く予定でしたが、フェリーの予約の話はその後出ていません。'], quotes: [['「4 月の初めにもう一度汐見へ行きたい。」', '10 月 2 日、日記']], keyboard: 'f1' },
        { from: 'bot', time: '21:00', title: "言っていることが食い違う", text: ['月曜はコースのペースを落とすよう頼み、木曜は一日 2 回にしてほしいと頼みました。'], quotes: [['「今週はゆっくりにしよう。」', '月曜、コース'], ['「一日 2 回できる？」', '木曜、コース']], keyboard: 'f2' },
      ],
      keys: { f1: [['remind', '3 月にリマインド'], ['drop', 'やめた']], f2: [['slow', 'ゆっくりのまま'], ['two', '一日 2 回']] },
      replies: { remind: '3 月 1 日にフェリーの予約をリマインドします。', drop: '予定から外しました。今後は取り上げません。', slow: 'コースは一日 1 回のままにします。', two: '明日からコースは一日 2 回送ります。' },
      side: {
        label: "読むもの",
        rows: [["会話", "Telegram、ターミナル、コーディングツールで話したこと。"], ["日記と RSS フィード", "起きたこと、予定していること、読んだもの。"], ["過去の今日", "去年の同じ週と、その後変わった考え。"]],
      },
    },
    widgets: {
      title: "説明しにくい\nところは図で",
      body: ["図のほうが伝わる質問には、回答に図を一枚入れて、図を見ながら説明します。", "図を開くとそのまま操作できます。たとえば時間のスライダーを動かすと、台風が少しずつ進んでいく様子が見られます。"],
      chat: {"avatar": "天", "name": "天気予報を読む", "sub": "第 5 回：台風の進路図"},
      script: [
        { from: 'me', time: '20:31', text: ["台風の進路図で、どんどん広がっていく円錐みたいな形は何？台風が大きくなるってこと？"] },
        { from: 'bot', time: '20:31', widget: true, text: ["台風が大きくなるという意味ではありません。円錐は台風の中心が通る可能性のある範囲です。先の予報ほど不確かになるので、円が大きくなります。", "3 日後の円には南港が入っていますが、中心線は南港の東側です。そのため南港を直撃することも、かすめるだけのこともありえるので、もっと近づいてから判断します。"] },
      ],
      widget: {"title": "台風「カモメ」この先 72 時間", "issued": "11 月 8 日 20 時発表", "place": "南港", "labels": ["現在", "24 時間", "48 時間", "72 時間"], "legend": ["中心が通る可能性のある範囲", "予報進路", "これまでの進路"], "open": "インタラクティブ版を開く", "slider": "今からの時間", "unit": "時間", "states": ["いま中心は海の上で、南港から約 {km} km。", "1 日後、中心はこの小さな円のどこかにあり、南港から約 {km} km。", "2 日後、中心はこの円の中のどこかにあり、南港から約 {km} km。円が 24 時間後の 2 倍になっているのは、先になるほど台風の正確な進路が読めなくなるからです。", "3 日後には南港が円の中に入りますが、中心線は東側を通ります。直撃もかすめるだけもありえます。"]},
      steps: {
        label: "説明図ができるまで",
        rows: [
          ["描き方を考える", "図のほうが伝わる場面で、いくつかの表現案を考えます。"],
          ["スタイルを選ぶ", "その中から一つを選び、毎回同じ見た目にならないようにします。"],
          ["確認する", "別のモデルが仕上がりのスクリーンショットを見て、誤りや分かりにくい点を確認します。"],
          ["送る", "確認を通ったものだけを送ります。チャットに画像を一枚と、操作できるページへのリンクです。"],
        ],
      },
    },
    built: {
      title: "Pinejay の\n作り方",
      body: ["何を作るか・どう仕上げるかは私が提案し、実際の設計、実装、検証、公開は Claude Code と Codex に任せています。", "変更はまず作業項目として登録し、受け入れ条件を明記します。コードを書いた AI は自分で合格を出せず、別の AI が独立して検証し、すべての条件を満たしたときだけ公開されます。", ["参照実装のソースコードは ", { text: "pinejay-snapshot", href: SNAPSHOT }, " から閲覧できます。"]],
      label: "例：天気レポートの変更",
      demo: {
        id: 'DEV-4f2a91c0',
        title: "レポートは雨だけじゃない",
        quoteLabel: "私：",
        quote: "「もや、冷え込み、日焼け対策は書かないの？」",
        acceptLabel: '受け入れ条件',
        stages: ['提案', '登録', '設計', '実装', '検証', '公開', '観察'],
        conditions: ["雨のない日に「今日は雨の予報はありません」と書かない。", "朝のレポートに載らなかった雨の注意も、日中にきちんと知らせる。", "レポートが読み込む天気データが正確である。"],
        states: { open: '未確認', met: '合格', failed: '不合格' },
        who: { me: '私', cc: 'Claude Code', cx: 'Codex', sys: 'システム' },
        statuses: ['提案済み', '登録済み', 'デザイン決定', '提出済み', '作者に差し戻し', '修正済み', '検証済み', '公開中', '観察中'],
        logs: ['Telegram で提案。', '受け入れ条件 3 つで登録。', "Paper でレポートのスタイルを決定。", "テスト付きで変更を提出。", "条件 2 が不合格：レポートに載っていない雨の注意も通知済み扱いになっており状態が不一致。差し戻し。", "修正して再提出。", "別の AI が確認し、3 条件すべて合格。", "マージして公開。サービスを確認。", "翌朝：レポートに冷え込みと日焼け対策が載った。"],
      },
    },
  },
};

// The work item demo steps have the same shape in every language; only the words differ.
const DEMO_SHAPE = [
  { stage: 0, who: 'me', time: '09:12' },
  { stage: 1, cond: ['open', 'open', 'open'], who: 'cc', time: '09:13' },
  { stage: 2, cond: ['open', 'open', 'open'], who: 'me', time: '09:40' },
  { stage: 3, cond: ['open', 'open', 'open'], who: 'cc', time: '11:05' },
  { stage: 4, tone: 'bad', cond: ['met', 'failed', 'met'], who: 'cx', time: '11:31' },
  { stage: 3, cond: ['met', 'open', 'met'], who: 'cc', time: '12:02' },
  { stage: 4, tone: 'good', cond: ['met', 'met', 'met'], who: 'cx', time: '12:20' },
  { stage: 5, tone: 'live', cond: ['met', 'met', 'met'], who: 'cc', time: '12:26' },
  { stage: 6, tone: 'live', cond: ['met', 'met', 'met'], who: 'sys', time: '07:30' },
];
for (const lang of Object.values(window.CONTENT)) {
  const d = lang.built.demo;
  d.steps = DEMO_SHAPE.map((s, i) => ({ ...s, status: d.statuses[i], log: { time: s.time, who: s.who, text: d.logs[i] } }));
}
