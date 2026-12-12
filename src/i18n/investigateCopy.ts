import type { Language } from '../types/platform';
import type { FormulaId } from '../components/common/MathFormula';
import type {
  ActivationStrategy,
  AssortativityMode,
  NetworkTopology,
} from '../data/exp01Network';
import type { InvestigateScientificMetrics } from '../utils/majorityIllusionMath';

export interface MetricInfoItem {
  id: 'prevalence' | 'mir' | 'bias' | 'paradox';
  formulaId: FormulaId;
  titlePrimary: string;
  titleEnSub?: string;
  subtitle?: string;
  explanation: string;
  infoAriaLabel: string;
}

export interface InvestigateCopy {
  header: {
    eyebrow: string;
    title: string;
    pinSnapshotBtn: string;
    updateSnapshotBtn: string;
    unpinSnapshotBtn: string;
    instructorEnterBtn: string;
    instructorExitBtn: string;
    shortcutHint: string;
  };
  controls: {
    heading: string;
    topologyLabel: string;
    topologies: {
      erdosRenyi: { main: string; sub: string };
      scaleFree: { main: string; sub: string };
    };
    assortativityLabel: string;
    assortativityOptions: {
      disassortative: { main: string; sub: string };
      default: { main: string; sub: string };
      assortative: { main: string; sub: string };
    };
    assortativityCaption: string;
    strategyLabel: string;
    strategies: {
      hubs: { main: string; sub: string };
      random: { main: string; sub: string };
      peripheral: { main: string; sub: string };
      manual: { main: string; sub: string };
    };
    manualHint: string;
    prevalenceLabel: string;
    prevalenceAriaLabel: string;
    prevalenceCount: (activeCount: number, total: number) => string;
    seedLabel: string;
    seedAriaLabel: string;
    newSeedBtn: string;
  };
  canvas: {
    xrayBtnLabel: string;
    xrayBtnAriaLabel: string;
    resetBtn: string;
    svgAriaLabel: string;
    hiddenBanner: string;
    manualCanvasHint: string;
    legend: {
      active: (count: number | string) => string;
      inactive: (count: number | string) => string;
      localMajority: string;
    };
    nodeTooltip: (id: number, degree: number, localPctText: string) => string;
    nodeAriaLabel: (params: {
      id: number;
      degree: number;
      isActive: boolean;
      localPctText: string;
      isHidden: boolean;
    }) => string;
  };
  metrics: {
    heading: string;
    hideFormulaLabel: string;
    showFormulaLabel: string;
    items: readonly MetricInfoItem[];
  };
  diagnosis: {
    heading: string;
    subtitle: string;
    drivers: {
      rhoLabel: string;
      rhoSub: string;
      cvkLabel: string;
      cvkSub: string;
      rLabel: string;
      rSub: string;
    };
    buildVerdict: (params: {
      metrics: InvestigateScientificMetrics;
      strategy: ActivationStrategy;
      topology: NetworkTopology;
    }) => string;
  };
  charts: {
    distortion: {
      title: string;
      subtitle: string;
      xAxisLabel: string;
      yAxisLabel: string;
      hubsLegend: string;
      randomLegend: string;
      bandLegend: string;
      currentStateLegend: string;
      highIllusionRegionLabel: string;
    };
    histogram: {
      title: string;
      subtitle: string;
      xAxisLabel: string;
      yAxisLabel: string;
      thresholdLabel: string;
      hoverHint: string;
      inactiveBinsLegend: string;
      majorityBinsLegend: string;
    };
  };
  snapshot: {
    title: string;
    clearBtn: string;
    colMetric: string;
    colA: string;
    colB: string;
    colDelta: string;
    rows: {
      config: string;
      prevalence: string;
      mir: string;
      leb: string;
      rho: string;
      assortativity: string;
    };
    topologyName: (t: NetworkTopology) => string;
    assortativityName: (a: AssortativityMode) => string;
    strategyName: (s: ActivationStrategy) => string;
  };
  instructor: {
    steps: readonly {
      step: 1 | 2 | 3 | 4;
      label: string;
    }[];
    prevStepAria: string;
    nextStepAria: string;
    presets: readonly {
      id: 'random10' | 'hubs10' | 'uniform10';
      label: string;
    }[];
    pollInputLabel: string;
    pollInputAriaLabel: string;
    revealBtn: string;
    pollResultEstimateLabel: string;
    pollResultActualLabel: string;
    pollResultGapLabel: string;
    promptsToggleLabel: string;
    prevPromptAria: string;
    nextPromptAria: string;
    prompts: readonly string[];
  };
  academic: {
    methodologyHeading: string;
    methodologyBody: string;
    citationLabel: string;
    citationText: string;
    copyLinkBtn: string;
    copiedLinkBtn: string;
    copyFallbackLabel: string;
    exportCsvBtn: string;
    toggleFormulasShow: string;
    toggleFormulasHide: string;
    formulaItems: readonly {
      name: string;
      formulaId: FormulaId;
    }[];
    beyondHeading: string;
    beyondBody: string;
    tableComputesTitle: string;
    tableComputesItems: Array<{ text: string; ltrSuffix?: string }>;
    tableNotProveTitle: string;
    tableNotProveItems: Array<{ text: string; ltrSuffix?: string }>;
    nextExperimentText: string;
    backHomeBtn: string;
  };
}

export const INVESTIGATE_COPY: Record<Language, InvestigateCopy> = {
  ar: {
    header: {
      eyebrow: 'EXPERIMENT 01 · STAGE 03 / INVESTIGATE',
      title: 'المختبر العلمي المتقدم',
      pinSnapshotBtn: 'تثبيت اللقطة A',
      updateSnapshotBtn: 'تحديث A',
      unpinSnapshotBtn: 'إلغاء التثبيت',
      instructorEnterBtn: 'وضع المحاضرة (Instructor Mode)',
      instructorExitBtn: 'خروج من وضع المحاضرة',
      shortcutHint: 'اختصار لوحة المفاتيح: Shift + I',
    },
    controls: {
      heading: 'لوحة المتغيرات',
      topologyLabel: 'بنية الشبكة',
      topologies: {
        erdosRenyi: { main: 'عشوائية', sub: 'Erdős–Rényi' },
        scaleFree: { main: 'مؤثرون', sub: 'Scale-Free' },
      },
      assortativityLabel: 'ترابط الدرجات (Assortativity Rewiring)',
      assortativityOptions: {
        disassortative: { main: 'سلبي', sub: 'r < 0' },
        default: { main: 'افتراضي', sub: 'Default' },
        assortative: { main: 'إيجابي', sub: 'r > 0' },
      },
      assortativityCaption:
        'يحافظ على عدد روابط كل عقدة ثابتاً ويعيد توزيع الاتصال فقط.',
      strategyLabel: 'استراتيجية التفعيل',
      strategies: {
        hubs: { main: 'المؤثرون', sub: 'Hubs' },
        random: { main: 'عشوائي', sub: 'Random' },
        peripheral: { main: 'الأطراف', sub: 'Peripheral' },
        manual: { main: 'يدوي', sub: 'Manual' },
      },
      manualHint:
        'الوضع اليدوي مفعّل: انقر على أي عقدة في الشبكة لتبديل حالتها.',
      prevalenceLabel: 'الانتشار الحقيقي',
      prevalenceAriaLabel: 'تحديد نسبة الانتشار الحقيقي من 5% إلى 35%',
      prevalenceCount: (activeCount, total) => `${activeCount} / ${total}`,
      seedLabel: 'بذرة التوليد',
      seedAriaLabel: 'رقم بذرة التوليد العشوائية من 0000 إلى 9999',
      newSeedBtn: 'توليد (New)',
    },
    canvas: {
      xrayBtnLabel: 'وضع الأشعة (X-Ray)',
      xrayBtnAriaLabel: 'تفعيل أو إيقاف وضع الأشعة لإبراز المتأثرين بالأغلبية المحلية فقط',
      resetBtn: 'إعادة ضبط (Reset)',
      svgAriaLabel:
        'مختبر شبكة اجتماعية تفاعلية من 100 عقدة لتحليل وهم الأغلبية والانتشار ومفارقة الصداقة',
      hiddenBanner:
        'الحقيقة مخفية للنقاش الصفي: قدّر نسبة المؤيدين اعتماداً على بنية الشبكة فقط.',
      manualCanvasHint: 'انقر على أي عقدة لتبديل حالتها.',
      legend: {
        active: (count) => `مؤيدون (${count})`,
        inactive: (count) => `غير مؤيدين (${count})`,
        localMajority: 'أغلبية محلية (>50%)',
      },
      nodeTooltip: (id, degree, localPctText) =>
        `#${id} · k=${degree} · local=${localPctText}`,
      nodeAriaLabel: ({ id, degree, isActive, localPctText, isHidden }) =>
        isHidden
          ? `عقدة رقم ${id}، عدد الاتصالات ${degree}، الحالة مخفية للتخمين الصفي`
          : `عقدة رقم ${id}، ${isActive ? 'نشطة' : 'غير نشطة'}، عدد الاتصالات ${degree}، التعرض المحلي ${localPctText}`,
    },
    metrics: {
      heading: 'المؤشرات العلمية',
      hideFormulaLabel: 'إخفاء المعادلة',
      showFormulaLabel: 'عرض المعادلة',
      items: [
        {
          id: 'prevalence',
          formulaId: 'prevalence',
          titlePrimary: 'الانتشار الحقيقي',
          titleEnSub: 'Actual Prevalence',
          explanation:
            'النسبة الفعلية للأشخاص الذين يتبنون الرأي في الشبكة الكاملة (عدد النشطين مقسوماً على N = 100).',
          infoAriaLabel: 'شرح ومعادلة الانتشار الحقيقي',
        },
        {
          id: 'mir',
          formulaId: 'mir',
          titlePrimary: 'معدل وهم الأغلبية',
          titleEnSub: 'Majority Illusion Rate',
          explanation:
            'نسبة المستخدمين الذين يرون أكثر من 50% من جيرانهم المباشرين يتبنون الرأي، حتى لو كان أقلية عالمياً.',
          infoAriaLabel: 'شرح ومعادلة معدل وهم الأغلبية',
        },
        {
          id: 'bias',
          formulaId: 'bias',
          titlePrimary: 'انحياز التعرض المحلي',
          titleEnSub: 'Local Exposure Bias',
          explanation:
            'الفرق بين متوسط التعرض داخل الدوائر المحلية والانتشار الحقيقي p؛ القيم الموجبة تعني تضخيماً بنيوياً.',
          infoAriaLabel: 'شرح ومعادلة انحياز التعرض المحلي',
        },
        {
          id: 'paradox',
          formulaId: 'paradox',
          titlePrimary: 'مفارقة الصداقة',
          titleEnSub: 'Friendship Paradox',
          subtitle: 'متوسط أصدقاء الفرد مقابل أصدقائه',
          explanation:
            'في الشبكات غير المتكافئة، يميل أصدقاء الفرد في المتوسط لأن يكونوا أكثر اتصالاً منه، وهو المحرك الرياضي لوهم الأغلبية.',
          infoAriaLabel: 'شرح ومعادلة مفارقة الصداقة',
        },
      ],
    },
    diagnosis: {
      heading: 'التشخيص السببي للنتيجة (لماذا ظهرت هذه النتيجة؟)',
      subtitle: 'العوامل البنيوية المحسوبة لحظياً وفق نموذج Lerman, Yan & Wu (2016)',
      drivers: {
        rhoLabel: 'ارتباط النشاط بالدرجة',
        rhoSub: 'Degree–Attribute Correlation (ρ_{k,x})',
        cvkLabel: 'تباين درجات الاتصال',
        cvkSub: 'Degree Heterogeneity (CV_k)',
        rLabel: 'ترابط الدرجات',
        rSub: 'Degree Assortativity (r)',
      },
      buildVerdict: ({ metrics, strategy, topology }) => {
        const mir = metrics.majorityIllusionRatePct.toFixed(1);
        const prev = metrics.actualPrevalencePct.toFixed(1);
        const rho = `${metrics.degreeActivityCorrelation >= 0 ? '+' : ''}${metrics.degreeActivityCorrelation.toFixed(2)}`;
        const cvk = metrics.degreeHeterogeneity.toFixed(2);
        const r = `${metrics.degreeAssortativity >= 0 ? '+' : ''}${metrics.degreeAssortativity.toFixed(2)}`;

        if (metrics.majorityIllusionRatePct >= 40) {
          const assortPhrase =
            metrics.degreeAssortativity < -0.05
              ? `مع تعزيزه بترابط درجات سلبي (r = ${r}) يربط المؤثرين بعقد طرفية كثيرة.`
              : `مع تأثره بترابط الدرجات (r = ${r}).`;
          return `ارتفع وهم الأغلبية إلى ${mir}% نتيجة اجتماع ارتباط قوي بين النشاط والدرجة (ρ = ${rho}) مع تباين مرتفع في درجات الشبكة (CV = ${cvk})، ${assortPhrase}`;
        }

        if (
          metrics.majorityIllusionRatePct < 15 &&
          strategy === 'hubs' &&
          topology === 'erdos-renyi'
        ) {
          return `رغم استهداف أعلى العقد اتصالاً (ρ = ${rho})، فإن انخفاض تباين الدرجات في الشبكة المتكافئة (CV = ${cvk}) يحد من مدى وصول المؤثرين ويبقي وهم الأغلبية منخفضاً (${mir}%).`;
        }

        if (
          metrics.majorityIllusionRatePct < 15 &&
          metrics.degreeActivityCorrelation <= 0.15
        ) {
          return `لأن العقد النشطة غير متمركزة في العقد المحورية (ρ = ${rho})، فإن التعرض المحلي يعكس الانتشار الحقيقي (${prev}%) تقريباً ولا يتضخم الوهم (${mir}%).`;
        }

        return `يسجّل وهم الأغلبية مستوى متوسطاً (${mir}%) عند انتشار حقيقي ${prev}%، مدفوعاً بارتباط النشاط بالدرجة (ρ = ${rho})، وتباين الدرجات (CV = ${cvk})، وترابط الدرجات (r = ${r}).`;
      },
    },
    charts: {
      distortion: {
        title: 'منحنى التشوه الحي (5%–35%)',
        subtitle: 'تأثير التمركز في المؤثرين مقارنة بـ 40 تجربة عشوائية (Monte Carlo) على البنية الحالية',
        xAxisLabel: 'Actual Prevalence (%)',
        yAxisLabel: 'Majority Illusion Rate (%)',
        hubsLegend: 'Hubs Strategy (Exact)',
        randomLegend: 'Random Mean (40 Trials)',
        bandLegend: '±1σ Band',
        currentStateLegend: 'Current Run',
        highIllusionRegionLabel: 'High Illusion Region (>50%)',
      },
      histogram: {
        title: 'توزيع التعرض المحلي',
        subtitle: 'توزيع المستخدمين الـ 100 حسب نسبة المؤيدين في دوائرهم (مرّر فوق أي عمود لتمييز عقده في الشبكة)',
        xAxisLabel: 'Local Exposure Share (aᵢ / kᵢ)',
        yAxisLabel: 'Users',
        thresholdLabel: '50% Threshold',
        hoverHint: 'مرّر فوق أي عمود لتمييز عقده على الشبكة',
        inactiveBinsLegend: '≤ 50% (No Majority)',
        majorityBinsLegend: '> 50% (Local Majority)',
      },
    },
    snapshot: {
      title: 'مفكرة المقارنة — اللقطة المثبتة (A) مقابل التشغيل الحالي (B)',
      clearBtn: 'إلغاء التثبيت',
      colMetric: 'المؤشر / المتغير',
      colA: 'Snapshot A',
      colB: 'Current Run (B)',
      colDelta: 'Delta (Δ)',
      rows: {
        config: 'الإعدادات (البنية · الترابط · الاستراتيجية · البذرة)',
        prevalence: 'الانتشار الحقيقي (p)',
        mir: 'معدل وهم الأغلبية (MIR)',
        leb: 'انحياز التعرض المحلي (LEB)',
        rho: 'ارتباط النشاط بالدرجة (ρ)',
        assortativity: 'ترابط الدرجات (r)',
      },
      topologyName: (t) => (t === 'scale-free' ? 'Scale-Free' : 'Erdős–Rényi'),
      assortativityName: (a) =>
        a === 'disassortative' ? 'r < 0' : a === 'assortative' ? 'r > 0' : 'Default',
      strategyName: (s) =>
        s === 'hubs'
          ? 'Hubs'
          : s === 'random'
            ? 'Random'
            : s === 'peripheral'
              ? 'Peripheral'
              : 'Manual',
    },
    instructor: {
      steps: [
        { step: 1, label: '01 راقب' },
        { step: 2, label: '02 قدّر' },
        { step: 3, label: '03 اكشف' },
        { step: 4, label: '04 حلّل' },
      ],
      prevStepAria: 'خطوة المحاضرة السابقة',
      nextStepAria: 'خطوة المحاضرة التالية',
      presets: [
        { id: 'random10', label: '01 عشوائي (10%)' },
        { id: 'hubs10', label: '02 مؤثرون (10%)' },
        { id: 'uniform10', label: '03 متكافئة (10%)' },
      ],
      pollInputLabel: 'تقدير القاعة',
      pollInputAriaLabel: 'إدخال متوسط تقدير طلاب القاعة كنسبة مئوية',
      revealBtn: 'اكشف + X-Ray',
      pollResultEstimateLabel: 'تقدير القاعة:',
      pollResultActualLabel: 'الحقيقي:',
      pollResultGapLabel: 'فجوة التقدير:',
      promptsToggleLabel: 'نقاش',
      prevPromptAria: 'السؤال النقاشي السابق',
      nextPromptAria: 'السؤال النقاشي التالي',
      prompts: [
        'لماذا يبالغ المشاهد في تقدير حجم رأي ما عندما يتبناه 10 مؤثرين فقط في شبكة Scale-Free؟',
        'كيف يتغيّر معدل وهم الأغلبية عندما ننتقل من شبكة المؤثرين إلى شبكة متكافئة (Erdős–Rényi) بنفس الـ 10%؟',
        'في منصات التواصل، كيف تستفيد الحملات المنسقة من مفارقة الصداقة لخلق انطباع زائف بالإجماع العام؟',
      ],
    },
    academic: {
      methodologyHeading: 'المنهجية والمراجع',
      methodologyBody:
        'تحسب هذه المحاكاة عتبة الأغلبية المحلية الصارمة على شبكة غير موجّهة من 100 عقدة، وتُبنى كل بنية بتوليد حتمي قابل للتكرار عبر البذرة المحددة.',
      citationLabel: 'المرجع العلمي الأساسي:',
      citationText:
        'Lerman, K., Yan, X., & Wu, X.-Z. (2016). The "Majority Illusion" in Social Networks. PLOS ONE, 11(2), e0147617.',
      copyLinkBtn: 'نسخ رابط التجربة',
      copiedLinkBtn: 'تم النسخ ✓',
      copyFallbackLabel: 'رابط التجربة القابل للمشاركة:',
      exportCsvBtn: 'تصدير البيانات (CSV)',
      toggleFormulasShow: 'عرض المعادلات الرياضية',
      toggleFormulasHide: 'إخفاء المعادلات الرياضية',
      formulaItems: [
        { name: 'Actual Prevalence (p)', formulaId: 'prevalence' },
        { name: 'Majority Illusion Rate (MIR)', formulaId: 'mir' },
        { name: 'Local Exposure Bias (LEB)', formulaId: 'bias' },
        { name: 'Friendship Paradox', formulaId: 'paradox' },
      ],
      beyondHeading: 'ما وراء الشبكة',
      beyondBody:
        'يرتبط التشوه البنيوي في التعرض المحلي بمفاهيم مركزية في الإعلام الرقمي مثل التضخيم المنسق ولولب الصمت؛ لكن التمييز الدقيق بين ما تقيسه الرياضيات الشبكية وما يقع في علم النفس الاجتماعي ضروري علمياً:',
      tableComputesTitle: 'ما تحسبه المحاكاة',
      tableComputesItems: [
        {
          text: 'الانتشار العالمي مقابل التعرض المحلي',
          ltrSuffix: 'Global prevalence vs. local exposure',
        },
        {
          text: 'أثر تمركز النشاط في العقد المحورية وبنية الشبكة',
          ltrSuffix: 'Hubs & Network Topology',
        },
        {
          text: 'نسبة العقد التي تواجه جيراناً نشطين بنسبة تفوق النصف',
          ltrSuffix: '>50% active neighbors',
        },
      ],
      tableNotProveTitle: 'ما لا تثبته المحاكاة',
      tableNotProveItems: [
        {
          text: 'تغيّر الرأي أو القناعة النفسية للمستخدم',
          ltrSuffix: 'Individual psychological persuasion',
        },
        {
          text: 'حدوث لولب الصمت أو الرقابة الذاتية فعلياً',
          ltrSuffix: 'Actual self-censorship behavior',
        },
        {
          text: 'وجود حملة تلاعب متعمد أو تنسيق بشري حقيقي',
          ltrSuffix: 'Real-world coordinated manipulation',
        },
      ],
      nextExperimentText:
        'التجربة القادمة · EXPERIMENT 02: لولب الصمت (Spiral of Silence) — قريباً',
      backHomeBtn: 'العودة إلى الرئيسية (Home)',
    },
  },
  en: {
    header: {
      eyebrow: 'EXPERIMENT 01 · STAGE 03 / INVESTIGATE',
      title: 'Advanced Scientific Lab',
      pinSnapshotBtn: 'Pin Snapshot A',
      updateSnapshotBtn: 'Update A',
      unpinSnapshotBtn: 'Unpin A',
      instructorEnterBtn: 'Instructor Mode',
      instructorExitBtn: 'Exit Instructor Mode',
      shortcutHint: 'Keyboard shortcut: Shift + I',
    },
    controls: {
      heading: 'Variables & Controls',
      topologyLabel: 'Network Structure',
      topologies: {
        erdosRenyi: { main: 'Random', sub: 'Erdős–Rényi' },
        scaleFree: { main: 'Scale-Free', sub: 'Power-Law Hubs' },
      },
      assortativityLabel: 'Degree Assortativity (Same Degrees)',
      assortativityOptions: {
        disassortative: { main: 'Disassort.', sub: 'r < 0' },
        default: { main: 'Default', sub: 'Baseline' },
        assortative: { main: 'Assort.', sub: 'r > 0' },
      },
      assortativityCaption:
        "Preserves every node's exact degree while rewiring who connects to whom.",
      strategyLabel: 'Activation Strategy',
      strategies: {
        hubs: { main: 'Hubs', sub: 'Top Degree' },
        random: { main: 'Random', sub: 'Uniform' },
        peripheral: { main: 'Peripheral', sub: 'Low Degree' },
        manual: { main: 'Manual', sub: 'Click Nodes' },
      },
      manualHint:
        'Manual mode active: click any node on the canvas to toggle its state.',
      prevalenceLabel: 'Actual Prevalence',
      prevalenceAriaLabel: 'Set actual prevalence percentage from 5% to 35%',
      prevalenceCount: (activeCount, total) => `${activeCount} / ${total}`,
      seedLabel: 'Random Seed',
      seedAriaLabel: '4-digit random generator seed from 0000 to 9999',
      newSeedBtn: 'New Seed',
    },
    canvas: {
      xrayBtnLabel: 'X-Ray Mode',
      xrayBtnAriaLabel: 'Toggle X-Ray Mode to highlight local-majority nodes only',
      resetBtn: 'Reset',
      svgAriaLabel:
        'Interactive 100-node social network lab analyzing Majority Illusion, local exposure bias, and the Friendship Paradox',
      hiddenBanner:
        'Reality hidden for classroom discussion: estimate global support from network structure alone.',
      manualCanvasHint: 'Click any node to toggle active status.',
      legend: {
        active: (count) => `Supporters (${count})`,
        inactive: (count) => `Non-supporters (${count})`,
        localMajority: 'Local majority (>50%)',
      },
      nodeTooltip: (id, degree, localPctText) =>
        `#${id} · k=${degree} · local=${localPctText}`,
      nodeAriaLabel: ({ id, degree, isActive, localPctText, isHidden }) =>
        isHidden
          ? `Node #${id}, ${degree} connections, status hidden for classroom poll`
          : `Node #${id}, ${isActive ? 'active' : 'inactive'}, ${degree} connections, ${localPctText} local exposure`,
    },
    metrics: {
      heading: 'Scientific Metrics',
      hideFormulaLabel: 'Hide formula',
      showFormulaLabel: 'Show formula',
      items: [
        {
          id: 'prevalence',
          formulaId: 'prevalence',
          titlePrimary: 'Actual Prevalence',
          titleEnSub: 'Global Support Share (p)',
          explanation:
            'The true global share of active supporters across the entire network (active users divided by N = 100).',
          infoAriaLabel: 'Actual Prevalence explanation and formula',
        },
        {
          id: 'mir',
          formulaId: 'mir',
          titlePrimary: 'Majority Illusion Rate',
          titleEnSub: 'Local Majority Share (MIR)',
          explanation:
            'The fraction of users whose immediate neighborhood contains strictly more than 50% active supporters, even when global prevalence is low.',
          infoAriaLabel: 'Majority Illusion Rate explanation and formula',
        },
        {
          id: 'bias',
          formulaId: 'bias',
          titlePrimary: 'Local Exposure Bias',
          titleEnSub: 'Structural Distortion (LEB)',
          explanation:
            'The gap between average local neighborhood exposure and true global prevalence p; positive values measure structural amplification.',
          infoAriaLabel: 'Local Exposure Bias explanation and formula',
        },
        {
          id: 'paradox',
          formulaId: 'paradox',
          titlePrimary: 'Friendship Paradox',
          titleEnSub: 'Mean Degree vs. Neighbor Degree',
          subtitle: 'Mean user degree vs. mean friend degree',
          explanation:
            'In skewed networks, your friends tend on average to have more connections than you do—the mathematical engine behind the Majority Illusion.',
          infoAriaLabel: 'Friendship Paradox explanation and formula',
        },
      ],
    },
    diagnosis: {
      heading: 'Structural Causal Diagnosis (Why Did This Happen?)',
      subtitle: 'Real-time network drivers computed from Lerman, Yan & Wu (2016)',
      drivers: {
        rhoLabel: 'Degree–Attribute Correlation',
        rhoSub: 'Pearson ρ_{k,x}',
        cvkLabel: 'Degree Heterogeneity',
        cvkSub: 'Coefficient of Variation CV_k',
        rLabel: 'Degree Assortativity',
        rSub: 'Newman Mixing Coefficient r',
      },
      buildVerdict: ({ metrics, strategy, topology }) => {
        const mir = metrics.majorityIllusionRatePct.toFixed(1);
        const prev = metrics.actualPrevalencePct.toFixed(1);
        const rho = `${metrics.degreeActivityCorrelation >= 0 ? '+' : ''}${metrics.degreeActivityCorrelation.toFixed(2)}`;
        const cvk = metrics.degreeHeterogeneity.toFixed(2);
        const r = `${metrics.degreeAssortativity >= 0 ? '+' : ''}${metrics.degreeAssortativity.toFixed(2)}`;

        if (metrics.majorityIllusionRatePct >= 40) {
          const assortPhrase =
            metrics.degreeAssortativity < -0.05
              ? `amplified by disassortative mixing (r = ${r}) linking hubs to peripheral circles.`
              : `moderated by degree assortativity (r = ${r}).`;
          return `High illusion (${mir}%) arises from strong degree–activity correlation (ρ = ${rho}) combined with high structural degree heterogeneity (CV = ${cvk}), ${assortPhrase}`;
        }

        if (
          metrics.majorityIllusionRatePct < 15 &&
          strategy === 'hubs' &&
          topology === 'erdos-renyi'
        ) {
          return `Despite targeting the highest-degree nodes (ρ = ${rho}), low degree heterogeneity (CV = ${cvk}) in the uniform Erdős–Rényi network limits hub reach and suppresses the illusion (${mir}%).`;
        }

        if (
          metrics.majorityIllusionRatePct < 15 &&
          metrics.degreeActivityCorrelation <= 0.15
        ) {
          return `Because active nodes are not concentrated in central hubs (ρ = ${rho}), local neighborhood exposure closely mirrors global prevalence (${prev}%) with minimal illusion (${mir}%).`;
        }

        return `Moderate illusion (${mir}%) at ${prev}% global prevalence, driven by degree–activity correlation (ρ = ${rho}), degree heterogeneity (CV = ${cvk}), and assortativity (r = ${r}).`;
      },
    },
    charts: {
      distortion: {
        title: 'Live Distortion Curve (5%–35%)',
        subtitle: 'Exact Hubs curve vs. 40-trial Random Monte Carlo baseline on the active graph',
        xAxisLabel: 'Actual Prevalence (%)',
        yAxisLabel: 'Majority Illusion Rate (%)',
        hubsLegend: 'Hubs Strategy (Exact)',
        randomLegend: 'Random Mean (40 Trials)',
        bandLegend: '±1σ Band',
        currentStateLegend: 'Current Run',
        highIllusionRegionLabel: 'High Illusion Region (>50%)',
      },
      histogram: {
        title: 'Local Exposure Distribution',
        subtitle: '100 users bucketed by local active neighbor share (hover a bar to highlight nodes)',
        xAxisLabel: 'Local Exposure Share (aᵢ / kᵢ)',
        yAxisLabel: 'Users',
        thresholdLabel: '50% Threshold',
        hoverHint: 'Hover any bar to highlight matching nodes',
        inactiveBinsLegend: '≤ 50% (No Majority)',
        majorityBinsLegend: '> 50% (Local Majority)',
      },
    },
    snapshot: {
      title: 'Scenario Comparison — Snapshot A vs. Current Run (B)',
      clearBtn: 'Unpin A',
      colMetric: 'Metric / Parameter',
      colA: 'Snapshot A',
      colB: 'Current Run (B)',
      colDelta: 'Delta (Δ)',
      rows: {
        config: 'Configuration (Net · Assort. · Strat. · Seed)',
        prevalence: 'Actual Prevalence (p)',
        mir: 'Majority Illusion Rate (MIR)',
        leb: 'Local Exposure Bias (LEB)',
        rho: 'Degree–Attribute Corr. (ρ)',
        assortativity: 'Degree Assortativity (r)',
      },
      topologyName: (t) => (t === 'scale-free' ? 'Scale-Free' : 'Erdős–Rényi'),
      assortativityName: (a) =>
        a === 'disassortative' ? 'r < 0' : a === 'assortative' ? 'r > 0' : 'Default',
      strategyName: (s) =>
        s === 'hubs'
          ? 'Hubs'
          : s === 'random'
            ? 'Random'
            : s === 'peripheral'
              ? 'Peripheral'
              : 'Manual',
    },
    instructor: {
      steps: [
        { step: 1, label: '01 Observe' },
        { step: 2, label: '02 Predict' },
        { step: 3, label: '03 Reveal' },
        { step: 4, label: '04 Investigate' },
      ],
      prevStepAria: 'Previous lecture step',
      nextStepAria: 'Next lecture step',
      presets: [
        { id: 'random10', label: '01 Random (10%)' },
        { id: 'hubs10', label: '02 Hubs (10%)' },
        { id: 'uniform10', label: '03 Uniform (10%)' },
      ],
      pollInputLabel: 'Class Estimate',
      pollInputAriaLabel: 'Enter classroom estimate percentage from 0 to 100',
      revealBtn: 'Reveal + X-Ray',
      pollResultEstimateLabel: 'Class:',
      pollResultActualLabel: 'Actual:',
      pollResultGapLabel: 'Estimation Gap:',
      promptsToggleLabel: 'Prompts',
      prevPromptAria: 'Previous discussion prompt',
      nextPromptAria: 'Next discussion prompt',
      prompts: [
        'Why do observers overestimate an opinion when just 10 hubs adopt it inside a Scale-Free network?',
        'How does the Majority Illusion Rate shift when we move from a Scale-Free network to a uniform Erdős–Rényi network at the exact same 10%?',
        'On social media platforms, how can coordinated campaigns exploit the Friendship Paradox to create an illusion of consensus?',
      ],
    },
    academic: {
      methodologyHeading: 'Methodology & References',
      methodologyBody:
        'This simulation evaluates the strict local majority threshold on a 100-node simple undirected graph, deterministically generated and reproducible from the active SEED.',
      citationLabel: 'Primary Academic Reference:',
      citationText:
        'Lerman, K., Yan, X., & Wu, X.-Z. (2016). The "Majority Illusion" in Social Networks. PLOS ONE, 11(2), e0147617.',
      copyLinkBtn: 'Copy Reproducible Link',
      copiedLinkBtn: 'Copied ✓',
      copyFallbackLabel: 'Shareable experiment URL:',
      exportCsvBtn: 'Export CSV',
      toggleFormulasShow: 'View Formulas',
      toggleFormulasHide: 'Hide Formulas',
      formulaItems: [
        { name: 'Actual Prevalence (p)', formulaId: 'prevalence' },
        { name: 'Majority Illusion Rate (MIR)', formulaId: 'mir' },
        { name: 'Local Exposure Bias (LEB)', formulaId: 'bias' },
        { name: 'Friendship Paradox', formulaId: 'paradox' },
      ],
      beyondHeading: 'Beyond the Graph',
      beyondBody:
        'Structural local-exposure distortion connects directly to digital media concepts like coordinated amplification (Astroturfing) and the Spiral of Silence—yet separating mathematical graph properties from human psychology is essential:',
      tableComputesTitle: 'What the simulation computes',
      tableComputesItems: [
        { text: 'Global prevalence vs. local exposure.' },
        { text: 'Impact of hub concentration and network topology.' },
        { text: 'Fraction of nodes seeing >50% active neighbors.' },
      ],
      tableNotProveTitle: 'What the simulation does NOT prove',
      tableNotProveItems: [
        { text: 'Individual psychological persuasion or belief change.' },
        { text: 'Actual self-censorship behavior (Spiral of Silence).' },
        { text: 'Real-world coordinated manipulation or bot intent.' },
      ],
      nextExperimentText:
        'Next Experiment · EXPERIMENT 02: Spiral of Silence — Coming Soon',
      backHomeBtn: 'Back to Home',
    },
  },
};
