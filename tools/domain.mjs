// صفحة الدومين: البحث، المزايا، الخطوات، ونموذج الحجز. التنسيق بـ assets/domain.css والحركة بـ assets/domain.js
const GOVS = ['دمشق', 'ريف دمشق', 'حلب', 'حمص', 'حماة', 'اللاذقية', 'طرطوس', 'إدلب', 'درعا', 'السويداء', 'القنيطرة', 'دير الزور', 'الرقة', 'الحسكة'];
const field = (id, label, attrs = '') => `<label class="bk-f" for="bk-${id}"><span>${label}</span><input id="bk-${id}" name="${id}" required ${attrs}></label>`;
const file = (id, label, hint) => `<label class="bk-up" for="bk-${id}"><input type="file" id="bk-${id}" name="${id}" accept="image/*,application/pdf" required><b>${label}</b><small data-hint="${hint}">${hint}</small></label>`;

export const searchBox = `<form class="ds" id="search" role="search">
                    <label for="ds-q">اكتب الاسم يلي بدك ياه</label>
                    <div class="ds-b"><input id="ds-q" dir="ltr" maxlength="80" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="maamoulna.sy"><button type="submit" class="btn">افحص</button></div>
                    <div class="ds-r" role="status" aria-live="polite"></div>
                </form>
                <button type="button" class="try" data-wyko hidden>ما عندك اسم؟ خلي وايكو يقترحلك</button>`;

export const sections = ar => `
        <section>
            <h2>شو بتاخد مع الحجز؟</h2>
            <ul class="pk">
                <li><b>بياناتك محمية</b>حماية WHOIS مفعّلة من أول يوم، فما حدا بيشوف رقمك وعنوانك.</li>
                <li><b>منذكّرك قبل ما يخلص</b>قبل 30 يوم، و14، و7، وقبل يوم واحد.</li>
                <li><b>استضافة DNS</b>منها بينربط الدومين بموقعك وبريدك.</li>
                <li><b>بريد وشهادات SSL</b>إذا بدك بريد باسمك أو شهادة لموقعك، منضيفلك السجلات اللازمة.</li>
            </ul>
        </section>

        <section>
            <h2>كيف بيصير حجز ${ar('.sy')}؟</h2>
            <ol class="sp">
                <li><b>افحص الاسم وابعت الطلب</b>بتعبّي بياناتك وبترفع الأوراق من هالصفحة.</li>
                <li><b>الفريق بيراجع طلبك</b>منتأكد من الاسم والأوراق قبل ما تدفع شي.</li>
                <li><b>ادفع بشام كاش</b>بالليرة السورية بس. منبعتلك التفاصيل عالواتساب.</li>
                <li><b>وقّع الاستمارة</b>منبعتلك ياها جاهزة، وما بدها غير توقيعك.</li>
                <li><b>بيجهز الدومين</b>بعد الموافقة، بياخد تقريباً من ساعة لـ 48 ساعة.</li>
            </ol>
        </section>

        <section id="book">
            <h2>احجز دومينك السوري</h2>
            <form class="bk" novalidate>
                <p class="bk-n">للدومين السوري بس (${ar('.sy')} وعائلته). العالمي متل ${ar('.com')} ما بده أوراق، احجزه من نتيجة البحث فوق.</p>
                <fieldset class="bk-k"><legend>الحجز لمين؟</legend>
                    <label><input type="radio" name="kind" value="person" checked><span>فرد</span></label>
                    <label><input type="radio" name="kind" value="org"><span>شركة أو منظمة</span></label>
                </fieldset>
                <div class="bk-g">
                    ${field('domain', 'الدومين', 'dir="ltr" maxlength="80" autocapitalize="none" spellcheck="false" placeholder="maamoulna.sy"')}
                    <div data-for="org" hidden>${field('org', 'اسم الشركة أو المنظمة', 'maxlength="120" autocomplete="organization"')}</div>
                    ${field('first', '<span data-person="الاسم الأول" data-org="اسم المسؤول">الاسم الأول</span>', 'maxlength="80" autocomplete="given-name"')}
                    ${field('family', 'اسم العائلة', 'maxlength="80" autocomplete="family-name"')}
                    <label class="bk-f" for="bk-gov"><span>المحافظة</span><select id="bk-gov" name="gov" required><option value="">اختار</option>${GOVS.map(g => `<option>${g}</option>`).join('')}</select></label>
                    ${field('city', 'المدينة', 'maxlength="60" autocomplete="address-level2"')}
                    ${field('street', 'الشارع والعنوان بالتفصيل', 'maxlength="160" autocomplete="street-address"')}
                    ${field('phone', 'رقم الموبايل (واتساب)', 'type="tel" dir="ltr" maxlength="30" autocomplete="tel" placeholder="09xxxxxxxx"')}
                    ${field('email', 'البريد الإلكتروني', 'type="email" dir="ltr" maxlength="100" autocomplete="email" placeholder="name@gmail.com"')}
                </div>
                <fieldset class="bk-d" data-for="person"><legend>الهوية السورية، وجهين</legend>
                    <div>${file('front', 'الوجه الأمامي', 'صورة واضحة')}${file('back', 'الوجه الخلفي', 'صورة واضحة')}</div>
                </fieldset>
                <fieldset class="bk-d" data-for="org" hidden disabled><legend>أوراق الجهة</legend>
                    <div class="bk-k"><label><input type="radio" name="regkind" value="register" checked><span>سجل تجاري</span></label><label><input type="radio" name="regkind" value="licence"><span>ترخيص</span></label></div>
                    <div>${file('reg', 'السجل أو الترخيص', 'صورة أو PDF')}${file('doc', 'وثيقة رسمية تانية للجهة', 'صورة أو PDF')}</div>
                </fieldset>
                <p hidden><label>لا تعبّي هالخانة <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
                <label class="bk-a"><input type="checkbox" name="agree" value="yes" required><span>البيانات صحيحة، وموافق تستخدموها وتبعتوها لشركة الحجز المرخّصة لتسجيل الدومين.</span></label>
                <p class="bk-t">المجموع: <b>${ar('1,500 ل.س')}</b> جديدة للسنة الأولى، والتجديد بنفس السعر. ما بتدفع هلق، الفريق بيراجع طلبك بالأول.</p>
                <p class="bk-e" role="alert" hidden></p>
                <button type="submit" class="btn">ابعت طلب الحجز</button>
            </form>
            <div class="bk-ok" role="status" hidden></div>
        </section>`;
