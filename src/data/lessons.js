// Sample lessons following the exact structure
export const pillars = [
  {
    id: 'life-skills',
    title: 'Life Skills',
    description: 'CVs, interviews, budgeting, communication',
    color: 'var(--terracotta)',
    icon: '💼'
  },
  {
    id: 'mental-strength',
    title: 'Mental Strength',
    description: 'Habits, confidence, resilience',
    color: 'var(--forest-green)',
    icon: '🧠'
  },
  {
    id: 'earning',
    title: 'Learning to Earn',
    description: 'Realistic skills, side hustles, avoiding scams',
    color: 'var(--golden)',
    icon: '💡'
  }
]

export const lessons = {
  'life-skills': [
    {
      id: 'social-superpowers',
      title: 'Boost Your Social Superpowers!',
      duration: '3 min',
      completed: false,
      content: {
        introduction: `Social skills are your superpower for connecting with people and creating opportunities. Strong social skills help you:`,
        benefits: [
          'Make new friends and keep existing ones',
          'Perform better in job interviews and at work',
          'Resolve conflicts peacefully',
          'Build a network that supports your goals',
          'Feel more confident in any situation'
        ],
        followUp: `The good news? Social skills can be learned and improved with practice, just like any other skill. It starts with small daily habits that become natural over time.`,
        realExample: {
          intro: `Meet Lerato, a Grade 11 learner looking for a part-time job at a local clothing store.`,
          before: {
            title: 'Her First Interview (What Went Wrong):',
            points: [
              'She looked at the floor instead of the interviewer',
              'She gave short answers like "yes" and "no"',
              'She forgot to ask any questions about the job',
              'She left without thanking the manager'
            ]
          },
          transition: `After practicing with her friend Sipho, she tried again at another store:`,
          after: {
            title: 'Her Second Interview (What Changed):',
            points: [
              'She made eye contact and smiled',
              'She gave full answers about her experience',
              'She asked 2 questions about the role',
              'She thanked the manager and shook hands'
            ]
          }
        },
        audioScript: `Social skills are your superpower for connecting with people and creating opportunities. Strong social skills help you make new friends, perform better in job interviews, resolve conflicts peacefully, build a network that supports your goals, and feel more confident in any situation. The good news? Social skills can be learned and improved with practice. Meet Lerato, a Grade 11 learner looking for a part-time job. In her first interview, she looked at the floor, gave short answers, and forgot to ask questions. After practicing with her friend Sipho, she tried again. In her second interview, she made eye contact, gave full answers, asked questions about the role, and thanked the manager.`,
        tryThisToday: {
          mission: "Practice Your Social Superpowers",
          steps: [
            {
              title: "Step 1: Morning Greeting Challenge",
              items: [
                "When you wake up, greet everyone in your home with a smile and eye contact",
                "Say 'Good morning' like you mean it - with energy!"
              ]
            },
            {
              title: "Step 2: The 3-Person Challenge",
              items: [
                "During your day, have a real conversation with 3 different people:",
                "Person 1: Ask a genuine question and listen to the full answer",
                "Person 2: Give a sincere compliment about something specific",
                "Person 3: Share something interesting about your day"
              ]
            },
            {
              title: "Step 3: The Eye Contact Game",
              items: [
                "When talking to someone, try to notice their eye colour",
                "This naturally helps you maintain comfortable eye contact"
              ]
            },
            {
              title: "Step 4: Evening Reflection",
              items: [
                "Before bed, answer these questions:",
                "Who did I connect with today?",
                "What went well in my conversations?",
                "What will I try differently tomorrow?"
              ]
            }
          ],
          bonus: "Practice your introduction in the mirror - 'Hi, I'm [your name]. Nice to meet you!' Say it until it feels natural."
        }
      }
    },
    {
      id: 'budgeting-basics',
      title: 'Smart Budgeting Basics',
      duration: '5 min',
      completed: false,
      content: {
        introduction: `A budget is a plan for your money. It helps you see what comes in (income) and what goes out (expenses). When you track this, you make better choices about spending.`,
        benefits: [
          'Know exactly where your money goes',
          'Avoid running out of money before month end',
          'Find money to save for emergencies',
          'Make informed spending decisions',
          'Reduce financial stress'
        ],
        followUp: `You don't need fancy apps or spreadsheets. A simple notebook or phone notes works perfectly. Start small and build the habit.`,
        realExample: {
          intro: `Thabo earns R3,500 a month. He thought he was careful with money, but always ran out before month end.`,
          before: {
            title: 'Before Budgeting:',
            points: [
              'Spent money without tracking',
              'Was surprised by how much he spent on snacks',
              'Borrowed money from friends 3 times in 6 months',
              'Had no savings for emergencies'
            ]
          },
          transition: `He started writing down every expense for one month:`,
          after: {
            title: 'After Tracking:',
            points: [
              'Saw he spent R300/month on unnecessary snacks',
              'Found R200/month he could save',
              'Created a simple plan: R1,200 rent, R800 food, R600 transport, R200 airtime, R200 savings',
              'Now has R1,200 saved after 6 months'
            ]
          }
        },
        audioScript: `A budget is a plan for your money. It helps you see what comes in and what goes out. Thabo earns R3,500 a month. Before budgeting, he spent money without tracking and was surprised by expenses. He started writing down every expense and saw he spent R300 a month on unnecessary snacks. He created a simple plan and now saves R200 a month. After 6 months, he has R1,200 saved.`,
        tryThisToday: {
          mission: "Start Your Budgeting Journey",
          steps: [
            {
              title: "Step 1: Track Today's Spending",
              items: [
                "Write down everything you spend today - even R5",
                "Use a notebook, phone notes, or a piece of paper",
                "Include: food, transport, airtime, snacks, anything!"
              ]
            },
            {
              title: "Step 2: List Your Income",
              items: [
                "Write down how much money you have or earn",
                "This could be: pocket money, salary, or money saved",
                "Be honest - this is just for you"
              ]
            },
            {
              title: "Step 3: Find One Expense to Reduce",
              items: [
                "Look at what you spent today",
                "Find one thing you can reduce by even R10-R20",
                "Maybe: one less snack, walk instead of taxi for short trips, or skip one unnecessary purchase"
              ]
            },
            {
              title: "Step 4: Save That Amount",
              items: [
                "Put the money you saved in a jar, envelope, or separate place",
                "Label it 'My Savings'",
                "Feel proud - you just started budgeting!"
              ]
            }
          ],
          bonus: "Do this for one week. At the end, count how much you saved. You'll be surprised!"
        }
      }
    },
    {
      id: 'effective-communication',
      title: 'Effective Communication',
      duration: '4 min',
      completed: false,
      content: {
        introduction: `Good communication helps you express yourself clearly and understand others better. It's essential for success in work, relationships, and daily life.`,
        benefits: [
          'Get your point across clearly',
          'Avoid misunderstandings and conflicts',
          'Build stronger relationships',
          'Succeed in job interviews and work',
          'Feel more confident speaking up'
        ],
        followUp: `Communication is a skill you can improve. Start by listening more, asking questions, and practicing clear, simple language.`,
        realExample: {
          intro: `Nomvula needed to ask her boss for time off to attend her sister's wedding. She was nervous and didn't know how to ask.`,
          before: {
            title: 'First Attempt (What Went Wrong):',
            points: [
              'She avoided asking for 2 weeks',
              'When she finally asked, she mumbled and looked away',
              "She didn't explain why she needed time off",
              "Her boss said no because he didn't understand the request"
            ]
          },
          transition: `Her friend helped her practice what to say. She tried again:`,
          after: {
            title: 'Second Attempt (What Changed):',
            points: [
              'She asked in person, looking at her boss',
              "She explained: \"I need 2 days off for my sister's wedding next month\"",
              'She offered to work extra hours before to cover her shifts',
              'Her boss said yes and appreciated her planning'
            ]
          }
        },
        audioScript: `Good communication helps you express yourself clearly and understand others better. Nomvula needed to ask her boss for time off. In her first attempt, she avoided asking, mumbled when she finally did, and didn't explain why. Her boss said no. Her friend helped her practice. In her second attempt, she asked clearly, explained she needed 2 days for her sister's wedding, and offered to work extra hours. Her boss said yes.`,
        tryThisToday: {
          mission: "Practice Clear Communication",
          steps: [
            {
              title: "Step 1: The Clear Request Practice",
              items: [
                "Think of one thing you need to ask someone today",
                "Before asking, practice saying it out loud",
                "Make sure you include: what you need, why you need it, and when"
              ]
            },
            {
              title: "Step 2: Active Listening Challenge",
              items: [
                "In your next conversation, focus on listening",
                "Don't interrupt - let the person finish",
                "Ask one follow-up question to show you're listening",
                "Repeat back what you heard to confirm understanding"
              ]
            },
            {
              title: "Step 3: The Eye Contact & Body Language Check",
              items: [
                "When talking to someone today, notice your body language",
                "Stand or sit up straight",
                "Make eye contact (not staring, just natural)",
                "Nod to show you're listening"
              ]
            },
            {
              title: "Step 4: Evening Review",
              items: [
                "Think about your conversations today:",
                "Which one went best? Why?",
                "What would you do differently next time?",
                "What did you learn about communicating clearly?"
              ]
            }
          ],
          bonus: "Practice asking for something in front of a mirror. Watch your body language and facial expressions. Adjust until you feel confident."
        }
      }
    }
  ],
  'mental-strength': [
    {
      id: 'positive-habits',
      title: 'Building Positive Habits',
      duration: '4 min',
      completed: false,
      content: {
        introduction: `Habits are actions you do without thinking. Good habits save energy and time. They help you achieve goals without constant effort.`,
        benefits: [
          'Save mental energy for important decisions',
          'Make progress toward goals automatically',
          'Build consistency in your life',
          'Feel more in control of your day',
          'Create positive change that lasts'
        ],
        followUp: `Start with one small habit, not many at once. Link it to something you already do. Small daily actions create real change over time.`,
        realExample: {
          intro: `Lerato wanted to read more but never found time. She felt overwhelmed by big goals.`,
          before: {
            title: "Before (What Didn't Work):",
            points: [
              'Set goal to read 1 hour daily',
              'Tried to read 3 books at once',
              'Missed days made her give up',
              'Felt like a failure after 1 week'
            ]
          },
          transition: `She changed her approach completely:`,
          after: {
            title: 'After (What Worked):',
            points: [
              'Set goal to read 5 minutes before bed',
              'Linked it to brushing teeth (something she always does)',
              'Started with just one book',
              'After 3 months, finished 2 books and increased to 10 minutes'
            ]
          }
        },
        audioScript: `Habits are actions you do without thinking. Good habits save energy and time. Lerato wanted to read more. She tried reading 1 hour daily and gave up after a week. She changed her approach to just 5 minutes before bed, linked to brushing teeth. After 3 months, she finished 2 books and increased to 10 minutes.`,
        tryThisToday: {
          mission: "Start One Tiny Habit",
          steps: [
            {
              title: "Step 1: Choose Your Habit",
              items: [
                "Pick ONE small habit you want to build",
                "Examples: drink water in morning, read 2 pages, do 5 push-ups, write 1 sentence",
                "Make it so small it feels easy - 2 minutes or less"
              ]
            },
            {
              title: "Step 2: Find Your Trigger",
              items: [
                "Link your new habit to something you ALREADY do",
                "Examples: 'After I brush my teeth, I will...'",
                "'When I wake up, I will...' or 'Before I eat lunch, I will...'",
                "Write it down: 'After [existing habit], I will [new habit]'"
              ]
            },
            {
              title: "Step 3: Do It Today",
              items: [
                "Do your tiny habit right after your trigger",
                "Don't worry about doing it perfectly",
                "Just do it - even if it's just 30 seconds",
                "Mark it done: ✓"
              ]
            },
            {
              title: "Step 4: Evening Check-In",
              items: [
                "Before bed, ask yourself:",
                "Did I do my tiny habit today?",
                "What made it easy or hard?",
                "What will help me remember tomorrow?"
              ]
            }
          ],
          bonus: "Do this same tiny habit for 7 days in a row. After a week, you'll see it's becoming automatic!"
        }
      }
    },
    {
      id: 'building-confidence',
      title: 'Building Confidence',
      duration: '5 min',
      completed: false,
      content: {
        introduction: `Confidence comes from doing things, not from feeling ready. Start small and build up. Each small success makes you more confident.`,
        benefits: [
          'Feel more comfortable in new situations',
          'Take on opportunities you might avoid',
          'Speak up and share your ideas',
          'Handle setbacks better',
          'Believe in your abilities'
        ],
        followUp: `You don't need to feel confident to start. Action builds confidence. Every expert started as a beginner.`,
        realExample: {
          intro: `Tumi was shy about speaking in groups. She avoided class presentations and group discussions.`,
          before: {
            title: 'Before (What Held Her Back):',
            points: [
              'Waited to feel confident before speaking',
              'Avoided all group activities',
              'Stayed quiet even when she had good ideas',
              'Felt anxious about any social situation'
            ]
          },
          transition: `She decided to take small steps:`,
          after: {
            title: 'After (What Changed):',
            points: [
              'Started by asking one question in a WhatsApp group',
              'Then spoke up once in a small meeting',
              'Practiced presentations with a friend',
              'Now comfortable sharing ideas in groups'
            ]
          }
        },
        audioScript: `Confidence comes from doing things, not from feeling ready. Tumi was shy about speaking in groups. She waited to feel confident and avoided all group activities. She decided to take small steps: asking one question in a WhatsApp group, then speaking up in a small meeting, practicing with a friend. Now she's comfortable sharing ideas in groups.`,
        tryThisToday: {
          mission: "Build Confidence Through Action",
          steps: [
            {
              title: "Step 1: The Small Win Challenge",
              items: [
                "Do ONE thing today that feels slightly uncomfortable",
                "Examples: ask a question in class, say hi to someone new, try something you've never done",
                "It doesn't have to be big - just one small step"
              ]
            },
            {
              title: "Step 2: The 'I Did It' List",
              items: [
                "After you do your small win, write it down",
                "Write: 'Today I [what you did]'",
                "Feel proud - you took action even though it felt uncomfortable",
                "This is how confidence is built!"
              ]
            },
            {
              title: "Step 3: The Power Pose Practice",
              items: [
                "Before doing something that needs confidence:",
                "Stand tall, shoulders back, hands on hips",
                "Take 3 deep breaths",
                "Tell yourself: 'I can do this'",
                "Then go do it!"
              ]
            },
            {
              title: "Step 4: Evening Reflection",
              items: [
                "Think about today:",
                "What did I do that I'm proud of?",
                "What did I learn about myself?",
                "What's one small thing I'll try tomorrow?"
              ]
            }
          ],
          bonus: "Every day this week, do one small thing that scares you a little. By the end of the week, you'll feel more confident!"
        }
      }
    },
    {
      id: 'managing-stress',
      title: 'Managing Daily Stress',
      duration: '4 min',
      completed: false,
      content: {
        introduction: `Stress is normal, but too much hurts your health and choices. Recognizing stress signs helps you handle it better before it becomes overwhelming.`,
        benefits: [
          'Think more clearly under pressure',
          'Make better decisions when stressed',
          'Protect your physical and mental health',
          'Feel more in control of your life',
          'Handle challenges without breaking down'
        ],
        followUp: `You can't avoid all stress, but you can manage it. Simple techniques work best. Start with breathing and taking breaks.`,
        realExample: {
          intro: `Nomvula noticed she got headaches and couldn't sleep when worried about money. Stress was affecting her daily life.`,
          before: {
            title: 'Before (How Stress Affected Her):',
            points: [
              'Got headaches when worried about money',
              "Couldn't sleep, woke up tired",
              'Made poor spending decisions when stressed',
              'Snapped at family members',
              'Felt overwhelmed and helpless'
            ]
          },
          transition: `She learned simple stress management techniques:`,
          after: {
            title: 'After (What Helped):',
            points: [
              'Takes 5-minute walks when feeling stressed',
              'Uses deep breathing: 4 counts in, 4 counts out',
              'Writes down worries to clear her mind',
              'Talks to a friend when overwhelmed',
              'Feels more in control and sleeps better'
            ]
          }
        },
        audioScript: `Stress is normal, but too much hurts your health. Nomvula got headaches and couldn't sleep when worried about money. She learned simple techniques: taking 5-minute walks, deep breathing, writing down worries, talking to friends. Now she feels more in control and sleeps better.`,
        tryThisToday: {
          mission: "Practice Stress Management",
          steps: [
            {
              title: "Step 1: Notice Your Stress Signals",
              items: [
                "Today, pay attention to when you feel stressed",
                "Notice: tense shoulders? fast heartbeat? worried thoughts?",
                "Just noticing is the first step to managing it"
              ]
            },
            {
              title: "Step 2: The 4-4-4 Breathing Technique",
              items: [
                "When you feel stressed, try this:",
                "Breathe in for 4 counts",
                "Hold for 4 counts",
                "Breathe out for 4 counts",
                "Repeat 3 times - it only takes 30 seconds!"
              ]
            },
            {
              title: "Step 3: The 5-Minute Walk",
              items: [
                "When stress builds up, take a 5-minute walk",
                "Walk around your home, yard, or neighborhood",
                "Focus on your steps, not your worries",
                "You'll feel calmer when you return"
              ]
            },
            {
              title: "Step 4: The Worry Dump",
              items: [
                "Before bed, write down what's worrying you",
                "Put it on paper or in your phone notes",
                "Tell yourself: 'I've written it down, I'll deal with it tomorrow'",
                "This helps your mind relax"
              ]
            }
          ],
          bonus: "Practice one stress technique every day this week. Notice which one works best for you!"
        }
      }
    }
  ],
  'earning': [
    {
      id: 'side-income',
      title: 'Finding Side Income',
      duration: '5 min',
      completed: false,
      content: {
        introduction: `Side income is extra money from small jobs or skills you already have. It doesn't replace your main job, but adds to your monthly income and creates financial security.`,
        benefits: [
          'Cover unexpected expenses without borrowing',
          'Build savings faster',
          'Learn new skills while earning',
          'Create multiple income streams',
          'Feel more financially secure'
        ],
        followUp: `You don't need special qualifications. Your existing skills have value. Start small and build from there.`,
        realExample: {
          intro: `Andile knows how to fix phones. He learned from YouTube and fixing his own phone. He never thought he could earn money from it.`,
          before: {
            title: 'Before (What He Thought):',
            points: [
              'Thought you need qualifications to earn money',
              "Didn't realize his skills had value",
              'Struggled with unexpected expenses',
              'Borrowed money 4 times in one year'
            ]
          },
          transition: `A friend suggested he help others:`,
          after: {
            title: 'After (What Changed):',
            points: [
              'Started fixing phones for friends on weekends',
              'Charges R150-200 per repair',
              'Earns R500-800 extra per month',
              'Has emergency fund of R2,000 saved',
              'No longer needs to borrow money'
            ]
          }
        },
        audioScript: `Side income is extra money from small jobs or skills you already have. Andile knows how to fix phones. He thought you need qualifications to earn money. A friend suggested he help others. He started fixing phones for friends on weekends, charges R150-200 per repair, and earns R500-800 extra per month. Now he has an emergency fund and no longer needs to borrow money.`,
        tryThisToday: {
          mission: "Discover Your Earning Potential",
          steps: [
            {
              title: "Step 1: List Your Skills",
              items: [
                "Write down 5 things you can do well",
                "Examples: cooking, cleaning, fixing things, organizing, helping with phones, tutoring",
                "Don't think 'is this valuable?' - just list what you CAN do"
              ]
            },
            {
              title: "Step 2: The Skill Value Check",
              items: [
                "For each skill, ask: 'Who needs this?'",
                "Examples: 'Who needs help cooking?' - busy families, events",
                "'Who needs help cleaning?' - working people, elderly",
                "Write down who might pay for each skill"
              ]
            },
            {
              title: "Step 3: The Friend Test",
              items: [
                "Ask 2 trusted friends or family:",
                "'What skills do you think I have that people would pay for?'",
                "'Do you know anyone who needs help with [your skill]?'",
                "Write down their answers - they see your value!"
              ]
            },
            {
              title: "Step 4: The First Step Plan",
              items: [
                "Pick ONE skill from your list",
                "Write down: 'I can help people with [skill]'",
                "Think: 'Who do I know who might need this?'",
                "Tomorrow, you'll take action - today is planning!"
              ]
            }
          ],
          bonus: "This week, offer to help one person with your skill (even for free). Practice builds confidence, and they might refer you to others!"
        }
      }
    }
  ]
}
