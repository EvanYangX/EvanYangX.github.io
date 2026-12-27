const translations = {
  zh: {
    pageTitle: "Evan — 算法工程师",
    pageDescription: "Evan，蚂蚁集团算法工程师。研发基于 Megatron-LM 的多模态大模型训练引擎，设计高性能 GPU 算子与分布式通信方案。",
    navExperience: "经历", navWork: "研究方向", navAbout: "关于", hello: "你好，我是",
    role: "算法工程师 · AI Infrastructure", introLabel: "简介",
    introText: "我在蚂蚁集团研发大模型训练基础设施。从单张 GPU 上的算子到整个集群的协作，我关注如何用更少的显存、更短的时间完成每一步训练。",
    experienceTitle: "工作经历", antDate: "2026.07 — 至今", antGroup: "蚂蚁集团", location: "中国 · 杭州",
    antRole: "算法工程师", antDescription: "我主要优化基于 Megatron-LM 的多模态大模型训练引擎。工作中，我为不同模型设计 GPU 算子和跨卡通信方案，同时适配开源库、调整混合并行策略，提升训练吞吐量，降低单卡峰值显存占用。",
    educationTitle: "教育经历", ustc: "中国科学技术大学", graduateDegree: "计算机科学与技术 · 硕士",
    npu: "西北工业大学", bachelorDegree: "计算机科学与技术 · 本科",
    focusTitle: "研究与工程方向",
    engineTitle: "训练引擎",
    engineText: "我会拆解一次训练迭代，分析 GPU 花在计算、通信和等待上的时间。再结合每秒处理的 token 数和模型算力利用率（MFU），判断局部优化能为整个训练任务带来多大收益。",
    kernelTitle: "高性能算子",
    kernelText: "我根据张量形状和访存模式设计 GPU 算子，通过算子融合减少中间结果的读写。对注意力计算，我会适配 FlashAttention 等开源实现，避免在显存中保存完整的注意力矩阵。",
    communicationTitle: "分布式通信",
    communicationText: "训练混合专家模型（MoE）时，需要将 token 分发给不同 GPU 上的专家，再合并各个专家的输出。我会根据专家的分布设计通信方案，适配 DeepEP 等开源库，让数据传输与计算尽可能重叠。",
    memoryTitle: "显存优化",
    memoryText: "我会追踪中间张量何时产生、何时用完，找出可以提前释放或复用的显存。对于反向传播需要的激活值，我关注保留它们要占多少显存，以及重新计算要花多少时间。",
    parallelTitle: "并行与扩展",
    parallelText: "将模型拆分到更多 GPU 上能减轻单卡显存压力，也可能增加通信开销。我会结合模型结构、硬件条件和集群规模调整并行策略，平衡各卡的计算负载，减少相互等待的时间。",
    aboutTitle: "关于我", aboutText: "我喜欢从论文里的一条公式出发，一路追到它在 GPU 上的实现。一个算子在单卡上跑得更快了，整个集群完成一次训练迭代能快多少？这个问题让我对大模型算法和训练系统都充满好奇。",
    contactTitle: "保持联系", contactText: "如果你也在研究大模型算法或搭建训练系统，欢迎交流。",
  },
  en: {
    pageTitle: "Evan — Algorithm Engineer",
    pageDescription: "Evan is an algorithm engineer at Ant Group building Megatron-LM training systems, custom GPU kernels, and communication schemes for multimodal language models.",
    navExperience: "Experience", navWork: "Research", navAbout: "About", hello: "Hello, I’m",
    role: "Algorithm Engineer · AI Infrastructure", introLabel: "Intro",
    introText: "I build infrastructure for training large language models at Ant Group. Whether I’m optimizing a single GPU kernel or coordinating work across a cluster, I’m looking for ways to make each training step faster and use less memory.",
    experienceTitle: "Work Experience", antDate: "Jul 2026 — Present", antGroup: "Ant Group", location: "Hangzhou, China",
    antRole: "Algorithm Engineer", antDescription: "I optimize a Megatron-LM-based engine for training multimodal large language models. I design custom GPU operators and communication schemes, adapt open-source libraries, and tune hybrid parallelism to increase throughput and reduce peak memory use per GPU.",
    educationTitle: "Education", ustc: "University of Science and Technology of China", graduateDegree: "M.S. in Computer Science and Technology",
    npu: "Northwestern Polytechnical University", bachelorDegree: "B.E. in Computer Science and Technology",
    focusTitle: "Research and engineering",
    engineTitle: "Training engines",
    engineText: "I break down a training step to see where GPUs spend time computing, exchanging data, or waiting. I track tokens per second and model FLOPs utilization (MFU) to see how much a local optimization helps the full training run.",
    kernelTitle: "GPU kernels",
    kernelText: "I design GPU kernels around tensor shapes and memory access patterns. I use operator fusion to cut down on memory traffic and adapt libraries such as FlashAttention to avoid storing the full attention matrix.",
    communicationTitle: "Distributed communication",
    communicationText: "In mixture-of-experts (MoE) training, tokens go to experts on different GPUs before their outputs are combined. I design communication schemes around how the experts are distributed and use libraries such as DeepEP to overlap transfers with computation.",
    memoryTitle: "Memory efficiency",
    memoryText: "I track how long intermediate tensors are needed to find buffers that can be released or reused. For activations needed during backpropagation, I weigh the memory cost of keeping them against the time it takes to recompute them.",
    parallelTitle: "Parallelism at scale",
    parallelText: "Splitting a model across more GPUs can reduce memory use per device while increasing communication costs. I tune parallelism to the model and the hardware, balancing the work so fewer GPUs sit idle as the cluster grows.",
    aboutTitle: "About me", aboutText: "I like following an equation from a paper all the way to the GPU. When a kernel runs faster on one device, how much sooner does the entire cluster finish a training step? That question keeps me curious about both the algorithms and the systems behind large models.",
    contactTitle: "Let’s connect", contactText: "If you work on language models or the systems that train them, I’d love to hear from you.",
  },
};

const toggle = document.querySelector(".language-button");
const languageLabel = document.querySelector("[data-language-label]");
const metaDescription = document.querySelector('meta[name="description"]');

function setLanguage(language) {
  const copy = translations[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = copy.pageTitle;
  metaDescription.content = copy.pageDescription;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelector(".home-link").setAttribute("aria-label", language === "zh" ? "Evan，首页" : "Evan, home");
  document.querySelector(".avatar").alt = language === "zh" ? "Evan 的头像" : "Portrait of Evan";
  languageLabel.textContent = language === "zh" ? "EN" : "中";
  toggle.dataset.language = language;
  toggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换至中文");
  localStorage.setItem("preferred-language", language);
}

toggle.addEventListener("click", () => setLanguage(toggle.dataset.language === "zh" ? "en" : "zh"));
document.querySelector("[data-year]").textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("preferred-language") || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"));
