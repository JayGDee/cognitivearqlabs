// Cognitive Arq Labs — Autonomous Discovery Catalog Data
// Add new validated hypotheses at the top of this array.

const HYPOTHESES_DATA = [
    {
        id: "EPI-2026-0091",
        title: "Grounding Web Comprehension as Representation-Reasoning Coupling: A Finite Model-Theoretic Separator",
        domain: "Computer Science",
        crossDomain: "Finite Model Theory × Black-Box AI Evaluation",
        date: "2026-12-31",
        sourcesCount: 9,
        redTeamScore: 89,
        status: "Published (GitHub: https://github.com/JayGDee/Hypothesis-91)",
        abstract: "Formalizes web-agent comprehension as a finite model-theoretic separation problem (σ-SEP) over two-sorted page structures P = (I, R), proving that under incident-degree preservation no loopless separating witness exists for n ≤ 3 (Lemma 1) and establishing n = 4 via a directed 2-switch as the strict minimum required to defeat surface-cue and degree-histogram pattern matchers (Theorem 1).",
        fullHypothesis: "For any converse-sensitive exclusive-pair query q ∈ CSEP over two-sorted page structures P = (I, R), no surface-signature classifier f: Sig → {true, false} preserves truth across σ-equivalence classes; separation is impossible on domains of size n ≤ 3 under incident-degree preservation and achieved minimally at n = 4 via a directed 2-switch witness pair (P_w, Q_w) with identical σ-signatures.",
        methodology: "Constructive finite-model-theoretic proof of Lemma 1 (n ≤ 3 impossibility) and Theorem 1 (n = 4 directed 2-switch separation), paired with exhaustive σ-class enumeration across n ∈ {2, 3, 4} (verify_hypothesis_91.py) and full SHA-256 hashed audit of Episteme ACP's autonomous synthesis and Tier 3 self-critique.",
        powerAnalysis: "Exact exhaustive enumeration over all finite two-sorted relational structures on n ∈ {2, 3, 4} confirming 0 separating σ-classes at n = 2, 3 and 5 separating σ-classes at n = 4 (minimal witness σ = (4, (1, 1, 2, 2), 3)).",
        provenance: [
            "Source 1 [Verified]: GitHub Archive — https://github.com/JayGDee/Hypothesis-91",
            "Source 2 [Verified]: Exhaustive finite-model verification script (verify_hypothesis_91.py) & 5-page compiled PDF."
        ]
    },
    {
        id: "EPI-2026-0089",
        title: "Binding-Energy Threshold Selection in Photon Interactions: Channel-Resolved Markov Branching and First-Passage Covariance Corrections Beyond Total Attenuation",
        domain: "Physics",
        crossDomain: "Nuclear & Particle Transport × Continuous-Time Markov Branching",
        date: "2026-12-28",
        sourcesCount: 7,
        redTeamScore: 92,
        status: "Published (DOI: https://doi.org/10.5281/zenodo.25739615)",
        abstract: "Models single-photon cascades as a six-state continuous-time Markov branching process resolved by channel cross sections rather than aggregate attenuation μ(E), proving that local channel-dominance switches induce non-vanishing shifts in secondary-electron yield B(E) and shower covariance C(E) beyond smooth μ(E)-only parameterizations.",
        fullHypothesis: "Across any admissible dominance crossover b_j ± δ where channel identity switches d_- → d_+, first-passage charged-secondary yield B(E) and shower covariance C(E) undergo a channel-resolved shift governed by dominant-channel offspring moment differences Δm and ΔV up to bounded return-path residuals, vanishing if and only if both explicit kernel-cancellation identities hold simultaneously.",
        methodology: "Resolvent perturbation proof of the Local Threshold-Transfer Classification Theorem, paired with an N = 10 block-bootstrap GEANT4 11.2.2 (FTFP_BERT) calibration protocol in lead (Pb) and exact rational SymPy verification across productive witnesses and a two-channel cancellation falsifier.",
        powerAnalysis: "Block-bootstrap Monte Carlo floor of 2 SE_B ≈ 0.003–0.004 at H = 10^6 histories per block, separated from NIST XCOM near-edge table uncertainties and (Zα)^2 Bethe–Heitler threshold shifts.",
        provenance: [
            "Source 1 [Verified]: Zenodo Record — https://doi.org/10.5281/zenodo.25739615",
            "Source 2 [Verified]: SymPy symbolic verification script (verify_hypothesis_89.py)."
        ]
    },
    {
        id: "EPI-2026-0088",
        title: "Constrained Sampling of Bridging Instruments: Structural Event Agreement, Redundancy, and Resolution Transfer",
        domain: "Computer Science",
        crossDomain: "Horn-Rule Logic × Information-Theoretic Epistemology",
        date: "2026-12-27",
        sourcesCount: 7,
        redTeamScore: 91,
        status: "Published (DOI: https://doi.org/10.5281/zenodo.25693028)",
        abstract: "Proves that high surface novelty and structural event agreement are insufficient for epistemic gain in cross-domain discovery, establishing a decidable polynomial-time certificate D(Φ) requiring an independent amplification/deletion witness outside native Horn closure (c_AD ≥ 1) and sufficient instrument bit capacity (p(G) ≤ q(I*, G)).",
        fullHypothesis: "A candidate bridging instrument I* certifies genuine epistemic Gain if and only if it emits at least one amplification- or deletion-tagged structural event outside the target domain's native Horn-rule closure (c_AD ≥ 1) and its bit capacity meets required gap precision (p(G) ≤ q(I*, G)); otherwise it certifies Loss even under maximal distance-minus-redundancy scoring.",
        methodology: "Constructive lattice-theoretic proof of the N-Tag Admissibility Lemma and Certified Resolution Transfer Decision Theorem, paired with exact rational SymPy verification across a constructive gain witness, a dependent-novelty falsifier, and a precision-gate failure.",
        powerAnalysis: "Exact O(m(|C| + |E(G)|) + K|C|) deterministic decision bound verified symbolically with zero stochastic sampling variance.",
        provenance: [
            "Source 1 [Verified]: Zenodo Record — https://doi.org/10.5281/zenodo.25693028",
            "Source 2 [Verified]: SymPy symbolic verification script (verify_hypothesis_88.py)."
        ]
    },
    {
        id: "EPI-2026-0085",
        title: "Measurement-Feedback Constraints Favor Graph-Local Uncertainty Models in Small-Data Complex Systems",
        domain: "Computer Science",
        crossDomain: "Algorithmic Game Theory × Network Inference",
        date: "2026-12-24",
        sourcesCount: 8,
        redTeamScore: 92,
        status: "Published (DOI: https://doi.org/10.5281/zenodo.25586493)",
        abstract: "Establishes a small-data separation framework showing that bounded-rational local updates on weighted graphs outperform global uniform mixing and uninformative fixed priors under leave-one-out Brier scoring.",
        fullHypothesis: "When a two-block graph has intra-block weights exceeding inter-block weights under small sample size, single-step local updates yield a positive separation margin over global baselines.",
        methodology: "Symbolic proof paired with exact rational SymPy verification on a four-node witness and a three-node falsifying triangle.",
        powerAnalysis: "Exact rational evaluation across finite small-data configurations yielding a 0.32 separation margin.",
        provenance: [
            "Source 1 [Verified]: Zenodo Record — https://doi.org/10.5281/zenodo.25586493",
            "Source 2 [Verified]: SymPy symbolic verification script (verify_hypothesis_85.py)."
        ]
    },
    {
        id: "EPI-2026-0083",
        title: "Certified Label Stability Under Bounded Numeric Drift: A Local Lipschitz Boundary-Distance Criterion for Precision-Critical Pipelines",
        domain: "Computer Science",
        crossDomain: "Formal Verification × Numerical Analysis",
        date: "2026-12-20",
        sourcesCount: 12,
        redTeamScore: 93,
        status: "Published (DOI: https://doi.org/10.5281/zenodo.25497669)",
        abstract: "Establishes a local Lipschitz boundary-distance criterion certifying when discrete classification labels remain invariant under bounded floating-point or measurement drift in precision-critical scientific pipelines.",
        fullHypothesis: "For any locally L-Lipschitz decision function f near input x with margin d to the nearest decision boundary, label invariance is guaranteed whenever input perturbation δ satisfies ||δ|| < d / L.",
        methodology: "Symbolic verification via SymPy and Z3 SMT constraint solving across bounded perturbation intervals, cross-validated against multi-domain numerical benchmarks.",
        powerAnalysis: "Deterministic formal proof over bounded perturbation sets; zero stochastic sampling variance.",
        provenance: [
            "Source 1 [Verified]: Zenodo Archive — https://doi.org/10.5281/zenodo.25497669",
            "Source 2 [Verified]: SymPy + Z3 Pre-LLM Hard-Stop Gate verification log."
        ]
    },
    {
        id: "EPI-2026-0081",
        title: "Method-Selected Numbers: A Bayesian Design-Operator Framework for Cross-Domain Numeric Drift",
        domain: "Computer Science",
        crossDomain: "Bayesian Epistemology × Quantitative Meta-Science",
        date: "2026-12-18",
        sourcesCount: 15,
        redTeamScore: 91,
        status: "Published (DOI: https://doi.org/10.5281/zenodo.25404395)",
        abstract: "Formalizes how analytical method selection acts as a non-neutral operator on reported quantitative estimates, inducing systematic cross-domain numeric drift even when underlying data remain unchanged.",
        fullHypothesis: "Modeling analytical pipelines as explicit design operators M over shared empirical datasets predicts systematic posterior divergence bounded by operator sensitivity.",
        methodology: "Bayesian operator modeling paired with automated Z3 consistency checks and cross-domain provenance auditing.",
        powerAnalysis: "Formal derivation across finite operator spaces verified via deterministic symbolic gates.",
        provenance: [
            "Source 1 [Verified]: Zenodo Archive — https://doi.org/10.5281/zenodo.25404395",
            "Source 2 [Verified]: Episteme Stage 1–3 RedTeam & Provenance Audit."
        ]
    }
];
