---
layout: archive
title: "Scientific publications"
description: "Scientific publications of Dimitri Konen in mathematical statistics, with links to the papers, code and supplements."
permalink: /publications/
author_profile: true
banner: publications
banner_alt: "Vorticity of a simulated two-dimensional fluid flow, with a few observation points"
---

{% include base_path %}

<!-- To add a paper: copy one <div class="pub"> ... </div> block, change the text and links.
     The "Abstract" line is optional: remove the <details> ... </details> line if you don't want it.
     Put PDFs or zips in the files/ folder and link them as {{ base_path }}/files/NAME.pdf -->

<div class="pub">
  <div class="pub-num"><a href="https://arxiv.org/abs/2607.04375">[11]</a></div>
  <div>
    <a class="pub-title" href="https://arxiv.org/abs/2607.04375">Spatial depth characterizes probability measures</a>, <span class="pub-authors">with Alberto González-Sanz</span> <span class="pub-authors">(2026, 25 pp.)</span>
    <div class="pub-venue">Submitted</div>
    <div class="pub-authors">Use of AI: proofreading, Lean formalisation.</div>
    <div class="pub-links"><a href="https://arxiv.org/abs/2607.04375">arXiv</a> <a href="{{ base_path }}/files/code/konen-gonzalez-sanz-spatial-depth-lean.zip">Lean</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>We solve two open problems about spatial (or geometric) quantiles and depth. First we show that in infinite dimension, the spatial distribution function and the associated spatial quantiles characterize the underlying distribution, which has been established in Koltchinski (1997) in finite dimension but remained unknown in infinite dimension. Second, and more surprisingly, we show that the spatial depth also fully characterizes probability measures, which has been an open problem even in finite dimension since the introduction of these concepts in Chaudhuri (1996) and Vardi &amp; Zhang (2000). Our results provide theoretical foundations for nonparametric depth-based statistical inference and introduce novel proof techniques to investigate these questions for other depth and quantile concepts.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="https://arxiv.org/abs/2606.06018">[10]</a></div>
  <div>
    <a class="pub-title" href="https://arxiv.org/abs/2606.06018">On statistical inference for non-linear dynamical systems evolving in their global attractor</a>, <span class="pub-authors">with Richard Nickl</span> <span class="pub-authors">(2026, 16 pp.)</span>
    <div class="pub-venue">Inverse Problems, conditionally accepted</div>
    <div class="pub-authors">Use of AI: proofreading, Lean formalisation.</div>
    <div class="pub-links"><a href="https://arxiv.org/abs/2606.06018">arXiv</a> <a href="{{ base_path }}/files/code/konen-nickl-attractor-lean.zip">Lean</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>We consider a periodic scalar reaction-diffusion system over a two-dimensional domain under natural conditions on the reaction function and with initial condition <i>θ</i>. We show that on the global attractor <i>𝒜</i> of the resulting dynamical system (<i>u<sub>θ</sub></i>(<i>t</i>) : <i>t</i> &gt; 0), a reverse Poincaré inequality holds true, and that as a consequence the map <i>θ</i> ↦ <i>u<sub>θ</sub></i>(<i>t</i>) satisfies an <i>L</i><sup>2</sup>(Ω)-Lipschitz stability estimate on <i>𝒜</i> for any <i>t</i> &gt; 0 fixed. We then show that statistical recovery of an initial condition <i>θ</i> in the attractor <i>𝒜</i>, as well as prediction of the states <i>u<sub>θ</sub></i>, is possible from discrete measurements of the system at parametric 1/√<i>N</i> convergence rates.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="https://arxiv.org/abs/2601.13254">[9]</a></div>
  <div>
    <a class="pub-title" href="https://arxiv.org/abs/2601.13254">Inverting the Fisher information operator in non-linear models</a> <span class="pub-authors">(2026, 40 pp.)</span>
    <div class="pub-venue">Bernoulli, conditionally accepted</div>
    <div class="pub-links"><a href="https://arxiv.org/abs/2601.13254">arXiv</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>We consider non-linear regression models corrupted by generic noise when the regression functions form a non-linear subspace of <i>L</i><sup>2</sup>, relevant in non-linear PDE inverse problems and data assimilation. We show that when the score of the model is injective, the Fisher information operator is automatically invertible between well-identified Hilbert spaces, and we provide an operational characterization of these spaces. This allows us to construct in broad generality the efficient Gaussian involved in the classical minimax and convolution theorems to establish information lower bounds, that are typically achieved by Bayesian algorithms thus showing optimality of these methods. We illustrate our results on time-evolution PDE models for reaction-diffusion and Navier-Stokes equations.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="https://arxiv.org/abs/2507.18279">[8]</a></div>
  <div>
    <a class="pub-title" href="https://arxiv.org/abs/2507.18279">Data assimilation with the 2D Navier-Stokes equations: Optimal Gaussian asymptotics for the posterior measure</a>, <span class="pub-authors">with Richard Nickl</span> <span class="pub-authors">(2026, 47 pp.)</span>
    <div class="pub-venue">Annals of Statistics 54 (5), 2352–2378</div>
    <div class="pub-authors">Use of AI: proofreading, Lean formalisation.</div>
    <div class="pub-links"><a href="https://doi.org/10.1214/26-AOS2645">Journal</a> <a href="https://arxiv.org/abs/2507.18279">arXiv</a> <a href="{{ base_path }}/files/code/konen-nickl-navier-stokes-lean.zip">Lean</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>A functional Bernstein–von Mises theorem is proved for posterior measures arising in a data assimilation problem with the two-dimensional Navier-Stokes equation where a Gaussian process prior is assigned to the initial condition of the system. The posterior measure, which provides the update in the space of all trajectories arising from a discrete sample of the (deterministic) dynamics, is shown to be approximated by a Gaussian random vector field arising from the solution to a linear parabolic PDE with Gaussian initial condition. The approximation holds in the strong sense of the supremum norm on the regression functions, showing that predicting future states of Navier-Stokes systems admits √<i>N</i>-consistent estimators even for commonly used nonparametric models. Consequences for coverage of credible bands and uncertainty quantification are discussed. A local asymptotic minimax theorem is derived that describes the lower bound for estimating the state of the nonlinear system, which is shown to be attained by the Bayesian data assimilation algorithm.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="https://arxiv.org/abs/2602.09356">[7]</a></div>
  <div>
    <a class="pub-title" href="https://arxiv.org/abs/2602.09356">Regularized geometric quantiles and universal linear distribution functionals</a>, <span class="pub-authors">with Gilles Stupfler</span> <span class="pub-authors">(2026, 56 pp.)</span>
    <div class="pub-venue">Electronic Journal of Statistics, conditionally accepted</div>
    <div class="pub-links"><a href="https://arxiv.org/abs/2602.09356">arXiv</a> <a href="{{ base_path }}/files/code/regularized-geometric-quantiles-R-code.zip">R code</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>Geometric quantiles are popular location functionals to build rank-based statistical procedures in multivariate settings. They are obtained through the minimization of a non-smooth convex objective function. As a result, the singularity of the directional derivatives leads to numerical instabilities and poor sample properties as well as surprising ‘phase transitions’ from empirical to population distributions. To solve these issues, we introduce a regularized version of geometric distribution functions and quantiles that are provably close to the usual geometric concepts and share their qualitative properties, both in the empirical and continuous case, while allowing for a much broader applicability of asymptotic results without any moment condition. We also show that any linear assignment of probability measures (such as the univariate distribution function), that is also translation- and orthogonal-equivariant, necessarily coincides with one of our regularized geometric distribution functions.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="{{ base_path }}/files/konen-paindaveine-2025-ejs.pdf">[6]</a></div>
  <div>
    <a class="pub-title" href="{{ base_path }}/files/konen-paindaveine-2025-ejs.pdf">Existence and breakdown analysis of M-quantiles in general Hilbert spaces</a>, <span class="pub-authors">with Davy Paindaveine</span> <span class="pub-authors">(2025, 27 pp.)</span>
    <div class="pub-venue">Electronic Journal of Statistics 19 (2), 5778–5804</div>
    <div class="pub-authors">Use of AI: Lean formalisation.</div>
    <div class="pub-links"><a href="https://doi.org/10.1214/25-EJS2472">Journal</a> <a href="{{ base_path }}/files/konen-paindaveine-2025-ejs.pdf">PDF</a> <a href="{{ base_path }}/files/code/m-quantiles-hilbert-R-code.zip">R code</a> <a href="{{ base_path }}/files/code/konen-paindaveine-m-quantiles-lean.zip">Lean</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>M-quantiles extend M-estimators of location in the same way the usual quantiles extend the median. Since this extension is motivated by the desire to achieve a trade-off between robustness and efficiency, it is surprising that a robustness analysis of M-quantiles remains unavailable to date. Such an analysis is missing even for univariate M-quantiles, hence also for their most common multivariate extension, namely spatial or geometric M-quantiles. In this paper, we therefore study the global robustness of M-quantiles in terms of breakdown point. We do so in a general framework where M-quantiles, to the best of our knowledge, have not been considered earlier, namely in possibly infinite-dimensional Hilbert spaces (which covers the case of functional M-quantiles). Existence of M-quantiles in such a general framework remains an open question, though, and we thus first establish existence through weak topology arguments. Then, we study the breakdown point of M-quantiles. We provide an account of this question that requires only very mild assumptions on the convex loss function at hand. As a result, our analysis is considerably more general than the one, almost exclusively conducted for quantiles, in earlier work. Such generality requires original results on regular variation of convex loss functions. In order to handle the possible non-uniqueness of M-quantiles, we also need to consider lower and upper breakdown point concepts.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="{{ base_path }}/files/hallin-konen-2024-springer.pdf">[5]</a></div>
  <div>
    <a class="pub-title" href="{{ base_path }}/files/hallin-konen-2024-springer.pdf">Multivariate quantiles: geometric and measure-transportation-based contours</a>, <span class="pub-authors">with Marc Hallin</span> <span class="pub-authors">(2024, 18 pp.)</span>
    <div class="pub-venue">in: Kreinovich, V., Yamaka, W., Leurcharusmee, S. (eds) Applications of Optimal Transport to Economics and Related Topics. Studies in Systems, Decision and Control, vol 556. Springer, Cham.</div>
    <div class="pub-authors">Use of AI: Lean formalisation.</div>
    <div class="pub-links"><a href="https://doi.org/10.1007/978-3-031-67770-0_6">Publisher</a> <a href="{{ base_path }}/files/hallin-konen-2024-springer.pdf">PDF</a> <a href="{{ base_path }}/files/code/geometric-vs-transport-contours-R-code.zip">R code</a> <a href="{{ base_path }}/files/code/hallin-konen-multivariate-quantiles-lean.zip">Lean</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>Quantiles are a fundamental concept in probability and theoretical statistics and a daily tool in their applications. While the univariate concept of quantiles is quite clear and well understood, its multivariate extension is more problematic. After half a century of continued efforts and many proposals, two concepts, essentially, are emerging: the so-called (relabeled) geometric quantiles, extending the characterization of univariate quantiles as minimizers of an <i>L</i><sub>1</sub> loss function involving the check functions, and the more recent center-outward quantiles based on measure transportation ideas. These two concepts yield distinct families of quantile regions and quantile contours. Our objective here is to present a comparison of their main theoretical properties and a numerical investigation of their differences.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="{{ base_path }}/files/konen-paindaveine-2026-aihp.pdf">[4]</a></div>
  <div>
    <a class="pub-title" href="{{ base_path }}/files/konen-paindaveine-2026-aihp.pdf">On the robustness of spatial quantiles</a>, <span class="pub-authors">with Davy Paindaveine</span> <span class="pub-authors">(2026, 34 pp.)</span>
    <div class="pub-venue">Annales de l'Institut Henri Poincaré 62 (1), 548–581</div>
    <div class="pub-authors">Use of AI: Lean formalisation.</div>
    <div class="pub-links"><a href="https://doi.org/10.1214/24-AIHP1516">Journal</a> <a href="{{ base_path }}/files/konen-paindaveine-2026-aihp.pdf">PDF</a> <a href="{{ base_path }}/files/code/robustness-spatial-quantiles-R-code.zip">R code</a> <a href="{{ base_path }}/files/code/konen-paindaveine-spatial-robustness-lean.zip">Lean</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>Spatial quantiles are among the most successful concepts of multivariate quantiles. In particular, they are essentially the only quantiles that can be computed in high dimensions. There has been an intense research activity to study spatial quantiles in the last two decades, yet surprisingly little is known about their robustness properties. In the present work, we carefully study the breakdown point of spatial quantiles. We offer three approaches, that show diverse distinctive advantages. The first approach is a constructive one: it is conceptually simple and allows us to derive the finite-sample breakdown point of spatial quantiles. While the second approach is not constructive and does not identify the global breakdown point of spatial quantiles, it provides an upper bound on the breakdown point under contamination in any fixed direction. It also allows us to determine the breakdown point of spatial <i>L<sub>p</sub></i>-quantiles for any <i>p</i> &gt; 1. Last but not least, the third approach characterizes precisely when breakdown occurs under any given contamination scheme, hence provides the breakdown points associated with very diverse contamination scenarios. Quite nicely, this last approach further covers cases where the contamination and/or the ground probability measures are continuous distributions. An intriguing corollary of our results states that, in high dimensions, the “practical” breakdown point exceeds the theoretical one. Throughout, our theoretical results are illustrated through numerical exercises. Part of our results cover infinite-dimensional Hilbert spaces as well.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="{{ base_path }}/files/konen-2025-bernoulli.pdf">[3]</a></div>
  <div>
    <a class="pub-title" href="{{ base_path }}/files/konen-2025-bernoulli.pdf">PDE characterization of geometric distribution functions and quantiles</a> <span class="pub-authors">(2025, 28 pp.)</span>
    <div class="pub-venue">Bernoulli 31 (3), 2077–2104</div>
    <div class="pub-links"><a href="https://doi.org/10.3150/24-BEJ1797">Journal</a> <a href="{{ base_path }}/files/konen-2025-bernoulli.pdf">PDF</a> <a href="{{ base_path }}/files/konen-2025-bernoulli-supplement.pdf">Supplement</a><span class="pp">36 pp.</span></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>We show that, in any Euclidean space, an arbitrary probability measure can be reconstructed explicitly by its geometric (or spatial) distribution function. The reconstruction takes the form of a (potentially fractional) linear PDE, where the differential operator is given in closed form. This result implies that, contrary to a common belief in the statistical depth community, geometric cdfs in principle provide exact control over the probability content of all depth regions. We present a comprehensive study of the regularity of the geometric distribution function, and show that, contrary to the univariate case, a continuous density in general does not give rise to a geometric cdf with enough regularity to reconstruct the density pointwise. Surprisingly, we prove that the reconstruction displays different behaviours in odd and even dimension: it is local in odd dimension and completely nonlocal in even dimension. We investigate this issue and provide a partial counterpart for even dimensions, and establish a general representation formula of the geometric cdf of spherically symmetric probability laws in odd dimensions. We finally provide explicit density reconstructions from their corresponding geometric distribution function in dimension 2 and 3.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="{{ base_path }}/files/konen-paindaveine-2023-aos.pdf">[2]</a></div>
  <div>
    <a class="pub-title" href="{{ base_path }}/files/konen-paindaveine-2023-aos.pdf">Spatial quantiles on the hypersphere</a>, <span class="pub-authors">with Davy Paindaveine</span> <span class="pub-authors">(2023, 25 pp.)</span>
    <div class="pub-venue">Annals of Statistics 51 (5), 2221–2245</div>
    <div class="pub-links"><a href="https://doi.org/10.1214/23-AOS2332">Journal</a> <a href="{{ base_path }}/files/konen-paindaveine-2023-aos.pdf">PDF</a> <a href="{{ base_path }}/files/konen-paindaveine-2023-aos-supplement.pdf">Supplement</a><span class="pp">38 pp.</span> <a href="{{ base_path }}/files/code/spatial-quantiles-hypersphere-R-code.zip">R code</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>We propose a concept of quantiles for probability measures on the unit hypersphere <i>S</i><sup><i>d</i>−1</sup> of ℝ<sup><i>d</i></sup>. The innermost quantile is the Fréchet median, that is, the <i>L</i><sub>1</sub>-analog of the Fréchet mean. The proposed quantiles <i>μ</i><sup><i>m</i></sup><sub><i>α</i>,<i>u</i></sub> are directional in nature: they are indexed by a scalar order <i>α</i> ∈ [0,1] and a unit vector <i>u</i> in the tangent space <i>T<sub>m</sub>S</i><sup><i>d</i>−1</sup> to <i>S</i><sup><i>d</i>−1</sup> at <i>m</i>. To ensure computability in any dimension <i>d</i>, our quantiles are essentially obtained by considering the Euclidean (Chaudhuri (J. Amer. Statist. Assoc. 91 (1996) 862–872)) spatial quantiles in a suitable stereographic projection of <i>S</i><sup><i>d</i>−1</sup> onto <i>T<sub>m</sub>S</i><sup><i>d</i>−1</sup>. Despite this link with Euclidean spatial quantiles, studying the proposed spherical quantiles requires understanding the nature of the (Chaudhuri (1996)) quantiles in a version of the projective space where all points at infinity are identified. We thoroughly investigate the structural properties of our quantiles and we further study the asymptotic behavior of their sample versions, which requires controlling the impact of estimating <i>m</i>. Our spherical quantile concept also allows for companion concepts of ranks and depth on the hypersphere. We illustrate the relevance of our construction by considering two inferential applications, related to supervised classification and to testing for rotational symmetry.</p></details>
  </div>
</div>

<div class="pub">
  <div class="pub-num"><a href="{{ base_path }}/files/konen-paindaveine-2022-bernoulli.pdf">[1]</a></div>
  <div>
    <a class="pub-title" href="{{ base_path }}/files/konen-paindaveine-2022-bernoulli.pdf">Multivariate rho-quantiles: a spatial approach</a>, <span class="pub-authors">with Davy Paindaveine</span> <span class="pub-authors">(2022, 23 pp.)</span>
    <div class="pub-venue">Bernoulli 28 (3), 1912–1934</div>
    <div class="pub-links"><a href="https://doi.org/10.3150/21-BEJ1404">Journal</a> <a href="{{ base_path }}/files/konen-paindaveine-2022-bernoulli.pdf">PDF</a> <a href="{{ base_path }}/files/konen-paindaveine-2022-bernoulli-supplement.pdf">Supplement</a><span class="pp">53 pp.</span> <a href="{{ base_path }}/files/code/rho-quantiles-R-code.zip">R code</a></div>
    <details class="pub-abstract"><summary>Abstract</summary><p>By substituting an <i>L<sub>p</sub></i> loss function for the <i>L</i><sub>1</sub> loss function in the optimization problem defining quantiles, one obtains <i>L<sub>p</sub></i>-quantiles that, as shown recently, dominate their classical <i>L</i><sub>1</sub>-counterparts in financial risk assessment. In this work, we propose a concept of multivariate <i>L<sub>p</sub></i>-quantiles generalizing the spatial (<i>L</i><sub>1</sub>-)quantiles introduced by Probal Chaudhuri (J. Amer. Statist. Assoc. 91 (1996) 862–872). Rather than restricting to power loss functions, we actually allow for a large class of convex loss functions <i>ρ</i>. We carefully study existence and uniqueness of the resulting <i>ρ</i>-quantiles, both for a general probability measure over ℝ<sup><i>d</i></sup> and for a spherically symmetric one. Interestingly, the results crucially depend on <i>ρ</i> and on the nature of the underlying probability measure. Building on an investigation of the differentiability properties of the objective function defining <i>ρ</i>-quantiles, we introduce a companion concept of spatial <i>ρ</i>-depth, that generalizes the classical spatial depth. We study extreme <i>ρ</i>-quantiles and show in particular that extreme <i>L<sub>p</sub></i>-quantiles behave in fundamentally different ways for <i>p</i> ≤ 2 and <i>p</i> &gt; 2. Finally, we establish Bahadur representation results for sample <i>ρ</i>-quantiles and derive their asymptotic distributions. Throughout, we impose only very mild assumptions on the underlying probability measure, and in particular we never assume absolute continuity with respect to the Lebesgue measure.</p></details>
  </div>
</div>
