import { markdownToDoc } from "@/lib/markdown";
import type { NewsItem } from "@/lib/db";

/**
 * The first six posts of the blog, three on what is changing in the trade and three on how the work is done. They are kept
 * here so the site has real stories from the start; once one is opened and saved in the dashboard, the saved copy is the
 * one the site shows. The facts and figures are from the sources listed at the foot of each post.
 */
const write = (id: string, date: string, title: string, summary: string, image: string, body: string): NewsItem => ({
  id,
  title,
  date,
  kind: "Blog",
  summary,
  body: JSON.stringify(markdownToDoc(body)),
  href: "",
  image,
});

const reuse = `
In January, Washington broke ground on The Geneva, a 604,000-square-foot office building on Connecticut Avenue that will become 532 homes, 60 of them permanently affordable. The District calls it the largest office-to-residential conversion in its history. It is one of ten conversions the city has moved forward since it opened its Housing in Downtown program in March 2024, which together add up to 2,563 homes.

Reuse used to be what you did when the building was famous or the budget was small. It has become an ordinary answer to two problems that sit on the same street: offices that are half empty, and a shortage of places to live.

{{img /assets/contact-hero.jpg | 100 | center | Glass-walled offices are the usual starting point for a conversion, though not every floor plate works as housing.}}

## Why the numbers started to work

A conversion only happens when the math closes. Three things have helped it close.

- **A tax break with a long horizon.** Washington offers a 20-year property tax abatement for commercial-to-residential conversions. The District estimates that a $41 million investment will help deliver about 8,400 homes.
- **Different money.** The Geneva is backed by $465 million in C-PACE financing, a loan repaid through a charge on the property tax bill and tied to energy and building upgrades, plus a $110 million senior loan.
- **The federal historic tax credit.** For a certified historic building that earns income, the credit is 20 percent of qualified rehabilitation costs. The National Park Service has to approve the work against the Secretary of the Interior's Standards, and the building has to stay in income-producing use for five years. A house you live in does not qualify.

## The carbon argument, with a caveat

The usual line is that the greenest building is the one already standing. There is research behind it. A 2011 study by the Preservation Green Lab compared reuse with new construction over a 75-year life, across four U.S. cities and seven building types. Reuse generally came out ahead, but the gap ranged from small to large depending on the building and the climate. The same study found it can take anywhere from 10 to 80 years for a new, efficient building to make up for the carbon released while it was being built.

Two cautions. The study is fifteen years old. And a renovation that guts most of a building can wipe out the advantage, because the savings come from keeping the structure and the envelope.

{{img /assets/gallery/loft/3.jpg | 75 | center | A former industrial building given a second life as homes.}}

## What makes a conversion hard

Every conversion runs into the same few problems.

**Depth.** Office floors are often deep, with the core a long way from any window. Bedrooms need daylight and air, so the middle of the floor becomes a puzzle: light wells, courtyards, or amenity space where no one has to sleep. Narrower buildings convert far more easily.

**Plumbing.** An office has a few restroom stacks. Apartments need a kitchen and a bath in every unit, which means new risers through existing slabs and a lot of coordination around what is already inside them.

**The facade.** A sealed curtain wall rarely gives you windows that open or bedrooms with a legal way out, so some projects re-skin part of the exterior.

**Fire and sound.** Units need separating walls and floors that an office never did.

What these have in common is that the answers are hidden. You often cannot confirm slab thickness, riser locations or the condition of the structure until someone opens things up. That is why the investigation before design matters more than the design itself.

{{img /assets/gallery/landmark/1.jpg | 75 | center | Exposed brick and tall windows are what a good old building hands you for free.}}

## The same thinking, at house scale

None of this is only for towers. A brownstone, a rowhouse or an old warehouse raises the same question: what can we keep? Structure is usually the most expensive thing to replace and the thing that has already proved it can last. Brick, heavy timber and thick slabs tend to be worth keeping. Old wiring, tired plumbing and single-pane windows rarely are.

## Questions worth asking before you buy

1. Do real drawings exist, and has anyone checked them against the building?
2. Which approvals apply: zoning, historic review, a change of use?
3. Which incentives are available, and what do they ask for in return? Many programs attach conditions on affordability or timing.
4. Who will open the walls before the price is set?

A conversion is a bet on the part of the building you cannot see yet. Spend the early money finding out what is behind the wall.

## Sources

- [Mayor Bowser breaks ground on The Geneva](https://mayor.dc.gov/release/mayor-bowser-breaks-ground-geneva-dc%E2%80%99s-largest-ever-office-residential-conversion), Executive Office of the Mayor, January 22, 2026
- [About the federal historic tax incentive](https://www.nps.gov/subjects/taxincentives/about.htm), National Park Service
- [The Greenest Building: Quantifying the Environmental Value of Building Reuse](https://www.achp.gov/sites/default/files/2024-01/The_Greenest_Building.pdf), Preservation Green Lab, 2011
`;

const progressive = `
Traditional design-build asks teams to bid a price against a design that is only partly finished. Progressive design-build skips that step. You choose the team first, then work out the design and the price together, in the open.

It has spread quickly in public work. Missouri passed a law in 2025 that brings progressive design-build to public owners across the state. Alabama widened design-build authority for counties and cities that year, and Tennessee let its transportation department use progressive design-build in emergencies. The Design-Build Institute of America, which has an interest in saying so, reports that 48 states now allow design-build in some form.

{{img /assets/process-design.jpg | 100 | center | Designer and builder reading the same drawings is the whole idea.}}

## How it works

1. **The owner picks on qualifications and fees.** The team is chosen for its people, its record and its overhead and fee, not for a lump sum.
2. **Design starts with the builder in the room.** Scope, budget and constructability are tested while changes still cost little.
3. **Pricing is open-book.** The builder prices the work trade by trade from subcontractor bids, and the owner can see the numbers.
4. **The price is agreed once the design can support it.** That is usually a guaranteed maximum price or a lump sum, set when the drawings are far enough along to price honestly.
5. **There is an off-ramp.** Many progressive contracts let the owner part ways at the price stage and take the design to another builder.

## Where it fits

- Renovations, additions and buildings that stay occupied, where there are unknowns nobody can price from drawings alone.
- Owners who want a say in the design but not the job of coordinating it.
- Projects where time matters, because early packages such as site work or steel can start while the rest of the design is finished.
- It fits less well on simple, well-defined buildings, where a competitive bid on finished drawings may be perfectly good.

{{img /assets/offerings-design-build-framing.jpg | 75 | center | Framing under way. Early packages can start while the rest of the design is still being finished.}}

## What the research says, and what it does not

A 2018 update from the Construction Industry Institute and Pankow compared delivery methods. Design-build projects ran about 36 percent faster in construction and about 102 percent faster from the start of design to completion than design-bid-build. Unit cost was almost the same, 0.3 percent lower. Cost growth was 3.8 percent lower and schedule growth 1.7 percent lower.

Read that with care. It studied design-build in general, not the progressive kind. DBIA, which promotes design-build, publicized it. And the cost difference against low-bid work is small. The real gap is in time.

## The trade-off

You give up the comfort of one competitive price on day one. In exchange you get a price built on real drawings and real subcontractor numbers. That only works if you trust the process, so ask the team some plain questions before you sign.

- How are subcontractors chosen and leveled?
- What is the fee, and what does it cover?
- Who controls the contingency?
- What happens if we decide not to go ahead at the price stage?

A team that answers those quickly and in writing is usually one worth hiring.

## Sources

- [New Missouri law expands design-build and brings PDB to public owners statewide](https://dbia.org/blog/new-missouri-law-expands-design-build-and-brings-pdb-to-public-owners-statewide/), DBIA
- [Design-build makes key state and local legislative gains through the first half of 2025](https://dbia.org/blog/design-build-makes-key-state-and-local-legislative-gains-through-first-half-of-2025/), DBIA
- [New research shows design-build continues to deliver projects most efficiently](https://dbia.org/new-research-shows-design-build-continues-to-deliver-project-most-efficiently/), DBIA, on the 2018 CII/Pankow study
`;

const prices = `
The producer price index for inputs to new nonresidential construction rose 13.3 percent between October 2025 and October 2026. The Associated General Contractors of America says that is the biggest jump in more than four years.

The detail matters more than the headline. Steel mill products are up 32.9 percent over the year. Aluminum mill shapes are up 23.3 percent, and copper and brass shapes 23.9 percent. Diesel fuel more than doubled, up 115.2 percent, and truck freight is up 24.6 percent, which shows up as fuel surcharges on thousands of deliveries. Precast concrete, which has steel inside it, rose 9.9 percent. AGC ties the metals increases to tariffs of up to 50 percent imposed in 2025, and the fuel and freight increases to turmoil in the Middle East.

{{img /assets/service-video-poster.jpg | 100 | center | Framing on a housing site. Lumber moves on its own cycle, but steel, fuel and freight are where the pressure is right now.}}

Prices are only half of it. Lead times for structural steel, the beams and shapes that make a building frame, have grown. So has the wait for mineral wool insulation. A late delivery costs money in its own right, because everything behind it waits.

## Why a price is only a snapshot

A bid written today assumes a cost for materials that someone will buy in three, six or nine months. The longer the gap, the more the number is a guess. AGC also reports that contractors are finding it hard to pass increases on to owners, because demand for most project types is soft. That tells you the squeeze is real on both sides of the table. It also tells you that a contractor who has priced in the risk honestly is not padding the bid, and one who has ignored it may be back with a change order.

## What you can do about it

**Buy the volatile items early.** Steel, copper and anything with a long lead time can be released ahead of the rest of the work. Early procurement protects the price and the schedule at once, though you do take on storage and payment sooner.

**Ask how long each quote is good for.** A supplier's number with an expiry date tells you how much of the budget is firm and how much is hope.

**Find out which materials the design leans on.** If an equal alternative exists, decide on it during design, not after the bid comes in high. A swap is cheap on paper and expensive on site.

{{img /assets/hero/hero-3-poster.jpg | 75 | center | A mixed-use building going up. Structure is the part of the job that is bought first and re-priced least often.}}

**Read the escalation language.** Some contracts adjust the price for named materials against a published index. Some do not. Either can be fair. What matters is that you agree on it before the market moves, not afterward.

**Size the contingency to the exposure.** A flat five percent means something different on a steel-framed building than on a wood-framed house.

**Phase the work.** Starting some packages now while others wait for a better market can keep a project moving without committing every dollar at today's prices.

## What not to do

Do not wait for prices to come down. Nobody knows when they will, and the schedule keeps costing money while you wait. Do not accept a number that has no assumptions attached. And do not treat a contractor who raises these questions early as a problem. That is the one doing the job.

## Sources

- [Construction input costs rise 13.3% from October 2025 to October 2026](https://www.agc.org/news/2026/11/13/construction-input-costs-rise-133-october-2025-october-2026-price-increases-spread-fuel-metals-other), Associated General Contractors of America, November 13, 2026
`;

const constructability = `
A constructability review is a builder reading the architect's drawings the way a crew will read them. The question is simple: can this be built, reached and bought on time, and what will it cost to find out the answer on site?

## One review is not enough

The common advice is to do it at several points, concept, schematic and detailed design, and before anything goes out for pricing. The reason is cost. A change on a sketch is a conversation. The same change on finished drawings is a revision, and on site it is rework.

{{img /assets/gallery/landmark/8.jpg | 100 | center | A stair hall in an older building. Details like this are settled on paper, long before anyone picks up a tool.}}

## At schematic design: the big moves

- **Structure.** Do the spans and load paths fit the layout, or will a column land in the middle of a room?
- **Site.** Where does the crane go, where do deliveries stage, and how close are the neighbors and the utilities?
- **Sequence.** Can the building be built in a sensible order? If part of it stays occupied, can the work be separated?
- **Budget.** A rough cost check against the program, while the shape of the building can still change.

## At design development: the systems

- **Coordination.** Structure, ducts, pipes and wiring all want the same space above the ceiling. Check the clearances, the shaft sizes and the access to equipment.
- **The envelope.** Look at the places where the air, water and thermal layers have to stay continuous: corners, window heads, roof edges and every penetration. This is where most leaks begin.
- **Materials.** What are the lead times, and can local trades install what is drawn?
- **Early packages.** Which items should be bought before the rest of the design is finished?

{{img /assets/gallery/residential/3.jpg | 75 | center | Where a wood-clad volume meets a glazed wall is exactly the kind of junction a review follows with a finger.}}

## At construction documents: the details

- **Do the drawings and the specifications agree?** Conflicts between sheets, and between sheets and specification sections, are where many requests for information come from.
- **Who does what at each interface?** Who supplies it, who installs it, who patches around it?
- **What is missing?** Dimensions, finish schedules, hardware, anchoring.
- **Is the checking planned?** Inspections, testing and commissioning belong in the schedule from the start.

## Where BIM helps, and where it does not

On projects with a 3D model, coordination teams overlay the architectural, structural and mechanical models and flag every place where two things occupy the same space. Found in the model, a clash costs a drawing revision. Found in the field, it costs a crew standing around.

Some habits make this work better. Audit the models for basic errors before you run clash detection. Filter and rank the results, because automated checks can produce thousands of items and most are trivial. Keep one shared log in which every clash is tracked to a decision.

{{img /assets/projects/hillside-residence.jpg | 75 | center | A hillside house. Steep sites turn access and sequencing into design questions.}}

## Does it reduce questions on site?

Probably, though good evidence is thin. A 2006 student study at Penn State looked at 13 projects and found about 11 requests for information per million dollars on jobs that used a plan-check service, against about 20 per million on jobs that did not. The sample is small and old. Take it as a hint, not a rule.

## What a good review hands back

Not a binder. A short list, where every item has a name, a decision and a date. If a review produces a long report that nobody can act on, it has not done its job.

## Sources

- [Constructability review: a quick guide with checklist](https://www.projectmanager.com/blog/constructability-review), ProjectManager
- [How to use BIM clash detection to streamline construction projects](https://matterport.com/learn/bim-technology/clash-detection), Matterport
- [Plan-check analysis, senior thesis](https://engr.psu.edu/ae/Thesis/portfolios/2006/kle155/12%20-25%20Analysis%201.pdf), Penn State Architectural Engineering, 2006
`;

const gmp = `
A guaranteed maximum price sounds like a fixed price. It is not. It is a ceiling on a cost-plus contract, and whether it protects you depends on what sits underneath it.

## The mechanics

The contractor is paid the actual cost of the work plus a fee. The total is capped at the guaranteed maximum. If costs run past the cap, the contractor absorbs the overrun, unless the owner adds scope through a change order, in which case the cap rises with it. Everything is open-book, which means the owner can see and audit the contractor's costs. Standard forms such as the AIA A133 and A102 include versions of this arrangement.

The part that surprises people is what happens when the project comes in under the cap. Nothing, unless the contract says so. Savings are not shared automatically. The agreement has to spell out who keeps what.

{{img /assets/gallery/commercial/2.jpg | 100 | center | A finished learning space with built-in storage. Every cabinet in it was a line in somebody's price.}}

## What is inside the number

- **The cost of the work.** Trade contracts, materials, equipment and the contractor's site costs.
- **The fee.** A percentage or a fixed sum, agreed up front.
- **Contingency.** A reserve for things nobody could see when the price was set. It sits inside the maximum.
- **Allowances.** Placeholder budgets for items not chosen yet, such as tile or lighting fixtures. If you choose something that costs more than the allowance, the price goes up, and that is the owner's choice.
- **The basis.** The drawings, the specifications and the assumptions the price was built on. This is the part most people skip, and it is the most important.

## When to set it

Too early and the contractor pads the price to cover what the drawings do not yet show. Too late and you have already committed to a design you cannot afford. The usual answer is to set it once the drawings are developed enough to price honestly, often at the end of design development or part way through construction documents, with the remaining gaps written down as assumptions and allowances.

## The clauses that decide who wins

1. **Savings.** What happens to unspent contingency and to money saved when the trades are bought out? A pre-agreed split is common.
2. **Contingency use.** Who approves a draw on it, and what may it be used for? Most owners do not want it used to cover the contractor's own mistakes.
3. **Allowances.** How and when is each one reconciled against the real cost?
4. **Changes.** How is a change priced, and what markup applies?
5. **Audit rights.** Can the owner inspect the books, and for how long after the job?
6. **Volatile materials.** Is there any price adjustment for them? See the note on steel and freight elsewhere on this blog.

{{img /assets/gallery/commercial/1.jpg | 75 | center | Built-in storage, ready for use. Allowances for items like these are where owners most often feel a GMP move.}}

## Against a lump sum

With a fixed lump sum, the contractor keeps any savings and carries the risk of overruns, and the owner does not see the cost behind the number. With a GMP, the owner gets transparency and can share in savings, but is more involved and carries the risk of scope changes. Neither is better in the abstract. A well-defined building with finished drawings suits a lump sum. A project with unknowns, or one that starts before the design is done, usually suits a GMP.

## A simple test

Ask the contractor to walk you through the GMP line by line. If nobody can tell you what is in the contingency, what each allowance covers, and which drawings the price is based on, the number is not finished yet.

## Sources

- [GMP contracts in construction: a guide](https://www.procore.com/library/gmp-contracts-construction), Procore
- [Navigating guaranteed maximum price (GMP) contracts](https://www.autodesk.com/blogs/construction/guaranteed-maximum-price-gmp-contracts-construction/), Autodesk Construction Cloud
- [A guide to guaranteed maximum price (GMP) contracts](https://www.sage.com/en-us/blog/gmp-contract-construction/), Sage
`;

const schedule = `
A construction schedule is a promise made months before the work happens. The useful question is not whether it is right, because it will drift. It is whether you can see the drift in time to do something about it.

## The critical path in plain terms

The critical path is the longest chain of tasks that depend on one another. Every task on it has zero float, so if one slips, the finish date moves. Everything else has float, which is how long it can slip without moving the end.

A simple building makes the idea clear. Foundations, then structure, then roof, then the building is closed in, then rough-in for the trades, then drywall, then finishes. If the structural steel takes eight weeks longer to arrive than planned, every task behind it waits, and the whole job moves by eight weeks. A delay in landscaping, which has plenty of float, moves nothing.

{{img /assets/offerings-design-build-framing.jpg | 100 | center | Frame up, and the trades behind it can start. The order of the trades is the schedule.}}

Float is also a contract question. Whose is it? Some agreements say it belongs to the project, which means whoever needs it first can use it. Settle that before the job starts, because it decides who pays when a non-critical task becomes critical.

## Why the master schedule is not enough

Crews do not work to a schedule written in January. They work to what is ready on Monday. The gap between the two is where jobs lose time: the drawings were not released, the material did not arrive, the inspector was not booked, the trade ahead was not finished.

The Last Planner System, developed in the lean construction community, is aimed at that gap. The master schedule sets the milestones. The people who will actually do the work plan the next few weeks together, and every week they commit to what they will complete.

## The look-ahead

A look-ahead schedule is a rolling view of the next three to six weeks. Its job is not to list tasks. It is to find the reason a task cannot start yet, and to get that fixed while there is still time.

Typical reasons include:

- design information that is missing or has not been approved
- materials that are late or not ordered
- the work ahead of this task is not finished
- access, equipment, or a permit or inspection that is not in place

Each one gets a name and a date. A look-ahead that lists problems without owners is only a wish list.

## Percent plan complete

Each week the team counts the tasks it planned and the tasks it finished. The ratio is the percent plan complete, or PPC. A low number is not an accusation. It is a prompt to ask why, and the reasons, tracked over weeks, show where the system is leaking: late information, poor coordination between trades, or promises made without checking readiness.

{{img /assets/gallery/commercial/8.jpg | 75 | center | A room near the end of fit-out. The last weeks are where an unchecked constraint costs the most.}}

## Two tools, two questions

There is a fair argument among schedulers about how these two methods fit together. Some lean practitioners say the Last Planner System shifts planning from theoretical logic toward work that can actually be done. Others say it works alongside the master schedule and does not replace it. Researchers have also pointed out that if the weekly plans are not linked to the master schedule, a good PPC can hide a project that is slipping.

The practical way to hold both: the critical path method gives the sequence and the float, and the look-ahead tests whether the next few weeks are ready. One without the other leaves a gap.

## What to look for in the schedule you are given

1. Is the critical path visible, and does it make sense to someone who knows the building?
2. Are long-lead items shown with order dates, not only delivery dates?
3. Are inspections and owner decisions in the schedule as tasks with due dates?
4. Is there a weekly look-ahead, with a short list of constraints that each have an owner?
5. When the schedule is updated, is the change explained, not just recalculated?

## Sources

- [The Last Planner System: from pull planning to weekly work planning](https://www.leanconstruction.org/last-planner-system/), Lean Construction Institute
- [Last Planner System](https://www.procore.com/library/last-planner-system), Procore
- [Construction look-ahead schedule guide](https://projul.com/blog/construction-look-ahead-schedule-guide/), Projul
`;

/** Newest first; three on what is changing in the trade, three on how the work is done. */
export const POSTS: NewsItem[] = [
  write("s3", "2026-12-08", "Steel is up 33 percent. How to protect a budget you have not spent yet", "Construction input costs rose 13.3 percent in a year and steel lead times are stretching. What that means for an owner planning a project now.", "/assets/service-video-poster.jpg", prices),
  write("s1", "2026-12-01", "Old offices, new homes: what adaptive reuse is really about", "Washington has started work on its largest office-to-residential conversion. Why reuse is gaining ground, and where it gets hard.", "/assets/offerings-development.jpg", reuse),
  write("s2", "2026-11-24", "Progressive design-build: choosing your builder before the price exists", "More public owners can now hire a design-build team on qualifications and settle the price later. How it works, and when it fits.", "/assets/cta-meeting.jpg", progressive),
  write("s4", "2026-11-17", "What a constructability review actually checks", "A good one happens several times before you bid. What a builder looks for at schematic design, design development and construction documents.", "/assets/gallery/landmark/8.jpg", constructability),
  write("s5", "2026-11-10", "How a guaranteed maximum price really works", "A GMP is a cap, not a quote. What goes inside it, who keeps the savings, and the clauses that decide whether it protects you.", "/assets/gallery/commercial/2.jpg", gmp),
  write("s6", "2026-11-03", "Reading a construction schedule: critical path, float and the look-ahead", "The master schedule says what should happen. The look-ahead says what will. How the two work together on a real job.", "/assets/hero/hero-1-poster.jpg", schedule),
];
