import type { Language } from '../types/platform';
import type { FormulaId } from '../components/common/MathFormula';

export type LabGuideTabId = 'metrics' | 'drivers' | 'charts' | 'lecture';

export type LabGuidePresetId =
  | 'high-illusion'
  | 'echo-chamber'
  | 'equal-degree';

export interface RichSegment {
  text: string;
  ltr?: boolean;
  strong?: boolean;
  mono?: boolean;
}

export interface LabGuideSectionLabels {
  whatItMeasures: string;
  formulaAndSymbols: string;
  workedExample: string;
}

export interface MetricGuideBlock {
  id: 'prevalence' | 'mir' | 'bias' | 'paradox';
  titleArOrEn: string;
  titleBadgeLtr: string;
  whatItMeasures: readonly RichSegment[];
  formulaId: FormulaId;
  symbolNotes: readonly RichSegment[];
  workedExample: readonly RichSegment[];
}

export interface DriverGuideBlock {
  id: string;
  title: string;
  titleBadgeLtr?: string;
  paragraphs: readonly (readonly RichSegment[])[];
  formulas?: readonly { label: string; formulaId: FormulaId }[];
  bullets?: readonly {
    label: string;
    labelLtr?: string;
    detail: readonly RichSegment[];
  }[];
}

export interface ChartGuideBlock {
  id: string;
  title: string;
  titleBadgeLtr?: string;
  paragraphs: readonly (readonly RichSegment[])[];
  highlights: readonly {
    dotColorClass: string;
    text: readonly RichSegment[];
  }[];
}

export interface LectureToolBlock {
  id: string;
  title: string;
  titleBadgeLtr?: string;
  body: readonly RichSegment[];
}

export interface LabGuideCopy {
  triggerLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  closeAriaLabel: string;
  drawerAriaLabel: string;
  tabsAriaLabel: string;
  tabs: readonly { id: LabGuideTabId; label: string }[];
  sectionLabels: LabGuideSectionLabels;
  presetSuccessNotice: string;
  tab1Metrics: {
    blocks: readonly MetricGuideBlock[];
    presetBtnLabel: string;
    presetId: LabGuidePresetId;
  };
  tab2Drivers: {
    blocks: readonly DriverGuideBlock[];
    presetBtnLabel: string;
    presetId: LabGuidePresetId;
  };
  tab3Charts: {
    blocks: readonly ChartGuideBlock[];
    presetBtnLabel: string;
    presetId: LabGuidePresetId;
  };
  tab4Lecture: {
    blocks: readonly LectureToolBlock[];
  };
}

export const LAB_GUIDE_COPY: Record<Language, LabGuideCopy> = {
  ar: {
    triggerLabel: 'دليل المختبر',
    eyebrow: 'LAB REFERENCE · EXPERIMENT 01',
    title: 'دليل المختبر العلمي المتقدم',
    subtitle:
      'شرح مبسّط لكل مؤشر ومعادلة وأداة تحليلية مع أمثلة قابلة للتطبيق الفوري.',
    closeAriaLabel: 'إغلاق دليل المختبر',
    drawerAriaLabel: 'دليل المختبر العلمي المتقدم',
    tabsAriaLabel: 'أقسام دليل المختبر',
    tabs: [
      { id: 'metrics', label: '01 · المؤشرات' },
      { id: 'drivers', label: '02 · الأسباب' },
      { id: 'charts', label: '03 · الرسوم' },
      { id: 'lecture', label: '04 · المحاضرة' },
    ],
    sectionLabels: {
      whatItMeasures: '01 · ماذا يقيس ببساطة؟',
      formulaAndSymbols: '02 · المعادلة وشرح رموزها',
      workedExample: '03 · مثال رقمي واضح',
    },
    presetSuccessNotice: 'تم تطبيق الإعداد على الشبكة الحية في الخلفية.',
    tab1Metrics: {
      presetBtnLabel: 'جرّب مثال الوهم المرتفع (Scale-Free · Hubs · 10%)',
      presetId: 'high-illusion',
      blocks: [
        {
          id: 'prevalence',
          titleArOrEn: '01 · الانتشار الحقيقي',
          titleBadgeLtr: 'Actual Prevalence (p)',
          whatItMeasures: [
            { text: 'النسبة المئوية الفعلية للمؤيدين في المجتمع كله (' },
            { text: 'N = 100', ltr: true, mono: true },
            { text: '). هذا هو «الواقع الموضوعي» الذي نكشفه من الأعلى.' },
          ],
          formulaId: 'prevalence',
          symbolNotes: [
            { text: 'حيث ' },
            { text: 'N = 100', ltr: true, mono: true },
            { text: ' (إجمالي الأفراد) و' },
            { text: 'xᵢ ∈ {0, 1}', ltr: true, mono: true },
            { text: ' (حالة الفرد: ' },
            { text: '1', ltr: true, mono: true },
            { text: ' مؤيد، ' },
            { text: '0', ltr: true, mono: true },
            { text: ' غير مؤيد).' },
          ],
          workedExample: [
            { text: 'إذا فعّلت ' },
            { text: '10', ltr: true, mono: true, strong: true },
            { text: ' عقد فقط من أصل ' },
            { text: '100', ltr: true, mono: true },
            { text: '، فإن ' },
            { text: 'p = 10 / 100 = 10.0%', ltr: true, mono: true, strong: true },
            { text: ' مهما تغيّرت أماكنهم في الشبكة.' },
          ],
        },
        {
          id: 'mir',
          titleArOrEn: '02 · معدل وهم الأغلبية',
          titleBadgeLtr: 'Majority Illusion Rate (MIR)',
          whatItMeasures: [
            { text: 'نسبة الأفراد في الشبكة الذين يرون ' },
            { text: 'أكثر من نصف أصدقائهم المباشرين (', strong: true },
            { text: '> 50%', ltr: true, mono: true, strong: true },
            { text: ')', strong: true },
            {
              text: ' يتبنون الرأي، فيظنون خطأً أنه رأي الأغلبية. النصف بالضبط (',
            },
            { text: '50%', ltr: true, mono: true },
            { text: ') لا يُحسب وهماً؛ يجب أن يتجاوز النصف.',
            },
          ],
          formulaId: 'mir',
          symbolNotes: [
            { text: 'حيث ' },
            { text: 'kᵢ', ltr: true, mono: true },
            { text: ' عدد أصدقاء الفرد ' },
            { text: 'i', ltr: true, mono: true },
            { text: '، و' },
            { text: 'aᵢ', ltr: true, mono: true },
            { text: ' عدد المؤيدين منهم، و' },
            { text: '𝟙(…)', ltr: true, mono: true },
            { text: ' دالة شرطية قيمتها ' },
            { text: '1', ltr: true, mono: true },
            { text: ' فقط عندما ' },
            { text: 'aᵢ / kᵢ > 0.5', ltr: true, mono: true },
            { text: '.' },
          ],
          workedExample: [
            { text: 'شخص لديه ' },
            { text: 'kᵢ = 5', ltr: true, mono: true },
            { text: ' أصدقاء، ' },
            { text: '3', ltr: true, mono: true },
            { text: ' منهم مؤيدون (' },
            { text: '3/5 = 60% > 50%', ltr: true, mono: true, strong: true },
            { text: ') ← يقع تحت وهم الأغلبية. أما لو كان لديه ' },
            { text: 'kᵢ = 4', ltr: true, mono: true },
            { text: ' و' },
            { text: '2', ltr: true, mono: true },
            { text: ' مؤيدان (' },
            { text: '2/4 = 50%', ltr: true, mono: true },
            { text: ') ← لا يقع تحت الوهم.' },
          ],
        },
        {
          id: 'bias',
          titleArOrEn: '03 · انحياز التعرض المحلي',
          titleBadgeLtr: 'Local Exposure Bias (LEB)',
          whatItMeasures: [
            { text: 'الفارق بين ' },
            { text: 'ما يراه الفرد العادي في دائرته بالمعدل', strong: true },
            { text: ' وبين ' },
            { text: 'الحقيقة في المجتمع كله', strong: true },
            { text: '. الإشارة الموجبة (' },
            { text: '+', ltr: true, mono: true },
            { text: ') تعني أن الشبكة تُضخّم الرأي، والسالبة (' },
            { text: '-', ltr: true, mono: true },
            { text: ') تعني أنها تُخفيه.' },
          ],
          formulaId: 'bias',
          symbolNotes: [
            { text: 'حيث ' },
            { text: 'Ē_local = (1/N) ∑ (aᵢ / kᵢ)', ltr: true, mono: true },
            { text: ' هو متوسط نسبة المؤيدين في دوائر جميع الأفراد المتصلين، مطروحاً منه ' },
            { text: 'p', ltr: true, mono: true },
            { text: '.' },
          ],
          workedExample: [
            { text: 'إذا كان الانتشار الحقيقي ' },
            { text: 'p = 10.0%', ltr: true, mono: true },
            { text: ' لكن متوسط ما يراه الفرد في دائرته هو ' },
            { text: '49.6%', ltr: true, mono: true },
            { text: '، فإن الانحياز يساوي ' },
            { text: '+39.6%', ltr: true, mono: true, strong: true },
            { text: ' (تضخيم يقارب 5 أضعاف الحقيقة).' },
          ],
        },
        {
          id: 'paradox',
          titleArOrEn: '04 · مفارقة الصداقة',
          titleBadgeLtr: 'Friendship Paradox',
          whatItMeasures: [
            { text: 'قاعدة رياضية اكتشفها عالم الاجتماع سكوت فيلد (' },
            { text: '1991', ltr: true, mono: true },
            { text: '): ' },
            { text: 'في المتوسط، أصدقاؤك يملكون أصدقاء أكثر منك', strong: true },
            { text: '، لأن الأشخاص ذوي العلاقات الكثيرة (' },
            { text: 'Hubs', ltr: true, mono: true },
            { text: ') يظهرون في قوائم أصدقاء عدد ضخم من الناس.' },
          ],
          formulaId: 'paradox',
          symbolNotes: [
            { text: 'تقارن المعادلة بين ' },
            { text: '⟨k⟩', ltr: true, mono: true },
            { text: ' (متوسط اتصالات الفرد) مقابل ' },
            { text: '⟨k_nn⟩', ltr: true, mono: true },
            { text: ' (متوسط اتصالات أصدقاء الفرد).' },
          ],
          workedExample: [
            { text: 'في شبكة ' },
            { text: 'Scale-Free', ltr: true, mono: true },
            { text: ' قد يكون متوسط أصدقاء الفرد ' },
            { text: '4.8', ltr: true, mono: true, strong: true },
            { text: ' فقط، بينما متوسط أصدقاء أصدقائه ' },
            { text: '10.7', ltr: true, mono: true, strong: true },
            {
              text: ' — وهذا الجسر الرياضي هو ما يمكّن قلة من المؤثرين من السيطرة على مشهد الأغلبية.',
            },
          ],
        },
      ],
    },
    tab2Drivers: {
      presetBtnLabel: 'اختبر أثر الغرفة المغلقة (ترابط إيجابي r > 0)',
      presetId: 'echo-chamber',
      blocks: [
        {
          id: 'diagnosis',
          title: '01 · التشخيص السببي الحي (لماذا ظهرت النتيجة؟)',
          titleBadgeLtr: 'Structural Diagnosis',
          paragraphs: [
            [
              { text: 'بدلاً من تخمين سبب النتيجة، يحسب المختبر لحظياً ثلاثة محركات بنيوية من ورقة ' },
              { text: 'Lerman, Yan & Wu (2016)', ltr: true, mono: true },
              { text: ':' },
            ],
          ],
          formulas: [
            { label: 'Degree–Attribute Correlation', formulaId: 'rho' },
            { label: 'Degree Heterogeneity', formulaId: 'cvk' },
            { label: 'Degree Assortativity', formulaId: 'assortativity' },
          ],
          bullets: [
            {
              label: 'ارتباط النشاط بالدرجة',
              labelLtr: 'ρ_{k,x}',
              detail: [
                { text: 'يقيس من يحمل الفكرة؛ قربه من ' },
                { text: '+1', ltr: true, mono: true },
                { text: ' يعني أن المؤثرين يتبنونها، وقربه من ' },
                { text: '0', ltr: true, mono: true },
                { text: ' يعني انتشاراً عشوائياً.' },
              ],
            },
            {
              label: 'تباين الروابط',
              labelLtr: 'CV_k',
              detail: [
                {
                  text: 'يقيس الفجوة بين مشاهير الشبكة والأفراد العاديين (مرتفع في ',
                },
                { text: 'Scale-Free', ltr: true, mono: true },
                { text: ' ومنخفض في ' },
                { text: 'Erdős–Rényi', ltr: true, mono: true },
                { text: ').' },
              ],
            },
            {
              label: 'ترابط الدرجات',
              labelLtr: 'r',
              detail: [
                { text: 'هل يميل المؤثرون للارتباط بالعامة (' },
                { text: 'r < 0', ltr: true, mono: true },
                { text: ') أم ببعضهم بعضاً (' },
                { text: 'r > 0', ltr: true, mono: true },
                { text: ')؟' },
              ],
            },
          ],
        },
        {
          id: 'rewiring',
          title: '02 · إعادة التوصيل مع تثبيت الدرجات',
          titleBadgeLtr: 'Assortativity Rewiring · Maslov–Sneppen',
          paragraphs: [
            [
              { text: 'تعيد هذه الأداة توزيع الخطوط بين الناس ' },
              { text: 'مع إبقاء عدد أصدقاء كل شخص ثابتاً 100%', strong: true },
              { text: ' (لذلك يبقى ' },
              { text: 'CV_k', ltr: true, mono: true },
              { text: ' ثابتاً تماماً).' },
            ],
            [
              { text: 'عندما تختار «سلبي» (' },
              { text: 'Disassortative · r < 0', ltr: true, mono: true },
              { text: ') يرتبط المؤثرون بالعامة فيتضخم الوهم، وعندما تختار «إيجابي» (' },
              { text: 'Assortative · r > 0', ltr: true, mono: true },
              {
                text: ') ينعزل المؤثرون في «غرفة صدى» خاصة بهم فينخفض الوهم لدى بقية المجتمع!',
              },
            ],
          ],
        },
        {
          id: 'topology-strategy',
          title: '03 · بنية الشبكة والاستراتيجيات ووضع الأشعة',
          titleBadgeLtr: 'Topology · Strategy · X-Ray',
          paragraphs: [
            [
              { text: 'ملخص سريع لخيارات التحكم الأساسية في اللوحة اليمنى:' },
            ],
          ],
          bullets: [
            {
              label: 'شبكة المؤثرين',
              labelLtr: 'Scale-Free',
              detail: [
                { text: 'قلة تملك روابط كثيرة جداً وأغلبية ذات روابط قليلة (مثل منصات التواصل).' },
              ],
            },
            {
              label: 'شبكة عشوائية متكافئة',
              labelLtr: 'Erdős–Rényi',
              detail: [
                { text: 'تتوزع الروابط بتقارب حول المتوسط فتختفي الفجوة الصارخة بين العقد.' },
              ],
            },
            {
              label: 'استراتيجيات التفعيل',
              labelLtr: 'Hubs / Random / Peripheral / Manual',
              detail: [
                { text: 'تحدّد من يحمل الرأي: أكثر الناس تأثيراً، عينة عشوائية، الأطراف، أو اختيارك اليدوي بالنقر.' },
              ],
            },
            {
              label: 'وضع الأشعة',
              labelLtr: 'X-Ray Mode',
              detail: [
                { text: 'يخفت العقد غير المتأثرة ليُبرز فقط من تحيط بهم أغلبية محلية (> 50%).' },
              ],
            },
          ],
        },
      ],
    },
    tab3Charts: {
      presetBtnLabel: 'قارن مع الشبكة المتكافئة (Erdős–Rényi · 10%)',
      presetId: 'equal-degree',
      blocks: [
        {
          id: 'distortion-curve',
          title: '01 · منحنى التشوه الحي',
          titleBadgeLtr: 'Live Distortion Curve · Monte Carlo',
          paragraphs: [
            [
              { text: 'يمسح المحور الأفقي كل نسب الانتشار من ' },
              { text: '5%', ltr: true, mono: true },
              { text: ' إلى ' },
              { text: '35%', ltr: true, mono: true },
              { text: ' على البنية الحالية، ويقارن مسارين في لحظة واحدة بينما تتتبّع النقطة المتحركة موضع شريط التمرير:' },
            ],
          ],
          highlights: [
            {
              dotColorClass: 'bg-[var(--color-primary)]',
              text: [
                { text: 'الخط الطيني المتصل (' },
                { text: 'Hubs Strategy', ltr: true, mono: true },
                { text: '): أثر تمركز الرأي في أعلى العقد اتصالاً.' },
              ],
            },
            {
              dotColorClass: 'bg-[var(--color-secondary)]',
              text: [
                { text: 'الخط المريمي المتقطع (' },
                { text: 'Random Mean · 40 Trials', ltr: true, mono: true },
                { text: ') ونطاق التشتت ' },
                { text: '±1σ', ltr: true, mono: true },
                { text: ': متوسط 40 تجربة عشوائية لنفس النسبة.' },
              ],
            },
          ],
        },
        {
          id: 'exposure-histogram',
          title: '02 · مدرّج توزيع التعرض المحلي',
          titleBadgeLtr: 'Local Exposure Histogram',
          paragraphs: [
            [
              { text: 'يوزّع المستخدمين الـ ' },
              { text: '100', ltr: true, mono: true },
              { text: ' على 5 فئات بحسب نسبة أصدقائهم المؤيدين (من ' },
              { text: '0–20%', ltr: true, mono: true },
              { text: ' حتى ' },
              { text: '80–100%', ltr: true, mono: true },
              { text: ')، ويفصلها خط عتبة ' },
              { text: '50% Threshold', ltr: true, mono: true },
              { text: ' العمودي.' },
            ],
          ],
          highlights: [
            {
              dotColorClass: 'bg-[var(--color-ochre)]',
              text: [
                { text: 'الأعمدة الذهبية (' },
                { text: '> 50%', ltr: true, mono: true },
                { text: '): كل فرد داخل هذين العمودين يرى أغلبية مؤيدة في دائرته.' },
              ],
            },
            {
              dotColorClass: 'bg-[var(--viz-inactive-node)]',
              text: [
                { text: 'مرّر المؤشر فوق أي عمود لتمييز أفراده فوراً داخل الشبكة المركزية.' },
              ],
            },
          ],
        },
      ],
    },
    tab4Lecture: {
      blocks: [
        {
          id: 'snapshot-a',
          title: '01 · تثبيت اللقطة A ومفكرة المقارنة',
          titleBadgeLtr: 'Pin Snapshot A · Δ Comparison',
          body: [
            {
              text: 'اضغط «تثبيت اللقطة A» لحفظ الإعدادات والنتائج الحالية كمرجع، ثم غيّر بنية الشبكة أو الترابط وشاهد جدول المقارنة يظهر تلقائياً بفارق ',
            },
            { text: 'Delta (Δ)', ltr: true, mono: true, strong: true },
            { text: ' الدقيق لكل مؤشر.' },
          ],
        },
        {
          id: 'instructor-mode',
          title: '02 · وضع المحاضرة والعرض الصفي',
          titleBadgeLtr: 'Instructor Mode · Shift + I',
          body: [
            { text: 'يفعّل ألوان التباين العالي لجهاز العرض (' },
            { text: 'Data Show', ltr: true, mono: true },
            { text: ') مع شريط محاضرة من 4 خطوات وأداة ' },
            { text: 'الإخفاء والكشف (Hide & Reveal)', strong: true },
            {
              text: ' لاختبار تقدير الطلبة في القاعة قبل كشف الحقيقة عبر وضع الأشعة.',
            },
          ],
        },
        {
          id: 'reproducibility',
          title: '03 · نسخ رابط التجربة وتصدير CSV',
          titleBadgeLtr: 'Seed URL & CSV Export',
          body: [
            { text: 'يرمّز زر النسخ بذرة التوليد (' },
            { text: 'Seed', ltr: true, mono: true },
            {
              text: ') وكامل المتغيرات في الرابط لاسترجاع نفس الشبكة حرفياً، بينما يصدّر زر ',
            },
            { text: 'CSV', ltr: true, mono: true },
            { text: ' جدول العقد الـ 100 والدرجات والتعرض المحلي للتحليل الخارجي.' },
          ],
        },
      ],
    },
  },
  en: {
    triggerLabel: 'Lab Guide',
    eyebrow: 'LAB REFERENCE · EXPERIMENT 01',
    title: 'Advanced Lab Reference Guide',
    subtitle:
      'Plain-language guide to every metric, formula, and analytical tool with one-click live presets.',
    closeAriaLabel: 'Close Lab Guide',
    drawerAriaLabel: 'Advanced Lab Reference Guide',
    tabsAriaLabel: 'Lab Guide sections',
    tabs: [
      { id: 'metrics', label: '01 · Metrics' },
      { id: 'drivers', label: '02 · Drivers' },
      { id: 'charts', label: '03 · Charts' },
      { id: 'lecture', label: '04 · Lecture Tools' },
    ],
    sectionLabels: {
      whatItMeasures: '01 · What It Measures Simply',
      formulaAndSymbols: '02 · Formula & Symbols',
      workedExample: '03 · Worked Numeric Example',
    },
    presetSuccessNotice: 'Preset applied live to the network canvas.',
    tab1Metrics: {
      presetBtnLabel: 'Apply High-Illusion Preset (Scale-Free · Hubs · 10%)',
      presetId: 'high-illusion',
      blocks: [
        {
          id: 'prevalence',
          titleArOrEn: '01 · Actual Prevalence',
          titleBadgeLtr: 'p = Active Share',
          whatItMeasures: [
            {
              text: 'The true percentage of supporters across the entire network (',
            },
            { text: 'N = 100', mono: true },
            { text: '). This is the "objective ground truth" from a bird’s-eye view.' },
          ],
          formulaId: 'prevalence',
          symbolNotes: [
            { text: 'Where ' },
            { text: 'N = 100', mono: true },
            { text: ' (total users) and ' },
            { text: 'xᵢ ∈ {0, 1}', mono: true },
            { text: ' (state: ' },
            { text: '1', mono: true },
            { text: ' active supporter, ' },
            { text: '0', mono: true },
            { text: ' inactive).' },
          ],
          workedExample: [
            { text: 'If you activate only ' },
            { text: '10', mono: true, strong: true },
            { text: ' out of ' },
            { text: '100', mono: true },
            { text: ' nodes, then ' },
            { text: 'p = 10 / 100 = 10.0%', mono: true, strong: true },
            { text: ' regardless of where they sit in the graph.' },
          ],
        },
        {
          id: 'mir',
          titleArOrEn: '02 · Majority Illusion Rate',
          titleBadgeLtr: 'MIR',
          whatItMeasures: [
            { text: 'The share of users who see ' },
            { text: 'strictly more than half of their direct friends (> 50%)', strong: true },
            {
              text: ' adopting the opinion, mistaking a minority for a majority. An exact tie (',
            },
            { text: '50%', mono: true },
            { text: ') does not count as an illusion.' },
          ],
          formulaId: 'mir',
          symbolNotes: [
            { text: 'Where ' },
            { text: 'kᵢ', mono: true },
            { text: ' is user ' },
            { text: 'i', mono: true },
            { text: '’s friend count, ' },
            { text: 'aᵢ', mono: true },
            { text: ' is active friends, and ' },
            { text: '𝟙(…)', mono: true },
            { text: ' equals ' },
            { text: '1', mono: true },
            { text: ' only when ' },
            { text: 'aᵢ / kᵢ > 0.5', mono: true },
            { text: '.' },
          ],
          workedExample: [
            { text: 'Someone with ' },
            { text: 'kᵢ = 5', mono: true },
            { text: ' friends and ' },
            { text: '3', mono: true },
            { text: ' active (' },
            { text: '3/5 = 60% > 50%', mono: true, strong: true },
            { text: ') experiences the illusion. Someone with ' },
            { text: 'kᵢ = 4', mono: true },
            { text: ' and ' },
            { text: '2', mono: true },
            { text: ' active (' },
            { text: '2/4 = 50%', mono: true },
            { text: ') does not.' },
          ],
        },
        {
          id: 'bias',
          titleArOrEn: '03 · Local Exposure Bias',
          titleBadgeLtr: 'LEB',
          whatItMeasures: [
            { text: 'The gap between ' },
            { text: 'what the average user sees in their circle', strong: true },
            { text: ' and ' },
            { text: 'true global prevalence', strong: true },
            { text: '. Positive (' },
            { text: '+', mono: true },
            { text: ') means the graph amplifies the view; negative (' },
            { text: '-', mono: true },
            { text: ') means it hides it.' },
          ],
          formulaId: 'bias',
          symbolNotes: [
            { text: 'Where ' },
            { text: 'Ē_local = (1/N) ∑ (aᵢ / kᵢ)', mono: true },
            { text: ' is average local neighbor share across connected users minus ' },
            { text: 'p', mono: true },
            { text: '.' },
          ],
          workedExample: [
            { text: 'If true prevalence is ' },
            { text: 'p = 10.0%', mono: true },
            { text: ' but average local circle exposure reaches ' },
            { text: '49.6%', mono: true },
            { text: ', then bias is ' },
            { text: '+39.6%', mono: true, strong: true },
            { text: ' (nearly 5× amplification).' },
          ],
        },
        {
          id: 'paradox',
          titleArOrEn: '04 · Friendship Paradox',
          titleBadgeLtr: '⟨k⟩ vs ⟨k_nn⟩',
          whatItMeasures: [
            { text: 'A mathematical property identified by Scott Feld (' },
            { text: '1991', mono: true },
            { text: '): ' },
            { text: 'on average, your friends have more friends than you do', strong: true },
            { text: ', because high-degree ' },
            { text: 'Hubs', mono: true },
            { text: ' appear inside far more friend lists.' },
          ],
          formulaId: 'paradox',
          symbolNotes: [
            { text: 'Compares ' },
            { text: '⟨k⟩', mono: true },
            { text: ' (mean user degree) against ' },
            { text: '⟨k_nn⟩', mono: true },
            { text: ' (mean degree of a user’s neighbors).' },
          ],
          workedExample: [
            { text: 'In a ' },
            { text: 'Scale-Free', mono: true },
            { text: ' graph, users may average only ' },
            { text: '4.8', mono: true, strong: true },
            { text: ' connections while their friends average ' },
            { text: '10.7', mono: true, strong: true },
            {
              text: ' — this mathematical asymmetry lets a few hubs dominate local impressions.',
            },
          ],
        },
      ],
    },
    tab2Drivers: {
      presetBtnLabel: 'Test Echo-Chamber Effect (Positive Assortativity r > 0)',
      presetId: 'echo-chamber',
      blocks: [
        {
          id: 'diagnosis',
          title: '01 · Structural Causal Diagnosis (Why Did This Happen?)',
          titleBadgeLtr: 'Lerman, Yan & Wu (2016)',
          paragraphs: [
            [
              {
                text: 'Rather than guessing why an illusion spiked or vanished, the lab computes three causal structural terms in real time:',
              },
            ],
          ],
          formulas: [
            { label: 'Degree–Attribute Correlation', formulaId: 'rho' },
            { label: 'Degree Heterogeneity', formulaId: 'cvk' },
            { label: 'Degree Assortativity', formulaId: 'assortativity' },
          ],
          bullets: [
            {
              label: 'Degree–Activity Correlation',
              labelLtr: 'ρ_{k,x}',
              detail: [
                { text: 'Measures who holds the idea: near ' },
                { text: '+1', mono: true },
                { text: ' means hubs adopt it; near ' },
                { text: '0', mono: true },
                { text: ' means random placement.' },
              ],
            },
            {
              label: 'Degree Heterogeneity',
              labelLtr: 'CV_k',
              detail: [
                { text: 'Measures inequality between hubs and regular users (high in ' },
                { text: 'Scale-Free', mono: true },
                { text: ', low in ' },
                { text: 'Erdős–Rényi', mono: true },
                { text: ').' },
              ],
            },
            {
              label: 'Degree Assortativity',
              labelLtr: 'r',
              detail: [
                { text: 'Whether hubs connect to peripheral users (' },
                { text: 'r < 0', mono: true },
                { text: ') or cluster with other hubs (' },
                { text: 'r > 0', mono: true },
                { text: ').' },
              ],
            },
          ],
        },
        {
          id: 'rewiring',
          title: '02 · Degree-Preserving Assortativity Rewiring',
          titleBadgeLtr: 'Maslov–Sneppen Edge Swaps',
          paragraphs: [
            [
              { text: 'This tool swaps edges while ' },
              { text: 'keeping every user’s exact connection count 100% unchanged', strong: true },
              { text: ' (so ' },
              { text: 'CV_k', mono: true },
              { text: ' stays constant).' },
            ],
            [
              { text: 'In ' },
              { text: 'Disassortative (r < 0)', mono: true },
              { text: ', hubs bridge outward to low-degree circles and amplify illusion; in ' },
              { text: 'Assortative (r > 0)', mono: true },
              {
                text: ', hubs cluster into an internal "echo chamber" so peripheral users see far less distortion!',
              },
            ],
          ],
        },
        {
          id: 'topology-strategy',
          title: '03 · Topology, Activation Strategies & X-Ray Mode',
          paragraphs: [
            [
              { text: 'Quick guide to the primary variables in the control panel:' },
            ],
          ],
          bullets: [
            {
              label: 'Scale-Free Topology',
              detail: [
                { text: 'A skewed social graph with a few giant hubs and many small circles.' },
              ],
            },
            {
              label: 'Erdős–Rényi Topology',
              detail: [
                { text: 'Uniform random wiring where everyone has roughly similar friend counts.' },
              ],
            },
            {
              label: 'Activation Strategies',
              labelLtr: 'Hubs / Random / Peripheral / Manual',
              detail: [
                { text: 'Choose whether supporters are top-degree hubs, random users, low-degree leaves, or hand-picked nodes.' },
              ],
            },
            {
              label: 'X-Ray Mode',
              detail: [
                { text: 'Dims unaffected nodes to isolate only users perceiving a >50% local majority.' },
              ],
            },
          ],
        },
      ],
    },
    tab3Charts: {
      presetBtnLabel: 'Compare with Equal-Degree Network (Erdős–Rényi · 10%)',
      presetId: 'equal-degree',
      blocks: [
        {
          id: 'distortion-curve',
          title: '01 · Live Distortion Curve (5%–35%)',
          titleBadgeLtr: '40-Trial Monte Carlo',
          paragraphs: [
            [
              { text: 'Sweeps every prevalence from ' },
              { text: '5%', mono: true },
              { text: ' to ' },
              { text: '35%', mono: true },
              {
                text: ' on the active graph, comparing two trajectories while the live dot tracks your slider:',
              },
            ],
          ],
          highlights: [
            {
              dotColorClass: 'bg-[var(--color-primary)]',
              text: [
                { text: 'Solid Terracotta curve (' },
                { text: 'Hubs Strategy', mono: true },
                { text: '): exact illusion when targeting top-degree hubs.' },
              ],
            },
            {
              dotColorClass: 'bg-[var(--color-secondary)]',
              text: [
                { text: 'Dashed Sage curve (' },
                { text: 'Random Mean', mono: true },
                { text: ') & ' },
                { text: '±1σ', mono: true },
                { text: ' band: average across 40 random trials.' },
              ],
            },
          ],
        },
        {
          id: 'exposure-histogram',
          title: '02 · Local Exposure Histogram',
          titleBadgeLtr: 'Interactive Buckets',
          paragraphs: [
            [
              { text: 'Groups all ' },
              { text: '100', mono: true },
              { text: ' users into 5 neighborhood-exposure bins (' },
              { text: '0–20%', mono: true },
              { text: ' up to ' },
              { text: '80–100%', mono: true },
              { text: ') split by the vertical ' },
              { text: '50% Threshold', mono: true },
              { text: ' line.' },
            ],
          ],
          highlights: [
            {
              dotColorClass: 'bg-[var(--color-ochre)]',
              text: [
                { text: 'Gold bars (' },
                { text: '> 50%', mono: true },
                { text: '): every user in these two bins experiences the Majority Illusion.' },
              ],
            },
            {
              dotColorClass: 'bg-[var(--viz-inactive-node)]',
              text: [
                { text: 'Hover any bar to highlight those exact individuals on the network canvas.' },
              ],
            },
          ],
        },
      ],
    },
    tab4Lecture: {
      blocks: [
        {
          id: 'snapshot-a',
          title: '01 · Pin Snapshot A & Side-by-Side Diff',
          titleBadgeLtr: 'Delta (Δ) Notebook',
          body: [
            {
              text: 'Click "Pin Snapshot A" to freeze any run as a baseline, then tweak topology or assortativity to inspect exact ',
            },
            { text: 'Delta (Δ)', mono: true, strong: true },
            { text: ' shifts across every metric.' },
          ],
        },
        {
          id: 'instructor-mode',
          title: '02 · Instructor Mode & Classroom Poll',
          titleBadgeLtr: 'Shortcut: Shift + I',
          body: [
            {
              text: 'Enables projector high-contrast colors, a 4-step lecture bar, and ',
            },
            { text: 'Hide & Reveal', strong: true },
            {
              text: ' so students estimate prevalence from structure before you reveal the active hubs with X-Ray.',
            },
          ],
        },
        {
          id: 'reproducibility',
          title: '03 · Reproducible Share Links & CSV Export',
          titleBadgeLtr: 'Seed URL · CSV',
          body: [
            { text: 'Shareable links encode the deterministic ' },
            { text: 'Seed', mono: true },
            { text: ' and every active parameter so peers load the exact same graph, while ' },
            { text: 'CSV Export', mono: true },
            { text: ' downloads all 100 nodes, degrees, and local exposure ratios.' },
          ],
        },
      ],
    },
  },
};
