---
title: "My outlook for robotics in 2027"
summary: "General AI models started driving robots in late 2026. I think the shortage in 2027 will be the robots themselves."
date: 2027-01-01
tags: ["Robotics"]
hook: "Not enough robots"
pictureAlt: "A blue robot arm on squared paper, next to two pale outlines of the same arm"
---

A year ago, getting a robot to do a new job meant programming it, or training a model on examples of that job. In the last months of 2026, general AI models started doing some of that work themselves. This is what I think follows.

Much of the argument about supply comes from Andrew Kang's essay [The Great Robot Hardware Bottleneck](https://robostrategy.co/news/the-great-robot-hardware-bottleneck). He runs RoboStrategy, a listed company that invests in robotics, so read it knowing that.

## What happened

<figure class="fg">
<svg viewBox="0 0 400 268" role="img" aria-label="Timeline of robotics news from July to November 2026">
<path class="fg-ln" d="M76 16V252"/>
<g class="fg-dot"><rect x="72" y="20" width="8" height="8"/><rect x="72" y="62" width="8" height="8"/><rect x="72" y="104" width="8" height="8"/><rect x="72" y="146" width="8" height="8"/><rect x="72" y="188" width="8" height="8"/><rect x="72" y="230" width="8" height="8"/></g>
<g class="fg-m" text-anchor="end"><text x="62" y="28">28 Jul</text><text x="62" y="70">3 Sep</text><text x="62" y="112">28 Oct</text><text x="62" y="154">9 Nov</text><text x="62" y="196">9 Nov</text><text x="62" y="238">13 Nov</text></g>
<g><text x="92" y="28">US blocks new foreign mobile robots</text><text x="92" y="70">OpenAI releases GPT-6 Astra</text><text x="92" y="112">US calls robot imports a security risk</text><text x="92" y="154">Anthropic releases Claude Fable 5.2</text><text x="92" y="196">NVIDIA shows an agent driving GR00T 2</text><text x="92" y="238">OpenAI moves robotics into core research</text></g>
</svg>
<figcaption>2026. The last date is when Fortune reported it.</figcaption>
</figure>

OpenAI released GPT-6 Astra on 3 September, and Anthropic released Claude Fable 5.2 on 9 November. Neither was built for robotics, and both are being [tested as the thing that controls a robot](https://www.humanoidsdaily.com/news/anthropic-claude-fable-5-2-robotics-robodojo).

Anthropic [reports](https://www.anthropic.com/claude-fable-and-mythos-5-2) that Fable 5.2 averaged 64.9% on RoboDojo Sim, where a simulated two-arm robot does tabletop tasks, against 29.8% for Astra. Those were Anthropic's own runs. Epoch AI [reviewed the benchmark](https://epoch.ai/benchmarks/robodojo-sim/review), rated it flawed, and found scoring errors in at least 11 of its 42 tasks. It also says the scores shouldn't be read as evidence of how well a model controls a real robot. I'd treat that number as a hint until someone else repeats it.

OpenAI has also [moved its robotics researchers](https://fortune.com/2026/11/13/openai-disbands-robotics-team-as-its-general-models-start-running-robots/) into its main research team, and says robotics is still a core part of its plans.

## A test on real arms

The result I find more useful is [Apple's](https://arxiv.org/abs/2611.09892), because it ran on real robots. Their system, AMP1, lets a general model (Claude Opus 5.5 in this test) write and run code to move the arm. Over 108 attempts at 12 tasks it succeeded 104 times. Two models trained specifically to control robots, FLUX 3 Action and π0.5, succeeded 49 and 30 times.

<figure class="fg">
<svg viewBox="0 0 400 270" role="img" aria-label="AMP1 succeeded 104 of 108 times and took 280 seconds per success. FLUX 3 Action: 49 times, 44 seconds. Pi 0.5: 30 times, 62 seconds.">
<text x="0" y="14" class="fg-h">Successful attempts, out of 108</text>
<g class="fg-m" text-anchor="end"><text x="104" y="42">AMP1</text><text x="104" y="68">FLUX 3 Action</text><text x="104" y="94">π0.5</text></g>
<rect class="fg-bar" x="112" y="31" width="240" height="14"><title>AMP1: 104 of 108</title></rect>
<rect class="fg-bar2" x="112" y="57" width="113" height="14"><title>FLUX 3 Action: 49 of 108</title></rect>
<rect class="fg-bar2" x="112" y="83" width="69" height="14"><title>π0.5: 30 of 108</title></rect>
<g class="fg-n"><text x="360" y="43">104</text><text x="233" y="69">49</text><text x="189" y="95">30</text></g>
<text x="0" y="140" class="fg-h">Average seconds per successful attempt</text>
<g class="fg-m" text-anchor="end"><text x="104" y="168">AMP1</text><text x="104" y="232">FLUX 3 Action</text><text x="104" y="258">π0.5</text></g>
<rect class="fg-bar" x="112" y="157" width="59" height="14"><title>AMP1 moving: 69 s</title></rect>
<rect class="fg-bar fg-faint" x="173" y="157" width="179" height="14"><title>AMP1 waiting for the model: 211 s</title></rect>
<rect class="fg-bar2" x="112" y="221" width="38" height="14"><title>FLUX 3 Action: 44 s</title></rect>
<rect class="fg-bar2" x="112" y="247" width="53" height="14"><title>π0.5: 62 s</title></rect>
<g class="fg-n"><text x="360" y="169">280</text><text x="158" y="233">44</text><text x="173" y="259">62</text></g>
<g class="fg-m"><text x="112" y="190">69 moving</text><text x="352" y="190" text-anchor="end">211 waiting for the model</text></g>
</svg>
<figcaption>Real-robot trials from <a href="https://arxiv.org/abs/2611.09892">Apple's paper</a>.</figcaption>
</figure>

It was also slow. A successful run took 280 seconds on average, and 211 of them were spent waiting for the model to think. π0.5 took 62 seconds. The authors say systems like this aren't practical yet for that reason.

## The agent and the skill model

The design I expect to win uses both. NVIDIA's [GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2/) does it this way: a reasoning agent breaks the job into steps, checks progress and writes code, and a vision-language-action (VLA) model does the moving.

<figure class="fg">
<svg viewBox="0 0 400 322" role="img" aria-label="A task goes to a reasoning agent, which calls a skill model that moves the robot. Camera images go back to the agent.">
<g class="fg-box"><rect x="70" y="4" width="260" height="42"/><rect x="70" y="80" width="260" height="62"/><rect x="70" y="176" width="260" height="62"/><rect x="70" y="272" width="260" height="42"/></g>
<g text-anchor="middle"><text x="200" y="30" class="fg-h">A task, in words</text><text x="200" y="106" class="fg-h">Reasoning agent</text><text x="200" y="202" class="fg-h">Skill model (VLA)</text><text x="200" y="298" class="fg-h">Robot</text></g>
<g text-anchor="middle" class="fg-m"><text x="200" y="128">plans, checks progress, writes code</text><text x="200" y="224">turns a step into arm movements</text></g>
<g class="fg-ln"><path d="M200 46V74M200 142V170M200 238V266"/><path d="M330 293H368V111H336"/></g>
<g class="fg-dot"><path d="M195 72l5 8 5-8z"/><path d="M195 168l5 8 5-8z"/><path d="M195 264l5 8 5-8z"/><path d="M338 106l-8 5 8 5z"/></g>
<text class="fg-m" transform="translate(384 202) rotate(-90)" text-anchor="middle">camera images</text>
</svg>
<figcaption>How an agent and a skill model split the work.</figcaption>
</figure>

NVIDIA reports 292 successful toy assemblies out of 300 across three toys. On its own, the same skill model managed 71 to 84 per toy. This is NVIDIA's own demo, so I'd like to see it repeated.

I'm learning VLA models now, so I care about this part. Something still has to move the gripper quickly and correctly, and in Apple's test the trained models were several times faster than the agent.

## Setting up a robot gets cheaper

With a factory robot, a lot of the cost is in setting it up: designing the cell, writing the motion code and tuning it on the floor. Agents are starting to take on that work. At [Berkeley](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/), Ken Goldberg's team gave Astra a short video of a robot wiping ink off a metal bar with a sponge. It built a physics simulation of the scene in under an hour, and agents then wrote a control program that ran on a real robot. In one trial the robot pushed the bar over because it had not worked out how heavy it was.

If this keeps improving, a workshop that makes many things in small batches can use a robot arm, because changing the job no longer needs an engineer each time.

## Research needs robots too

People usually size this market by counting the jobs robots could do. Kang points out that the labs building the models are buyers as well, for collecting data and for testing. I don't see a way around that. A policy that has only run in simulation still has to be checked on a real arm.

The numbers are already moving. Unitree shipped about [5,500 humanoids in all of 2025](https://www.globaltimes.cn/page/202608/1367923.shtml), and [about 5,900 in the first half of 2026](https://robots-daily.com/chinese-humanoid-robots-reach-97-of-global-shipments-in-h1-2026/).

## There aren't enough robots

Factories installed 603,000 industrial robots in 2025. [China took 354,000](https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-CHINA.pdf) of them and the [United States 38,400](https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-USA.pdf).

<figure class="fg">
<svg viewBox="0 0 400 126" role="img" aria-label="Industrial robots installed in 2025. China 354,000, United States 38,400, Japan 36,200, everywhere else 174,400.">
<g class="fg-m" text-anchor="end"><text x="98" y="20">China</text><text x="98" y="50">United States</text><text x="98" y="80">Japan</text><text x="98" y="110">Everyone else</text></g>
<rect class="fg-bar" x="106" y="9" width="236" height="14"><title>China: 354,000</title></rect>
<rect class="fg-bar2" x="106" y="39" width="26" height="14"><title>United States: 38,400</title></rect>
<rect class="fg-bar2" x="106" y="69" width="24" height="14"><title>Japan: 36,200</title></rect>
<rect class="fg-bar2" x="106" y="99" width="116" height="14"><title>Everyone else: 174,400</title></rect>
<g class="fg-n"><text x="350" y="21">354,000</text><text x="140" y="51">38,400</text><text x="138" y="81">36,200</text><text x="230" y="111">174,400</text></g>
</svg>
<figcaption>Industrial robots installed in 2025, from the International Federation of Robotics.</figcaption>
</figure>

Humanoids are a much smaller market. About 19,100 shipped in the first half of 2026, more than 97% of them from Chinese makers, according to [Smart Analytics Global](https://robots-daily.com/chinese-humanoid-robots-reach-97-of-global-shipments-in-h1-2026/).

At the same time the United States has made imports harder. On 28 July the FCC [added foreign-made mobile robots](https://www.sidley.com/en/insights/newsupdates/2026/08/fcc-adds-all-foreign-produced-advanced-robotic-devices-to-the-covered-list), humanoids and four-legged robots included, to its Covered List. New models now need approval from the Department of War before they can be sold there, and models approved earlier are not affected. On 28 October a [presidential proclamation](https://www.whitehouse.gov/presidential-actions/2026/10/adjusting-imports-of-robotics-industrial-machinery-and-their-parts-and-components-into-the-united-states/) found that robot and machinery imports threaten national security. It set no new tariffs and opened trade talks.

## What I expect in 2027

I expect demand to grow faster than factories can. A better model reaches everyone in weeks, and a new production line takes years.

When that happens, robot prices stop behaving like appliance prices. Kang compares robots to GPUs: if one earns far more than it costs, its maker can charge more. His rough sum is that a robot arm works 35,000 to 70,000 hours in its life, which at $30 an hour comes to one to two million dollars of work.

If prices climb, many buyers will rent. I expect more robot work sold by the hour or by the piece, and more companies whose whole job is running fleets of robots. Lenders should follow once a proven model exists in the tens of thousands, the way they lend against cars today.

Parts will be a problem too. Harmonic drives, the precision gearboxes in many robot joints, are the usual worry. I think designers will get around some of that with planetary and direct-drive joints before the gear makers can expand.

Further out, my guess is that somewhere around 2028 a robot will be able to do most physical work with little training, if the hardware can be built in time. That is the boldest claim here and I may be wrong about it.

## What I'm watching

- Whether someone outside Anthropic repeats the RoboDojo scores.
- How long an agent takes per task. 280 seconds is too slow for a production line.
- Where these systems fail on real hardware, which is what I try to measure on my own robots.
- Whether makers outside China can ship humanoids by the thousand.

---

[← back to the blog](/blog/)
