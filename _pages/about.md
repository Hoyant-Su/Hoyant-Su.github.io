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

# Haoyang Su

**Ph.D. Student**, Fudan University · Shanghai Innovation Institute · Shanghai Artificial Intelligence Laboratory  
*(2024-09 — Present)*  

**Bachelor**, Fudan University  
*(2020-09 — 2024-06)*  

My research focuses on **LLM agents**, **agentic reinforcement learning**, **efficient inference for coding & CLI agents**, and **autonomous scientific synthesis**—spanning multi-turn credit assignment (**A³ / ShellOps**), adaptive structured agentic inference (**JevSpawn**), native non-Transformer speculative decoding (**Spancast**), and living domain genealogies (**SciLineage**). Previously, I also worked on multimodal medical AI and vision–language agent systems.

**Quick Links:** [GitHub](https://github.com/Hoyant-Su) · [Hugging Face](https://huggingface.co/Hoyant-Su) · [PyPI (`spancast-serving`)](https://pypi.org/project/spancast-serving/) · [X (@HaoyangSu_)](https://x.com/HaoyangSu_) · [Google Scholar](https://scholar.google.com/citations?user=a5INLkEAAAAJ) · [ORCID](https://orcid.org/0000-0003-3378-1440) · [MedLib Open Benchmark](https://hoyant-su.github.io/medlib-benchmark/)

---

# 📄 Representative Works

1. **A Survey of Looped Transformers**  
   *Preprint (Figshare, DOI: 10.6084/m9.figshare.35397742), Dec 2026*  
   **Haoyang Su**  
   *TL;DR:* A 250-page survey reviewing **673 works** (169 GitHub repos, 78 HF links) through Dec 2026 under a unified recurrent-operator formulation—synthesizing theory, architectures (GLM-5.4, Huginn, Ouro, MoR, Looped-MoE), serving systems, 5 cross-modal domains, and variable-depth safety.  
   [📄 PDF](https://hoyant-su.github.io/Looped-Transformers/A_Survey_of_Looped_Transformers.pdf) · [📄 Paper (DOI)](https://doi.org/10.6084/m9.figshare.35397742) · [🌐 Project Page](https://hoyant-su.github.io/Looped-Transformers/) · [💻 GitHub](https://github.com/Hoyant-Su/Looped-Transformers) · [📝 HF Blog](https://huggingface.co/blog/Hoyant-Su/why-looped-transformer-papers-seem-to-contradict-e) · [🤗 Checkpoints Collection](https://huggingface.co/collections/Hoyant-Su/looped-transformers-flagship-open-checkpoints-6b252fefc3201fe5275e9f6a) · [📚 ResearchGate](https://www.researchgate.net/publication/419522780_A_Survey_of_Looped_Transformers)

2. **SCILINEAGE, a Structural Framework for Survey Timing Audit, White Space Prediction, and Living Domain Genealogies**  
   *arXiv preprint arXiv:2612.24627 (2026)*  
   **Haoyang Su**  
   *TL;DR:* Operates above static LLM survey writers—combining macro frontier discovery & white-space prediction (bibliographic coupling, author migration, survey supply gaps, ecosystem signals) with micro living domain genealogies (verbatim-verified epistemic triples, gated local bifurcation, and retroactive lifting).  
   [📄 Paper](https://arxiv.org/abs/2612.24627) · [🌐 Project Page & Explorer](https://hoyant-su.github.io/scilineage-demo/?v=4) · [💻 Code](https://github.com/Hoyant-Su/SciLineage)

3. **Spancast: Native Draft Architectures for Speculative Decoding in the Coding Era**  
   *arXiv preprint arXiv:2612.05048 (2026)*  
   **Haoyang Su**, Weiran Huang  
   *TL;DR:* A 98.6M non-Transformer drafter (Grouped State Channel + Null-Key Attention + Masked Parallel Tree Decoding) achieving **2.9×–5.0× wall-clock speedup** zero-shot across **17 target LLMs from 15 model families (3B–32B)** with zero-patch `vLLM` & `SGLang 1.0+` plugins (`pip install spancast-serving`).  
   [📄 Paper](https://arxiv.org/abs/2612.05048) · [🌐 Project Page](https://hoyant-su.github.io/Spancast/) · [💻 Code](https://github.com/Hoyant-Su/Spancast) · [📦 PyPI (`spancast-serving`)](https://pypi.org/project/spancast-serving/) · [🤗 Model](https://huggingface.co/Hoyant-Su/Spancast) · [📝 Blog](https://huggingface.co/blog/Hoyant-Su/why-your-speculative-drafter-shouldnt-be-a-transfo)

4. **JevSpawn: Adaptive Agentic Inference through Compositional Action Spaces**  
   *arXiv preprint arXiv:2610.00437 (2026)*  
   **Haoyang Su**, Weiran Huang  
   *TL;DR:* Training-free compositional policy connecting natural-language task specs to adaptive finite action spaces with parallel spawning, shared prefix reuse, and feedback-driven branch recovery.  
   [📄 Paper](https://arxiv.org/abs/2610.00437) · [💻 Code](https://github.com/Hoyant-Su/JevSpawn)

4. **Predicting major adverse cardiovascular events from incomplete clinical data through interpretable multimodal AI system**  
   *npj Digital Medicine (2026)*  
   Shaohao Rui, Jinyi Xiang, **Haoyang Su**, Yifan Gao, Xingyu Chen, Tingxuan Yin, Lei Zhao, Xiaosong Wang, Lian-Ming Wu  
   [📄 Paper Link](https://www.nature.com/articles/s41746-026-03008-3)

5. **Learning CLI Agents with Structured Action Credit under Selective Observation**  
   *NeurIPS 2026*  
   **Haoyang Su**, Ying Wen  
   *TL;DR:* Introduces **Action Advantage Assignment (A³)** (AST-structured turn-level credit + tree-level margins), **σ-Reveal** (budgeted context selection), and the **ShellOps** verifiable CLI benchmark—doubling hybrid exact match on Qwen3-14B (**24.6%** vs. 11.3% GSPO).  
   [📄 Paper](https://arxiv.org/abs/2605.08013) · [🌐 Project Page](https://hoyant-su.github.io/agentic-rl-a3-project/) · [💻 Code](https://github.com/Hoyant-Su/Agentic-RL-A3) · [🤗 Weights (A3-Qwen3-14B)](https://huggingface.co/Hoyant-Su/A3-Qwen3-14B) · [📊 Dataset (ShellOps)](https://huggingface.co/datasets/Hoyant-Su/ShellOps)

6. **MolClaw: An Autonomous Agent with Hierarchical Skills for Drug Molecule Evaluation, Screening, and Optimization**  
   *arXiv preprint arXiv:2604.21937 (2026)*  
   Lisheng Zhang, Lilong Wang, Xiangyu Sun, Wei Tang, **Haoyang Su**, Yuehui Qian, Qikui Yang, Qingsong Li, Zhenyu Tang, Haoran Sun, Yingnan Han, Yankai Jiang, Wenjie Lou, Bowen Zhou, Xiaosong Wang, Lei Bai, Zhengwei Xie  
   [📄 Paper Link](https://arxiv.org/abs/2604.21937)

7. **LAMMI-Pathology: A Tool-Centric Bottom-Up LVLM-Agent Framework for Molecularly Informed Medical Intelligence in Pathology**  
   *AAAI 2027 (Oral)*  
   **Haoyang Su**, Shaoting Zhang, Xiaosong Wang  
   [📄 Paper Link](https://arxiv.org/abs/2602.18773)

8. **A Multi-phase CT Dataset for Automated Differential Diagnosis of Liver Tumors**  
   *Scientific Data 13, 31 (2026)*  
   Xiang'an Wu, **Haoyang Su**, Yiwei Hua, Yali Xu, Lilong Wang, Xiaosong Wang, Shitian Wang, Bao Jin, Xiao Liu, Xueshuai Wan, Qiang Sun, Xuan Wang, Shunda Du  
   [📄 Paper Link](https://www.nature.com/articles/s41597-025-06343-4)

9. **SCP: Accelerating Discovery with a Global Web of Autonomous Scientific Agents**  
   *arXiv preprint arXiv:2512.24189 (2025)*  
   Yankai Jiang, Wenjie Lou, Lilong Wang, Zhenyu Tang, Shiyang Feng, Jiaxuan Lu, Haoran Sun, Yaning Pan, Shuang Gu, **Haoyang Su**, Feng Liu, Wangxu Wei, Pan Tan, Dongzhan Zhou, Fenghua Ling, Cheng Tan, Bo Zhang, Xiaosong Wang, Lei Bai, Bowen Zhou  
   [📄 Paper Link](https://arxiv.org/abs/2512.24189)

10. **A Composite Alignment-Aware Framework for Myocardial Lesion Segmentation in Multi-sequence CMR Images**  
   *MICCAI 2025-09-21*  
   Yifan Gao, Shaohao Rui, **Haoyang Su**, Jinyi Xiang, Lianming Wu, Xiaosong Wang  
   [📄 Paper Link](https://link.springer.com/chapter/10.1007/978-3-032-04927-8_1)

11. **CTSL: Codebook-based Temporal-Spatial Learning for Accurate Non-Contrast Cardiac Risk Prediction Using Cine MRIs**  
   *MICCAI 2025-09-18*  
   **Haoyang Su**, Shaohao Rui, Jinyi Xiang, Lianming Wu, Xiaosong Wang  
   [📄 Paper Link](https://link.springer.com/chapter/10.1007/978-3-032-05182-0_15)

12. **PRISM: Unsupervised Visual Representations and Textual Prompts for Explainable MACE Survival Prediction from Cardiac Cine MRI**  
   *arXiv preprint arXiv:2508.19325 (2025)*  
   **Haoyang Su**, Jin-Yi Xiang, Shaohao Rui, Yifan Gao, Xingyu Chen, Tingxuan Yin, Xiaosong Wang, Lian-Ming Wu  
   [📄 Paper Link](https://arxiv.org/abs/2508.19325)

13. **CardioCoT: Hierarchical Reasoning for Multimodal Survival Analysis**  
   *arXiv preprint arXiv:2505.19195 (2025)*  
   Shaohao Rui, **Haoyang Su**, Jinyi Xiang, Lian-Ming Wu, Xiaosong Wang  
   [📄 Paper Link](https://arxiv.org/abs/2505.19195)

---

# 📫 Contact / Links
- **Email**: [240107100018@sii.edu.cn](mailto:240107100018@sii.edu.cn)
- **X (Twitter)**: [@HaoyangSu_](https://x.com/HaoyangSu_)
- **GitHub**: [Hoyant-Su](https://github.com/Hoyant-Su)
- **Hugging Face**: [Hoyant-Su](https://huggingface.co/Hoyant-Su)
- **Google Scholar**: [Haoyang Su](https://scholar.google.com/citations?user=a5INLkEAAAAJ)
- **ResearchGate**: [Haoyang-Su-5](https://www.researchgate.net/profile/Haoyang-Su-5)
- **ORCID**: [0000-0003-3378-1440](https://orcid.org/0000-0003-3378-1440)

