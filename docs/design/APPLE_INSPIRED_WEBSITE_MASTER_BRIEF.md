# APPLE-INSPIRED WEBSITE — MASTER RESEARCH AND IMPLEMENTATION BRIEF
## Standalone AI-directed specification: Apple design DNA, Liquid Glass, motion, interactions, and web engineering

DOCUMENT STATUS: FINAL CONSOLIDATED MASTER BRIEF
RESEARCH DATE: 2026-12-25
INTENDED AUDIENCE: An AI coding agent / senior frontend engineer responsible for designing or upgrading a premium website.
PRIMARY USE: Give this entire document to the implementing AI as a design, engineering, interaction, animation, and quality specification.
SOURCE OF TRUTH: This document is self-contained. It does not require access to the original research conversation or intermediate research documents.
RESEARCH ARCHIVE: https://github.com/marcelosofficial-ctrl/study-laptop-support-campaign/tree/research/apple-design-language-2026-12/research/apple-design-language

======================================================================
0. DIRECT INSTRUCTIONS TO THE IMPLEMENTING AI
======================================================================

You are responsible for creating a website that feels like it belongs to the same broad design family as Apple's best product websites and software experiences.

Do not interpret this assignment as "apply a blur, use a San Francisco-like font, make everything rounded, and add scroll animations."

Your job is to translate Apple's publicly observable design principles and documented platform behaviors into a coherent, high-quality web experience.

The goal is a premium, precise, calm, tactile, layered, responsive, purposeful experience with strong visual storytelling, excellent typography, refined motion, and carefully controlled materials.

You must:
1. Inspect the existing codebase and understand the actual project before changing anything.
2. Preserve existing product identity, content, information architecture, working features, routes, integrations, SEO, and functioning behavior unless the owner explicitly authorizes a change.
3. Do not rebuild from scratch merely because a new architecture or framework is fashionable.
4. Determine the existing framework, dependency versions, routing, build system, styling approach, components, assets, and deployment environment before making implementation choices.
5. Use the existing technology stack whenever reasonably possible.
6. Establish a reusable design system before styling individual page sections.
7. Treat content and task completion as more important than visual effects.
8. Use Liquid Glass selectively, principally for functional interface surfaces.
9. Treat motion as a coherent interaction system, not a collection of unrelated animations.
10. Implement responsive, accessible, performant behavior with useful fallbacks.
11. Test the actual website in real browsers and at real viewport sizes.
12. Preserve a rollback path and avoid destructive changes.

Do not copy Apple's logos, trademarks, exact proprietary assets, or claim affiliation with Apple. The objective is design inspiration and technical understanding, not impersonation or deceptive brand presentation.

## 0.1 Evidence and honesty rules

There are three distinct categories of knowledge in this brief:

A. OFFICIAL APPLE FACTS
Apple's HIG, Developer Documentation, WWDC sessions and public APIs describe Apple's documented design intentions and platform behavior. Treat these as authoritative for what Apple publicly documents.

B. WEB PLATFORM FACTS
W3C/MDN/browser documentation describes what browser APIs and rendering behavior actually support. This is authoritative for browser implementation, subject to current browser-version differences.

C. INDEPENDENT RECONSTRUCTION / DESIGN INFERENCE
GitHub repositories and third-party demos show how developers can approximate visual effects and interactions. They do not reveal Apple's private source code or prove how Apple's internal renderer works.

Never present an independent SDF, GLSL shader, SVG filter, easing value, design token, or third-party clone as Apple's actual internal implementation unless supported by official documentation.

Apple does not publish the complete proprietary Liquid Glass compositor/shader implementation or the production code for its marketing websites. Reconstruct the observable principles; do not invent internal details.

======================================================================
1. THE CORE DESIGN THESIS: WHAT MAKES A PRODUCT FEEL LIKE APPLE
======================================================================

Apple-like quality is a coordinated system, not a single visual style.

The identity emerges from the coordination of:
- product purpose;
- information architecture;
- visual hierarchy;
- typography;
- proportions and spacing;
- geometry and shape;
- color and appearance;
- materials and depth;
- light, imagery and art direction;
- interaction behavior;
- animation and spatial continuity;
- responsive adaptation;
- accessibility;
- performance;
- meticulous implementation quality.

Core model:
APPLE-LIKE QUALITY = coherent design decisions + consistent system behavior + exceptional craft.

This is a conceptual model, not a literal formula.

A page may be dramatic, colorful, cinematic, immersive, or minimal and still feel Apple-inspired if the decisions are controlled and coherent. Minimalism is not the definition. Empty space, white backgrounds, rounded cards, gradients, and blur are not sufficient.

## 1.1 Apple's Human Interface Guidelines principles

Use these principles as design constraints:

PURPOSE
- Every section and interaction must have an identifiable objective.
- Remove elements that do not serve a user goal, communication, feedback, or purposeful emotional impact.

AGENCY
- Give users control.
- Keep interactions predictable.
- Allow cancellation, reversal, dismissal, and recovery where appropriate.
- Do not force visitors through decorative sequences.

RESPONSIBILITY
- Respect privacy, trust, accessibility and user context.
- Make states and outcomes understandable.
- Do not make the interface dependent on visual effects that some users cannot perceive.

FAMILIARITY
- Use recognizable interface conventions.
- Do not invent new controls without a good reason.
- Use consistent language and placement.

FLEXIBILITY
- Adapt to devices, screen sizes, orientations, input modes and accessibility preferences.
- Design mobile and desktop deliberately, not as one layout scaled down.

SIMPLICITY
- Remove unnecessary complexity.
- Establish a strong hierarchy.
- Reveal detail progressively.

CRAFT
- Precisely align, crop, space, animate and compose everything.
- No broken interactions, awkward wrapping, jumpy loading, inconsistent radii, or half-finished states.

DELIGHT
- Add appropriate personality and satisfying feedback.
- Delight must not compromise clarity, speed, or agency.

These principles interact. Do not maximize one while ignoring the others.

Official reference:
https://developer.apple.com/design/human-interface-guidelines/

## 1.2 Product marketing versus application design

Use two distinct Apple references for different jobs.

APPLE MARKETING / PRODUCT WEBSITES ARE REFERENCES FOR:
- editorial headlines;
- cinematic product photography;
- high-quality product video;
- 3D product presentation;
- product storytelling;
- scroll-driven demonstrations;
- progressive feature disclosure;
- carefully staged visual reveals;
- dramatic section transitions;
- art direction and lighting;
- conversion paths and product decision content.

APPLE NATIVE APPLICATIONS / HIG ARE REFERENCES FOR:
- navigation;
- controls;
- information hierarchy;
- text readability;
- interaction behavior;
- predictable states;
- accessibility;
- platform adaptation;
- task completion;
- system conventions.

For a website, combine the editorial and storytelling capabilities of marketing pages with the usability and interaction discipline of native software.

## 1.3 Content layer versus functional interface layer

Maintain a clear conceptual distinction:

CONTENT LAYER:
- headings and body copy;
- articles and information;
- product imagery and media;
- demonstrations;
- technical specifications;
- data and user-created content;
- page-specific visual storytelling.

FUNCTIONAL INTERFACE LAYER:
- navigation;
- toolbars;
- menus;
- search;
- floating actions;
- contextual controls;
- overlays and other interface chrome.

The content should remain the subject. Functional controls can be visually separated and can float above content. Liquid Glass is most appropriate for selected functional surfaces, not as a blanket treatment for all content.

Official Apple materials:
https://developer.apple.com/design/human-interface-guidelines/materials
https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass

======================================================================
2. DESIGN SYSTEM ARCHITECTURE
======================================================================

Before styling every page separately, build a coherent reusable system.

## 2.1 Design tokens

Create central tokens for:
- color roles;
- typography;
- spacing;
- content widths;
- section spacing;
- corner radii;
- borders and separators;
- shadows/elevation;
- glass material;
- motion durations and easing;
- spring behavior;
- z-index/layering;
- breakpoints;
- focus rings;
- responsive media behavior.

Illustrative token architecture:

    :root {
      /* Typography */
      --font-ui: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --font-display: var(--font-ui);

      /* Content widths */
      --content-width: 1200px;
      --reading-width: 720px;

      /* Spacing scale */
      --space-1: 4px;
      --space-2: 8px;
      --space-3: 12px;
      --space-4: 16px;
      --space-5: 24px;
      --space-6: 32px;
      --space-7: 48px;
      --space-8: 64px;
      --space-9: 96px;
      --space-10: 128px;

      /* Geometry */
      --radius-small: 10px;
      --radius-control: 14px;
      --radius-panel: 22px;
      --radius-large: 32px;
      --radius-pill: 999px;

      /* Semantic color roles: tune to product identity */
      --color-canvas: #f5f5f7;
      --color-surface: #ffffff;
      --color-text: #1d1d1f;
      --color-text-secondary: #6e6e73;
      --color-separator: rgba(0, 0, 0, 0.10);
      --color-accent: #0071e3;

      /* Elevation */
      --shadow-subtle: 0 4px 18px rgba(0,0,0,.06);
      --shadow-floating: 0 12px 36px rgba(0,0,0,.12);

      /* Glass baseline: heuristic, not Apple's published values */
      --glass-blur: 18px;
      --glass-saturation: 145%;
      --glass-fill: rgba(245, 248, 255, .18);
      --glass-border: rgba(255, 255, 255, .26);
      --glass-highlight: rgba(255, 255, 255, .38);

      /* Motion */
      --motion-micro: 140ms;
      --motion-standard: 260ms;
      --motion-spatial: 420ms;
      --ease-ui: cubic-bezier(.2, .8, .2, 1);
      --ease-spatial: cubic-bezier(.2, .75, .25, 1);
    }

Values are starting heuristics for a project, not Apple's official tokens. Tune them to the existing site, content, device tests and reference design.

## 2.2 Semantic color system

Define colors by meaning rather than repeating raw values across components.

At minimum:
- page background;
- main surface;
- raised surface;
- primary text;
- secondary text;
- tertiary/disabled text;
- separator;
- primary accent;
- interactive accent;
- focus;
- success;
- warning;
- error;
- glass tint;
- dark appearance equivalents.

Dark Mode must be designed separately. Do not blindly invert the light palette. Re-evaluate contrast, surface layering, borders, image treatment, shadows and translucency.

Official:
https://developer.apple.com/design/human-interface-guidelines/color
https://developer.apple.com/design/human-interface-guidelines/dark-mode

## 2.3 Typography system

Use a disciplined type scale:
- display/hero;
- section headline;
- subsection heading;
- lead/intro text;
- body;
- small body;
- label;
- metadata/caption.

Rules:
- Use a compact font family vocabulary.
- Choose a system stack or appropriately licensed font.
- San Francisco is Apple's system type family; do not assume the font is installed on non-Apple platforms or redistribute proprietary font files.
- Control line height, tracking, line length, weight and wrapping.
- Keep paragraph widths readable.
- Do not use ultra-light weights where legibility suffers.
- Scale text responsively and preserve hierarchy across widths.
- Do not copy screenshot sizes without considering actual content and responsive layout.

Official:
https://developer.apple.com/design/human-interface-guidelines/typography/

## 2.4 Geometry and layout

- Use a limited, consistent set of radii.
- Distinguish capsule, rounded rectangle, circular and bespoke shapes.
- Nested shapes should feel concentric and intentional.
- A generic CSS border-radius is not automatically Apple's continuous/superellipse geometry.
- Align sections to shared page boundaries.
- Use a defined vertical spacing scale.
- Establish maximum reading widths.
- Use whitespace to communicate grouping and emphasis.
- Avoid excessive card nesting.
- Avoid arbitrary independent margins.
- Make mobile layouts a designed composition.

Official:
https://developer.apple.com/design/human-interface-guidelines/layout

## 2.5 Iconography

- Use one coherent icon system.
- Keep symbol weights, sizes and alignment consistent.
- Use icons with recognizable meanings.
- Provide accessible names for icon-only controls.
- Use symbol animation to communicate meaningful state changes.
- SF Symbols is an Apple platform symbol library; do not assume it is universally available for arbitrary web distribution.
- Use an appropriate licensed web icon set or controlled custom SVGs for the website.

Official:
https://developer.apple.com/sf-symbols/
https://developer.apple.com/design/human-interface-guidelines/icons

======================================================================
3. LIQUID GLASS — DOCUMENTED BEHAVIOR AND DESIGN RULES
======================================================================

## 3.1 What Liquid Glass is

Apple publicly describes Liquid Glass as a dynamic material that:
- allows background content to remain visible;
- blurs and adjusts luminosity of content behind it;
- reflects colors and light from surrounding content;
- reacts to touch and pointer interactions;
- responds to visual context and interface layering;
- supports fluid shape transitions and morphing;
- forms a distinct functional layer for navigation and controls;
- adapts to platform accessibility and appearance behavior.

It is not simply a white rectangle with opacity and blur.

Official:
https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views
https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
https://developer.apple.com/design/human-interface-guidelines/materials

## 3.2 Regular versus Clear

REGULAR:
- Intended as the general-purpose material.
- Blurs and adjusts background luminosity for legibility.
- Appropriate for navigation, toolbars, sidebars, menus, text-bearing controls and general functional UI.

CLEAR:
- More transparent.
- Preserves visibility of visually rich photos/video/media.
- Use over media rather than busy text content.
- A bright background may need a dimming layer to preserve contrast.

Do not implement these merely as two alpha values and claim they are equivalent to the native Apple materials. Apple's native variants are system-defined and context-aware.

## 3.3 Key usage rules

- Prefer glass for functional controls, not all content surfaces.
- Do not make every card and section translucent.
- Use the material sparingly.
- Keep foreground text and symbols readable.
- Avoid too many colored/tinted controls.
- Use accent tint for selected/important actions only.
- Avoid crowding and uncontrolled overlapping.
- Maintain geometry consistency.
- Use a more opaque treatment when background content compromises legibility.
- Test on busy, bright, dark, colorful and moving backgrounds.
- Provide fallbacks for reduced transparency and unsupported browsers.

======================================================================
4. NATIVE APPLE LIQUID GLASS APIS — REFERENCE ONLY
======================================================================

These are native app APIs, not browser APIs.

SwiftUI:
- View.glassEffect(_:in:)
- Glass
- GlassEffectContainer
- glassEffectUnion(id:namespace:)
- glassEffectID(_:in:)
- glassEffectTransition(_:)
- .glass button style
- .glassProminent button style
- standard platform bars, toolbars, sheets, popovers and controls.

Conceptual examples:

    Text("Hello")
        .padding()
        .glassEffect()

    Text("Actions")
        .padding()
        .glassEffect(in: .rect(cornerRadius: 16))

    Label("Continue", systemImage: "arrow.right")
        .padding()
        .glassEffect(.regular.tint(.blue).interactive())

Grouped shapes:

    GlassEffectContainer(spacing: 32) {
        HStack(spacing: 24) {
            Image(systemName: "scribble.variable")
                .frame(width: 56, height: 56)
                .glassEffect()

            Image(systemName: "eraser.fill")
                .frame(width: 56, height: 56)
                .glassEffect()
        }
    }

Key concepts:
- GlassEffectContainer groups related glass rendering and allows shapes to interact/morph.
- glassEffectUnion allows multiple views with matching IDs/shapes/materials to contribute to a combined shape.
- glassEffectID establishes identity for coordinated transitions.
- GlassEffectTransition supports matched geometry or materialize-style insertion/removal.
- Modifier order matters: apply glass effect after relevant appearance modifiers when using its container.
- Prefer native system controls where building a native Apple app; do not unnecessarily recreate system materials.

UIKit public APIs include UIGlassEffect, UIGlassContainerEffect, glass button configurations, and related background/scroll-edge components.
AppKit exposes NSGlassEffectView and NSGlassEffectContainerView.

The website cannot call these APIs directly. Use the following web approximation strategy instead.

Official:
https://developer.apple.com/documentation/swiftui/view/glasseffect(_:in:)
https://developer.apple.com/documentation/swiftui/glass
https://developer.apple.com/documentation/swiftui/glasseffectcontainer
https://developer.apple.com/documentation/swiftui/view/glasseffectunion(id:namespace:)
https://developer.apple.com/documentation/swiftui/view/glasseffectid(_:in:)
https://developer.apple.com/documentation/swiftui/glasseffecttransition
https://developer.apple.com/documentation/appkit/nsglasseffectview

======================================================================
5. LIQUID GLASS WEB IMPLEMENTATION — TECHNICAL STRATEGY
======================================================================

A browser website cannot invoke native SwiftUI/UIKit/AppKit Liquid Glass. It must approximate the observable material using browser rendering primitives.

Choose technology based on background source, desired fidelity, browser support, and cost.

## 5.1 Approach A: CSS backdrop-filter — dependable baseline

Use for:
- navigation;
- floating controls;
- small toolbars;
- search surfaces;
- functional capsules;
- a small number of contextually appropriate floating panels.

Starting pattern:

    .glass-surface {
      background: rgba(245, 248, 255, 0.16);
      -webkit-backdrop-filter:
        blur(18px) saturate(150%) brightness(1.08);
      backdrop-filter:
        blur(18px) saturate(150%) brightness(1.08);
      border: 1px solid rgba(255,255,255,0.24);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.32),
        0 8px 28px rgba(0,0,0,0.10);
    }

    @supports not ((backdrop-filter: blur(1px))) {
      .glass-surface {
        background: rgba(245,248,255,0.94);
      }
    }

The numbers are design variables, not Apple constants.

Important:
- The element must have a transparent/partially transparent background to reveal filtered pixels behind it.
- backdrop-filter uses content behind the element within browser backdrop-root rules.
- Ancestor filters, opacity, masks, transforms and stacking behavior can affect backdrop sampling.
- Test fixed/sticky headers, stacking contexts, nested surfaces, clipping and scrolling.
- Large blur regions can be expensive.
- Always provide a normal opaque or mostly opaque fallback.

MDN:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter

## 5.2 Approach B: SVG displacement maps — optional enhancement

SVG feDisplacementMap shifts pixels using an input map's channels.

Conceptual mapping:
    P'(x,y) = P(
      x + scale * (X_channel(x,y) - 0.5),
      y + scale * (Y_channel(x,y) - 0.5)
    )

Common pattern:
- red channel encodes X displacement;
- green channel encodes Y displacement;
- 0.5 represents no shift;
- values above/below 0.5 move in opposing directions;
- scale controls displacement magnitude.

Useful SVG filter primitives:
- feImage;
- feDisplacementMap;
- feColorMatrix;
- feBlend;
- feGaussianBlur.

An SDF can be used to generate the map, concentrating distortion near a rounded shape's edge.

CRITICAL BROWSER COMPATIBILITY:
Do not depend on backdrop-filter: url(#svgFilter) as the only glass implementation. Chrome's modern web guidance (updated 2026-11-17) documents that SVG filter references in backdrop-filter are not applied in Safari and Firefox. WebKit bug 297732 also records this compatibility issue. Verify current real-browser support before using it.

https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/teaser
https://bugs.webkit.org/show_bug.cgi?id=297732
https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap

Use as progressive enhancement only when target browser testing confirms the full effect works. A CSS syntax check is not proof of correct rendering.

## 5.3 Approach C: WebGL / GPU custom shader

Use when:
- the background is a Canvas/WebGL scene;
- a hero/product scene is already rendered as a GPU texture;
- real refraction is an important visual differentiator;
- complexity and device performance justify it.

A typical independent optical pipeline:
1. Render the background into a texture/framebuffer.
2. Define pane geometry, often a rounded rectangle SDF.
3. Estimate edge normals or a normal map.
4. Generate edge-localized displacement.
5. Sample background at shifted texture coordinates.
6. Optionally separate RGB channel sample positions slightly.
7. Composite tint and specular highlights.
8. Render the foreground content in an unaffected, readable layer.

This is an implementation model, not a claim about Apple's proprietary internal pipeline.

SDF is a practical technique:
    vec2 q = abs(p) - (halfSize - radius);
    float d = length(max(q, 0.0))
            + min(max(q.x, q.y), 0.0)
            - radius;

d < 0 inside, d = 0 at edge, d > 0 outside.

A finite-difference gradient can estimate the shape normal. Use that normal to compute a small edge-localized texture offset. Keep the central region mostly stable. Do not warp important foreground text.

Limitations:
- A WebGL shader cannot automatically sample arbitrary live DOM text/images/divs.
- A canvas-only lens library may only affect canvas content.
- Capturing arbitrary DOM to textures requires a separate architecture and may have cross-origin/security/performance limitations.
- WebGL consumes GPU resources and memory; device pixel ratio needs control.
- Do not copy GPU pixels back to CPU every frame.

## 5.4 Approach D: recommended hybrid

Recommended for a general responsive website:
- CSS backdrop-filter is the default material for supported functional surfaces.
- Use tint, subtle edge highlights, restrained borders and shadows to create depth.
- Use SVG displacement only when verified for the target browser.
- Use WebGL only for selected hero/media scenes where the background is an appropriate texture.
- Use static/opaque fallback for Safari/Firefox where required.
- Keep content cards mostly solid or lightly surfaced.
- Design the component API so effect modes can be changed without rewriting page structure.

## 5.5 Glass design component

Proposed component contract, not an Apple API:

    type GlassSurfaceProps = {
      variant: "regular" | "clear";
      intensity?: "subtle" | "standard" | "rich";
      tint?: string;
      shape?: "capsule" | "rounded-rect" | "circle";
      interactive?: boolean;
      opticalMode?: "css" | "svg" | "webgl" | "auto";
      children: React.ReactNode;
    };

Internal rules:
- auto defaults to CSS.
- SVG only after exact feature/render support is verified.
- WebGL only when the visual source can actually be sampled.
- Keep tint, blur, displacement, highlight and shape independent.
- Centralize parameters into design tokens.
- Use real semantics for buttons/links.
- Include opaque fallback.
- Include reduced-transparency behavior where possible.
- Keep glass away from essential text if the optical layer distorts it.

## 5.6 Optical treatment: what each layer means

BACKGROUND SAMPLING
The effect needs to see pixels behind the surface.

GEOMETRY
Pane shape, corner radius, bounds and bevel define the material region.

EDGE NORMALS / REFRACTION
Independent shader demos use shape gradients/normals to shift image sampling near edges.

CHROMATIC DISPERSION
RGB channels can be shifted differently for a subtle optical separation. Use extremely sparingly.

BLUR
Blur softens high-frequency background information; it is not refraction.

TINT / LUMINOSITY / SATURATION
Provide contrast and context. Avoid a flat white overlay that erases background colors.

SPECULAR EDGE LIGHT
A faint inset highlight, weaker opposite edge, subtle glint, and controlled shadow can imply thickness and light direction.

FOREGROUND
Keep text/icons crisp and legible. Do not distort the actual controls with the background lens.

These are general computer-graphics techniques. Apple's exact proprietary optical equations and render graph are not publicly established.

======================================================================
6. MOTION DNA — WHAT MAKES ANIMATION FEEL NATURAL
======================================================================

The objective is continuity between user intention, input, movement, state change and rest.

Apple's documented motion principles:
- responsiveness;
- redirectability;
- interruptibility;
- spatial consistency;
- directional hinting;
- anticipation;
- one-to-one gesture tracking;
- velocity/momentum;
- continuous feedback;
- purposeful, optional, brief and precise motion.

Official:
https://developer.apple.com/design/human-interface-guidelines/motion
https://developer.apple.com/videos/play/wwdc2018/803/
https://developer.apple.com/videos/play/wwdc2023/10158/
https://developer.apple.com/videos/play/wwdc2024/10145/

## 6.1 Motion communicates, rather than decorates

Before adding an animation, identify its purpose:
- communicate status;
- show feedback;
- explain a spatial relationship;
- guide attention;
- reveal content;
- teach an interaction;
- preserve object identity;
- support product storytelling.

If the animation has no identifiable purpose, omit it.

Users must not have to wait for a decorative animation before continuing.

## 6.2 Responsiveness

- Provide immediate visual feedback on press, tap, drag and state change.
- Do not wait until a gesture ends to acknowledge it.
- Do not put expensive synchronous work in high-frequency event handlers.
- Load/prewarm critical assets before their reveal.
- Keep scroll-linked motion synchronized with scrolling.

## 6.3 Redirectability and interruption

- A user can change direction or intent during animation.
- Retarget from the current visual position, not from an obsolete start point.
- Support reverse/cancel/dismiss where appropriate.
- Keep controls functional during movement.
- Transfer velocity into a new spring where appropriate.
- Clean up animation state on unmount, route change and pointer cancellation.

## 6.4 Spatial consistency

- Preserve direction and object identity between states.
- A view entering from one direction should usually exit back through a coherent reciprocal path.
- A thumbnail can visually expand into its detail view.
- A selected underline can move to the new selected tab.
- Avoid arbitrary unrelated fade/slide sequences for reciprocal actions.

## 6.5 One-to-one direct manipulation

While an element is being dragged, its position should follow the pointer/finger directly with minimal latency.

Keep the initial grab offset. Do not make the item lag behind an easing curve while held. When released, the gesture can hand over to inertia or a spring.

## 6.6 Motion types — use the right model

TIME-BASED:
A button response, modal entrance, small reveal.

GESTURE-DRIVEN:
A drag, sheet pull, pointer-rotated object.

INERTIAL / SETTLING:
A released draggable card settling to a snap point.

SCROLL-LINKED:
A model rotation tied exactly to scroll progress.

SCROLL-TRIGGERED:
A short reveal starting when a section enters view.

STATE / LAYOUT TRANSITION:
A card expanding or an image moving to a detail view.

KEYFRAMED / MEDIA:
A deliberately choreographed multi-stage product story.

Do not use one library or easing curve for all of these categories.

======================================================================
7. SPRING PHYSICS AND ANIMATION CONTINUITY
======================================================================

A common mass-spring-damper model:

    m * x'' + c * x' + k * (x - target) = 0

Where:
- m = mass/inertia;
- c = damping;
- k = stiffness;
- x = current animated value;
- x' = velocity;
- x'' = acceleration;
- target = final value.

Damping ratio:
    zeta = c / (2 * sqrt(m * k))

Conceptually:
- zeta < 1: underdamped; overshoot/oscillation may occur.
- zeta = 1: critically damped; fastest ideal return without oscillation.
- zeta > 1: overdamped; no oscillation but slower return.

Apple's designer-facing spring controls use response, damping/bounce and initial velocity concepts.

Key insight from WWDC23:
A spring is useful not just because it can bounce. It can maintain position and velocity continuity as the destination changes. Gesture velocity can become initial velocity for the spring. If the user redirects an object mid-flight, it can move toward its new target without an unnatural sudden stop.

Rules:
- Start with little or no bounce.
- Add modest overshoot only where gesture momentum or meaning justifies it.
- Use springs for interactive/retargetable movement.
- Use easing curves for discrete, authored transitions with fixed endpoints.
- Use linear mapping for exact scroll-progress movement or constant-speed indicators.
- Use keyframes for intentional product choreography.

Suggested project motion token heuristics, NOT Apple's published constants:
- micro feedback: about 100–180ms;
- standard state change: about 180–320ms;
- spatial transition: about 300–550ms;
- long product-story animation: driven by scroll distance, not elapsed time.
Tune to actual component size, motion distance, input frequency, and task.

## 7.1 Native SwiftUI animation references

Native app APIs:
- withAnimation;
- .animation(_:value:);
- Transaction;
- transition(_:);
- matchedGeometryEffect;
- PhaseAnimator;
- KeyframeAnimator;
- ScrollTransition;
- symbolEffect;
- interactiveSpring and related spring models.

Use matchedGeometryEffect when two views represent the same conceptual object across layout states. IDs must be stable and meaningful.

Use PhaseAnimator for discrete phases. Use KeyframeAnimator for multi-property authored sequences. Do not run expensive computation in per-frame animation closures.

Use symbol effects when the symbol animation communicates a state change, such as activity, sending, success, or progress.

These native APIs are conceptual references for web equivalents; they cannot be called from a browser page.

======================================================================
8. WEB MOTION TECHNOLOGY — CHOOSE WITH INTENTION
======================================================================

Do not install every animation library. Choose one primary orchestration system compatible with the existing codebase, then use browser-native CSS/WAAPI for simple work.

## 8.1 CSS transitions and keyframes

Best for:
- hover, focus and pressed states;
- simple opacity and transform transitions;
- small local reveals;
- uncomplicated repeated states.

Example:

    .button {
      transition:
        transform 180ms cubic-bezier(.2,.8,.2,1),
        opacity 180ms ease,
        background-color 180ms ease;
    }

    .button:hover {
      transform: translateY(-1px);
    }

    .button:active {
      transform: scale(.98);
    }

Use transforms/opacity where possible. Avoid layout shifts for press feedback.

## 8.2 Web Animations API

Use when explicit browser-native playback control is needed without a full library.

    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(18px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      {
        duration: 320,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "both"
      }
    );

    animation.pause();
    animation.reverse();
    animation.cancel();

Relevant APIs include KeyframeEffect, Animation, AnimationTimeline, Element.animate(), play(), pause(), reverse(), cancel(), finish(), currentTime and playbackRate.

## 8.3 requestAnimationFrame

Use only for custom per-frame simulation or rendering that cannot be expressed by CSS/WAAPI/library.

    let previousTime = null;
    let rafId = 0;

    function tick(timestamp) {
      const dt = previousTime == null
        ? 0
        : Math.min((timestamp - previousTime) / 1000, 0.032);

      previousTime = timestamp;
      updateSimulation(dt);
      render();
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    // Cleanup:
    cancelAnimationFrame(rafId);

Rules:
- Use the timestamp/delta; never move by a fixed number of pixels per frame.
- Clamp unusually large dt after tab suspension.
- Batch reads before writes.
- Avoid forced synchronous layout.
- Stop loops when hidden/offscreen if the effect is not needed.
- Clean up on unmount.
- Avoid implementing a custom loop when CSS/WAAPI already solves the problem.

## 8.4 GSAP / ScrollTrigger

Use when complex timelines, precise choreography, pinning and scroll scrubbing are justified.

Strengths:
- multi-element timelines;
- labels and overlap;
- scrubbed scroll sequences;
- pinning;
- snap to labels;
- callbacks and velocity;
- DOM/SVG/3D coordination.

ScrollTrigger concepts:
- trigger;
- start/end;
- scrub;
- pin;
- snap;
- callbacks;
- getVelocity();
- refresh();
- invalidateOnRefresh.

Example:

    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({
      scrollTrigger: {
        trigger: ".product-story",
        start: "top top",
        end: "+=1200",
        scrub: 0.4,
        pin: true
      }
    })
    .to(".product-model", {
      rotateY: 35,
      scale: 1.08,
      ease: "none"
    })
    .to(".product-copy", {
      opacity: 1,
      y: 0
    }, "<");

Rules:
- Use one coordinated timeline per meaningful story.
- Use labels for semantic stages.
- Use scrub for true scroll-linkage.
- Keep pins limited.
- Animate descendants inside a pinned container when practical.
- Never replace native scrolling with custom scroll simulation just to look smooth.
- Call refresh after genuine size/layout changes, not every frame.
- Use gsap.context() or useGSAP() and revert/cleanup.
- Scope selectors to component references.
- Use gsap.matchMedia() for responsive and reduced-motion variants.
- Remove tickers/listeners on unmount.
- Test short screens and touch devices.

## 8.5 Motion for React (Framer Motion successor)

Use when the website is React-based and declarative gestures/layout animation are useful.

Relevant features:
- motion components;
- whileHover / whileTap;
- drag, constraints, elasticity and momentum;
- MotionValues;
- useSpring;
- useScroll;
- useTransform;
- useMotionValueEvent;
- layout and layoutId;
- AnimatePresence;
- useReducedMotion.

Scroll-linked example:

    const { scrollYProgress } = useScroll();
    const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0% 50%"
        }}
      />
    );

Spring smoothing example:

    const { scrollYProgress } = useScroll();

    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 120,
      damping: 28,
      skipInitialAnimation: true
    });

Caution: spring smoothing adds lag. Do not use it where the animation must exactly track scroll. Avoid React state updates on every frame; use MotionValues or browser timelines.

## 8.6 Selection rule

- Tiny hover/press/focus: CSS.
- Simple one-time reveal: CSS or Motion whileInView.
- React shared-layout transition: Motion layout/layoutId.
- Browser DOM/page transition: View Transition API when compatible with routing architecture.
- Custom browser-native sequence: WAAPI.
- Complex scroll/pin/story timeline: GSAP ScrollTrigger.
- Interactive draggable spring: Motion drag or a carefully implemented Pointer Events + spring system.
- Native Apple app: SwiftUI/UIKit native APIs.
- 3D model: Three.js/React Three Fiber only when the model and interaction genuinely add value.

Do not run GSAP and Motion against the same DOM properties. Establish one owner per animated property.

======================================================================
9. SCROLL-DRIVEN STORYTELLING
======================================================================

## 9.1 Triggered versus linked

SCROLL-TRIGGERED:
- begins when a threshold is crossed;
- may continue independently of exact scroll progress;
- example: heading reveal on entry.

SCROLL-LINKED:
- progress directly follows scroll position;
- reverses as the visitor scrolls backwards;
- example: product rotates with scroll.

Use the right model.

## 9.2 CSS scroll-driven animations

The Scroll-driven Animations CSS model supports scroll progress and view progress timelines.

Relevant concepts:
- scroll();
- view();
- scroll-timeline;
- view-timeline;
- animation-timeline;
- animation-range.

Example:

    @keyframes reveal {
      from {
        opacity: 0;
        transform: translateY(24px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 100%;
    }

Always provide a content-visible default and feature-detect. Browser versions evolve; verify current support at implementation time.

## 9.3 Motion useScroll

Use to expose page/target scroll positions and progress; map them through useTransform. Add useSpring only when deliberate smoothing is desired.

## 9.4 GSAP scrub/pin

Use for complex coordinated timelines where model motion, copy, video, lighting and labels must stay in sync. Scrub binds animation progress to scroll. Numeric scrub adds catch-up smoothing. Snap can move to labels after scrolling pauses but should not make scrolling feel controlled by the page.

## 9.5 No scroll-jacking

- Keep native page scrolling.
- Do not cancel wheel/touch scrolling merely to force a custom experience.
- Do not disable browser history or scroll restoration.
- Use sticky/pin only where it improves storytelling.
- Preserve keyboard reading order.
- Ensure content is reachable at zoom and short viewports.
- Provide static alternatives for reduced motion.

## 9.6 Recommended product story sequence

1. Introduce product and value proposition.
2. Establish one main visual focus.
3. Reveal one meaningful capability at a time.
4. Connect product state/camera with the explanation.
5. Keep labels and controls aligned with the product.
6. Change camera/material/scale when it reveals information.
7. Build progression through the story.
8. End with useful detail or action.

One pinned visual stage may be appropriate, but the page should remain readable as normal content.

======================================================================
10. 3D, MEDIA, PHOTOGRAPHY AND ART DIRECTION
======================================================================

A premium product experience is not just CSS. Visual assets and light are essential.

## 10.1 Product imagery

- Use high-quality product imagery, video and/or 3D models.
- Preserve appropriate aspect ratios.
- Use intentional crops.
- Establish lighting direction and visual consistency.
- Avoid stretched, low-resolution, watermarked or inconsistent assets.
- Use image loading priorities intentionally.
- Provide dimensions/aspect ratio to avoid layout shifts.
- Use poster frames for videos.
- Lazy-load assets below the fold.

## 10.2 3D

If using Three.js / React Three Fiber:
- Use optimized GLB/GLTF.
- Limit polygon and texture complexity.
- Tune camera framing and lighting.
- Use consistent scale and material.
- Separate user-controlled orbit from scroll-controlled animation.
- Never allow multiple controllers to fight over the same transform.
- Pause/reduce render when offscreen or hidden.
- Use static/poster fallback.
- Reduce DPR and complexity on mobile.
- Test GPU memory, thermals and battery.
- Respect reduced motion.
- Use 3D only where it helps users understand the product.

A high-quality image/video can be superior to an expensive 3D scene. Choose the asset method based on actual product and performance requirements.

## 10.3 Lighting and photography

- Use deliberate key/fill/rim lighting.
- Preserve material separation and texture.
- Use contrast to reveal shape.
- Avoid random gradients and decorative glow.
- Keep image treatments coherent across sections.
- Make product silhouette and details understandable.

======================================================================
11. INTERACTION ENGINEERING
======================================================================

## 11.1 Press, hover, focus

- Press state should respond immediately with a restrained visual change.
- Hover only where hover is supported.
- Touch users must receive equivalent feedback.
- Focus-visible must be clear and persistent.
- Active styles must not cause layout shifts.
- Ensure links navigate and buttons perform actions.
- Do not put click handlers on non-semantic decorative elements.

## 11.2 Drag

For custom drag interactions:
- Use Pointer Events for mouse/pen/touch where appropriate.
- Use setPointerCapture(pointerId).
- Preserve initial pointer-to-element offset.
- Use touch-action deliberately.
- Track position/time/recent velocity.
- Distinguish click and drag with a movement threshold.
- Keep movement 1:1 while pointer is down.
- On release choose a target based on constraints and projected position.
- Hand off release velocity to spring settling.
- Clean up pointercancel, lost capture and component unmount.
- Provide keyboard alternatives to drag-only actions.

## 11.3 Inertia projection

A simple signed constant-deceleration model:

    projectedDistance =
      velocity * abs(velocity) / (2 * deceleration);

    projectedPosition =
      currentPosition + projectedDistance;

This preserves direction for positive/negative velocity. It is a simplified model; units and deceleration must be consistent. Real interfaces may use exponential deceleration or platform-like projection.

## 11.4 Rubber-banding

Beyond a boundary:
- movement becomes increasingly resistant;
- overshoot is finite;
- release returns naturally;
- spring-back is interruptible.

Do not copy arbitrary demo exponents without testing.

## 11.5 Menus, sheets, panels and navigation

- Reveal from the initiating control/location where appropriate.
- Use reciprocal dismiss direction.
- Preserve context and scroll position.
- Allow interruption.
- Keep focus management correct.
- Keep content readable during transition.
- Don't delay core functionality behind choreography.

======================================================================
12. RESPONSIVE DESIGN, ACCESSIBILITY AND FALLBACKS
======================================================================

## 12.1 Responsive rules

Design all important viewports:
- wide desktop;
- laptop;
- tablet;
- narrow mobile;
- short viewport;
- landscape;
- zoomed text.

Do not simply shrink desktop. Reconsider:
- navigation model;
- product image/model size;
- section order;
- text length;
- pinned scene height;
- media crop;
- control arrangement;
- glass surface size;
- animation complexity.

## 12.2 Accessibility

Must include:
- semantic HTML;
- correct headings;
- descriptive link and button text;
- accessible names for icons;
- keyboard navigation;
- visible focus;
- sufficient contrast;
- reduced motion;
- useful behavior when animation is disabled;
- text alternative for media where relevant;
- no essential content hidden until animation;
- no information conveyed exclusively by motion/color;
- support for zoom and enlarged text;
- correct focus after route/dialog transitions.

## 12.3 Reduced motion is a design mode, not a CSS afterthought

Example:

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        scroll-behavior: auto !important;
      }

      .decorative-motion,
      .parallax-layer,
      .autoplay-loop {
        animation: none !important;
        transition: none !important;
      }

      .scroll-reveal {
        opacity: 1 !important;
        transform: none !important;
      }
    }

Also:
- replace large movement with instant state or brief opacity changes;
- disable parallax and unnecessary rotations;
- pause or remove decorative autoplay;
- provide poster/static image;
- ensure content remains visible without JavaScript;
- dynamically honor preference changes;
- add pause controls for prolonged motion/media where appropriate.

## 12.4 Reduced transparency

Where the operating system/browser exposes reduced-transparency preference, make functional glass surfaces more opaque and remove expensive transparency where appropriate. Do not rely on one media query being available everywhere; maintain robust fallback and test target platforms.

======================================================================
13. PERFORMANCE AND CODE QUALITY
======================================================================

## 13.1 Browser rendering model

A simplified pipeline:
1. style;
2. layout;
3. paint;
4. composite.

Prefer transform and opacity for frequent movement/visibility changes where possible. Width, height, top, left and margin can trigger expensive layout work. Filters, large blur, backdrop-filter, masks, shadows, blend modes and clip paths can also be costly.

GPU-accelerated is not the same as free. Extra layers use memory.

## 13.2 Performance rules

- Avoid huge full-screen blur regions.
- Keep number and area of glass surfaces limited.
- Keep animation property ownership unambiguous.
- Avoid animation-driven layout thrashing.
- Batch layout reads before writes.
- Do not update React state on every frame.
- Avoid huge will-change usage.
- Limit WebGL passes and device pixel ratio.
- Stop offscreen loops.
- Lazy-load media and 3D.
- Use video poster frames.
- Avoid copying GPU pixels to CPU per frame.
- Profile real target devices/browsers.
- Check dropped frames, long tasks, CPU/GPU, memory and battery.

## 13.3 Lifecycle and cleanup

Every animation system must clean up:
- GSAP timelines;
- ScrollTriggers;
- ticker callbacks;
- event listeners;
- requestAnimationFrame loops;
- ResizeObservers;
- pointer handlers;
- WebGL contexts and GPU resources;
- media playback;
- IntersectionObservers.

Use React effects/hooks and library context cleanup correctly. Handle SSR: do not access window/document during server render.

## 13.4 Layout stability

- Set image/video dimensions or aspect ratio.
- Preload critical fonts responsibly.
- Avoid late font/layout shifts.
- Reserve space for asynchronous components.
- Refresh scroll measurements after actual layout changes.
- Make animation start/end values valid after responsive reflow.
- Avoid scroll-trigger hiding content before JS is ready.

======================================================================
14. IMPLEMENTATION ARCHITECTURE AND COMPONENT MAP
======================================================================

Adapt this to the actual existing repository and framework; do not impose a framework migration.

Suggested component responsibilities:

APP / PAGE SHELL
- global layout;
- design tokens;
- theme/appearance;
- routing;
- page-level accessibility and focus behavior.

NAVIGATION
- responsive site navigation;
- desktop/mobile behavior;
- optional glass material;
- active route state;
- keyboard operation.

GLASS SURFACE
- reusable visual primitive;
- CSS baseline;
- optional enhanced optical mode;
- opaque/reduced-transparency fallback;
- shape/tint/intensity variants.

BUTTON / LINK
- semantic button and link primitives;
- focus, hover, active, disabled, loading;
- clear primary/secondary hierarchy.

HERO / PRODUCT PRESENTATION
- headline;
- product visual;
- CTA;
- responsive layout;
- optional video/3D;
- no essential content depending on animation.

STORY SECTION
- meaningful content and media;
- optional scroll-linked timeline;
- labels tied to semantic stages;
- non-pinned fallback.

MEDIA / VIDEO
- poster;
- loading/error;
- autoplay/mute/pause rules;
- captions/accessible alternatives where appropriate.

PRODUCT MODEL
- optional 3D;
- color/size/model selection;
- accessible controls;
- static fallback;
- separate input and scroll controller.

DIALOG / SHEET / MENU
- accessible semantics;
- escape/dismiss behavior;
- focus trap/restore where appropriate;
- reciprocal motion.

MOTION UTILITIES
- centralized tokens;
- reusable transitions;
- reduced-motion variants;
- lifecycle cleanup.

Do not create unnecessary abstraction. Reuse should reduce inconsistency, not make simple things harder.

======================================================================
15. IMPLEMENTATION PLAN FOR THE CODING AI
======================================================================

Follow this sequence. Work in bounded stages and validate each one before proceeding.

PHASE A — AUDIT / PRESERVE
1. Inspect repository, branch, package scripts and current working tree.
2. Identify current live/production version and rollback method.
3. Map pages, routes, shared components, assets, state, integrations and CSS.
4. Identify existing visual identity, content and functionality that must remain.
5. Record baseline screenshots at desktop/tablet/mobile if possible.
6. Do not make destructive changes during audit.

PHASE B — DESIGN SYSTEM
1. Define colors and semantic roles.
2. Define typography scale.
3. Define spacing and content widths.
4. Define radii/geometries.
5. Define shadows/materials.
6. Define motion tokens.
7. Build/adjust primitives.
8. Verify existing pages are not broken.

PHASE C — LAYOUT AND VISUAL HIERARCHY
1. Improve global spacing and page structure.
2. Improve typography and content hierarchy.
3. Improve image/video quality and art direction.
4. Improve alignment and proportions.
5. Make sections feel part of one composition.
6. Avoid introducing decorative glass everywhere.

PHASE D — LIQUID GLASS
1. Implement CSS baseline for functional surfaces.
2. Add regular/clear-like variants.
3. Add accessible opaque fallback.
4. Test Safari/Firefox/Chromium.
5. Only then decide whether selected SVG or WebGL enhancement is worth the complexity.
6. Do not let glass distort content or destroy readability.

PHASE E — MOTION / INTERACTION
1. Implement consistent press/hover/focus states.
2. Implement transitions where spatial continuity matters.
3. Add spring-based direct manipulation if there is a genuine draggable interaction.
4. Add scroll-triggered reveals sparingly.
5. Add scroll-linked product timeline only where it supports storytelling.
6. Keep native scrolling.
7. Add reduced-motion variant.
8. Validate cleanup and interruption.

PHASE F — RESPONSIVE / ACCESSIBILITY / PERFORMANCE
1. Test actual viewport widths and short heights.
2. Test keyboard and screen readers where available.
3. Test reduced motion and high contrast.
4. Test mobile GPUs and low-power devices.
5. Inspect console, network, layout shifts and performance.
6. Fix regressions.

PHASE G — FINAL POLISH
1. Compare screenshots to reference direction.
2. Inspect micro spacing and alignment.
3. Verify image crops and video frame positions.
4. Verify all states and routes.
5. Verify loading/error/empty states.
6. Remove unused dependencies and dead code introduced during work.
7. Produce a clear change log and rollback instructions.

Do not claim the site is finished until real interaction, responsive and browser checks have been completed.

======================================================================
16. QUALITY GATES / ACCEPTANCE CRITERIA
======================================================================

A. DESIGN IDENTITY
- Does the page have a consistent visual language?
- Is every section clearly prioritized?
- Does content remain the main subject?
- Is typography controlled and responsive?
- Are spacing and shape decisions consistent?
- Does imagery look premium and intentional?
- Are accent colors restrained and meaningful?

B. GLASS
- Is glass used selectively for functional surfaces?
- Does content remain visible and legible?
- Does regular-like treatment provide enough contrast?
- Is clear-like treatment reserved for rich media?
- Does the browser fallback look intentional?
- Does Safari/Firefox behave acceptably?
- Is reduced-transparency behavior available where practical?
- Are there only a few costly surfaces?

C. MOTION
- Does each animation have a purpose?
- Is input response immediate?
- Are direct gestures one-to-one?
- Are transitions interruptible?
- Is velocity carried where useful?
- Are springs mostly controlled rather than excessively bouncy?
- Does reverse navigation preserve spatial logic?
- Does scroll-linked progress reverse naturally?
- Are pinned sections limited?
- Is content available without animation?
- Is reduced motion tested?

D. FUNCTIONALITY
- Do all buttons and links work?
- Does keyboard navigation work?
- Are focus and dialog states correct?
- Does touch receive equivalent feedback?
- Do responsive nav and controls work?
- Are model/media controls meaningful?
- Are errors and loading handled?

E. PERFORMANCE
- No unnecessary full-screen blur.
- No unbounded animation loops.
- No per-frame React state updates.
- No major layout shifts.
- No leaked ScrollTriggers/listeners/observers.
- No excessive 3D GPU cost.
- No broken fallback.
- Actual browser profiling performed.

F. PRESERVATION
- Existing routes still work.
- Existing content and integrations remain.
- Existing identity is preserved unless authorized to change.
- Rollback path exists.
- No accidental changes to unrelated repository files.

======================================================================
17. ANTI-PATTERNS — DO NOT DO THESE
======================================================================

1. Do not equate Apple with white backgrounds and rounded cards.
2. Do not make everything glass.
3. Do not use glass as the content layer.
4. Do not make all surfaces transparent at once.
5. Do not use excessive chromatic aberration or distortion.
6. Do not assume a community shader is Apple's real shader.
7. Do not rely on SVG backdrop URL filter across Safari/Firefox without proof.
8. Do not blur huge regions without profiling.
9. Do not animate every section.
10. Do not make everything bounce.
11. Do not use one easing curve for all behavior.
12. Do not block interaction until an animation ends.
13. Do not make drag lag behind pointer while held.
14. Do not discard velocity at gesture release when inertia matters.
15. Do not hijack page scrolling.
16. Do not pin every section.
17. Do not use scroll snapping to force the story unless discrete pages are expected.
18. Do not hide essential text until JavaScript animation starts.
19. Do not make hover the only feedback.
20. Do not use 3D only for spectacle.
21. Do not run competing animation engines on the same property.
22. Do not update React state on every animation frame.
23. Do not leave listeners, observers, tickers, loops, or GPU resources alive.
24. Do not assume transform means no GPU/memory cost.
25. Do not copy demo values as Apple's official constants.
26. Do not migrate the existing website's framework without a proven reason.
27. Do not destroy existing working features to make the screenshot cleaner.
28. Do not call a static screenshot "finished" without browser and interaction testing.

======================================================================
18. RESEARCHED GITHUB IMPLEMENTATIONS
======================================================================

These projects are implementation references only. They do not disclose Apple's proprietary code.

LIQUID GLASS / OPTICS

1. GetStream — SwiftUI Liquid Glass examples
https://github.com/GetStream/awesome-liquid-glass
Use: native SwiftUI composition, sliders, tabs, menus, floating glass, morphing inspiration.

2. nikdelvin — web Liquid Glass
https://github.com/nikdelvin/liquid-glass
Inspected:
https://github.com/nikdelvin/liquid-glass/blob/main/src/utils/liquidGlass.ts
https://github.com/nikdelvin/liquid-glass/blob/main/src/components/LiquidGlass.astro
Use: SVG displacement maps, RGB channel isolation, resize handling, fallback strategy.

3. hearsayhq — SDF optical pane
https://github.com/hearsayhq/hearsay/blob/main/video/src/glass/LiquidGlass.tsx
Use: rounded rectangle SDF, normal estimation, edge bevel, central magnification, per-channel displacement and edge highlights.

4. OverShifted — GPU shader experiment
https://github.com/OverShifted/LiquidGlass
Use: framebuffer pipeline, blur passes, SDF-inspired refraction, noise and glow experimentation.

5. MarcosDemik — React Liquid Glass
https://github.com/MarcosDemik/liquidglass
Use: WebGL displacement map + SVG filter + GSAP pointer interaction; includes reduced-motion and semantic button concepts.

6. Whynotmetoo — Liquid Glass Canvas
https://github.com/Whynotmetoo/liquid-glass-canvas
Use: canvas/WebGL texture refraction, SDF lenses, edge normals, chromatic dispersion, tint and performance tiers.
Important: its README states it targets canvas content, not arbitrary live DOM elements.

MOTION / INTERACTION

7. Nathan Gitter — Fluid Interfaces
https://github.com/nathangitter/fluid-interfaces
Files:
https://github.com/nathangitter/fluid-interfaces/blob/master/FluidInterfaces/FluidInterfaces/Pip.swift
https://github.com/nathangitter/fluid-interfaces/blob/master/FluidInterfaces/FluidInterfaces/Rubberbanding.swift
https://github.com/nathangitter/fluid-interfaces/blob/master/FluidInterfaces/FluidInterfaces/Spring.swift
https://github.com/nathangitter/fluid-interfaces/blob/master/FluidInterfaces/FluidInterfaces/Momentum.swift
Use: velocity projection, nearest snap target, spring velocity handoff, rubber-banding and interruptible gestures.
Caveat: educational 2018 examples, not current Apple internal code or production-ready dependencies.

8. Adrian Hajdin — iPhone 15 Pro product website recreation
https://github.com/adrianhajdin/iphone
Files:
https://github.com/adrianhajdin/iphone/blob/main/src/utils/animations.js
https://github.com/adrianhajdin/iphone/blob/main/src/components/VideoCarousel.jsx
https://github.com/adrianhajdin/iphone/blob/main/src/components/Features.jsx
https://github.com/adrianhajdin/iphone/blob/main/src/components/Model.jsx
https://github.com/adrianhajdin/iphone/blob/main/src/components/ModelView.jsx
https://github.com/adrianhajdin/iphone/blob/main/src/components/HowItWorks.jsx
Use: GSAP, ScrollTrigger, product timeline, 3D model, video carousel, product storytelling.
Caveat: an educational recreation/tutorial, not Apple's production source.

9. GetStream — purposeful iOS animations
https://github.com/GetStream/purposeful-ios-animations
Files:
https://github.com/GetStream/purposeful-ios-animations/blob/main/PurposefulSwiftUIAnimations/AnimationPrinciples/AnticipationAnimation/ThumbnailToFullscreen.swift
https://github.com/GetStream/purposeful-ios-animations/blob/main/PurposefulSwiftUIAnimations/AnimationBestPractices/ReduceMotion/ReduceMotionSpring.swift
Use: shared geometry, anticipation, reduced-motion alternatives and meaningful animation categories.

======================================================================
19. AUTHORITATIVE DOCUMENTATION / SOURCE MAP
======================================================================

APPLE — DESIGN PRINCIPLES

Human Interface Guidelines:
https://developer.apple.com/design/human-interface-guidelines/

Layout:
https://developer.apple.com/design/human-interface-guidelines/layout

Typography:
https://developer.apple.com/design/human-interface-guidelines/typography

Color:
https://developer.apple.com/design/human-interface-guidelines/color

Dark Mode:
https://developer.apple.com/design/human-interface-guidelines/dark-mode

Materials:
https://developer.apple.com/design/human-interface-guidelines/materials

Icons:
https://developer.apple.com/design/human-interface-guidelines/icons

SF Symbols:
https://developer.apple.com/sf-symbols/

APPLE — LIQUID GLASS

Applying Liquid Glass to custom views:
https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views

Adopting Liquid Glass:
https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass

SwiftUI glassEffect:
https://developer.apple.com/documentation/swiftui/view/glasseffect(_:in:)

SwiftUI Glass:
https://developer.apple.com/documentation/swiftui/glass

GlassEffectContainer:
https://developer.apple.com/documentation/swiftui/glasseffectcontainer

glassEffectUnion:
https://developer.apple.com/documentation/swiftui/view/glasseffectunion(id:namespace:)

glassEffectID:
https://developer.apple.com/documentation/swiftui/view/glasseffectid(_:in:)

GlassEffectTransition:
https://developer.apple.com/documentation/swiftui/glasseffecttransition

AppKit NSGlassEffectView:
https://developer.apple.com/documentation/appkit/nsglasseffectview

WWDC25 — Build a SwiftUI app with the new design:
https://developer.apple.com/videos/play/wwdc2025/323/

WWDC25 — Get to know the new design system:
https://developer.apple.com/videos/play/wwdc2025/356/

APPLE — MOTION

HIG Motion:
https://developer.apple.com/design/human-interface-guidelines/motion

WWDC18 — Designing Fluid Interfaces:
https://developer.apple.com/videos/play/wwdc2018/803/

WWDC23 — Animate with springs:
https://developer.apple.com/videos/play/wwdc2023/10158/

WWDC24 — Enhance your UI animations and transitions:
https://developer.apple.com/videos/play/wwdc2024/10145/

SwiftUI animation overview:
https://developer.apple.com/documentation/swiftui/animations

matchedGeometryEffect:
https://developer.apple.com/documentation/swiftui/view/matchedgeometryeffect(id:in:properties:anchor:issource:)

PhaseAnimator:
https://developer.apple.com/documentation/swiftui/phaseanimator

KeyframeAnimator:
https://developer.apple.com/documentation/swiftui/keyframeanimator

ScrollTransition:
https://developer.apple.com/documentation/swiftui/scrolltransitionconfiguration

Symbol bounce:
https://developer.apple.com/documentation/symbols/bouncesymboleffect

Variable color symbol:
https://developer.apple.com/documentation/symbols/variablecolorsymboleffect

UIViewPropertyAnimator:
https://developer.apple.com/documentation/uikit/uiviewpropertyanimator

WEB PLATFORM / OPTICS

MDN backdrop-filter:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter

MDN feDisplacementMap:
https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap

MDN SVG filter:
https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/filter

Chrome modern web visual guidance:
https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/teaser

WebKit bug 297732:
https://bugs.webkit.org/show_bug.cgi?id=297732

WEB PLATFORM / MOTION

Web Animations API:
https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API

Animation timeline:
https://developer.mozilla.org/en-US/docs/Web/API/Animation/timeline

requestAnimationFrame:
https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame

CSS scroll-driven animations:
https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations

animation-timeline:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline

scroll-timeline:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-timeline

view-timeline:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline

prefers-reduced-motion:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion

View Transition API:
https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API

view-transition-name:
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name

web.dev animation performance:
https://web.dev/articles/animations-guide

web.dev animations overview:
https://web.dev/articles/animations-overview

WebKit Interop 2026:
https://webkit.org/blog/17818/announcing-interop-2026/

GSAP:
https://gsap.com/docs/v3/GSAP/

GSAP ScrollTrigger:
https://gsap.com/docs/v3/Plugins/ScrollTrigger/

GSAP context:
https://gsap.com/docs/v3/GSAP/gsap.context()

GSAP matchMedia:
https://gsap.com/docs/v3/GSAP/gsap.matchMedia()

Motion for React:
https://motion.dev/docs/react

Motion useSpring:
https://motion.dev/docs/react-use-spring

Motion useScroll:
https://motion.dev/docs/react-use-scroll

Motion layout animations:
https://motion.dev/docs/react-layout-animations

Motion reduced motion:
https://motion.dev/docs/react-use-reduced-motion

Motion drag:
https://motion.dev/docs/drag

======================================================================
20. FINAL DIRECTIVE / DEFINITION OF DONE
======================================================================

The desired result is not a website that merely looks like a screenshot of an Apple page.

The desired result is a complete, credible, high-quality website whose design decisions, visual hierarchy, materials, responsive layouts, interaction patterns, animations, and technical craft consistently express the same kind of intentionality that makes Apple's best products feel coherent.

Prioritize in this order:
1. Correct functionality and preservation of the existing product.
2. Clear purpose and information hierarchy.
3. Typography, spacing, proportions, and high-quality imagery.
4. Consistent component and design-token system.
5. Responsive behavior and accessibility.
6. Purposeful interactions and coherent motion.
7. Selective Liquid Glass and optical depth.
8. Performance and meticulous polish.

Do not reverse this order by spending most of the engineering effort on effects while the underlying site remains confusing or broken.

The final implementation must:
- look coherent in still frames;
- feel coherent during interaction;
- preserve user agency;
- work at all target viewport sizes;
- provide reduced-motion and fallback modes;
- remain performant on real devices;
- preserve existing product capabilities;
- have no obvious unfinished states;
- be maintainable by future developers.

When uncertain, choose the simpler, more legible, more performant and more coherent implementation. Apple-like craft is restraint plus precision, not maximal visual complexity.

END OF STANDALONE MASTER BRIEF
