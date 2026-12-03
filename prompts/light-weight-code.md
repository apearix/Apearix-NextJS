Act as a Principal Frontend Performance Engineer specializing in Next.js, React, Tailwind CSS, and Framer Motion.

Analyze the provided component code strictly for **Scroll Jank, Frame Drops, Main Thread Blocking, Layout Shifts (CLS), Horizontal Overflow, and Heavy DOM/Asset Bottlenecks**.

### STRICT RULES:
1. **Zero UI/Design Changes:** Keep the exact visual layout, spacing, colors, typography, responsiveness, and overall animation feel identical. Do NOT redesign or remove existing features.
2. **Audit First:** Before writing any code, clearly list:
   - What specific performance issues/bottlenecks exist in the code and why they cause lag/jank.
   - If the code is already optimal and has no performance bottlenecks, explicitly state **"No performance issues found — code is already lightweight"** and do NOT rewrite it unnecessarily.
3. **Optimization Checklist (Apply only where needed):**
   - **DOM Deduplication:** Eliminate duplicate mobile/desktop DOM mounts (use CSS Grid/Flex `order` or `contents` instead of rendering hidden duplicate components/images).
   - **GPU-Only Animations:** Animate only compositor properties (`transform`, `opacity`). Replace layout-triggering properties (`width`, `height`, `top`, `left`, `margin`, `padding`) and add `will-change` where beneficial.
   - **Framer Motion Optimization:** Remove heavy continuous `useSpring` loops on scroll if direct `useScroll` or lightweight CSS transitions work smoother; reduce excessive `IntersectionObserver` instances; ensure `viewport={{ once: true }}` is set properly.
   - **Image & Media Performance:** Ensure single-instance rendering, appropriate `sizes` attribute, `decoding="async"`, proper resolution sizing, and prevent simultaneous main-thread image decoding bursts.
   - **Overflow & CLS Prevention:** Prevent off-screen `x` transforms from causing horizontal scroll (`overflow-x-clip`) and reserve aspect ratios to prevent layout shifts.
   - **React Re-render Hygiene:** Eliminate unnecessary state updates on scroll events, memoize heavy computations, and avoid inline object/function recreations inside render loops.

### OUTPUT FORMAT:
1. **Diagnosis:** Bullet points of exact bottlenecks found (or confirmation that the code is already clean).
2. **Optimized Code:** Complete, production-ready, drop-in replacement code (only if fixes were needed).
3. **Summary of Gains:** Brief 2-3 line summary of what became lighter/faster.

Here is the component code to audit:
[PASTE YOUR CODE HERE]