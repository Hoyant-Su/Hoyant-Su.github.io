# Awesome Living Survey: Test-Time Scaling & Reasoning Models

> Auto-maintained by **SignalTree** | Version `v3` | Epoch `3` | Updated `2026-12-09T15:35:12Z`

Living survey tracking inference-time compute scaling, RL-driven reasoning, and verifier-guided search.

## Health & Evolution Metrics

| Papers | Taxonomy Nodes | Tree Edit Stability (TES) | Intra-Node Coherence (ISC) | Provenance Grounding (PGR) |
| :---: | :---: | :---: | :---: | :---: |
| 24 | 5 (4 leaves) | 1.000 | 0.051 | 100.0% |

## RL-Driven Reasoning & Policy Optimization (`2` papers)
*Reinforcement learning algorithms like GRPO and domain-focused continual pretraining that incentivize multi-step reasoning and self-improvement in language models.*

| Paper | Method Family | Key Mechanism | Code | Provenance |
| :--- | :--- | :--- | :---: | :---: |
| [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://doi.org/10.48550/arxiv.2402.03300) | Reinforcement Learning for LLMs | Continues pretraining on 120B curated web math tokens and applies Group Relative Policy Optimization (GRPO) to | — | 3/3 verified |
| [Qwen2.5 Technical Report](https://doi.org/10.48550/arxiv.2412.15115) | Scaled Pre-trained and Post-trained LLMs | Scales pre-training to 18 trillion tokens and applies intricate supervised finetuning with over 1M samples plu | — | 3/3 verified |

## Long-Context Recall & Multimodal Reasoning (`6` papers)
*Architectures and empirical evaluations measuring how foundation models retrieve, attend to, and reason over extended text, video, and audio contexts.*

| Paper | Method Family | Key Mechanism | Code | Provenance |
| :--- | :--- | :--- | :---: | :---: |
| [Lost in the Middle: How Language Models Use Long Contexts](https://doi.org/10.1162/tacl_a_00638) | Long-context empirical evaluation | Analyzes language model performance on multi-document QA and key-value retrieval while systematically varying  | — | 3/3 verified |
| [Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context](https://doi.org/10.48550/arxiv.2403.05530) | Long-context multimodal foundation models | Introduces Gemini 1.5 Pro and lightweight Gemini 1.5 Flash for compute-efficient multimodal recall and reasoni | — | 3/3 verified |
| [Improved Baselines with Visual Instruction Tuning](https://doi.org/10.1109/cvpr52733.2024.02484) | Visual instruction tuning LMM | Modifies LLaVA with CLIP-ViT-L-336px, an MLP vision-language projection, and academic-task-oriented VQA data u | — | 3/3 verified |
| [The Llama 3 Herd of Models](https://doi.org/10.48550/arxiv.2407.21783) | Foundation Language Models | Dense Transformer models up to 405B parameters with 128K context window, plus a compositional approach integra | — | 3/3 verified |
| [Qwen2-VL: Enhancing Vision-Language Model's Perception of the World at Any Resolution](https://doi.org/10.48550/arxiv.2409.12191) | Dynamic-Resolution Vision-Language Models | Naive Dynamic Resolution converts varying-resolution images into variable visual tokens, combined with Multimo | — | 3/3 verified |
| [GPT-4o System Card](https://doi.org/10.48550/arxiv.2410.21276) | Autoregressive Multimodal Omni Model | Single neural network trained end-to-end across text, vision, and audio, paired with Preparedness Framework sa | — | 3/3 verified |

## Autonomous Agents & Test-Time Search (`3` papers)
*Agentic frameworks, verifier-guided search, and inference-time planning methods that allocate additional test-time compute for complex problem solving.*

| Paper | Method Family | Key Mechanism | Code | Provenance |
| :--- | :--- | :--- | :---: | :---: |
| [Aryia-Behroziuan/References](https://github.com/Aryia-Behroziuan/References) | Bibliographic Reference Collection | Curates citations from foundational AI textbooks, articles, and government reports covering intelligent agents | [Code](https://github.com/Aryia-Behroziuan/References) | 3/3 verified |
| [A survey on large language model based autonomous agents](https://doi.org/10.1007/s11704-024-40231-1) | LLM autonomous agent survey | Proposes a unified framework for agent construction and systematically reviews applications across social scie | — | 3/3 verified |
| [OpenVLA: An Open-Source Vision-Language-Action Model](https://doi.org/10.48550/arxiv.2406.09246) | Open-Source Vision-Language-Action Model | 7B-parameter VLA combining a Llama 2 backbone with fused DINOv2 and SigLIP visual features, trained on 970k re | — | 3/3 verified |

## Efficient Representation & Foundational Benchmarks (`13` papers)
*Self-supervised pretraining, efficient end-to-end model architectures, and community evaluation guidelines supporting scalable feature learning and reproducible research.*

| Paper | Method Family | Key Mechanism | Code | Provenance |
| :--- | :--- | :--- | :---: | :---: |
| [DINOv2: Learning Robust Visual Features without Supervision](https://doi.org/10.48550/arxiv.2304.07193) | Self-Supervised Vision Pretraining | Scales self-supervised pretraining on an automatically curated diverse dataset using a 1B-parameter ViT distil | — | 3/3 verified |
| [YOLOv10: Real-Time End-to-End Object Detection](https://doi.org/10.52202/079017-3429) | Real-Time Object Detection | Combines consistent dual assignments for NMS-free training with a holistic efficiency-accuracy driven model ar | — | 3/3 verified |
| [Minimal information for studies of extracellular vesicles (MISEV2023): From basic to advanced approaches](https://doi.org/10.1002/jev2.12404) | Community Research Guidelines | Updates ISEV's MISEV guidelines to summarize approaches, advantages, and limitations for EV production, separa | — | 3/3 verified |
| [A Survey on Evaluation of Large Language Models](https://doi.org/10.1145/3641289) | LLM evaluation survey | Organizes LLM evaluation along three dimensions—what, where, and how to evaluate—covering tasks, benchmarks, m | — | 3/3 verified |
| [TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods](https://doi.org/10.1136/bmj-2023-078378) | Clinical AI reporting guidelines | Develops TRIPOD+AI, an expanded 27-item checklist with detailed explanations and an abstracts checklist harmon | — | 3/3 verified |
| [Global incidence, prevalence, years lived with disability (YLDs), disability-adjusted life-years (DALYs), and healthy life expectancy (HALE) for 371 diseases and injuries in 204 countries and territories and 811 subnational locations, 1990–2021: a systematic analysis for the Global Burden of Disease Study 2021](https://doi.org/10.1016/s0140-6736(24)00757-8) | Global epidemiological systematic analysis | Global collaborator network aggregates and analyzes 100,983 data sources using refined analytical methods to e | — | 3/3 verified |
| [Accurate structure prediction of biomolecular interactions with AlphaFold 3](https://doi.org/10.1038/s41586-024-07487-w) | Diffusion-based structure prediction | Substantially updated diffusion-based deep-learning architecture unified to jointly model structures across bi | — | 3/3 verified |
| [DETRs Beat YOLOs on Real-time Object Detection](https://doi.org/10.1109/cvpr52733.2024.01605) | Real-time end-to-end object detector | Efficient hybrid encoder decoupling intra-scale interaction and cross-scale fusion, uncertainty-minimal query  | — | 3/3 verified |
| [Scaling Rectified Flow Transformers for High-Resolution Image Synthesis](https://doi.org/10.48550/arxiv.2403.03206) | Rectified flow multimodal transformer | Biases rectified flow noise sampling toward perceptually relevant scales and uses a transformer with separate  | — | 3/3 verified |
| [Qwen2 Technical Report](https://doi.org/10.48550/arxiv.2407.10671) | Open-Weight Large Language Models | Suite of 0.5B to 72B foundational and instruction-tuned language models, including dense architectures and a M | — | 3/3 verified |
| [Review of Particle Physics](https://doi.org/10.1103/physrevd.110.030001) | Systematic Data Compilation | Evaluates and averages measured particle properties using prior editions plus 2,717 new measurements from 869  | — | 3/3 verified |
| [Global burden of bacterial antimicrobial resistance 1990–2021: a systematic analysis with forecasts to 2050](https://doi.org/10.1016/s0140-6736(24)01867-1) | Global Epidemiological Statistical Modelling | Statistical modelling over 520 million records across 204 countries (1990–2021) estimating five component quan | — | 3/3 verified |
| [DeepSeek-V3 Technical Report](https://doi.org/10.48550/arxiv.2412.19437) | Mixture-of-Experts Language Model | 671B-parameter MoE (37B activated) using Multi-head Latent Attention, DeepSeekMoE, auxiliary-loss-free load ba | — | 3/3 verified |

## How to Cite
```bibtex
@misc{signaltree_test-time-reasoning,
  title={Living Survey on Test-Time Scaling & Reasoning Models (v3)},
  author={{SignalTree Living Survey Contributors}},
  year={2026},
  note={Auto-evolved via SignalTree Agentic Framework}
}
```
