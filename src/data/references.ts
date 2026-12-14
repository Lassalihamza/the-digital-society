import type {
  AcademicReference,
  PhenomenonId,
  PhenomenonMeta,
} from '../types/phenomenon';

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    id: 'lerman-2016',
    citationNumber: 1,
    authors: 'Lerman, K., Yan, X., & Wu, X.-Z.',
    year: 2016,
    title: 'The "Majority Illusion" in Social Networks',
    journalOrPublisher: 'PLOS ONE, 11(2), e0147617',
    apaCitation:
      'Lerman, K., Yan, X., & Wu, X.-Z. (2016). The "Majority Illusion" in Social Networks. PLOS ONE, 11(2), e0147617. https://doi.org/10.1371/journal.pone.0147617',
    doiOrUrl: 'https://doi.org/10.1371/journal.pone.0147617',
    category: 'network-math',
    phenomena: ['majority-illusion'],
    keyFinding: {
      ar: 'تثبت الدراسة رياضياً وتجريبياً أن سلوكاً نادراً عالمياً قد يبدو أغلبية محلية لدى نسبة كبيرة من الأفراد إذا تبنّته العقد الأعلى ارتباطاً في الشبكات غير المتماثلة.',
      en: 'Demonstrates mathematically and empirically that a globally rare attribute can appear as a local majority to many individuals when adopted by high-degree nodes in skewed networks.',
    },
    researchUseNote: {
      ar: 'المرجع التأسيسي لصياغة معدل وهم الأغلبية (MIR) وتحليل أثر ترابط الدرجة (r) وارتباط النشاط بالدرجة (ρ_kx) داخل المختبر.',
      en: 'Foundational reference for defining Majority Illusion Rate (MIR) and analyzing degree assortativity (r) and degree-attribute correlation (ρ_kx).',
    },
  },
  {
    id: 'katz-lazarsfeld-1955',
    citationNumber: 2,
    authors: 'Katz, E., & Lazarsfeld, P. F.',
    year: 1955,
    title:
      'Personal Influence: The Part Played by People in the Flow of Mass Communications',
    journalOrPublisher: 'Free Press',
    apaCitation:
      'Katz, E., & Lazarsfeld, P. F. (1955). Personal Influence: The Part Played by People in the Flow of Mass Communications. Free Press.',
    category: 'communication-theory',
    phenomena: ['majority-illusion'],
    keyFinding: {
      ar: 'صاغت الدراسة نموذج التدفق ذي المرحلتين، مبيّنةً أن قادة الرأي المحليين يرشّحون الرسائل الإعلامية ويعيدون تشكيل تصورات المحيطين بهم حول ما هو مقبول وسائد.',
      en: 'Formulated the two-step flow of communication, showing that interpersonal opinion leaders mediate mass messages and shape local perceptions of consensus.',
    },
    researchUseNote: {
      ar: 'يُستخدم لربط «العقد المحورية» (Hubs) في تحليل الشبكات بمفهوم «قادة الرأي» في علم الاتصال الكلاسيكي.',
      en: 'Used to bridge network hubs in graph theory with classical opinion leadership in mass communication research.',
    },
  },
  {
    id: 'noelle-neumann-1974',
    citationNumber: 3,
    authors: 'Noelle-Neumann, E.',
    year: 1974,
    title: 'The Spiral of Silence: A Theory of Public Opinion',
    journalOrPublisher: 'Journal of Communication, 24(2), 43–51',
    apaCitation:
      'Noelle-Neumann, E. (1974). The Spiral of Silence: A Theory of Public Opinion. Journal of Communication, 24(2), 43–51. https://doi.org/10.1111/j.1460-2466.1974.tb00367.x',
    doiOrUrl: 'https://doi.org/10.1111/j.1460-2466.1974.tb00367.x',
    category: 'communication-theory',
    phenomena: ['majority-illusion', 'spiral-of-silence'],
    keyFinding: {
      ar: 'يميل الأفراد إلى التعبير عن آرائهم عندما يعتقدون أنهم ضمن الأغلبية، وإلى الصمت خوفاً من العزلة عندما يتصورون أنفسهم أقلية في مناخ الرأي المحيط.',
      en: 'Individuals are more willing to voice opinions when they perceive themselves in the majority and fall silent out of fear of isolation when perceiving minority status.',
    },
    researchUseNote: {
      ar: 'يفسّر كيف يتحوّل الإدراك المحلّي المغلوط الناتج عن وهم الأغلبية إلى صمت فعلي للأغلبية الصامتة عبر الزمن.',
      en: 'Explains how distorted local perception produced by the Majority Illusion can trigger real behavioral silencing over time.',
    },
  },
  {
    id: 'feld-1991',
    citationNumber: 4,
    authors: 'Feld, S. L.',
    year: 1991,
    title: 'Why Your Friends Have More Friends Than You Do',
    journalOrPublisher: 'American Journal of Sociology, 96(6), 1464–1477',
    apaCitation:
      'Feld, S. L. (1991). Why Your Friends Have More Friends Than You Do. American Journal of Sociology, 96(6), 1464–1477. https://doi.org/10.1086/229693',
    doiOrUrl: 'https://doi.org/10.1086/229693',
    category: 'network-math',
    phenomena: ['majority-illusion'],
    keyFinding: {
      ar: 'يبرهن على «مفارقة الصداقة»: في أي شبكة غير متجانسة الدرجات، يتجاوز متوسط درجة أصدقاء الفرد متوسط الدرجة العام في الشبكة بمقدار يتناسب مع تباين الدرجات.',
      en: 'Proves the Friendship Paradox: in any network with degree variance, the average degree of a node’s neighbors exceeds the global mean degree.',
    },
    researchUseNote: {
      ar: 'الأساس الإحصائي لفهم انحياز العيّنة المحلّية (LEB) وكيفية حساب متوسط درجة الجوار مقارنة بمتوسط درجة الشبكة.',
      en: 'Statistical basis for explaining Local Exposure Bias (LEB) and comparing mean neighbor degree against global network degree.',
    },
  },
  {
    id: 'barabasi-albert-1999',
    citationNumber: 5,
    authors: 'Barabási, A.-L., & Albert, R.',
    year: 1999,
    title: 'Emergence of Scaling in Random Networks',
    journalOrPublisher: 'Science, 286(5439), 509–512',
    apaCitation:
      'Barabási, A.-L., & Albert, R. (1999). Emergence of Scaling in Random Networks. Science, 286(5439), 509–512. https://doi.org/10.1126/science.286.5439.509',
    doiOrUrl: 'https://doi.org/10.1126/science.286.5439.509',
    category: 'network-math',
    phenomena: ['majority-illusion'],
    keyFinding: {
      ar: 'يُظهر نموذج الارتباط التفضيلي كيف تنشأ شبكات حرة المقياس (Scale-Free) تتبع توزيعاً أسياً قوياً تهيمن فيه قلة من العقد المحورية على الروابط.',
      en: 'Demonstrates how preferential attachment generates scale-free networks following a power-law degree distribution dominated by a few high-degree hubs.',
    },
    researchUseNote: {
      ar: 'يوفّر الخوارزمية البنائية المستخدمة في المختبر لتوليد شبكات Scale-Free (m = 2) ومقارنتها بشبكات Erdős–Rényi العشوائية.',
      en: 'Provides the generative model used in the lab to build scale-free topologies (m = 2) and contrast them with uniform Erdős–Rényi graphs.',
    },
  },
  {
    id: 'keller-2020',
    citationNumber: 6,
    authors: 'Keller, F. B., Schoch, D., Stier, S., & Yang, J.',
    year: 2020,
    title:
      'Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign',
    journalOrPublisher: 'Political Communication, 37(2), 256–280',
    apaCitation:
      'Keller, F. B., Schoch, D., Stier, S., & Yang, J. (2020). Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign. Political Communication, 37(2), 256–280. https://doi.org/10.1080/10584609.2019.1661888',
    doiOrUrl: 'https://doi.org/10.1080/10584609.2019.1661888',
    category: 'digital-public-opinion',
    phenomena: ['majority-illusion'],
    keyFinding: {
      ar: 'تحلل الدراسة حملات التصنيع المنسّق للرأي (Astroturfing)، كاشفةً كيف تستثمر الحسابات المنسّقة والمراكز عالية التفاعل لإنتاج انطباع زائف بدعم جماهيري واسع.',
      en: 'Analyzes coordinated digital astroturfing campaigns, showing how strategically positioned actors fabricate the appearance of widespread grassroots consensus.',
    },
    researchUseNote: {
      ar: 'يُوظَّف في ربط محاكاة استراتيجية العقد المحورية بتحليل الحملات الرقمية المنسّقة وتقنيات تضخيم الأصوات عبر المنصات.',
      en: 'Applied when connecting hub-targeting simulations to empirical studies of coordinated disinformation and digital amplification.',
    },
  },
];

export const PHENOMENON_REGISTRY: Record<PhenomenonId, PhenomenonMeta> = {
  'majority-illusion': {
    id: 'majority-illusion',
    code: '01',
    scientificTitle: {
      ar: 'وهم الأغلبية',
      en: 'Majority Illusion',
    },
    explanatorySubtitle: {
      ar: 'كم هم حقاً؟',
      en: 'How Many Are They Really?',
    },
    status: 'live',
    referenceIds: [
      'lerman-2016',
      'katz-lazarsfeld-1955',
      'noelle-neumann-1974',
      'feld-1991',
      'barabasi-albert-1999',
      'keller-2020',
    ],
  },
  'spiral-of-silence': {
    id: 'spiral-of-silence',
    code: '02',
    scientificTitle: {
      ar: 'لولب الصمت',
      en: 'Spiral of Silence',
    },
    explanatorySubtitle: {
      ar: 'كيف يصنع الإدراك صمتاً جماعياً؟',
      en: 'How Perceived Consensus Shapes Silence',
    },
    status: 'upcoming',
    referenceIds: ['noelle-neumann-1974'],
  },
};

export function getReferenceById(id: string): AcademicReference | undefined {
  return ACADEMIC_REFERENCES.find((ref) => ref.id === id);
}

export function getReferencesByPhenomenon(
  phenomenonId: PhenomenonId,
): AcademicReference[] {
  return ACADEMIC_REFERENCES.filter((ref) =>
    ref.phenomena.includes(phenomenonId),
  );
}
