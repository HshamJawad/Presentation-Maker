/* Phase 1 baseline: original application JavaScript, intentionally kept intact. */

const originalSlides=[{"sec": "الافتتاح", "title": "حساب التكاليف", "kind": "cover", "lead": "من فهم عناصر التكلفة إلى حساب تكلفة الوحدة واتخاذ قرارات أفضل في المشروع.", "tag": "حَسِّن مشروعك SIYB · عرض تعليمي تفاعلي"}, {"sec": "الافتتاح", "title": "خريطة الرحلة التدريبية", "kind": "cards", "cards": [["01", "اعرف تكاليفك", "المفهوم، الأنواع، الإهلاك، والفوائد"], ["02", "المشاريع متعددة المنتجات", "تكلفة المواد والعمالة والتكاليف غير المباشرة"], ["03", "المشاريع ذات المنتج الواحد", "التكاليف الشهرية وعدد الوحدات وتكلفة الوحدة"], ["04", "البيع بالمفرد والجملة", "المخزون ونسبة التحميل وتكلفة المنتج"]]}, {"sec": "الافتتاح", "title": "أهداف الورشة التدريبية", "kind": "bullets", "bullets": ["التمييز بين مختلف أنواع التكاليف في المشاريع.", "استخدام المعلومات الواردة في السجلات المالية لحساب تكاليف السلع أو الخدمات.", "استخدام استمارة حساب تكلفة المنتج لحساب تكلفة سلعة أو خدمة محددة."], "activity": "سؤال افتتاحي: ما القرار الذي يصعب اتخاذه عندما لا تعرف التكلفة الحقيقية لمنتجك؟"}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "ما السعر الصحيح؟", "kind": "cards", "cards": [["01", "تكلفة الإنتاج", "يراعي تكلفة إنتاج السلعة أو تقديم الخدمة"], ["02", "أسعار المنافسين", "يراعي الأسعار السائدة في السوق"], ["03", "استعداد الزبائن", "يراعي ما يستعد الزبائن لدفعه"], ["04", "تحقيق الربح", "يساعد على استمرار المشروع"]], "formula": "السعر الجيد يوازن بين التكلفة والسوق وقدرة الزبون على الدفع."}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "ما المقصود بحساب التكاليف؟", "kind": "cards", "cards": [["A", "تصنيع السلعة وبيعها", "كل ما يدخل في تصنيع السلعة وتجهيزها وبيعها."], ["B", "تقديم الخدمة", "كل ما يدخل في تقديم الخدمة من موارد وعمل وتجهيزات."]], "formula": "حساب كل ما يدخل في تصنيع السلعة وبيعها أو تقديم الخدمة."}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "ما التكاليف الموجودة في المشروع؟", "kind": "cards", "cards": [["01", "المواد", "مواد خام ومستلزمات"], ["02", "الرواتب والأجور", "أجور العاملين"], ["03", "التجهيزات", "معدات وأدوات"], ["04", "الخدمات", "الكهرباء والماء والهاتف"], ["05", "النقل", "نقل وتوصيل"], ["06", "الإيجار والتمويل", "الإيجار وفوائد القروض"]], "activity": "نشاط: اذكر تكلفة واحدة في مشروعك، ثم حدّد المجموعة التي تنتمي إليها."}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "تصنيف التكاليف وأنواعها", "kind": "cards", "cards": [["مباشرة", "التكاليف الإنتاجية", "ترتبط بإنتاج السلعة أو تقديم الخدمة."], ["غير مباشرة", "التكاليف غير الإنتاجية", "لا تُنسب بسهولة إلى منتج محدد؛ مثل المصروفات العامة والإهلاك."]], "note": "في حساب المنتجات المتعددة يميّز الدليل أيضاً بين المواد والعمالة المباشرة وغير المباشرة."}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "أربعة أنواع رئيسية للتكاليف", "kind": "cards", "cards": [["01", "تكاليف المواد", "المواد المرتبطة بإنتاج السلع أو تقديم الخدمات."], ["02", "تكاليف العمالة", "تكاليف العاملين في إنتاج السلع أو تقديم الخدمات."], ["03", "المصروفات العامة", "تكاليف لا ترتبط مباشرة بإنتاج سلعة أو خدمة بعينها."], ["04", "الإهلاك أو الاندثار", "استهلاك التجهيزات والأبنية المستخدمة في الإنتاج."]]}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "كيف نحسب الإهلاك أو الاندثار؟", "kind": "formula", "formula": "الإهلاك الدوري = تكلفة شراء العنصر ÷ العمر التشغيلي", "example": "مثال توضيحي: ماكينة تكلفتها 1,200 وعمرها التشغيلي 5 سنوات. الإهلاك السنوي = 240، والإهلاك الشهري = 20.", "note": "مصدر البيانات: سجل الموجودات الثابتة."}, {"sec": "القسم 1 · اعرف تكاليفك", "title": "كيف يحسّن حساب التكاليف مشروعك؟", "kind": "cards", "cards": [["01", "خفض وضبط التكاليف", "التعرف على مصادر الإنفاق وإمكانية ضبطها."], ["02", "تحديد الأسعار", "تسعير المنتجات والخدمات بصورة أفضل."], ["03", "اتخاذ قرارات أفضل", "الاعتماد على بيانات بدلاً من التخمين."], ["04", "التخطيط للمستقبل", "تقدير الاحتياجات والموارد."]]}, {"sec": "القسم 2 · منتجات متعددة", "title": "حساب تكلفة المنتجات المتعددة", "kind": "bullets", "bullets": ["تحديد التكاليف التي تدخل في حساب تكلفة الوحدة للمنتج.", "تحديد السجلات التي يتم الحصول منها على بيانات التكاليف.", "حساب تكلفة الوحدة للمنتج باستخدام الاستمارة المقترحة."], "activity": "مثال الدليل: دار الأزياء المهنية التي تنتج معطفاً واقياً من الغبار وسترات عمل."}, {"sec": "القسم 2 · منتجات متعددة", "title": "الخطوات الخمس لحساب تكلفة الوحدة", "kind": "steps", "steps": ["تكلفة المواد للوحدة", "تكلفة العمالة للوحدة", "مجموع التكلفة المباشرة للوحدة", "التكلفة غير المباشرة للوحدة", "مجموع التكلفة للوحدة"]}, {"sec": "القسم 2 · منتجات متعددة", "title": "سجلات بيانات التكاليف", "kind": "cards", "cards": [["01", "سجل تكاليف الإنتاج المباشرة الشهرية", "المواد المباشرة والعمالة المباشرة."], ["02", "سجل تكاليف الإنتاج غير المباشرة الشهرية", "المواد غير المباشرة والعمالة غير المباشرة."], ["03", "سجل الحسابات الأساسية وسجلات المخزون", "المصروفات العامة وبيانات المخزون."], ["04", "سجل الموجودات الثابتة", "تكاليف الإهلاك أو الاندثار."]]}, {"sec": "القسم 2 · منتجات متعددة", "title": "تمييز أنواع العمالة", "kind": "cards", "cards": [["01", "عمالة مباشرة", "تعمل في الإنتاج ويمكن تخصيص تكلفتها لمنتج محدد بسهولة."], ["02", "عمالة غير مباشرة", "تعمل في الإنتاج ويصعب تخصيص تكلفتها لمنتج محدد."], ["03", "إداريون", "لا علاقة مباشرة لهم بالإنتاج."]], "activity": "ناقش: كيف تصنّف راتب مشرف الإنتاج؟ ولماذا؟"}, {"sec": "القسم 2 · منتجات متعددة", "title": "حالة دار الأزياء المهنية", "kind": "table", "headers": ["البيان", "معطف واقٍ من الغبار", "سترات عمل"], "rows": [["المواد المباشرة", "3,040", "2,020"], ["العمالة المباشرة", "500", "200"], ["الإنتاج الشهري للمعطف", "100 وحدة", "—"], ["المواد غير المباشرة", "5", "مشتركة"], ["العمالة غير المباشرة", "950", "مشتركة"], ["المصروفات العامة", "1,070", "مشتركة"], ["الإهلاك الشهري", "113", "مشتركة"]], "note": "بيانات المثال كما وردت في دليل التدريب، أيلول 2017."}, {"sec": "القسم 2 · منتجات متعددة", "title": "1 | حساب تكلفة المواد للوحدة", "kind": "formula", "formula": "تكلفة المواد المباشرة للوحدة = 3,040 ÷ 100 = 30.40", "example": "نسبة تكلفة المواد غير المباشرة إلى إجمالي تكاليف المواد المباشرة = 5 ÷ 5,060 ≈ 0.001. تكلفة المواد غير المباشرة للوحدة = 30.40 × 0.001 ≈ 0.03.", "result": "مجموع تكلفة المواد للوحدة = 30.43"}, {"sec": "القسم 2 · منتجات متعددة", "title": "2 | حساب تكلفة العمالة للوحدة", "kind": "formula", "formula": "تكلفة العمالة المباشرة للوحدة = 500 ÷ 100 = 5.00", "example": "نسبة تكلفة العمالة غير المباشرة إلى إجمالي تكاليف العمالة المباشرة = 950 ÷ 700 ≈ 1.36. تكلفة العمالة غير المباشرة للوحدة = 5 × 1.36 = 6.79.", "result": "مجموع تكلفة العمالة للوحدة = 11.79"}, {"sec": "القسم 2 · منتجات متعددة", "title": "3 | مجموع التكلفة المباشرة للوحدة", "kind": "formula", "formula": "تكلفة المواد المباشرة للوحدة + تكلفة العمالة المباشرة وغير المباشرة للوحدة", "example": "30.43 + 11.79", "result": "مجموع التكلفة المباشرة للوحدة = 42.22"}, {"sec": "القسم 2 · منتجات متعددة", "title": "4 | حساب التكلفة غير المباشرة للوحدة", "kind": "formula", "formula": "مجموع التكاليف غير المباشرة الشهرية = 1,070 + 113 = 1,183", "example": "مجموع التكاليف المباشرة لكل المنتجات = 6,715. نسبة التكاليف غير المباشرة إلى التكاليف المباشرة = 1,183 ÷ 6,715 ≈ 0.18. التكلفة غير المباشرة للوحدة = 42.22 × 0.1762 ≈ 7.44.", "note": "القيمة غير المقربة للنسبة ≈ 0.1762، وتُعرض في الدليل مقربة إلى 0.18."}, {"sec": "القسم 2 · منتجات متعددة", "title": "5 | مجموع تكلفة الوحدة", "kind": "formula", "formula": "30.43 + 11.79 + 7.44 = 49.66", "result": "تكلفة المعطف الواحد في مثال الدليل = 49.66"}, {"sec": "القسم 3 · منتج واحد", "title": "المشاريع التصنيعية والخدمية ذات المنتج الواحد", "kind": "bullets", "bullets": ["تحديد التكاليف التي تدخل في حساب تكلفة المنتج.", "تحديد السجلات التي يتم الحصول منها على بيانات التكاليف.", "حساب تكلفة الوحدة للمنتج باستخدام الاستمارة المقترحة."], "activity": "مثال الدليل: كرسي مريح."}, {"sec": "القسم 3 · منتج واحد", "title": "الخطوات الثلاث لحساب التكاليف", "kind": "steps", "steps": ["حساب مجموع التكاليف الشهرية", "حساب عدد المنتجات (السلع أو الخدمات) المنتجة شهرياً", "حساب تكلفة الوحدة للمنتج"]}, {"sec": "القسم 3 · منتج واحد", "title": "استمارة حساب تكلفة الوحدة للمنتج", "kind": "formula", "formula": "التكلفة الإجمالية الشهرية = المواد المباشرة + العمالة المباشرة + المصروفات العامة + الإهلاك", "example": "تكلفة الوحدة للمنتج = التكلفة الإجمالية الشهرية ÷ عدد المنتجات المصنعة خلال الشهر."}, {"sec": "القسم 3 · منتج واحد", "title": "سجلات بيانات التكاليف", "kind": "cards", "cards": [["01", "سجل تكاليف المواد المباشرة الشهرية", "تفاصيل المواد وتكلفتها."], ["02", "سجل تكاليف العمالة الشهرية", "الراتب الأساسي والضمان الاجتماعي وتوزيع العمل."], ["03", "سجل الحسابات الأساسية وسجلات المخزون", "المصروفات العامة وحركة الحسابات."], ["04", "سجل الموجودات الثابتة", "قيمة الموجودات والإهلاك."]]}, {"sec": "القسم 3 · منتج واحد", "title": "حالة تطبيقية | الكرسي المريح", "kind": "table", "headers": ["بند التكلفة", "القيمة"], "rows": [["تكاليف المواد المباشرة الشهرية", "958"], ["تكاليف العمالة المباشرة الشهرية", "2,000"], ["المصروفات العامة الشهرية", "1,500"], ["تكاليف الإهلاك أو الاندثار الشهرية", "88"], ["التكلفة الإجمالية الشهرية", "4,546"], ["عدد الكراسي المصنعة", "120"], ["تكلفة الكرسي الواحد", "37.88"]]}, {"sec": "القسم 3 · منتج واحد", "title": "كيف نحسب عدد المنتجات المنتجة شهرياً؟", "kind": "cards", "cards": [["الحالة الأولى", "تبيع كل ما تصنعه أو تقدم خدمات", "عدد المنتجات المصنعة خلال الشهر = عدد المنتجات المباعة خلال الشهر."], ["الحالة الثانية", "تنتج وتخزّن وتبيع", "عدد المنتجات المصنعة = المبيعات + مخزون نهاية الشهر − مخزون بداية الشهر."]], "example": "مثال الدليل: مجموع المبيعات الشهرية 5,400 ÷ سعر بيع الكرسي 45 = 120 كرسياً."}, {"sec": "القسم 3 · منتج واحد", "title": "حساب تكلفة الوحدة | الكرسي المريح", "kind": "formula", "formula": "4,546 ÷ 120 = 37.88", "result": "تكلفة الوحدة لصنع الكرسي = 37.88"}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "حساب التكاليف في مشاريع البيع بالمفرد والجملة", "kind": "bullets", "bullets": ["تحديد التكاليف التي تدخل في حساب التكلفة الإجمالية للوحدة.", "تحديد السجلات التي يتم الحصول منها على بيانات التكاليف.", "حساب التكلفة الإجمالية للوحدة باستخدام الاستمارة المقترحة."], "activity": "مدة الجلسة في الدليل: 90 دقيقة."}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "تصنيف التكاليف في مشاريع البيع", "kind": "cards", "cards": [["مباشرة", "تكاليف مباشرة", "تكاليف المواد المباشرة وتكاليف العمالة المباشرة."], ["غير مباشرة", "تكاليف غير مباشرة", "المصروفات العامة وتكاليف الإهلاك أو الاندثار."]]}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "من أين نحصل على بيانات التكاليف؟", "kind": "cards", "cards": [["01", "فواتير الشراء وسجلات المخزون", "تكلفة المواد المباشرة للمنتج."], ["02", "سجل الحسابات الأساسية", "تكاليف المواد المشتراة خلال الشهر والمصروفات العامة."], ["03", "سجل الموجودات الثابتة", "تكاليف الإهلاك أو الاندثار الشهرية."]]}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "حساب تكلفة المواد المباشرة الشهرية", "kind": "cards", "cards": [["مع وجود سجل مخزون", "المواد الخارجة من المخزون", "مجموع قيمة المخزون الخارج خلال الشهر."], ["من دون سجل مخزون", "معادلة المخزون", "مخزون المواد أول الشهر + المشتريات خلال الشهر − مخزون المواد نهاية الشهر."]], "example": "مثال الدليل: 2,500 + 10,000 − 2,000 = 10,500."}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "حساب التكاليف غير المباشرة الشهرية", "kind": "formula", "formula": "المصروفات العامة + الإهلاك الشهري = التكاليف غير المباشرة الشهرية", "example": "2,000 + 53 = 2,053", "result": "مجموع التكاليف غير المباشرة الشهرية = 2,053"}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "نسبة تحميل التكاليف غير المباشرة", "kind": "formula", "formula": "نسبة التحميل = (التكاليف غير المباشرة الشهرية ÷ تكاليف المواد المباشرة الشهرية) × 100%", "example": "2,053 ÷ 10,500 × 100 = 19.55%", "result": "نسبة تحميل التكاليف غير المباشرة = 19.55%"}, {"sec": "القسم 4 · البيع بالمفرد والجملة", "title": "حساب تكلفة المنتج | فول مدمس 450 غم", "kind": "formula", "formula": "التكلفة غير المباشرة للوحدة = 0.75 × 19.55% ≈ 0.15", "example": "تكلفة المواد المباشرة للوحدة (أ) = 0.75. التكلفة غير المباشرة للوحدة (ب) = 0.15.", "result": "التكلفة الإجمالية للوحدة = أ + ب = 0.90"}, {"sec": "تطبيق تفاعلي", "title": "حاسبة تكلفة الوحدة", "kind": "calculator", "formula": "التكلفة غير المباشرة = تكلفة المواد المباشرة × نسبة التحميل ÷ 100", "note": "أدخل تكلفة المواد المباشرة للوحدة ونسبة التحميل، ثم احسب التكلفة الإجمالية."}, {"sec": "تطبيق تفاعلي", "title": "تمرين الدليل | أكمل تكلفة المنتجات", "kind": "exercise", "rows": [["فول مدمس (علبة 450 غم)", "0.75", "0.15", "0.90"], ["طحين نوع برايد (1 كغم)", "1.00", "0.20", "1.20"], ["زيت طبخ نباتي (1.8 لتر)", "4.50", "0.88", "5.38"], ["شاي سيلاني (500 غم)", "1.50", "0.29", "1.79"]], "activity": "اقرأ تكلفة المواد المباشرة والتكلفة غير المباشرة، ثم تحقّق من مجموع تكلفة الوحدة."}, {"sec": "تطبيق تفاعلي", "title": "اختبر فهمك", "kind": "quiz", "questions": [["أي سجل نستخدم لمعرفة تكاليف الإهلاك أو الاندثار؟", ["سجل الموجودات الثابتة", "سجل المبيعات اليومية", "سجل المخزون فقط"], 0, "صحيح. يوضح سجل الموجودات الثابتة بيانات العناصر والإهلاك."], ["ما معادلة تكلفة الوحدة في مشروع ينتج منتجاً واحداً؟", ["عدد الوحدات ÷ مجموع التكاليف", "مجموع التكاليف الشهرية ÷ عدد الوحدات المنتجة", "سعر البيع × عدد الوحدات"], 1, "صحيح. هذه هي الخطوة الثالثة في استمارة المنتج الواحد."], ["كيف تحسب تكلفة المواد عند عدم الاحتفاظ بسجل مخزون؟", ["مخزون أول الشهر + المشتريات − مخزون آخر الشهر", "المبيعات − الإيجار", "المشتريات + مخزون آخر الشهر"], 0, "صحيح. هذه الصيغة واردة في الدليل."], ["كيف تحسب نسبة تحميل التكاليف غير المباشرة؟", ["المواد المباشرة ÷ غير المباشرة", "غير المباشرة الشهرية ÷ المواد المباشرة الشهرية × 100%", "المصروفات العامة ÷ عدد الموظفين"], 1, "صحيح. 2,053 ÷ 10,500 × 100 ≈ 19.55%."]]}, {"sec": "الختام", "title": "مراجعة وخطة التطبيق", "kind": "table", "headers": ["الإجراء", "التوقيت المقترح", "دليل الإنجاز"], "rows": [["تحديث سجل المواد والمخزون", "الأسبوع الأول", "سجل محدث"], ["تصنيف التكاليف", "الأسبوع الثاني", "كشف تصنيف"], ["حساب تكلفة منتج أو خدمة", "الأسبوع الثالث", "استمارة مكتملة"], ["مراجعة السعر", "الأسبوع الرابع", "قرار تسعير"]], "note": "نشاط ختامي مقترح لتطبيق ما تعلمه المشاركون."}, {"sec": "الختام", "title": "اعرف التكلفة، واتخذ قراراً أفضل", "kind": "cover", "lead": "صنّف التكاليف. سجّل البيانات. احسب تكلفة الوحدة. ثم استخدم النتائج لتحسين مشروعك.", "tag": "شكراً لمشاركتكم · SIYB"}];

/* Phase 1 — content data layer (no presentation or layout changes) */
const CONTENT_STORE_KEY='siyb-cost-content-edits-v1';
const CONTENT_SCHEMA_VERSION=1;
const cloneContent=value=>JSON.parse(JSON.stringify(value));
const editableFieldsByKind={
 cover:['sec','title','lead','tag'],
 bullets:['sec','title','bullets','activity','note','formula'],
 cards:['sec','title','cards','activity','example','note','formula'],
 steps:['sec','title','steps','activity','note','formula'],
 formula:['sec','title','formula','example','result','activity','note'],
 table:['sec','title','headers','rows','activity','note'],
 calculator:['sec','title','formula','note','activity'],
 exercise:['sec','title','rows','activity','note'],
 quiz:['sec','title','questions','activity','note']
};
let slides=cloneContent(originalSlides);
let siybSlideClipboard=null;
let slideIds=slides.map((_,i)=>`slide-${i+1}`);
let nextSlideId=40;
let undoStack=[],redoStack=[];
const MAX_HISTORY=40;
function snapshotStructure(){return {slides:cloneContent(slides),slideIds:[...slideIds],nextSlideId};}
function rememberStructure(){undoStack.push(snapshotStructure());if(undoStack.length>MAX_HISTORY)undoStack.shift();redoStack=[];}
function restoreStructure(state){slides=cloneContent(state.slides);slideIds=[...state.slideIds];nextSlideId=state.nextSlideId;persistContentEdits();refreshAllTiles();draw();}
function persistStructure(){try{window.PresentationStorage.setItem(CONTENT_STORE_KEY,JSON.stringify({version:2,slides,slideIds,nextSlideId}));return true;}catch(e){console.warn(e);return false;}}
let contentEdits={};
function contentFieldIsValid(original,key,value){
 const expected=original[key];
 if(expected===undefined) return typeof value==='string' && ['lead','tag','formula','example','result','note','activity'].includes(key);
 if(Array.isArray(expected)) return Array.isArray(value);
 return typeof value===typeof expected;
}
function sanitizeSlidePatch(index,patch){
 if(!Number.isInteger(index)||index<0||index>=originalSlides.length) throw new RangeError('رقم الشريحة غير صحيح.');
 if(!patch||typeof patch!=='object'||Array.isArray(patch)) throw new TypeError('بيانات التعديل يجب أن تكون كائناً.');
 const original=originalSlides[index],allowed=editableFieldsByKind[original.kind]||[],clean={};
 for(const [key,value] of Object.entries(patch)){
  if(!allowed.includes(key)) throw new Error('الحقل غير قابل للتحرير في هذا النوع من الشرائح: '+key);
  if(!contentFieldIsValid(original,key,value)) throw new TypeError('نوع البيانات غير متوافق مع الحقل: '+key);
  clean[key]=cloneContent(value);
 }
 return clean;
}
function applyContentPatch(index,patch){
 const clean=sanitizeSlidePatch(index,patch);
 Object.assign(slides[index],clean);
 contentEdits[index]={...(contentEdits[index]||{}),...clean};
}
function persistContentEdits(){return persistStructure();}

function loadContentEdits(){
 try{
  const raw=window.PresentationStorage.getItem(CONTENT_STORE_KEY);if(!raw)return;
  const parsed=JSON.parse(raw);
  if(parsed?.version===2&&Array.isArray(parsed.slides)&&Array.isArray(parsed.slideIds)&&parsed.slides.length===parsed.slideIds.length){
   slides=cloneContent(parsed.slides);slideIds=[...parsed.slideIds];nextSlideId=Number(parsed.nextSlideId)||40;return;
  }
  // Backward compatibility with Phase 1–4 content-only backups.
  if(parsed?.version===CONTENT_SCHEMA_VERSION&&parsed.edits&&typeof parsed.edits==='object'){
   for(const [key,patch] of Object.entries(parsed.edits)){const i=Number(key);if(i>=0&&i<slides.length){try{const clean=sanitizeSlidePatch(i,patch);Object.assign(slides[i],clean);}catch(e){console.warn(e);}}}
  }
 }catch(error){console.warn('Could not load SIYB content data.',error);}
}

loadContentEdits();

function ensureManagedVisualDefaults(){
 const add=(slideIndex,visuals)=>{
  const s=slides[slideIndex];if(!s||s.managedVisualsInitialized)return;
  s.managedVisualsInitialized=true;
  if(!Array.isArray(s.extraVisuals))s.extraVisuals=[];
  s.extraVisuals.push(...cloneContent(visuals));
 };
 const addOriginal=(originalNumber,visuals)=>add(slideIds.indexOf('slide-'+originalNumber),visuals);
 // Slide 15: editable comparison bars for direct costs and editable bars for shared/indirect costs.
 addOriginal(15,[
  {type:'comparison',title:'مقارنة التكاليف المباشرة',seriesA:'معطف واقٍ من الغبار',seriesB:'سترات عمل',colorA:'#f28a16',colorB:'#299fcb',items:[{label:'المواد المباشرة',valueA:3040,valueB:2020},{label:'العمالة المباشرة',valueA:500,valueB:200}],managedKey:'slide15-direct'},
  {type:'progress',title:'المواد والتكاليف غير المباشرة والمشتركة',items:[{label:'المواد غير المباشرة',value:5,max:1200,color:'#D87757'},{label:'العمالة غير المباشرة',value:950,max:1200,color:'#6595BF'},{label:'المصروفات العامة',value:1070,max:1200,color:'#7A8C5F'},{label:'الإهلاك الشهري',value:113,max:1200,color:'#827DBD'}],managedKey:'slide15-indirect'}
 ]);
 // Slides with pre-existing total-cost circular indicators: move them into the common visual editor.
 [16,17,18,20,27,32,33,34].forEach(originalNumber=>{
  const slideIndex=slideIds.indexOf('slide-'+originalNumber),s=slides[slideIndex];if(!s||s.managedVisualsInitialized)return;
  const match=(s.result||'').match(/(\d[\d,]*(?:\.\d+)?)(%)?\s*$/);
  if(!match)return;
  const value=Number(match[1].replace(/,/g,'')),suffix=match[2]||'';
  let max=suffix==='%'?Math.max(5,Math.ceil(value/5)*5):(value<=1?1:value<=10?Math.ceil(value):value<=100?Math.ceil(value/10)*10:Math.ceil(value/500)*500);
  const label=(s.result||'').replace(/\s*=\s*[\d,]+(?:\.\d+)?%?\s*$/,'');
  add(slideIndex,[{type:'gauge',title:label||'مؤشر التكلفة',label,value,max,color:'#f28a16',color2:'#83b51a',color3:'#299fcb',gradient:true,displayMode:'value',managedKey:'legacy-total-gauge',suffix}]);
 });
 // Slide 25: migrate the four existing colored monthly-cost bars.
 addOriginal(25,[{type:'progress',title:'مكونات التكلفة الشهرية للكرسي المريح',items:[{label:'المواد المباشرة',value:958,max:2000,color:'#f28a16'},{label:'العمالة المباشرة',value:2000,max:2000,color:'#83b51a'},{label:'المصروفات العامة',value:1500,max:2000,color:'#299fcb'},{label:'الإهلاك الشهري',value:88,max:2000,color:'#55595c'}],managedKey:'slide25-bars'}]);
 // Slide 36: migrate the existing direct/indirect product bars into editable comparison bars.
 const exercise=slides[slideIds.indexOf('slide-36')];
 if(exercise&&!exercise.managedVisualsInitialized){
  exercise.managedVisualsInitialized=true;
  if(!Array.isArray(exercise.extraVisuals))exercise.extraVisuals=[];
  exercise.extraVisuals.push({type:'comparison',title:'مقارنة المواد المباشرة وغير المباشرة',seriesA:'المواد المباشرة',seriesB:'المواد غير المباشرة',colorA:'#f28a16',colorB:'#299fcb',items:(exercise.rows||[]).map(r=>({label:r[0],valueA:Number(r[1]),valueB:Number(r[2])})),managedKey:'slide36-bars'});
 }
 persistContentEdits();
}
ensureManagedVisualDefaults();

function refreshSlideIndex(index){
 const tile=document.querySelectorAll('#tiles .tile')[index];
 if(tile){const slide=slides[index];tile.innerHTML='<small>'+String(index+1).padStart(2,'0')+' · '+esc(slide.sec)+'</small><b>'+esc(slide.title)+'</b>';}
 if(typeof idx!=='undefined'&&idx===index&&typeof draw==='function')draw();
}
window.SIYBContent={
 version:2,slideCount:()=>slides.length,getSlide:index=>cloneContent(slides[index]),getOriginalSlide:index=>cloneContent(originalSlides[index]),getAllSlides:()=>cloneContent(slides),
 updateSlide:(index,patch)=>{if(!slides[index])throw new RangeError('رقم الشريحة غير صحيح.');const clean={};for(const [key,value] of Object.entries(patch)){if(!(key in slides[index]))throw new Error('حقل غير معروف');if(Array.isArray(slides[index][key])!==Array.isArray(value))throw new TypeError('نوع البيانات غير متوافق');clean[key]=cloneContent(value);}Object.assign(slides[index],clean);const saved=persistContentEdits();refreshSlideIndex(index);return {saved,slide:cloneContent(slides[index])};},
 resetSlide:index=>{if(index<0||index>=slides.length)throw new RangeError('رقم الشريحة غير صحيح.');rememberStructure();if(index<originalSlides.length)slides[index]=cloneContent(originalSlides[index]);else{slides.splice(index,1);slideIds.splice(index,1);idx=Math.min(index,slides.length-1);}persistContentEdits();refreshAllTiles();draw();return {saved:true};},
 resetAll:()=>{slides=cloneContent(originalSlides);slideIds=slides.map((_,i)=>`slide-${i+1}`);nextSlideId=40;try{window.PresentationStorage.removeItem(CONTENT_STORE_KEY);}catch(e){}undoStack=[];redoStack=[];draw();refreshAllTiles();return true;},
 exportJSON:()=>JSON.stringify({format:'SIYB-CONTENT-EDITS',version:3,slides,slideIds,nextSlideId,branding:siybBrandingSettings},null,2),
 importJSON:json=>{const data=typeof json==='string'?JSON.parse(json):json;if(!data||data.format!=='SIYB-CONTENT-EDITS'||!Array.isArray(data.slides)||!Array.isArray(data.slideIds)||data.slides.length!==data.slideIds.length||data.slides.length<1||data.slides.length>200)throw new Error('ملف التعديلات غير متوافق.');rememberStructure();slides=cloneContent(data.slides);slideIds=[...data.slideIds];nextSlideId=Number(data.nextSlideId)||40;const saved=persistContentEdits();if(data.branding&&typeof data.branding==='object'){siybBrandingSettings={...SIYB_DEFAULT_BRANDING,...data.branding};applySiybBranding(true);}draw();refreshAllTiles();return {saved,editedSlides:slides.length,brandingImported:!!data.branding};},
 addSlideAfter:index=>{rememberStructure();const fresh={sec:'قسم جديد',title:'شريحة جديدة',kind:'blank',extraCards:[],extraPoints:[],extraImages:[]};const id='slide-'+nextSlideId++;slides.splice(index+1,0,fresh);slideIds.splice(index+1,0,id);slideVisualMeta[id]={brand:null,stepFill:false,target:false};persistContentEdits();refreshAllTiles();idx=index+1;animatedSlides.clear();draw();return idx;},
 deleteSlide:index=>{if(slides.length<=1)throw new Error('لا يمكن حذف آخر شريحة.');rememberStructure();slides.splice(index,1);slideIds.splice(index,1);idx=Math.min(index,slides.length-1);animatedSlides.clear();persistContentEdits();refreshAllTiles();draw();return idx;},
 pasteCopiedSlide:index=>{
  if(!siybSlideClipboard)throw new Error('لا توجد شريحة منسوخة. انسخ شريحة أولاً.');
  if(!slides[index]||slides[index].kind!=='blank')throw new Error('اللصق متاح في شريحة فارغة فقط. أضف شريحة جديدة أولاً.');
  rememberStructure();
  const targetId=slideIds[index],sourceId=siybSlideClipboard.sourceId;
  slides[index]=cloneContent(siybSlideClipboard.slide);
  slideIds[index]=targetId;
  slideVisualMeta[targetId]=cloneContent(slideVisualMeta[sourceId]||{brand:null,stepFill:false,target:false});
  persistContentEdits();refreshAllTiles();animatedSlides.clear();draw();
  return index;
 },
 duplicateSlide:index=>{rememberStructure();const copyId='slide-'+nextSlideId++;slides.splice(index+1,0,cloneContent(slides[index]));slideIds.splice(index+1,0,copyId);slideVisualMeta[copyId]=cloneContent(slideVisualMeta[slideIds[index]]||{brand:null,stepFill:false,target:false});persistContentEdits();refreshAllTiles();idx=index+1;animatedSlides.clear();draw();return idx;},
 addCard:(index)=>{if(!slides[index])throw new RangeError('رقم الشريحة غير صحيح.');rememberStructure();const s=slides[index];if(s.kind==='cards'){s.cards.push([String(s.cards.length+1).padStart(2,'0'),'بطاقة جديدة','أضف وصف البطاقة هنا']);}else{if(!Array.isArray(s.extraCards))s.extraCards=[];s.extraCards.push(['','بطاقة جديدة','أضف وصف البطاقة هنا']);}persistContentEdits();draw();},
 setCardWidth:(index,cardIndex,width,isExtra=false)=>{if(!['half','full'].includes(width))throw new TypeError('عرض البطاقة غير صالح.');const s=slides[index];const list=isExtra?s?.extraCards:(s?.kind==='cards'?s.cards:null);if(!Array.isArray(list)||!list[cardIndex])throw new RangeError('البطاقة غير موجودة.');rememberStructure();list[cardIndex][3]=width==='full'?'full':'half';persistContentEdits();draw();return width;},
 deleteCard:(index,cardIndex)=>{if(slides[index]?.kind!=='cards'||slides[index].cards.length<=1)throw new Error('يجب أن تحتوي الشريحة على بطاقة واحدة على الأقل.');rememberStructure();slides[index].cards.splice(cardIndex,1);persistContentEdits();draw();},
 deleteExtraCard:(index,cardIndex)=>{if(!slides[index]?.extraCards?.[cardIndex])return;rememberStructure();slides[index].extraCards.splice(cardIndex,1);persistContentEdits();draw();},
 addPoint:(index)=>{if(!slides[index])throw new RangeError('رقم الشريحة غير صحيح.');rememberStructure();if(!Array.isArray(slides[index].extraPoints))slides[index].extraPoints=[];slides[index].extraPoints.push('اكتب النص هنا — انقر لتحريره وإضافة التفاصيل');persistContentEdits();draw();},
 deletePoint:(index,pointIndex)=>{if(!slides[index]?.extraPoints?.[pointIndex])return;rememberStructure();slides[index].extraPoints.splice(pointIndex,1);persistContentEdits();draw();},
 addVisual:(index,visual)=>{if(!slides[index])throw new RangeError('رقم الشريحة غير صحيح.');if(!visual||!['progress','counter','comparison','gauge'].includes(visual.type))throw new TypeError('نوع العنصر البصري غير صالح.');rememberStructure();if(!Array.isArray(slides[index].extraVisuals))slides[index].extraVisuals=[];slides[index].extraVisuals.push(cloneContent(visual));persistContentEdits();draw();},
 updateVisual:(index,visualIndex,visual)=>{if(!slides[index]?.extraVisuals?.[visualIndex])return;rememberStructure();slides[index].extraVisuals[visualIndex]=cloneContent(visual);persistContentEdits();draw();},
 deleteVisual:(index,visualIndex)=>{if(!slides[index]?.extraVisuals?.[visualIndex])return;rememberStructure();slides[index].extraVisuals.splice(visualIndex,1);persistContentEdits();draw();},
 addFlowchart:(index,chart)=>{if(!slides[index])throw new RangeError('رقم الشريحة غير صحيح.');const clean=cleanFlowchartData(chart);if(clean.nodes.length<2||!clean.edges.length)throw new TypeError('يجب أن يحتوي المخطط على عقدتين ورابط واحد على الأقل.');rememberStructure();if(!Array.isArray(slides[index].extraFlowcharts))slides[index].extraFlowcharts=[];slides[index].extraFlowcharts.push(clean);persistContentEdits();draw();return clean;},
 updateFlowchart:(index,chartIndex,chart)=>{if(!slides[index]?.extraFlowcharts?.[chartIndex])return false;const clean=cleanFlowchartData(chart);if(clean.nodes.length<1)throw new TypeError('يجب أن يحتوي المخطط على مستطيل واحد على الأقل.');rememberStructure();slides[index].extraFlowcharts[chartIndex]=clean;persistContentEdits();draw();return true;},
 deleteFlowchart:(index,chartIndex)=>{if(!slides[index]?.extraFlowcharts?.[chartIndex])return false;rememberStructure();slides[index].extraFlowcharts.splice(chartIndex,1);persistContentEdits();draw();return true;},
 deleteEditableBlock:(index,path)=>{
  const s=slides[index];if(!s||typeof path!=='string')return;
  const parts=path.split('.'),root=parts[0],itemIndex=Number(parts[1]);
  const arrayFields=['steps','bullets'];
  if(arrayFields.includes(root)&&Number.isInteger(itemIndex)&&Array.isArray(s[root])&&s[root][itemIndex]!==undefined){
   if(s[root].length<=1)throw new Error('يجب أن يبقى عنصر واحد على الأقل.');
   rememberStructure();s[root].splice(itemIndex,1);
  }else if(['formula','result','example','activity','note','lead','tag'].includes(root)&&parts.length===1&&s[root]!==undefined){
   rememberStructure();delete s[root];
  }else{
   throw new Error('لا يمكن حذف هذا العنصر من هذا الموضع.');
  }
  persistContentEdits();draw();
 },
 deleteHeroMark:(index)=>{if(!slides[index]||slides[index].kind!=='cover'||slides[index].hideHeroMark)return;rememberStructure();slides[index].hideHeroMark=true;persistContentEdits();draw();},

 addTable:(index,table)=>{
  if(!slides[index])throw new RangeError('رقم الشريحة غير صحيح.');
  rememberStructure();
  if(!Array.isArray(slides[index].extraTables))slides[index].extraTables=[];
  const clean=table&&Array.isArray(table.rows)?cloneContent(table):{title:'جدول جديد',rows:[['عنوان العمود 1','عنوان العمود 2'],['',''],['','']],columnWidths:[50,50],rowHeights:[]};
  if(!clean.rows.length)clean.rows=[['عنوان العمود 1','عنوان العمود 2'],['','']];
  const cols=Math.max(1,...clean.rows.map(row=>Array.isArray(row)?row.length:0));
  clean.rows=clean.rows.map((row,r)=>Array.from({length:cols},(_,c)=>String(row?.[c]??(r===0?'عنوان العمود '+(c+1):''))));
  clean.columnWidths=Array.isArray(clean.columnWidths)?clean.columnWidths:Array(cols).fill(100/cols);
  clean.rowHeights=Array.isArray(clean.rowHeights)?clean.rowHeights:[];
  slides[index].extraTables.push(clean);
  persistContentEdits();draw();
 },
 addTableRow:(index,tableIndex)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table)return;
  rememberStructure();const cols=Math.max(1,...table.rows.map(row=>row.length));table.rows.push(Array(cols).fill(''));persistContentEdits();draw();
 },
 addTableColumn:(index,tableIndex)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table)return;
  rememberStructure();table.rows.forEach((row,r)=>row.push(r===0?'عنوان العمود '+(row.length+1):''));table.columnWidths=Array(table.rows[0].length).fill(100/table.rows[0].length);persistContentEdits();draw();
 },
 deleteTableRow:(index,tableIndex,rowIndex)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table||!Number.isInteger(rowIndex)||rowIndex<=0||rowIndex>=table.rows.length)return false;
  if(table.rows.length<=2){showSiybToast('يجب الإبقاء على صف بيانات واحد على الأقل.',true);return false;}
  rememberStructure();table.rows.splice(rowIndex,1);if(Array.isArray(table.rowHeights))table.rowHeights.splice(rowIndex,1);persistContentEdits();draw();return true;
 },
 deleteTableColumn:(index,tableIndex,colIndex)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table||!Number.isInteger(colIndex)||colIndex<0||colIndex>=table.rows[0].length)return false;
  if(table.rows[0].length<=1){showSiybToast('يجب الإبقاء على عمود واحد على الأقل.',true);return false;}
  rememberStructure();table.rows.forEach(row=>row.splice(colIndex,1));if(Array.isArray(table.columnWidths))table.columnWidths.splice(colIndex,1);persistContentEdits();draw();return true;
 },
 deleteTable:(index,tableIndex)=>{
  if(!slides[index]?.extraTables?.[tableIndex])return false;
  if(!confirm('حذف الجدول بالكامل؟'))return false;
  rememberStructure();slides[index].extraTables.splice(tableIndex,1);persistContentEdits();draw();return true;
 },
 updateTableCell:(index,tableIndex,rowIndex,colIndex,value)=>{
  const cell=slides[index]?.extraTables?.[tableIndex]?.rows?.[rowIndex];
  if(!cell||colIndex<0||colIndex>=cell.length)return false;
  cell[colIndex]=String(value??'');persistContentEdits();return true;
 },
 updateTableTitle:(index,tableIndex,value)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table)return false;
  table.title=String(value??'');persistContentEdits();return true;
 },
 setTableColumnWidths:(index,tableIndex,widths)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table||!Array.isArray(widths))return false;
  table.columnWidths=widths.map(v=>Math.max(8,Math.min(80,Number(v)||0)));persistContentEdits();return true;
 },
 setTableRowHeight:(index,tableIndex,rowIndex,height)=>{
  const table=slides[index]?.extraTables?.[tableIndex];if(!table||!Number.isInteger(rowIndex)||rowIndex<0||rowIndex>=table.rows.length)return false;
  if(!Array.isArray(table.rowHeights))table.rowHeights=[];
  table.rowHeights[rowIndex]=Math.max(42,Math.min(400,Number(height)||42));persistContentEdits();return true;
 },

 addImage:(index,dataUrl)=>{if(!slides[index]||typeof dataUrl!=='string'||!dataUrl.startsWith('data:image/'))throw new Error('ملف الصورة غير صالح.');rememberStructure();if(!Array.isArray(slides[index].extraImages))slides[index].extraImages=[];slides[index].extraImages.push(dataUrl);persistContentEdits();draw();},
 deleteImage:(index,imageIndex)=>{if(!slides[index]?.extraImages?.[imageIndex])return;rememberStructure();slides[index].extraImages.splice(imageIndex,1);if(Array.isArray(slides[index].extraImageSizes))slides[index].extraImageSizes.splice(imageIndex,1);persistContentEdits();draw();},
 setImageSize:(index,imageIndex,size)=>{if(!slides[index]?.extraImages?.[imageIndex])return;const v=Math.max(40,Math.min(150,Math.round(Number(size)/5)*5));rememberStructure();if(!Array.isArray(slides[index].extraImageSizes))slides[index].extraImageSizes=[];slides[index].extraImageSizes[imageIndex]=v;persistContentEdits();draw();},
 undo:()=>{if(!undoStack.length)return false;redoStack.push(snapshotStructure());restoreStructure(undoStack.pop());return true;},
 redo:()=>{if(!redoStack.length)return false;undoStack.push(snapshotStructure());restoreStructure(redoStack.pop());animatedSlides.clear();draw();refreshAllTiles();return true;}
};
function refreshAllTiles(){if(typeof renderTiles==='function')renderTiles();}
let idx=0,qi=0;
// Visual identity follows each slide ID, so reorder/insert/delete never shifts original styling.
const slideVisualMeta={};
(function initSlideVisualMeta(){
 const branded={15:['#f28a16','#fff5e9','palette-orange'],16:['#83b51a','#f3f8e9','palette-green'],17:['#299fcb','#eaf6fa','palette-blue'],19:['#55595c','#f0f1f2','palette-grey'],22:['#f28a16','#fff5e9','palette-blue'],26:['#83b51a','#f3f8e9','palette-green'],31:['#299fcb','#eaf6fa','palette-grey'],32:['#f28a16','#fff5e9','palette-orange'],33:['#55595c','#f0f1f2','palette-green']};
 const targets=[14,15,16,17,23,24,31,32,33,34];
 originalSlides.forEach((_,i)=>{slideVisualMeta['slide-'+(i+1)]={brand:branded[i]||null,stepFill:i===21,target:targets.includes(i)};});
})();
function reorderSlide(from,to){
 if(from===to||from<0||to<0||from>=slides.length||to>=slides.length)return false;
 rememberStructure();
 const [slide]=slides.splice(from,1);const [sid]=slideIds.splice(from,1);
 slides.splice(to,0,slide);slideIds.splice(to,0,sid);
 idx=to;animatedSlides.clear();persistContentEdits();refreshAllTiles();draw();return true;
}


/* Phase 2 revised — direct in-slide editing, bound to Phase 1 content data */
let inlineEditing=false;
const stage=document.getElementById('stage'),toc=document.getElementById('toc');
const inlineSaveState=document.getElementById('inlineSaveState');
let siybToastTimer=null;
function showSiybToast(message,isError=false){
 let toast=document.getElementById('siybActionToast');
 if(!toast){
  toast=document.createElement('div');
  toast.id='siybActionToast';
  toast.className='siyb-action-toast';
  toast.setAttribute('role','status');
  toast.setAttribute('aria-live','polite');
  document.body.appendChild(toast);
 }
 toast.textContent=String(message||'');
 toast.classList.toggle('error',!!isError);
 toast.classList.add('show');
 if(siybToastTimer)clearTimeout(siybToastTimer);
 siybToastTimer=setTimeout(()=>toast.classList.remove('show'),3200);
}

let siybEditorZoom=1;
const SIYB_EDITOR_ZOOM_MIN=0.65, SIYB_EDITOR_ZOOM_MAX=2.0, SIYB_EDITOR_ZOOM_STEP=0.1;
function setEditorZoom(value){
 siybEditorZoom=Math.max(SIYB_EDITOR_ZOOM_MIN,Math.min(SIYB_EDITOR_ZOOM_MAX,Number(value)||1));
 document.documentElement.style.setProperty('--siyb-editor-zoom',String(siybEditorZoom));
 const valueNode=document.getElementById('editorZoomValue');
 const range=document.getElementById('editorZoomRange');
 if(valueNode)valueNode.textContent=Math.round(siybEditorZoom*100)+'%';
 if(range)range.value=String(Math.round(siybEditorZoom*100));
 const activeSlide=document.querySelector('#stage .slide.active');
 if(activeSlide){
  activeSlide.style.setProperty('zoom',String(siybEditorZoom),'important');
  activeSlide.style.setProperty('--siyb-editor-zoom',String(siybEditorZoom));
  requestAnimationFrame(()=>positionFloatingToolbars(activeSlide));
 }
}
function editorZoomToolbarMarkup(){
 return `<div class="editor-zoom-toolbar" id="editorZoomToolbar" role="group" aria-label="تكبير مساحة التحرير">
  <button type="button" data-editor-zoom="out" title="تصغير" aria-label="تصغير">−</button>
  <span class="zoom-value" id="editorZoomValue">100%</span>
  <input id="editorZoomRange" type="range" min="65" max="200" step="5" value="100" aria-label="مستوى التكبير">
  <button type="button" data-editor-zoom="in" title="تكبير" aria-label="تكبير">＋</button>
  <button type="button" data-editor-zoom="fit" title="إعادة التكبير إلى 100%" aria-label="إعادة التكبير إلى 100%">100%</button>
 </div>`;
}

let siybZoomEventsBound=false;
function bindEditorZoomControls(){
 const toolbar=document.getElementById('editorZoomToolbar');
 if(toolbar)toolbar.dataset.bound='1';
 if(!siybZoomEventsBound){
  siybZoomEventsBound=true;
  // Delegation survives slide redraws and dynamically replaced toolbars.
  document.addEventListener('click',event=>{
   const button=event.target.closest?.('#editorZoomToolbar [data-editor-zoom]');
   if(!button||!inlineEditing)return;
   const action=button.dataset.editorZoom;
   if(action==='in')setEditorZoom(siybEditorZoom+SIYB_EDITOR_ZOOM_STEP);
   else if(action==='out')setEditorZoom(siybEditorZoom-SIYB_EDITOR_ZOOM_STEP);
   else if(action==='fit')setEditorZoom(1);
  },true);
  document.addEventListener('input',event=>{
   if(event.target?.id==='editorZoomRange'&&inlineEditing){
    setEditorZoom(Number(event.target.value)/100);
   }
  },true);
  document.addEventListener('change',event=>{
   if(event.target?.id==='editorZoomRange'&&inlineEditing){
    setEditorZoom(Number(event.target.value)/100);
   }
  },true);
  // Capture before the browser handles Ctrl/Cmd + wheel as page zoom.
  document.addEventListener('wheel',event=>{
   if(!inlineEditing||!event.target.closest?.('#stage'))return;
   if(!(event.ctrlKey||event.metaKey))return;
   event.preventDefault();
   event.stopPropagation();
   setEditorZoom(siybEditorZoom+(event.deltaY<0?0.05:-0.05));
  },{capture:true,passive:false});
  document.addEventListener('keydown',event=>{
   if(!inlineEditing||!(event.ctrlKey||event.metaKey))return;
   const active=document.activeElement;
   if(active&&(active.matches('input,textarea,select,[contenteditable="true"]')))return;
   if(event.key==='+'||event.key==='='||event.key==='Add'){
    event.preventDefault();setEditorZoom(siybEditorZoom+SIYB_EDITOR_ZOOM_STEP);
   }else if(event.key==='-'||event.key==='_'||event.key==='Subtract'){
    event.preventDefault();setEditorZoom(siybEditorZoom-SIYB_EDITOR_ZOOM_STEP);
   }else if(event.key==='0'){
    event.preventDefault();setEditorZoom(1);
   }
  },true);
 }
 setEditorZoom(siybEditorZoom);
}

function setInlineMode(on){
 if(on){
  stage.querySelectorAll('.counting-number').forEach(el=>{if(el.dataset.finalValue!==undefined)el.textContent=el.dataset.finalValue;});
  stage.querySelectorAll('.visual-counter-value').forEach(el=>{const target=el.dataset.counterTarget;if(target!==undefined){const number=el.querySelector('.visual-counter-number');if(number){const decimals=Math.max(0,Math.min(3,Number(el.dataset.counterDecimals)||0));number.textContent=(Number(target)||0).toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+(el.dataset.counterSuffix||'');}}});
 }

 if(siybSequenceTimer){clearTimeout(siybSequenceTimer);siybSequenceTimer=null;siybSequenceTimerToken++;}
 siybSequencePendingStep=null;
 inlineEditing=!!on;
 document.body.classList.toggle('inline-editing',inlineEditing);
 document.body.classList.toggle('edit-mode',inlineEditing);
 document.body.classList.toggle('presentation-mode',!inlineEditing);
 document.body.classList.remove('toc-open');
 toc.classList.remove('open');
 if(typeof renderTiles==='function')renderTiles();
 document.getElementById('inlineEditorBar').classList.toggle('visible',inlineEditing);
 document.getElementById('editorBtn').classList.toggle('active',inlineEditing);
 document.getElementById('presentationModeBtn').classList.toggle('active',!inlineEditing);
 draw();
}
function updateInlinePath(index,path,value){rememberStructure();const updated=cloneContent(slides[index]);setEditorPath(updated,path,value);const root=path.split('.')[0];const result=window.SIYBContent.updateSlide(index,{[root]:updated[root]});if(!result.saved)showSiybToast('تعذر الحفظ المحلي',true);}
function setEditorPath(target,path,value){const parts=path.split('.');let root=target;for(let i=0;i<parts.length-1;i++)root=root[Array.isArray(root)?Number(parts[i]):parts[i]];const last=parts[parts.length-1];root[Array.isArray(root)?Number(last):last]=value;}

/* SIYB design settings: palettes, background/text colors and four font-size steps */
const SIYB_PALETTES={
 p1:{name:'Palette 1',colors:['#7A8C5F','#CCCADB','#D87757','#6595BF','#FEFEFE','#1F1B20']},
 p2:{name:'Palette 2',colors:['#CCCADB','#639A87','#D87757','#827DBD','#EAC9B6','#BCD1CA','#FEFEFE','#1F1B20']},
 care:{name:'Palette 3 · CARE',colors:['#E36F1E','#DADCDE','#868789','#1C1D30','#EEE9E5','#FEFEFE','#1F1B20']}
};
const SIYB_SETTINGS_KEY='siyb-design-settings-v1';
const SIYB_BRANDING_KEY='siyb-branding-settings-v1';
const SIYB_DEFAULT_BRANDING={organization:'SIYB',program:'حسن مشروعك',logo:'data:image/jpeg;base64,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'};
let siybBrandingSettings={...SIYB_DEFAULT_BRANDING};
function applySiybBranding(save=true){
 const org=document.getElementById('brandOrgName'),program=document.getElementById('brandProgramName'),logo=document.getElementById('brandLogo');
 if(org)org.textContent=siybBrandingSettings.organization||'';
 if(program)program.textContent=siybBrandingSettings.program||'';
 if(logo){logo.src=siybBrandingSettings.logo||SIYB_DEFAULT_BRANDING.logo;logo.alt='شعار '+(siybBrandingSettings.organization||'العرض');}
 if(save){try{window.PresentationStorage.setItem(SIYB_BRANDING_KEY,JSON.stringify(siybBrandingSettings));}catch(e){console.warn('Branding could not be saved',e);}}
}
function loadSiybBranding(){
 try{const raw=window.PresentationStorage.getItem(SIYB_BRANDING_KEY);if(raw)siybBrandingSettings={...SIYB_DEFAULT_BRANDING,...JSON.parse(raw)};}catch(e){}
 applySiybBranding(false);
}
function readSiybLogoFile(file){
 return new Promise((resolve,reject)=>{
  if(!file)return resolve(null);
  if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type))return reject(new Error('يرجى اختيار صورة PNG أو JPG أو WEBP أو SVG.'));
  if(file.size>2*1024*1024)return reject(new Error('حجم الشعار يجب ألا يتجاوز 2 ميغابايت.'));
  const reader=new FileReader();
  reader.onload=()=>resolve(String(reader.result||''));
  reader.onerror=()=>reject(new Error('تعذرت قراءة ملف الشعار.'));
  reader.readAsDataURL(file);
 });
}

let siybDesignSettings={palette:'current',background:'#F3F7F8',text:'#173442',chrome:'#002B40',chromeText:'#EEFAFF',navBackground:'#16465A',navText:'#FFFFFF',fontStep:0};
function applySiybDesignSettings(save=true){
 const root=document.documentElement,settings=siybDesignSettings;
 root.style.setProperty('--paper',settings.background);
 root.style.setProperty('--user-text-color',settings.text);
 root.style.setProperty('--user-font-step',String(Math.max(0,Math.min(8,Number(settings.fontStep)||0))+'px'));
 root.style.setProperty('--chrome-bg',settings.chrome||'#002B40');
 root.style.setProperty('--chrome-text',settings.chromeText||'#EEFAFF');
 root.style.setProperty('--nav-bg',settings.navBackground||'#16465A');
 root.style.setProperty('--nav-text',settings.navText||'#FFFFFF');
 if(settings.palette!=='current'&&SIYB_PALETTES[settings.palette]){
  const c=SIYB_PALETTES[settings.palette].colors;
  const pal=settings.palette==='p1'?{green:c[0],purple:c[1],orange:c[2],blue:c[3],paper:c[4],ink:c[5]}:
   settings.palette==='p2'?{purple:c[0],green:c[1],orange:c[2],blue:c[3],peach:c[4],mint:c[5],paper:c[6],ink:c[7]}:
   {orange:c[0],grey:c[2],navy:c[3],paper:c[5],ink:c[6],pale:c[4]};
  if(pal.green)root.style.setProperty('--green',pal.green);
  if(pal.orange)root.style.setProperty('--orange',pal.orange);
  if(pal.blue)root.style.setProperty('--blue',pal.blue);
  if(pal.purple)root.style.setProperty('--purple',pal.purple);
  if(pal.grey)root.style.setProperty('--grey',pal.grey);
  if(pal.navy)root.style.setProperty('--navy',pal.navy);
  if(pal.paper)root.style.setProperty('--paper',settings.background||pal.paper);
  if(pal.ink)root.style.setProperty('--ink',settings.text||pal.ink);
 }
 if(save){try{window.PresentationStorage.setItem(SIYB_SETTINGS_KEY,JSON.stringify(settings));}catch(e){console.warn(e);}}
}
function loadSiybDesignSettings(){
 try{const raw=window.PresentationStorage.getItem(SIYB_SETTINGS_KEY);if(raw)siybDesignSettings={...siybDesignSettings,...JSON.parse(raw)};}catch(e){}
 applySiybDesignSettings(false);
}
function openSiybSettings(){
 let modal=document.getElementById('siybSettingsModal');
 if(!modal){
  modal=document.createElement('div');modal.id='siybSettingsModal';modal.className='visual-modal-overlay';
  modal.innerHTML=`<div class="visual-modal settings-modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
   <div class="visual-modal-head"><div><small>تخصيص المظهر</small><h2 id="settingsTitle">إعدادات العرض</h2></div><button type="button" class="visual-modal-close" id="settingsClose">×</button></div>
   <div class="visual-modal-form">
    <label>مجموعة الألوان<select id="settingsPalette"><option value="current">الألوان الحالية</option><option value="p1">Palette 1</option><option value="p2">Palette 2</option><option value="care">Palette 3 · CARE</option></select></label>
    <div class="settings-color-grid"><label>لون خلفية الشرائح<input type="color" id="settingsBackground"></label><label>لون النصوص داخل الشرائح<input type="color" id="settingsText"></label></div>
    <h3 class="settings-subheading">ألوان الشريط العلوي والسفلي وأزرار التنقل</h3>
    <div class="settings-color-grid"><label>خلفية شريط العنوان والتنقل<input type="color" id="settingsChrome"></label><label>نصوص الشريط العلوي والسفلي<input type="color" id="settingsChromeText"></label><label>خلفية أزرار التنقل<input type="color" id="settingsNavBackground"></label><label>لون رموز أزرار التنقل<input type="color" id="settingsNavText"></label></div>
    <h3 class="settings-subheading">الهوية البصرية للعرض</h3>
    <div class="branding-preview"><img id="settingsLogoPreview" alt="معاينة الشعار"><div><b id="settingsOrgPreview">SIYB</b><small id="settingsProgramPreview">حسن مشروعك</small></div></div>
    <label>شعار العرض (PNG / JPG / WEBP / SVG)<input type="file" id="settingsLogoFile" accept="image/png,image/jpeg,image/webp,image/svg+xml"></label>
    <div class="settings-color-grid"><label>اسم المؤسسة أو الجهة<input type="text" id="settingsOrgName" maxlength="60" placeholder="اسم المؤسسة أو الجهة"></label><label>اسم البرنامج أو الموضوع التدريبي<input type="text" id="settingsProgramName" maxlength="80" placeholder="عنوان البرنامج التدريبي"></label></div>
    <div class="visual-modal-actions"><button type="button" class="visual-cancel" id="settingsBrandReset">استعادة الهوية الافتراضية</button></div>
    <label>حجم الخط <span id="settingsFontLabel">الحجم الأصلي</span><input type="range" id="settingsFont" min="0" max="8" step="1" value="0"></label>
    <div class="settings-font-steps"><span>الأصلي</span><span>+1</span><span>+2</span><span>+3</span><span>+4</span><span>+5</span><span>+6</span><span>+7</span><span>+8</span></div>
    <div class="settings-preview"><b>معاينة النص</b><p>حساب التكاليف واتخاذ قرارات أفضل في المشروع.</p></div>
    <div class="visual-modal-actions"><button type="button" class="visual-cancel" id="settingsReset">استعادة الافتراضي</button><button type="button" class="visual-save" id="settingsApply">تطبيق الإعدادات</button></div>
   </div>
  </div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open');});
  modal.querySelector('#settingsClose').onclick=()=>modal.classList.remove('open');
  modal.querySelector('#settingsApply').onclick=()=>{
   siybDesignSettings.palette=modal.querySelector('#settingsPalette').value;
   siybDesignSettings.background=modal.querySelector('#settingsBackground').value;
   siybDesignSettings.text=modal.querySelector('#settingsText').value;
   siybDesignSettings.chrome=modal.querySelector('#settingsChrome').value;
   siybDesignSettings.chromeText=modal.querySelector('#settingsChromeText').value;
   siybDesignSettings.navBackground=modal.querySelector('#settingsNavBackground').value;
   siybDesignSettings.navText=modal.querySelector('#settingsNavText').value;
   siybDesignSettings.fontStep=Number(modal.querySelector('#settingsFont').value)||0;
   siybBrandingSettings.organization=modal.querySelector('#settingsOrgName').value.trim()||'';
   siybBrandingSettings.program=modal.querySelector('#settingsProgramName').value.trim()||'';
   applySiybDesignSettings(true);applySiybBranding(true);modal.classList.remove('open');fitActiveSlide();
  };
  modal.querySelector('#settingsReset').onclick=()=>{
   siybDesignSettings={palette:'current',background:'#F3F7F8',text:'#173442',chrome:'#002B40',chromeText:'#EEFAFF',navBackground:'#16465A',navText:'#FFFFFF',fontStep:0};
   applySiybDesignSettings(true);fillSettingsModal();fitActiveSlide();
  };
  modal.querySelector('#settingsLogoFile').addEventListener('change',async event=>{
   const file=event.target.files?.[0];if(!file)return;
   try{
    const dataUrl=await readSiybLogoFile(file);
    siybBrandingSettings.logo=dataUrl;
    modal.querySelector('#settingsLogoPreview').src=dataUrl;
   }catch(error){alert(error.message||'تعذر تحميل الشعار.');event.target.value='';}
  });
  modal.querySelector('#settingsOrgName').addEventListener('input',event=>{modal.querySelector('#settingsOrgPreview').textContent=event.target.value||' ';});
  modal.querySelector('#settingsProgramName').addEventListener('input',event=>{modal.querySelector('#settingsProgramPreview').textContent=event.target.value||' ';});
  modal.querySelector('#settingsBrandReset').onclick=()=>{
   siybBrandingSettings={...SIYB_DEFAULT_BRANDING};
   fillSiybBrandingModal();applySiybBranding(true);
   modal.querySelector('#settingsLogoFile').value='';
  };
  modal.querySelector('#settingsFont').oninput=()=>{
   const n=Number(modal.querySelector('#settingsFont').value);
   modal.querySelector('#settingsFontLabel').textContent=n===0?'الحجم الأصلي':'زيادة '+n+' درجات';
   modal.querySelector('.settings-preview p').style.fontSize=`${16+n}px`;
  };
  modal.querySelector('#settingsPalette').onchange=()=>{
   const key=modal.querySelector('#settingsPalette').value,pal=SIYB_PALETTES[key];
   if(!pal)return;
   const c=pal.colors;
   modal.querySelector('#settingsBackground').value=key==='care'?'#EEE9E5':'#FEFEFE';
   modal.querySelector('#settingsText').value=key==='care'?'#1C1D30':'#1F1B20';
   modal.querySelector('#settingsChrome').value=key==='care'?'#1C1D30':'#1F1B20';
   modal.querySelector('#settingsChromeText').value='#FFFFFF';
   modal.querySelector('#settingsNavBackground').value=key==='care'?'#E36F1E':key==='p2'?'#639A87':'#7A8C5F';
   modal.querySelector('#settingsNavText').value=key==='care'?'#1C1D30':'#FFFFFF';
  };
 }
 fillSettingsModal();fillSiybBrandingModal();modal.classList.add('open');
}
function fillSiybBrandingModal(){
 const m=document.getElementById('siybSettingsModal');if(!m)return;
 m.querySelector('#settingsOrgName').value=siybBrandingSettings.organization||'';
 m.querySelector('#settingsProgramName').value=siybBrandingSettings.program||'';
 m.querySelector('#settingsLogoPreview').src=siybBrandingSettings.logo||SIYB_DEFAULT_BRANDING.logo;
 m.querySelector('#settingsOrgPreview').textContent=siybBrandingSettings.organization||' ';
 m.querySelector('#settingsProgramPreview').textContent=siybBrandingSettings.program||' ';
}
function fillSettingsModal(){
 const m=document.getElementById('siybSettingsModal');if(!m)return;
 m.querySelector('#settingsPalette').value=siybDesignSettings.palette;
 m.querySelector('#settingsBackground').value=siybDesignSettings.background;
 m.querySelector('#settingsText').value=siybDesignSettings.text;
 m.querySelector('#settingsChrome').value=siybDesignSettings.chrome||'#002B40';
 m.querySelector('#settingsChromeText').value=siybDesignSettings.chromeText||'#EEFAFF';
 m.querySelector('#settingsNavBackground').value=siybDesignSettings.navBackground||'#16465A';
 m.querySelector('#settingsNavText').value=siybDesignSettings.navText||'#FFFFFF';
 m.querySelector('#settingsFont').value=String(siybDesignSettings.fontStep||0);
 m.querySelector('#settingsFontLabel').textContent=Number(siybDesignSettings.fontStep)===0?'الحجم الأصلي':'زيادة '+siybDesignSettings.fontStep+' درجات';
}
loadSiybDesignSettings();
loadSiybBranding();
document.getElementById('visualSettingsBtn')?.addEventListener('click',openSiybSettings);

document.getElementById('editorBtn').addEventListener('click',()=>{setInlineMode(true);renderTiles();});
document.getElementById('presentationModeBtn').addEventListener('click',()=>{setInlineMode(false);renderTiles();});
document.getElementById('orderSlidesBtn').addEventListener('click',()=>{toc.classList.add('open');renderTiles();});
document.getElementById('inlineDone').addEventListener('click',()=>setInlineMode(false));
document.getElementById('inlineReset').addEventListener('click',()=>{if(!confirm('استعادة المحتوى الأصلي لهذه الشريحة؟'))return;window.SIYBContent.resetSlide(idx);draw();setInlineMode(true);});
/* Phase 3 — user-controlled backup, restore and transfer of content edits */
const importFileInput=document.getElementById('inlineImportFile');
function setTransferStatus(message,isError=false){showSiybToast(message,isError);}
document.getElementById('inlineExport').addEventListener('click',()=>{
 try{
  const payload=window.SIYBContent.exportJSON();
  const blob=new Blob([payload],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');
  link.href=url;link.download='SIYB_Content_Edits_'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  setTransferStatus('✓ تم تصدير نسخة التعديلات');
 }catch(error){console.error(error);setTransferStatus('تعذر تصدير التعديلات',true);}
});
document.getElementById('inlineImport').addEventListener('click',()=>importFileInput.click());
importFileInput.addEventListener('change',async()=>{
 const file=importFileInput.files&&importFileInput.files[0];if(!file)return;
 try{
  const text=await file.text();
  const data=JSON.parse(text);
  if(!confirm('سيؤدي الاستيراد إلى استبدال التعديلات الحالية بالتعديلات الموجودة في الملف. هل تريد المتابعة؟'))return;
  const result=window.SIYBContent.importJSON(data);
  setTransferStatus(result.saved?'✓ تم استيراد التعديلات وحفظها ('+result.editedSlides+' شرائح)':'تم الاستيراد لكن تعذر الحفظ المحلي',!result.saved);
  go(idx);if(inlineEditing)setInlineMode(true);
 }catch(error){console.error(error);setTransferStatus('ملف غير صالح أو غير متوافق: '+(error.message||'خطأ غير معروف'),true);alert('تعذر استيراد الملف. تأكد أنه ملف JSON صادر من محرر SIYB متوافق.');}
 finally{importFileInput.value='';}
});
document.getElementById('inlineResetAll').addEventListener('click',()=>{
 if(!confirm('تحذير: سيتم حذف جميع التعديلات المحلية وإعادة الشرائح الـ39 إلى المحتوى الأصلي. يفضّل تصدير نسخة احتياطية أولاً. هل تريد المتابعة؟'))return;
 window.SIYBContent.resetAll();setTransferStatus('✓ تمت استعادة جميع الشرائح إلى الأصل');
 if(inlineEditing)setInlineMode(true);
});

stage.addEventListener('click',e=>{
 if(!inlineEditing)return;
 const target=e.target.closest('[data-edit-path]');
 if(!target||target.querySelector('input,textarea'))return;
 e.preventDefault();e.stopPropagation();
 const path=target.dataset.editPath,original=target.textContent;
 const isExtraPoint=target.matches('.user-extra-points > li');
 const multi=isExtraPoint||original.length>65||target.tagName==='P';
 const input=document.createElement(multi?'textarea':'input');
 input.className='inline-edit-input';input.value=original;
 if(multi)input.rows=isExtraPoint?4:Math.min(5,Math.max(2,Math.ceil(original.length/55)));
 target.replaceChildren(input);

 // Long text cards grow with their content while editing; the presentation
 // rendering remains untouched and therefore keeps its normal typography.
 let fontSize=parseFloat(getComputedStyle(target).fontSize)||18;
 let fontTools=null;
 const resizePointEditor=()=>{
  if(!isExtraPoint)return;
  input.style.height='auto';
  input.style.height=Math.max(110,input.scrollHeight+4)+'px';
 };
 if(isExtraPoint){
  fontTools=document.createElement('div');
  fontTools.className='point-font-tools';
  fontTools.setAttribute('aria-label','التحكم بحجم خط النص أثناء التحرير');
  fontTools.innerHTML='<button type="button" data-font-step="-1" title="تصغير الخط">A−</button><span></span><button type="button" data-font-step="1" title="تكبير الخط">A+</button>';
  const fontLabel=fontTools.querySelector('span');
  const applyFontSize=()=>{
   input.style.fontSize=fontSize+'px';
   fontLabel.textContent=Math.round(fontSize)+'px';
   resizePointEditor();
  };
  fontTools.addEventListener('pointerdown',ev=>ev.preventDefault());
  fontTools.addEventListener('click',ev=>{
   const button=ev.target.closest('[data-font-step]');
   if(!button)return;
   fontSize=Math.max(12,Math.min(30,fontSize+Number(button.dataset.fontStep)*2));
   applyFontSize();
  });
  target.appendChild(fontTools);
  applyFontSize();
  input.addEventListener('input',resizePointEditor);
 }
 input.focus();input.setSelectionRange(input.value.length,input.value.length);
 resizePointEditor();
 let committed=false;
 const commit=()=>{
  if(committed)return;committed=true;
  const value=input.value.trim();
  if(value!==original){updateInlinePath(idx,path,value);draw();setInlineMode(true);}
  else{target.textContent=original;}
 };
 input.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'){input.value=original;input.blur();}
  if(ev.key==='Enter'&&!multi){ev.preventDefault();input.blur();}
  if(ev.key==='Enter'&&multi&&!ev.shiftKey){/* Enter inserts a new line in long text. */}
 });
 input.addEventListener('blur',commit);
});
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* Animated numeric counters for slide content (values remain exact) */
const animatedSlides = new Set();
function formatCounterValue(value, decimals, suffix){
  const scale = Math.pow(10, decimals);
  const rounded = Math.round(value * scale) / scale;
  return rounded.toLocaleString('en-US',{
    minimumFractionDigits:decimals,
    maximumFractionDigits:decimals
  }) + suffix;
}
function animateNumericText(root){
  if(!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
    acceptNode(node){
      const parent=node.parentElement;
      if(!parent || !node.nodeValue || !/\d/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      if(parent.closest('.head,button,input,script,style,.steps b,.card-index,.gauge-value,.heroMark,#counter,#section')) return NodeFilter.FILTER_REJECT;
      if(parent.closest('.counting-number')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes=[];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  const tokenPattern=/\d[\d,]*(?:\.\d+)?%?/g;
  nodes.forEach(node=>{
    const original=node.nodeValue;
    let match,last=0,found=false;
    const fragment=document.createDocumentFragment();
    tokenPattern.lastIndex=0;
    while((match=tokenPattern.exec(original))!==null){
      const token=match[0];
      const numericPart=token.endsWith('%')?token.slice(0,-1):token;
      const target=Number(numericPart.replace(/,/g,''));
      if(!Number.isFinite(target)) continue;
      fragment.appendChild(document.createTextNode(original.slice(last,match.index)));
      const decimals=(numericPart.split('.')[1]||'').length;
      const suffix=token.endsWith('%')?'%':'';
      const span=document.createElement('span');
      span.className='counting-number';
      span.textContent=formatCounterValue(0,decimals,suffix);
      span.style.fontVariantNumeric='tabular-nums';
      span.setAttribute('aria-label',token);
      fragment.appendChild(span);
      const duration=1050;
      const start=performance.now();
      const update=(now)=>{
        const progress=Math.min(1,(now-start)/duration);
        const eased=1-Math.pow(1-progress,4); // quick count, smooth landing
        span.textContent=formatCounterValue(target*eased,decimals,suffix);
        if(progress<1) requestAnimationFrame(update);
        else span.textContent=token;
      };
      requestAnimationFrame(update);
      last=match.index+token.length;
      found=true;
    }
    if(found){
      fragment.appendChild(document.createTextNode(original.slice(last)));
      node.parentNode.replaceChild(fragment,node);
    }
  });
}


function sourceTable(headers,rows){
 return `<details class="viz-details"><summary>عرض البيانات التفصيلية كما في الدليل</summary><div class="source-table"><table><thead><tr>${headers.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
}
function metricCard(label,value,color){
 return `<div class="viz-metric" style="--metric-color:${color}"><small>${esc(label)}</small><strong>${esc(value)}</strong></div>`;
}
function renderCostSources(s){
 const rows=s.rows;
 const comps=[
  {label:"المواد المباشرة",coat:3040,vest:2020,color:"#f28a16"},
  {label:"العمالة المباشرة",coat:500,vest:200,color:"#299fcb"}
 ];
 const max=3040;
 let chart=comps.map((c,i)=>`
  <div class="viz-row">
   <div class="viz-label">${c.label}</div>
   <div>
    <div class="viz-legend"><span><i class="viz-dot" style="background:#f28a16"></i>معطف واقٍ من الغبار</span><span><i class="viz-dot" style="background:#299fcb"></i>سترات عمل</span></div>
    <div class="viz-row" style="grid-template-columns:1fr 58px;margin:5px 0">
     <div class="viz-track"><div class="viz-fill" style="--bar-width:${c.coat/max*100}%;--delay:${i*.12}s;background:linear-gradient(90deg,#f28a16,#f5b84c)"></div></div><div class="viz-value">${c.coat.toLocaleString('en-US')}</div>
    </div>
    <div class="viz-row" style="grid-template-columns:1fr 58px;margin:5px 0">
     <div class="viz-track"><div class="viz-fill" style="--bar-width:${c.vest/max*100}%;--delay:${.2+i*.12}s;background:linear-gradient(90deg,#299fcb,#73c9df)"></div></div><div class="viz-value">${c.vest.toLocaleString('en-US')}</div>
    </div>
   </div>
  </div>`).join('');
 const shared=[
  ["الإنتاج الشهري للمعطف","100 وحدة"],
  ["المواد غير المباشرة","5 (مشتركة)"],
  ["العمالة غير المباشرة","950 (مشتركة)"],
  ["المصروفات العامة","1,070 (مشتركة)"],
  ["الإهلاك الشهري","113 (مشتركة)"]
 ];
 return `<div class="viz-wrap slide15-cost-card"><div class="viz-title">مقارنة عناصر التكلفة المباشرة وغير المباشرة</div><p class="viz-subtitle">يمكن تعديل الأشرطة والقيم والألوان من أدوات العنصر البصري في وضع التحرير.</p>${renderExtraVisuals(s)}<p class="viz-caption">تظهر التكاليف غير المباشرة والمصروفات المشتركة كبيانات مستقلة، لأنها ليست مقارنة مباشرة بين المنتجين.</p>${sourceTable(s.headers,rows)}</div>`;
}
function renderChairCost(s){
 const items=[
  ["المواد المباشرة",958,"#f28a16"],
  ["العمالة المباشرة",2000,"#83b51a"],
  ["المصروفات العامة",1500,"#299fcb"],
  ["الإهلاك الشهري",88,"#55595c"]
 ];
 const max=2000;
 return `<div class="viz-wrap"><div class="viz-title">ممّ تتكوّن التكلفة الشهرية؟</div><p class="viz-subtitle">توزيع مكونات تكلفة إنتاج الكراسي المريحة خلال الشهر</p>${renderExtraVisuals(s)}<div class="viz-metric-grid">${metricCard("إجمالي التكلفة الشهرية","4,546","#f28a16")}${metricCard("عدد الكراسي المصنعة","120","#83b51a")}${metricCard("تكلفة الكرسي الواحد","37.88","#299fcb")}</div>${sourceTable(s.headers,s.rows)}</div>`;
}
function renderProductCostExercise(s){
 const colors=[["#f28a16","#f8c36b"],["#83b51a","#b8d66e"],["#299fcb","#8bd4e5"],["#55595c","#a7adb0"]];
 const rows=s.rows;
 const max=Math.max(...rows.map(r=>Number(r[3])));
 return `<div class="viz-wrap"><div class="viz-title">مقارنة تكلفة المنتجات</div><p class="viz-subtitle">توزيع تكلفة المواد المباشرة وغير المباشرة، ثم إجمالي تكلفة الوحدة</p>${renderExtraVisuals(s)}<p class="viz-caption">تعرض الأشرطة مقارنة المواد المباشرة وغير المباشرة لكل منتج، ويمكن تعديل بياناتها وألوانها من المودال.</p>${sourceTable(["المنتج","المواد المباشرة","غير المباشرة","الإجمالية"],rows)}<p class="callout" data-edit-path="activity">${esc(s.activity)}</p></div>`;
}
function renderTimeline(s){
 return `<div class="viz-wrap"><div class="viz-title">خطة التطبيق على أربعة أسابيع</div><p class="viz-subtitle">مسار متدرج من تحديث السجلات إلى مراجعة السعر</p><div class="viz-timeline">${s.rows.map((r,i)=>{const colors=["#f28a16","#83b51a","#299fcb","#55595c"];return `<div class="viz-week" style="--week-color:${colors[i%4]};--delay:${i*.16}s"><i class="viz-week-dot"></i><div class="viz-week-card"><b>${esc(r[1])}</b><span>${esc(r[0])}</span><small>دليل الإنجاز: ${esc(r[2])}</small></div></div>`}).join('')}</div>${sourceTable(s.headers,s.rows)}</div>`;
}
function renderTableVisualization(s){
 if(s.title.includes("دار الأزياء")) return renderCostSources(s);
 if(s.title.includes("الكرسي المريح")) return renderChairCost(s);
 if(s.title.includes("مراجعة وخطة التطبيق")) return renderTimeline(s);
 return `<div class="viz-wrap"><div class="viz-title">${esc(s.title)}</div>${sourceTable(s.headers,s.rows)}</div>`;
}


function renderTotalGauge(s){
 const m=(s.result||"").match(/(\d[\d,]*(?:\.\d+)?)(%)?\s*$/);
 if(!m) return "";
 const raw=m[1],suffix=m[2]||"",target=Number(raw.replace(/,/g,""));
 if(!Number.isFinite(target)) return "";
 let max;
 if(suffix==="%") max=Math.max(5,Math.ceil(target/5)*5);
 else if(target<=1) max=1;
 else if(target<=10) max=Math.ceil(target);
 else if(target<=100) max=Math.ceil(target/10)*10;
 else max=Math.ceil(target/500)*500;
 const circumference=2*Math.PI*70;
 const label=s.result.replace(/\s*=\s*[\d,]+(?:\.\d+)?%?\s*$/,"");
 const ticks=Array.from({length:11},(_,i)=>{const a=(-135+i*27)*Math.PI/180;const x1=100+82*Math.cos(a),y1=100+82*Math.sin(a),x2=100+88*Math.cos(a),y2=100+88*Math.sin(a);return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"/>`}).join("");
 return `<div class="total-gauge-wrap" data-gauge-target="${target}" data-gauge-max="${max}" data-gauge-suffix="${suffix}" data-gauge-decimals="${(raw.split('.')[1]||'').length}">
  <svg class="total-gauge" viewBox="0 0 200 200" role="img" aria-label="عداد دائري للقيمة النهائية ${esc(raw+suffix)}">
   <defs><linearGradient id="siybGaugeGradient" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f28a16"/><stop offset="36%" stop-color="#83b51a"/><stop offset="68%" stop-color="#299fcb"/><stop offset="100%" stop-color="#55595c"/></linearGradient></defs>
   <circle class="gauge-track" cx="100" cy="100" r="70"/>
   <circle class="gauge-progress" cx="100" cy="100" r="70" style="stroke-dasharray:${circumference};stroke-dashoffset:${circumference}"/>
   <g class="gauge-tick">${ticks}</g>
   <text class="gauge-value" x="100" y="105" text-anchor="middle">0${suffix}</text>
   <text class="gauge-unit" x="100" y="127" text-anchor="middle">المجموع النهائي</text>
  </svg>
  <div class="gauge-caption">${esc(label)}</div>
  <div class="gauge-scale">مؤشر بصري من 0 إلى ${max}${suffix}</div>
 </div>`;
}
function animateCircularGauge(root){
 const wrap=root?.querySelector(".total-gauge-wrap");
 if(!wrap || wrap.dataset.started==="1") return;
 wrap.dataset.started="1";
 const target=Number(wrap.dataset.gaugeTarget),max=Number(wrap.dataset.gaugeMax)||50;
 const decimals=Number(wrap.dataset.gaugeDecimals)||0,suffix=wrap.dataset.gaugeSuffix||"";
 const value=wrap.querySelector(".gauge-value"),arc=wrap.querySelector(".gauge-progress");
 const circumference=2*Math.PI*70,finalOffset=circumference*(1-Math.max(0,Math.min(1,target/max)));
 const start=performance.now(),duration=1650;
 const format=n=>n.toLocaleString("en-US",{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+suffix;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const update=now=>{
  const p=reduced?1:Math.min(1,(now-start)/duration),eased=1-Math.pow(1-p,4);
  value.textContent=format(target*eased);
  arc.style.strokeDashoffset=String(circumference-(circumference-finalOffset)*eased);
  if(p<1) requestAnimationFrame(update);
  else{value.textContent=format(target);arc.style.strokeDashoffset=String(finalOffset);wrap.classList.add("is-running")}
 };
 requestAnimationFrame(update);
}



function renderExtraTables(slide,slideIndex){
 const tables=Array.isArray(slide.extraTables)?slide.extraTables:[];
 if(!tables.length)return '';
 return '<section class="user-extra-tables">'+tables.map((table,tableIndex)=>{
  const rows=Array.isArray(table.rows)&&table.rows.length?table.rows:[['عنوان العمود 1','عنوان العمود 2'],['','']];
  const columnCount=Math.max(1,...rows.map(row=>Array.isArray(row)?row.length:0));
  const widths=Array.isArray(table.columnWidths)?table.columnWidths:[];
  const heights=Array.isArray(table.rowHeights)?table.rowHeights:[];
  const title=String(table.title||'');
  const toolbar=inlineEditing?`<div class="table-editor-toolbar">
   <div class="table-toolbar-group"><span class="table-toolbar-label">جدول</span>
    <button type="button" data-table-action="add-row">＋ إضافة صف</button>
    <button type="button" data-table-action="add-col">＋ إضافة عمود</button>
   </div>
   <div class="table-toolbar-group">
    <button type="button" data-table-action="delete-row">حذف الصف المحدد</button>
    <button type="button" data-table-action="delete-col">حذف العمود المحدد</button>
    <button type="button" data-table-action="delete-table">حذف الجدول</button>
   </div>
  </div>`:'';
  const colgroup='<colgroup>'+Array.from({length:columnCount},(_,c)=>`<col style="${Number(widths[c])>0?`width:${Math.max(8,Math.min(80,Number(widths[c])))}%`:''}">`).join('')+'</colgroup>';
  const tableRows=rows.map((row,r)=>{
   const cells=Array.from({length:columnCount},(_,c)=>{
    const value=esc(String(Array.isArray(row)?row[c]??'':''));
    const tag=r===0?'th':'td';
    const resize=c<columnCount-1&&inlineEditing?`<span class="table-col-resize" data-table-resize="col" data-col-index="${c}" contenteditable="false" tabindex="-1" aria-hidden="true"></span>`:'';
    const rowResize=c===0&&inlineEditing?`<span class="table-row-resize" data-table-resize="row" data-row-index="${r}" contenteditable="false" tabindex="-1" aria-hidden="true"></span>`:'';
    return `<${tag} data-table-cell data-table-index="${tableIndex}" data-row-index="${r}" data-col-index="${c}" ${inlineEditing?'contenteditable="true" spellcheck="false"':''}>${value}${resize}${rowResize}</${tag}>`;
   }).join('');
   return `<tr style="${Number(heights[r])>0?`height:${Math.max(42,Math.min(400,Number(heights[r])))}px`:''}">${cells}</tr>`;
  }).join('');
  return `<article class="user-extra-table" data-table-index="${tableIndex}" data-sequence-key="extraTables.${tableIndex}">
   ${toolbar}
   <h3 class="table-title" data-table-title data-table-index="${tableIndex}" ${inlineEditing?'contenteditable="true" spellcheck="false"':''}>${title||'جدول جديد'}</h3>
   <div class="table-scroll"><table>${colgroup}<tbody>${tableRows}</tbody></table></div>
   ${inlineEditing?'<div class="table-editor-hint">انقر داخل الخلايا لتحرير النص، واسحب حواف الأعمدة والصفوف لتغيير أحجامها</div>':''}
  </article>`;
 }).join('')+'</section>';
}

function renderExtraVisuals(s){
 const blocks=Array.isArray(s.extraVisuals)?s.extraVisuals:[];
 if(!blocks.length)return '';
 return '<section class="user-extra-visuals">'+blocks.map((block,index)=>{
  const title=esc(block.title||'');
  // Editing controls must never leak into presentation mode.
  // Keep edit and delete together so every managed visual card behaves consistently.
  const controls=inlineEditing?`<div class="visual-item-tools"><button type="button" class="visual-edit-button" data-visual-edit="${index}" title="تعديل العنصر" aria-label="تعديل العنصر">✎ تحرير</button><button type="button" class="visual-delete-button" data-visual-delete="${index}" title="حذف العنصر" aria-label="حذف العنصر">× حذف</button></div>`:'';
  if(block.type==='progress'){
   const items=Array.isArray(block.items)?block.items:[];
   return `<article class="user-visual-card visual-progress-card"><div class="visual-card-heading"><h3>${title}</h3>${controls}</div><div class="visual-progress-list">${items.map(item=>{
    const value=Math.max(0,Number(item.value)||0),max=Math.max(1,Number(item.max)||1);
    const pct=Math.max(0,Math.min(100,value/max*100));
    return `<div class="visual-progress-item"><div class="visual-progress-meta"><span>${esc(item.label||'')}</span><strong>${value.toLocaleString('en-US')} / ${max.toLocaleString('en-US')}</strong></div><div class="visual-progress-track"><span style="--progress-pct:${pct}%;--progress-color:${safeVisualColor(item.color)}"></span></div></div>`;
   }).join('')}</div></article>`;
  }
  if(block.type==='counter'){
   const value=Number(block.value)||0,decimals=Math.max(0,Math.min(3,Number(block.decimals)||0));
   const formatted=value.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
   return `<article class="user-visual-card visual-counter-card"><div class="visual-card-heading"><h3>${title}</h3>${controls}</div><div class="visual-counter-value" data-counter-target="${value}" data-counter-decimals="${decimals}" data-counter-suffix="${esc(block.suffix||'')}" style="--counter-color:${safeVisualColor(block.color)}"><span class="visual-counter-number">${formatted}</span><span class="visual-counter-suffix">${esc(block.suffix||'')}</span></div></article>`;
  }
  if(block.type==='comparison'){
   const a=esc(block.seriesA||'السلسلة الأولى'),b=esc(block.seriesB||'السلسلة الثانية');
   const rows=Array.isArray(block.items)?block.items:[];
   return `<article class="user-visual-card visual-comparison-card"><div class="visual-card-heading"><h3>${title}</h3>${controls}</div><div class="visual-comparison-legend"><span><i style="--legend-color:${safeVisualColor(block.colorA)}"></i>${a}</span><span><i style="--legend-color:${safeVisualColor(block.colorB)}"></i>${b}</span></div><div class="visual-comparison-list">${rows.map(item=>{const av=Math.max(0,Number(item.valueA)||0),bv=Math.max(0,Number(item.valueB)||0),max=Math.max(1,av,bv),pa=av/max*100,pb=bv/max*100;return `<div class="visual-comparison-row"><b>${esc(item.label||'')}</b><div class="visual-comparison-bars"><div class="visual-comparison-track"><span style="--bar-width:${pa}%;--bar-color:${safeVisualColor(block.colorA)}"></span></div><strong>${av.toLocaleString('en-US')}</strong><div class="visual-comparison-track"><span style="--bar-width:${pb}%;--bar-color:${safeVisualColor(block.colorB)}"></span></div><strong>${bv.toLocaleString('en-US')}</strong></div></div>`}).join('')}</div></article>`;
  }
  if(block.type==='gauge'){
   const value=Math.max(0,Number(block.value)||0),max=Math.max(0.000001,Number(block.max)||100),pct=Math.max(0,Math.min(100,value/max*100)),circ=2*Math.PI*48,offset=circ-(pct/100*circ);
   const gradientId=`siyb-user-gauge-${Math.max(0,slides.indexOf(s))}-${index}`;const stroke=block.gradient?`url(#${gradientId})`:safeVisualColor(block.color);const defs=block.gradient?`<defs><linearGradient id="${gradientId}" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="${safeVisualColor(block.color)}"/><stop offset="50%" stop-color="${safeVisualColor(block.color2||'#83b51a')}"/><stop offset="100%" stop-color="${safeVisualColor(block.color3||'#299fcb')}"/></linearGradient></defs>`:'';const gaugeMain=block.displayMode==='value'?value.toLocaleString('en-US',{maximumFractionDigits:3})+(block.suffix||''):pct.toFixed(0)+'%';const gaugeSub=block.displayMode==='value'?'من 0 إلى '+max.toLocaleString('en-US')+(block.suffix||''):value.toLocaleString('en-US')+' / '+max.toLocaleString('en-US');return `<article class="user-visual-card visual-gauge-card"><div class="visual-card-heading"><h3>${title}</h3>${controls}</div><div class="visual-gauge-wrap"><svg viewBox="0 0 120 120" role="img" aria-label="${esc(block.label||title)}">${defs}<circle class="visual-gauge-track" cx="60" cy="60" r="48"></circle><circle class="visual-gauge-arc" cx="60" cy="60" r="48" style="--gauge-color:${safeVisualColor(block.color)};--gauge-offset:${offset};--gauge-circ:${circ};stroke:${stroke}" data-gauge-target="${pct}"></circle></svg><div class="visual-gauge-center"><strong>${esc(gaugeMain)}</strong><span>${esc(gaugeSub)}</span></div></div>${block.label?`<p class="visual-gauge-label">${esc(block.label)}</p>`:''}</article>`;
  }
  return '';
 }).join('')+'</section>';
}
function safeVisualColor(color){
 const value=String(color||'#299fcb');
 return /^#[0-9a-fA-F]{6}$/.test(value)?value:'#299fcb';
}
function animateExtraVisualCounters(root){
 if(!root||inlineEditing||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 root.querySelectorAll('.visual-counter-value[data-counter-target]').forEach(node=>{
  if(node.dataset.animated==='1')return;
  node.dataset.animated='1';
  const target=Number(node.dataset.counterTarget)||0;
  const decimals=Math.max(0,Math.min(3,Number(node.dataset.counterDecimals)||0));
  const suffix=node.dataset.counterSuffix||'';
  const number=node.querySelector('.visual-counter-number');
  if(!number)return;
  const start=performance.now(),duration=1100;
  const tick=now=>{
   const p=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-p,4);
   number.textContent=(target*eased).toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
   if(p<1)requestAnimationFrame(tick);
   else number.textContent=target.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
  };
  number.textContent=(0).toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
  requestAnimationFrame(tick);
 });
}


function animateExtraVisualGauges(root){
 if(!root||inlineEditing||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 root.querySelectorAll('.visual-gauge-arc[data-gauge-target]').forEach(arc=>{
  if(arc.dataset.animated==='1')return;arc.dataset.animated='1';
  const target=Number(arc.dataset.gaugeTarget)||0,circ=Number(arc.style.getPropertyValue('--gauge-circ'))||301.592;
  const start=performance.now(),duration=1000;
  const tick=now=>{const p=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-p,3),offset=circ-(target*ease/100*circ);arc.style.strokeDashoffset=String(offset);if(p<1)requestAnimationFrame(tick);};
  arc.style.strokeDashoffset=String(circ);requestAnimationFrame(tick);
 });
}


/* Phase 27 — branching flowchart model, SVG renderer and editor */
function defaultFlowchart(){
 return {title:'مخطط جديد',orientation:'vertical',nodes:[
  {id:'n1',type:'process',text:'انقر هنا واكتب النص',x:550,y:120},
  {id:'n2',type:'process',text:'الخطوة التالية',x:550,y:300},
  {id:'n3',type:'process',text:'النتيجة',x:550,y:480}
 ],edges:[{from:'n1',to:'n2',label:''},{from:'n2',to:'n3',label:''}]};
}

const FC_NODE_PALETTES={
 sky:{label:'أزرق سماوي',fill:'#e7f3fa',stroke:'#329bc5'},
 blue:{label:'أزرق',fill:'#dbeafe',stroke:'#2563eb'},
 teal:{label:'فيروزي',fill:'#ccfbf1',stroke:'#0d9488'},
 green:{label:'أخضر',fill:'#dcfce7',stroke:'#16a34a'},
 amber:{label:'ذهبي',fill:'#fef3c7',stroke:'#d97706'},
 orange:{label:'برتقالي',fill:'#ffedd5',stroke:'#ea580c'},
 rose:{label:'وردي',fill:'#ffe4e6',stroke:'#e11d48'},
 violet:{label:'بنفسجي',fill:'#ede9fe',stroke:'#7c3aed'},
 slate:{label:'رمادي مزرق',fill:'#e2e8f0',stroke:'#475569'}
};
function renderFcColorPalette(selected='sky'){
 return Object.entries(FC_NODE_PALETTES).map(([key,p])=>
  `<button type="button" class="fc-color-swatch${key===selected?' is-active':''}" data-fc-node-color="${key}" title="${p.label}" aria-label="${p.label}" aria-pressed="${key===selected}" style="--swatch-fill:${p.fill};--swatch-stroke:${p.stroke}"></button>`
 ).join('');
}
function cleanFlowchartData(input){
 const base=defaultFlowchart(),data=input&&typeof input==='object'?input:base;
 const nodes=Array.isArray(data.nodes)?data.nodes:base.nodes;
 const cleanNodes=nodes.slice(0,30).map((n,i)=>({
  id:String(n.id||('n'+(i+1))).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,32)||('n'+(i+1)),
  type:['start','end','process','decision','io'].includes(n.type)?n.type:'process',
  text:String(n.text||'').slice(0,90),
  color:Object.prototype.hasOwnProperty.call(FC_NODE_PALETTES,n.color)?n.color:'sky',
  x:Math.max(70,Math.min(1030,Number(n.x)||500)),
  y:Math.max(45,Math.min(650,Number(n.y)||100+i*90))
 }));
 const ids=new Set(cleanNodes.map(n=>n.id));
 const edges=(Array.isArray(data.edges)?data.edges:[]).slice(0,60).filter(e=>ids.has(String(e.from))&&ids.has(String(e.to))&&e.from!==e.to).map(e=>({from:String(e.from),to:String(e.to),label:String(e.label||'').slice(0,24),arrow:e.arrow!==false,bend:Math.max(-120,Math.min(120,Number(e.bend)||0))}));
 return {title:String(data.title||'مخطط انسيابي').slice(0,90),orientation:data.orientation==='horizontal'?'horizontal':'vertical',nodes:cleanNodes,edges};
}
function flowNodeShape(node){
 const x=node.x,y=node.y,p=FC_NODE_PALETTES[node.color]||FC_NODE_PALETTES.sky;
 const paint=`style="fill:${p.fill};stroke:${p.stroke}"`;
 if(node.type==='start'||node.type==='end')return `<rect class="fc-node fc-${node.type}" ${paint} x="${x-86}" y="${y-31}" width="172" height="62" rx="31"/>`;
 if(node.type==='decision')return `<path class="fc-node fc-decision" ${paint} d="M ${x} ${y-49} L ${x+100} ${y} L ${x} ${y+49} L ${x-100} ${y} Z"/>`;
 if(node.type==='io')return `<path class="fc-node fc-io" ${paint} d="M ${x-78} ${y-34} L ${x+92} ${y-34} L ${x+78} ${y+34} L ${x-92} ${y+34} Z"/>`;
 return `<rect class="fc-node fc-process" ${paint} x="${x-90}" y="${y-34}" width="180" height="68" rx="12"/>`;
}
function flowTextLines(text){
 const words=String(text||'').split(/\s+/),lines=['',''];
 words.forEach(word=>{let slot=lines[0].length<=lines[1].length?0:1;lines[slot]+=(lines[slot]?' ':'')+word;});
 return lines.map(x=>x.length>25?x.slice(0,24)+'…':x);
}
function renderFlowchartSvg(raw,preview=false){
 const renderChartIndex=raw?.__chartIndex;
 const data=cleanFlowchartData(raw),nodes=data.nodes,byId=new Map(nodes.map(n=>[n.id,n]));
 const width=1100,height=720;
 const arrowMarkerId='fcArrow'+(preview?'Preview':'')+(renderChartIndex===undefined?'Standalone':String(renderChartIndex));
 const edgeMarkup=data.edges.map(edge=>{
  const a=byId.get(edge.from),b=byId.get(edge.to);if(!a||!b)return '';
  const aw=a.type==='decision'?100:92,bw=b.type==='decision'?100:92;
  const ah=a.type==='decision'?49:35,bh=b.type==='decision'?49:35;
  const dx=b.x-a.x,dy=b.y-a.y;
  let sx=a.x,sy=a.y,ex=b.x,ey=b.y,path='',mx=0,my=0;
  const bend=Number(edge.bend)||0;
  if(Math.abs(dy)>=Math.abs(dx)){
   const direction=dy>=0?1:-1;
   sy=a.y+direction*ah;ey=b.y-direction*bh;
   const trunkY=(sy+ey)/2+bend;
   path=`M ${sx} ${sy} L ${sx} ${trunkY} L ${ex} ${trunkY} L ${ex} ${ey}`;
   mx=(sx+ex)/2;my=trunkY;
  }else{
   const direction=dx>=0?1:-1;
   sx=a.x+direction*aw;ex=b.x-direction*bw;
   const trunkX=(sx+ex)/2+bend;
   path=`M ${sx} ${sy} L ${trunkX} ${sy} L ${trunkX} ${ey} L ${ex} ${ey}`;
   mx=trunkX;my=(sy+ey)/2;
  }
  const marker=edge.arrow===false?'':'marker-end="url(#'+arrowMarkerId+')"';
  return `<g ${!preview&&inlineEditing?`data-fc-edge-index="${data.edges.indexOf(edge)}" class="fc-edge-pick"`:''}><path class="fc-edge" d="${path}" ${marker}/>${edge.label?`<text class="fc-edge-label" x="${mx+8}" y="${my-8}">${esc(edge.label)}</text>`:''}</g>`;
 }).join('');
 const nodeMarkup=nodes.map(n=>{
  const lines=flowTextLines(n.text);
  return `<g ${preview?`class="fc-drag-node" data-fc-drag-id="${esc(n.id)}"`:(!preview&&inlineEditing?`class="fc-slide-node" data-fc-slide-node="${esc(n.id)}"`:'')}>${flowNodeShape(n)}${!preview&&inlineEditing&&fcRepairSelection.chartIndex===renderChartIndex&&fcRepairSelection.nodeId===n.id?`<g class="fc-connection-points" aria-hidden="true"><circle cx="${n.x}" cy="${n.y- (n.type==='decision'?49:35)}" r="5"/><circle cx="${n.x}" cy="${n.y+ (n.type==='decision'?49:35)}" r="5"/><circle cx="${n.x-(n.type==='decision'?100:92)}" cy="${n.y}" r="5"/><circle cx="${n.x+(n.type==='decision'?100:92)}" cy="${n.y}" r="5"/></g>`:''}${!preview&&inlineEditing?`<g class="fc-slide-drag-handle" data-fc-slide-drag-id="${esc(n.id)}" aria-label="اسحب لتحريك المستطيل" transform="translate(${n.x-74} ${n.y-22})"><rect class="fc-grip-hit-area" x="-15" y="-17" width="33" height="40" rx="8" fill="transparent" stroke="none"/><circle cx="-3" cy="-5" r="1.8" fill="#829eaa"/><circle cx="5" cy="-5" r="1.8" fill="#829eaa"/><circle cx="-3" cy="3" r="1.8" fill="#829eaa"/><circle cx="5" cy="3" r="1.8" fill="#829eaa"/><circle cx="-3" cy="11" r="1.8" fill="#829eaa"/><circle cx="5" cy="11" r="1.8" fill="#829eaa"/></g>`:''}<foreignObject x="${n.x-86}" y="${n.y-30}" width="172" height="60"><div xmlns="http://www.w3.org/1999/xhtml" class="fc-node-edit" ${!preview&&inlineEditing?`contenteditable="true" data-fc-inline-text="${esc(n.id)}"`:''}>${esc(n.text)}</div></foreignObject></g>`;
 }).join('');
 const guideMarkup=!preview&&fcSlideDragState&&fcSlideDragState.chartIndex===renderChartIndex&&fcSlideDragState.guides?fcSlideDragState.guides.map(g=>g.axis==='x'?`<line class="fc-alignment-guide" x1="${g.value}" y1="8" x2="${g.value}" y2="${height-8}"/>`:`<line class="fc-alignment-guide" x1="8" y1="${g.value}" x2="${width-8}" y2="${g.value}"/>`).join(''):'';
 return `<svg class="${preview?'flowchart-preview-svg':'user-flowchart-svg'}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(data.title)}"><defs><marker id="${arrowMarkerId}" viewBox="0 0 12 12" markerWidth="7" markerHeight="7" refX="11" refY="6" markerUnits="strokeWidth" orient="auto"><path d="M0 0 L12 6 L0 12 Z" fill="#668795" stroke="#668795" stroke-width="0.5"/></marker></defs>${guideMarkup}${edgeMarkup}${nodeMarkup}</svg>`;
}
function renderExtraFlowcharts(slide){
 const charts=Array.isArray(slide.extraFlowcharts)?slide.extraFlowcharts:[];
 if(!charts.length)return '';
 return '<section class="user-extra-flowcharts">'+charts.map((chart,index)=>{
  const data=cleanFlowchartData(chart);
  const tools=inlineEditing?`<div class="flowchart-tools"><button type="button" class="flowchart-delete-icon" data-flowchart-delete="${index}" title="حذف المخطط" aria-label="حذف المخطط"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`:'';
  const selected=inlineEditing&&typeof fcRepairSelection!=='undefined'&&fcRepairSelection.chartIndex===index;
  const hasNode=selected&&!!fcRepairSelection.nodeId,hasEdge=selected&&fcRepairSelection.edgeIndex!==null;
  const context=inlineEditing?`<div class="fc-context-toolbar" data-fc-toolbar="${index}" hidden><span class="fc-toolbar-caption">${hasNode?'تحرير المستطيل المحدد':hasEdge?'تحرير الرابط المحدد':'أدوات المخطط — اختر مستطيلاً أو رابطاً'}</span><button type="button" class="fc-delete-selected-node fc-icon-only" data-fc-node-delete ${hasNode?'':'disabled'} title="حذف المستطيل المحدد" aria-label="حذف المستطيل المحدد"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7"/></svg></button><button type="button" data-fc-auto-layout title="ترتيب التفرعات مع تقليل تقاطع الأسهم">ترتيب تلقائي</button><button type="button" data-fc-add-link title="إضافة رابط من المستطيل المحدد" ${hasNode?'':'disabled'}>＋ إضافة رابط</button><button type="button" data-fc-color-toggle title="تغيير لون المستطيل المحدد" aria-label="تغيير لون المستطيل المحدد" ${hasNode?'':'disabled'}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18h1.4a2.1 2.1 0 0 0 1.5-3.6 1.7 1.7 0 0 1 1.2-2.9H18a3 3 0 0 0 3-3c0-4.7-4-8.5-9-8.5Z"/><circle cx="7.5" cy="10" r="1" fill="currentColor"/><circle cx="10" cy="6.8" r="1" fill="currentColor"/><circle cx="14.5" cy="7.2" r="1" fill="currentColor"/></svg></button><div class="fc-color-palette" data-fc-color-popover hidden role="group" aria-label="ألوان المستطيل">${renderFcColorPalette(hasNode?(slides[idx]?.extraFlowcharts?.[index]?.nodes?.find(n=>n.id===fcRepairSelection.nodeId)?.color||'sky'):'sky')}</div><button type="button" data-fc-branch="right" ${hasNode?'':'disabled'}>＋ يمين</button><button type="button" data-fc-branch="left" ${hasNode?'':'disabled'}>＋ يسار</button><button type="button" data-fc-branch="up" ${hasNode?'':'disabled'}>＋ أعلى</button><button type="button" data-fc-branch="down" ${hasNode?'':'disabled'}>＋ أسفل</button><button type="button" data-fc-edge-toggle ${hasEdge?'':'disabled'}>تبديل سهم/خط</button><button type="button" data-fc-edge-delete ${hasEdge?'':'disabled'}>حذف الرابط</button><label>ضبط المسار <input type="range" min="-100" max="100" value="${hasEdge?(slides[idx]?.extraFlowcharts?.[index]?.edges?.[fcRepairSelection.edgeIndex]?.bend??0):0}" data-fc-bend ${hasEdge?'':'disabled'}></label><button type="button" data-fc-bend-reset ${hasEdge?'':'disabled'} title="إعادة السهم إلى مساره الطبيعي">↺ افتراضي</button></div>`:''; return `<article class="user-flowchart" data-flowchart-index="${index}">${tools}${context}${renderFlowchartSvg(data,false)}${inlineEditing?'<p class="flowchart-help">تظهر أدوات المخطط هنا مباشرة. اختر مستطيلاً أو رابطاً لتفعيل أدوات التعديل المناسبة، وانقر داخل المستطيل لتعديل النص.</p>':''}</article>`;
 }).join('')+'</section>';
}


let fcRepairSelection={chartIndex:null,nodeId:null,edgeIndex:null};
let fcSlideDragState=null;
let fcPendingLink=null;
const FC_TOOLBAR_ICONS={
 '[data-fc-node-delete]':['حذف المستطيل','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7"/></svg>'],
 '[data-fc-auto-layout]':['ترتيب تلقائي','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 12h14M5 12v4m14-4v4"/></svg>'],
 '[data-fc-add-link]':['إضافة رابط','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20l1.1-1.1"/></svg>'],
 '[data-fc-color-toggle]':['تغيير لون المستطيل','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 0 18h1.4a2 2 0 0 0 1.4-3.4 1.7 1.7 0 0 1 1.2-2.9H18a3 3 0 0 0 3-3c0-4.7-4-8.7-9-8.7Z"/><circle cx="7.5" cy="10" r="1" fill="currentColor"/><circle cx="10" cy="7" r="1" fill="currentColor"/><circle cx="14.5" cy="7.5" r="1" fill="currentColor"/></svg>'],
 '[data-fc-branch="right"]':['إضافة يمين','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>'],
 '[data-fc-branch="left"]':['إضافة يسار','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12H5m6-6-6 6 6 6"/></svg>'],
 '[data-fc-branch="up"]':['إضافة أعلى','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V5m-6 6 6-6 6 6"/></svg>'],
 '[data-fc-branch="down"]':['إضافة أسفل','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>'],
 '[data-fc-edge-toggle]':['تبديل سهم/خط','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h15"/><path d="M13 6l6 6-6 6" fill="currentColor" stroke="currentColor"/><path d="M3 5v14" opacity=".35"/></svg>'],
 '[data-fc-edge-delete]':['حذف الرابط','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13"/></svg>'],
 '[data-fc-bend-reset]':['إعادة المسار','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12a8 8 0 1 0 2-5.3L4 9m0-5v5h5"/></svg>']
};
function compactFlowchartToolbar(toolbar){
 Object.entries(FC_TOOLBAR_ICONS).forEach(([selector,item])=>{
  const button=toolbar.querySelector(selector);if(!button)return;
  button.title=item[0];button.setAttribute('aria-label',item[0]);button.innerHTML=item[1];
 });
 const range=toolbar.querySelector('[data-fc-bend]'),label=range?.closest('label');
 if(label){label.title='ضبط مسار الرابط';label.setAttribute('aria-label','ضبط مسار الرابط');}
}
function positionFlowchartToolbar(article,anchor,toolbar){
 if(!article||!anchor||!toolbar)return;
 toolbar.hidden=false;compactFlowchartToolbar(toolbar);
 const ar=article.getBoundingClientRect(),nr=anchor.getBoundingClientRect();
 const pad=8,gap=10,maxW=Math.max(190,Math.min(310,article.clientWidth-16));
 toolbar.style.maxWidth=maxW+'px';toolbar.style.left='0px';toolbar.style.top='0px';toolbar.style.right='auto';
 const tw=Math.min(toolbar.offsetWidth||maxW,maxW),th=toolbar.offsetHeight||72;
 const x=nr.left-ar.left,y=nr.top-ar.top;
 const rightSpace=article.clientWidth-(x+nr.width)-pad,leftSpace=x-pad;
 let left=rightSpace>=tw+gap?x+nr.width+gap:leftSpace>=tw+gap?x-tw-gap:Math.max(pad,Math.min(article.clientWidth-tw-pad,x+(nr.width-tw)/2));
 let top=Math.max(pad,Math.min(Math.max(pad,article.clientHeight-th-pad),y+(nr.height-th)/2));
 toolbar.style.left=left+'px';toolbar.style.top=top+'px';
}


// Convert screen coordinates through the SVG viewBox transform. This avoids
// pointer jumps when the SVG is scaled, letterboxed, or displayed responsively.
function fcPointerToSvg(svg,clientX,clientY){
 const matrix=svg?.getScreenCTM?.();
 if(matrix){
  const point=svg.createSVGPoint();point.x=clientX;point.y=clientY;
  return point.matrixTransform(matrix.inverse());
 }
 const rect=svg.getBoundingClientRect();
 return {x:(clientX-rect.left)/rect.width*1100,y:(clientY-rect.top)/rect.height*720};
}
function fcSnapNodePosition(chart,node,nodeX,nodeY){
 // Grid snapping plus alignment guides against peer node centers.
 let x=Math.round(nodeX/10)*10,y=Math.round(nodeY/10)*10;
 const peers=chart.nodes.filter(other=>other.id!==node.id);
 const guides=[],alignTolerance=9;
 for(const other of peers){
  if(Math.abs(x-other.x)<=alignTolerance){x=other.x;guides.push({axis:'x',value:other.x});}
  if(Math.abs(y-other.y)<=alignTolerance){y=other.y;guides.push({axis:'y',value:other.y});}
 }
 const halfW=node.type==='decision'?100:node.type==='io'?92:(node.type==='start'||node.type==='end'?86:90);
 const halfH=node.type==='decision'?49:(node.type==='start'||node.type==='end'?31:34);
 return {x:Math.max(halfW+8,Math.min(1100-halfW-8,x)),y:Math.max(halfH+8,Math.min(720-halfH-8,y)),guides};
}
document.addEventListener('pointerdown',function(ev){
 if(!inlineEditing||ev.target.closest?.('[data-fc-inline-text]'))return;
 const handle=ev.target.closest&&ev.target.closest('[data-fc-slide-drag-id]');
 const nodeGroup=ev.target.closest&&ev.target.closest('[data-fc-slide-node]');
 if(!handle&&!nodeGroup)return;
 const article=(handle||nodeGroup).closest('[data-flowchart-index]');
 const svg=handle?handle.ownerSVGElement:nodeGroup?.ownerSVGElement;
 if(!article||!svg)return;
 const chartIndex=Number(article.dataset.flowchartIndex);
 const nodeId=handle?handle.dataset.fcSlideDragId:nodeGroup.dataset.fcSlideNode;
 const chart=slides[idx]?.extraFlowcharts?.[chartIndex];
 const node=chart?.nodes?.find(n=>n.id===nodeId);
 if(!node)return;
 const pointer=fcPointerToSvg(svg,ev.clientX,ev.clientY);
 fcSlideDragState={chartIndex,nodeId,pointerId:ev.pointerId,offsetX:node.x-pointer.x,offsetY:node.y-pointer.y,moved:false,guides:[]};
 fcRepairSelection={chartIndex,nodeId,edgeIndex:null};
 const toolbar=article.querySelector('[data-fc-toolbar]');
 if(toolbar){
  if(handle)toolbar.hidden=true;
  else positionFlowchartToolbar(article,handle||nodeGroup,toolbar);
  const caption=toolbar.querySelector('.fc-toolbar-caption');if(caption)caption.textContent='تحرير المستطيل المحدد';
  toolbar.querySelector('[data-fc-node-delete]').disabled=false;
  toolbar.querySelectorAll('[data-fc-branch]').forEach(b=>b.disabled=false);
  const addLink=toolbar.querySelector('[data-fc-add-link]');if(addLink)addLink.disabled=false;
  const colorButton=toolbar.querySelector('[data-fc-color-toggle]');if(colorButton)colorButton.disabled=false;
  toolbar.querySelector('[data-fc-edge-toggle]').disabled=true;
  toolbar.querySelector('[data-fc-edge-delete]').disabled=true;
  toolbar.querySelector('[data-fc-bend]').disabled=true;
  const reset=toolbar.querySelector('[data-fc-bend-reset]');if(reset)reset.disabled=true;
 }
 handle?.style.setProperty('touch-action','none');
 ev.preventDefault();ev.stopPropagation();
},true);
document.addEventListener('pointermove',function(ev){
 if(!fcSlideDragState||ev.pointerId!==fcSlideDragState.pointerId)return;
 const {chartIndex,nodeId,offsetX,offsetY}=fcSlideDragState;
 const chart=slides[idx]?.extraFlowcharts?.[chartIndex];
 const article=stage.querySelector('.slide.active [data-flowchart-index="'+chartIndex+'"]');
 const svg=article?.querySelector('.user-flowchart-svg');
 const node=chart?.nodes?.find(n=>n.id===nodeId);
 if(!svg||!node)return;
 const pointer=fcPointerToSvg(svg,ev.clientX,ev.clientY);
 const next=fcSnapNodePosition(chart,node,pointer.x+offsetX,pointer.y+offsetY);
 fcSlideDragState.guides=next.guides;
 if(Math.abs(node.x-next.x)<0.1&&Math.abs(node.y-next.y)<0.1){
  const guideSvg=renderFlowchartSvg(Object.assign({},chart,{__chartIndex:chartIndex}),false);
  const freshGuide=document.createElement('template');freshGuide.innerHTML=guideSvg.trim();
  const guideReplacement=freshGuide.content.firstElementChild;if(guideReplacement)svg.replaceWith(guideReplacement);
  return;
 }
 node.x=next.x;node.y=next.y;fcSlideDragState.moved=true;
 const fresh=document.createElement('template');
 fresh.innerHTML=renderFlowchartSvg(Object.assign({},chart,{__chartIndex:chartIndex}),false).trim();
 const replacement=fresh.content.firstElementChild;
 if(replacement)svg.replaceWith(replacement);
 // Keep the contextual toolbar hidden throughout the drag to avoid covering
 // the node, connectors, or the user's pointer path.
 ev.preventDefault();
},{passive:false});
function finishFcSlideDrag(ev){
 if(!fcSlideDragState)return;
 if(ev&&ev.pointerId!==undefined&&ev.pointerId!==fcSlideDragState.pointerId)return;
 const {chartIndex,nodeId,moved}=fcSlideDragState;
 fcSlideDragState=null;
 const chart=slides[idx]?.extraFlowcharts?.[chartIndex];
 const restorePanel=()=>{
  const article=stage.querySelector('.slide.active [data-flowchart-index="'+chartIndex+'"]');
  if(!article)return;
  const node=article.querySelector('[data-fc-slide-node="'+nodeId+'"]');
  const toolbar=article.querySelector('[data-fc-toolbar]');
  fcRepairSelection={chartIndex,nodeId,edgeIndex:null};
  article.dataset.fcSelectedNode=nodeId;article.dataset.fcSelectedEdge='';
  if(node&&toolbar){
   toolbar.hidden=false;
   positionFlowchartToolbar(article,node,toolbar);
   const caption=toolbar.querySelector('.fc-toolbar-caption');if(caption)caption.textContent='تحرير المستطيل المحدد';
   toolbar.querySelector('[data-fc-node-delete]').disabled=false;
   toolbar.querySelectorAll('[data-fc-branch]').forEach(b=>b.disabled=false);
   const addLink=toolbar.querySelector('[data-fc-add-link]');if(addLink)addLink.disabled=false;
   const colorButton=toolbar.querySelector('[data-fc-color-toggle]');if(colorButton)colorButton.disabled=false;
   toolbar.querySelector('[data-fc-edge-toggle]').disabled=true;
   toolbar.querySelector('[data-fc-edge-delete]').disabled=true;
   toolbar.querySelector('[data-fc-bend]').disabled=true;
   const reset=toolbar.querySelector('[data-fc-bend-reset]');if(reset)reset.disabled=true;
   node.classList.add('fc-node-selected');
  }
 };
 if(chart&&moved){
  window.SIYBContent.updateFlowchart(idx,chartIndex,chart);
  requestAnimationFrame(restorePanel);
 }else{
  requestAnimationFrame(restorePanel);
 }
}
document.addEventListener('pointerup',finishFcSlideDrag);
document.addEventListener('pointercancel',finishFcSlideDrag);

document.addEventListener('click',function(ev){
 const node=ev.target.closest&&ev.target.closest('[data-fc-slide-node]');
 const edge=ev.target.closest&&ev.target.closest('[data-fc-edge-index]');
 if(node||edge){
  if(ev.target.closest&&ev.target.closest('[data-fc-inline-text]'))return;
  const article=(node||edge).closest('[data-flowchart-index]');
  if(!article)return;
  const ci=Number(article.dataset.flowchartIndex);
  if(node&&fcPendingLink&&fcPendingLink.chartIndex===ci&&node.dataset.fcSlideNode!==fcPendingLink.from){
   const chart=slides[idx]?.extraFlowcharts?.[ci];
   if(chart){if(!chart.edges.some(e=>e.from===fcPendingLink.from&&e.to===node.dataset.fcSlideNode)){chart.edges.push({from:fcPendingLink.from,to:node.dataset.fcSlideNode,label:'',arrow:true});}fcPendingLink=null;fcRepairSelection={chartIndex:ci,nodeId:node.dataset.fcSlideNode,edgeIndex:null};window.SIYBContent.updateFlowchart(idx,ci,chart);return;}
  }
  fcRepairSelection={chartIndex:ci,nodeId:node?node.dataset.fcSlideNode:null,edgeIndex:edge?Number(edge.dataset.fcEdgeIndex):null};
  article.dataset.fcSelectedNode=fcRepairSelection.nodeId||'';
  article.dataset.fcSelectedEdge=fcRepairSelection.edgeIndex===null?'':String(fcRepairSelection.edgeIndex);
  const bar=article.querySelector('[data-fc-toolbar]');
  if(bar){
   bar.hidden=false;
   positionFlowchartToolbar(article,node||edge,bar);

   const caption=bar.querySelector('.fc-toolbar-caption');
   if(caption)caption.textContent=fcRepairSelection.nodeId?'تحرير المستطيل المحدد':fcRepairSelection.edgeIndex!==null?'تحرير الرابط المحدد':'أدوات المخطط';
   bar.querySelector('[data-fc-node-delete]').disabled=!fcRepairSelection.nodeId;
   bar.querySelectorAll('[data-fc-branch]').forEach(b=>b.disabled=!fcRepairSelection.nodeId);
   const addLink=bar.querySelector('[data-fc-add-link]');if(addLink)addLink.disabled=!fcRepairSelection.nodeId;
   const colorButton=bar.querySelector('[data-fc-color-toggle]');if(colorButton)colorButton.disabled=!fcRepairSelection.nodeId;
   const edgeToggle=bar.querySelector('[data-fc-edge-toggle]');
   edgeToggle.disabled=fcRepairSelection.edgeIndex===null;
   if(fcRepairSelection.edgeIndex!==null){
    const selectedChart=slides[idx]?.extraFlowcharts?.[ci],selected=selectedChart?.edges?.[fcRepairSelection.edgeIndex];
    if(selected){edgeToggle.textContent=selected.arrow===false?'تحويل إلى سهم':'تحويل إلى خط';edgeToggle.title=selected.arrow===false?'إظهار رأس السهم':'إزالة رأس السهم';}
   }else{edgeToggle.textContent='تبديل سهم/خط';edgeToggle.title='تبديل شكل الرابط المحدد';}
   bar.querySelector('[data-fc-edge-delete]').disabled=fcRepairSelection.edgeIndex===null;
   bar.querySelector('[data-fc-bend]').disabled=fcRepairSelection.edgeIndex===null;
   const resetBend=bar.querySelector('[data-fc-bend-reset]');if(resetBend)resetBend.disabled=fcRepairSelection.edgeIndex===null;
  }
  const svg=article.querySelector('.user-flowchart-svg');
  if(svg){
   svg.querySelectorAll('.fc-slide-node').forEach(el=>el.classList.toggle('fc-node-selected',!!node&&el.dataset.fcSlideNode===fcRepairSelection.nodeId));
   svg.querySelectorAll('.fc-edge-pick').forEach(el=>el.classList.toggle('fc-edge-selected',!!edge&&Number(el.dataset.fcEdgeIndex)===fcRepairSelection.edgeIndex));
  }
 }
 const bar=ev.target.closest&&ev.target.closest('[data-fc-toolbar]');
 if(!bar)return;
 const ci=Number(bar.dataset.fcToolbar),chart=slides[idx]&&slides[idx].extraFlowcharts&&slides[idx].extraFlowcharts[ci];
 if(!chart)return;
 const article=bar.closest('[data-flowchart-index]');
 const selectedNode=article?.dataset.fcSelectedNode||(fcRepairSelection.chartIndex===ci?fcRepairSelection.nodeId:null);
 const edgeRaw=article?.dataset.fcSelectedEdge??(fcRepairSelection.chartIndex===ci&&fcRepairSelection.edgeIndex!==null?String(fcRepairSelection.edgeIndex):'');
 const selectedEdge=edgeRaw===''?null:Number(edgeRaw);
 const save=()=>window.SIYBContent.updateFlowchart(idx,ci,chart);
 const colorToggle=ev.target.closest('[data-fc-color-toggle]');
 if(colorToggle&&selectedNode){
  const palette=bar.querySelector('[data-fc-color-popover]');
  if(palette)palette.hidden=!palette.hidden;
  return;
 }
 const colorChoice=ev.target.closest('[data-fc-node-color]');
 if(colorChoice&&selectedNode){
  const targetNode=chart.nodes.find(n=>n.id===selectedNode),color=colorChoice.dataset.fcNodeColor;
  if(targetNode&&Object.prototype.hasOwnProperty.call(FC_NODE_PALETTES,color)){
   targetNode.color=color;
   fcRepairSelection={chartIndex:ci,nodeId:selectedNode,edgeIndex:null};
   if(article){article.dataset.fcSelectedNode=selectedNode;article.dataset.fcSelectedEdge='';}
   save();
   requestAnimationFrame(()=>{
    const currentArticle=stage.querySelector('.slide.active [data-flowchart-index="'+ci+'"]');
    const currentNode=currentArticle?.querySelector('[data-fc-slide-node="'+selectedNode+'"]');
    const currentToolbar=currentArticle?.querySelector('[data-fc-toolbar]');
    if(currentNode&&currentToolbar){
     currentArticle.dataset.fcSelectedNode=selectedNode;currentArticle.dataset.fcSelectedEdge='';
     positionFlowchartToolbar(currentArticle,currentNode,currentToolbar);
     currentNode.classList.add('fc-node-selected');
     const colorButton=currentToolbar.querySelector('[data-fc-color-toggle]');if(colorButton)colorButton.disabled=false;
     const pop=currentToolbar.querySelector('[data-fc-color-popover]');if(pop)pop.hidden=false;
    }
   });
  }
  return;
 }
 const del=ev.target.closest('[data-fc-node-delete]');
 if(del&&selectedNode){
  if(chart.nodes.length<=1){showSiybToast('لا يمكن حذف آخر مستطيل في المخطط.',true);return;}
  const id=selectedNode;chart.nodes=chart.nodes.filter(n=>n.id!==id);chart.edges=chart.edges.filter(e=>e.from!==id&&e.to!==id);fcRepairSelection={chartIndex:ci,nodeId:null,edgeIndex:null};if(article){article.dataset.fcSelectedNode='';article.dataset.fcSelectedEdge='';}save();return;
 }
 const autoLayout=ev.target.closest('[data-fc-auto-layout]');
 if(autoLayout){const laid=autoLayoutSlideFlowchart(chart,chart.orientation);chart.nodes=laid.nodes;chart.edges=laid.edges;chart.orientation=laid.orientation;fcRepairSelection.nodeId=null;fcRepairSelection.edgeIndex=null;save();return;}
 const addLink=ev.target.closest('[data-fc-add-link]');
 if(addLink&&selectedNode){fcPendingLink={chartIndex:ci,from:selectedNode};showSiybToast('اختر المستطيل الهدف لإكمال إضافة الرابط.');return;}
 const branch=ev.target.closest('[data-fc-branch]');
 if(branch&&selectedNode){
  const source=chart.nodes.find(n=>n.id===selectedNode);if(!source)return;
  const d=branch.dataset.fcBranch;
  const base={right:[210,0],left:[-210,0],up:[0,-170],down:[0,170]}[d];
  if(d==='up'&&source.y<190){
   const shift=190-source.y;
   const maxY=Math.max(...chart.nodes.map(n=>Number(n.y)||0));
   if(maxY+shift<=650)chart.nodes.forEach(n=>{n.y+=shift;});
  }
  const id='node'+Date.now().toString(36);
  chart.nodes.push({id,type:'process',text:'اكتب هنا',x:source.x+base[0],y:source.y+base[1]});
  chart.edges.push({from:source.id,to:id,label:'',arrow:true});
  // Keep siblings on one clean row/column, centered around the source like a plus-shaped layout.
  const siblings=chart.edges
   .filter(e=>e.from===source.id)
   .map(e=>chart.nodes.find(n=>n.id===e.to))
   .filter(Boolean)
   .filter(n=>{
    const dx=n.x-source.x,dy=n.y-source.y;
    return d==='right'?dx>0&&dx>=Math.abs(dy)*0.55:
           d==='left'?dx<0&&-dx>=Math.abs(dy)*0.55:
           d==='up'?dy<0&&-dy>=Math.abs(dx)*0.55:
           dy>0&&dy>=Math.abs(dx)*0.55;
   });
  siblings.sort((a,b)=>(d==='right'||d==='left'?a.y-b.y:a.x-b.x));
  const gap=132,mid=(siblings.length-1)/2;
  siblings.forEach((n,i)=>{
   const offset=(i-mid)*gap;
   if(d==='right'||d==='left'){
    n.x=source.x+base[0];
    n.y=source.y+offset;
   }else{
    n.x=source.x+offset;
    n.y=source.y+base[1];
   }
  });
  // Keep the new branch visible within the flowchart workspace.
  chart.nodes.forEach(n=>{n.x=Math.max(105,Math.min(995,n.x));n.y=Math.max(70,Math.min(650,n.y));});
  fcRepairSelection.nodeId=id;save();return;
 }
 if(ev.target.closest('[data-fc-edge-toggle]')&&selectedEdge!==null){
  const e=chart.edges[selectedEdge];
  if(e){
   e.arrow=!(e.arrow!==false);
   fcRepairSelection={chartIndex:ci,nodeId:null,edgeIndex:selectedEdge};
   if(article)article.dataset.fcSelectedEdge=String(selectedEdge);
   save();
  }
  return;
 }
 if(ev.target.closest('[data-fc-bend-reset]')&&selectedEdge!==null){
  const edge=chart.edges[selectedEdge];
  if(edge){edge.bend=0;const slider=bar.querySelector('[data-fc-bend]');if(slider)slider.value='0';save();}
  return;
 }
 if(ev.target.closest('[data-fc-edge-delete]')&&selectedEdge!==null){
  chart.edges.splice(selectedEdge,1);fcRepairSelection={chartIndex:ci,nodeId:null,edgeIndex:null};if(article)article.dataset.fcSelectedEdge='';save();return;
 }
},true);
document.addEventListener('click',function(ev){
 if(ev.target.closest?.('[data-flowchart-index]'))return;
 const activeArticle=ev.target.closest?.('[data-flowchart-index]');
 document.querySelectorAll('.fc-context-toolbar').forEach(panel=>{
  const owner=panel.closest('[data-flowchart-index]');
  if(!activeArticle||owner!==activeArticle)panel.hidden=true;
 });
});
document.addEventListener('input',function(ev){
 const slider=ev.target.closest&&ev.target.closest('[data-fc-bend]');if(!slider||fcRepairSelection.edgeIndex===null)return;
 const ci=Number(slider.closest('[data-fc-toolbar]').dataset.fcToolbar),chart=slides[idx]&&slides[idx].extraFlowcharts&&slides[idx].extraFlowcharts[ci],edge=chart&&chart.edges[fcRepairSelection.edgeIndex];
 if(edge){edge.bend=Number(slider.value);}
});
document.addEventListener('change',function(ev){
 const slider=ev.target.closest&&ev.target.closest('[data-fc-bend]');if(!slider||fcRepairSelection.edgeIndex===null)return;
 const ci=Number(slider.closest('[data-fc-toolbar]').dataset.fcToolbar),chart=slides[idx]&&slides[idx].extraFlowcharts&&slides[idx].extraFlowcharts[ci];
 if(chart)window.SIYBContent.updateFlowchart(idx,ci,chart);
});

let flowchartModalState={slideIndex:null,editIndex:null,data:null,dragId:null};
function flowchartOptions(selected,exclude=''){
 const data=flowchartModalState.data||defaultFlowchart();
 return data.nodes.filter(n=>n.id!==exclude).map(n=>`<option value="${esc(n.id)}" ${n.id===selected?'selected':''}>${esc(n.text||n.id)}</option>`).join('');
}
function renderFlowchartEditorFields(){
 const modal=document.getElementById('flowchartEditorModal');if(!modal||!flowchartModalState.data)return;
 const data=flowchartModalState.data;
 modal.querySelector('#flowchartTitle').value=data.title;
 modal.querySelector('#flowchartOrientation').value=data.orientation;
 modal.querySelector('#flowchartNodes').innerHTML=data.nodes.map((n,i)=>`<div class="flowchart-node-row" data-fc-node-row="${esc(n.id)}"><input data-fc-node-text="${esc(n.id)}" value="${esc(n.text)}" aria-label="نص العقدة ${i+1}" placeholder="نص العقدة"><select data-fc-node-type="${esc(n.id)}" aria-label="نوع الشكل"><option value="start" ${n.type==='start'?'selected':''}>بداية</option><option value="end" ${n.type==='end'?'selected':''}>نهاية</option><option value="process" ${n.type==='process'?'selected':''}>إجراء</option><option value="decision" ${n.type==='decision'?'selected':''}>قرار</option><option value="io" ${n.type==='io'?'selected':''}>إدخال/إخراج</option></select><button type="button" data-fc-remove-node="${esc(n.id)}" title="حذف العقدة">×</button></div>`).join('');
 modal.querySelector('#flowchartEdges').innerHTML=data.edges.map((e,i)=>`<div class="flowchart-edge-row" data-fc-edge-row="${i}"><select data-fc-edge-from="${i}" aria-label="من">${flowchartOptions(e.from)}</select><select data-fc-edge-to="${i}" aria-label="إلى">${flowchartOptions(e.to,e.from)}</select><input data-fc-edge-label="${i}" value="${esc(e.label)}" maxlength="24" placeholder="نعم / لا"><button type="button" data-fc-remove-edge="${i}" title="حذف الربط">×</button></div>`).join('')||'<p class="flowchart-help">لا توجد روابط بعد. أضف رابطاً لربط العقد.</p>';
 modal.querySelector('#flowchartPreview').innerHTML=renderFlowchartSvg(data,true);
}
function autoLayoutSlideFlowchart(data,orientation){
 const d=cleanFlowchartData(data),nodes=d.nodes,edges=d.edges;
 if(nodes.length<2)return d;
 const horizontal=orientation==='horizontal',nodeMap=new Map(nodes.map(n=>[n.id,n]));
 const indegree=new Map(nodes.map(n=>[n.id,0])),out=new Map(nodes.map(n=>[n.id,[]])),incoming=new Map(nodes.map(n=>[n.id,[]]));
 edges.forEach(e=>{if(nodeMap.has(e.from)&&nodeMap.has(e.to)){out.get(e.from).push(e.to);incoming.get(e.to).push(e.from);indegree.set(e.to,indegree.get(e.to)+1);}});
 const rank=new Map(nodes.map(n=>[n.id,0])),queue=nodes.filter(n=>indegree.get(n.id)===0).map(n=>n.id),seen=new Set();
 while(queue.length){const id=queue.shift();if(seen.has(id))continue;seen.add(id);for(const to of out.get(id)){rank.set(to,Math.max(rank.get(to),rank.get(id)+1));indegree.set(to,indegree.get(to)-1);if(indegree.get(to)===0)queue.push(to);}}
 const maxRank=Math.max(0,...rank.values());nodes.filter(n=>!seen.has(n.id)).forEach(n=>rank.set(n.id,maxRank+1));
 const layers=new Map();nodes.forEach(n=>{const r=rank.get(n.id)||0;if(!layers.has(r))layers.set(r,[]);layers.get(r).push(n.id);});
 const keys=[...layers.keys()].sort((a,b)=>a-b),order=new Map();keys.forEach(k=>order.set(k,new Map(layers.get(k).map((id,i)=>[id,i]))));
 for(let sweep=0;sweep<6;sweep++){const forward=sweep%2===0,walk=forward?keys.slice(1):keys.slice(0,-1).reverse();for(const k of walk){const nr=k+(forward?-1:1),pos=order.get(nr)||new Map(),ids=layers.get(k).slice();ids.sort((a,b)=>{const aa=(forward?incoming.get(a):out.get(a)).map(x=>pos.get(x)).filter(Number.isFinite),bb=(forward?incoming.get(b):out.get(b)).map(x=>pos.get(x)).filter(Number.isFinite);const av=aa.length?aa.reduce((x,y)=>x+y,0)/aa.length:(order.get(k).get(a)??0),bv=bb.length?bb.reduce((x,y)=>x+y,0)/bb.length:(order.get(k).get(b)??0);return av-bv;});layers.set(k,ids);order.set(k,new Map(ids.map((id,i)=>[id,i])));}}
 const layerGap=horizontal?Math.max(230,Math.min(360,620/Math.max(1,keys.length-1))):Math.max(160,Math.min(230,560/Math.max(1,keys.length-1))),crossGap=horizontal?120:190,center=horizontal?360:500;
 keys.forEach((k,li)=>{const ids=layers.get(k),count=ids.length;ids.forEach((id,i)=>{const n=nodeMap.get(id),cross=(i-(count-1)/2)*crossGap;if(horizontal){n.x=120+li*layerGap;n.y=center+cross;}else{n.x=center+cross;n.y=90+li*layerGap;}});});
 d.orientation=orientation;return d;
}
function autoLayoutFlowchart(data,orientation){
 const d=cleanFlowchartData(data);d.orientation=orientation;
 const n=d.nodes,byId=new Map(n.map(x=>[x.id,x]));
 if(orientation==='horizontal'){
  const positions=[[90,340],[300,340],[530,340],[790,205],[790,475],[1000,205],[1000,475]];
  n.forEach((node,i)=>{const p=positions[i]||[100+(i%4)*250,100+Math.floor(i/4)*150];node.x=p[0];node.y=p[1];});
 }else{
  const positions=[[550,65],[550,175],[550,295],[300,465],[800,465],[300,590],[800,590]];
  n.forEach((node,i)=>{const p=positions[i]||[180+(i%3)*370,100+Math.floor(i/3)*150];node.x=p[0];node.y=p[1];});
 }
 return d;
}
function ensureFlowchartModal(){
 let modal=document.getElementById('flowchartEditorModal');if(modal)return modal;
 modal=document.createElement('div');modal.id='flowchartEditorModal';modal.className='flowchart-modal-overlay';
 modal.innerHTML=`<div class="flowchart-modal" role="dialog" aria-modal="true" aria-labelledby="flowchartModalTitle">
  <div class="flowchart-modal-head"><div><small>محرر المخططات الانسيابية</small><h2 id="flowchartModalTitle">إضافة مخطط</h2></div><button type="button" data-fc-close aria-label="إغلاق">×</button></div>
  <div class="flowchart-modal-body">
   <section class="flowchart-editor-panel">
    <label class="flowchart-field"><b>عنوان المخطط</b><input id="flowchartTitle" maxlength="90" value="مخطط سير العمل"></label>
    <div class="flowchart-section-bar"><h3>العقد والأشكال</h3><button type="button" id="flowchartAddNode">＋ إضافة عقدة</button></div>
    <div id="flowchartNodes"></div>
    <div class="flowchart-section-bar"><h3>الروابط والتفرعات</h3><button type="button" id="flowchartAddEdge">＋ إضافة رابط</button></div>
    <div id="flowchartEdges"></div>
    <p class="flowchart-help">اختر العقدة المصدر والوجهة، واكتب تسمية الفرع مثل «نعم» أو «لا». يمكنك سحب الأشكال في المعاينة لتغيير مواقعها.</p>
   </section>
   <section class="flowchart-preview-panel">
    <h3>معاينة المخطط — اسحب الأشكال لتعديل مواقعها</h3>
    <div class="flowchart-layout-tools"><label>الاتجاه <select id="flowchartOrientation"><option value="vertical">عمودي</option><option value="horizontal">أفقي</option></select></label><button type="button" id="flowchartAutoLayout">ترتيب تلقائي</button></div>
    <div class="flowchart-preview-wrap" id="flowchartPreview"></div>
   </section>
  </div>
  <div class="flowchart-modal-actions"><button type="button" class="fc-cancel" data-fc-close>إلغاء</button><button type="button" class="fc-save" id="flowchartSave">حفظ المخطط</button></div>
 </div>`;
 document.body.appendChild(modal);
 modal.addEventListener('click',e=>{
  if(e.target===modal||e.target.closest('[data-fc-close]'))closeFlowchartModal();
  const removeNode=e.target.closest('[data-fc-remove-node]');
  if(removeNode){const id=removeNode.dataset.fcRemoveNode;flowchartModalState.data.nodes=flowchartModalState.data.nodes.filter(n=>n.id!==id);flowchartModalState.data.edges=flowchartModalState.data.edges.filter(x=>x.from!==id&&x.to!==id);renderFlowchartEditorFields();}
  const removeEdge=e.target.closest('[data-fc-remove-edge]');
  if(removeEdge){flowchartModalState.data.edges.splice(Number(removeEdge.dataset.fcRemoveEdge),1);renderFlowchartEditorFields();}
 });
 modal.querySelector('#flowchartAddNode').onclick=()=>{
  const d=flowchartModalState.data,id='node'+(Date.now().toString(36));
  d.nodes.push({id,type:'process',text:'خطوة جديدة',x:550,y:350});
  renderFlowchartEditorFields();
 };
 modal.querySelector('#flowchartAddEdge').onclick=()=>{
  const d=flowchartModalState.data;if(d.nodes.length<2)return;
  d.edges.push({from:d.nodes[0].id,to:d.nodes[1].id,label:''});renderFlowchartEditorFields();
 };
 modal.querySelector('#flowchartOrientation').onchange=e=>{
  flowchartModalState.data=autoLayoutFlowchart(flowchartModalState.data,e.target.value);renderFlowchartEditorFields();
 };
 modal.querySelector('#flowchartAutoLayout').onclick=()=>{
  flowchartModalState.data=autoLayoutFlowchart(flowchartModalState.data,modal.querySelector('#flowchartOrientation').value);renderFlowchartEditorFields();
 };
 modal.querySelector('#flowchartSave').onclick=saveFlowchartModal;
 modal.querySelector('#flowchartPreview').addEventListener('pointerdown',startFlowchartNodeDrag);
 // Keep drag tracking on the document because the SVG preview is redrawn as a node moves.
 document.addEventListener('pointermove',moveFlowchartNodeDrag,{passive:false});
 document.addEventListener('pointerup',endFlowchartNodeDrag);
 document.addEventListener('pointercancel',endFlowchartNodeDrag);
 ['input','change'].forEach(type=>modal.addEventListener(type,e=>{
  const t=e.target;
  if(t.id==='flowchartTitle'){flowchartModalState.data.title=t.value;return;}
  const textId=t.dataset.fcNodeText,typeId=t.dataset.fcNodeType;
  if(textId){const n=flowchartModalState.data.nodes.find(x=>x.id===textId);if(n)n.text=t.value;refreshFlowchartPreview();return;}
  if(typeId){const n=flowchartModalState.data.nodes.find(x=>x.id===typeId);if(n)n.type=t.value;refreshFlowchartPreview();return;}
  const from=t.dataset.fcEdgeFrom,to=t.dataset.fcEdgeTo,label=t.dataset.fcEdgeLabel;
  if(from!==undefined)flowchartModalState.data.edges[Number(from)].from=t.value;
  if(to!==undefined)flowchartModalState.data.edges[Number(to)].to=t.value;
  if(label!==undefined)flowchartModalState.data.edges[Number(label)].label=t.value;
  if(from!==undefined||to!==undefined||label!==undefined)refreshFlowchartPreview();
 }));
 return modal;
}
function refreshFlowchartPreview(){
 const host=document.querySelector('#flowchartEditorModal #flowchartPreview');
 if(host)host.innerHTML=renderFlowchartSvg(flowchartModalState.data,true);
}
function startFlowchartNodeDrag(event){
 const g=event.target.closest?.('[data-fc-drag-id]');if(!g)return;
 const id=g.dataset.fcDragId,svg=g.ownerSVGElement;if(!svg)return;
 flowchartModalState.dragId=id;flowchartModalState.dragSvg=svg;
 try{g.setPointerCapture(event.pointerId);}catch(_){}
 event.preventDefault();
}
function moveFlowchartNodeDrag(event){
 const id=flowchartModalState.dragId,svg=flowchartModalState.dragSvg;if(!id||!svg)return;
 const rect=svg.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width*1100,y=(event.clientY-rect.top)/rect.height*720;
 const node=flowchartModalState.data.nodes.find(n=>n.id===id);if(!node)return;
 node.x=Math.max(90,Math.min(1010,x));node.y=Math.max(55,Math.min(650,y));
 refreshFlowchartPreview();
}
function endFlowchartNodeDrag(){flowchartModalState.dragId=null;flowchartModalState.dragSvg=null;}
function openFlowchartModal(editIndex=null){
 const slideIndex=idx,existing=editIndex===null?null:slides[slideIndex]?.extraFlowcharts?.[editIndex];
 flowchartModalState={slideIndex,editIndex:existing?editIndex:null,data:cleanFlowchartData(existing||defaultFlowchart()),dragId:null,dragSvg:null};
 const modal=ensureFlowchartModal();modal.querySelector('#flowchartModalTitle').textContent=existing?'تعديل المخطط':'إضافة مخطط';
 renderFlowchartEditorFields();modal.classList.add('open');
}
function closeFlowchartModal(){const modal=document.getElementById('flowchartEditorModal');if(modal)modal.classList.remove('open');flowchartModalState.dragId=null;}
function saveFlowchartModal(){
 try{
  const modal=ensureFlowchartModal(),data=cleanFlowchartData(flowchartModalState.data);
  data.title=String(modal.querySelector('#flowchartTitle').value||'مخطط انسيابي').trim().slice(0,90)||'مخطط انسيابي';
  if(data.nodes.length<2){alert('أضف عقدتين على الأقل للمخطط.');return;}
  if(!data.edges.length){alert('أضف رابطاً واحداً على الأقل بين العقد.');return;}
  const slideIndex=flowchartModalState.slideIndex,editIndex=flowchartModalState.editIndex;
  if(editIndex===null)window.SIYBContent.addFlowchart(slideIndex,data);
  else window.SIYBContent.updateFlowchart(slideIndex,editIndex,data);
  closeFlowchartModal();
 }catch(error){console.error('Flowchart save failed:',error);alert('تعذر حفظ المخطط: '+(error?.message||'خطأ غير معروف'));}
}
document.addEventListener('input',event=>{
 const el=event.target.closest?.('[data-fc-inline-text]');if(!el)return;
 const chartIndex=Number(el.closest('[data-flowchart-index]')?.dataset.flowchartIndex),nodeId=el.dataset.fcInlineText;
 const chart=slides[idx]?.extraFlowcharts?.[chartIndex];if(!chart)return;
 const node=chart.nodes.find(n=>n.id===nodeId);if(node)node.text=el.textContent.slice(0,90);
});
document.addEventListener('focusout',event=>{
 const el=event.target.closest?.('[data-fc-inline-text]');if(!el)return;
 const chartIndex=Number(el.closest('[data-flowchart-index]')?.dataset.flowchartIndex),nodeId=el.dataset.fcInlineText;
 const chart=slides[idx]?.extraFlowcharts?.[chartIndex];if(!chart)return;
 const node=chart.nodes.find(n=>n.id===nodeId);if(node){node.text=el.textContent.slice(0,90);window.SIYBContent.updateFlowchart(idx,chartIndex,chart);}
});
document.addEventListener('click',event=>{
 const add=event.target.closest?.('[data-fc-add-node]');if(add){const ci=Number(add.dataset.fcAddNode),chart=slides[idx]?.extraFlowcharts?.[ci];if(!chart)return;const last=chart.nodes[chart.nodes.length-1],id='n'+Date.now().toString(36);chart.nodes.push({id,type:'process',text:'اكتب هنا',x:550,y:Math.min(650,(last?.y||120)+150)});if(last)chart.edges.push({from:last.id,to:id,label:''});window.SIYBContent.updateFlowchart(idx,ci,chart);return;}
 const branch=event.target.closest?.('[data-fc-add-branch]');if(branch){const ci=Number(branch.dataset.fcAddBranch),chart=slides[idx]?.extraFlowcharts?.[ci];if(!chart)return;const source=chart.nodes[chart.nodes.length-1],id='b'+Date.now().toString(36);const y=Math.min(650,(source?.y||120)+145);chart.nodes.push({id,type:'process',text:'فرع جديد',x:source&&source.x<550?790:310,y});if(source)chart.edges.push({from:source.id,to:id,label:'فرع'});window.SIYBContent.updateFlowchart(idx,ci,chart);return;}
 const edit=event.target.closest?.('[data-flowchart-edit]');
 if(edit){event.preventDefault();openFlowchartModal(Number(edit.dataset.flowchartEdit));return;}
 const del=event.target.closest?.('[data-flowchart-delete]');
 if(del){event.preventDefault();const n=Number(del.dataset.flowchartDelete);if(confirm('حذف المخطط؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deleteFlowchart(idx,n);}
});

function body(s){let h='';if(s.kind==='cover'){h=`<p class="eyebrow" data-edit-path="tag">${esc(s.tag||'SIYB · TRAINING PRESENTATION')}</p><h1 data-edit-path="title">${esc(s.title)}</h1><p class="lead" data-edit-path="lead">${esc(s.lead||'')}</p>${s.hideHeroMark?'':'<div class="heroMark"><span>SIYB</span></div>'}`}
else if(s.kind==='bullets'){h='<ul>'+s.bullets.map((x,i)=>`<li data-edit-path="bullets.${i}">${esc(x)}</li>`).join('')+'</ul>'}
else if(s.kind==='cards'){h='<div class="grid '+(s.cards.length>=5?'three':s.cards.length===3?'three':'two')+'">'+s.cards.map((c,i)=>`<article class="${c[3]==='full'?'card-full-width':''}" style="--tone:${['#f28a16','#83b51a','#32addb','#80639a','#299fcb','#55595c'][i%6]}"><small class="card-index">${esc(c[0])}</small><h3 data-edit-path="cards.${i}.1">${esc(c[1])}</h3><p data-edit-path="cards.${i}.2">${esc(c[2])}</p></article>`).join('')+'</div>'}
else if(s.kind==='steps'){h='<div class="steps">'+s.steps.map((x,i)=>`<div><b>الخطوة ${i+1}</b><p data-edit-path="steps.${i}">${esc(x)}</p></div>`).join('')+'</div>'}
else if(s.kind==='formula'){h=`<div class="formula" data-edit-path="formula">${esc(s.formula)}</div>${s.example?`<article class="formula-example-block"><h3>تطبيق المثال</h3><p data-edit-path="example">${esc(s.example)}</p></article>`:''}${s.result?`<div class="formula" data-edit-path="result">${esc(s.result)}</div>`:''}${['1 | حساب تكلفة المواد للوحدة','2 | حساب تكلفة العمالة للوحدة','3 | مجموع التكلفة المباشرة للوحدة','5 | مجموع تكلفة الوحدة','حساب تكلفة الوحدة | الكرسي المريح','حساب التكاليف غير المباشرة الشهرية','نسبة تحميل التكاليف غير المباشرة','حساب تكلفة المنتج | فول مدمس 450 غم'].includes(s.title)?(s.managedVisualsInitialized?'':renderTotalGauge(s)):''}`}
else if(s.kind==='table'){h=renderTableVisualization(s)}
else if(s.kind==='calculator'){h=`<div class="grid two"><div class="panel"><label>تكلفة المواد المباشرة للوحدة</label><input id="direct" type="number" step=".01" value=".75"><label>نسبة التحميل (%)</label><input id="rate" type="number" step=".01" value="19.55"><button class="btn" onclick="calculate()">احسب التكلفة</button></div><div class="panel"><h3>النتيجة</h3><p>التكلفة غير المباشرة</p><h2 id="indirect">0.15</h2><p>التكلفة الإجمالية</p><h2 id="total">0.90</h2><p id="explain" class="callout">أدخل القيم ثم احسب.</p></div></div>`}
else if(s.kind==='exercise'){h=renderProductCostExercise(s)}
else if(s.kind==='quiz'){h=`<div class="panel"><h3 id="question"></h3><div id="options"></div><p id="feedback" class="callout">اختر إجابة واحدة.</p><button class="btn" onclick="nextQuestion()">السؤال التالي</button></div>`}
if(s.formula&&s.kind!=='formula')h+=`<div class="formula" data-edit-path="formula">${esc(s.formula)}</div>`;if(s.activity&&s.kind!=='bullets'&&s.kind!=='exercise')h+=`<p class="callout" data-edit-path="activity">${esc(s.activity)}</p>`;if(s.note&&!String(s.title||'').includes('حالة دار الأزياء'))h+=`<p class="note" data-edit-path="note">${esc(s.note)}</p>`;
if(Array.isArray(s.extraPoints)&&s.extraPoints.length)h+='<ul class="user-extra-points">'+s.extraPoints.map((x,i)=>`<li data-edit-path="extraPoints.${i}">${esc(x)}</li>`).join('')+'</ul>';
if(Array.isArray(s.extraCards)&&s.extraCards.length)h+='<div class="grid two user-extra-cards">'+s.extraCards.map((c,i)=>`<article class="${c[3]==='full'?'card-full-width':''}"><h3 data-edit-path="extraCards.${i}.1">${esc(c[1])}</h3><p data-edit-path="extraCards.${i}.2">${esc(c[2])}</p></article>`).join('')+'</div>';
if(Array.isArray(s.extraImages)&&s.extraImages.length){
 const imagePanel='<aside class="user-extra-images">'+s.extraImages.map((src,i)=>`<figure class="user-extra-image" data-image-index="${i}"><div class="image-size-tools"><label>حجم الصورة <output data-size-output="${i}">${Number(s.extraImageSizes?.[i]||100)}%</output></label><input type="range" min="40" max="150" step="5" value="${Number(s.extraImageSizes?.[i]||100)}" data-size-index="${i}" aria-label="تغيير حجم الصورة"><button type="button" data-size-reset="${i}" title="إعادة الحجم الافتراضي">↺</button><button type="button" class="image-editor-delete" data-image-index="${i}" title="حذف الصورة" aria-label="حذف الصورة">×</button></div><img src="${src}" alt="صورة مضافة إلى الشريحة" ></figure>`).join('')+'</aside>';
 const maxImageSize=Math.max(40,...(s.extraImageSizes||[]).map(v=>Number(v)||100));const imageColumn=Math.max(18,Math.min(55,34*maxImageSize/100));
 h='<div class="slide-content-with-images" style="--image-column-size:'+imageColumn+'%"><div class="slide-content-main">'+h+'</div>'+imagePanel+'</div>';
}
if(!((s.kind==='table'&&(String(s.title).includes('دار الأزياء')||String(s.title).includes('الكرسي المريح')))||(s.kind==='exercise')))h+=renderExtraVisuals(s);h+=renderExtraFlowcharts(s);return h}



function fitActiveSlide(){
 const slide=stage.querySelector('.slide.active');
 if(inlineEditing){
  if(!slide)return;
  const content=slide.querySelector('.content');
  if(content){
   content.style.transform='none';
   content.style.transformOrigin='top right';
   content.style.width='100%';
   content.style.maxWidth='100%';
   content.style.position='relative';
   content.style.left='0';
   content.style.marginInline='0';
   content.style.height='auto';
   content.style.maxHeight='none';
   content.style.overflow='visible';
  }
  slide.style.setProperty('--siyb-editor-zoom',String(siybEditorZoom));
  return;
 }
 if(!slide)return;
 const content=slide.querySelector('.content');
 if(!content)return;

 // Image slides use a true two-column layout. Never scale the whole content
 // to fit the image height; keep text at normal size and let the slide content flow.
 if(content.querySelector('.slide-content-with-images')){
  content.style.transform='none';
  content.style.transformOrigin='top center';
  content.style.width='100%';
  content.style.maxWidth='100%';
  content.style.position='relative';
  content.style.left='0';
  content.style.marginInline='0';
  content.style.boxSizing='border-box';
  content.style.overflowY='auto';
  return;
 }

 // Reset all previous fit values before measuring the natural layout.
 content.style.transform='none';
 content.style.width='100%';
 content.style.maxWidth='100%';
 content.style.position='relative';
 content.style.left='0';
 content.style.marginInline='0';
 content.style.boxSizing='border-box';

 // Cover slides retain their natural flow and are not scaled.
 if(slide.classList.contains('dark')){
  content.style.transform='none';
  return;
 }

 requestAnimationFrame(()=>{
  // Re-check that this is still the active slide after the animation frame.
  if(!slide.classList.contains('active'))return;
  const head=slide.querySelector('.head');
  const availableH=Math.max(1,slide.clientHeight-(head?head.offsetHeight:0)-12);
  const naturalH=Math.max(content.scrollHeight,content.offsetHeight);
  const scale=Math.min(1,availableH/Math.max(1,naturalH));

  // Keep the layout width equal to the slide width. Scale uniformly around
  // the horizontal centre; never enlarge the content box to compensate for
  // vertical scaling, as that causes RTL cards and charts to be clipped.
  content.style.width='100%';
  content.style.maxWidth='100%';
  // The content box already spans the slide width. Do not offset it with
  // left/translateX: combining those offsets with RTL padding caused clipping.
  content.style.left='0';
  content.style.marginInline='0';
  content.style.transformOrigin='top center';
  content.style.transform=`scale(${scale})`;
  content.dataset.fitScale=scale.toFixed(3);
 });
}


/* Phase 1 visual elements editor — progress bars and animated numeric counters */
let visualModalState={editIndex:null};
document.addEventListener('click',event=>{
 const editButton=event.target.closest?.('[data-visual-edit]');
 if(!editButton)return;
 event.preventDefault();
 event.stopPropagation();
 const visualIndex=Number(editButton.dataset.visualEdit);
 if(Number.isInteger(visualIndex)&&visualIndex>=0)openVisualModal(visualIndex);
},true);
function ensureVisualModal(){
 let modal=document.getElementById('visualEditorModal');
 if(modal)return modal;
 modal=document.createElement('div');modal.id='visualEditorModal';modal.className='visual-modal-overlay';
 modal.innerHTML=`<div class="visual-modal" role="dialog" aria-modal="true" aria-labelledby="visualModalTitle">
  <div class="visual-modal-head"><div><small>العناصر البصرية</small><h2 id="visualModalTitle">إضافة عنصر بصري</h2></div><button type="button" class="visual-modal-close" aria-label="إغلاق">×</button></div>
  <form id="visualEditorForm" class="visual-modal-form">
   <label>نوع العنصر<select id="visualType"><option value="progress">أشرطة التقدم الملونة</option><option value="counter">عداد رقمي متحرك</option><option value="comparison">أشرطة المقارنة</option><option value="gauge">عداد دائري</option></select></label>
   <label>عنوان العنصر<input id="visualTitle" type="text" maxlength="90" placeholder="مثلاً: مستوى الإنجاز"></label>
   <div id="visualFields"></div>
   <div class="visual-modal-actions"><button type="button" class="visual-cancel">إلغاء</button><button type="button" class="visual-save" id="visualSaveButton">حفظ العنصر</button></div>
  </form>
 </div>`;
 document.body.appendChild(modal);
 modal.querySelector('.visual-modal-close').onclick=closeVisualModal;
 modal.querySelector('.visual-cancel').onclick=closeVisualModal;
 modal.addEventListener('click',e=>{if(e.target===modal)closeVisualModal();});
 modal.querySelector('#visualType').addEventListener('change',()=>renderVisualFields());
 const visualForm=modal.querySelector('#visualEditorForm');
 visualForm.addEventListener('submit',saveVisualModal);
 modal.querySelector('#visualSaveButton').addEventListener('click',event=>{
  event.preventDefault();
  try{
   if(typeof visualForm.reportValidity==='function'&&!visualForm.reportValidity())return;
   saveVisualModal(event);
  }catch(error){
   console.error('Visual element save failed:',error);
   alert('تعذر حفظ العنصر: '+(error?.message||'خطأ غير معروف'));
  }
 });
 return modal;
}
function renderVisualFields(data){
 const modal=ensureVisualModal(),type=modal.querySelector('#visualType').value,host=modal.querySelector('#visualFields');
 if(type==='progress'){
  const items=Array.isArray(data?.items)&&data.items.length?data.items:[{label:'المؤشر الأول',value:75,max:100,color:'#299fcb'}];
  host.innerHTML='<div class="visual-field-heading"><b>بيانات الأشرطة</b><button type="button" id="addProgressRow">＋ إضافة شريط</button></div><div id="progressRows">'+items.map((item,i)=>progressRowHtml(item,i)).join('')+'</div>';
  host.querySelector('#addProgressRow').onclick=()=>{const rows=host.querySelector('#progressRows');rows.insertAdjacentHTML('beforeend',progressRowHtml({label:'مؤشر جديد',value:50,max:100,color:'#83b51a'},rows.children.length));};
  host.querySelectorAll('[data-remove-progress]').forEach(btn=>btn.onclick=()=>{const rows=host.querySelector('#progressRows');if(rows.children.length>1)btn.closest('.visual-progress-form-row').remove();});
 }else if(type==='counter'){
  const d=data||{value:1250,suffix:'',decimals:0,color:'#299fcb'};
  host.innerHTML=`<div class="visual-counter-form-grid"><label>القيمة الرقمية<input id="counterValue" type="number" step="any" value="${Number(d.value)||0}" required></label><label>الوحدة أو اللاحقة<input id="counterSuffix" type="text" maxlength="16" value="${esc(d.suffix||'')}" placeholder="مثلاً: % أو دينار"></label><label>المنازل العشرية<select id="counterDecimals"><option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label><label>لون العداد<input id="counterColor" type="color" value="${safeVisualColor(d.color)}"></label></div>`;
  host.querySelector('#counterDecimals').value=String(Math.max(0,Math.min(3,Number(d.decimals)||0)));
 }else if(type==='comparison'){
  const d=data||{seriesA:'السنة السابقة',seriesB:'السنة الحالية',colorA:'#f28a16',colorB:'#299fcb',items:[{label:'المبيعات',valueA:75,valueB:100}]};
  host.innerHTML=`<div class="visual-counter-form-grid"><label>اسم المجموعة الأولى<input id="compareSeriesA" maxlength="35" value="${esc(d.seriesA||'السلسلة الأولى')}"></label><label>اسم المجموعة الثانية<input id="compareSeriesB" maxlength="35" value="${esc(d.seriesB||'السلسلة الثانية')}"></label><label>لون المجموعة الأولى<input id="compareColorA" type="color" value="${safeVisualColor(d.colorA||'#f28a16')}"></label><label>لون المجموعة الثانية<input id="compareColorB" type="color" value="${safeVisualColor(d.colorB||'#299fcb')}"></label></div><div class="visual-field-heading"><b>بيانات المقارنة</b><button type="button" id="addCompareRow">＋ إضافة صف</button></div><div id="compareRows">${(d.items||[]).map((x,i)=>comparisonRowHtml(x,i)).join('')}</div>`;
  host.querySelector('#addCompareRow').onclick=()=>{const rows=host.querySelector('#compareRows');rows.insertAdjacentHTML('beforeend',comparisonRowHtml({label:'عنصر جديد',valueA:0,valueB:0},rows.children.length));bindCompareRemove(host);};
  bindCompareRemove(host);
 }else if(type==='gauge'){
  const d=data||{label:'نسبة الإنجاز',value:75,max:100,color:'#f28a16',color2:'#83b51a',color3:'#299fcb',gradient:true};
  host.innerHTML=`<div class="visual-counter-form-grid"><label>اسم المؤشر<input id="gaugeLabel" maxlength="55" value="${esc(d.label||'')}" placeholder="مثلاً: نسبة الإنجاز"></label><label>القيمة الحالية<input id="gaugeValue" type="number" min="0" step="any" value="${Number(d.value)||0}" required></label><label>القيمة القصوى<input id="gaugeMax" type="number" min="0.000001" step="any" value="${Number(d.max)||100}" required></label><label>طريقة عرض القيمة<select id="gaugeDisplayMode"><option value="percent">النسبة المئوية</option><option value="value">القيمة الفعلية</option></select></label><label>اللاحقة (اختياري)<input id="gaugeSuffix" type="text" maxlength="12" value="${esc(d.suffix||'')}" placeholder="مثلاً: % أو دينار"></label><label>نمط اللون<select id="gaugeGradient"><option value="gradient">مزيج ألوان متدرج</option><option value="solid">لون واحد</option></select></label><label>اللون الأول<input id="gaugeColor" type="color" value="${safeVisualColor(d.color||'#f28a16')}"></label><label>اللون الثاني<input id="gaugeColor2" type="color" value="${safeVisualColor(d.color2||'#83b51a')}"></label><label>اللون الثالث<input id="gaugeColor3" type="color" value="${safeVisualColor(d.color3||'#299fcb')}"></label></div>`;
  host.querySelector('#gaugeGradient').value=d.gradient===false?'solid':'gradient';host.querySelector('#gaugeDisplayMode').value=d.displayMode||'percent';
 }
}
function comparisonRowHtml(item,index){
 return `<div class="visual-progress-form-row compare-form-row"><label>اسم العنصر<input type="text" data-compare-label maxlength="55" value="${esc(item.label||'')}" required></label><label>القيمة الأولى<input type="number" data-compare-a min="0" step="any" value="${Number(item.valueA)||0}" required></label><label>القيمة الثانية<input type="number" data-compare-b min="0" step="any" value="${Number(item.valueB)||0}" required></label><button type="button" data-remove-compare title="حذف الصف">×</button></div>`;
}
function bindCompareRemove(host){
 host.querySelectorAll('[data-remove-compare]').forEach(btn=>btn.onclick=()=>{const rows=host.querySelector('#compareRows');if(rows.children.length>1)btn.closest('.compare-form-row').remove();});
}
function progressRowHtml(item,index){
 return `<div class="visual-progress-form-row">
  <label>اسم المؤشر<input type="text" data-progress-label value="${esc(item.label||'')}" maxlength="55" required></label>
  <label>القيمة الحالية<input type="number" data-progress-value value="${Number(item.value)||0}" min="0" step="any" required></label>
  <label>القيمة القصوى<input type="number" data-progress-max value="${Number(item.max)||100}" min="0.000001" step="any" required></label>
  <label>اللون<input type="color" data-progress-color value="${safeVisualColor(item.color)}"></label>
  <button type="button" data-remove-progress title="حذف هذا الشريط">×</button>
 </div>`;
}
function openVisualModal(editIndex=null,initialData=null){
 const modal=ensureVisualModal(),existing=editIndex===null?null:slides[idx]?.extraVisuals?.[editIndex];
 visualModalState.editIndex=existing?editIndex:null;
 modal.querySelector('#visualModalTitle').textContent=existing?'تعديل العنصر البصري':'إضافة عنصر بصري';
 modal.querySelector('#visualType').value=existing?.type||initialData?.type||'progress';
 modal.querySelector('#visualTitle').value=existing?.title||initialData?.title||'';
 renderVisualFields(existing||initialData||null);
 modal.classList.add('open');
 modal.querySelector('#visualTitle').focus();
}
function openTimelineProgressModal(){
 const rows=slides[idx]?.rows||[];
 const items=rows.map((row,i)=>({label:String(row[1]||row[0]||('المرحلة '+(i+1))),value:0,max:100,color:['#D87757','#7A8C5F','#6595BF','#827DBD'][i%4]}));
 openVisualModal(null,{type:'progress',title:'تقدم تنفيذ خطة التطبيق',items});
}
function closeVisualModal(){
 const modal=document.getElementById('visualEditorModal');if(modal)modal.classList.remove('open');
 visualModalState.editIndex=null;
}
function saveVisualModal(event){
 if(event?.preventDefault)event.preventDefault();
 try{
 const modal=ensureVisualModal(),type=modal.querySelector('#visualType').value,title=modal.querySelector('#visualTitle').value.trim();
 if(!title){alert('يرجى إدخال عنوان العنصر.');return;}
 let visual={type,title};
 if(type==='progress'){
  const rows=[...modal.querySelectorAll('.visual-progress-form-row')];
  const items=rows.map(row=>({label:row.querySelector('[data-progress-label]').value.trim(),value:Number(row.querySelector('[data-progress-value]').value),max:Number(row.querySelector('[data-progress-max]').value),color:safeVisualColor(row.querySelector('[data-progress-color]').value)}));
  if(items.some(x=>!x.label||!Number.isFinite(x.value)||x.value<0||!Number.isFinite(x.max)||x.max<=0)){alert('تحقق من أسماء المؤشرات والقيم. يجب أن تكون القيمة القصوى أكبر من صفر.');return;}
  visual.items=items;
 }else if(type==='counter'){
  const value=Number(modal.querySelector('#counterValue').value);
  if(!Number.isFinite(value)){alert('أدخل قيمة رقمية صحيحة.');return;}
  visual.value=value;visual.suffix=modal.querySelector('#counterSuffix').value.trim();visual.decimals=Number(modal.querySelector('#counterDecimals').value)||0;visual.color=safeVisualColor(modal.querySelector('#counterColor').value);
 }else if(type==='comparison'){
  const rows=[...modal.querySelectorAll('.compare-form-row')];
  const items=rows.map(row=>({label:row.querySelector('[data-compare-label]').value.trim(),valueA:Number(row.querySelector('[data-compare-a]').value),valueB:Number(row.querySelector('[data-compare-b]').value)}));
  if(items.some(x=>!x.label||!Number.isFinite(x.valueA)||x.valueA<0||!Number.isFinite(x.valueB)||x.valueB<0)){alert('تحقق من أسماء العناصر والقيم المدخلة للمقارنة.');return;}
  visual.seriesA=modal.querySelector('#compareSeriesA').value.trim()||'المجموعة الأولى';visual.seriesB=modal.querySelector('#compareSeriesB').value.trim()||'المجموعة الثانية';visual.colorA=safeVisualColor(modal.querySelector('#compareColorA').value);visual.colorB=safeVisualColor(modal.querySelector('#compareColorB').value);visual.items=items;
 }else if(type==='gauge'){
  const value=Number(modal.querySelector('#gaugeValue').value),max=Number(modal.querySelector('#gaugeMax').value);
  if(!Number.isFinite(value)||value<0||!Number.isFinite(max)||max<=0){alert('أدخل قيماً صحيحة، ويجب أن تكون القيمة القصوى أكبر من صفر.');return;}
  visual.label=modal.querySelector('#gaugeLabel').value.trim();visual.value=value;visual.max=max;visual.displayMode=modal.querySelector('#gaugeDisplayMode').value;visual.suffix=modal.querySelector('#gaugeSuffix').value.trim();visual.gradient=modal.querySelector('#gaugeGradient').value==='gradient';visual.color=safeVisualColor(modal.querySelector('#gaugeColor').value);visual.color2=safeVisualColor(modal.querySelector('#gaugeColor2').value);visual.color3=safeVisualColor(modal.querySelector('#gaugeColor3').value);
 }
 if(visualModalState.editIndex===null)window.SIYBContent.addVisual(idx,visual);
 else window.SIYBContent.updateVisual(idx,visualModalState.editIndex,visual);
 closeVisualModal();
 }catch(error){
  console.error('Visual element save failed:',error);
  alert('تعذر حفظ العنصر: '+(error?.message||'يرجى مراجعة البيانات والمحاولة مجدداً.'));
 }
}


/* Simple per-element presentation sequence controls */
const siybSequenceProgress=Object.create(null);
let siybSequencePendingStep=null;
let siybSequenceTimer=null;
let siybSequenceTimerToken=0;
const SIYB_SEQUENCE_SELECTOR=[
 '.head','h1','.eyebrow','.lead','.formula-example-block','ul:not(.user-extra-points) > li',
 '.grid:not(.user-extra-cards) > article','.steps > div',
 '.formula','.callout','.note',
 '.user-extra-points > li','.user-extra-cards > article',
 '.user-extra-image','.user-visual-card','.user-extra-table','.total-gauge-wrap',
 '.viz-wrap > .viz-title','.viz-wrap > .viz-subtitle',
 '.viz-wrap > .viz-bars','.viz-wrap > .viz-metric-grid',
 '.viz-wrap > .viz-details','.viz-wrap > .source-table',
 '.viz-wrap > .viz-caption','.viz-timeline > .viz-week',
 '.viz-wrap > .viz-timeline','.viz-product','.viz-shared-item',
 '.viz-wrap > .viz-legend','.panel'
].join(',');
function getSiybSequenceElements(slideElement){
 if(!slideElement)return [];
 const found=[...slideElement.querySelectorAll(SIYB_SEQUENCE_SELECTOR)];
 const unique=[...new Set(found)];
 // Keep only the outermost meaningful blocks to avoid hiding a child separately
 // when its containing card or chart is already one sequence item.
 return unique.filter(el=>!unique.some(other=>other!==el&&other.contains(el)));
}
function getSiybSequenceKey(el,index){
 const explicit=el.getAttribute('data-sequence-key');
 if(explicit)return explicit;
 const own=el.getAttribute('data-edit-path');
 if(own)return own;
 const descendant=el.querySelector('[data-edit-path]');
 if(descendant){
  const path=descendant.getAttribute('data-edit-path')||'';
  const parts=path.split('.');
  // For repeated blocks (steps.0, cards.0.1, extraCards.2.1),
  // keep the indexed item identity. Dropping the index caused every
  // sibling step/card to share one sequence record and one toolbar value.
  if(parts.length>1&&/^\d+$/.test(parts[1]))return parts.slice(0,2).join('.');
  if(parts.length>1)return parts.slice(0,-1).join('.');
  return path;
 }
 if(el.matches('.user-extra-image'))return 'extraImages.'+(el.dataset.imageIndex||index);
 if(el.matches('.user-visual-card'))return 'extraVisuals.'+(el.querySelector('[data-visual-edit]')?.dataset.visualEdit||index);
 return el.tagName.toLowerCase()+'.'+[...el.classList].sort().join('.')+'.'+index;
}
function getSiybSequenceConfig(slide,keys){
 if(!Array.isArray(slide.sequenceItems))slide.sequenceItems=[];
 const savedItems=slide.sequenceItems;
 const byKey=new Map(savedItems.map(item=>[item.key,item]));
 const validOrders=savedItems.map(item=>Number(item.order)).filter(value=>Number.isFinite(value)&&value>=1);
 let nextOrder=validOrders.length?Math.max(...validOrders)+1:1;
 keys.forEach((key,index)=>{
  if(!byKey.has(key)){
   const parts=String(key).split('.');
   const legacyGroupKey=parts.length>1&&/^\d+$/.test(parts[1])?parts[0]:null;
   const legacyGroup=legacyGroupKey?byKey.get(legacyGroupKey):null;
   if(legacyGroup){
    // One-time compatibility migration: older versions stored repeated
    // siblings under a shared key (e.g. "steps"). Copy its current settings
    // into separate per-item records, so existing values are preserved while
    // subsequent edits become fully independent.
    byKey.set(key,{key,order:legacyGroup.order,delay:legacyGroup.delay});
   }else{
    const order=savedItems.length?nextOrder++:index+1;
    byKey.set(key,{key,order,delay:0});
   }
  }
 });
 // Return in DOM order without sorting or normalizing the stored order values.
 // Equal order values are intentional and represent simultaneous appearance.
 const items=keys.map((key,index)=>byKey.get(key)||{key,order:index+1,delay:0});
 items.forEach((item,index)=>{
  const order=Number(item.order);
  item.order=Number.isFinite(order)?Math.max(1,Math.round(order)):index+1;
  const savedDelay=Number(item.delay)||0;
  item.delay=Math.max(0,Math.min(60,savedDelay));
 });
 slide.sequenceItems=items;
 return items;
}
function getSiybSequenceGroups(slide,active){
 const elements=getSiybSequenceElements(active),keys=elements.map(getSiybSequenceKey);
 const items=getSiybSequenceConfig(slide,keys);
 const elementByKey=new Map(elements.map((element,index)=>[keys[index],element]));
 const sorted=items.map((item,index)=>({...item,_domIndex:index}))
  .sort((a,b)=>a.order-b.order||a._domIndex-b._domIndex);
 const groups=[];
 sorted.forEach(item=>{
  let group=groups[groups.length-1];
  if(!group||group.order!==item.order){
   group={order:item.order,items:[],delay:0};
   groups.push(group);
  }
  group.items.push(item);
  // A shared order is revealed together; use the longest configured delay
  // so no member of a simultaneous group appears ahead of the others.
  group.delay=Math.max(group.delay,Math.max(0,Math.min(60,Number(item.delay)||0)));
 });
 groups.forEach(group=>group.elements=group.items.map(item=>elementByKey.get(item.key)).filter(Boolean));
 return groups;
}
function refreshSiybSequenceControlValues(active){
 if(!active)return;
 const slide=slides[idx],elements=getSiybSequenceElements(active);
 if(!slide)return;
 const keys=elements.map(getSiybSequenceKey);
 const items=getSiybSequenceConfig(slide,keys);
 const byKey=new Map(items.map(item=>[item.key,item]));
 elements.forEach((el,index)=>{
  const key=keys[index],item=byKey.get(key);
  const layer=document.getElementById('siybFloatingToolbarLayer');
  const tools=el.querySelector(':scope > .sequence-item-tools') ||
    (layer ? [...layer.querySelectorAll(':scope > .sequence-item-tools')].find(bar=>bar._floatingAnchor===el) : null);
  if(!tools||!item)return;
  const order=Number(item.order)||index+1;
  const delay=Math.max(0,Math.min(60,Number(item.delay)||0));
  const orderValue=tools.querySelector('.sequence-order-value');
  const delayValue=tools.querySelector('.sequence-delay-value');
  if(orderValue)orderValue.textContent=String(order);
  if(delayValue)delayValue.textContent=formatSiybDelay(delay)+'s';
  const orderMinus=tools.querySelector('.sequence-order-minus');
  const orderPlus=tools.querySelector('.sequence-order-plus');
  const delayMinus=tools.querySelector('.sequence-delay-minus');
  const delayPlus=tools.querySelector('.sequence-delay-plus');
  if(orderMinus)orderMinus.disabled=order<=1;
  if(orderPlus)orderPlus.disabled=false;
  if(delayMinus)delayMinus.disabled=delay<=0;
  if(delayPlus)delayPlus.disabled=delay>=60;
 });
}
function setSiybSequenceOrder(key,direction){
 const slide=slides[idx],active=stage.querySelector('.slide.active');
 const elements=getSiybSequenceElements(active),keys=elements.map(getSiybSequenceKey);
 if(!slide||!keys.includes(key))return;
 const items=getSiybSequenceConfig(slide,keys),item=items.find(entry=>entry.key===key);
 if(!item)return;
 const current=Math.max(1,Math.round(Number(item.order)||1));
 const next=Math.max(1,current+(direction<0?-1:1));
 if(next===current)return;
 rememberStructure();
 // Change only the selected element. Duplicate values are allowed.
 item.order=next;
 slide.sequenceItems=items;
 slide.sequenceEnabled=true;
 persistContentEdits();
 refreshSiybSequenceControlValues(active);
}
function formatSiybDelay(value){
 return Number(value).toFixed(2).replace(/\.?0+$/,'');
}
function setSiybSequenceDelay(key,direction){
 const slide=slides[idx],active=stage.querySelector('.slide.active');
 const elements=getSiybSequenceElements(active),keys=elements.map(getSiybSequenceKey);
 if(!slide||!keys.includes(key))return;
 const items=getSiybSequenceConfig(slide,keys),item=items.find(x=>x.key===key);
 if(!item)return;
 const current=Math.max(0,Math.min(60,Number(item.delay)||0));
 const next=Math.max(0,Math.min(60,Math.round((current+(direction<0?-0.25:0.25))*100)/100));
 if(next===current)return;
 rememberStructure();
 item.delay=next;slide.sequenceItems=items;slide.sequenceEnabled=true;
 persistContentEdits();
 refreshSiybSequenceControlValues(active);
}


let floatingToolIdCounter=0;

function ensureFloatingToolLayer(active){
 let layer=document.getElementById('siybFloatingToolbarLayer');
 if(!layer){
  layer=document.createElement('div');
  layer.id='siybFloatingToolbarLayer';
  layer.setAttribute('aria-label','أشرطة أدوات تحرير العناصر');
  document.body.appendChild(layer);
 }
 layer.dataset.activeSlide=active?.dataset?.slideIndex??'';
 return layer;
}
function positionFloatingToolbars(active){
 const layer=document.getElementById('siybFloatingToolbarLayer');
 if(!inlineEditing||!active||!layer)return;
 if(document.body.classList.contains('toc-open')){
  layer.querySelectorAll(':scope > [data-floating-toolbar="1"]').forEach(bar=>{
   bar.style.setProperty('visibility','hidden','important');
   bar.style.setProperty('pointer-events','none','important');
  });
  return;
 }
 const stageRect=stage.getBoundingClientRect();
 // The scrollable stage is the real visible viewport in edit mode.
 // CSS in the legacy toolbar portal forces display:inline-flex!important,
 // so visibility (also !important) is used for reliable clipping.
 const clipTop=Math.max(0,stageRect.top);
 const clipBottom=Math.min(window.innerHeight,stageRect.bottom);
 const clipLeft=Math.max(0,stageRect.left);
 const clipRight=Math.min(window.innerWidth,stageRect.right);
 layer.querySelectorAll(':scope > [data-floating-toolbar="1"]').forEach(bar=>{
  const hide=()=>{
   bar.style.setProperty('visibility','hidden','important');
   bar.style.setProperty('pointer-events','none','important');
  };
  hide();
  const anchor=bar._floatingAnchor;
  if(!anchor||!anchor.isConnected||!active.contains(anchor))return;
  const ar=anchor.getBoundingClientRect();
  // Hide when the anchored element is outside the visible stage viewport.
  if(ar.bottom<=clipTop||ar.top<clipTop||ar.top>=clipBottom||ar.right<=clipLeft||ar.left>=clipRight)return;
  const br=bar.getBoundingClientRect();
  const width=br.width,height=br.height;
  if(!width||!height)return;
  // Keep the toolbar directly above its element, but entirely within #stage.
  const top=ar.top-height-7;
  if(top<clipTop+2||top+height>clipBottom-2||width>clipRight-clipLeft)return;
  let left=ar.left+(ar.width-width)/2;
  left=Math.max(clipLeft+4,Math.min(clipRight-width-4,left));
  bar.style.setProperty('left',left+'px','important');
  bar.style.setProperty('top',top+'px','important');
  bar.style.setProperty('position','fixed','important');
  bar.style.setProperty('transform','none','important');
  bar.style.setProperty('visibility','visible','important');
  bar.style.setProperty('pointer-events','auto','important');
 });
}
function moveFloatingToolsToLayer(active){
 if(!active)return;
 const layer=ensureFloatingToolLayer(active);
 // Remove toolbars belonging to the previous slide before registering this one.
 layer.replaceChildren();
 const bars=[...active.querySelectorAll('.sequence-item-tools,.element-floating-tools')];
 bars.forEach(bar=>{
  const anchor=bar.parentElement;
  if(!anchor)return;
  bar._floatingAnchor=anchor;
  bar.dataset.floatingToolbar='1';
  bar.style.setProperty('visibility','hidden','important');
  bar.style.setProperty('pointer-events','none','important');
  layer.appendChild(bar);
 });
 positionFloatingToolbars(active);
 requestAnimationFrame(()=>positionFloatingToolbars(active));
}
function bindFloatingToolPositionUpdates(){
 if(window.__siybFloatingToolsBound)return;
 window.__siybFloatingToolsBound=true;
 const refresh=()=>requestAnimationFrame(()=>{
  const active=stage.querySelector('.slide.active');
  if(active)positionFloatingToolbars(active);
 });
 stage.addEventListener('scroll',refresh,{passive:true});
 // Capture scroll events from the slide itself (notably on mobile/tablet).
 document.addEventListener('scroll',refresh,{capture:true,passive:true});
 window.addEventListener('resize',refresh,{passive:true});
 window.visualViewport?.addEventListener('resize',refresh,{passive:true});
 window.visualViewport?.addEventListener('scroll',refresh,{passive:true});
 document.addEventListener('fullscreenchange',refresh);
}
function deleteSequenceElement(key,index,element){
 const parts=String(key||'').split('.');
 const root=parts[0],n=Number(parts[1]);
 if((root==='steps'||root==='bullets')&&Number.isInteger(n)){
  if(!confirm('حذف هذا العنصر؟ يمكنك التراجع عن الحذف.'))return;
  window.SIYBContent.deleteEditableBlock(idx,root+'.'+n);return;
 }
 if(['formula','result','example','activity','note','lead','tag'].includes(root)&&parts.length===1){
  if(!confirm('حذف هذا العنصر؟ يمكنك التراجع عن الحذف.'))return;
  window.SIYBContent.deleteEditableBlock(idx,root);return;
 }
 if(root==='extraImages'&&Number.isInteger(n)){
  if(confirm('حذف هذه الصورة؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deleteImage(idx,n);return;
 }
 if(root==='extraVisuals'&&Number.isInteger(n)){
  if(confirm('حذف هذا العنصر البصري؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deleteVisual(idx,n);return;
 }
 if(root==='extraPoints'&&Number.isInteger(n)){
  if(confirm('حذف هذه النقطة؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deletePoint(idx,n);return;
 }
 if(root==='extraCards'&&Number.isInteger(n)){
  if(confirm('حذف هذه البطاقة؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deleteExtraCard(idx,n);return;
 }
 if(root==='extraTables'&&Number.isInteger(n)){
  window.SIYBContent.deleteTable(idx,n);return;
 }
 if(root==='cards'&&Number.isInteger(n)){
  if(confirm('حذف هذه البطاقة؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deleteCard(idx,n);return;
 }
 // Some presentation-only sequence targets are not independently deletable.
 showSiybToast('هذا العنصر لا يدعم الحذف المستقل.',true);
}


function normalizeAllDeleteButtons(active){
 if(!active)return;
 const selector='.floating-toolbar-delete,.card-editor-delete,.content-block-delete,.point-editor-delete,.image-editor-delete,.hero-mark-delete,.visual-delete-button,[data-visual-delete]';
 const trash='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 active.querySelectorAll(selector).forEach(button=>{
  if(button.tagName!=='BUTTON')return;
  if(!button.querySelector('svg[aria-hidden="true"]') || /حذف|×/.test(button.textContent||'')){
   button.innerHTML=trash;
  }
  button.classList.add('floating-toolbar-delete');
  button.setAttribute('aria-label','حذف العنصر');
  button.title='حذف العنصر';
 });
 // Some legacy slide-specific delete controls used only visible text and no shared class.
 active.querySelectorAll('button').forEach(button=>{
  if(button.closest('.floating-toolbar-layer') || button.closest('.sequence-item-tools,.element-floating-tools')){
   if(/^\s*(×\s*)?حذف\s*$/.test(button.textContent||'')){
    button.innerHTML=trash;
    button.classList.add('floating-toolbar-delete');
    button.setAttribute('aria-label','حذف العنصر');
    button.title='حذف العنصر';
   }
  }
 });
}
function observeDeleteButtonInsertions(active){
 if(!active||active.__deleteButtonObserver)return;
 const observer=new MutationObserver(()=>{
  normalizeAllDeleteButtons(active);
 });
 observer.observe(active,{subtree:true,childList:true,characterData:true});
 active.__deleteButtonObserver=observer;
}

function consolidateElementDeleteTools(active){
 if(!inlineEditing||!active)return;
 const deleteSelector='.card-editor-delete,.content-block-delete,.point-editor-delete,.image-editor-delete,.hero-mark-delete,[data-visual-delete]';
 active.querySelectorAll(deleteSelector).forEach(del=>{
  // Normalize every delete control to the same icon-only trash button.
  // Replacing innerHTML does not remove the button's registered event listeners.
  del.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  del.setAttribute('aria-label',del.getAttribute('aria-label')||del.title||'حذف العنصر');
  del.title=del.title||'حذف العنصر';
  if(del.dataset.inFloatingToolbar==='1')return;
  // A sequence item gets one combined toolbar: order, timing and delete.
  const sequenceItem=del.closest('.sequence-editable-item');
  const sequenceTools=sequenceItem?.querySelector(':scope > .sequence-item-tools');
  if(sequenceTools){
   del.classList.add('floating-toolbar-delete');
   del.dataset.inFloatingToolbar='1';
   sequenceTools.appendChild(del);
   return;
  }
  // Other editable objects get their own floating bar rather than a loose icon.
  const host=del.parentElement;
  if(!host)return;
  let bar=host.querySelector(':scope > .element-floating-tools');
  if(!bar){
   bar=document.createElement('span');
   bar.className='element-floating-tools';
   bar.setAttribute('role','group');
   bar.setAttribute('aria-label','أدوات تحرير العنصر');
   host.classList.add('editor-tools-host');
   host.insertBefore(bar,host.firstChild);
  }
  del.classList.add('floating-toolbar-delete');
  del.dataset.inFloatingToolbar='1';
  bar.appendChild(del);
 });
}

function decorateSiybSequenceControls(active){
 if(!inlineEditing||!active)return;
 const slide=slides[idx],elements=getSiybSequenceElements(active);
 if(!elements.length)return;
 const keys=elements.map(getSiybSequenceKey);
 const configured=getSiybSequenceConfig(slide,keys);
 const byKey=new Map(configured.map(item=>[item.key,item]));
 elements.forEach((el,index)=>{
  const key=keys[index],item=byKey.get(key)||{key,order:index+1,delay:0};
  el.dataset.sequenceKey=key;
  el.classList.add('sequence-editable-item');
  if(el.querySelector(':scope > .sequence-item-tools'))return;
  const tools=document.createElement('span');
  tools.className='sequence-item-tools';
  const orderValue=Number(item.order)||index+1;
  const delayValue=Math.max(0,Math.min(60,Number(item.delay)||0));
  tools.innerHTML=`<span class="sequence-control-group sequence-order-group" aria-label="ترتيب الظهور"><button type="button" class="sequence-step-button sequence-order-minus" title="تقليل ترتيب الظهور" aria-label="تقليل ترتيب الظهور">−</button><b class="sequence-value sequence-order-value">${orderValue}</b><button type="button" class="sequence-step-button sequence-order-plus" title="زيادة ترتيب الظهور" aria-label="زيادة ترتيب الظهور">+</button></span><span class="sequence-control-group sequence-delay-group" aria-label="وقت الظهور"><button type="button" class="sequence-step-button sequence-delay-minus" title="تقليل الوقت بمقدار ربع ثانية" aria-label="تقليل الوقت بمقدار ربع ثانية">−</button><b class="sequence-value sequence-delay-value">${formatSiybDelay(delayValue)}s</b><button type="button" class="sequence-step-button sequence-delay-plus" title="زيادة الوقت بمقدار ربع ثانية" aria-label="زيادة الوقت بمقدار ربع ثانية">+</button></span>`;
  const deleteKey=key;
  const deleteParts=String(deleteKey).split('.');
  const deleteRoot=deleteParts[0],deleteIndex=Number(deleteParts[1]);
  const canDelete=(['steps','bullets','extraImages','extraVisuals','extraPoints','extraCards','extraTables','cards'].includes(deleteRoot)&&Number.isInteger(deleteIndex))||(['formula','result','example','activity','note','lead','tag'].includes(deleteRoot)&&deleteParts.length===1);
  const hasExistingDelete=!!el.querySelector('.card-editor-delete,.content-block-delete,.point-editor-delete,.image-editor-delete,.hero-mark-delete,[data-visual-delete]');
  if(canDelete&&!hasExistingDelete){
   const deleteButton=document.createElement('button');
   deleteButton.type='button';deleteButton.className='floating-toolbar-delete';
   deleteButton.title='حذف العنصر';deleteButton.setAttribute('aria-label','حذف العنصر');
   deleteButton.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
   deleteButton.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();deleteSequenceElement(deleteKey,index,el);});
   tools.appendChild(deleteButton);
  }
  // Card width control lives in the same floating toolbar as sequence and delete controls.
  if((deleteRoot==='cards'||deleteRoot==='extraCards')&&Number.isInteger(deleteIndex)){
   const cardList=deleteRoot==='cards'?slide?.cards:slide?.extraCards;
   const isFull=cardList?.[deleteIndex]?.[3]==='full';
   const widthButton=document.createElement('button');
   widthButton.type='button';
   widthButton.className='sequence-card-width-toggle';
   widthButton.title=isFull?'إرجاع البطاقة إلى نصف العرض':'توسيع البطاقة بعرض الشريحة';
   widthButton.setAttribute('aria-label',widthButton.title);
   widthButton.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
   widthButton.addEventListener('click',event=>{
    event.preventDefault();event.stopPropagation();
    window.SIYBContent.setCardWidth(idx,deleteIndex,isFull?'half':'full',deleteRoot==='extraCards');
   });
   tools.appendChild(widthButton);
  }
  tools.querySelector('.sequence-order-minus').disabled=orderValue<=1;
  tools.querySelector('.sequence-order-plus').disabled=false;
  tools.querySelector('.sequence-delay-minus').disabled=delayValue<=0;
  tools.querySelector('.sequence-delay-plus').disabled=delayValue>=60;
  tools.querySelector('.sequence-order-minus').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setSiybSequenceOrder(key,-1);});
  tools.querySelector('.sequence-order-plus').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setSiybSequenceOrder(key,1);});
  tools.querySelector('.sequence-delay-minus').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setSiybSequenceDelay(key,-1);});
  tools.querySelector('.sequence-delay-plus').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setSiybSequenceDelay(key,1);});
  el.appendChild(tools);
 });
}
function isSiybSequenceEnabled(slide){
 return !!(slide&&(slide.sequenceEnabled===true||(Array.isArray(slide.sequenceItems)&&slide.sequenceItems.length>0)));
}
function updateSiybSequenceStep(slide,active,previousProgress,nextProgress){
 if(!slide||!active||inlineEditing)return;
 const groups=getSiybSequenceGroups(slide,active);
 const from=Math.max(0,Math.min(groups.length,Number(previousProgress)||0));
 const to=Math.max(0,Math.min(groups.length,Number(nextProgress)||0));
 if(from===to){updateSiybSequenceNavigationState();return;}
 // Update only the group being revealed/hidden; leave previously revealed
 // elements untouched so their animations do not restart.
 const groupIndex=to>from?to-1:from-1;
 const group=groups[groupIndex];
 if(group){
  group.elements.forEach(el=>{
   if(to>from){
    el.classList.remove('sequence-pending');
    el.classList.add('sequence-revealed');
   }else{
    el.classList.remove('sequence-revealed');
    el.classList.add('sequence-pending');
   }
  });
 }
 updateSiybSequenceNavigationState();
}
function applySiybSequenceVisibility(){
 const active=stage.querySelector('.slide.active');
 if(!active||inlineEditing)return;
 const slide=slides[idx],id=slideIds[idx];
 if(!isSiybSequenceEnabled(slide))return;
 const elements=getSiybSequenceElements(active);
 if(!elements.length)return;
 const groups=getSiybSequenceGroups(slide,active);
 const progress=Math.max(0,Math.min(groups.length,Number(siybSequenceProgress[id])||0));
 elements.forEach(el=>{el.classList.remove('sequence-pending','sequence-revealed');});
 groups.forEach((group,index)=>{
  group.elements.forEach(el=>{
   if(index<progress)el.classList.add('sequence-revealed');
   else el.classList.add('sequence-pending');
  });
 });
 scheduleSiybSequenceAutoStep(id,groups,progress);
}
function scheduleSiybSequenceAutoStep(slideId,ordered,progress){
 // Presentation sequence is intentionally manual-only.
 // Never reveal the next item because time has elapsed.
 if(siybSequenceTimer){clearTimeout(siybSequenceTimer);siybSequenceTimer=null;}
 siybSequenceTimerToken++;
}
function updateSiybSequenceNavigationState(){
 const active=stage.querySelector('.slide.active'),slide=slides[idx],id=slideIds[idx];
 const sequenceActive=!!(isSiybSequenceEnabled(slide)&&!inlineEditing);
 const count=sequenceActive?getSiybSequenceGroups(slide,active).length:0;
 const progress=sequenceActive?Math.max(0,Math.min(count,Number(siybSequenceProgress[id])||0)):0;
 document.getElementById('prev').disabled=idx===0&&!(sequenceActive&&progress>0);
 document.getElementById('next').disabled=idx===slides.length-1&&!(sequenceActive&&progress<count);
}
function orderedSequenceItem(slide,active,progress){
 const groups=getSiybSequenceGroups(slide,active);
 return groups[progress]||null;
}
function handleSiybPresentationNavigation(direction){
 if(inlineEditing){go(idx+direction);return;}
 const slide=slides[idx],id=slideIds[idx],active=stage.querySelector('.slide.active');
 if(isSiybSequenceEnabled(slide)&&active){
  const count=getSiybSequenceGroups(slide,active).length;
  const progress=Math.max(0,Math.min(count,Number(siybSequenceProgress[id])||0));
  if(direction>0&&progress<count){
   if(siybSequencePendingStep)return;
   const nextItem=orderedSequenceItem(slide,active,progress);
   const delay=Math.max(0,Number(nextItem?.delay)||0);
   if(delay>0){
    const token=++siybSequenceTimerToken;
    siybSequencePendingStep={slideId:id,token};
    siybSequenceTimer=setTimeout(()=>{
     if(!siybSequencePendingStep||siybSequencePendingStep.token!==token||slideIds[idx]!==id)return;
     siybSequencePendingStep=null;siybSequenceTimer=null;
     siybSequenceProgress[id]=progress+1;updateSiybSequenceStep(slide,active,progress,progress+1);
    },delay*1000);
    return;
   }
   siybSequenceProgress[id]=progress+1;updateSiybSequenceStep(slide,active,progress,progress+1);return;
  }
  if(direction<0&&siybSequencePendingStep){
   if(siybSequenceTimer)clearTimeout(siybSequenceTimer);
   siybSequenceTimer=null;siybSequenceTimerToken++;siybSequencePendingStep=null;
   return;
  }
  if(direction<0&&progress>0){
   if(siybSequenceTimer){clearTimeout(siybSequenceTimer);siybSequenceTimer=null;siybSequenceTimerToken++;}
   siybSequenceProgress[id]=progress-1;updateSiybSequenceStep(slide,active,progress,progress-1);return;
  }
  if(direction<0&&progress===0&&idx>0){
   const previousId=slideIds[idx-1],previousSlideElement=stage.querySelector('.slide[data-slide-index="'+(idx-1)+'"]');
   const previousCount=isSiybSequenceEnabled(slides[idx-1])?getSiybSequenceGroups(slides[idx-1],previousSlideElement).length:0;
   if(isSiybSequenceEnabled(slides[idx-1]))siybSequenceProgress[previousId]=previousCount;
   go(idx-1,true);return;
  }
 }
 go(idx+direction);
}


function revealEditorToolAncestors(){
 const active=stage.querySelector('.slide.active');
 if(!active)return;
 const selector='.sequence-item-tools,.card-editor-delete,.card-editor-width,.content-block-delete,.point-editor-delete,.image-editor-delete,.hero-mark-delete';
 active.querySelectorAll(selector).forEach(tool=>{
  let parent=tool.parentElement;
  let first=true;
  while(parent&&parent!==active){
   parent.classList.add('editor-tools-overflow-visible');
   if(first){parent.classList.add('editor-tools-stacking');first=false;}
   parent=parent.parentElement;
  }
 });
}

function decorateStructuralEditor(){
 const active=stage.querySelector('.slide.active');if(!active)return;
 if(active.querySelector('.universal-content-tools'))return;
 const s=slides[idx];
 const addButtons=document.createElement('div');addButtons.className='universal-content-tools';
 addButtons.innerHTML='<button type="button" data-add-content="card">＋ إضافة بطاقة</button><button type="button" data-add-content="point">＋ إضافة نص / نقطة</button><button type="button" data-add-content="image">＋ إضافة صورة</button><button type="button" data-add-content="visual">＋ إضافة عنصر بصري</button><button type="button" data-add-content="table">＋ إضافة جدول</button><button type="button" data-add-content="flowchart">＋ إضافة مخطط</button>'+(slideIds[idx]==='slide-38'?'<button type="button" data-add-content="timeline-progress">＋ شريط تقدم للخطة</button>':'');
 addButtons.addEventListener('click',ev=>{const type=ev.target.closest('[data-add-content]')?.dataset.addContent;if(type==='card')window.SIYBContent.addCard(idx);if(type==='point')window.SIYBContent.addPoint(idx);if(type==='image'){const picker=document.createElement('input');picker.type='file';picker.accept='image/*';picker.onchange=()=>{const file=picker.files&&picker.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>window.SIYBContent.addImage(idx,String(reader.result));reader.readAsDataURL(file);};picker.click();}if(type==='visual')openVisualModal();if(type==='table')window.SIYBContent.addTable(idx);if(type==='flowchart'){window.SIYBContent.addFlowchart(idx,defaultFlowchart());}if(type==='timeline-progress')openTimelineProgressModal();});
 active.querySelector('.content')?.appendChild(addButtons);
 if(s.kind==='cards')active.querySelectorAll('.grid:not(.user-extra-cards) article').forEach((card,i)=>{if(card.querySelector('.card-editor-delete'))return;const b=document.createElement('button');b.className='card-editor-delete';b.type='button';b.title='حذف البطاقة';b.setAttribute('aria-label','حذف البطاقة');b.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';b.addEventListener('click',ev=>{ev.stopPropagation();if(confirm('حذف هذه البطاقة؟ يمكنك التراجع عن الحذف.'))window.SIYBContent.deleteCard(idx,i);});card.appendChild(b);});
 active.querySelectorAll('.user-extra-cards article').forEach((card,i)=>{const b=document.createElement('button');b.className='card-editor-delete';b.type='button';b.title='حذف البطاقة';b.innerHTML='×';b.onclick=()=>window.SIYBContent.deleteExtraCard(idx,i);card.appendChild(b);});
 active.querySelectorAll('.user-extra-points li').forEach((li,i)=>{const b=document.createElement('button');b.className='point-editor-delete';b.type='button';b.title='حذف النقطة';b.innerHTML='×';b.onclick=()=>window.SIYBContent.deletePoint(idx,i);li.appendChild(b);});
 active.querySelectorAll('.image-editor-delete').forEach(b=>{b.onclick=()=>{const n=Number(b.dataset.imageIndex);if(confirm('حذف هذه الصورة؟'))window.SIYBContent.deleteImage(idx,n);};});
 active.querySelectorAll('[data-visual-delete]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.visualDelete);if(confirm('حذف هذا العنصر البصري؟'))window.SIYBContent.deleteVisual(idx,n);});
 active.querySelectorAll('[data-delete-hero-mark]').forEach(b=>b.onclick=()=>{if(confirm('حذف شعار SIYB من هذه الشريحة؟'))window.SIYBContent.deleteHeroMark(idx);});
 if(s.kind==='cover'&&!s.hideHeroMark){
  const logo=active.querySelector('.heroMark');
  if(logo&&!logo.querySelector('[data-delete-hero-mark]')){
   const del=document.createElement('button');del.type='button';del.className='hero-mark-delete';del.dataset.deleteHeroMark='1';del.title='حذف شعار SIYB';del.textContent='×';del.setAttribute('aria-label','حذف شعار SIYB');del.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(confirm('حذف شعار SIYB من هذه الشريحة؟'))window.SIYBContent.deleteHeroMark(idx);});logo.appendChild(del);
  }
 }


 // Add delete controls to editable content blocks that previously had no delete icon.
 active.querySelectorAll('.formula[data-edit-path],.callout[data-edit-path],.note[data-edit-path],.steps > div,ul:not(.user-extra-points) > li').forEach(block=>{
  if(block.querySelector(':scope > .content-block-delete'))return;
  const pathNode=block.matches('[data-edit-path]')?block:block.querySelector('[data-edit-path]');
  const path=pathNode?.getAttribute('data-edit-path');
  if(!path||['title','sec'].includes(path))return;
  const del=document.createElement('button');
  del.type='button';del.className='content-block-delete';del.title='حذف العنصر';del.setAttribute('aria-label','حذف العنصر');
  del.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  del.addEventListener('click',ev=>{
   ev.preventDefault();ev.stopPropagation();
   if(!confirm('حذف هذا العنصر من الشريحة؟ يمكنك التراجع عن الحذف.'))return;
   try{window.SIYBContent.deleteEditableBlock(idx,path);}
   catch(error){showSiybToast(error.message||'تعذر حذف العنصر.',true);}
  });
  block.appendChild(del);
 });
 decorateSiybSequenceControls(active);
 consolidateElementDeleteTools(active);
 moveFloatingToolsToLayer(active);
 normalizeAllDeleteButtons(active);
 observeDeleteButtonInsertions(active);
 bindFloatingToolPositionUpdates();
 active.querySelectorAll('[data-size-index]').forEach(input=>{
  input.addEventListener('input',()=>{
   const n=Number(input.dataset.sizeIndex),v=Number(input.value);
   const out=active.querySelector('[data-size-output="'+n+'"]');if(out)out.textContent=v+'%';
   const figure=input.closest('.user-extra-image');
   const img=figure?.querySelector('img');
   if(img)img.style.setProperty('--mobile-image-scale',String(v/100));
   const wrapper=active.querySelector('.slide-content-with-images');
   if(wrapper){
    const values=[...active.querySelectorAll('[data-size-index]')].map(x=>Number(x.value)||100);
    const max=Math.max(40,...values);
    wrapper.style.setProperty('--image-column-size',Math.max(18,Math.min(55,34*max/100))+'%');
   }
  });
  input.addEventListener('change',()=>window.SIYBContent.setImageSize(idx,Number(input.dataset.sizeIndex),Number(input.value)));
 });
 active.querySelectorAll('[data-size-reset]').forEach(b=>b.onclick=()=>window.SIYBContent.setImageSize(idx,Number(b.dataset.sizeReset),100));
}
document.getElementById('addSlideBtn').addEventListener('click',()=>{
 window.SIYBContent.addSlideAfter(idx);
 showSiybToast(siybSlideClipboard?'أضيفت شريحة فارغة. اضغط «لصق» لإدراج الشريحة المنسوخة.':'تمت إضافة شريحة فارغة جديدة.');
});
document.getElementById('duplicateSlideBtn').addEventListener('click',()=>{
 siybSlideClipboard={slide:cloneContent(slides[idx]),sourceId:slideIds[idx]};
 const pasteButton=document.getElementById('pasteSlideBtn');pasteButton.disabled=false;
 pasteButton.setAttribute('aria-label','لصق الشريحة المنسوخة');
 showSiybToast('تم نسخ الشريحة. أضف شريحة جديدة فارغة ثم اضغط «لصق».');
});
document.getElementById('pasteSlideBtn').addEventListener('click',()=>{
 if(!siybSlideClipboard){showSiybToast('انسخ شريحة أولاً قبل اللصق.',true);return;}
 if(slides[idx]?.kind!=='blank'){
  showSiybToast('لصق الشريحة يتطلب شريحة فارغة. اضغط «＋ شريحة» أولاً.',true);return;
 }
 try{
  window.SIYBContent.pasteCopiedSlide(idx);
  showSiybToast('تم لصق الشريحة بنجاح في الشريحة الجديدة.');
 }catch(error){showSiybToast(error.message||'تعذر لصق الشريحة.',true);}
});
document.getElementById('deleteSlideBtn').addEventListener('click',()=>{if(!confirm('حذف الشريحة الحالية؟ يمكنك التراجع عن الحذف.'))return;window.SIYBContent.deleteSlide(idx);setTransferStatus('تم حذف الشريحة');});
document.getElementById('undoBtn').addEventListener('click',()=>{if(!window.SIYBContent.undo())setTransferStatus('لا توجد عملية للتراجع عنها');else setTransferStatus('تم التراجع عن آخر عملية');});
document.getElementById('redoBtn').addEventListener('click',()=>{if(!window.SIYBContent.redo())setTransferStatus('لا توجد عملية لإعادتها');else setTransferStatus('تمت إعادة العملية');});

/* Phase 16 — table editor interactions, selection, resize and persistence */
let siybTableResizeState=null;
let siybTableHistoryTarget=null;
stage.addEventListener('focusin',event=>{
 const cell=event.target.closest?.('[data-table-cell],[data-table-title]');
 if(!cell||!inlineEditing)return;
 const key=cell.dataset.tableIndex+':'+(cell.dataset.rowIndex??'title')+':'+(cell.dataset.colIndex??'');
 if(siybTableHistoryTarget!==key){rememberStructure();siybTableHistoryTarget=key;}
});
stage.addEventListener('focusout',event=>{
 if(event.target.matches?.('[data-table-cell],[data-table-title]'))siybTableHistoryTarget=null;
});
stage.addEventListener('input',event=>{
 const cell=event.target.closest?.('[data-table-cell]');
 const title=event.target.closest?.('[data-table-title]');
 if(!inlineEditing)return;
 if(cell)window.SIYBContent.updateTableCell(idx,Number(cell.dataset.tableIndex),Number(cell.dataset.rowIndex),Number(cell.dataset.colIndex),cell.innerText);
 else if(title)window.SIYBContent.updateTableTitle(idx,Number(title.dataset.tableIndex),title.innerText);
});
stage.addEventListener('click',event=>{
 if(event.target.closest?.('[data-table-resize]')){event.preventDefault();event.stopPropagation();return;}
 const cell=event.target.closest?.('[data-table-cell]');
 if(cell&&inlineEditing){
  const table=cell.closest('.user-extra-table');
  table?.querySelectorAll('.table-selected-cell').forEach(node=>node.classList.remove('table-selected-cell'));
  cell.classList.add('table-selected-cell');
  table.dataset.selectedRow=cell.dataset.rowIndex;
  table.dataset.selectedCol=cell.dataset.colIndex;
 }
 const button=event.target.closest?.('[data-table-action]');
 if(!button||!inlineEditing)return;
 const table=button.closest('.user-extra-table');if(!table)return;
 const tableIndex=Number(table.dataset.tableIndex),row=Number(table.dataset.selectedRow),col=Number(table.dataset.selectedCol);
 const action=button.dataset.tableAction;
 if(action==='add-row')window.SIYBContent.addTableRow(idx,tableIndex);
 else if(action==='add-col')window.SIYBContent.addTableColumn(idx,tableIndex);
 else if(action==='delete-row'){
  if(!Number.isInteger(row)||row<=0){showSiybToast('حدد خلية في صف البيانات المراد حذفه، ولا يمكن حذف صف العناوين.',true);return;}
  if(confirm('حذف الصف المحدد؟'))window.SIYBContent.deleteTableRow(idx,tableIndex,row);
 }else if(action==='delete-col'){
  if(!Number.isInteger(col)){showSiybToast('حدد خلية في العمود المراد حذفه.',true);return;}
  if(confirm('حذف العمود المحدد؟'))window.SIYBContent.deleteTableColumn(idx,tableIndex,col);
 }else if(action==='delete-table')window.SIYBContent.deleteTable(idx,tableIndex);
});
stage.addEventListener('pointerdown',event=>{
 const handle=event.target.closest?.('[data-table-resize]');
 if(!handle||!inlineEditing)return;
 const tableEl=handle.closest('.user-extra-table');if(!tableEl)return;
 const tableIndex=Number(tableEl.dataset.tableIndex),table=slides[idx]?.extraTables?.[tableIndex];if(!table)return;
 const tableNode=tableEl.querySelector('table');
 if(handle.dataset.tableResize==='col'){
  const colIndex=Number(handle.dataset.colIndex),col=tableNode.querySelectorAll('col')[colIndex],nextCol=tableNode.querySelectorAll('col')[colIndex+1];
  if(!col)return;
  const totalWidth=tableNode.getBoundingClientRect().width||1;
  const widths=table.columnWidths?.length?[...table.columnWidths]:[...tableNode.querySelectorAll('col')].map(c=>c.getBoundingClientRect().width/totalWidth*100);
  siybTableResizeState={kind:'col',tableIndex,colIndex,startX:event.clientX,startWidths:widths,totalWidth};
 }else{
  const rowIndex=Number(handle.dataset.rowIndex),row=tableNode.querySelectorAll('tr')[rowIndex];if(!row)return;
  siybTableResizeState={kind:'row',tableIndex,rowIndex,startY:event.clientY,startHeight:row.getBoundingClientRect().height};
 }
 rememberStructure();event.preventDefault();event.stopPropagation();
});
document.addEventListener('pointermove',event=>{
 if(!siybTableResizeState)return;
 const state=siybTableResizeState,tableEl=stage.querySelector('.slide.active .user-extra-table[data-table-index="'+state.tableIndex+'"]'),tableNode=tableEl?.querySelector('table');if(!tableNode)return;
 if(state.kind==='col'){
  const widths=[...state.startWidths],i=state.colIndex,j=i+1;
  if(j>=widths.length)return;
  const delta=(event.clientX-state.startX)/state.totalWidth*100;
  const total=widths[i]+widths[j],next=Math.max(8,Math.min(total-8,widths[i]+delta));
  widths[i]=next;widths[j]=total-next;
  const cols=tableNode.querySelectorAll('col');cols[i].style.width=widths[i]+'%';cols[j].style.width=widths[j]+'%';
  state.currentWidths=widths;
 }else{
  const height=Math.max(42,Math.min(400,state.startHeight+(event.clientY-state.startY)));
  const row=tableNode.querySelectorAll('tr')[state.rowIndex];if(row)row.style.height=height+'px';
  state.currentHeight=height;
 }
});
document.addEventListener('pointerup',()=>{
 const state=siybTableResizeState;if(!state)return;
 if(state.kind==='col'&&state.currentWidths)window.SIYBContent.setTableColumnWidths(idx,state.tableIndex,state.currentWidths);
 if(state.kind==='row'&&state.currentHeight)window.SIYBContent.setTableRowHeight(idx,state.tableIndex,state.rowIndex,state.currentHeight);
 siybTableResizeState=null;
});

function draw(){if(typeof renderTiles==='function')renderTiles();stage.innerHTML='';const zoomHost=document.getElementById('editorZoomHost');if(zoomHost)zoomHost.innerHTML=inlineEditing?editorZoomToolbarMarkup():'';if(!inlineEditing){const floatingLayer=document.getElementById('siybFloatingToolbarLayer');if(floatingLayer)floatingLayer.replaceChildren();}slides.forEach((s,i)=>{let e=document.createElement('section');const vm=slideVisualMeta[slideIds[i]]||{brand:null,stepFill:false,target:false};e.dataset.slideIndex=String(i);e.dataset.originalSlideNumber=String(slideIds[i]||'').replace('slide-','');e.className='slide '+(s.kind==='cover'?'dark ':'')+(vm.brand?'brandmotion altformula '+vm.brand[2]+' ':'')+(vm.stepFill?'stepfill ':'')+(vm.target?'target-card-layout ':'')+(i===idx?'active':'');if(vm.brand){e.style.setProperty('--accent',vm.brand[0]);e.style.setProperty('--tint',vm.brand[1]);}e.innerHTML=(s.kind==='cover'?'':'<div class="head"><span data-edit-path="title">'+esc(s.title)+'</span><small data-edit-path="sec">'+esc(s.sec)+'</small></div>')+'<div class="content">'+body(s)+renderExtraTables(s,i)+'</div>';stage.appendChild(e)});document.getElementById('section').textContent=slides[idx].sec+' · '+slides[idx].title;document.getElementById('counter').textContent=String(idx+1).padStart(2,'0')+' / '+slides.length;document.getElementById('progress').style.width=((idx+1)/slides.length*100)+'%';if(inlineEditing){decorateStructuralEditor();revealEditorToolAncestors();bindEditorZoomControls();}else applySiybSequenceVisibility();updateSiybSequenceNavigationState();fitActiveSlide();if(slides[idx].kind==='quiz'){qi=0;showQ()}if(!inlineEditing&&!animatedSlides.has(idx)){animatedSlides.add(idx);const activeSlide=stage.querySelector('.slide.active');animateNumericText(activeSlide);animateCircularGauge(activeSlide)}if(!inlineEditing){animateExtraVisualCounters(stage.querySelector('.slide.active'));animateExtraVisualGauges(stage.querySelector('.slide.active'))}}
function go(n,preserveSequence=false){if(n<0||n>=slides.length)return;if(siybSequenceTimer){clearTimeout(siybSequenceTimer);siybSequenceTimer=null;siybSequenceTimerToken++;}siybSequencePendingStep=null;if(!preserveSequence)siybSequenceProgress[slideIds[n]]=0;idx=n;toc.classList.remove('open');document.body.classList.remove('toc-open');draw()}

window.addEventListener('resize',()=>requestAnimationFrame(fitActiveSlide),{passive:true});
document.addEventListener('fullscreenchange',()=>setTimeout(fitActiveSlide,80));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitActiveSlide());

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('visualEditorModal')?.classList.contains('open'))closeVisualModal();if(e.key==='Escape')document.getElementById('siybSettingsModal')?.classList.remove('open');});
document.getElementById('prev').onclick=()=>handleSiybPresentationNavigation(-1);document.getElementById('next').onclick=()=>handleSiybPresentationNavigation(1);

/* Presentation-only mouse-wheel slide navigation.
   Editor zoom and editing interactions remain untouched. */
let siybWheelNavAccum=0;
let siybWheelNavLastAt=0;
document.addEventListener('wheel',event=>{
 if(inlineEditing)return;
 if(event.ctrlKey||event.metaKey)return;
 const target=event.target;
 if(!target?.closest?.('#stage'))return;
 if(document.body.classList.contains('toc-open'))return;
 if(document.querySelector('#siybSettingsModal.open,#visualEditorModal.open,.modal.open'))return;
 if(target.closest?.('input,textarea,select,button,a,[contenteditable="true"],[data-no-slide-wheel],.table-editor-toolbar'))return;
 // Preserve natural scrolling inside any independently scrollable content area.
 const scrollable=target.closest?.('[data-wheel-scroll],.modal-body,.settings-content,.toc-content');
 if(scrollable)return;
 event.preventDefault();
 const delta=event.deltaY;
 if(Math.abs(delta)<1)return;
 const now=Date.now();
 if(now-siybWheelNavLastAt<480)return;
 siybWheelNavAccum+=delta;
 if(Math.abs(siybWheelNavAccum)<55)return;
 const direction=siybWheelNavAccum>0?1:-1;
 siybWheelNavAccum=0;
 siybWheelNavLastAt=now;
 handleSiybPresentationNavigation(direction);
},{capture:true,passive:false});
document.getElementById('tocBtn').onclick=()=>{
 const opened=toc.classList.toggle('open');
 document.body.classList.toggle('toc-open',opened);
 const layer=document.getElementById('siybFloatingToolbarLayer');
 if(layer){
  layer.querySelectorAll(':scope > [data-floating-toolbar="1"]').forEach(bar=>{
   if(opened){
    bar.style.setProperty('visibility','hidden','important');
    bar.style.setProperty('pointer-events','none','important');
   }else{
    bar.style.removeProperty('visibility');
    bar.style.removeProperty('pointer-events');
   }
  });
 }
 if(!opened&&inlineEditing){
  const active=stage.querySelector('.slide.active');
  if(active)requestAnimationFrame(()=>positionFloatingToolbars(active));
 }
};document.getElementById('fullBtn').onclick=()=>{if(inlineEditing)return;document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();};
document.addEventListener('keydown',e=>{
 if(inlineEditing&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)window.SIYBContent.redo();else window.SIYBContent.undo();return;}
 if(inlineEditing&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){e.preventDefault();window.SIYBContent.redo();return;}
 if(inlineEditing&&e.key==='Escape'){setInlineMode(false);return;}
 // While typing in a table cell/title or any editable field, keep spaces and
 // arrow keys for text editing instead of triggering slide navigation.
 const editingTarget=e.target?.closest?.('[data-table-cell],[data-table-title],[contenteditable="true"],input,textarea,select');
 if(inlineEditing&&editingTarget)return;
 if(['ArrowLeft','PageDown',' '].includes(e.key)){e.preventDefault();handleSiybPresentationNavigation(1)}
 if(['ArrowRight','PageUp'].includes(e.key)){e.preventDefault();handleSiybPresentationNavigation(-1)}
 if(e.key==='Escape'){toc.classList.remove('open');document.body.classList.remove('toc-open')}
});
function renderTiles(){
 const host=document.getElementById('tiles');host.innerHTML='';
 if(inlineEditing){
  const tools=document.createElement('div');tools.className='toc-edit-tools';
  tools.innerHTML='<button type="button" data-toc-act="add">＋ إضافة شريحة</button><button type="button" data-toc-act="undo">↶ تراجع</button><button type="button" data-toc-act="redo">↷ إعادة</button><span>اسحب البطاقات لتغيير ترتيب الشرائح، أو استخدم الأسهم</span>';
  tools.addEventListener('click',ev=>{const a=ev.target.closest('[data-toc-act]')?.dataset.tocAct;if(!a)return;if(a==='add')window.SIYBContent.addSlideAfter(idx);if(a==='undo')window.SIYBContent.undo();if(a==='redo')window.SIYBContent.redo();});
  host.appendChild(tools);
 }
 slides.forEach((s,i)=>{
  const b=document.createElement('div');b.className='tile';b.draggable=inlineEditing;b.dataset.slideIndex=i;
  b.innerHTML='<div class="tile-top"><small>'+String(i+1).padStart(2,'0')+' · '+esc(s.sec)+'</small><span class="tile-actions"><button type="button" data-act="up" title="نقل للأعلى">↑</button><button type="button" data-act="down" title="نقل للأسفل">↓</button><button type="button" data-act="copy" title="نسخ">＋</button><button type="button" data-act="delete" title="حذف">×</button></span></div><b>'+esc(s.title)+'</b><span class="tile-drag-hint">⠿ اسحب لإعادة الترتيب</span>';
  b.addEventListener('click',ev=>{
   const act=ev.target.closest('[data-act]')?.dataset.act;
   if(act){ev.stopPropagation();if(act==='up')reorderSlide(i,i-1);if(act==='down')reorderSlide(i,i+1);if(act==='copy')window.SIYBContent.duplicateSlide(i);if(act==='delete'&&slides.length>1&&confirm('حذف هذه الشريحة؟ يمكنك التراجع.'))window.SIYBContent.deleteSlide(i);return;}
   go(i);
  });
  b.addEventListener('dragstart',ev=>{if(!inlineEditing){ev.preventDefault();return;}ev.dataTransfer.setData('text/plain',String(i));ev.dataTransfer.effectAllowed='move';b.classList.add('dragging');});
  b.addEventListener('dragend',()=>b.classList.remove('dragging'));
  b.addEventListener('dragover',ev=>{if(inlineEditing){ev.preventDefault();b.classList.add('drag-over');}});
  b.addEventListener('dragleave',()=>b.classList.remove('drag-over'));
  b.addEventListener('drop',ev=>{if(!inlineEditing)return;ev.preventDefault();b.classList.remove('drag-over');const from=Number(ev.dataTransfer.getData('text/plain'));const to=Number(b.dataset.slideIndex);reorderSlide(from,to);});
  host.appendChild(b);
 });
}
renderTiles();

function calculate(){let a=+document.getElementById('direct').value||0,r=+document.getElementById('rate').value||0,b=a*r/100;document.getElementById('indirect').textContent=b.toFixed(2);document.getElementById('total').textContent=(a+b).toFixed(2);document.getElementById('explain').textContent=a.toFixed(2)+' × '+r.toFixed(2)+'% = '+b.toFixed(2)+'؛ الإجمالي = '+(a+b).toFixed(2)}

/* Phase 4 — calculation engine foundation and synchronized live calculator */
const SIYBCalculationEngine=(()=>{
 const round2=n=>Math.round((Number(n)+Number.EPSILON)*100)/100;
 function unitCost(direct,loadingRate){
  const a=Number(direct),r=Number(loadingRate);
  if(!Number.isFinite(a)||!Number.isFinite(r)||a<0||r<0) throw new Error('أدخل قيماً رقمية صحيحة وغير سالبة.');
  const indirect=round2(a*r/100);
  return {direct:round2(a),loadingRate:r,indirect,total:round2(a+indirect),formula:`${a.toFixed(2)} × ${r.toFixed(2)}% = ${indirect.toFixed(2)}؛ الإجمالي = ${round2(a+indirect).toFixed(2)}`};
 }
 function syncGauge(root,value){
  const wrap=root?.querySelector('.total-gauge-wrap'); if(!wrap||!Number.isFinite(Number(value)))return false;
  const target=Math.max(0,Number(value)),max=Math.max(target,Number(wrap.dataset.gaugeMax)||target||1);
  wrap.dataset.gaugeTarget=String(target);wrap.dataset.gaugeMax=String(max);
  const decimals=2,suffix=wrap.dataset.gaugeSuffix||'',circ=2*Math.PI*70;
  const valueNode=wrap.querySelector('.gauge-value'),arc=wrap.querySelector('.gauge-progress');
  if(valueNode)valueNode.textContent=target.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+suffix;
  if(arc){arc.style.strokeDasharray=String(circ);arc.style.strokeDashoffset=String(circ*(1-Math.min(1,target/max)));}
  wrap.dataset.started='1';wrap.classList.add('is-running');return true;
 }
 return Object.freeze({unitCost,syncGauge,round2});
})();
window.SIYBCalculationEngine=SIYBCalculationEngine;
function calculate(){
 const direct=document.getElementById('direct'),rate=document.getElementById('rate');
 const indirect=document.getElementById('indirect'),total=document.getElementById('total'),explain=document.getElementById('explain');
 if(!direct||!rate||!indirect||!total||!explain)return null;
 try{
  const result=SIYBCalculationEngine.unitCost(direct.value,rate.value);
  indirect.textContent=result.indirect.toFixed(2);total.textContent=result.total.toFixed(2);explain.textContent=result.formula;
  indirect.dataset.calculatedValue=String(result.indirect);total.dataset.calculatedValue=String(result.total);
  explain.classList.remove('calc-error');return result;
 }catch(error){explain.textContent=error.message;explain.classList.add('calc-error');return null;}
}
/* Live recalculation is limited to the dedicated calculator inputs; presentation text is never parsed as code or formula. */
stage.addEventListener('input',event=>{if(event.target.matches('#direct,#rate'))calculate();});
stage.addEventListener('change',event=>{if(event.target.matches('#direct,#rate'))calculate();});

function showQ(){let q=slides[idx].questions[qi];document.getElementById('question').textContent=q[0];let box=document.getElementById('options');box.innerHTML='';document.getElementById('feedback').textContent='اختر إجابة واحدة.';q[1].forEach((t,i)=>{let b=document.createElement('button');b.className='quiz';b.textContent=t;b.onclick=()=>{[...box.children].forEach(x=>x.disabled=true);if(i===q[2]){b.classList.add('good');document.getElementById('feedback').textContent=q[3]}else{b.classList.add('bad');box.children[q[2]].classList.add('good');document.getElementById('feedback').textContent='الإجابة الصحيحة: '+q[1][q[2]]}};box.appendChild(b)})}
function nextQuestion(){qi=(qi+1)%slides[idx].questions.length;showQ()}
draw();
