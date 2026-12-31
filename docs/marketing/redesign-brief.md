_The founder's brief of 2026-12-30, word for word. Status: see `PROGRESS.md`._

# labOS Marketing Website — Complete Redesign, Creative Direction & Marketing Strategy

We have completed the redesign of our main application, `labOS-app`. Now I want to completely rethink and redesign our marketing website.

This is an important part of our startup. The marketing website is often the first interaction potential customers have with our product. It should create an immediate impression of quality, professionalism and trust.

I don't want an ordinary SaaS marketing website. I want something distinctive, memorable, premium and professionally designed — something that feels like a team of highly skilled designers, developers and marketing experts built it.

**First understand everything below. Do not start implementing anything. Our first goal is to research, decide the direction and agree on what we want to build. Implementation will be the final step.**

## 1. Understand Our Product and Business First

Before touching the marketing website, thoroughly understand what labOS is.

Inspect:

- Project documentation and the `docs` folder.
- Our PRD and product specifications.
- `FEATURE_INVENTORY.ms` (or the exact feature inventory file present in the project).
- Current backend implementation.
- All implemented features in `labOS-app`.
- The recently redesigned frontend of `labOS-app`.
- Our product positioning, intended customers and startup goals.

Understand what problem we solve, who experiences that problem, how our product solves it and why someone should choose us over alternatives.

Don't assume our product direction from the marketing website alone. The actual product, code and documentation must guide our decisions.

## 2. Thoroughly Audit the Existing Marketing Website

Run the current marketing application in the browser and explore the entire website.

Inspect every page, section, interaction and responsive state.

Evaluate:

- Current visual identity and design quality.
- Landing page structure and storytelling.
- Navigation and information architecture.
- Typography, colors, spacing and layout.
- Animations and transitions.
- Product screenshots and videos.
- Feature descriptions and calls to action.
- Pricing and conversion journeys, if present.
- Mobile and tablet experience.
- Loading, error and interactive states.

I have already tried to make the current design good, but I feel it is only okay, not exceptional.

I want you to identify exactly why it doesn't yet create the impression we are aiming for.

Be critical. Don't assume the current design is good just because it exists.

## 3. Deeply Research Premium Marketing Websites

Before proposing a design, research genuinely exceptional product marketing websites.

I want you to explore:

- Premium SaaS marketing websites.
- Modern 3D product websites.
- Cinematic landing pages.
- Interactive storytelling experiences.
- Scroll-controlled animations.
- Websites using video as part of the visual narrative.
- Creative product demonstrations.
- Beautiful transitions and micro-interactions.
- Unconventional layouts and visual identities.

Study examples of websites that make a strong first impression and understand what makes them effective.

I particularly like the experience of the GTA VI website — the cinematic presentation, visual storytelling and the way the experience unfolds as you explore the page.

I want to explore a similar level of creativity and polish, not copy its design.

Also investigate modern websites that use Three.js, WebGL, React Three Fiber, Spline, GSAP and other 3D or animation technologies.

For each reference, explain:

- What makes it visually impressive?
- How does it communicate its product or story?
- What can we learn from it?
- Which techniques could work for labOS?
- What should we avoid copying?

Use actual website references and screenshots wherever possible.

## 4. Explore a Cinematic, Story-Driven Landing Page

I want us to think beyond the traditional structure of:

Hero → Features → Benefits → Testimonials → Pricing.

Explore the possibility of creating a landing page that tells a story as visitors scroll.

For example, imagine a realistic clinical/laboratory workflow:

A healthcare professional preparing to collect a patient's blood sample, the sample moving through the laboratory workflow, and the product helping manage the process through different stages.

As the user scrolls:

- The scene changes.
- The camera moves.
- Different stages of the workflow become visible.
- Relevant product capabilities are introduced naturally.
- The visitor gradually understands the problem, the process and how labOS helps.

This is just my initial idea, not a fixed requirement.

Think independently and propose better storytelling concepts if they communicate our product more effectively.

Explore:

- Custom 3D scenes.
- Scroll-controlled camera movement.
- Cinematic video sequences.
- 2D/3D illustrations.
- Interactive product demonstrations.
- Animated workflow visualizations.
- Carefully placed product screenshots and videos.

The experience should feel immersive and intentional, not like random animations placed on a webpage.

The goal is to make visitors understand the product while enjoying the experience.

## 5. Research and Evaluate Design Tools, Skills and Libraries

We already have some skills and tools, including resources such as:

- Stitch.
- React Bits.
- Motion Sites / Motion-related libraries.
- UI UX Pro Max.
- Other previously installed skills, MCPs and plugins.

I may not remember all of them.

First inspect our existing capability registry and available skills, MCPs, plugins and libraries. Automatically use relevant installed capabilities instead of asking me to name them.

Then research additional tools that could help us achieve the desired quality.

Investigate relevant options such as:

- Three.js and React Three Fiber.
- GSAP and ScrollTrigger.
- Motion.
- Spline.
- React Bits.
- Advanced component and animation libraries.
- WebGL and shader effects.
- Video and rendering workflows.
- UI/UX design and prototyping tools.

These are examples, not mandatory dependencies.

Evaluate:

- Actual capabilities and use cases.
- Compatibility with our existing frontend stack.
- Performance and bundle-size impact.
- Mobile support.
- Maintenance and community.
- Licensing and commercial usage.
- Whether the tool solves a real requirement.
- Whether existing installed tools are already sufficient.

Tell me what we should reuse, what we should add and what we should avoid.

Do not install new tools or change configurations without approval.

## 6. Most Important: Verify Every Marketing Claim Against the Actual Product

We have a file called `FEATURE_INVENTORY.ms` inside our `docs` folder. It documents the features we have implemented.

I want you to verify this document thoroughly against the actual codebase.

Don't assume that everything documented has been fully implemented.

For every feature:

- Does the feature actually exist in the code?
- Is it fully implemented or only partially implemented?
- Is it functional or just a UI placeholder?
- Are there important limitations?
- Does the documentation overstate its capabilities?
- Are there features implemented in code but missing from the inventory?

For example, we should not advertise a complete automation system if we only have one small automation feature.

Create a feature-verification matrix:

| Feature | Inventory claim | Actual implementation | Verification | Marketing suitability |
| ------- | --------------- | --------------------- | ------------ | --------------------- |

Classify features as:

- Fully implemented and ready to market.
- Implemented with limitations.
- Partially implemented.
- Planned but not implemented.
- Not found or unsupported by evidence.

Check important flows, API implementations and relevant code rather than judging only from frontend screenshots.

If `FEATURE_INVENTORY.ms` or the PRD contains inaccurate information, identify the necessary corrections and propose updates.

The marketing website must advertise what we genuinely have, not what we hope to build in the future.

## 7. Product Screenshots and Videos Must Match the New Application

Our main `labOS-app` frontend has recently been redesigned.

The marketing website needs to reflect that new product experience.

Review the latest application in the browser and identify:

- Which screens best demonstrate the product?
- Which workflows deserve visual demonstrations?
- Which screenshots should be replaced?
- Where should we use actual product videos?
- Where would an interactive product preview be more convincing?
- What UI details would help customers understand the product?

Don't use old screenshots, outdated UI or generic stock dashboard images.

Our marketing visuals should feel like a direct extension of the actual product.

If a feature is still partially implemented, don't present an idealized mockup as an existing working capability.

## 8. Marketing Strategy and Content Direction

The website should not simply list features.

It should communicate:

- Who labOS is for.
- What problems it solves.
- Why those problems matter.
- How life/work becomes easier with labOS.
- What differentiates us.
- Why customers should trust us.
- Why they should choose us instead of alternatives.

Research our competitors and the expectations of potential international customers.

Investigate:

- Competitor positioning and messaging.
- How competing products present their capabilities.
- Common customer pain points.
- What creates purchasing confidence.
- What information customers need before booking a demo or purchasing.
- Pricing and conversion strategies.
- Relevant international market expectations.

Consider foreign markets and international customers in our positioning and design.

Do not make unsupported claims about compliance, customer numbers, integrations, market leadership, testimonials or product capabilities.

If evidence is missing, identify what we need to validate or obtain.

## 9. Establish a Distinctive Visual and Content Direction

Based on all the research, propose a cohesive direction for the complete marketing website.

This should include:

- Brand personality and visual identity.
- Color palette and typography.
- Layout and spacing system.
- Animation and motion principles.
- 3D and video direction.
- Landing page storytelling concept.
- Page structure and navigation.
- Product presentation strategy.
- Feature and solution pages.
- Calls to action and conversion flow.
- Mobile and responsive experience.

The website should feel premium, mature, modern and trustworthy.

Avoid generic AI-generated SaaS layouts, repetitive feature cards, excessive gradients, unnecessary glassmorphism and random animations.

I want a recognizable identity that people can remember.

## 10. PRD and Documentation Alignment

Review our PRD and product documentation against:

- What is actually implemented.
- What the startup is currently building.
- Our intended product direction.
- Our international market ambitions.

Identify inconsistencies, outdated requirements and missing important information.

Recommend what should be corrected or added so our product documentation, actual implementation and marketing direction all communicate the same reality.

Do not silently invent new product commitments.

## 11. Expected Deliverables — Before Implementation

Prepare a detailed but understandable proposal containing:

1. Understanding of labOS and its actual value proposition.
2. Complete existing marketing website audit.
3. Research of exceptional marketing websites and 3D experiences.
4. A comparison of relevant creative and technical approaches.
5. Feature inventory verification report.
6. PRD and documentation gap analysis.
7. Recommended marketing positioning and messaging.
8. Proposed visual identity and design system.
9. Proposed landing page storytelling concept.
10. Page-by-page redesign strategy.
11. Recommended skills, MCPs, plugins and libraries.
12. Performance, accessibility and mobile considerations.
13. A prioritized implementation roadmap.

For the landing page, provide a section-by-section storyboard explaining what visitors see, how the scene transitions, what message is communicated and which actual product feature is demonstrated.

Use references and visual mockups where appropriate so we can evaluate the proposed experience rather than relying only on descriptions.

## 12. Working Principles and Final Restrictions

- Don't blindly agree with my initial ideas.
- Recommend what is genuinely best for the product.
- Research first, design second, implement last.
- Use installed capabilities automatically when relevant.
- Ask for approval before installing new tools.
- Keep every claim aligned with actual implementation.
- Do not sacrifice performance for visual effects.
- Make the experience responsive, accessible and easy to navigate.
- Avoid unnecessary dependencies and overengineering.
- Do not modify the marketing application during this analysis phase.
- Do not update product documentation without first identifying and explaining the discrepancies and proposed corrections.

I want us to make these decisions together before implementation.

Before finalizing the marketing website's design, I want you to research, explore and compare these three directions: **1. Cinematic 3D Storytelling 2. Premium Editorial Design 3. Hybrid Experience**

**The ultimate goal:** When someone from our target international market visits the labOS website, they should immediately recognize that this is a serious, professionally built product. They should understand the problem it solves, see how it can improve their work, trust what we are promising and feel confident taking the next step toward becoming a customer.

Use simple, natural and human-written language. Explain recommendations clearly without unnecessary jargon or generic AI-style writing.

Start with product understanding, browser inspection, feature verification and deep research. Present your findings and proposed direction first. Implementation is the final phase, after our approval.
