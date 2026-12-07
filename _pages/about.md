---
permalink: /
title: ""
excerpt: ""
author_profile: false
hide_masthead: true
body_class: minimal-profile-page
redirect_from:
  - /about/
  - /about.html
---

<div class="reference-wrapper">
  <header class="profile-header" aria-label="Profile">
    <a class="profile-portrait-link" href="#about-me" aria-label="Go to About">
      <img class="profile-portrait" src="{{ '/images/profile.jpg' | relative_url }}" alt="Portrait of Kyeongyoon Lee" width="152" height="152">
    </a>

    <div class="profile-identity">
      <h1>Kyeongyoon Lee</h1>
      <p class="profile-tagline">Efficient multimodal AI · Token reduction</p>
      <p class="profile-position">M.S. Student</p>
      <p class="profile-affiliation">AIM Lab, SKKU</p>
      <p class="profile-location">Seoul, South Korea</p>
      <a class="profile-email" href="mailto:lky3685@skku.edu">lky3685@skku.edu</a>
    </div>

    <nav class="profile-socials" aria-label="Contact links">
      <a href="mailto:lky3685@skku.edu" aria-label="Email Kyeongyoon Lee"><i class="fas fa-envelope" aria-hidden="true"></i><span>Email</span></a>
      <a href="https://github.com/Yooonlee" target="_blank" rel="noopener noreferrer" aria-label="Kyeongyoon Lee on GitHub"><i class="fab fa-github" aria-hidden="true"></i><span>GitHub</span></a>
      {% comment %}Add Google Scholar, CV PDF, and LinkedIn links here when their URLs are available.{% endcomment %}
    </nav>

    <nav class="profile-nav" aria-label="Page sections">
      <a href="#about-me" class="is-active" aria-current="location">About</a>
      <a href="#news">News</a>
      <a href="#publications">Publications</a>
      <a href="#projects">Projects</a>
      <a href="#background">Background</a>
      <a href="#honors">Honors</a>
    </nav>

    <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle color theme" aria-pressed="false">
      <span class="theme-toggle-icon" aria-hidden="true">◐</span>
      <span class="theme-toggle-label">Theme</span>
    </button>
  </header>

  <div class="profile-content">
    <section class="about-card" id="about-me">
      <h2>About &amp; Research Focus</h2>
      <p>I am <strong>Kyeongyoon Lee</strong>, an M.S. student at <strong>AIM Lab, Sungkyunkwan University (SKKU)</strong>. I received my bachelor's degrees in Statistics and Computer Science from the University of Seoul. My research explores how multimodal AI systems can listen, see, and reason more efficiently.</p>
      <div class="research-focus">
        <p class="research-statement">I study efficient multimodal models for long and dynamic real-world contexts.</p>
        <ul class="research-topics">
          <li class="topic-sky">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h2l2.2-5 3.2 10 3.2-10 2.2 5H21"/></svg>
            <strong>Multimodal Models</strong> <span>joint reasoning across audio, vision, and language.</span>
          </li>
          <li class="topic-lavender">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v4H5zM7 11h10v4H7zM9 17h6v3H9z"/></svg>
            <strong>Token Compression</strong> <span>reducing computation and memory while preserving useful evidence.</span>
          </li>
          <li class="topic-mint">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>
            <strong>Video Understanding</strong> <span>temporal representations and memory mechanisms.</span>
          </li>
        </ul>
      </div>
    </section>

    <section id="news">
      <h2>News</h2>
      <div class="news-list">
        <div class="news-item">
          <time datetime="2026-12">2026 Dec</time>
          <p><span class="news-new">NEW</span> <strong>Deferred Audio Pruning with Local Audio-Visual Dynamics for Omni-Modal Token Compression (A-PACK)</strong> is accepted to <span class="news-pill status-badge status-badge--accepted">AAAI 2027</span>.</p>
        </div>
        <div class="news-item">
          <time datetime="2026-08">2026 Aug</time>
          <p><strong>Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources</strong> is accepted to <span class="news-pill status-badge status-badge--accepted">EMNLP 2026 Main</span>.</p>
        </div>
        <div class="news-item">
          <time datetime="2026-06">2026 Jun</time>
          <p><strong>Hierarchical Multimodal Memory for Training-Free Video Moment Retrieval</strong> will appear at <span class="news-pill status-badge status-badge--workshop">RespMultimodal’26 · KDD 2026 Workshop</span>.</p>
        </div>
      </div>
    </section>

    <section id="publications">
      <div class="section-header">
        <div class="section-title-group"><h2>Publications</h2><span class="section-legend">* equal contribution</span></div>
        <div class="pub-filters" role="group" aria-label="Filter publications">
          <button type="button" class="is-active" data-filter="all" aria-pressed="true">All (4)</button>
          <button type="button" data-filter="first" aria-pressed="false">First Author (3)</button>
          <button type="button" data-filter="accepted" aria-pressed="false">Accepted (3)</button>
          <button type="button" data-filter="preprint" aria-pressed="false">Preprint (1)</button>
        </div>
      </div>

      <ol class="bibliography">
        <li class="publication-entry publication-entry--first-author" data-role="first" data-status="preprint">
          <div class="publication-row">
            <button type="button" class="publication-media publication-media--omnimac" data-zoom-caption="OmniMAC: question-conditioned state-space scanning over interleaved audio-visual tokens." aria-label="Enlarge the OmniMAC overview figure">
              <img src="{{ '/images/publications/omnimac-overview.png' | relative_url }}" alt="OmniMAC overview with question-conditioned state-space scanning over interleaved audio-visual tokens" loading="lazy">
              <img class="figure-mascot" src="{{ '/images/publications/omnimac-mascot.webp' | relative_url }}" alt="" width="44" height="44" loading="lazy">
              <span class="zoom-hint" aria-hidden="true">Click to zoom</span>
            </button>
            <div class="publication-details">
              <div class="badge-strip">
                <span class="status-badge status-badge--preprint"><span class="status-dot" aria-hidden="true"></span>arXiv 2026 · Preprint</span>
                <span class="status-badge status-badge--first"><span aria-hidden="true">★</span> First Author</span>
              </div>
              <h3 class="paper-title"><a href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer">Extreme Omnimodal Video Token Reduction via State-Space Scanning</a></h3>
              <p class="paper-authors"><strong class="author-self">Kyeongyoon Lee</strong>, Soyun Choi, Jaehyuk Yeon, Aecheon Jung, Josep Marques, Youngeun Kim, Sungeun Hong</p>
              <p class="paper-question">Q: Can one question-conditioned scan find audio-visual evidence that lies far apart in time?</p>
              <p class="paper-summary"><strong>TL;DR</strong> Compresses audio-visual tokens before the LLM with one question-conditioned selective state-space scan over the interleaved stream, scoring tokens by relevance to the question without distance decay.</p>
              <div class="paper-links">
                <a href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M13 11l6-6M19 13v6H5V5h6"/></svg>Project Page</a>
              </div>
            </div>
          </div>
        </li>

        <li class="publication-entry publication-entry--first-author" data-role="first" data-status="accepted">
          <div class="publication-row">
            <button type="button" class="publication-media" data-zoom-caption="A-PACK: deferred audio pruning with local audio-visual dynamics for omni-modal token compression." aria-label="Enlarge the A-PACK teaser figure">
              <img src="{{ '/images/publications/a-pack-teaser.png' | relative_url }}" alt="A-PACK deferred audio pruning and local audio-visual dynamics overview" loading="lazy">
              <span class="zoom-hint" aria-hidden="true">Click to zoom</span>
            </button>
            <div class="publication-details">
              <div class="badge-strip">
                <span class="status-badge status-badge--accepted"><span class="status-dot" aria-hidden="true"></span>AAAI 2027 · Accepted</span>
                <span class="status-badge status-badge--first"><span aria-hidden="true">★</span> First Author</span>
              </div>
              <h3 class="paper-title"><a href="https://aim-skku.github.io/A-PACK/" target="_blank" rel="noopener noreferrer">Deferred Audio Pruning with Local Audio-Visual Dynamics for Omni-Modal Token Compression</a></h3>
              <p class="paper-authors"><strong class="author-self">Kyeongyoon Lee</strong>, Hongyeob Kim, Youngeun Kim, Sungeun Hong</p>
              <p class="paper-question">Q: When should an Omni-LLM prune audio tokens: before or after it reads the question?</p>
              <p class="paper-summary"><strong>TL;DR</strong> A training-free, two-stage framework that keeps audio before the LLM, compresses video with local audio-visual dynamics, and prunes low-relevance audio and video tokens inside the LLM.</p>
              <div class="paper-links">
                <a href="https://aim-skku.github.io/A-PACK/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M13 11l6-6M19 13v6H5V5h6"/></svg>Project Page</a>
                <a href="https://arxiv.org/abs/2608.08794" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7zM14 3v5h5M10 13h5M10 17h5"/></svg>arXiv</a>
              </div>
            </div>
          </div>
        </li>

        <li class="publication-entry" data-role="co" data-status="accepted">
          <div class="publication-row">
            <button type="button" class="publication-media" data-zoom-caption="ST-AudioLM: spatio-temporal audio encoder and language modeling for dynamic sound sources." aria-label="Enlarge the ST-AudioLM overview figure">
              <img src="{{ '/images/publications/st-audiolm-figure1.png' | relative_url }}" alt="ST-AudioLM overview for dynamic sound sources" loading="lazy">
              <span class="zoom-hint" aria-hidden="true">Click to zoom</span>
            </button>
            <div class="publication-details">
              <div class="badge-strip">
                <span class="status-badge status-badge--accepted status-badge--main"><span class="status-dot" aria-hidden="true"></span>EMNLP 2026 · Main Conference</span>
              </div>
              <h3 class="paper-title"><a href="https://openreview.net/forum?id=zUbZRx1YeP" target="_blank" rel="noopener noreferrer">Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources</a></h3>
              <p class="paper-authors">Oh Hyun-Bin, Kazuki Shimada, Yuhta Takida, Kim Sung-Bin, Toshimitsu Uesaka, Takashi Shibuya, <strong class="author-self">Kyeongyoon Lee</strong>, Tae-Hyun Oh, Yuki Mitsufuji</p>
              <p class="paper-question">Q: How can language models understand moving sound sources across space and time?</p>
              <p class="paper-summary"><strong>TL;DR</strong> Couples a spatio-temporal audio encoder with an LLM to reason over dynamic, moving sound sources in 3D acoustic scenes.</p>
              <div class="paper-links">
                <a href="https://openreview.net/forum?id=zUbZRx1YeP" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H8l-4 3zM8 9h8M8 13h5"/></svg>OpenReview</a>
              </div>
            </div>
          </div>
        </li>

        <li class="publication-entry publication-entry--first-author" data-role="first" data-status="accepted">
          <div class="publication-row">
            <button type="button" class="publication-media" data-zoom-caption="Hierarchical Multimodal Memory for training-free video moment retrieval." aria-label="Enlarge the Hierarchical Multimodal Memory figure">
              <img src="{{ '/images/hmma-kdd2026-workshop.png' | relative_url }}" alt="Hierarchical Multimodal Memory architecture overview" loading="lazy">
              <span class="zoom-hint" aria-hidden="true">Click to zoom</span>
            </button>
            <div class="publication-details">
              <div class="badge-strip">
                <span class="status-badge status-badge--workshop"><span class="status-dot" aria-hidden="true"></span>KDD 2026 Workshop · Accepted</span>
                <span class="status-badge status-badge--first"><span aria-hidden="true">★</span> First Author</span>
              </div>
              <h3 class="paper-title"><a href="{{ '/files/publications/hierarchical-multimodal-memory-kdd2026.pdf' | relative_url }}">Hierarchical Multimodal Memory for Training-Free Video Moment Retrieval</a></h3>
              <p class="paper-authors"><strong class="author-self">Kyeongyoon Lee</strong>, Hongyeob Kim, Sungeun Hong</p>
              <p class="paper-question">Q: Can reusable multimodal memory retrieve precise moments without training?</p>
              <p class="paper-summary"><strong>TL;DR</strong> Builds reusable hierarchical memory from visual captions and ASR, then uses query-aware proposals and multimodal re-ranking to retrieve precise video moments without training.</p>
              <div class="paper-links">
                <a href="{{ '/files/publications/hierarchical-multimodal-memory-kdd2026.pdf' | relative_url }}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7zM14 3v5h5M10 13h5M10 17h5"/></svg>PDF</a>
              </div>
            </div>
          </div>
        </li>
      </ol>

      <article class="domestic-card">
        <h3>Domestic</h3>
        <div class="badge-strip">
          <span class="status-badge status-badge--domestic">KSC 2023 · Undergraduate Division</span>
          <span class="status-badge status-badge--first"><span aria-hidden="true">★</span> Co-First Author</span>
        </div>
        <h4 class="paper-title">GPT and Stable Diffusion-based Reading Activity Service</h4>
        <p class="paper-authors">SeYun Bae*, <strong class="author-self">Kyeongyoon Lee*</strong>, JinSu Lee, Hogyun Jeon, Hyunggu Jung</p>
      </article>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <ol class="bibliography project-list">
        <li class="publication-entry project-entry">
          <div class="publication-row">
            <button type="button" class="publication-media" data-zoom-caption="Hierarchical omni-modal video graph with scene- and event-level captions." aria-label="Enlarge the ETRI project figure">
              <img src="{{ '/images/project_etri.jpg' | relative_url }}" alt="Hierarchical omni-modal video graph with scene- and event-level captions" loading="lazy">
              <span class="zoom-hint" aria-hidden="true">Click to zoom</span>
            </button>
            <div class="publication-details">
              <div class="badge-strip project-meta">
                <span class="status-badge status-badge--agency">ETRI</span>
                <span class="project-period">Jul. 2025 – Nov. 2025</span>
              </div>
              <h3 class="paper-title">Multimodal AI-based Analysis and Summarization of Key Media Information</h3>
              <p class="paper-authors">Funded by Electronics and Telecommunications Research Institute (ETRI)</p>
              <p class="paper-summary">Integrated video, audio, and speech along the timeline to structure a video hierarchically into scene- and event-level units with a multimodal caption for each node, and built a retrieval system that returns a subgraph of only the segments semantically matching a user's keyword or sentence query.</p>
            </div>
          </div>
        </li>
        <li class="publication-entry project-entry">
          <div class="publication-row">
            <button type="button" class="publication-media" data-zoom-caption="Digital medical device software for multimodal depression and anxiety assessment." aria-label="Enlarge the MOTIE project figure">
              <img src="{{ '/images/project_motie.jpg' | relative_url }}" alt="Digital medical device software overview" loading="lazy">
              <span class="zoom-hint" aria-hidden="true">Click to zoom</span>
            </button>
            <div class="publication-details">
              <div class="badge-strip project-meta">
                <span class="status-badge status-badge--agency">MOTIE</span>
                <span class="project-period">Apr. 2025 – Jun. 2027</span>
              </div>
              <h3 class="paper-title">Multimodal AI for Depression and Anxiety Assessment from Counseling Conversations</h3>
              <p class="paper-authors">Funded by Ministry of Trade, Industry and Energy (MOTIE) / Korea Planning &amp; Evaluation Institute of Industrial Technology (KEIT)</p>
              <p class="paper-summary">Predicts the severity of depression and anxiety from counseling conversations together with multimodal signals such as speech and video. An LLM extracts symptom-related information, and scale-specific classifiers aggregate it to predict PHQ-9 and GAD-7 score ranges.</p>
            </div>
          </div>
        </li>
      </ol>
    </section>

    <section id="background">
      <h2>Background</h2>
      <div class="background-group">
        <h3>Education</h3>
        <ul class="detail-list">
          <li><span>2026.02 — Present</span><div><strong>M.S. in Immersive Media Engineering</strong>, AIM Lab, Sungkyunkwan University (SKKU)</div></li>
          <li><span>2018.03 — 2024.08</span><div><strong>B.S. in Statistics &amp; B.E. in Computer Science</strong>, University of Seoul (UOS)</div></li>
        </ul>
      </div>
      <div class="background-group">
        <h3>Experience</h3>
        <ul class="detail-list">
          <li><span>2025.09 — 2026.02</span><div><strong>Lab Intern</strong>, Department of Immersive Media Engineering, SKKU</div></li>
          <li><span>2025.03 — 2025.06</span><div><strong>Undergraduate Research Program</strong>, KAIST School of Computing · Prof. Oh Tae-Hyun</div></li>
          <li><span>2024.01 — 2025.03</span><div><strong>Loan Comparison Platform Team</strong>, Nonghyup Bank</div></li>
          <li><span>2023.06 — 2023.12</span><div><strong>Undergraduate Research Intern</strong>, Time-series TFT ML, Department of Statistics, UOS</div></li>
          <li><span>2023.01 — 2023.04</span><div><strong>DataHub Intern</strong>, Humax Mobility</div></li>
        </ul>
      </div>
    </section>

    <section id="honors">
      <h2>Honors &amp; Awards</h2>
      <ul class="awards-list">
        <li>AWS Certified Solutions Architect – Associate (C03)</li>
        <li>Shinhan Big Data Hackathon Award</li>
        <li>Hanium Contest ICT Company and Media CEO Award</li>
        <li>KSC 2023 Undergraduate Division Encouragement Award</li>
      </ul>
    </section>

    <footer class="profile-footer"><p>Powered by Jekyll.</p></footer>
  </div>
</div>

<dialog id="figure-lightbox" aria-label="Enlarged figure preview">
  <div class="lightbox-panel">
    <button type="button" id="lightbox-close" class="lightbox-close">Close</button>
    <img id="lightbox-img" alt="">
    <p id="lightbox-caption"></p>
  </div>
</dialog>
