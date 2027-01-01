# THE DIGITAL SOCIETY (المجتمع الرقمي)

> **Interactive Media Experiences** — Transforming complex digital media theories and social network phenomena into visual, interactive, and reproducible web experiments.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-THE%20DIGITAL%20SOCIETY-94432E?style=flat-square)](https://github.com/Lassalihamza)
[![Tech Stack](https://img.shields.io/badge/React%20%2B%20TypeScript-Tailwind%20CSS-5E6C52?style=flat-square)](#tech-stack)
[![Bilingual](https://img.shields.io/badge/Bilingual-Arabic%20RTL%20%7C%20English%20LTR-292A26?style=flat-square)](#features)
[![Version](https://img.shields.io/badge/Version-v1.0.0-686A62?style=flat-square)](#)

---

## Overview

**THE DIGITAL SOCIETY** is a contemporary editorial publication and interactive educational lab designed for university lecturers, Digital Media students, and social network researchers. It contains four connected studies, and each one rests on **three pillars**: a theoretical chapter cited paragraph by paragraph, an interactive lab, and an applied guide that turns the concept into measurable indicators for a real case or thesis.

| | Study | The lab |
| --- | --- | --- |
| 01 | **Majority Illusion** (`وهم الأغلبية`) | Discover → Explore → Investigate on a 100-node network |
| 02 | **Spiral of Silence** (`لولب الصمت`) | Predict, then watch 140 people speak or go quiet while nobody changes their mind |
| 03 | **Illusory Truth Effect** (`أثر الحقيقة الوهمية`) | Be the participant: read, judge, compare repeated with new, then get the corrections |
| 04 | **Algorithmic Curation** (`الانتقاء الخوارزمي`) | Guess a community's opinion from a ranked feed, then see the same posts unranked |

> The models in Studies 02–04 are illustrative. Their parameters were chosen to make each mechanism visible and were not estimated from data.

---

## Experiment 01: How Many Really? — Majority Illusion (`كم هم حقاً؟ — وهم الأغلبية`)

Grounded in **Lerman, Yan, & Wu (2016)**, Experiment 01 demonstrates how a small global minority (e.g., $10\%$) can appear as a local majority ($> 50\%$ of neighbors) to a large fraction of a social network purely because of network structure and hub centrality.

### Mathematical Model ($N = 100$, Undirected Simple Graph, Default `SEED-0481`)

Let $x_i \in \{0, 1\}$ denote whether node $i$ holds the active opinion, $k_i = |\mathcal{N}(i)|$ be its degree, and $a_i = \sum_{j \in \mathcal{N}(i)} x_j$ be its number of active neighbors:

* **Network topologies:** the canonical `SEED-0481` graph is retained for the verified Study 01 results. Other generated Scale-Free graphs use **Barabási–Albert preferential attachment ($N = 100$, $m = 2$)** with the implementation's superlinear degree weight $(k_i + 1)^{1.45}$; the comparison topology is **Erdős–Rényi ($N = 100$, $p = 0.058$)**.
* **Actual Prevalence ($p$):**
  $$p = \frac{1}{N} \sum_{i=1}^{N} x_i$$
* **Majority Illusion Rate ($\text{MIR}$):**
  $$\text{MIR} = \frac{1}{N} \sum_{i=1}^{N} \mathbb{I}\!\left(k_i > 0 \;\land\; \frac{a_i}{k_i} > 0.5\right)$$
* **Local Exposure Bias ($\text{LEB}$):**
  $$\bar{E}_{\text{local}} = \frac{1}{N_{k>0}} \sum_{i:\, k_i > 0} \frac{a_i}{k_i}, \qquad \text{LEB} = \bar{E}_{\text{local}} - p$$
* **Friendship Paradox ($\langle k \rangle$ vs. $\langle k_{nn} \rangle$):**
  $$\langle k \rangle = \frac{1}{N} \sum_{i=1}^{N} k_i, \qquad \langle k_{nn} \rangle = \frac{1}{N_{k>0}} \sum_{i:\, k_i > 0} \left( \frac{1}{k_i} \sum_{j \in \mathcal{N}(i)} k_j \right)$$
* **Causal Structural Drivers:**
  * Degree–Attribute Correlation ($\rho_{k,x}$): Pearson correlation between $k_i$ and $x_i$.
  * Degree Heterogeneity ($\text{CV}_k = \sigma_k / \langle k \rangle$).
  * Newman Degree Assortativity ($r$), tested via degree-preserving **Maslov–Sneppen** edge swaps.

> **Educational Scope:** All simulations run 100% client-side on synthetic networks for teaching and exploration. They illustrate structural exposure distortion and do **not** track real users or predict real-world psychological persuasion.

---

## Features

* **References database:** 32 sources with APA copy, RIS export for Zotero, and a visible `[VERIFY]` note wherever a detail needs confirming.
* **Thesis worksheet:** five fields per study assemble a draft methodology paragraph. Drafts and lab predictions stay in the browser (`tds_notebook`).
* **Bilingual RTL & LTR Engine:** Instant switching between Arabic (`dir="rtl"`) and English (`dir="ltr"`) while keeping scientific notation, charts, Western numerals (`0–9`), and network geometry strictly unflipped.
* **Classroom Projection (`Instructor Mode`):** High-contrast palette (`Data Show` ready), enlarged typography, one-click lecture presets, **Hide & Reveal + Classroom Poll** estimator, and curated discussion prompts (`Shift + I`).
* **Reproducible Research Tools:** Deterministic `Mulberry32` seeded generation, **Snapshot A vs. B** diff comparison, shareable URL state parameters, and **100-node CSV export** for analysis in Excel, Python, or R.
* **Print-Editorial Design System (`v1.0.1`):** Tactile paper grain (`#F4F1E8`), observation-plate dot-grids, accessible WCAG AA contrast, and full `prefers-reduced-motion` support.

---

## Tech Stack

* **Frontend:** React 19, TypeScript, Vite
* **Styling:** Tailwind CSS + Custom CSS Design Tokens (`Global Design System v1.0.1`)
* **Testing:** Vitest
* **Typography:** `Noto Naskh Arabic`, `Source Serif 4`, `IBM Plex Sans Arabic`, `IBM Plex Mono`
* **Icons:** `lucide-react` + custom monochrome editorial SVGs

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Lassalihamza/the-digital-society.git
cd the-digital-society

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

# 4. Build for production
npm run build
```

## Running Tests

```bash
npm test
```

The Vitest suites verify deterministic 100-node graph generation and topology invariants, the strict local-majority threshold, the `SEED-0481` scientific metrics, degree-preserving assortativity rewiring, and finite results for isolated-node and zero-variance edge cases. They also cover the three newer engines, the numbers shown on the home page, the in-chapter figures, text contrast in all six themes, and content integrity: every citation must resolve to a source tagged to its study, in both languages.

---

## Academic References

The full bibliography is in `src/data/references.ts` and `src/data/referencesExtended.ts`. Study 01 grew from:

* Lerman, K., Yan, X., & Wu, X.-Z. (2016). *The "Majority Illusion" in Social Networks*. **PLOS ONE**, 11(2), e0147617.

---

## Author

Created by **Hamza Lassali** — Computer Science & Digital Media student.

* **LinkedIn:** [linkedin.com/in/hamza-lassali](https://www.linkedin.com/in/hamza-lassali)
* **GitHub:** [github.com/Lassalihamza](https://github.com/Lassalihamza)