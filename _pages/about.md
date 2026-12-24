---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Yuheng Chen (陈昱衡) is a Ph.D. student in computer science at [Shanghai Jiao Tong University](https://en.sjtu.edu.cn/), advised by Prof. [Lizhuang Ma](https://dmcv.sjtu.edu.cn/people/) in the [DMCV Lab](https://dmcv.sjtu.edu.cn/). He works closely with Prof. [Jiangning Zhang](https://zhangzjn.github.io/) and [Teng Hu](https://sjtuplayer.github.io/).

His research interests include video generation, world models, and embodied agents. Specifically, he is interested in three directions. (1) For video generation, he studies next-generation architectures, including using DiT as a renderer driven by strong understanding models, unified architectures that support both generation and understanding, and principled MoE and linear-attention designs for scaling video generation. (2) For world models, he focuses on simple yet effective memory mechanisms and interactive, full-duplex world models. (3) For embodied agents, he is particularly interested in the agentic LLM paradigm. More broadly, he aims to develop unified approaches to generation and understanding. He develops video foundation models as an intern with Bilibili’s IndexVision team (B-UP Talent Program).

<!-- My research interest includes neural machine translation and computer vision. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=FlhfEiwAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=FlhfEiwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>). -->


<!-- # 🔥 News -->
<!-- - *2022.02*: &nbsp;🎉🎉 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  -->
<!-- - *2022.02*: &nbsp;🎉🎉 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  -->

# 📝 Publications

<h2 class="publication-year-heading">Video Generation</h2>

<div class="publication-list">
  <article class="publication-item has-thumb">
    <figure class="publication-thumb">
      <img src="/assets/publications/2026/cinedance.png" alt="CineDance overview figure">
    </figure>
    <div class="publication-content">
      <p class="publication-title-line">CineDance: Towards Next-Generation Multi-Shot Long-Form Cinematic Audio-Video Generation</p>
      <p class="publication-authors-line"><strong>Yuheng Chen</strong>, Teng Hu, Yuji Wang, Qingdong He, Zhucun Xue, Qianyu Zhou, Jason Li, Lizhuang Ma, Jiangning Zhang, Dacheng Tao</p>
      <p class="publication-venue-line">IJCV 2026</p>
      <div class="publication-links-row">
        <a class="publication-link" href="/projects/CineDance/">Page</a>
        <a class="publication-link" href="https://arxiv.org/pdf/2606.09639" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>

  <article class="publication-item has-thumb">
    <figure class="publication-thumb">
      <img src="/assets/publications/2026/omni-customizer.png" alt="Omni-Customizer overview figure">
    </figure>
    <div class="publication-content">
      <p class="publication-title-line">Omni-Customizer: End-to-End MultiModal Customization for Joint Audio-Video Generation</p>
      <p class="publication-authors-line"><strong>Yuheng Chen</strong>, Qingdong He, Teng Hu, Yuji Wang, Yabiao Wang, Lizhuang Ma, Jiangning Zhang</p>
      <p class="publication-venue-line">ICLR 2027</p>
      <div class="publication-links-row">
        <a class="publication-link" href="https://arxiv.org/abs/2605.17488" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>

  <article class="publication-item has-thumb">
    <figure class="publication-thumb">
      <img src="/assets/publications/2025/instancev.png" alt="InstanceV overview figure">
    </figure>
    <div class="publication-content">
      <p class="publication-title-line">InstanceV: Instance-Level Video Generation</p>
      <p class="publication-authors-line"><strong>Yuheng Chen</strong>, Teng Hu, Jiangning Zhang, Zhucun Xue, Ran Yi, Lizhuang Ma</p>
      <p class="publication-venue-line">2025</p>
      <div class="publication-links-row">
        <a class="publication-link" href="/projects/InstanceV/">Page</a>
        <a class="publication-link" href="https://arxiv.org/abs/2511.23146" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>
</div>

<h2 class="publication-year-heading">Embodied AI</h2>

<div class="publication-list">
  <article id="buseth" class="publication-item has-thumb">
    <figure class="publication-thumb">
      <img src="/projects/BuseTH/assets/teaser.webp" alt="BuseTH overview for action segmentation in 4D point cloud videos" loading="lazy">
    </figure>
    <div class="publication-content">
      <p class="publication-title-line">BuseTH: Learning Busemann Temporal Hierarchies for Action Segmentation in 4D Point Cloud Videos</p>
      <p class="publication-authors-line"><strong>Yuheng Chen</strong>, Qianyu Zhou, Hao Yang, Xuequan Lu, Lizhuang Ma</p>
      <p class="publication-venue-line">AAAI 2027 <strong>(Oral)</strong></p>
      <div class="publication-links-row">
        <a class="publication-link" href="/projects/BuseTH/">Page</a>
        <a class="publication-link" href="https://github.com/AliothChen/BuseTH" target="_blank" rel="noopener">Code</a>
      </div>
    </div>
  </article>
</div>

<h2 class="publication-year-heading">Quantum Computing</h2>

<div class="publication-list">
  <article class="publication-item has-thumb">
    <figure class="publication-thumb">
      <img src="/images/publications/quantum_survey.webp" alt="Quantum circuit synthesis survey figure">
    </figure>
    <div class="publication-content">
      <p class="publication-title-line">Quantum Circuit Synthesis and Compilation Optimization: Overview and Prospects</p>
      <p class="publication-authors-line">Yan Ge, Wu Wenjie, <strong>Chen Yuheng</strong>, Pan Kaisen, Lu Xudong, Zhou Zixiang, Wang Yuhan, Wang Ruocheng, Yan Junchi</p>
      <p class="publication-venue-line">TPAMI 2026</p>
      <div class="publication-links-row">
        <a class="publication-link" href="https://mp.weixin.qq.com/s/TVHtSIk1zbwIY8gPBvfynw" target="_blank" rel="noopener">Page</a>
        <a class="publication-link" href="https://arxiv.org/abs/2407.00736" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>
</div>

<h2 class="publication-year-heading">Preprints</h2>

<div class="publication-list">
  <article class="publication-item has-thumb">
    <figure class="publication-thumb">
      <img src="/assets/publications/2026/stdrc.png" alt="ST-DRC overview figure">
    </figure>
    <div class="publication-content">
      <p class="publication-title-line">Spatial-Temporal Decoupled Reference Conditioning for Identity-Preserving Text-to-Video Generation</p>
      <p class="publication-authors-line"><strong>Yuheng Chen</strong>, Teng Hu, Yuji Wang, Qingdong He, Lizhuang Ma, Jiangning Zhang</p>
      <p class="publication-venue-line">arXiv:2606.02441</p>
      <div class="publication-links-row">
        <a class="publication-link" href="/projects/ST-DRC/">Page</a>
        <a class="publication-link" href="https://arxiv.org/abs/2606.02441" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>
</div>

<!-- - [Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet](https://github.com), A, B, C, **CVPR 2020** -->



<!-- # 🎖 Honors and Awards
- *2021.10* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.09* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  -->

# 📖 Education
- *2025.09 – present*, Ph.D. student in Computer Science, Shanghai Jiao Tong University.
- *2021.08 – 2025.06*, B.S. in Computer Science and Technology, Shanghai Jiao Tong University. Engineering Honors Program, [Zhiyuan College](https://en.zhiyuan.sjtu.edu.cn/).

# 💻 Internships
- *2026.12 – present*, **Bilibili · IndexVision (B-UP Talent Program)**<br>
  Research and development of foundation models for video generation.<br>
  Yuheng works on pretraining, develops algorithms and pipelines for training data, and leads exploratory research on next-generation video foundation models.
- *2026.07 – 2026.12*, **Tencent · World Model Team**, Game AI Engine Department, Shanghai, China.
- *2024.12 – 2026.06*, **Tencent · YouTu Lab**, Shanghai, China.
