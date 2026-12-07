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

<div class="reference-wrapper">
  <header class="profile-header" aria-label="Profile">
    <a class="profile-avatar" href="#about-me" aria-label="Go to About Me">
      <img src="{{ '/images/profile.jpg' | relative_url }}" alt="Portrait of Kyeongyoon Lee">
    </a>

    <h1>Kyeongyoon Lee</h1>
    <p class="profile-position">M.S. Student</p>
    <p class="profile-affiliation">AIM Lab, SKKU</p>
    <p class="profile-location">Seoul, South Korea</p>
    <a class="profile-email" href="mailto:lky3685@skku.edu">lky3685@skku.edu</a>

    <nav class="profile-socials" aria-label="Contact links">
      <a href="mailto:lky3685@skku.edu" aria-label="Email Kyeongyoon Lee"><i class="fas fa-envelope" aria-hidden="true"></i></a>
      <a href="https://github.com/Yooonlee" target="_blank" rel="noopener noreferrer" aria-label="Kyeongyoon Lee on GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>
    </nav>
  </header>

  <div class="profile-content">
    <section id="about-me">
      <h2>About Me</h2>
      <p>I am <strong>Kyeongyoon Lee</strong>, an M.S. student at <strong>AIM Lab, Sungkyunkwan University (SKKU)</strong>. I received my bachelor’s degrees in Statistics and Computer Science from the University of Seoul. My research explores how multimodal AI systems can listen, see, and reason more efficiently.</p>
    </section>

    <hr>

    <section id="research">
      <h2>Research Direction</h2>
      <p>I am interested in capable and efficient multimodal models that understand long and dynamic real-world contexts.</p>
      <p>My research interests include:</p>
      <ul class="research-list">
        <li><strong>Multimodal Models</strong> for joint reasoning across audio, vision, and language.</li>
        <li><strong>Token Compression</strong> for reducing computation and memory while preserving useful evidence.</li>
        <li><strong>Video Understanding</strong> through temporal representations and memory mechanisms.</li>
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
                <a class="publication-image-link" href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer" aria-label="Open the OmniMAC project page">
                  <img src="{{ '/images/publications/omnimac-overview.png' | relative_url }}" alt="OmniMAC overview: question-conditioned state-space scanning over interleaved audio-visual tokens" loading="lazy">
                </a>
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="venue-tag venue-tag--preprint">arXiv 2026</span><span class="first-author-label">First author</span></div>
                <h3 class="paper-title"><a href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer">Extreme Omnimodal Video Token Reduction via State-Space Scanning</a></h3>
                <p class="paper-authors"><span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Soyun Choi, Jaehyuk Yeon, Aecheon Jung, Josep Marques, Youngeun Kim, Sungeun Hong</p>
                <p class="paper-venue"><em>arXiv preprint, 2026.</em></p>
                <p class="paper-summary"><strong>TL;DR</strong> Compresses audio-visual tokens before the LLM with one question-conditioned selective state-space scan over the interleaved stream, scoring tokens by relevance to the question without distance decay.</p>
                <div class="paper-links">
                  <a href="https://aim-skku.github.io/OmniMAC/" target="_blank" rel="noopener noreferrer">Project Page</a>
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
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="venue-tag venue-tag--accepted">AAAI 2027</span><span class="first-author-label">First author</span></div>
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
                <a class="publication-image-link" href="https://openreview.net/forum?id=zUbZRx1YeP" target="_blank" rel="noopener noreferrer" aria-label="Open Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources on OpenReview">
                  <img src="{{ '/images/publications/st-audiolm-figure1.png' | relative_url }}" alt="Figure 1 overview of the ST-Audio Encoder and ST-AudioLM">
                </a>
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="venue-tag venue-tag--accepted">EMNLP 2026</span></div>
                <h3 class="paper-title"><a href="https://openreview.net/forum?id=zUbZRx1YeP" target="_blank" rel="noopener noreferrer">Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources</a></h3>
                <p class="paper-authors">Oh Hyun-Bin, Kazuki Shimada, Yuhta Takida, Kim Sung-Bin, Toshimitsu Uesaka, Takashi Shibuya, <span class="author-highlight"><strong>Kyeongyoon Lee</strong></span>, Tae-Hyun Oh, Yuki Mitsufuji</p>
                <p class="paper-venue"><em>Empirical Methods in Natural Language Processing <strong>(EMNLP)</strong>, 2026. Main Conference.</em></p>
                <div class="paper-links">
                  <a href="https://openreview.net/forum?id=zUbZRx1YeP" target="_blank" rel="noopener noreferrer">OpenReview</a>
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
              </div>
              <div class="publication-details">
                <div class="publication-meta"><span class="venue-tag venue-tag--workshop">KDD 2026 Workshop</span><span class="first-author-label">First author</span></div>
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
                <p class="paper-summary">Integrated video, audio, and speech along the timeline to structure a video hierarchically into scene- and event-level units with a multimodal caption for each node, and built a retrieval system that returns a subgraph of only the segments semantically matching a user's keyword or sentence query.</p>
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
        <li><span>2026.02 — Present</span><div><strong>M.S. in Immersive Media Engineering</strong>, AIM Lab, Sungkyunkwan University (SKKU)</div></li>
        <li><span>2018.03 — 2024.08</span><div><strong>B.S. in Statistics &amp; B.E. in Computer Science</strong>, University of Seoul (UOS)</div></li>
      </ul>

      <h3>Experience</h3>
      <ul class="detail-list">
        <li><span>2025.09 — 2026.02</span><div><strong>Lab Intern</strong>, Department of Immersive Media Engineering, SKKU</div></li>
        <li><span>2025.03 — 2025.06</span><div><strong>Undergraduate Research Program</strong>, KAIST School of Computing · Prof. Oh Tae-Hyun</div></li>
        <li><span>2024.01 — 2025.03</span><div><strong>Loan Comparison Platform Team</strong>, Nonghyup Bank</div></li>
        <li><span>2023.06 — 2023.12</span><div><strong>Undergraduate Research Intern</strong>, Time-series TFT ML, Department of Statistics, UOS</div></li>
        <li><span>2023.01 — 2023.04</span><div><strong>DataHub Intern</strong>, Humax Mobility</div></li>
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

    <footer class="profile-footer">
      <p>Powered by Jekyll. Design adapted from the Minimal Light academic portfolio style.</p>
    </footer>
  </div>
</div>
