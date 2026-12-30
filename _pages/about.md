---
permalink: /
title: ""
excerpt: ""
author_profile: false
body_class: minimal-profile-page
redirect_from:
  - /about/
  - /about.html
---

<header class="profile-header" id="about-me" aria-labelledby="profile-name">
  <a class="profile-avatar" href="#about-me" aria-label="Go to About Me">
    <img src="{{ site.author.avatar | relative_url }}" alt="Portrait of Kyeongyoon Lee" width="600" height="600">
  </a>
  <div class="profile-identity">
    <h1 id="profile-name">{{ site.author.name }}</h1>
    <p class="profile-position">M.S. Student, AIM Lab, Sungkyunkwan University (SKKU)</p>
    <p class="profile-location">{{ site.author.location }}</p>
  </div>
  <p class="profile-intro">I study how multimodal language models use sound and vision to answer questions about video. I earned my bachelor’s degrees in Statistics and Computer Science at the University of Seoul.</p>
  <nav class="profile-socials" aria-label="Contact links">
    <a href="mailto:{{ site.author.email | escape }}" title="{{ site.author.email | escape }}"><i class="fas fa-envelope" aria-hidden="true"></i>Email</a>
    <a href="https://github.com/{{ site.author.github | escape }}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
    {% assign scholar_url = site.author.googlescholar | strip %}
    {% if scholar_url != empty %}<a href="{{ scholar_url | escape }}"><i class="fas fa-graduation-cap" aria-hidden="true"></i>Google Scholar</a>{% endif %}
    {% assign linkedin_url = site.author.linkedin | strip %}
    {% if linkedin_url != empty %}<a href="{{ linkedin_url | escape }}"><i class="fab fa-linkedin" aria-hidden="true"></i>LinkedIn</a>{% endif %}
  </nav>
</header>

<div class="profile-content">
    <section id="research">
      <h2>Research Interests</h2>
      <p>I study efficient multimodal models that see, hear, and act, keeping the details that matter even for long videos and small devices.</p>
      <ul class="research-list">
        <li><strong>Audio-visual LLMs</strong><span>Link what a model hears to what it sees, even when the cues occur at different times.</span></li>
        <li><strong>Token compression</strong><span>Use the question to select which audio and video tokens survive pruning.</span></li>
        <li><strong>Long-video understanding</strong><span>Follow events and context across long videos to answer questions about them.</span></li>
        <li><strong>Vision-Language-Action (VLA)</strong><span>Connect visual scenes and language instructions to the actions a robot takes.</span></li>
        <li><strong>On-device inference</strong><span>Measure how compression affects latency, peak memory, and answer quality.</span></li>
      </ul>
    </section>

    <hr>

    <section id="news">
      <h2>News</h2>
      <ul class="news-list">
        <li><time datetime="2026-12">2026.12</time><span><strong>Deferred Audio Pruning with Local Audio-Visual Dynamics for Omni-Modal Token Compression (A-PACK)</strong> accepted to <span class="text-accent">AAAI 2027</span>.</span></li>
        <li><time datetime="2026-08">2026.08</time><span><strong>Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources</strong> accepted to <span class="text-accent">EMNLP 2026 Main Conference</span>.</span></li>
        <li><time datetime="2026-06">2026.06</time><span><strong>Hierarchical Multimodal Memory for Training-Free Video Moment Retrieval</strong> accepted to <span class="text-accent">RespMultimodal’26 (KDD 2026 Workshop)</span>.</span></li>
      </ul>
    </section>

    <hr>

    <section id="publications">
      <h2 class="publications-heading">Publications</h2>
      <p class="pub-legend">* equal contribution · left accent indicates first-author paper</p>

      <div class="publications">
        <ol class="bibliography">
          <li class="publication-entry is-first-author">
            <div class="publication-row">
              <div class="publication-media">
                <a class="publication-image-link" href="https://arxiv.org/abs/2612.42553" target="_blank" rel="noopener noreferrer" aria-label="Open the token pruning energy paper on arXiv">
                  <img src="{{ '/images/publications/token-pruning-energy.png' | relative_url }}" alt="Time per question versus GPU power: pruning uses less energy, while 4-bit quantization alone is slower and uses more" loading="lazy">
                </a>
                <span class="venue-badge">arXiv 2026</span>
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="first-author-label">First author</span></div>
                <h3 class="paper-title"><a href="https://arxiv.org/abs/2612.42553" target="_blank" rel="noopener noreferrer">Faster Is Not Always Greener: Energy of Token Pruning in Omni-Modal LLMs</a></h3>
                <p class="paper-authors"><span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Soohwan So, Sungeun Hong</p>
                <p class="paper-venue"><em>arXiv preprint, 2026.</em></p>
                <p class="paper-summary"><strong>TL;DR</strong> Measures GPU energy per correct answer for token pruning in an omni-modal LLM and shows that the fastest configuration is not the most energy-efficient.</p>
                <div class="paper-links">
                  <a href="https://arxiv.org/abs/2612.42553" target="_blank" rel="noopener noreferrer">arXiv</a>
                </div>
              </div>
            </div>
          </li>

          <li class="publication-entry is-first-author">
            <div class="publication-row">
              <div class="publication-media">
                <a class="publication-image-link" href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer" aria-label="Open the OmniMAC project page">
                  <img src="{{ '/images/publications/omnimac-overview.png' | relative_url }}" alt="OmniMAC overview: question-conditioned state-space scanning over interleaved audio-visual tokens" loading="lazy">
                </a>
                <span class="venue-badge">arXiv 2026</span>
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="first-author-label">First author</span></div>
                <h3 class="paper-title"><a href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer">Extreme Omnimodal Video Token Reduction via State-Space Scanning</a></h3>
                <p class="paper-authors"><span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Soyun Choi, Jaehyuk Yeon, Aecheon Jung, Josep Marques, Youngeun Kim, Sungeun Hong</p>
                <p class="paper-venue"><em>arXiv preprint, 2026.</em></p>
                <p class="paper-summary"><strong>TL;DR</strong> Compresses audio-visual tokens before the LLM with one question-conditioned selective state-space scan over the interleaved stream, scoring tokens by relevance to the question without distance decay.</p>
                <div class="paper-links">
                  <a href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer">Project Page</a>
                  <a href="https://arxiv.org/abs/2612.19130" target="_blank" rel="noopener noreferrer">arXiv</a>
                </div>
              </div>
            </div>
          </li>

          <li class="publication-entry is-first-author">
            <div class="publication-row">
              <div class="publication-media">
                <a class="publication-image-link" href="https://aim-skku.github.io/A-PACK/" target="_blank" rel="noopener noreferrer" aria-label="Open the A-PACK project page">
                  <img src="{{ '/images/publications/a-pack-teaser.png' | relative_url }}" alt="A-PACK deferred audio pruning and local audio-visual dynamics overview" loading="lazy">
                </a>
                <span class="venue-badge">AAAI 2027</span>
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="first-author-label">First author</span></div>
                <h3 class="paper-title"><a href="https://aim-skku.github.io/A-PACK/" target="_blank" rel="noopener noreferrer">Deferred Audio Pruning with Local Audio-Visual Dynamics for Omni-Modal Token Compression</a></h3>
                <p class="paper-authors"><span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Hongyeob Kim, Youngeun Kim, Sungeun Hong</p>
                <p class="paper-venue"><em>AAAI Conference on Artificial Intelligence <strong>(AAAI)</strong>, 2027.</em></p>
                <p class="paper-summary"><strong>TL;DR</strong> A training-free, two-stage framework that keeps audio before the LLM, compresses video with local audio-visual dynamics, and prunes low-relevance audio and video tokens inside the LLM.</p>
                <div class="paper-links">
                  <a href="https://aim-skku.github.io/A-PACK/" target="_blank" rel="noopener noreferrer">Project Page</a>
                  <a href="https://arxiv.org/abs/2608.08794" target="_blank" rel="noopener noreferrer">arXiv</a>
                </div>
              </div>
            </div>
          </li>

          <li class="publication-entry">
            <div class="publication-row">
              <div class="publication-media">
                <a class="publication-image-link" href="https://st-audiolm.github.io/" target="_blank" rel="noopener noreferrer" aria-label="Open the ST-AudioLM project page">
                  <img src="{{ '/images/publications/st-audiolm-figure1.png' | relative_url }}" alt="Figure 1 overview of the ST-Audio Encoder and ST-AudioLM">
                </a>
                <span class="venue-badge">EMNLP 2026</span>
              </div>
              <div class="publication-details">
                <h3 class="paper-title"><a href="https://st-audiolm.github.io/" target="_blank" rel="noopener noreferrer">Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources</a></h3>
                <p class="paper-authors">Oh Hyun-Bin, Kazuki Shimada, Yuhta Takida, Kim Sung-Bin, Toshimitsu Uesaka, Takashi Shibuya, <span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Tae-Hyun Oh, Yuki Mitsufuji</p>
                <p class="paper-venue"><em>Empirical Methods in Natural Language Processing <strong>(EMNLP)</strong>, 2026. Main Conference.</em></p>
                <p class="paper-summary"><strong>TL;DR</strong> Encodes first-order ambisonic audio into semantic and time-resolved trajectory tokens for an LLM to reason about what is sounding, where it is, and how it moves, and introduces ST-AudioQA, a benchmark of static and moving sources.</p>
                <div class="paper-links">
                  <a href="https://st-audiolm.github.io/" target="_blank" rel="noopener noreferrer">Project Page</a>
                  <a href="https://arxiv.org/abs/2606.14141" target="_blank" rel="noopener noreferrer">arXiv</a>
                </div>
              </div>
            </div>
          </li>

          <li class="publication-entry is-first-author">
            <div class="publication-row">
              <div class="publication-media">
                <a class="publication-image-link" href="{{ '/files/publications/hierarchical-multimodal-memory-kdd2026.pdf' | relative_url }}" aria-label="Open Hierarchical Multimodal Memory for Training-Free Video Moment Retrieval PDF">
                  <img src="{{ '/images/hmma-kdd2026-workshop.png' | relative_url }}" alt="Hierarchical Multimodal Memory architecture overview" loading="lazy">
                </a>
                <span class="venue-badge">KDD 2026 Workshop</span>
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="first-author-label">First author</span></div>
                <h3 class="paper-title"><a href="{{ '/files/publications/hierarchical-multimodal-memory-kdd2026.pdf' | relative_url }}">Hierarchical Multimodal Memory for Training-Free Video Moment Retrieval</a></h3>
                <p class="paper-authors"><span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Hongyeob Kim, Sungeun Hong</p>
                <p class="paper-venue"><em>RespMultimodal’26: Responsible Multimodal Foundation Models for Knowledge Discovery, <strong>KDD 2026 Workshop</strong>.</em></p>
                <p class="paper-summary"><strong>TL;DR</strong> Builds reusable hierarchical memory from visual captions and ASR, then uses query-aware proposals and multimodal re-ranking to retrieve precise video moments without training.</p>
                <div class="paper-links">
                  <a href="{{ '/files/publications/hierarchical-multimodal-memory-kdd2026.pdf' | relative_url }}">PDF</a>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>

      <div class="domestic-publication">
        <h3>Domestic</h3>
        <p><strong>GPT and Stable Diffusion-based Reading Activity Service</strong><br>
        SeYun Bae*, <span class="author-highlight"><strong>Kyeongyoon Lee*</strong></span>, JinSu Lee, Hogyun Jeon, Hyunggu Jung<br>
        <em>KSC 2023 Undergraduate Division</em> · *equal contribution</p>
      </div>
    </section>

    <hr>

    <section id="projects">
      <h2>Projects</h2>

      <div class="publications">
        <ol class="bibliography">
          <li class="publication-entry">
            <div class="publication-row">
              <div class="publication-media">
                <img src="{{ '/images/project_etri.jpg' | relative_url }}" alt="Hierarchical omni-modal video graph with scene- and event-level captions" loading="lazy">
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="venue-tag venue-tag--preprint">ETRI</span></div>
                <h3 class="paper-title">Multimodal AI-based Analysis and Summarization of Key Media Information</h3>
                <p class="paper-venue"><em>Jul. 2025 – Nov. 2025</em></p>
                <p class="paper-authors">Funded by Electronics and Telecommunications Research Institute (ETRI)</p>
                <p class="paper-summary">Structured videos into hierarchical scene- and event-level graphs using video, audio, and speech, enabling query-based retrieval of relevant segments.</p>
              </div>
            </div>
          </li>

          <li class="publication-entry">
            <div class="publication-row">
              <div class="publication-media">
                <img src="{{ '/images/project_motie.jpg' | relative_url }}" alt="Digital medical device software overview" loading="lazy">
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="venue-tag venue-tag--preprint">MOTIE</span></div>
                <h3 class="paper-title">Multimodal AI for Depression and Anxiety Assessment from Counseling Conversations</h3>
                <p class="paper-venue"><em>Apr. 2025 – Jun. 2027</em></p>
                <p class="paper-authors">Funded by Ministry of Trade, Industry and Energy (MOTIE) / Korea Planning &amp; Evaluation Institute of Industrial Technology (KEIT)</p>
                <p class="paper-summary">Predicts the severity of depression and anxiety from counseling conversations together with multimodal signals such as speech and video. An LLM extracts symptom-related information, and scale-specific classifiers aggregate it to predict PHQ-9 and GAD-7 score ranges.</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <hr>

    <section id="background">
      <h2>Background</h2>

      <h3>Education</h3>
      <ul class="detail-list">
        <li><span class="detail-date">2026.02 — Present</span><div><strong>M.S. in Immersive Media Engineering</strong><span class="detail-institution">, AIM Lab, Sungkyunkwan University (SKKU)</span></div></li>
        <li><span class="detail-date">2018.03 — 2024.08</span><div><strong>B.S. in Statistics &amp; B.E. in Computer Science</strong><span class="detail-institution">, University of Seoul (UOS)</span></div></li>
      </ul>

      <h3>Experience</h3>
      <ul class="detail-list">
        <li><span class="detail-date">2025.09 — 2026.02</span><div><strong>Lab Intern</strong><span class="detail-institution">, Department of Immersive Media Engineering, SKKU</span></div></li>
        <li><span class="detail-date">2025.03 — 2025.06</span><div><strong>Undergraduate Research Program</strong><span class="detail-institution">, KAIST School of Computing · Prof. Oh Tae-Hyun</span></div></li>
        <li><span class="detail-date">2024.01 — 2025.03</span><div><strong>Loan Comparison Platform Team</strong><span class="detail-institution">, Nonghyup Bank</span></div></li>
        <li><span class="detail-date">2023.06 — 2023.12</span><div><strong>Undergraduate Research Intern</strong><span class="detail-institution">, Time-series TFT ML, Department of Statistics, UOS</span></div></li>
        <li><span class="detail-date">2023.01 — 2023.04</span><div><strong>DataHub Intern</strong><span class="detail-institution">, Humax Mobility</span></div></li>
      </ul>
    </section>

    <hr>

    <section id="honors">
      <h2>Honors &amp; Awards</h2>
      <ul class="awards-list">
        <li>AWS Certified Solutions Architect – Associate (C03)</li>
        <li>Shinhan Big Data Hackathon Award</li>
        <li>Hanium Contest ICT Company and Media CEO Award</li>
        <li>KSC 2023 Undergraduate Division Encouragement Award</li>
      </ul>
    </section>
</div>
