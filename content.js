// All copy in four languages. Every name, place, date and message is made up.
window.CONTENT = {
  en: {
    htmlLang: "en",
    ui: {
      tagline: "A personal assistant, used mostly through Telegram",
      tryPanel: "Try it yourself",
      tryPanelSub: "Demo mode, data generated in your browser",
      nav: {
        home: "Home",
        chronicle: "Journal",
        review: "Review",
        widgets: "Interactive diagrams",
        course: "Course",
        weather: "Weather",
        built: "How it's built"
      },
      replay: "Replay",
      pause: "Pause",
      play: "Play",
      step: (n, t) => `Step ${n} of ${t}`,
      close: "Close",
      themeLabel: "Appearance",
      themes: {
        light: "Light",
        dark: "Dark",
        system: "Auto"
      }
    },
    home: {
      title: "A personal assistant built\naround my habits",
      body: [
        "Pinejay is a personal assistant I built for myself. I mostly use it in Telegram to jot down what happened, ask questions and set reminders, and I review records in the web panel.",
        "Notes from chat are organized into a searchable journal, a morning weather briefing goes out each day, rain and official weather alerts arrive when needed, and a daily review checks the past week for loose ends."
      ],
      aside: "Built directly on the Claude SDK and Codex SDK, so development time goes into features I actually use every day.",
      chat: {
        avatar: "P",
        name: "Pinejay",
        sub: "Thursday"
      },
      by: {
        journal: "Journal",
        review: "Review",
        weather: "Weather"
      },
      keys: [
        "Remind me",
        "No thanks"
      ],
      keyReplies: [
        "OK, I’ll remind you at the end of March.",
        "OK, no reminder."
      ],
      script: [
        {
          from: "me",
          time: "12:40",
          text: [
            "Back in Seabright today. Grilled fish by the pier. I want to come again when the cherry blossoms are out."
          ]
        },
        {
          from: "bot",
          by: "journal",
          time: "12:41",
          text: [
            "Noted. Your last visit was Sep 27, and you said the same then. Remind you to book the ferry at the end of March?"
          ],
          keyboard: "remind"
        },
        {
          from: "bot",
          by: "review",
          time: "21:00",
          text: [
            "On Monday you said you’d send section 3 to your advisor. It hasn’t gone out yet. Remind you at 9 tomorrow?"
          ]
        },
        {
          from: "me",
          time: "21:02",
          text: [
            "Make it 10, I have a group meeting."
          ]
        },
        {
          from: "bot",
          by: "review",
          time: "21:02",
          text: [
            "OK, I’ll remind you at 10 tomorrow to send section 3."
          ]
        },
        {
          from: "bot",
          by: "weather",
          time: "Next day 08:00",
          text: [
            "6° colder than yesterday, wear a jacket."
          ]
        }
      ],
      timeline: [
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
          "08:00",
          "Morning weather"
        ]
      ],
      featuresTitle: "Main features",
      demo: "See demo",
      features: [
        [
          "chronicle",
          "Journal",
          "Stores what I mention in chat verbatim, splits it into records grouped by people, places and events, and links every entry back to the original message."
        ],
        [
          "review",
          "Review",
          "Checks the past seven days of conversations and notes together each morning to surface recurring issues, unfinished tasks and conflicting decisions."
        ],
        [
          "widgets",
          "Interactive diagrams",
          "When a question is clearer as a visual, it generates a chart or diagram in the reply with a link to an interactive page."
        ],
        [
          "course",
          "Course",
          "Drafts a curriculum from my own material and moves through it lesson by lesson, synced between Telegram and the web panel."
        ],
        [
          "weather",
          "Weather",
          "Sends a morning briefing for watched places, and sends follow-up alerts only for incoming rain or official warning changes."
        ]
      ],
      howTitle: "How it works",
      how: [
        [
          "Pinejay is built on ",
          {
            text: "NanoClaw",
            href: "https://github.com/qwibitai/nanoclaw"
          },
          " and runs on my own server."
        ],
        "Most interaction happens in Telegram forum topics, with optional WeChat mirroring and a web control panel. Each topic has its own assistant.",
        "Each assistant runs in its own isolated container (Docker or Apple Container) and can only read and write its own directory. API keys stay on the host; assistants call models and tools through the host gateway without touching credentials or other topics."
      ],
      diagram: {
        you: [
          "",
          "Me",
          "Telegram, WeChat, web"
        ],
        host: [
          "Always on, on a server",
          "Host",
          "Passes messages on, keeps the records, publishes diagrams as web pages, runs scheduled tasks"
        ],
        records: [
          "Kept by the host",
          "Records",
          "Journal, course plans, reminders, in a database"
        ],
        model: [
          "Claude or Codex",
          "Model",
          "Understands what I say, writes the reply"
        ],
        group: "Each assistant works in its own sealed-off space",
        agents: [
          "Course assistant",
          "Weather assistant",
          "Journal assistant"
        ],
        agentDesc: "Only its own files and notes",
        arrows: {
          message: "Send a message",
          toAgent: "To that topic’s assistant",
          asks: "Calls the model",
          returns: "Returns the result",
          handsBack: "Hands back the reply and diagram",
          reply: "Reply, sometimes with a diagram",
          keeps: "Save"
        }
      }
    },
    course: {
      title: "Take a course built\nfrom my own material",
      body: [
        "I send a topic and the material I have; it drafts a syllabus and moves lesson by lesson once I confirm. Telegram and the web panel share the same live course, with a full map and progress view on the web.",
        "Each lesson has four buttons — next lesson, explain differently, give an example and practice — plus continuous lecture mode. I can ask follow-ups mid-lesson and return smoothly to the main line."
      ],
      chat: {
        avatar: "F",
        name: "Reading a forecast",
        sub: "Lesson 3, chance of rain"
      },
      keys: {
        next: "Got it, next",
        differently: "Explain differently",
        example: "Give an example",
        practice: "Practice"
      },
      script: [
        {
          from: "bot",
          time: "07:42",
          title: "Lesson 3: Chance of rain",
          text: [
            "40% does not mean 40% of the area or of the day. On days like this one, about 4 in 10 bring rain to this spot."
          ],
          keyboard: "lesson"
        },
        {
          from: "me",
          time: "07:44",
          text: [
            "Cycling by the river tomorrow, 3 to 6 pm. The forecast says 40%. Rain jacket?"
          ],
          side: true
        },
        {
          from: "bot",
          time: "07:44",
          text: [
            "That 40% is for the whole day. During your ride it is 10 to 25%; the rain comes after 8 pm. A thin jacket is enough."
          ],
          chart: "ride",
          after: [
            "Back to lesson 3."
          ]
        }
      ],
      branches: {
        next: {
          from: "bot",
          time: "07:46",
          title: "Lesson 4: Cold fronts",
          text: [
            "A cold front is the edge of a mass of cold air. When it passes, the rain usually comes first and the cold follows. The next lesson explains why."
          ],
          advance: true
        },
        nextEnd: {
          from: "bot",
          time: "07:47",
          text: [
            "That is the end of this demo course. Press Replay to start again."
          ]
        },
        differently: {
          from: "bot",
          time: "07:45",
          text: [
            "Take 100 past days whose forecast looked like tomorrow's. It rained here on about 40 of them. Tomorrow is one more day like those."
          ]
        },
        example: {
          from: "bot",
          time: "07:45",
          text: [
            "Two towns both get 40%. In one, a single storm passes at 5 pm. In the other, light drizzle comes and goes all day. The number is the same; the afternoons are very different."
          ]
        },
        practice: {
          from: "bot",
          time: "07:45",
          title: "Practice",
          text: [
            "The forecast says 70% for the day, but 5% between 9 and 11 am. You have a picnic from 9 to 11. What do you do?"
          ],
          keyboard: "practice"
        }
      },
      practice: {
        options: [
          "Cancel it",
          "Go, watch the sky",
          "Bring a big umbrella"
        ],
        correct: 1,
        right: "Right. The 70% applies to another part of the day. Your two hours are almost dry.",
        wrong: "The daily 70% is misleading here. From 9 to 11 it is only 5%, so the picnic is fine."
      },
      chart: {
        title: "Chance of rain tomorrow, by hour",
        left: "1 pm",
        mid: "your ride, 3–6 pm",
        right: "8 pm"
      },
      map: {
        label: "Course plan",
        lessons: [
          "Where clouds come from",
          "Pressure and wind",
          "Chance of rain",
          "Cold fronts",
          "Reading a typhoon track",
          "A full forecast, start to end"
        ],
        done: "Done",
        now: "Now",
        side: "Asked midway what 40% means; answered in this lesson."
      }
    },
    weather: {
      title: "Morning briefing and\nweather alerts",
      body: [
        "Each morning, the host checks forecasts against fixed thresholds across eight categories: official warnings, rain, sharp cooling or warming, air quality, UV, strong wind and fog. Everything goes into one table card; quiet places keep only icons and temperatures.",
        "During the day, it sends a message in only two cases: incoming rain not covered by the briefing, or an official warning issued, raised or lifted for a watched place or nearby area. Briefings and alerts can also mirror to WeChat, and the web panel includes a map with 48-hour hourly forecasts and a 7-day outlook."
      ],
      chat: {
        avatar: "W",
        name: "Weather",
        sub: "Every morning at 8"
      },
      card: {
        date: "11/21",
        hours: "Day 8:00 to 18:00　Night 18:00 to 8:00 next day",
        places: [
          {
            name: "Northbank",
            line: "6° colder than yesterday, wear a jacket this morning",
            detail: "High 14° today, 20° yesterday",
            icons: [
              "cloud",
              "cloud"
            ],
            day: [
              "Day cloudy",
              "9~14°"
            ],
            night: [
              "Night cloudy",
              "6~9°"
            ]
          },
          {
            name: "East Lake",
            line: "Rain likely 14:00 to 20:00, take an umbrella",
            detail: "About 12 mm more today, chance up to 80%",
            icons: [
              "rain",
              "rain"
            ],
            day: [
              "Day rain",
              "11~15°"
            ],
            night: [
              "Night rain",
              "9~11°"
            ]
          },
          {
            name: "South Port",
            air: "Good, today up to AQI 31",
            icons: [
              "sun",
              "moon"
            ],
            day: [
              "Day sunny",
              "13~19°"
            ],
            night: [
              "Night clear",
              "10~13°"
            ]
          }
        ]
      },
      script: [
        {
          from: "bot",
          time: "08:00",
          card: true,
          text: [
            [
              {
                b: "Northbank"
              },
              ": 6° colder than yesterday, wear a jacket this morning"
            ],
            [
              {
                b: "East Lake"
              },
              ": Rain likely 14:00 to 20:00, take an umbrella"
            ]
          ]
        },
        {
          from: "bot",
          time: "13:52",
          text: [
            [
              {
                b: "Riverside"
              },
              ": rain forecast 16:00 to 18:00"
            ],
            "About 6 mm in this period, chance up to 70%."
          ]
        }
      ],
      rules: {
        label: "When it sends a message",
        rows: [
          [
            "08:00",
            "Morning briefing",
            "The host screens eight weather categories by fixed thresholds; a small model formats the wording and every number is verified. On failure it falls back to plain text."
          ],
          [
            "13:52",
            "Rain alert",
            "Checks the next three hours every 30 minutes during the day and alerts only when rain crosses thresholds and was not in the briefing. Silent from 23:00 until morning."
          ],
          [
            "As issued",
            "Official warnings",
            "Local warnings cover all levels; nearby warnings alert first on orange and red and then track upgrades and lifts, once per state change."
          ]
        ]
      }
    },
    chronicle: {
      title: "Turning chat notes\ninto a journal",
      body: [
        "People, places and events mentioned in passing are saved verbatim first, then split in the background into individual records filed under the relevant people, places and events.",
        "Months later, every item in an answer links straight back to the original message. When I correct myself later, earlier and newer statements stay side by side with trust levels instead of overwriting history."
      ],
      steps: {
        said: (d) => `Said in chat, ${d}`,
        statements: (n) => `${n} record${n === 1 ? '' : 's'}`,
        timeline: "On the timeline",
        asked: "Asked months later"
      },
      hint: "Tap a record to see which words of the original it came from. Tap an event on the timeline to open it.",
      kinds: {
        event: "Event",
        view: "View",
        plan: "Plan"
      },
      planLabel: "Plan",
      events: [
        {
          date: "09-14",
          said: "Sep 14",
          title: "Planning a Seabright weekend",
          plan: true,
          original: [
            {
              t: "Thinking of "
            },
            {
              t: "a weekend in Seabright, two nights near the lighthouse",
              s: 0
            },
            {
              t: ". "
            },
            {
              t: "Ferry tickets go on sale Monday",
              s: 1
            },
            {
              t: "."
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "A weekend in Seabright, two nights near the lighthouse."
            },
            {
              kind: "event",
              text: "Ferry tickets to Seabright go on sale on Monday."
            }
          ]
        },
        {
          date: "09-27",
          said: "Sep 27",
          title: "Seabright, day one",
          original: [
            {
              t: "Took "
            },
            {
              t: "the 8:10 ferry to Seabright",
              s: 0
            },
            {
              t: ". Found "
            },
            {
              t: "a tiny noodle shop in the old town, Harbour Lane Noodles",
              s: 1
            },
            {
              t: ", "
            },
            {
              t: "best fish soup in years",
              s: 2
            },
            {
              t: ". Walked up to "
            },
            {
              t: "the lighthouse at sunset",
              s: 3
            },
            {
              t: "."
            }
          ],
          statements: [
            {
              kind: "event",
              text: "You took the 8:10 ferry to Seabright."
            },
            {
              kind: "event",
              text: "You found Harbour Lane Noodles in the old town."
            },
            {
              kind: "view",
              text: "You thought its fish soup was the best in years."
            },
            {
              kind: "event",
              text: "You walked to the lighthouse at sunset."
            }
          ]
        },
        {
          date: "09-28",
          said: "Sep 28",
          title: "Seabright, day two",
          original: [
            {
              t: "Rained all morning, so "
            },
            {
              t: "we stayed in the bookshop by the pier",
              s: 0
            },
            {
              t: ". "
            },
            {
              t: "Bought a tide table for the bay",
              s: 1
            },
            {
              t: "."
            }
          ],
          statements: [
            {
              kind: "event",
              text: "Rain kept you in the bookshop by the pier all morning."
            },
            {
              kind: "event",
              text: "You bought a tide table for the bay."
            }
          ]
        },
        {
          date: "04-05",
          said: "Oct 2",
          title: "Back for the cherry blossom",
          plan: true,
          original: [
            {
              t: "Want to "
            },
            {
              t: "go back to Seabright in early April",
              s: 0
            },
            {
              t: ", when "
            },
            {
              t: "the cherry trees by the lighthouse bloom",
              s: 1
            },
            {
              t: "."
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "Go back to Seabright in early April."
            },
            {
              kind: "view",
              text: "The cherry trees by the lighthouse bloom in early April."
            }
          ]
        }
      ],
      defaultEvent: 1,
      qa: {
        q: "What was that noodle place in Seabright with the great fish soup?",
        a: "Harbour Lane Noodles, in the old town. You found it on Sep 27, the first day of the trip, and said its fish soup was the best in years.",
        link: "Show the original",
        event: 1,
        statement: 1
      }
    },
    review: {
      title: "Looking back over\nthe past week",
      body: [
        "Each morning, it reviews the past seven days of conversations across tools and topics alongside journal entries and reading notes, looking for patterns invisible inside a single chat: recurring failures, unfinished plans and conflicting decisions.",
        "The host checks every finding against verbatim quotes and cross-session thresholds before deciding whether to notify me; the full trace of what it read and judged stays inspectable in the panel."
      ],
      chat: {
        avatar: "R",
        name: "Review",
        sub: "Every morning"
      },
      script: [
        {
          from: "bot",
          time: "21:00",
          title: "Unfinished",
          text: [
            "You planned to go back to Seabright in early April. The ferry booking you mentioned has not come up since."
          ],
          quotes: [
            [
              "“Want to go back to Seabright in early April.”",
              "Oct 2, journal"
            ]
          ],
          keyboard: "f1"
        },
        {
          from: "bot",
          time: "21:00",
          title: "Said two different things",
          text: [
            "On Monday you asked the course to slow down. On Thursday you asked it for two lessons a day."
          ],
          quotes: [
            [
              "“Let’s take it slower this week.”",
              "Mon, course"
            ],
            [
              "“Can we do two lessons a day?”",
              "Thu, course"
            ]
          ],
          keyboard: "f2"
        }
      ],
      keys: {
        f1: [
          [
            "remind",
            "Remind me in March"
          ],
          [
            "drop",
            "Dropped it"
          ]
        ],
        f2: [
          [
            "slow",
            "Keep it slow"
          ],
          [
            "two",
            "Two a day"
          ]
        ]
      },
      replies: {
        remind: "I’ll remind you on March 1 to book the ferry.",
        drop: "Removed from your plans. It won’t come up again.",
        slow: "The course stays at one lesson a day.",
        two: "From tomorrow the course sends two lessons a day."
      },
      side: {
        label: "What it reviews",
        rows: [
          [
            "Conversations",
            "The past seven days of chats across Telegram, terminal and coding tools."
          ],
          [
            "Journal and reading",
            "Chronicle records, daily feed digests and previously logged review items."
          ],
          [
            "Same week last year",
            "On Sundays, compares with records from the same week a year ago to surface changed views."
          ]
        ]
      }
    },
    widgets: {
      title: "Interactive diagrams\nright in the reply",
      body: [
        "For timelines, flows, maps or mechanisms that are hard to explain in text alone, the assistant writes web code that the host renders as an image in chat alongside an interactive link.",
        "Diagrams share the panel palette and primitives. Opening the page lets me drag controls to explore states, or draw a box to annotate and send revisions back to the original chat."
      ],
      chat: {
        avatar: "F",
        name: "Reading a forecast",
        sub: "Lesson 5, typhoon tracks"
      },
      script: [
        {
          from: "me",
          time: "20:31",
          text: [
            "What does the cone on a typhoon track map mean, the one that keeps getting wider? Does the typhoon get bigger?"
          ]
        },
        {
          from: "bot",
          time: "20:31",
          widget: true,
          text: [
            "That doesn’t mean the typhoon is getting bigger. The cone shows where its centre could go: the further ahead the forecast, the less certain it is, so the circles get bigger.",
            "By day three the circle already covers South Port, but the centre line runs to the east of it. So the typhoon could hit South Port directly or just brush past it; we have to wait until it’s closer to tell."
          ]
        }
      ],
      widget: {
        title: "Typhoon Haiou, next 72 hours",
        issued: "Issued 8 Nov, 20:00",
        place: "South Port",
        labels: [
          "Now",
          "24 h",
          "48 h",
          "72 h"
        ],
        legend: [
          "Where the centre could go",
          "Forecast track",
          "Track so far"
        ],
        open: "Open the interactive version",
        slider: "Hours from now",
        unit: "h",
        states: [
          "Right now the centre is out at sea, about {km} km from South Port.",
          "In a day the centre should be somewhere in this small circle, about {km} km from South Port.",
          "In two days the centre should be somewhere in this circle, about {km} km from South Port. The circle is twice the size of the 24-hour one, because the further ahead, the harder it is to say exactly where the typhoon will go.",
          "In three days South Port is inside the circle, but the centre line passes to the east. A direct hit and a near miss are both possible."
        ]
      },
      steps: {
        label: "How a diagram is made",
        rows: [
          [
            "Design brief",
            "States the takeaway, canvas and color meanings first, checking recent work to avoid repetition."
          ],
          [
            "Browser checks",
            "The host measures the rendered page in a real browser to catch overlap, clipping and low contrast."
          ],
          [
            "Independent review",
            "A model from the opposite family inspects the screenshot for layout, accuracy and copy; blocking issues must be fixed."
          ],
          [
            "Publish and annotate",
            "Only approved diagrams go to chat and the gallery, where I can interact or mark boxes for edits."
          ]
        ]
      }
    },
    built: {
      title: "How Pinejay\nis built",
      body: [
        "I set direction, design trade-offs and acceptance criteria; Claude Code and Codex handle coding, tests, verification and deployment.",
        "Every change starts as a tracked work item with explicit acceptance checks. Implementation and verification run in separate sessions, and changes merge only after all checks pass.",
        [
          "The public reference snapshot is available at ",
          {
            text: "pinejay-snapshot",
            href: "https://github.com/gegeji/pinejay-snapshot"
          },
          "."
        ]
      ],
      label: "Example: a weather digest update",
      demo: {
        id: "DEV-4f2a91c0",
        title: "The digest covers more than rain",
        quoteLabel: "Me: ",
        quote: "“Shouldn’t it mention haze, cold snaps and sun protection?”",
        acceptLabel: "Acceptance criteria",
        stages: [
          "Ask",
          "Register",
          "Design",
          "Implement",
          "Verify",
          "Ship",
          "Observe"
        ],
        conditions: [
          "On dry days it no longer says “No rain expected today”.",
          "Rain alerts missed by the morning digest should still fire during the day.",
          "Weather data read by the digest is accurate."
        ],
        states: {
          open: "Open",
          met: "Met",
          failed: "Failed"
        },
        who: {
          me: "me",
          cc: "Claude Code",
          cx: "Codex",
          sys: "the system"
        },
        statuses: [
          "Asked",
          "Registered",
          "Design picked",
          "Submitted",
          "Back to the author",
          "Fixed",
          "Verified",
          "Live",
          "Observing"
        ],
        logs: [
          "Asked in Telegram.",
          "Registered with three acceptance criteria.",
          "Picked the digest layout in Paper.",
          "Submitted changes with tests.",
          "Criterion 2 failed: rain missed by the digest was marked as already reported (inconsistent state). Sent back.",
          "Fixed and resubmitted.",
          "Another AI checked it: all three criteria met.",
          "Merged and deployed. Service checked.",
          "Next morning: the digest mentioned the cold and sun protection."
        ],
        steps: [
          {
            stage: 0,
            who: "me",
            time: "09:12",
            status: "Asked",
            log: {
              time: "09:12",
              who: "me",
              text: "Asked in Telegram."
            }
          },
          {
            stage: 1,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "09:13",
            status: "Registered",
            log: {
              time: "09:13",
              who: "cc",
              text: "Registered with three acceptance criteria."
            }
          },
          {
            stage: 2,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "me",
            time: "09:40",
            status: "Design picked",
            log: {
              time: "09:40",
              who: "me",
              text: "Picked the digest layout in Paper."
            }
          },
          {
            stage: 3,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "11:05",
            status: "Submitted",
            log: {
              time: "11:05",
              who: "cc",
              text: "Submitted changes with tests."
            }
          },
          {
            stage: 4,
            tone: "bad",
            cond: [
              "met",
              "failed",
              "met"
            ],
            who: "cx",
            time: "11:31",
            status: "Back to the author",
            log: {
              time: "11:31",
              who: "cx",
              text: "Criterion 2 failed: rain missed by the digest was marked as already reported (inconsistent state). Sent back."
            }
          },
          {
            stage: 3,
            cond: [
              "met",
              "open",
              "met"
            ],
            who: "cc",
            time: "12:02",
            status: "Fixed",
            log: {
              time: "12:02",
              who: "cc",
              text: "Fixed and resubmitted."
            }
          },
          {
            stage: 4,
            tone: "good",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cx",
            time: "12:20",
            status: "Verified",
            log: {
              time: "12:20",
              who: "cx",
              text: "Another AI checked it: all three criteria met."
            }
          },
          {
            stage: 5,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cc",
            time: "12:26",
            status: "Live",
            log: {
              time: "12:26",
              who: "cc",
              text: "Merged and deployed. Service checked."
            }
          },
          {
            stage: 6,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "sys",
            time: "07:30",
            status: "Observing",
            log: {
              time: "07:30",
              who: "sys",
              text: "Next morning: the digest mentioned the cold and sun protection."
            }
          }
        ]
      }
    }
  },
  "zh-CN": {
    htmlLang: "zh-CN",
    ui: {
      tagline: "Telegram 里的私人助手",
      tryPanel: "亲手试试",
      tryPanelSub: "演示模式，数据由浏览器本地生成",
      nav: {
        home: "首页",
        chronicle: "日记",
        review: "回顾",
        widgets: "交互式说明图",
        course: "课程",
        weather: "天气",
        built: "开发方式"
      },
      replay: "从头播放",
      pause: "暂停",
      play: "继续",
      step: (n, t) => `第 ${n} 步，共 ${t} 步`,
      close: "关闭",
      themeLabel: "外观",
      themes: {
        light: "浅色",
        dark: "深色",
        system: "自动"
      }
    },
    home: {
      title: "按自己习惯做的\n私人助手",
      body: [
        "Pinejay 是我为自己做的私人助手，平时主要在 Telegram 里用：随手记下当天的事、查问题、设提醒，也可以在网页控制面板里回看记录。",
        "聊天里提到的经历和想法会整理成可回查的日记，每天早上发天气早报，平时有气象预警或快下雨时提前提醒，还会定期回看近一周的对话，找出没收尾的事。"
      ],
      aside: "底层直接基于 Claude SDK 和 Codex SDK，开发时间主要花在具体功能上。",
      chat: {
        avatar: "P",
        name: "Pinejay",
        sub: "星期四"
      },
      by: {
        journal: "日记",
        review: "回顾",
        weather: "天气"
      },
      keys: [
        "好，提醒我",
        "不用"
      ],
      keyReplies: [
        "好，三月底提醒你订船票。",
        "好，不提醒了。"
      ],
      script: [
        {
          from: "me",
          time: "12:40",
          text: [
            "今天又去了海明镇，在码头边吃了烤鱼。想四月樱花开的时候再来一次。"
          ]
        },
        {
          from: "bot",
          by: "journal",
          time: "12:41",
          text: [
            "记下了。你上次来海明镇是 9 月 27 日，那次也说过想再来。三月底提醒你订船票？"
          ],
          keyboard: "remind"
        },
        {
          from: "bot",
          by: "review",
          time: "21:00",
          text: [
            "你周一说要把论文第 3 节发给导师，到今天还没发。明早 9 点提醒你？"
          ]
        },
        {
          from: "me",
          time: "21:02",
          text: [
            "改到 10 点吧，早上有组会。"
          ]
        },
        {
          from: "bot",
          by: "review",
          time: "21:02",
          text: [
            "好，明早 10 点提醒你发第 3 节。"
          ]
        },
        {
          from: "bot",
          by: "weather",
          time: "第二天 08:00",
          text: [
            "比昨天冷 6°，出门加件外套。"
          ]
        }
      ],
      timeline: [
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
          "08:00",
          "早上天气"
        ]
      ],
      featuresTitle: "主要功能",
      demo: "看演示",
      features: [
        [
          "chronicle",
          "日记",
          "把聊天里随手提到的经历和想法原样存下，拆成按人、地点和时间组织的记录，随时能回到原话。"
        ],
        [
          "review",
          "回顾",
          "每天把过去七天各处的对话和记录放在一起检查，找出反复出现的问题、没收尾的事和前后矛盾的决定。"
        ],
        [
          "widgets",
          "交互式说明图",
          "文字不易讲清的问题，直接在回答里生成一张图表或示意图，点开网页还能动手交互。"
        ],
        [
          "course",
          "课程",
          "把想学的主题和手头材料交给它，先定课程大纲再逐讲推进，Telegram 和网页端进度同步。"
        ],
        [
          "weather",
          "天气",
          "每天早晨发一份关注地点的天气早报，白天临近下雨或官方气象预警变化时再发提醒。"
        ]
      ],
      howTitle: "技术原理",
      how: [
        [
          "Pinejay 基于开源项目 ",
          {
            text: "NanoClaw",
            href: "https://github.com/qwibitai/nanoclaw"
          },
          " 开发，部署在我自己的服务器上。"
        ],
        "平时主要通过 Telegram 群的话题交互，也可以同步到微信或打开网页控制面板。每个话题由一个独立的助手负责。",
        "每个助手运行在各自的隔离容器里（Docker 或 Apple Container），只能读写自己的目录。API 密钥只留在主机侧，助手通过主机网关调用模型和工具，不直接接触凭据，也不会误改其他话题或宿主机的文件。"
      ],
      diagram: {
        you: [
          "",
          "我",
          "Telegram、微信、网页"
        ],
        host: [
          "一直运行在服务器上",
          "主机",
          "传递消息，保存记录，把说明图发布成网页，调度定时任务"
        ],
        records: [
          "由主机保存",
          "记录",
          "日记、课程计划、提醒，存在数据库里"
        ],
        model: [
          "Claude 或 Codex",
          "模型",
          "理解我说的话，写出回复"
        ],
        group: "每个助手在自己的隔离环境里工作",
        agents: [
          "课程助手",
          "天气助手",
          "日记助手"
        ],
        agentDesc: "只有自己的文件和笔记",
        arrows: {
          message: "发消息",
          toAgent: "交给该话题的助手",
          asks: "调用模型",
          returns: "返回结果",
          handsBack: "交回回复和说明图",
          reply: "回复，可带说明图",
          keeps: "保存"
        }
      }
    },
    course: {
      title: "用自己的材料\n上一门课",
      body: [
        "把想学的主题和手头资料发给它，先拟一份课程大纲，确认后再一讲一讲往下推进。Telegram 聊天和网页控制面板连的是同一堂课，随时能在网页上看课程地图和进度。",
        "每讲下方有「下一讲」「换个讲法」「举个例子」「练一下」四个按钮，也可以开启连续讲解；中途随时提问，答完后再回到主线继续。"
      ],
      chat: {
        avatar: "天",
        name: "看懂天气预报",
        sub: "第 3 讲：降水概率"
      },
      keys: {
        next: "懂了，下一讲",
        differently: "换个讲法",
        example: "举个例子",
        practice: "练一下"
      },
      script: [
        {
          from: "bot",
          time: "07:42",
          title: "第 3 讲：降水概率",
          text: [
            "40% 不是 40% 的地方会下雨，也不是 40% 的时间在下雨。意思是：和今天相似的日子里，大约 10 天有 4 天这里会下雨。"
          ],
          keyboard: "lesson"
        },
        {
          from: "me",
          time: "07:44",
          text: [
            "明天下午 3 点到 6 点在江边骑车，预报 40%，带雨衣吗？"
          ],
          side: true
        },
        {
          from: "bot",
          time: "07:44",
          text: [
            "40% 是全天的数。你骑车那三小时只有 10% 到 25%，雨在晚上 8 点后才来。带件薄雨衣就够了。"
          ],
          chart: "ride",
          after: [
            "回到第 3 讲。"
          ]
        }
      ],
      branches: {
        next: {
          from: "bot",
          time: "07:46",
          title: "第 4 讲：冷锋",
          text: [
            "冷锋是一团冷空气的前沿。它经过时，通常先下雨，后降温。下一讲解释原因。"
          ],
          advance: true
        },
        nextEnd: {
          from: "bot",
          time: "07:47",
          text: [
            "演示课程到这里结束。点「从头播放」可以重新开始。"
          ]
        },
        differently: {
          from: "bot",
          time: "07:45",
          text: [
            "找出过去 100 个预报和明天差不多的日子，其中大约 40 天这里下了雨。明天就是这样的一天。"
          ]
        },
        example: {
          from: "bot",
          time: "07:45",
          text: [
            "两个地方都是 40%。一个是下午 5 点过一场暴雨，另一个是一整天断断续续下毛毛雨。数字相同，下午的情况完全不同。"
          ]
        },
        practice: {
          from: "bot",
          time: "07:45",
          title: "练一下",
          text: [
            "预报全天 70%，但上午 9 点到 11 点只有 5%。你 9 点到 11 点要野餐，怎么办？"
          ],
          keyboard: "practice"
        }
      },
      practice: {
        options: [
          "取消",
          "照去，留意天色",
          "带把大伞"
        ],
        correct: 1,
        right: "对。70% 落在一天里别的时段，你那两个小时几乎不会下雨。",
        wrong: "全天 70% 在这里会误导你。9 点到 11 点只有 5%，野餐没问题。"
      },
      chart: {
        title: "明天逐时降水概率",
        left: "13 时",
        mid: "骑车 15–18 时",
        right: "20 时"
      },
      map: {
        label: "课程计划",
        lessons: [
          "云从哪里来",
          "气压与风",
          "降水概率",
          "冷锋",
          "台风路径图",
          "读一张完整预报"
        ],
        done: "学过",
        now: "正在讲",
        side: "中途问了 40% 降水概率是什么意思，已在这讲里解答。"
      }
    },
    weather: {
      title: "早报与气象预警",
      body: [
        "每天早晨，主机按固定门槛从预报里筛选出八类需要留意的天气变化：官方预警、降水、大幅降温或升温、空气质量、紫外线、大风和大雾，整理成一张表格卡片发出；没有异常的地点只留天气图标和气温。",
        "白天只在两种情况下再发消息：早报没有提到的降雨快要到来，或者关注地点及周边有官方气象预警发布、升级或解除。早报和预警还可以同步抄送一份到个人微信，网页面板里能看地图、48 小时逐小时预报和 7 日走势。"
      ],
      chat: {
        avatar: "晴",
        name: "天气",
        sub: "每天早上 8 点"
      },
      card: {
        date: "11/21",
        hours: "日间 08 至 18 时　夜间 18 至次日 08 时",
        places: [
          {
            name: "江北区",
            line: "比昨天冷 6°，早上出门加件外套",
            detail: "今天最高 14°，昨天最高 20°",
            icons: [
              "cloud",
              "cloud"
            ],
            day: [
              "日间 阴",
              "9 至 14°"
            ],
            night: [
              "夜间 阴",
              "6 至 9°"
            ]
          },
          {
            name: "东湖",
            line: "14 时至 20 时可能下雨，记得带伞",
            detail: "今天还有约 12 mm，概率最高 80%",
            icons: [
              "rain",
              "rain"
            ],
            day: [
              "日间 雨",
              "11 至 15°"
            ],
            night: [
              "夜间 雨",
              "9 至 11°"
            ]
          },
          {
            name: "南港",
            air: "优，今天最高 AQI 31",
            icons: [
              "sun",
              "moon"
            ],
            day: [
              "日间 晴",
              "13 至 19°"
            ],
            night: [
              "夜间 晴",
              "10 至 13°"
            ]
          }
        ]
      },
      script: [
        {
          from: "bot",
          time: "08:00",
          card: true,
          text: [
            [
              {
                b: "江北区"
              },
              "：比昨天冷 6°，早上出门加件外套"
            ],
            [
              {
                b: "东湖"
              },
              "：14 时至 20 时可能下雨，记得带伞"
            ]
          ]
        },
        {
          from: "bot",
          time: "13:52",
          text: [
            [
              {
                b: "江边"
              },
              "：预报 16 时至 18 时可能下雨"
            ],
            "这段时间约 6 mm，概率最高 70%。"
          ]
        }
      ],
      rules: {
        label: "什么时候发消息",
        rows: [
          [
            "08:00",
            "每日早报",
            "由主机程序按门槛筛选八类异常天气，小模型只负责整理文字并核对数字；失败时自动回退为纯文本。"
          ],
          [
            "13:52",
            "下雨提醒",
            "白天每 30 分钟检查未来 3 小时降雨，达到雨量和概率门槛且早报未提及时发送；23 时至次日早报前不发送。"
          ],
          [
            "随时",
            "官方预警",
            "本地预警覆盖全部等级，周边邻近区域首次只报橙色和红色，之后跟踪升级和解除；同一状态不重复发送。"
          ]
        ]
      }
    },
    chronicle: {
      title: "把聊天里的事\n记成日记",
      body: [
        "聊天里随手提到的人、地点和经历，系统会先原样保存原话，再在后台拆成单条记录，归到对应的人物、地点和事件下。",
        "以后再问起某个人、某个地方或某段经历，回答里的每条记录都能点开回到当时的原话；后来改口或纠错时，新旧说法按采信等级并存，不会覆盖原有记录。"
      ],
      steps: {
        said: (d) => `${d}，在聊天里说的`,
        statements: (n) => `${n} 条记录`,
        timeline: "时间线",
        asked: "几个月后再问"
      },
      hint: "点一条记录，看它出自原话里的哪几个字。点时间线上的事件可以打开它。",
      kinds: {
        event: "发生",
        view: "看法",
        plan: "计划"
      },
      planLabel: "计划",
      events: [
        {
          date: "09-14",
          said: "9 月 14 日",
          title: "计划去海明镇过周末",
          plan: true,
          original: [
            {
              t: "想"
            },
            {
              t: "找个周末去海明镇，在灯塔附近住两晚",
              s: 0
            },
            {
              t: "。"
            },
            {
              t: "船票周一开售",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "找个周末去海明镇，在灯塔附近住两晚。"
            },
            {
              kind: "event",
              text: "去海明镇的船票周一开售。"
            }
          ]
        },
        {
          date: "09-27",
          said: "9 月 27 日",
          title: "海明镇，第一天",
          original: [
            {
              t: "坐"
            },
            {
              t: "8:10 的船到了海明镇",
              s: 0
            },
            {
              t: "。在老城"
            },
            {
              t: "找到一家小面馆，叫港巷面馆",
              s: 1
            },
            {
              t: "，"
            },
            {
              t: "鱼汤是这几年喝过最好的",
              s: 2
            },
            {
              t: "。傍晚"
            },
            {
              t: "走到灯塔看日落",
              s: 3
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "event",
              text: "你坐 8:10 的船到了海明镇。"
            },
            {
              kind: "event",
              text: "你在老城找到港巷面馆。"
            },
            {
              kind: "view",
              text: "你觉得那里的鱼汤是这几年喝过最好的。"
            },
            {
              kind: "event",
              text: "你傍晚走到灯塔看日落。"
            }
          ]
        },
        {
          date: "09-28",
          said: "9 月 28 日",
          title: "海明镇，第二天",
          original: [
            {
              t: "上午一直下雨，"
            },
            {
              t: "就待在码头边的书店",
              s: 0
            },
            {
              t: "。"
            },
            {
              t: "买了一张海湾的潮汐表",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "event",
              text: "上午下雨，你待在码头边的书店。"
            },
            {
              kind: "event",
              text: "你买了一张海湾的潮汐表。"
            }
          ]
        },
        {
          date: "04-05",
          said: "10 月 2 日",
          title: "樱花开时再去",
          plan: true,
          original: [
            {
              t: "想"
            },
            {
              t: "四月初再去一次海明镇",
              s: 0
            },
            {
              t: "，那时"
            },
            {
              t: "灯塔边的樱花正开",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "四月初再去一次海明镇。"
            },
            {
              kind: "view",
              text: "灯塔边的樱花四月初开。"
            }
          ]
        }
      ],
      defaultEvent: 1,
      qa: {
        q: "海明镇那家鱼汤很好喝的面馆叫什么？",
        a: "港巷面馆，在老城。是 9 月 27 日旅行第一天找到的，你说那里的鱼汤是这几年喝过最好的。",
        link: "查看原句",
        event: 1,
        statement: 1
      }
    },
    review: {
      title: "定期回看近七天",
      body: [
        "每天上午，系统把过去七天里不同工具和话题的对话、日记以及读过的文章放在一起检查，专门找单个对话里看不出的问题：反复出现的故障、开了头没做完的事，或者前后矛盾的决定。",
        "每条发现都会先由主机核对原话引文和跨会话条件，再决定是否发消息提醒；整次检查读取了什么、怎么判断，都会留在面板里供回查。"
      ],
      chat: {
        avatar: "回",
        name: "回顾",
        sub: "每天上午"
      },
      script: [
        {
          from: "bot",
          time: "21:00",
          title: "没做完",
          text: [
            "你打算四月初再去海明镇，但之后再没提过订船票。"
          ],
          quotes: [
            [
              "“想四月初再去一次海明镇。”",
              "10 月 2 日，日记"
            ]
          ],
          keyboard: "f1"
        },
        {
          from: "bot",
          time: "21:00",
          title: "前后说法不一致",
          text: [
            "周一你让课程放慢，周四又要每天上两讲。"
          ],
          quotes: [
            [
              "“这周慢一点吧。”",
              "周一，课程"
            ],
            [
              "“能不能一天上两讲？”",
              "周四，课程"
            ]
          ],
          keyboard: "f2"
        }
      ],
      keys: {
        f1: [
          [
            "remind",
            "三月提醒我"
          ],
          [
            "drop",
            "不去了"
          ]
        ],
        f2: [
          [
            "slow",
            "保持慢节奏"
          ],
          [
            "two",
            "一天两讲"
          ]
        ]
      },
      replies: {
        remind: "3 月 1 日提醒你订船票。",
        drop: "已从计划里去掉，之后不再提。",
        slow: "课程保持每天一讲。",
        two: "从明天起，课程每天发两讲。"
      },
      side: {
        label: "回看哪些材料",
        rows: [
          [
            "多处对话",
            "过去七天在 Telegram、终端和编程工具里留下的对话记录。"
          ],
          [
            "日记与阅读",
            "Chronicle 里的记录、每日订阅文章和此前标记过的回顾记录。"
          ],
          [
            "往年同期",
            "每周日对照去年同一周的记录，列出后来变化过的想法。"
          ]
        ]
      }
    },
    widgets: {
      title: "回答里直接带交互图",
      body: [
        "遇到时间线、流程、地图或原理这类文字不易讲清的问题，助手会直接生成一段网页代码，由主机渲染成图片发回聊天，同时附上可交互的网页链接。",
        "图片沿用面板的配色和基础组件，点开网页可以拖动控件查看变化，也可以在画面上框选批注，发回原对话继续修改。"
      ],
      chat: {
        avatar: "天",
        name: "看懂天气预报",
        sub: "第 5 讲：台风路径图"
      },
      script: [
        {
          from: "me",
          time: "20:31",
          text: [
            "台风路径图上那个越画越宽的锥形是什么意思？是说台风会越变越大吗？"
          ]
        },
        {
          from: "bot",
          time: "20:31",
          widget: true,
          text: [
            "不是台风变大的意思。锥形画的是台风中心可能经过的范围：预报越往后越说不准，所以圈越画越大。",
            "三天后的圈已经把南港包进去了，但中心线在南港东边。所以台风正面经过和擦过去南港都有可能，要等离得更近再看。"
          ]
        }
      ],
      widget: {
        title: "台风「海鸥」未来 72 小时",
        issued: "11 月 8 日 20 时发布",
        place: "南港",
        labels: [
          "现在",
          "24 小时",
          "48 小时",
          "72 小时"
        ],
        legend: [
          "中心可能经过的范围",
          "预报路径",
          "走过的路"
        ],
        open: "打开交互版",
        slider: "从现在起的小时数",
        unit: "小时",
        states: [
          "现在中心在海上，离南港约 {km} 公里。",
          "一天后，中心大概在这个小圈里，离南港约 {km} 公里。",
          "两天后，中心大概在这个圈里的某个位置，离南港约 {km} 公里。圈比 24 小时那个大了一倍，表示越往后越说不准台风精确的走向。",
          "三天后，南港已经在圈里，但中心线在东边。正面经过和擦过去都有可能。"
        ]
      },
      steps: {
        label: "一张图怎么生成",
        rows: [
          [
            "先出方案",
            "画图前先写明结论、画幅和颜色含义，并对照近期作品避免雷同。"
          ],
          [
            "程序检查",
            "主机在浏览器里实测渲染结果，拦截文字重叠、压线、裁切和对比度不足。"
          ],
          [
            "独立评审",
            "交给另一家模型看截图，检查版面、信息准确度和文字，发现阻断问题必须修改。"
          ],
          [
            "发布与批注",
            "通过后才发到聊天和图库，点开网页既能交互，也能框选位置提修改意见。"
          ]
        ]
      }
    },
    built: {
      title: "Pinejay\n是怎么开发的",
      body: [
        "我负责定方向、做设计取舍和验收标准，具体的写代码、跑测试、复核和部署交给 Claude Code 和 Codex 完成。",
        "每个改动先登记成开发事项并写明验收条件。写代码和验收分由不同会话完成，核对改动和证据后，全部条件通过才合入上线。",
        [
          "参考实现源码可通过 ",
          {
            text: "pinejay-snapshot",
            href: "https://github.com/gegeji/pinejay-snapshot"
          },
          " 访问。"
        ]
      ],
      label: "举例：一次天气早报的改动",
      demo: {
        id: "DEV-4f2a91c0",
        title: "早报不只讲下雨",
        quoteLabel: "我：",
        quote: "“雾霾、降温、防晒这些都不写吗？”",
        acceptLabel: "验收标准",
        stages: [
          "提出",
          "登记",
          "设计",
          "实现",
          "验收",
          "上线",
          "观察"
        ],
        conditions: [
          "没雨的日子不再写“今天预计没有雨”。",
          "早报没写到的“雨天注意”信息，白天应该照样提醒。",
          "早报读取的天气数据准确。"
        ],
        states: {
          open: "待验",
          met: "通过",
          failed: "未通过"
        },
        who: {
          me: "我",
          cc: "Claude Code",
          cx: "Codex",
          sys: "系统"
        },
        statuses: [
          "已提出",
          "已登记",
          "已选定设计",
          "已提交",
          "退回作者",
          "已修复",
          "验收通过",
          "已上线",
          "观察中"
        ],
        logs: [
          "在 Telegram 里提出。",
          "登记，写了三条验收条件。",
          "在 Paper 里选定早报样式。",
          "提交改动并附上测试。",
          "第 2 条没通过：早报没写的“雨天注意”也被当成写过了，状态不一致，退回。",
          "改好后重新提交。",
          "另一个 AI 检查，三条都通过。",
          "合入并上线，检查了服务。",
          "第二天早上：早报写了降温和防晒。"
        ],
        steps: [
          {
            stage: 0,
            who: "me",
            time: "09:12",
            status: "已提出",
            log: {
              time: "09:12",
              who: "me",
              text: "在 Telegram 里提出。"
            }
          },
          {
            stage: 1,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "09:13",
            status: "已登记",
            log: {
              time: "09:13",
              who: "cc",
              text: "登记，写了三条验收条件。"
            }
          },
          {
            stage: 2,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "me",
            time: "09:40",
            status: "已选定设计",
            log: {
              time: "09:40",
              who: "me",
              text: "在 Paper 里选定早报样式。"
            }
          },
          {
            stage: 3,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "11:05",
            status: "已提交",
            log: {
              time: "11:05",
              who: "cc",
              text: "提交改动并附上测试。"
            }
          },
          {
            stage: 4,
            tone: "bad",
            cond: [
              "met",
              "failed",
              "met"
            ],
            who: "cx",
            time: "11:31",
            status: "退回作者",
            log: {
              time: "11:31",
              who: "cx",
              text: "第 2 条没通过：早报没写的“雨天注意”也被当成写过了，状态不一致，退回。"
            }
          },
          {
            stage: 3,
            cond: [
              "met",
              "open",
              "met"
            ],
            who: "cc",
            time: "12:02",
            status: "已修复",
            log: {
              time: "12:02",
              who: "cc",
              text: "改好后重新提交。"
            }
          },
          {
            stage: 4,
            tone: "good",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cx",
            time: "12:20",
            status: "验收通过",
            log: {
              time: "12:20",
              who: "cx",
              text: "另一个 AI 检查，三条都通过。"
            }
          },
          {
            stage: 5,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cc",
            time: "12:26",
            status: "已上线",
            log: {
              time: "12:26",
              who: "cc",
              text: "合入并上线，检查了服务。"
            }
          },
          {
            stage: 6,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "sys",
            time: "07:30",
            status: "观察中",
            log: {
              time: "07:30",
              who: "sys",
              text: "第二天早上：早报写了降温和防晒。"
            }
          }
        ]
      }
    }
  },
  "zh-HK": {
    htmlLang: "zh-HK",
    ui: {
      tagline: "Telegram 裡的私人助理",
      tryPanel: "親手試試",
      tryPanelSub: "示範模式，資料由瀏覽器本地生成",
      nav: {
        home: "首頁",
        chronicle: "日記",
        review: "回顧",
        widgets: "互動說明圖",
        course: "課程",
        weather: "天氣",
        built: "開發方式"
      },
      replay: "從頭播放",
      pause: "暫停",
      play: "繼續",
      step: (n, t) => `第 ${n} 步，共 ${t} 步`,
      close: "關閉",
      themeLabel: "外觀",
      themes: {
        light: "淺色",
        dark: "深色",
        system: "自動"
      }
    },
    home: {
      title: "按自己習慣做的\n私人助手",
      body: [
        "Pinejay 是我為自己做的私人助手，平時主要在 Telegram 裡用：隨手記下當天的事、查問題、設提醒，也可以在網頁控制面板裡回看記錄。",
        "聊天裡提到的經歷和想法會整理成可回查的日記，每天早上發天氣早報，平時有氣象預警或快下雨時提前提醒，還會定期回看近一週的對話，找出沒收尾的事。"
      ],
      aside: "底層直接基於 Claude SDK 和 Codex SDK，開發時間主要花在具體功能上。",
      chat: {
        avatar: "P",
        name: "Pinejay",
        sub: "星期四"
      },
      by: {
        journal: "日記",
        review: "回顧",
        weather: "天氣"
      },
      keys: [
        "好，提醒我",
        "不用"
      ],
      keyReplies: [
        "好，三月底提醒你訂船票。",
        "好，不提醒了。"
      ],
      script: [
        {
          from: "me",
          time: "12:40",
          text: [
            "今天又去了海明鎮，在碼頭邊吃了烤魚。想四月櫻花開的時候再來一次。"
          ]
        },
        {
          from: "bot",
          by: "journal",
          time: "12:41",
          text: [
            "記下了。你上次來海明鎮是 9 月 27 日，那次也說過想再來。三月底提醒你訂船票？"
          ],
          keyboard: "remind"
        },
        {
          from: "bot",
          by: "review",
          time: "21:00",
          text: [
            "你星期一說要把論文第 3 節發給導師，到今天還沒發。明早 9 時提醒你？"
          ]
        },
        {
          from: "me",
          time: "21:02",
          text: [
            "改到 10 時吧，早上要開組會。"
          ]
        },
        {
          from: "bot",
          by: "review",
          time: "21:02",
          text: [
            "好，明早 10 時提醒你發第 3 節。"
          ]
        },
        {
          from: "bot",
          by: "weather",
          time: "翌日 08:00",
          text: [
            "比昨天冷 6°，出門加件外套。"
          ]
        }
      ],
      timeline: [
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
          "08:00",
          "早上天氣"
        ]
      ],
      featuresTitle: "主要功能",
      demo: "看演示",
      features: [
        [
          "chronicle",
          "日記",
          "把聊天裡隨手提到的經歷和想法原樣存下，拆成按人、地點和時間組織的記錄，隨時能回到原話。"
        ],
        [
          "review",
          "回顧",
          "每天把過去七天各處的對話和記錄放在一起檢查，找出反覆出現的問題、沒收尾的事和前後矛盾的決定。"
        ],
        [
          "widgets",
          "互動說明圖",
          "文字不易講清的問題，直接在回答裡生成一張圖表或示意圖，點開網頁還能動手互動。"
        ],
        [
          "course",
          "課程",
          "把想學的主題和手頭材料交給它，先定課程大綱再逐講推進，Telegram 和網頁端進度同步。"
        ],
        [
          "weather",
          "天氣",
          "每天早晨發一份關注地點的天氣早報，白天臨近下雨或官方氣象預警變化時再發提醒。"
        ]
      ],
      howTitle: "技術原理",
      how: [
        [
          "Pinejay 基於開源項目 ",
          {
            text: "NanoClaw",
            href: "https://github.com/qwibitai/nanoclaw"
          },
          " 開發，部署在我自己的伺服器上。"
        ],
        "平時主要透過 Telegram 群的話題互動，也可以同步到微信或打開網頁控制面板。每個話題由一個獨立的助手負責。",
        "每個助手運行在各自的隔離容器裡（Docker 或 Apple Container），只能讀寫自己的目錄。API 金鑰只留在主機側，助手透過主機閘道呼叫模型和工具，不直接接觸憑據，也不會誤改其他話題或宿主機的檔案。"
      ],
      diagram: {
        you: [
          "",
          "我",
          "Telegram、微信、網頁"
        ],
        host: [
          "一直在伺服器上運行",
          "主機",
          "傳遞訊息，保存紀錄，把說明圖發布成網頁，排程定時任務"
        ],
        records: [
          "由主機保存",
          "紀錄",
          "日記、課程計劃、提醒，存在資料庫裡"
        ],
        model: [
          "Claude 或 Codex",
          "模型",
          "理解我說的話，寫出回覆"
        ],
        group: "每個助理在自己的隔離環境裡工作",
        agents: [
          "課程助理",
          "天氣助理",
          "日記助理"
        ],
        agentDesc: "只有自己的檔案和筆記",
        arrows: {
          message: "發訊息",
          toAgent: "交給該話題的助理",
          asks: "呼叫模型",
          returns: "返回結果",
          handsBack: "交回回覆和說明圖",
          reply: "回覆，可附說明圖",
          keeps: "保存"
        }
      }
    },
    course: {
      title: "用自己的材料\n上一門課",
      body: [
        "把想學的主題和手頭資料發給它，先擬一份課程大綱，確認後再一講一講往下推進。Telegram 聊天和網頁控制面板連的是同一堂課，隨時能在網頁上看課程地圖和進度。",
        "每講下方有「下一講」「換個講法」「舉個例子」「練一下」四個按鈕，也可以開啟連續講解；中途隨時提問，答完後再回到主線繼續。"
      ],
      chat: {
        avatar: "天",
        name: "看懂天氣預報",
        sub: "第 3 課：降雨概率"
      },
      keys: {
        next: "明白了，下一課",
        differently: "換個講法",
        example: "舉個例子",
        practice: "做練習"
      },
      script: [
        {
          from: "bot",
          time: "07:42",
          title: "第 3 課：降雨概率",
          text: [
            "40% 不是指 40% 的地區會下雨，也不是指 40% 的時間在下雨，而是在與今天相似的日子中，大約每 10 天有 4 天這裏會下雨。"
          ],
          keyboard: "lesson"
        },
        {
          from: "me",
          time: "07:44",
          text: [
            "明天下午 3 時至 6 時在海濱踏單車，預報說 40%，需要帶雨衣嗎？"
          ],
          side: true
        },
        {
          from: "bot",
          time: "07:44",
          text: [
            "40% 是全日的數字。你踏單車那三小時只有 10% 至 25%，雨要到晚上 8 時後才來。帶一件輕便雨衣就足夠。"
          ],
          chart: "ride",
          after: [
            "回到第 3 課。"
          ]
        }
      ],
      branches: {
        next: {
          from: "bot",
          time: "07:46",
          title: "第 4 課：冷鋒",
          text: [
            "冷鋒是冷空氣團的前緣。冷鋒經過時，通常先下雨，然後才降溫。下一課會解釋原因。"
          ],
          advance: true
        },
        nextEnd: {
          from: "bot",
          time: "07:47",
          text: [
            "示範課程到此為止。按「從頭播放」可重新開始。"
          ]
        },
        differently: {
          from: "bot",
          time: "07:45",
          text: [
            "找出過去 100 個預報與明天相近的日子，其中約 40 天這裏下了雨。明天就是這樣的一天。"
          ]
        },
        example: {
          from: "bot",
          time: "07:45",
          text: [
            "兩個地方都是 40%。一個在下午 5 時下一場大雨，另一個整天斷斷續續下毛毛雨。數字相同，下午的情況卻截然不同。"
          ]
        },
        practice: {
          from: "bot",
          time: "07:45",
          title: "練習",
          text: [
            "預報全日 70%，但上午 9 時至 11 時只有 5%。你上午 9 時至 11 時要去野餐，應該怎樣做？"
          ],
          keyboard: "practice"
        }
      },
      practice: {
        options: [
          "取消",
          "照去，留意天色",
          "帶一把大雨傘"
        ],
        correct: 1,
        right: "答對了。70% 屬於一天中的其他時段，你那兩小時幾乎不會下雨。",
        wrong: "全日 70% 在這裏容易誤導。9 時至 11 時只有 5%，野餐不成問題。"
      },
      chart: {
        title: "明天每小時降雨概率",
        left: "13 時",
        mid: "踏單車 15–18 時",
        right: "20 時"
      },
      map: {
        label: "課程計劃",
        lessons: [
          "雲從何而來",
          "氣壓與風",
          "降雨概率",
          "冷鋒",
          "颱風路徑圖",
          "讀懂一份完整預報"
        ],
        done: "已完成",
        now: "進行中",
        side: "中途問了 40% 降雨概率是甚麼意思，已在這課裡解答。"
      }
    },
    weather: {
      title: "早報與氣象預警",
      body: [
        "每天早晨，主機按固定門檻從預報裡篩選出八類需要留意的氣象變化：官方預警、降水、大幅降溫或升溫、空氣質素、紫外線、大風和大霧，整理成一張表格卡片發出；沒有異常的地點只留天氣圖示和氣溫。",
        "白天只在兩種情況下再發訊息：早報沒有提到的降雨快要到來，或者關注地點及周邊有官方氣象預警發布、升級或解除。早報和預警還可以同步抄送一份到個人微信，網頁控制面板裡能看地圖、48 小時逐小時預報和 7 日走勢。"
      ],
      chat: {
        avatar: "晴",
        name: "天氣",
        sub: "每天早上 8 時"
      },
      card: {
        date: "11/21",
        hours: "日間 08 至 18 時　夜間 18 至翌日 08 時",
        places: [
          {
            name: "江北區",
            line: "比昨天冷 6°，早上出門加件外套",
            detail: "今天最高 14°，昨天最高 20°",
            icons: [
              "cloud",
              "cloud"
            ],
            day: [
              "日間 陰",
              "9 至 14°"
            ],
            night: [
              "夜間 陰",
              "6 至 9°"
            ]
          },
          {
            name: "東湖",
            line: "14 時至 20 時可能下雨，記得帶傘",
            detail: "今天還有約 12 mm，概率最高 80%",
            icons: [
              "rain",
              "rain"
            ],
            day: [
              "日間 雨",
              "11 至 15°"
            ],
            night: [
              "夜間 雨",
              "9 至 11°"
            ]
          },
          {
            name: "南港",
            air: "良好，今天最高 AQI 31",
            icons: [
              "sun",
              "moon"
            ],
            day: [
              "日間 晴",
              "13 至 19°"
            ],
            night: [
              "夜間 晴",
              "10 至 13°"
            ]
          }
        ]
      },
      script: [
        {
          from: "bot",
          time: "08:00",
          card: true,
          text: [
            [
              {
                b: "江北區"
              },
              "：比昨天冷 6°，早上出門加件外套"
            ],
            [
              {
                b: "東湖"
              },
              "：14 時至 20 時可能下雨，記得帶傘"
            ]
          ]
        },
        {
          from: "bot",
          time: "13:52",
          text: [
            [
              {
                b: "海濱"
              },
              "：預報 16 時至 18 時可能下雨"
            ],
            "這段時間約 6 mm，概率最高 70%。"
          ]
        }
      ],
      rules: {
        label: "甚麼時候發訊息",
        rows: [
          [
            "08:00",
            "每日早報",
            "由主機程式按門檻篩選八類異常天氣，小模型只負責整理文字並核對數字；失敗時自動回退為純文字。"
          ],
          [
            "13:52",
            "下雨提醒",
            "白天每 30 分鐘檢查未來 3 小時降雨，達到雨量和概率門檻且早報未提及時發送；23 時至次日早報前不發送。"
          ],
          [
            "隨時",
            "官方預警",
            "本地預警覆蓋全部等級，周邊鄰近區域首次只報橙色和紅色，之後跟蹤升級和解除；同一狀態不重複發送。"
          ]
        ]
      }
    },
    chronicle: {
      title: "把聊天裡的事\n記成日記",
      body: [
        "聊天裡隨手提到的人、地點和經歷，系統會先原樣保存原話，再在後台拆成單條記錄，歸到對應的人物、地點和事件下。",
        "以後再問起某個人、某個地方或某段經歷，回答裡的每條記錄都能點開回到當時的原話；後來改口或糾錯時，新舊說法按採信等級並存，不會覆蓋原有記錄。"
      ],
      steps: {
        said: (d) => `${d}，在聊天中提到`,
        statements: (n) => `${n} 條紀錄`,
        timeline: "時間線",
        asked: "數個月後再問"
      },
      hint: "按一條紀錄，查看它出自原話中的哪幾個字。按時間線上的事件即可打開。",
      kinds: {
        event: "發生",
        view: "看法",
        plan: "計劃"
      },
      planLabel: "計劃",
      events: [
        {
          date: "09-14",
          said: "9 月 14 日",
          title: "計劃到海明鎮度週末",
          plan: true,
          original: [
            {
              t: "想"
            },
            {
              t: "找個週末到海明鎮，在燈塔附近住兩晚",
              s: 0
            },
            {
              t: "。"
            },
            {
              t: "船票星期一開售",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "找個週末到海明鎮，在燈塔附近住兩晚。"
            },
            {
              kind: "event",
              text: "往海明鎮的船票星期一開售。"
            }
          ]
        },
        {
          date: "09-27",
          said: "9 月 27 日",
          title: "海明鎮，第一天",
          original: [
            {
              t: "乘"
            },
            {
              t: "8:10 的船到了海明鎮",
              s: 0
            },
            {
              t: "。在舊城"
            },
            {
              t: "找到一家小麵館，名叫港巷麵館",
              s: 1
            },
            {
              t: "，"
            },
            {
              t: "魚湯是這幾年喝過最好的",
              s: 2
            },
            {
              t: "。傍晚"
            },
            {
              t: "走到燈塔看日落",
              s: 3
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "event",
              text: "你乘 8:10 的船到了海明鎮。"
            },
            {
              kind: "event",
              text: "你在舊城找到港巷麵館。"
            },
            {
              kind: "view",
              text: "你認為那裏的魚湯是這幾年喝過最好的。"
            },
            {
              kind: "event",
              text: "你傍晚走到燈塔看日落。"
            }
          ]
        },
        {
          date: "09-28",
          said: "9 月 28 日",
          title: "海明鎮，第二天",
          original: [
            {
              t: "上午一直下雨，"
            },
            {
              t: "於是留在碼頭旁的書店",
              s: 0
            },
            {
              t: "。"
            },
            {
              t: "買了一張海灣的潮汐表",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "event",
              text: "上午下雨，你留在碼頭旁的書店。"
            },
            {
              kind: "event",
              text: "你買了一張海灣的潮汐表。"
            }
          ]
        },
        {
          date: "04-05",
          said: "10 月 2 日",
          title: "櫻花開時再去",
          plan: true,
          original: [
            {
              t: "想在"
            },
            {
              t: "四月初再到海明鎮一次",
              s: 0
            },
            {
              t: "，那時"
            },
            {
              t: "燈塔旁的櫻花正盛開",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "四月初再到海明鎮一次。"
            },
            {
              kind: "view",
              text: "燈塔旁的櫻花在四月初盛開。"
            }
          ]
        }
      ],
      defaultEvent: 1,
      qa: {
        q: "海明鎮那家魚湯很好喝的麵館叫甚麼？",
        a: "港巷麵館，位於舊城。這是你在 9 月 27 日旅程第一天找到的，你說那裏的魚湯是這幾年喝過最好的。",
        link: "查看原句",
        event: 1,
        statement: 1
      }
    },
    review: {
      title: "定期回看近七天",
      body: [
        "每天上午，系統把過去七天裡不同工具和話題的對話、日記以及讀過的文章放在一起檢查，專門找單個對話裡看不出的問題：反覆出現的故障、開了頭沒做完的事，或者前後矛盾的決定。",
        "每條發現都會先由主機核對原話引文和跨會話條件，再決定是否發訊息提醒；整次檢查讀取了甚麼、怎麼判斷，都會留在面板裡供回查。"
      ],
      chat: {
        avatar: "回",
        name: "回顧",
        sub: "每天上午"
      },
      script: [
        {
          from: "bot",
          time: "21:00",
          title: "未完成",
          text: [
            "你計劃四月初再到海明鎮，但之後沒有再提及訂船票。"
          ],
          quotes: [
            [
              "「想在四月初再到海明鎮一次。」",
              "10 月 2 日，日記"
            ]
          ],
          keyboard: "f1"
        },
        {
          from: "bot",
          time: "21:00",
          title: "前後說法不一致",
          text: [
            "星期一你要求課程放慢，星期四又要求每天上兩課。"
          ],
          quotes: [
            [
              "「這星期放慢一點吧。」",
              "星期一，課程"
            ],
            [
              "「可以每天上兩課嗎？」",
              "星期四，課程"
            ]
          ],
          keyboard: "f2"
        }
      ],
      keys: {
        f1: [
          [
            "remind",
            "三月提醒我"
          ],
          [
            "drop",
            "不去了"
          ]
        ],
        f2: [
          [
            "slow",
            "保持慢節奏"
          ],
          [
            "two",
            "每天兩課"
          ]
        ]
      },
      replies: {
        remind: "3 月 1 日會提醒你訂船票。",
        drop: "已從計劃中刪除，之後不會再提。",
        slow: "課程維持每天一課。",
        two: "由明天起，課程每天發送兩課。"
      },
      side: {
        label: "回看哪些材料",
        rows: [
          [
            "多處對話",
            "過去七天在 Telegram、終端和編程工具裡留下的對話記錄。"
          ],
          [
            "日記與閱讀",
            "Chronicle 裡的記錄、每日訂閱文章和此前標記過的回顧記錄。"
          ],
          [
            "往年同期",
            "每週日對照去年同一週的記錄，列出後來變化過的想法。"
          ]
        ]
      }
    },
    widgets: {
      title: "回答裡直接帶互動圖",
      body: [
        "遇到時間線、流程、地圖或原理這類文字不易講清的問題，助手會直接生成一段網頁程式碼，由主機渲染成圖片發回聊天，同時附上可互動的網頁連結。",
        "圖片沿用面板的配色和基礎組件，點開網頁可以拖動控制項查看變化，也可以在畫面上框選批註，發回原對話繼續修改。"
      ],
      chat: {
        avatar: "天",
        name: "看懂天氣預報",
        sub: "第 5 課：颱風路徑圖"
      },
      script: [
        {
          from: "me",
          time: "20:31",
          text: [
            "颱風路徑圖上那個越畫越闊的錐形是甚麼意思？是說颱風會越變越大嗎？"
          ]
        },
        {
          from: "bot",
          time: "20:31",
          widget: true,
          text: [
            "不是颱風變大的意思。錐形畫的是颱風中心可能經過的範圍：預報越往後越說不準，所以圈越畫越大。",
            "三天後的圈已經把南港包進去了，但中心線在南港東邊。所以颱風正面吹襲和擦過南港都有可能，要等距離更近再看。"
          ]
        }
      ],
      widget: {
        title: "颱風「海鷗」未來 72 小時",
        issued: "11 月 8 日 20 時發布",
        place: "南港",
        labels: [
          "現在",
          "24 小時",
          "48 小時",
          "72 小時"
        ],
        legend: [
          "中心可能經過的範圍",
          "預報路徑",
          "走過的路"
        ],
        open: "打開互動版",
        slider: "從現在起的小時數",
        unit: "小時",
        states: [
          "現在中心在海上，離南港約 {km} 公里。",
          "一天後，中心大概在這個小圈裡，離南港約 {km} 公里。",
          "兩天後，中心大概在這個圈裡的某個位置，離南港約 {km} 公里。圈比 24 小時那個大了一倍，表示越往後越說不準颱風準確的走向。",
          "三天後，南港已經在圈裡，但中心線在東邊。正面吹襲和擦過都有可能。"
        ]
      },
      steps: {
        label: "一張圖怎麼生成",
        rows: [
          [
            "先出方案",
            "畫圖前先寫明結論、畫幅和顏色含義，並對照近期作品避免雷同。"
          ],
          [
            "程式檢查",
            "主機在瀏覽器裡實測渲染結果，攔截文字重疊、壓線、裁切和對比度不足。"
          ],
          [
            "獨立評審",
            "交給另一家模型看截圖，檢查版面、資訊準確度和文字，發現阻斷問題必須修改。"
          ],
          [
            "發布與批註",
            "通過後才發到聊天和圖庫，點開網頁既能互動，也能框選位置提修改意見。"
          ]
        ]
      }
    },
    built: {
      title: "Pinejay\n是怎麼開發的",
      body: [
        "我負責定方向、做設計取捨和驗收標準，具體的寫程式碼、跑測試、覆核和部署交給 Claude Code 和 Codex 完成。",
        "每個改動先登記成開發事項並寫明驗收條件。寫程式碼和驗收分由不同會話完成，核對改動和證據後，全部條件通過才合入上線。",
        [
          "參考實現原始碼可透過 ",
          {
            text: "pinejay-snapshot",
            href: "https://github.com/gegeji/pinejay-snapshot"
          },
          " 存取。"
        ]
      ],
      label: "舉例：一次天氣早報的改動",
      demo: {
        id: "DEV-4f2a91c0",
        title: "早報不只講下雨",
        quoteLabel: "我：",
        quote: "「霧霾、降溫、防曬這些都不寫嗎？」",
        acceptLabel: "驗收標準",
        stages: [
          "提出",
          "登記",
          "設計",
          "實現",
          "驗收",
          "上線",
          "觀察"
        ],
        conditions: [
          "沒雨的日子不再寫「今天預計沒有雨」。",
          "早報沒寫到的「雨天注意」資訊，白天應該照樣提醒。",
          "早報讀取的天氣數據準確。"
        ],
        states: {
          open: "待驗",
          met: "通過",
          failed: "未通過"
        },
        who: {
          me: "我",
          cc: "Claude Code",
          cx: "Codex",
          sys: "系統"
        },
        statuses: [
          "已提出",
          "已登記",
          "已選定設計",
          "已提交",
          "退回作者",
          "已修正",
          "驗收通過",
          "已上線",
          "觀察中"
        ],
        logs: [
          "在 Telegram 提出。",
          "已登記，並寫下三項驗收條件。",
          "在 Paper 選定早報樣式。",
          "提交改動並附上測試。",
          "第 2 項未通過：早報沒寫的「雨天注意」也被當成寫過了，狀態不一致，已退回。",
          "修正後重新提交。",
          "另一個 AI 檢查，三項均通過。",
          "合併並上線，已檢查服務。",
          "翌日早上：早報提到了降溫和防曬。"
        ],
        steps: [
          {
            stage: 0,
            who: "me",
            time: "09:12",
            status: "已提出",
            log: {
              time: "09:12",
              who: "me",
              text: "在 Telegram 提出。"
            }
          },
          {
            stage: 1,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "09:13",
            status: "已登記",
            log: {
              time: "09:13",
              who: "cc",
              text: "已登記，並寫下三項驗收條件。"
            }
          },
          {
            stage: 2,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "me",
            time: "09:40",
            status: "已選定設計",
            log: {
              time: "09:40",
              who: "me",
              text: "在 Paper 選定早報樣式。"
            }
          },
          {
            stage: 3,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "11:05",
            status: "已提交",
            log: {
              time: "11:05",
              who: "cc",
              text: "提交改動並附上測試。"
            }
          },
          {
            stage: 4,
            tone: "bad",
            cond: [
              "met",
              "failed",
              "met"
            ],
            who: "cx",
            time: "11:31",
            status: "退回作者",
            log: {
              time: "11:31",
              who: "cx",
              text: "第 2 項未通過：早報沒寫的「雨天注意」也被當成寫過了，狀態不一致，已退回。"
            }
          },
          {
            stage: 3,
            cond: [
              "met",
              "open",
              "met"
            ],
            who: "cc",
            time: "12:02",
            status: "已修正",
            log: {
              time: "12:02",
              who: "cc",
              text: "修正後重新提交。"
            }
          },
          {
            stage: 4,
            tone: "good",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cx",
            time: "12:20",
            status: "驗收通過",
            log: {
              time: "12:20",
              who: "cx",
              text: "另一個 AI 檢查，三項均通過。"
            }
          },
          {
            stage: 5,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cc",
            time: "12:26",
            status: "已上線",
            log: {
              time: "12:26",
              who: "cc",
              text: "合併並上線，已檢查服務。"
            }
          },
          {
            stage: 6,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "sys",
            time: "07:30",
            status: "觀察中",
            log: {
              time: "07:30",
              who: "sys",
              text: "翌日早上：早報提到了降溫和防曬。"
            }
          }
        ]
      }
    }
  },
  ja: {
    htmlLang: "ja",
    ui: {
      tagline: "Telegram で使うパーソナルアシスタント",
      tryPanel: "触ってみる",
      tryPanelSub: "ブラウザ内で生成したデータで動くデモ",
      nav: {
        home: "ホーム",
        chronicle: "日記",
        review: "ふりかえり",
        widgets: "操作できる図解",
        course: "コース",
        weather: "天気",
        built: "作り方"
      },
      replay: "最初から",
      pause: "一時停止",
      play: "再生",
      step: (n, t) => `${t} ステップ中 ${n}`,
      close: "閉じる",
      themeLabel: "外観",
      themes: {
        light: "ライト",
        dark: "ダーク",
        system: "自動"
      }
    },
    home: {
      title: "自分の習慣に合わせて作った\nパーソナルアシスタント",
      body: [
        "Pinejay は自分用に作ったパーソナルアシスタントです。普段は主に Telegram で使い、その日の出来事をメモしたり、質問やリマインダーを頼んだりし、Web パネルで記録を振り返ります。",
        "会話で触れた出来事や考えは日記として整理され、毎朝天気のまとめが届きます。雨や気象警報の通知、さらに過去一週間の会話を横断してやり残しを見つける振り返りも行います。"
      ],
      aside: "Claude SDK と Codex SDK をそのまま基盤にしており、開発時間は毎日使う機能の実装に充てています。",
      chat: {
        avatar: "P",
        name: "Pinejay",
        sub: "木曜日"
      },
      by: {
        journal: "日記",
        review: "ふりかえり",
        weather: "天気"
      },
      keys: [
        "お願い",
        "いらない"
      ],
      keyReplies: [
        "わかりました。3 月末にリマインドします。",
        "わかりました。リマインドはしません。"
      ],
      script: [
        {
          from: "me",
          time: "12:40",
          text: [
            "今日また海明町へ。桟橋のそばで焼き魚を食べた。4 月の桜の頃にもう一度来たい。"
          ]
        },
        {
          from: "bot",
          by: "journal",
          time: "12:41",
          text: [
            "記録しました。前回の海明町は 9 月 27 日で、そのときもまた来たいと言っていました。3 月末にフェリーの予約をリマインドしますか？"
          ],
          keyboard: "remind"
        },
        {
          from: "bot",
          by: "review",
          time: "21:00",
          text: [
            "月曜に論文の第 3 節を指導教員に送ると言っていましたが、まだ送っていません。明日の朝 9 時にリマインドしますか？"
          ]
        },
        {
          from: "me",
          time: "21:02",
          text: [
            "10 時にして。朝はゼミがある。"
          ]
        },
        {
          from: "bot",
          by: "review",
          time: "21:02",
          text: [
            "わかりました。明日 10 時に第 3 節を送るようリマインドします。"
          ]
        },
        {
          from: "bot",
          by: "weather",
          time: "翌日 08:00",
          text: [
            "昨日より 6° 寒いので、上着を一枚。"
          ]
        }
      ],
      timeline: [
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
          "08:00",
          "朝の天気"
        ]
      ],
      featuresTitle: "主な機能",
      demo: "デモを見る",
      features: [
        [
          "chronicle",
          "日記",
          "会話で触れた出来事や考えを原文のまま保存し、人・場所・出来事ごとに整理して、いつでも元の発言に戻れます。"
        ],
        [
          "review",
          "振り返り",
          "過去7日間の各所の会話と記録を毎朝まとめて見直し、繰り返す不具合や未完了の予定、矛盾する判断を抽出します。"
        ],
        [
          "widgets",
          "インタラクティブな図",
          "文章だけでは伝わりにくい内容に対して、回答内に図やグラフを生成し、操作できる Web ページのリンクを添えます。"
        ],
        [
          "course",
          "コース",
          "学びたいテーマと手元の資料からカリキュラムを組み、Telegram と Web パネルで進捗を同期しながら進めます。"
        ],
        [
          "weather",
          "天気",
          "毎朝登録した地点の天気まとめを送り、日中は急な雨や公式気象警報の変化があるときだけ通知します。"
        ]
      ],
      howTitle: "しくみ",
      how: [
        [
          "Pinejay はオープンソースの ",
          {
            text: "NanoClaw",
            href: "https://github.com/qwibitai/nanoclaw"
          },
          " をベースに、自分のサーバーで動かしています。"
        ],
        "普段は Telegram グループのトピックでやり取りし、WeChat への転送や Web コントロールパネルも併用します。トピックごとに独立したアシスタントが担当します。",
        "各アシスタントは独立した隔離コンテナ（Docker または Apple Container）で動き、自分のディレクトリしか読み書きできません。API キーはホスト側だけに置き、ゲートウェイ経由で呼び出すため認証情報や他のトピックに触れることはありません。"
      ],
      diagram: {
        you: [
          "",
          "私",
          "Telegram、WeChat、Web"
        ],
        host: [
          "サーバーで常時稼働",
          "ホスト",
          "メッセージを渡し、記録を保存し、図解を Web ページとして公開し、定期タスクを実行"
        ],
        records: [
          "ホストが保管",
          "記録",
          "日記、コース計画、リマインダーをデータベースに保存"
        ],
        model: [
          "Claude または Codex",
          "モデル",
          "私の言葉を理解し、返信を書く"
        ],
        group: "アシスタントはそれぞれ自分の隔離環境で動く",
        agents: [
          "コースのアシスタント",
          "天気のアシスタント",
          "日記のアシスタント"
        ],
        agentDesc: "自分のファイルとメモだけ",
        arrows: {
          message: "メッセージを送る",
          toAgent: "そのトピックのアシスタントへ",
          asks: "モデルを呼ぶ",
          returns: "結果を返す",
          handsBack: "返信と図解を戻す",
          reply: "返信（図解つきのことも）",
          keeps: "保存"
        }
      }
    },
    course: {
      title: "自分の資料で\nコースを進める",
      body: [
        "学びたいテーマと手元の資料を渡すとシラバスを作成し、確認後に1講ずつ進みます。Telegram と Web パネルは同じ授業を共有しており、Web で全体の地図と進捗を見られます。",
        "各講の下に「次へ」「別の説明」「例を見る」「練習する」の4ボタンと連続講義モードがあり、途中で質問しても回答後に本筋へ戻れます。"
      ],
      chat: {
        avatar: "天",
        name: "天気予報を読む",
        sub: "第 3 回：降水確率"
      },
      keys: {
        next: "わかった、次へ",
        differently: "別の説明で",
        example: "例を見る",
        practice: "練習する"
      },
      script: [
        {
          from: "bot",
          time: "07:42",
          title: "第 3 回：降水確率",
          text: [
            "40% は、地域の 40% で降る、一日の 40% の時間降る、という意味ではありません。今日と似た日のうち、およそ 10 日に 4 日はここで雨が降る、という意味です。"
          ],
          keyboard: "lesson"
        },
        {
          from: "me",
          time: "07:44",
          text: [
            "明日 15 時から 18 時まで川沿いをサイクリング。予報は 40%。レインジャケットはいる？"
          ],
          side: true
        },
        {
          from: "bot",
          time: "07:44",
          text: [
            "40% は一日全体の数字です。走る 3 時間は 10〜25% で、雨は 20 時以降。薄手のジャケットで十分です。"
          ],
          chart: "ride",
          after: [
            "第 3 回に戻ります。"
          ]
        }
      ],
      branches: {
        next: {
          from: "bot",
          time: "07:46",
          title: "第 4 回：寒冷前線",
          text: [
            "寒冷前線は冷たい空気の塊の先端です。通過するとき、たいてい先に雨が降り、そのあと寒くなります。理由は次の回で説明します。"
          ],
          advance: true
        },
        nextEnd: {
          from: "bot",
          time: "07:47",
          text: [
            "デモのコースはここまでです。「最初から」で最初から見られます。"
          ]
        },
        differently: {
          from: "bot",
          time: "07:45",
          text: [
            "明日と似た予報だった過去の 100 日のうち、約 40 日はここで雨が降りました。明日もそういう日の一つです。"
          ]
        },
        example: {
          from: "bot",
          time: "07:45",
          text: [
            "二つの町がどちらも 40%。一方は 17 時に強い雨が一度だけ、もう一方は一日中小雨が降ったりやんだり。数字は同じでも、午後の様子はまったく違います。"
          ]
        },
        practice: {
          from: "bot",
          time: "07:45",
          title: "練習",
          text: [
            "予報は一日 70%、でも 9 時から 11 時は 5%。9 時から 11 時にピクニックの予定です。どうしますか？"
          ],
          keyboard: "practice"
        }
      },
      practice: {
        options: [
          "中止する",
          "行く、空を見ながら",
          "大きな傘を持つ"
        ],
        correct: 1,
        right: "正解です。70% は一日の別の時間帯の数字で、あなたの 2 時間はほぼ降りません。",
        wrong: "一日 70% という数字にまどわされています。9 時から 11 時は 5% だけなので、ピクニックは大丈夫です。"
      },
      chart: {
        title: "明日の時間ごとの降水確率",
        left: "13 時",
        mid: "サイクリング 15–18 時",
        right: "20 時"
      },
      map: {
        label: "コース計画",
        lessons: [
          "雲はどこから来るか",
          "気圧と風",
          "降水確率",
          "寒冷前線",
          "台風の進路図",
          "予報を最初から最後まで読む"
        ],
        done: "済み",
        now: "いまここ",
        side: "途中で「40% とはどういう意味か」と聞き、この回の中で答えました。"
      }
    },
    weather: {
      title: "朝の天気まとめと\n気象警報",
      body: [
        "毎朝、ホストが固定の基準で予報から注意すべき8項目（公式警報、降水、急な気温変化、空気質、紫外線、強風、霧）を抽出し、1枚の表カードにまとめて送ります。異常のない地点はアイコンと気温だけを表示します。",
        "日中に追加通知を送るのは、朝のまとめに含まれない雨が近づいたときと、登録地点や周辺で公式気象警報が発表・更新・解除されたときだけです。まとめと警報は WeChat にも転送でき、Web パネルでは地図と48時間予報・週間予報を確認できます。"
      ],
      chat: {
        avatar: "晴",
        name: "天気",
        sub: "毎朝 8 時"
      },
      card: {
        date: "11/21",
        hours: "日中 8 時から 18 時　夜間 18 時から翌日 8 時",
        places: [
          {
            name: "江北区",
            line: "昨日より 6° 寒い、朝は上着を一枚",
            detail: "今日の最高 14°、昨日は 20°",
            icons: [
              "cloud",
              "cloud"
            ],
            day: [
              "日中 くもり",
              "9~14°"
            ],
            night: [
              "夜間 くもり",
              "6~9°"
            ]
          },
          {
            name: "東湖",
            line: "14 時から 20 時に雨の可能性、傘を忘れずに",
            detail: "今日はあと約 12 mm、確率は最高 80%",
            icons: [
              "rain",
              "rain"
            ],
            day: [
              "日中 雨",
              "11~15°"
            ],
            night: [
              "夜間 雨",
              "9~11°"
            ]
          },
          {
            name: "南港",
            air: "良好、今日の最高 AQI 31",
            icons: [
              "sun",
              "moon"
            ],
            day: [
              "日中 晴れ",
              "13~19°"
            ],
            night: [
              "夜間 晴れ",
              "10~13°"
            ]
          }
        ]
      },
      script: [
        {
          from: "bot",
          time: "08:00",
          card: true,
          text: [
            [
              {
                b: "江北区"
              },
              "：昨日より 6° 寒い、朝は上着を一枚"
            ],
            [
              {
                b: "東湖"
              },
              "：14 時から 20 時に雨の可能性、傘を忘れずに"
            ]
          ]
        },
        {
          from: "bot",
          time: "13:52",
          text: [
            [
              {
                b: "川沿い"
              },
              "：16 時から 18 時に雨の予報"
            ],
            "この時間帯で約 6 mm、確率は最高 70%。"
          ]
        }
      ],
      rules: {
        label: "通知を送るタイミング",
        rows: [
          [
            "08:00",
            "朝のまとめ",
            "ホストのプログラムが8項目を基準で抽出し、小型モデルが文章を整えて数値を検証します。失敗時は平文へフォールバックします。"
          ],
          [
            "13:52",
            "雨の通知",
            "日中は30分ごとに3時間先までの雨を確認し、基準を超えて朝のまとめにない場合のみ通知します。23時から翌朝までは送信しません。"
          ],
          [
            "随時",
            "公式警報",
            "登録地点は全等級を対象とし、周辺エリアは初回に橙・赤のみ通知して以降の更新と解除を追跡します。同一状態は再送しません。"
          ]
        ]
      }
    },
    chronicle: {
      title: "会話のメモを\n日記に整理",
      body: [
        "会話で何気なく話した人・場所・出来事はまず原文のまま保存し、裏側で1件ずつの記録に分けて人物・場所・出来事に紐づけます。",
        "後から誰かやある場所について尋ねると、回答内の各項目から当時の発言へ戻れます。後から訂正した場合も古い記録を上書きせず、信頼度付きで併存させます。"
      ],
      steps: {
        said: (d) => `${d}、チャットで話したこと`,
        statements: (n) => `記録 ${n} 件`,
        timeline: "タイムライン",
        asked: "数か月後に聞く"
      },
      hint: "記録をタップすると、元の発言のどの言葉から来たかがわかります。タイムラインの出来事をタップすると開きます。",
      kinds: {
        event: "出来事",
        view: "考え",
        plan: "予定"
      },
      planLabel: "予定",
      events: [
        {
          date: "09-14",
          said: "9 月 14 日",
          title: "汐見で週末を過ごす計画",
          plan: true,
          original: [
            {
              t: "週末に汐見へ行って、灯台の近くに 2 泊したい",
              s: 0
            },
            {
              t: "。"
            },
            {
              t: "フェリーの切符は月曜発売",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "週末に汐見へ行き、灯台の近くに 2 泊する。"
            },
            {
              kind: "event",
              text: "汐見行きのフェリーの切符は月曜に発売される。"
            }
          ]
        },
        {
          date: "09-27",
          said: "9 月 27 日",
          title: "汐見、一日目",
          original: [
            {
              t: "8:10 のフェリーで汐見に着いた",
              s: 0
            },
            {
              t: "。旧市街で"
            },
            {
              t: "小さな食堂「港小路食堂」を見つけた",
              s: 1
            },
            {
              t: "。"
            },
            {
              t: "魚のスープはここ数年でいちばん",
              s: 2
            },
            {
              t: "。夕方は"
            },
            {
              t: "灯台まで歩いて夕日を見た",
              s: 3
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "event",
              text: "8:10 のフェリーで汐見に着いた。"
            },
            {
              kind: "event",
              text: "旧市街で港小路食堂を見つけた。"
            },
            {
              kind: "view",
              text: "魚のスープがここ数年でいちばんだと思った。"
            },
            {
              kind: "event",
              text: "夕方、灯台まで歩いて夕日を見た。"
            }
          ]
        },
        {
          date: "09-28",
          said: "9 月 28 日",
          title: "汐見、二日目",
          original: [
            {
              t: "午前中ずっと雨で、"
            },
            {
              t: "桟橋のそばの本屋で過ごした",
              s: 0
            },
            {
              t: "。"
            },
            {
              t: "湾の潮見表を買った",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "event",
              text: "雨のため、午前中は桟橋のそばの本屋で過ごした。"
            },
            {
              kind: "event",
              text: "湾の潮見表を買った。"
            }
          ]
        },
        {
          date: "04-05",
          said: "10 月 2 日",
          title: "桜の季節にもう一度",
          plan: true,
          original: [
            {
              t: "4 月の初めにもう一度汐見へ行きたい",
              s: 0
            },
            {
              t: "。そのころ"
            },
            {
              t: "灯台のそばの桜が咲く",
              s: 1
            },
            {
              t: "。"
            }
          ],
          statements: [
            {
              kind: "plan",
              text: "4 月の初めにもう一度汐見へ行く。"
            },
            {
              kind: "view",
              text: "灯台のそばの桜は 4 月の初めに咲く。"
            }
          ]
        }
      ],
      defaultEvent: 1,
      qa: {
        q: "汐見で魚のスープがおいしかった食堂、なんて名前だっけ？",
        a: "港小路食堂です。旧市街にあります。旅行初日の 9 月 27 日に見つけて、魚のスープがここ数年でいちばんだと話していました。",
        link: "元の文を見る",
        event: 1,
        statement: 1
      }
    },
    review: {
      title: "過去7日間の\n横断振り返り",
      body: [
        "毎朝、過去7日間に異なるツールやトピックで交わした会話、日記、読んだ記事をまとめて点検し、単一の会話では見えにくい問題（繰り返す不具合、途中の作業、矛盾した決定）を見つけます。",
        "各項目はホストが原文引用と横断条件を検証したうえで通知の要否を判断し、何を読んでどう判定したかの履歴はパネルに残ります。"
      ],
      chat: {
        avatar: "ふ",
        name: "ふりかえり",
        sub: "毎朝"
      },
      script: [
        {
          from: "bot",
          time: "21:00",
          title: "やりかけ",
          text: [
            "4 月初めにまた汐見へ行く予定でしたが、フェリーの予約の話はその後出ていません。"
          ],
          quotes: [
            [
              "「4 月の初めにもう一度汐見へ行きたい。」",
              "10 月 2 日、日記"
            ]
          ],
          keyboard: "f1"
        },
        {
          from: "bot",
          time: "21:00",
          title: "言っていることが食い違う",
          text: [
            "月曜はコースのペースを落とすよう頼み、木曜は一日 2 回にしてほしいと頼みました。"
          ],
          quotes: [
            [
              "「今週はゆっくりにしよう。」",
              "月曜、コース"
            ],
            [
              "「一日 2 回できる？」",
              "木曜、コース"
            ]
          ],
          keyboard: "f2"
        }
      ],
      keys: {
        f1: [
          [
            "remind",
            "3 月にリマインド"
          ],
          [
            "drop",
            "やめた"
          ]
        ],
        f2: [
          [
            "slow",
            "ゆっくりのまま"
          ],
          [
            "two",
            "一日 2 回"
          ]
        ]
      },
      replies: {
        remind: "3 月 1 日にフェリーの予約をリマインドします。",
        drop: "予定から外しました。今後は取り上げません。",
        slow: "コースは一日 1 回のままにします。",
        two: "明日からコースは一日 2 回送ります。"
      },
      side: {
        label: "点検する対象",
        rows: [
          [
            "複数ツールの会話",
            "過去7日間に Telegram、端末、開発ツールに残った会話記録。"
          ],
          [
            "日記と記事",
            "Chronicle の記録、毎日の購読記事、以前の振り返り記録。"
          ],
          [
            "昨年の同じ週",
            "日曜日に前年同週の記録と照らし合わせ、変わった考えを拾います。"
          ]
        ]
      }
    },
    widgets: {
      title: "回答にインタラクティブな\n図を添える",
      body: [
        "タイムラインやフロー、地図、仕組みなど文章だけでは分かりにくい質問には、アシスタントが Web コードを生成し、ホストが画像化してチャットへ送るとともに操作可能なページリンクを添えます。",
        "図はパネルの配色と基本部品に揃えて描かれます。ページを開いてスライダー等を操作できるほか、画面を囲んで注釈を付け、元の会話へ修正を依頼できます。"
      ],
      chat: {
        avatar: "天",
        name: "天気予報を読む",
        sub: "第 5 回：台風の進路図"
      },
      script: [
        {
          from: "me",
          time: "20:31",
          text: [
            "台風の進路図で、どんどん広がっていく円錐みたいな形は何？台風が大きくなるってこと？"
          ]
        },
        {
          from: "bot",
          time: "20:31",
          widget: true,
          text: [
            "台風が大きくなるという意味ではありません。円錐は台風の中心が通る可能性のある範囲です。先の予報ほど不確かになるので、円が大きくなります。",
            "3 日後の円には南港が入っていますが、中心線は南港の東側です。そのため南港を直撃することも、かすめるだけのこともありえるので、もっと近づいてから判断します。"
          ]
        }
      ],
      widget: {
        title: "台風「カモメ」この先 72 時間",
        issued: "11 月 8 日 20 時発表",
        place: "南港",
        labels: [
          "現在",
          "24 時間",
          "48 時間",
          "72 時間"
        ],
        legend: [
          "中心が通る可能性のある範囲",
          "予報進路",
          "これまでの進路"
        ],
        open: "インタラクティブ版を開く",
        slider: "今からの時間",
        unit: "時間",
        states: [
          "いま中心は海の上で、南港から約 {km} km。",
          "1 日後、中心はこの小さな円のどこかにあり、南港から約 {km} km。",
          "2 日後、中心はこの円の中のどこかにあり、南港から約 {km} km。円が 24 時間後の 2 倍になっているのは、先になるほど台風の正確な進路が読めなくなるからです。",
          "3 日後には南港が円の中に入りますが、中心線は東側を通ります。直撃もかすめるだけもありえます。"
        ]
      },
      steps: {
        label: "図ができるまで",
        rows: [
          [
            "設計案を作成",
            "結論・サイズ・色の意味を先に書き出し、最近の図と重ならないように確認します。"
          ],
          [
            "ブラウザ検査",
            "ホストが実際のブラウザで描画を計測し、文字重なり・切れ・コントラスト不足を検出します。"
          ],
          [
            "独立レビュー",
            "別系統のモデルがスクリーンショットを見て配置・正確さ・文言を確認し、重大な指摘は修正します。"
          ],
          [
            "公開と注釈",
            "通過したものだけチャットとギャラリーへ公開され、操作や枠囲み注釈ができます。"
          ]
        ]
      }
    },
    built: {
      title: "Pinejay の\n開発の進め方",
      body: [
        "方向性や設計判断、受け入れ基準は自分が決め、実装・テスト・検証・デプロイは Claude Code と Codex が担います。",
        "変更はすべて受け入れ条件付きの開発タスクとして登録します。実装と検証は別セッションで行い、すべての条件を満たしてからマージします。",
        [
          "参照用ソースコードは ",
          {
            text: "pinejay-snapshot",
            href: "https://github.com/gegeji/pinejay-snapshot"
          },
          " で公開しています。"
        ]
      ],
      label: "例：天気レポートの変更",
      demo: {
        id: "DEV-4f2a91c0",
        title: "レポートは雨だけじゃない",
        quoteLabel: "私：",
        quote: "「もや、冷え込み、日焼け対策は書かないの？」",
        acceptLabel: "受け入れ条件",
        stages: [
          "提案",
          "登録",
          "設計",
          "実装",
          "検証",
          "公開",
          "観察"
        ],
        conditions: [
          "雨のない日に「今日は雨の予報はありません」と書かない。",
          "朝のレポートに載らなかった雨の注意も、日中にきちんと知らせる。",
          "レポートが読み込む天気データが正確である。"
        ],
        states: {
          open: "未確認",
          met: "合格",
          failed: "不合格"
        },
        who: {
          me: "私",
          cc: "Claude Code",
          cx: "Codex",
          sys: "システム"
        },
        statuses: [
          "提案済み",
          "登録済み",
          "デザイン決定",
          "提出済み",
          "作者に差し戻し",
          "修正済み",
          "検証済み",
          "公開中",
          "観察中"
        ],
        logs: [
          "Telegram で提案。",
          "受け入れ条件 3 つで登録。",
          "Paper でレポートのスタイルを決定。",
          "テスト付きで変更を提出。",
          "条件 2 が不合格：レポートに載っていない雨の注意も通知済み扱いになっており状態が不一致。差し戻し。",
          "修正して再提出。",
          "別の AI が確認し、3 条件すべて合格。",
          "マージして公開。サービスを確認。",
          "翌朝：レポートに冷え込みと日焼け対策が載った。"
        ],
        steps: [
          {
            stage: 0,
            who: "me",
            time: "09:12",
            status: "提案済み",
            log: {
              time: "09:12",
              who: "me",
              text: "Telegram で提案。"
            }
          },
          {
            stage: 1,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "09:13",
            status: "登録済み",
            log: {
              time: "09:13",
              who: "cc",
              text: "受け入れ条件 3 つで登録。"
            }
          },
          {
            stage: 2,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "me",
            time: "09:40",
            status: "デザイン決定",
            log: {
              time: "09:40",
              who: "me",
              text: "Paper でレポートのスタイルを決定。"
            }
          },
          {
            stage: 3,
            cond: [
              "open",
              "open",
              "open"
            ],
            who: "cc",
            time: "11:05",
            status: "提出済み",
            log: {
              time: "11:05",
              who: "cc",
              text: "テスト付きで変更を提出。"
            }
          },
          {
            stage: 4,
            tone: "bad",
            cond: [
              "met",
              "failed",
              "met"
            ],
            who: "cx",
            time: "11:31",
            status: "作者に差し戻し",
            log: {
              time: "11:31",
              who: "cx",
              text: "条件 2 が不合格：レポートに載っていない雨の注意も通知済み扱いになっており状態が不一致。差し戻し。"
            }
          },
          {
            stage: 3,
            cond: [
              "met",
              "open",
              "met"
            ],
            who: "cc",
            time: "12:02",
            status: "修正済み",
            log: {
              time: "12:02",
              who: "cc",
              text: "修正して再提出。"
            }
          },
          {
            stage: 4,
            tone: "good",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cx",
            time: "12:20",
            status: "検証済み",
            log: {
              time: "12:20",
              who: "cx",
              text: "別の AI が確認し、3 条件すべて合格。"
            }
          },
          {
            stage: 5,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "cc",
            time: "12:26",
            status: "公開中",
            log: {
              time: "12:26",
              who: "cc",
              text: "マージして公開。サービスを確認。"
            }
          },
          {
            stage: 6,
            tone: "live",
            cond: [
              "met",
              "met",
              "met"
            ],
            who: "sys",
            time: "07:30",
            status: "観察中",
            log: {
              time: "07:30",
              who: "sys",
              text: "翌朝：レポートに冷え込みと日焼け対策が載った。"
            }
          }
        ]
      }
    }
  }
};
