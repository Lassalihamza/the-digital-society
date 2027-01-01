import type { AcademicReference } from '../types/phenomenon';

/**
 * Studies 02-04. Journal articles were checked field by field against their
 * Crossref records; books and reports carry a `verify` note instead.
 */
export const EXTENDED_REFERENCES: AcademicReference[] = [
  {
    id: 'noelle-neumann-1993',
    citationNumber: 7,
    authors: 'Noelle-Neumann, E.',
    year: 1993,
    title: 'The Spiral of Silence: Public Opinion—Our Social Skin (2nd ed.)',
    journalOrPublisher: 'University of Chicago Press',
    apaCitation:
      'Noelle-Neumann, E. (1993). The Spiral of Silence: Public Opinion—Our Social Skin (2nd ed.). University of Chicago Press.',
    category: 'communication-theory',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'الصياغة الموسّعة للنظرية: الخوف من العزلة، والحاسة شبه الإحصائية، ودور وسائل الإعلام في تشكيل مناخ الرأي، ومفهوم «النواة الصلبة» التي لا تصمت.',
      en: 'The extended statement of the theory: fear of isolation, the quasi-statistical sense, the media’s role in the opinion climate, and the “hard core” that never falls silent.',
    },
    researchUseNote: {
      ar: 'مرجع بناء أسئلة «الاستعداد للتحدث» (مثل اختبار القطار) في الاستبيانات.',
      en: 'Source for “willingness to speak out” questions, such as the train test, in surveys.',
    },
    verify: {
      ar: 'راجع سنة الطبعة ورقم الصفحة في نسختك قبل الاقتباس الحرفي.',
      en: 'Confirm the edition year and page number in your own copy before quoting.',
    },
  },
  {
    id: 'asch-1956',
    citationNumber: 8,
    authors: 'Asch, S. E.',
    year: 1956,
    title:
      'Studies of Independence and Conformity: I. A Minority of One Against a Unanimous Majority',
    journalOrPublisher: 'Psychological Monographs: General and Applied, 70(9), 1–70',
    apaCitation:
      'Asch, S. E. (1956). Studies of independence and conformity: I. A minority of one against a unanimous majority. Psychological Monographs: General and Applied, 70(9), 1–70. https://doi.org/10.1037/h0093718',
    doiOrUrl: 'https://doi.org/10.1037/h0093718',
    category: 'cognition',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'أمام أغلبية مُجمعة على إجابة خاطئة بوضوح، يساير بعض الأفراد الجماعة علناً رغم أن ما يرونه يخالفها.',
      en: 'Facing a majority unanimous on a plainly wrong answer, some individuals publicly go along with the group against the evidence of their own eyes.',
    },
    researchUseNote: {
      ar: 'يسند افتراض النظرية بأن الضغط الاجتماعي يغيّر التعبير العلني قبل القناعة الخاصة.',
      en: 'Supports the theory’s premise that social pressure alters public expression before private conviction.',
    },
  },
  {
    id: 'glynn-1997',
    citationNumber: 9,
    authors: 'Glynn, C. J., Hayes, A. F., & Shanahan, J.',
    year: 1997,
    title:
      'Perceived Support for One’s Opinions and Willingness to Speak Out: A Meta-Analysis of Survey Studies on the “Spiral of Silence”',
    journalOrPublisher: 'Public Opinion Quarterly, 61(3), 452–463',
    apaCitation:
      'Glynn, C. J., Hayes, A. F., & Shanahan, J. (1997). Perceived support for one’s opinions and willingness to speak out: A meta-analysis of survey studies on the “spiral of silence”. Public Opinion Quarterly, 61(3), 452–463. https://doi.org/10.1086/297808',
    doiOrUrl: 'https://doi.org/10.1086/297808',
    category: 'communication-theory',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'تجميع لدراسات الاستبيان يجد علاقة ذات دلالة لكنها صغيرة جداً بين التأييد المُدرَك والاستعداد للتحدث.',
      en: 'Pooling survey studies, finds a statistically significant but very small relationship between perceived support and willingness to speak.',
    },
    researchUseNote: {
      ar: 'استشهد به عند مناقشة حجم الأثر وحدود قياس النوايا بدل السلوك.',
      en: 'Cite when discussing effect size and the limits of measuring intentions instead of behaviour.',
    },
    verify: {
      ar: 'يذكر سجل Crossref الصفحة الأولى فقط (452)؛ تأكد من صفحة النهاية (463).',
      en: 'The Crossref record lists only the first page (452); confirm the end page (463).',
    },
  },
  {
    id: 'hayes-2005',
    citationNumber: 10,
    authors: 'Hayes, A. F., Glynn, C. J., & Shanahan, J.',
    year: 2005,
    title:
      'Willingness to Self-Censor: A Construct and Measurement Tool for Public Opinion Research',
    journalOrPublisher:
      'International Journal of Public Opinion Research, 17(3), 298–323',
    apaCitation:
      'Hayes, A. F., Glynn, C. J., & Shanahan, J. (2005). Willingness to self-censor: A construct and measurement tool for public opinion research. International Journal of Public Opinion Research, 17(3), 298–323. https://doi.org/10.1093/ijpor/edh073',
    doiOrUrl: 'https://doi.org/10.1093/ijpor/edh073',
    category: 'communication-theory',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'يقترح مقياساً للاستعداد للرقابة الذاتية بوصفه فرقاً فردياً: الناس لا يتساوون في حساسيتهم لمناخ الرأي.',
      en: 'Proposes a scale for willingness to self-censor as an individual difference: people are not equally sensitive to the opinion climate.',
    },
    researchUseNote: {
      ar: 'أداة قياس جاهزة لاستبيان الرسالة؛ يقابلها في المختبر تفاوت عتبات الأفراد.',
      en: 'A ready instrument for a thesis survey; the lab mirrors it by giving each agent a different threshold.',
    },
  },
  {
    id: 'hampton-2014',
    citationNumber: 11,
    authors:
      'Hampton, K., Rainie, L., Lu, W., Dwyer, M., Shin, I., & Purcell, K.',
    year: 2014,
    title: 'Social Media and the “Spiral of Silence”',
    journalOrPublisher: 'Pew Research Center',
    apaCitation:
      'Hampton, K., Rainie, L., Lu, W., Dwyer, M., Shin, I., & Purcell, K. (2014). Social media and the “spiral of silence”. Pew Research Center.',
    category: 'digital-public-opinion',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'في استبيان أمريكي حول قضية سنودن، كان الناس أقل استعداداً لمناقشتها على وسائل التواصل منها وجهاً لوجه، وأكثر استعداداً حين ظنّوا أن جمهورهم يوافقهم.',
      en: 'In a US survey on the Snowden story, people were less willing to discuss it on social media than in person, and more willing when they thought their audience agreed.',
    },
    researchUseNote: {
      ar: 'نموذج لتصميم استبيان يقارن بين سياقات التعبير حول قضية واحدة.',
      en: 'A template for a survey that compares expression settings on one issue.',
    },
    verify: {
      ar: 'تقرير بلا DOI: تأكد من ترتيب المؤلفين والرابط على موقع Pew.',
      en: 'Report without a DOI: confirm the author order and add the URL from the Pew website.',
    },
  },
  {
    id: 'sohn-geidner-2016',
    citationNumber: 12,
    authors: 'Sohn, D., & Geidner, N.',
    year: 2016,
    title:
      'Collective Dynamics of the Spiral of Silence: The Role of Ego-Network Size',
    journalOrPublisher:
      'International Journal of Public Opinion Research, 28(1), 25–45',
    apaCitation:
      'Sohn, D., & Geidner, N. (2016). Collective dynamics of the spiral of silence: The role of ego-network size. International Journal of Public Opinion Research, 28(1), 25–45. https://doi.org/10.1093/ijpor/edv005',
    doiOrUrl: 'https://doi.org/10.1093/ijpor/edv005',
    category: 'network-math',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'يستخدم المحاكاة لدراسة نشوء اللولب من التفاعلات المحلية، ودور حجم الشبكة الشخصية فيه.',
      en: 'Uses simulation to study how the spiral arises from local interaction, and the part played by the size of personal networks.',
    },
    researchUseNote: {
      ar: 'سابقة منهجية لمختبر هذا الفصل: نمذجة قائمة على الوكلاء.',
      en: 'A methodological precedent for this chapter’s lab: agent-based modelling.',
    },
  },
  {
    id: 'matthes-2018',
    citationNumber: 13,
    authors: 'Matthes, J., Knoll, J., & von Sikorski, C.',
    year: 2018,
    title:
      'The “Spiral of Silence” Revisited: A Meta-Analysis on the Relationship Between Perceptions of Opinion Support and Political Opinion Expression',
    journalOrPublisher: 'Communication Research, 45(1), 3–33',
    apaCitation:
      'Matthes, J., Knoll, J., & von Sikorski, C. (2018). The “spiral of silence” revisited: A meta-analysis on the relationship between perceptions of opinion support and political opinion expression. Communication Research, 45(1), 3–33. https://doi.org/10.1177/0093650217745429',
    doiOrUrl: 'https://doi.org/10.1177/0093650217745429',
    category: 'communication-theory',
    phenomena: ['spiral-of-silence'],
    keyFinding: {
      ar: 'عبر 66 دراسة وأكثر من 27,000 مشارك: علاقة موجبة صغيرة (r = .10)، لا تضعف على الإنترنت، وأكبرها (r = .34) عند الحديث مع الأهل والأصدقاء والجيران عن قضايا تمس حياتهم مباشرة.',
      en: 'Across 66 studies and over 27,000 participants: a small positive relationship (r = .10), no weaker online, and largest (r = .34) when people talk to family, friends and neighbours about obtrusive issues.',
    },
    researchUseNote: {
      ar: 'المرجع الأهم اليوم لتبرير حجم العينة وتوقع حجم أثر واقعي.',
      en: 'Today’s key source for justifying sample size and expecting a realistic effect.',
    },
  },
  {
    id: 'ross-2019',
    citationNumber: 14,
    authors:
      'Ross, B., Pilz, L., Cabrera, B., Brachten, F., Neubaum, G., & Stieglitz, S.',
    year: 2019,
    title:
      'Are Social Bots a Real Threat? An Agent-Based Model of the Spiral of Silence to Analyse the Impact of Manipulative Actors in Social Networks',
    journalOrPublisher:
      'European Journal of Information Systems, 28(4), 394–412',
    apaCitation:
      'Ross, B., Pilz, L., Cabrera, B., Brachten, F., Neubaum, G., & Stieglitz, S. (2019). Are social bots a real threat? An agent-based model of the spiral of silence to analyse the impact of manipulative actors in social networks. European Journal of Information Systems, 28(4), 394–412. https://doi.org/10.1080/0960085X.2018.1560920',
    doiOrUrl: 'https://doi.org/10.1080/0960085X.2018.1560920',
    category: 'network-math',
    phenomena: ['spiral-of-silence', 'majority-illusion'],
    keyFinding: {
      ar: 'نموذج وكلاء يُظهر أن نسبة صغيرة من الحسابات الآلية قد تكفي في بعض الظروف لقلب مناخ الرأي الظاهر.',
      en: 'An agent-based model in which a small share of bots can, under some conditions, be enough to tip the visible opinion climate.',
    },
    researchUseNote: {
      ar: 'يصل بين وهم الأغلبية (من يظهر) ولولب الصمت (من يصمت بعد ذلك).',
      en: 'Links the Majority Illusion (who is visible) to the Spiral of Silence (who then goes quiet).',
    },
  },
  {
    id: 'hasher-1977',
    citationNumber: 15,
    authors: 'Hasher, L., Goldstein, D., & Toppino, T.',
    year: 1977,
    title: 'Frequency and the Conference of Referential Validity',
    journalOrPublisher:
      'Journal of Verbal Learning and Verbal Behavior, 16(1), 107–112',
    apaCitation:
      'Hasher, L., Goldstein, D., & Toppino, T. (1977). Frequency and the conference of referential validity. Journal of Verbal Learning and Verbal Behavior, 16(1), 107–112. https://doi.org/10.1016/S0022-5371(77)80012-1',
    doiOrUrl: 'https://doi.org/10.1016/S0022-5371(77)80012-1',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'الدراسة المؤسِّسة: ارتفع تقدير صدق العبارات المكررة عبر الجلسات، صحيحةً كانت أم خاطئة، بينما بقي تقدير العبارات غير المكررة ثابتاً.',
      en: 'The founding study: rated validity rose across sessions for repeated statements, true or false, while ratings of non-repeated ones did not.',
    },
    researchUseNote: {
      ar: 'التصميم الأصلي الذي يعيد المختبر بناءه مختصراً: تعرّض، ثم حكم، ومقارنة مكرر بجديد.',
      en: 'The original design the lab rebuilds in miniature: exposure, then judgement, comparing repeated with new.',
    },
  },
  {
    id: 'reber-schwarz-1999',
    citationNumber: 16,
    authors: 'Reber, R., & Schwarz, N.',
    year: 1999,
    title: 'Effects of Perceptual Fluency on Judgments of Truth',
    journalOrPublisher: 'Consciousness and Cognition, 8(3), 338–342',
    apaCitation:
      'Reber, R., & Schwarz, N. (1999). Effects of perceptual fluency on judgments of truth. Consciousness and Cognition, 8(3), 338–342. https://doi.org/10.1006/ccog.1999.0386',
    doiOrUrl: 'https://doi.org/10.1006/ccog.1999.0386',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'العبارات الأسهل قراءةً بصرياً حُكم عليها بأنها صحيحة أكثر من العبارات الأصعب، دون أي تكرار.',
      en: 'Statements that were visually easier to read were judged true more often than harder ones, with no repetition involved.',
    },
    researchUseNote: {
      ar: 'دليل على أن «سلاسة المعالجة» هي الآلية، لا التكرار في ذاته.',
      en: 'Evidence that processing fluency is the mechanism, not repetition as such.',
    },
  },
  {
    id: 'dechene-2010',
    citationNumber: 17,
    authors: 'Dechêne, A., Stahl, C., Hansen, J., & Wänke, M.',
    year: 2010,
    title: 'The Truth About the Truth: A Meta-Analytic Review of the Truth Effect',
    journalOrPublisher:
      'Personality and Social Psychology Review, 14(2), 238–257',
    apaCitation:
      'Dechêne, A., Stahl, C., Hansen, J., & Wänke, M. (2010). The truth about the truth: A meta-analytic review of the truth effect. Personality and Social Psychology Review, 14(2), 238–257. https://doi.org/10.1177/1088868309352251',
    doiOrUrl: 'https://doi.org/10.1177/1088868309352251',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'تحليل بعدي لـ 51 دراسة يؤكد الأثر، ويبيّن أن المقارنة بين المكرر والجديد تعطي أثراً أكبر من المقارنة بين اللقاء الأول والثاني.',
      en: 'A meta-analysis of 51 studies confirms the effect and shows that repeated-versus-new comparisons yield larger effects than first-versus-second encounter.',
    },
    researchUseNote: {
      ar: 'يحسم قراراً منهجياً: هل تقارن بين العبارات أم داخلها؟',
      en: 'Settles a design decision: compare between items or within items?',
    },
  },
  {
    id: 'fazio-2015',
    citationNumber: 18,
    authors: 'Fazio, L. K., Brashier, N. M., Payne, B. K., & Marsh, E. J.',
    year: 2015,
    title: 'Knowledge Does Not Protect Against Illusory Truth',
    journalOrPublisher:
      'Journal of Experimental Psychology: General, 144(5), 993–1002',
    apaCitation:
      'Fazio, L. K., Brashier, N. M., Payne, B. K., & Marsh, E. J. (2015). Knowledge does not protect against illusory truth. Journal of Experimental Psychology: General, 144(5), 993–1002. https://doi.org/10.1037/xge0000098',
    doiOrUrl: 'https://doi.org/10.1037/xge0000098',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'رفع التكرار تقدير الصدق حتى لعبارات تناقض ما يعرفه المشاركون: المعرفة المخزّنة لا تُستدعى دائماً.',
      en: 'Repetition raised truth ratings even for statements contradicting what participants knew: stored knowledge is not always consulted.',
    },
    researchUseNote: {
      ar: 'يصحّح الافتراض الشائع بأن التعليم وحده يحصّن الجمهور.',
      en: 'Corrects the common assumption that education alone protects audiences.',
    },
  },
  {
    id: 'pennycook-2018',
    citationNumber: 19,
    authors: 'Pennycook, G., Cannon, T. D., & Rand, D. G.',
    year: 2018,
    title: 'Prior Exposure Increases Perceived Accuracy of Fake News',
    journalOrPublisher:
      'Journal of Experimental Psychology: General, 147(12), 1865–1880',
    apaCitation:
      'Pennycook, G., Cannon, T. D., & Rand, D. G. (2018). Prior exposure increases perceived accuracy of fake news. Journal of Experimental Psychology: General, 147(12), 1865–1880. https://doi.org/10.1037/xge0000465',
    doiOrUrl: 'https://doi.org/10.1037/xge0000465',
    category: 'digital-public-opinion',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'تعرّض واحد لعنوان خبري زائف بصيغته على فيسبوك رفع دقته المُدرَكة لاحقاً، إلا إذا كان الادعاء غير معقول تماماً.',
      en: 'A single exposure to a fake headline in Facebook format raised its later perceived accuracy, unless the claim was wholly implausible.',
    },
    researchUseNote: {
      ar: 'ينقل الظاهرة من عبارات المعلومات العامة إلى الأخبار على المنصات.',
      en: 'Carries the effect from trivia statements to news on platforms.',
    },
  },
  {
    id: 'brashier-2020',
    citationNumber: 20,
    authors: 'Brashier, N. M., Eliseev, E. D., & Marsh, E. J.',
    year: 2020,
    title: 'An Initial Accuracy Focus Prevents Illusory Truth',
    journalOrPublisher: 'Cognition, 194, 104054',
    apaCitation:
      'Brashier, N. M., Eliseev, E. D., & Marsh, E. J. (2020). An initial accuracy focus prevents illusory truth. Cognition, 194, 104054. https://doi.org/10.1016/j.cognition.2019.104054',
    doiOrUrl: 'https://doi.org/10.1016/j.cognition.2019.104054',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'سؤال «هل هذا دقيق؟» عند القراءة الأولى حدّ من الأثر حين كان لدى القارئ معرفة يستند إليها.',
      en: 'Asking “is this accurate?” on first reading curbed the effect when readers had relevant knowledge to draw on.',
    },
    researchUseNote: {
      ar: 'أساس متغير «القارئ المتحقق» في المختبر، وأساس أي تدخل في التربية الإعلامية.',
      en: 'Grounds the “readers who check” slider in the lab, and any media-literacy intervention.',
    },
  },
  {
    id: 'hassan-barber-2021',
    citationNumber: 21,
    authors: 'Hassan, A., & Barber, S. J.',
    year: 2021,
    title: 'The Effects of Repetition Frequency on the Illusory Truth Effect',
    journalOrPublisher:
      'Cognitive Research: Principles and Implications, 6(1), 38',
    apaCitation:
      'Hassan, A., & Barber, S. J. (2021). The effects of repetition frequency on the illusory truth effect. Cognitive Research: Principles and Implications, 6(1), 38. https://doi.org/10.1186/s41235-021-00301-5',
    doiOrUrl: 'https://doi.org/10.1186/s41235-021-00301-5',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'مع التكرار حتى 27 مرة، يستمر الصدق المُدرَك في الارتفاع لكن بشكل لوغاريتمي: القفزة الكبرى في اللقاء الثاني.',
      en: 'With up to 27 repetitions, perceived truth keeps rising but logarithmically: the largest jump comes at the second encounter.',
    },
    researchUseNote: {
      ar: 'مصدر شكل منحنى التكرار المستخدم في المختبر.',
      en: 'Source of the repetition curve’s shape in the lab.',
    },
  },
  {
    id: 'henderson-2021',
    citationNumber: 22,
    authors: 'Henderson, E. L., Simons, D. J., & Barr, D. J.',
    year: 2021,
    title:
      'The Trajectory of Truth: A Longitudinal Study of the Illusory Truth Effect',
    journalOrPublisher: 'Journal of Cognition, 4(1), 29',
    apaCitation:
      'Henderson, E. L., Simons, D. J., & Barr, D. J. (2021). The trajectory of truth: A longitudinal study of the illusory truth effect. Journal of Cognition, 4(1), 29. https://doi.org/10.5334/joc.161',
    doiOrUrl: 'https://doi.org/10.5334/joc.161',
    category: 'cognition',
    phenomena: ['illusory-truth'],
    keyFinding: {
      ar: 'تتبّع الأثر من الحكم الفوري إلى شهر كامل، ووجد أنه يتضاءل مع الزمن.',
      en: 'Tracked the effect from immediate judgement to one month and found that it shrinks over time.',
    },
    researchUseNote: {
      ar: 'أساس متغير «الأيام الفاصلة»، ونموذج لدراسة مسجّلة مسبقاً.',
      en: 'Grounds the delay slider, and a model of a preregistered study.',
    },
  },
  {
    id: 'white-1950',
    citationNumber: 23,
    authors: 'White, D. M.',
    year: 1950,
    title: 'The “Gate Keeper”: A Case Study in the Selection of News',
    journalOrPublisher: 'Journalism Quarterly, 27(4), 383–390',
    apaCitation:
      'White, D. M. (1950). The “gate keeper”: A case study in the selection of news. Journalism Quarterly, 27(4), 383–390. https://doi.org/10.1177/107769905002700403',
    doiOrUrl: 'https://doi.org/10.1177/107769905002700403',
    category: 'communication-theory',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'صنّف ما قبله محرر برقيات واحد وما رفضه خلال سبعة أيام، وحلّل أسبابه المكتوبة لاختيار الأخبار.',
      en: 'Classified what one wire editor used and rejected over seven days, and analysed his written reasons for the choices.',
    },
    researchUseNote: {
      ar: 'نقطة البداية لمقارنة «البوّاب البشري» بالبوّاب الخوارزمي، ونموذج لمنهج مقارنة المنشور بالمرفوض.',
      en: 'Starting point for comparing the human gatekeeper with the algorithmic one, and a model for comparing the shown with the discarded.',
    },
  },
  {
    id: 'mccombs-shaw-1972',
    citationNumber: 24,
    authors: 'McCombs, M. E., & Shaw, D. L.',
    year: 1972,
    title: 'The Agenda-Setting Function of Mass Media',
    journalOrPublisher: 'Public Opinion Quarterly, 36(2), 176–187',
    apaCitation:
      'McCombs, M. E., & Shaw, D. L. (1972). The agenda-setting function of mass media. Public Opinion Quarterly, 36(2), 176–187. https://doi.org/10.1086/267990',
    doiOrUrl: 'https://doi.org/10.1086/267990',
    category: 'communication-theory',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'ارتباط قوي بين القضايا التي أبرزتها وسائل الإعلام والقضايا التي رآها الناخبون مهمة.',
      en: 'A strong correspondence between the issues media emphasised and the issues voters considered important.',
    },
    researchUseNote: {
      ar: 'إطار لسؤال: من يضع الأجندة حين يكون الترتيب آلياً؟',
      en: 'Frames the question: who sets the agenda when ranking is automated?',
    },
    verify: {
      ar: 'يذكر سجل Crossref الصفحة الأولى فقط (176)؛ تأكد من صفحة النهاية (187).',
      en: 'The Crossref record lists only the first page (176); confirm the end page (187).',
    },
  },
  {
    id: 'pariser-2011',
    citationNumber: 25,
    authors: 'Pariser, E.',
    year: 2011,
    title: 'The Filter Bubble: What the Internet Is Hiding from You',
    journalOrPublisher: 'Penguin Press',
    apaCitation:
      'Pariser, E. (2011). The filter bubble: What the Internet is hiding from you. Penguin Press.',
    category: 'digital-public-opinion',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'صاغ استعارة «فقاعة الترشيح»: تخصيص غير مرئي يقلّص ما يصادفه كل مستخدم.',
      en: 'Coined the “filter bubble”: invisible personalisation that narrows what each user encounters.',
    },
    researchUseNote: {
      ar: 'اقرأه بوصفه أطروحة نقدية مؤثرة لا نتيجة تجريبية، وقابله بالدراسات اللاحقة.',
      en: 'Read as an influential critical argument, not an empirical finding, and set it against later studies.',
    },
    verify: {
      ar: 'كتاب بلا DOI: تأكد من العنوان الفرعي، فهو يختلف بين الطبعات.',
      en: 'Book without a DOI: check the subtitle, which differs between editions.',
    },
  },
  {
    id: 'gillespie-2014',
    citationNumber: 26,
    authors: 'Gillespie, T.',
    year: 2014,
    title: 'The Relevance of Algorithms',
    journalOrPublisher:
      'In T. Gillespie, P. J. Boczkowski, & K. A. Foot (Eds.), Media Technologies (pp. 167–194). MIT Press',
    apaCitation:
      'Gillespie, T. (2014). The relevance of algorithms. In T. Gillespie, P. J. Boczkowski, & K. A. Foot (Eds.), Media technologies: Essays on communication, materiality, and society (pp. 167–194). MIT Press. https://doi.org/10.7551/mitpress/9780262525374.003.0009',
    doiOrUrl: 'https://doi.org/10.7551/mitpress/9780262525374.003.0009',
    category: 'communication-theory',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'يحلل الخوارزميات بوصفها منطقاً معرفياً يقرّر ما هو ذو صلة، لا أداة تقنية محايدة.',
      en: 'Analyses algorithms as a knowledge logic that decides what is relevant, not as a neutral technical tool.',
    },
    researchUseNote: {
      ar: 'يمنحك لغة اتصالية لوصف الخوارزمية بدل اللغة الهندسية.',
      en: 'Gives you a communication vocabulary for the algorithm instead of an engineering one.',
    },
  },
  {
    id: 'bakshy-2015',
    citationNumber: 27,
    authors: 'Bakshy, E., Messing, S., & Adamic, L. A.',
    year: 2015,
    title: 'Exposure to Ideologically Diverse News and Opinion on Facebook',
    journalOrPublisher: 'Science, 348(6239), 1130–1132',
    apaCitation:
      'Bakshy, E., Messing, S., & Adamic, L. A. (2015). Exposure to ideologically diverse news and opinion on Facebook. Science, 348(6239), 1130–1132. https://doi.org/10.1126/science.aaa1160',
    doiOrUrl: 'https://doi.org/10.1126/science.aaa1160',
    category: 'digital-public-opinion',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'قلّل الترتيب الخوارزمي المحتوى المخالف أيديولوجياً، لكن اختيارات المستخدمين أنفسهم كان لها أثر أكبر.',
      en: 'Algorithmic ranking reduced ideologically cross-cutting content, but users’ own choices mattered more.',
    },
    researchUseNote: {
      ar: 'يفصل بين ثلاث طبقات: ما يشاركه الأصدقاء، وما يُعرض، وما يُنقر. ولاحظ أن الباحثين من فيسبوك.',
      en: 'Separates three layers: what friends share, what is shown, what is clicked. Note that the authors worked at Facebook.',
    },
  },
  {
    id: 'thorson-wells-2016',
    citationNumber: 28,
    authors: 'Thorson, K., & Wells, C.',
    year: 2016,
    title: 'Curated Flows: A Framework for Mapping Media Exposure in the Digital Age',
    journalOrPublisher: 'Communication Theory, 26(3), 309–328',
    apaCitation:
      'Thorson, K., & Wells, C. (2016). Curated flows: A framework for mapping media exposure in the digital age. Communication Theory, 26(3), 309–328. https://doi.org/10.1111/comt.12087',
    doiOrUrl: 'https://doi.org/10.1111/comt.12087',
    category: 'communication-theory',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'إطار «التدفقات المنتقاة»: يتشكل تعرّض الفرد من عدة منتقين معاً، منهم الصحفيون والأصدقاء والمعلنون والخوارزمية والفرد نفسه.',
      en: 'The “curated flows” framework: exposure is shaped by several curators at once, among them journalists, friends, advertisers, algorithms and the person themselves.',
    },
    researchUseNote: {
      ar: 'إطار نظري جاهز لفصل نظري لا يختزل التعرّض في الخوارزمية وحدها.',
      en: 'A ready framework for a theory chapter that does not reduce exposure to the algorithm alone.',
    },
  },
  {
    id: 'brady-2017',
    citationNumber: 29,
    authors:
      'Brady, W. J., Wills, J. A., Jost, J. T., Tucker, J. A., & Van Bavel, J. J.',
    year: 2017,
    title:
      'Emotion Shapes the Diffusion of Moralized Content in Social Networks',
    journalOrPublisher:
      'Proceedings of the National Academy of Sciences, 114(28), 7313–7318',
    apaCitation:
      'Brady, W. J., Wills, J. A., Jost, J. T., Tucker, J. A., & Van Bavel, J. J. (2017). Emotion shapes the diffusion of moralized content in social networks. Proceedings of the National Academy of Sciences, 114(28), 7313–7318. https://doi.org/10.1073/pnas.1618923114',
    doiOrUrl: 'https://doi.org/10.1073/pnas.1618923114',
    category: 'digital-public-opinion',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'اقترنت اللغة الأخلاقية الانفعالية بانتشار أوسع للرسائل السياسية، داخل الجماعة الأيديولوجية أكثر من خارجها.',
      en: 'Moral-emotional language was associated with wider diffusion of political messages, more within ideological groups than between them.',
    },
    researchUseNote: {
      ar: 'أساس متغير «جاذبية النبرة الحادة» في المختبر.',
      en: 'Grounds the “pull of heated tone” slider in the lab.',
    },
  },
  {
    id: 'huszar-2022',
    citationNumber: 30,
    authors:
      'Huszár, F., Ktena, S. I., O’Brien, C., Belli, L., Schlaikjer, A., & Hardt, M.',
    year: 2022,
    title: 'Algorithmic Amplification of Politics on Twitter',
    journalOrPublisher:
      'Proceedings of the National Academy of Sciences, 119(1), e2025334119',
    apaCitation:
      'Huszár, F., Ktena, S. I., O’Brien, C., Belli, L., Schlaikjer, A., & Hardt, M. (2022). Algorithmic amplification of politics on Twitter. Proceedings of the National Academy of Sciences, 119(1), e2025334119. https://doi.org/10.1073/pnas.2025334119',
    doiOrUrl: 'https://doi.org/10.1073/pnas.2025334119',
    category: 'digital-public-opinion',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'تجربة على ملايين المستخدمين في سبع دول: في ست منها تلقّى اليمين السياسي السائد تضخيماً خوارزمياً أعلى من اليسار السائد.',
      en: 'An experiment on millions of users across seven countries: in six of them the mainstream political right received higher algorithmic amplification than the mainstream left.',
    },
    researchUseNote: {
      ar: 'نموذج لتعريف «التضخيم» إجرائياً: نسبة الوصول في الخلاصة المرتبة إلى الوصول في خلاصة مرجعية.',
      en: 'A model for operationalising “amplification” as reach in the ranked feed relative to a baseline feed.',
    },
  },
  {
    id: 'guess-2023',
    citationNumber: 31,
    authors: 'Guess, A. M., Malhotra, N., Pan, J., Barberá, P., et al.',
    year: 2023,
    title:
      'How Do Social Media Feed Algorithms Affect Attitudes and Behavior in an Election Campaign?',
    journalOrPublisher: 'Science, 381(6656), 398–404',
    apaCitation:
      'Guess, A. M., Malhotra, N., Pan, J., Barberá, P., Allcott, H., Brown, T., Crespo-Tenorio, A., Dimmery, D., Freelon, D., Gentzkow, M., González-Bailón, S., Kennedy, E., Kim, Y. M., Lazer, D., Moehler, D., Nyhan, B., Rivera, C. V., Settle, J., Thomas, D. R., . . . Tucker, J. A. (2023). How do social media feed algorithms affect attitudes and behavior in an election campaign? Science, 381(6656), 398–404. https://doi.org/10.1126/science.abp9364',
    doiOrUrl: 'https://doi.org/10.1126/science.abp9364',
    category: 'digital-public-opinion',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'استبدال الخلاصة الخوارزمية بأخرى زمنية غيّر ما رآه المستخدمون بوضوح، لكنه لم يغيّر الاستقطاب أو المواقف خلال ثلاثة أشهر.',
      en: 'Replacing the algorithmic feed with a chronological one clearly changed what users saw, but not polarization or attitudes over three months.',
    },
    researchUseNote: {
      ar: 'أهم ضابط في هذا الفصل: تغيّر التعرّض لا يعني تلقائياً تغيّر الرأي.',
      en: 'This chapter’s most important check: a change in exposure is not automatically a change in opinion.',
    },
  },
  {
    id: 'milli-2025',
    citationNumber: 32,
    authors:
      'Milli, S., Carroll, M., Wang, Y., Pandey, S., Zhao, S., & Dragan, A. D.',
    year: 2025,
    title:
      'Engagement, User Satisfaction, and the Amplification of Divisive Content on Social Media',
    journalOrPublisher: 'PNAS Nexus, 4(3), pgaf062',
    apaCitation:
      'Milli, S., Carroll, M., Wang, Y., Pandey, S., Zhao, S., & Dragan, A. D. (2025). Engagement, user satisfaction, and the amplification of divisive content on social media. PNAS Nexus, 4(3), pgaf062. https://doi.org/10.1093/pnasnexus/pgaf062',
    doiOrUrl: 'https://doi.org/10.1093/pnasnexus/pgaf062',
    category: 'digital-public-opinion',
    phenomena: ['algorithmic-curation'],
    keyFinding: {
      ar: 'مقارنةً بخلاصة زمنية، ضخّم ترتيب تويتر القائم على التفاعل المحتوى المشحون انفعالياً والمعادي للجماعة الأخرى، دون أن يفضّل المستخدمون المنشورات السياسية التي اختارها.',
      en: 'Relative to a chronological baseline, Twitter’s engagement ranking amplified emotionally charged, out-group hostile content, and users did not prefer the political posts it selected.',
    },
    researchUseNote: {
      ar: 'أقرب دراسة ميدانية إلى تصميم المختبر: خلاصتان، ومصدر واحد للمنشورات.',
      en: 'The field study closest to the lab’s design: two feeds, one pool of posts.',
    },
  },
];
