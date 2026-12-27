const translations = {
  zh: {
    pageTitle: "Evan — 算法工程师",
    pageDescription: "Evan，蚂蚁集团算法工程师。专注于 Megatron-LM 训练引擎优化，提高多模态大模型训练吞吐量，降低显存开销。",
    navExperience: "经历", navWork: "优化方向", navAbout: "关于", hello: "你好，我是", namePrimary: "Evan", nameSecondary: "",
    role: "算法工程师", introLabel: "简介",
    introText: "我在蚂蚁集团研发多模态大模型训练引擎，主要工作是提升 Megatron-LM 的训练吞吐量、降低单卡显存占用，让同样的 GPU 资源能支持更大规模的训练。",
    experienceTitle: "工作经历", antDate: "2026.07 — 至今", antGroup: "蚂蚁集团", location: "中国 · 杭州",
    antRole: "算法工程师", antDescription: "在训练引擎中接入 FlashAttention 和 DeepEP，优化注意力计算与专家并行通信。结合算子融合和并行策略调整，减少显存读写和 GPU 等待时间。",
    educationTitle: "教育经历", ustc: "中国科学技术大学", graduateDegree: "计算机科学与技术 · 硕士",
    npu: "西北工业大学", bachelorDegree: "计算机科学与技术 · 本科",
    focusTitle: "训练引擎优化",
    memoryTitle: "算子与显存",
    memoryText: "使用 FlashAttention 分块计算注意力，避免在显存中保存完整的注意力矩阵。将相邻算子融合，减少中间张量的读写。",
    communicationTitle: "通信与计算重叠",
    communicationText: "在混合专家模型（MoE）训练中，用 DeepEP 将 token 分发给各个专家，再合并专家输出。数据传输期间，GPU 可以执行不依赖这批数据的计算，缩短每一步的等待时间。",
    parallelTitle: "并行策略",
    parallelText: "把模型拆分到更多 GPU 上可以降低单卡显存占用，也可能增加通信开销。我会根据模型结构和集群规模调整并行策略，权衡显存开销与端到端训练吞吐量。",
    aboutTitle: "关于", aboutText: "我对大模型算法和系统实现都感兴趣。看到一个更快的算子时，我总想弄清楚它能为一次完整的训练迭代节省多少时间，以及哪些环节限制了加速效果。",
    interestSystems: "训练系统",
    interestDistributed: "分布式计算",
    interestAlgorithms: "大模型算法",
    contactTitle: "保持联系", contactText: "如果你也在做 AI Infra，欢迎交流。",
  },
  en: {
    pageTitle: "Evan — Algorithm Engineer",
    pageDescription: "Evan, Algorithm Engineer at Ant Group, working on Megatron-LM training throughput and GPU memory efficiency for multimodal large language models.",
    navExperience: "Experience", navWork: "Focus", navAbout: "About", hello: "Hello, I’m", namePrimary: "Evan", nameSecondary: "",
    role: "Algorithm Engineer", introLabel: "Intro",
    introText: "At Ant Group, I optimize Megatron-LM for training multimodal large language models. My goal is to process more tokens per second and train larger models within the same GPU memory budget.",
    experienceTitle: "Work Experience", antDate: "Jul 2026 — Present", antGroup: "Ant Group", location: "Hangzhou, China",
    antRole: "Algorithm Engineer", antDescription: "I integrate FlashAttention and DeepEP into our training engine to optimize attention and expert communication. I also work on operator fusion and parallelism to reduce memory traffic and GPU idle time.",
    educationTitle: "Education", ustc: "University of Science and Technology of China", graduateDegree: "M.S. in Computer Science and Technology",
    npu: "Northwestern Polytechnical University", bachelorDegree: "B.E. in Computer Science and Technology",
    focusTitle: "Training engine optimization",
    memoryTitle: "Memory efficiency",
    memoryText: "I use FlashAttention to compute attention in blocks without storing the full attention matrix in GPU memory. I also fuse adjacent operators to reduce reads and writes of intermediate tensors.",
    communicationTitle: "Communication overlap",
    communicationText: "I use DeepEP to dispatch tokens to experts and combine their outputs in mixture-of-experts (MoE) models. I schedule independent computation during data transfers so GPUs spend less time waiting.",
    parallelTitle: "Parallelism",
    parallelText: "Splitting a model across more GPUs can reduce memory use per GPU but increase communication costs. I tune how we divide the work across GPUs to balance these costs and improve end-to-end training throughput.",
    aboutTitle: "About", aboutText: "I’m interested in how model algorithms translate into GPU workloads. When a single operator gets faster, I want to know how much time that saves across a full training step and what limits the speedup.",
    interestSystems: "Training systems",
    interestDistributed: "Distributed computing",
    interestAlgorithms: "LLM algorithms",
    contactTitle: "Let’s connect", contactText: "If you’re building AI infrastructure too, I’d be happy to talk.",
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
  document.querySelector(".avatar").alt = language === "zh" ? "Evan 的头像" : "Portrait of Evan";
  languageLabel.textContent = language === "zh" ? "EN" : "中";
  toggle.dataset.language = language;
  toggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换至中文");
  localStorage.setItem("preferred-language", language);
}

toggle.addEventListener("click", () => setLanguage(toggle.dataset.language === "zh" ? "en" : "zh"));
document.querySelector("[data-year]").textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("preferred-language") || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"));
