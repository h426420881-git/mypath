/* ================= My Path — منصة دربي التعليمية =================
   نسخة المرحلة الأولى: هوية + رئيسية + حساب + تبويبات جاهزة
   إعداد: م. مراد حسن
================================================================= */
(function () {
  'use strict';

  /* ---------------- ثوابت ---------------- */
  var EXAM_DATE = new Date('2027-06-15T08:00:00');
  var JOURNEY_START = new Date('2026-09-01T00:00:00');
  var DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var CORE = ['اللغة العربية', 'اللغة الإنجليزية', 'التربية الإسلامية'];
  var BRANCHES = {
    'علمي': ['الرياضيات', 'الفيزياء', 'الكيمياء', 'العلوم الحياتية'].concat(CORE, ['التكنولوجيا']),
    'أدبي': ['اللغة العربية', 'اللغة الإنجليزية', 'التربية الإسلامية', 'التاريخ', 'الجغرافيا', 'الثقافة العامة', 'الرياضيات', 'التكنولوجيا'],
    'ريادة': CORE.concat(['الرياضيات', 'التكنولوجيا', 'الريادة والأعمال', 'الإدارة والاقتصاد']),
    'صناعي': ['اللغة العربية', 'اللغة الإنجليزية', 'التربية الإسلامية', 'الرياضيات', 'الفيزياء', 'التكنولوجيا', 'التدريب العملي'],
    'شرعي': ['اللغة العربية', 'اللغة الإنجليزية', 'التربية الإسلامية', 'الرياضيات', 'التفسير والحديث', 'الفقه', 'التوحيد']
  };
  var AVATARS = ['spark', 'moon', 'sun', 'book', 'gem', 'target', 'cards', 'dove', 'timer', 'bot'];
  var LS_ACC = 'mypath:accounts';
  var LS_SESS = 'mypath:session';
  var LS_DATA = 'mypath:data:';
  var LS_THEME = 'mypath:theme';
  var ADMIN_HASH = 'e8a01cef9556cd08df700b756d781672f9745de53f1f4a239188aa33363931ad';
  /* روابط المكتبة (كراسة الكامل + التجريبي) — تُستورد بضغطة وحدة */
  var LIB_LINKS = [["كراسة الكامل — الوحدة الأولى (مع الحل)","الرياضيات","كراسة أ. سائد الحلاق","الوحدة الأولى","https://drive.google.com/drive/folders/1jrQ61CyI-p_GQcB-CqukK1XZdjQYcofe"],
    ["كراسة الكامل — الوحدة الثانية (مع الحلول)","الرياضيات","كراسة أ. سائد الحلاق","الوحدة الثانية","https://drive.google.com/drive/folders/1k3L8AglUuUG2OHcM1JdFND3advDmL7DR"],
    ["كراسة الكامل — الوحدة الثالثة (مع الحلول)","الرياضيات","كراسة أ. سائد الحلاق","الوحدة الثالثة","https://drive.google.com/drive/folders/1oL1fguubir63tdmexLRwP68lk7bHiaf4"],
    ["كراسة الكامل — الوحدة الرابعة (مع الحل)","الرياضيات","كراسة أ. سائد الحلاق","الوحدة الرابعة","https://drive.google.com/drive/folders/1z1vqRoqfa4YjPj62ObwoZ-wqVK2jm6hN"],
    ["كراسة الكامل — الوحدة الخامسة (مع الحل)","الرياضيات","كراسة أ. سائد الحلاق","الوحدة الخامسة","https://drive.google.com/drive/folders/16SWDB2CLAS6CZvFd25JbHfBkP7hMU1Ak"],
    ["امتحانات تجريبية 2025/2026 (الأبرز)","الكل","امتحان تجريبي","نماذج تجريبية","https://drive.google.com/drive/folders/1x3oeSG6CST3yzmpQOCvIBjQ_IL3tYvRt"],
    ["تجريبي فصل أول 2025","الكل","امتحان تجريبي","نماذج تجريبية","https://drive.google.com/drive/folders/1YTVKkgv-DdPGJqHKvGmDCAPlD_DD7Pqv"],
    ["تجريبي فصل أول 2023","الكل","امتحان تجريبي","نماذج تجريبية","https://drive.google.com/drive/folders/1HEdPwaB5VD_YqqbbaDMUUgvkz5-vOBa4"],
    ["تجريبي 2022","الكل","امتحان تجريبي","نماذج تجريبية","https://drive.google.com/drive/folders/1hjmMWnrosv2T_hgSLEnlmmIAe4qwKxeN"],
    ["تجريبي فصل أول 2022/2023 — مديريات قطاع غزة","الكل","امتحان تجريبي","نماذج تجريبية","https://drive.google.com/drive/mobile/folders/1_nnb3F4oh8bW4oNvRd_Ox15uJw6gjh9n"]];

  /* امتحانات الروابط — تُستورد بضغطة وحدة من كرت المشرف */
  var EXAM_LINKS = [["الفيزياء","اختبار الزخم / الدفع ١","الزخم والدفع","https://forms.gle/aaHKzPrAyxfmMvXJA","","درس",0],
    ["الفيزياء","اختبار الزخم / الدفع ٢","الزخم والدفع","https://forms.gle/28cjwTcm2MeyHzHV7","","درس",1],
    ["الفيزياء","اختبار الزخم / الدفع ٣","الزخم والدفع","https://forms.gle/vp5FZBWDpf1yet66A","","درس",2],
    ["الفيزياء","اختبار التصادمات ١","التصادمات","https://forms.gle/neaYK7txczCGXLPP9","","درس",3],
    ["الفيزياء","اختبار التصادمات ٢","التصادمات","https://forms.gle/h4fdBYRSqgQBogar8","","درس",4],
    ["الفيزياء","اختبار الزخم / التصادمات ١","الزخم والتصادمات","https://forms.gle/pDB87Epr8jnyqJxA7","","شامل",5],
    ["الفيزياء","اختبار الزخم / التصادمات ٢","الزخم والتصادمات","https://forms.gle/eBwXbaKUcJEhHsUX6","","شامل",6],
    ["الفيزياء","اختبار الزخم / التصادمات ٣","الزخم والتصادمات","https://forms.gle/rzTc2Z3TmmNqDotV9","","شامل",7],
    ["الفيزياء","اختبار التيار الكهربائي والمقاومة","التيار الكهربائي والمقاومة","https://forms.gle/Dmmn7bM1YmTNrciS6","","درس",8],
    ["الفيزياء","اختبار نظرية ميكانيكا الكم (٧٠ سؤال)","نظرية ميكانيكا الكم","https://forms.gle/QobMhAvENTWQHhWG8","","درس",9],
    ["التربية الإسلامية","اختبار الدرس ١","منهج التعامل مع القرآن الكريم والسنة","https://forms.gle/ExhxTnfyfNWXTXo68","إعداد د. محمد محارب","درس",0],
    ["التربية الإسلامية","اختبار الدرس ٢","منهج القرآن في التربية - سورة البقرة (151-157)","https://forms.gle/J1eFbacwRCAZRihH6","إعداد د. محمد محارب","درس",1],
    ["التربية الإسلامية","اختبار الدرس ٣","التحاكم لشرع الله - سورة المائدة (48-50)","https://forms.gle/DWQudG1UqzvN88Xt6","إعداد د. محمد محارب","درس",2],
    ["التربية الإسلامية","اختبار الدرس ٤","الاعتصام بالله - سورة آل عمران (100-105)","https://forms.gle/zrqeC7z9GsoT7M1E7","إعداد د. محمد محارب","درس",3],
    ["التربية الإسلامية","اختبار الدرس ٥","سنن الله في المجتمعات","https://forms.gle/upF5oq4koWYEHQ8x9","إعداد د. محمد محارب","درس",4],
    ["التربية الإسلامية","اختبار الدرس ٦","سورة إبراهيم (1-12) تلاوة وتجويد","https://forms.gle/hHsmPG2dWsX4qGmc7","إعداد د. محمد محارب","درس",5],
    ["التربية الإسلامية","اختبار الدرس ٧","سورة إبراهيم (13-34) تلاوة وتجويد","https://forms.gle/4J3q7WJd3RE5cjcD6","إعداد د. محمد محارب","درس",6],
    ["التربية الإسلامية","اختبار الدرس ٨","سورة إبراهيم (35-52) تلاوة وتجويد","https://forms.gle/YPPYV25Fq7AgHcwB8","إعداد د. محمد محارب","درس",7],
    ["التربية الإسلامية","اختبار الدرس ٩","أثر الإيمان في المجتمع البشري","https://forms.gle/vzcTNShgBehYNLCi9","إعداد د. محمد محارب","درس",8],
    ["التربية الإسلامية","اختبار الدرس ١٠","الشرك بالله ظاهر وخفي","https://forms.gle/gSA2wzG4kjLds5fm7","إعداد د. محمد محارب","درس",9],
    ["التربية الإسلامية","اختبار الدرس ١١","الأعمال التي لا ينقطع ثوابها","https://forms.gle/7wkSem2CwAVXDFkE7","إعداد د. محمد محارب","درس",10],
    ["التربية الإسلامية","اختبار الدرس ١٢","موقف الإسلام من البدع","https://forms.gle/TCv5rwmoiqKZKp3p6","إعداد د. محمد محارب","درس",11],
    ["التربية الإسلامية","اختبار الدرس ١٣","القائد الفاتح صلاح الدين الأيوبي","https://forms.gle/yGVWHbAZnszhFTSH9","إعداد د. محمد محارب","درس",12],
    ["التربية الإسلامية","اختبار الدرس ١٤","من أعلام المسلمين: العز بن عبد السلام","https://forms.gle/qvpieFkby5RQ79RL8","إعداد د. محمد محارب","درس",13],
    ["التربية الإسلامية","اختبار الدرس ١٥","فقه الدعوة والجهاد","https://forms.gle/G9mdX7MrMhdsM2Wj7","إعداد د. محمد محارب","درس",14],
    ["التربية الإسلامية","اختبار الدرس ١٦","الأيمان والنذور","https://forms.gle/syDkk2CznWgaWZfK8","إعداد د. محمد محارب","درس",15],
    ["التربية الإسلامية","اختبار الدرس ١٧","الربا","https://forms.gle/9JHhbWisQAPAqpL56","إعداد د. محمد محارب","درس",16],
    ["التربية الإسلامية","اختبار الدرس ١٨","قضايا معاصرة (٢) تنظيم النسل","https://forms.gle/6bdunfmBV76fPcXQ9","إعداد د. محمد محارب","درس",17],
    ["العلوم الحياتية","اختبار البناء الضوئي والتنفس الخلوي","البناء الضوئي والتنفس الخلوي","https://forms.gle/Xnu1dRw7zZas8iqY6","","درس",0],
    ["العلوم الحياتية","اختبار من الجين للبروتين ١","من الجين للبروتين ١","https://docs.google.com/forms/d/e/1FAIpQLSehplgj75n2AgK5TdJPx4tsNiaHj0WiGH9EerZ4lYF2DhGxUg/viewform","","درس",1],
    ["العلوم الحياتية","اختبار من الجين للبروتين ٢","من الجين للبروتين ٢","https://docs.google.com/forms/d/e/1FAIpQLScDNaAr3ixbiIdtcaS3mDg7Ya54Sap6oLJn3vlRRQZsZ5D3vg/viewform","","درس",2],
    ["العلوم الحياتية","اختبار الوراثة ١ (Quizizz)","الوراثة ١","https://quizizz.com/join/quiz/604b240380b7ea001b6d7b5e/start?studentShare=true","","درس",3],
    ["العلوم الحياتية","اختبار الوراثة ٢","الوراثة ٢","https://docs.google.com/forms/d/e/1FAIpQLSfd3YR_nEdf5CyWlpEY7RXnM3PR7Gm-MMNI2GRZPwNV99fdLg/viewform","","درس",4],
    ["العلوم الحياتية","اختبار الجهاز الهيكلي","الجهاز الهيكلي","https://forms.gle/hvnEBMBZ2RLA3yJJA","","درس",5],
    ["العلوم الحياتية","اختبار جهاز الدوران","جهاز الدوران","https://forms.gle/JfE6wAQ8V836ycEz6","","درس",6],
    ["العلوم الحياتية","اختبار الجهاز المناعي","الجهاز المناعي","https://forms.gle/X1rko4prxsrjd29u9","","درس",7],
    ["العلوم الحياتية","اختبار البكتيريا والفيروسات","البكتيريا والفيروسات","https://docs.google.com/forms/d/e/1FAIpQLSdARvWCahTANQp-X_dhvok07MEXUSPPfYuiGphw3M-OtD5Hyg/viewform","","درس",8],
    ["العلوم الحياتية","تجريبي مديرية رفح","نماذج تجريبية شاملة","https://forms.gle/Mdc93UE1ezQNsTS7A","","شامل",9],
    ["العلوم الحياتية","امتحان ٢٠٠٧","نماذج تجريبية شاملة","https://gemini.google.com/share/9ef645162a46","","شامل",10],
    ["العلوم الحياتية","امتحان ٢٠٠٦","نماذج تجريبية شاملة","https://docs.google.com/forms/d/e/1FAIpQLScxLaiEhcrHjOOOtE-tOJj-7SK5bxp9CyjFvdZ4fh27OWgSmQ/viewform","","شامل",11],
    ["الرياضيات","امتحان المتألق: متوسط التغير","الوحدة الأولى - متوسط التغير","https://t.me/The_Brilliant_M_P_Tawjihi/245","امتحان المتألق","درس",0],
    ["الرياضيات","امتحان المتألق: قواعد الاشتقاق","الوحدة الأولى - قواعد الاشتقاق","https://t.me/The_Brilliant_M_P_Tawjihi/258","امتحان المتألق","درس",1],
    ["الرياضيات","امتحان المتألق: الدرس الثالث والرابع","الوحدة الأولى - الدرس الثالث والرابع","https://t.me/The_Brilliant_M_P_Tawjihi/543","امتحان المتألق","درس",2],
    ["الرياضيات","امتحان المتألق: التطبيقات الهندسية","الوحدة الأولى - التطبيقات الهندسية","https://t.me/The_Brilliant_M_P_Tawjihi/599","امتحان المتألق","درس",3],
    ["الرياضيات","امتحان المتألق: التطبيقات الفيزيائية","الوحدة الأولى - التطبيقات الفيزيائية","https://t.me/The_Brilliant_M_P_Tawjihi/616","امتحان المتألق","درس",4],
    ["الرياضيات","امتحان المتألق: قاعدة السلسلة والاشتقاق الضمني","الوحدة الأولى - قاعدة السلسلة والاشتقاق الضمني","https://t.me/The_Brilliant_M_P_Tawjihi/668","امتحان المتألق","درس",5],
    ["الرياضيات","امتحان المتألق: النقط الحرجة والاقترانات المتزايدة والمتناقصة","الوحدة الثانية - النقط الحرجة والاقترانات","https://t.me/The_Brilliant_M_P_Tawjihi/787","امتحان المتألق","درس",6],
    ["الرياضيات","امتحان المتألق: الوحدة الثانية","الوحدة الثانية","https://t.me/The_Brilliant_M_P_Tawjihi/1133","امتحان المتألق","شامل",7],
    ["الرياضيات","امتحان المتألق: المصفوفات","الوحدة الثالثة - المصفوفات","https://t.me/The_Brilliant_M_P_Tawjihi/932","امتحان المتألق","درس",8],
    ["الرياضيات","امتحان المتألق: التكامل غير المحدود وتطبيقاته","الوحدة الرابعة - التكامل غير المحدود","https://t.me/The_Brilliant_M_P_Tawjihi/1204","امتحان المتألق","درس",9],
    ["الرياضيات","امتحان المتألق: التكامل المحدود وتطبيقاته","الوحدة الخامسة - التكامل المحدود","https://t.me/The_Brilliant_M_P_Tawjihi/1325","امتحان المتألق","درس",10],
    ["اللغة العربية","اختبار الممنوع من الصرف","الممنوع من الصرف ١ و٢","https://docs.google.com/forms/d/e/1FAIpQLSfLmhp1FekLHSGYNAH8tEsf5wDXR3TT8mN51D3Z_cIGVk_FoA/viewform","","درس",0],
    ["اللغة العربية","اختبار اشتدي أزمة تنفرجي","اشتدي أزمة تنفرجي","https://docs.google.com/forms/d/e/1FAIpQLSf3vCsqcXuFOT91C2x2AtO-Bns9vfOrtKHDKl5ZKhMxHuiAMA/viewform","","درس",1],
    ["اللغة العربية","اختبار غروب الأندلس","غروب الأندلس","https://forms.gle/x7m4RDdEuaakuYRa9","","درس",2],
    ["اللغة العربية","اختبار رسالة إلى صديق قديم","رسالة إلى صديق قديم","https://forms.gle/BHRUWZ2h5aagJVG3A","","درس",3],
    ["اللغة العربية","اختبار تجريبي الأدب والبلاغة","الأدب والبلاغة","https://forms.office.com/r/JmfuwiVM0V","","شامل",4],
    ["اللغة العربية","اختبار تجريبي أدب وبلاغة - فصل أول","الأدب والبلاغة","https://docs.google.com/forms/d/1WRctERVFwTaGQOvGQpkzSZu_epIXoAjpeY4YmmLH3tk/edit","","شامل",5],
    ["اللغة العربية","اختبار عربي لكل الكتاب","مراجعة شاملة","https://docs.google.com/forms/d/e/1FAIpQLSfRq5qeoeNNI8zq_HODvdf_pAqyIYOfBm0CGXLb3BYLJAyEIw/viewform","","شامل",6],
    ["اللغة العربية","اختبار عربي إلكتروني - اختر","اختيار من متعدد","https://docs.google.com/forms/d/e/1FAIpQLSdFmNEUvAHu_6Ahzegue7OvDY_me3v2Z4UEsv9CMG-H5xhnTg/viewform","","شامل",7],
    ["اللغة العربية","اختبار تجريبي أدب وبلاغة (Office)","الأدب والبلاغة","https://forms.office.com/pages/responsepage.aspx?id=_x-4l1D9LkqZXj7K8jPOSG4aKqAkyrVKlNCgYKcCI8tURUk5M0NHUzlVS0xOMk1IWlU2WjFaTTZYSC4u&route=shorturl","","شامل",8],
    ["الكيمياء","أسئلة متنوعة على أعداد الكم","أعداد الكم","https://forms.gle/vUWg8N8J2LcenJsCA","","درس",0],
    ["الكيمياء","اختبار عدد الكم المغزلي","عدد الكم المغزلي","https://forms.gle/1MVUAhc6v2Q4yNtv5","","درس",1],
    ["الكيمياء","اختبار قواعد التركيب الإلكتروني","قواعد التركيب الإلكتروني","https://forms.gle/N8cLc9jEzdXDzSyJ7","","درس",2],
    ["الكيمياء","اختبار شامل على الوحدة الأولى","الوحدة الأولى","https://forms.gle/EWZ5B5j6mb5qhExo6","","شامل",3]];

  /* ---------------- السحابة (Supabase) ---------------- */
  var CLOUD = { url: 'https://fbcrrkrydkdvkucusqjx.supabase.co', anon: 'sb_publishable_x-_tm-jJOvsxFJRbR9rTwg_xXwCUxuY' };
  var CLOUD_LIB = [];                  // ملفات المكتبة من السحابة
  var CLOUD_Q = {};                    // أسئلة كل امتحان: { examId: [..] }
  var CLOUD_EXAMS = [];                // الامتحانات من السحابة
  var ADMIN_SESS = load('mypath:admin-sess', null);

  function cloudOn() { return !!(CLOUD.url && CLOUD.anon); }
  function adminToken() { return (ADMIN_SESS && ADMIN_SESS.token) ? ADMIN_SESS.token : ''; }
  function sbUrl(p) { return CLOUD.url.replace(/\/$/, '') + p; }
  function sbHeaders(token, json) {
    var h = { 'apikey': CLOUD.anon, 'Authorization': 'Bearer ' + (token || CLOUD.anon) };
    if (json) h['Content-Type'] = 'application/json';
    return h;
  }
  function sbGet(path) {
    return fetch(sbUrl(path), { headers: sbHeaders() }).then(function (r) {
      if (!r.ok) throw new Error('get ' + r.status);
      return r.json();
    });
  }
  function sbWrite(method, path, body, token, prefer) {
    var hh = sbHeaders(token || adminToken(), true);
    if (prefer) hh['Prefer'] = prefer;
    return fetch(sbUrl(path), {
      method: method,
      headers: hh,
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(method + ' ' + r.status + ' ' + t.slice(0, 120)); });
      return r.text().then(function (t) { try { return t ? JSON.parse(t) : null; } catch (e) { return null; } });
    });
  }
  function cloudRefresh() {
    if (!ADMIN_SESS || !ADMIN_SESS.refresh) return Promise.reject(new Error('no-session'));
    return fetch(sbUrl('/auth/v1/token?grant_type=refresh_token'), {
      method: 'POST',
      headers: { 'apikey': CLOUD.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: ADMIN_SESS.refresh })
    }).then(function (r) { if (!r.ok) throw new Error('refresh'); return r.json(); })
      .then(function (j) {
        ADMIN_SESS = { token: j.access_token, refresh: j.refresh_token || ADMIN_SESS.refresh, exp: Date.now() + (j.expires_in || 3600) * 1000 };
        store('mypath:admin-sess', ADMIN_SESS);
        return ADMIN_SESS.token;
      });
  }
  function cloudLogin(email, pass) {
    return fetch(sbUrl('/auth/v1/token?grant_type=password'), {
      method: 'POST',
      headers: { 'apikey': CLOUD.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: pass })
    }).then(function (r) {
      if (!r.ok) throw new Error('login');
      return r.json();
    }).then(function (j) {
      ADMIN_SESS = { token: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
      store('mypath:admin-sess', ADMIN_SESS);
      return true;
    });
  }
  function adminReady() {
    if (!cloudOn()) return Promise.resolve(adminToken());
    if (ADMIN_SESS && ADMIN_SESS.exp && ADMIN_SESS.exp - 60000 > Date.now()) return Promise.resolve(ADMIN_SESS.token);
    return cloudRefresh();
  }
  function loadCloudLibrary() {
    if (!cloudOn()) return Promise.resolve(false);
    return sbGet('/rest/v1/library_files?select=id,name,subject,kind,unit,size,storage_path,url,created_at&visible=eq.true&order=created_at.desc')
      .then(function (rows) { CLOUD_LIB = Array.isArray(rows) ? rows : []; return true; })
      .catch(function () { return false; });
  }
  function loadCloudQuestions() {
    if (!cloudOn()) return Promise.resolve(false);
    return sbGet('/rest/v1/exam_questions?select=id,exam_id,subject,unit,q,opts,a&active=eq.true')
      .then(function (rows) {
        var by = {};
        (Array.isArray(rows) ? rows : []).forEach(function (q) {
          if (!q.exam_id) return;
          (by[q.exam_id] = by[q.exam_id] || []).push({ id: q.id, q: q.q, opts: q.opts, a: q.a, unit: q.unit || '' });
        });
        CLOUD_Q = by;
        return true;
      }).catch(function () { return false; });
  }
  function importExamLinks() {
    var st = $('#impStatus'), btn = $('#impExams');
    function say(t, bad) {
      if (!st) return;
      st.hidden = false;
      st.textContent = t;
      st.className = 'small ' + (bad ? 'imp-bad' : 'muted');
    }
    if (!cloudOn()) { say('الاستيراد بيحتاج الاتصال بالسحابة', true); return; }
    if (!adminToken()) { say('سجّل دخول المشرف أول', true); return; }
    if (btn) btn.disabled = true;
    say('جاري الاستيراد…');
    adminReady().then(function (tk) {
      var rows = EXAM_LINKS.map(function (r) {
        return { subject: r[0], title: r[1], lesson: r[2], url: r[3], source: r[4], kind: r[5], sort_order: r[6], active: true };
      });
      return sbWrite('POST', '/rest/v1/exams?on_conflict=url', rows, tk, 'resolution=merge-duplicates,return=minimal');
    }).then(function () {
      return loadCloudExams();
    }).then(function () {
      var ext = (CLOUD_EXAMS || []).filter(function (e) { return !!e.url; }).length;
      say('تم ✓ صار عندك ' + arNum(ext) + ' امتحان روابط. تقدر تضغط مرة ثانية وما بيتكرروا.', false);
      renderExams();
      renderHomeExams();
    }).catch(function (err) {
      var m = String((err && err.message) || '');
      if (/url|source|constraint|column|on_conflict|400/i.test(m)) {
        say('لازم تشغّل سطر SQL الصغير أول (عمودي url و source والفهرس)، بعدها اضغط مرة ثانية.', true);
      } else {
        say('ما زبط الاستيراد. جرّب مرة ثانية بعد شوي.', true);
      }
    }).then(function () { if (btn) btn.disabled = false; });
  }
  function importLibLinks() {
    var st = $('#impStatus'), btn = $('#impLib');
    function say(t, bad) {
      if (!st) return;
      st.hidden = false;
      st.textContent = t;
      st.className = 'small ' + (bad ? 'imp-bad' : 'muted');
    }
    if (!cloudOn()) { say('الاستيراد بيحتاج الاتصال بالسحابة', true); return; }
    if (!adminToken()) { say('سجّل دخول المشرف أول', true); return; }
    if (btn) btn.disabled = true;
    say('جاري استيراد روابط الكراسة…');
    adminReady().then(function (tk) {
      var rows = LIB_LINKS.map(function (r) {
        return { name: r[0], subject: r[1], kind: r[2], unit: r[3], url: r[4], size: 0, storage_path: '', uploaded_by: 'المشرف' };
      });
      return sbWrite('POST', '/rest/v1/library_files?on_conflict=url', rows, tk, 'resolution=ignore-duplicates,return=minimal');
    }).then(function () {
      return loadCloudLibrary();
    }).then(function () {
      var n = (CLOUD_LIB || []).filter(function (f) { return !!f.url; }).length;
      say('تم ✓ صار في المكتبة ' + arNum(n) + ' رابط بالمكتبة. تقدر تضغط مرة ثانية وما بيتكرروا.', false);
      renderLibrary();
    }).catch(function (err) {
      var m = String((err && err.message) || '');
      if (/url|constraint|column|on_conflict|400/i.test(m)) {
        say('لازم تشغّل سطر SQL الصغير أول (عمود url للامتحانات والمكتبة)، بعدها اضغط مرة ثانية.', true);
      } else {
        say('ما زبط الاستيراد. جرّب مرة ثانية بعد شوي.', true);
      }
    }).then(function () { if (btn) btn.disabled = false; });
  }
  function loadCloudExams() {
    if (!cloudOn()) return Promise.resolve(false);
    return sbGet('/rest/v1/exams?select=id,subject,title,lesson,url,source,kind,sort_order&active=eq.true&order=sort_order')
      .then(function (rows) { CLOUD_EXAMS = Array.isArray(rows) ? rows : []; return true; })
      .catch(function () { return false; });
  }
  function cloudPublicUrl(path) { return sbUrl('/storage/v1/object/public/library/' + path.split('/').map(encodeURIComponent).join('/')); }

  /* ---------------- أدوات ---------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  var BUILD = 20;
  var MAX_MB = 25;
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function qWord(n) { return arNum(n) + ((n >= 3 && n <= 10) ? ' أسئلة' : ' سؤال'); }
  function dueLabel(due) {
    var k = todayKey();
    if (!due || due <= k) return 'بترجع اليوم';
    var d = new Date(due + 'T00:00:00');
    var days = Math.max(1, Math.round((d - new Date(k + 'T00:00:00')) / 86400000));
    return 'بترجع بعد ' + arNum(days) + ' يوم';
  }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k, d) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch (e) { return d; } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }

  /* ---------- مخزن الملفات (IndexedDB) ---------- */
  var _db = null;
  function idbOpen() {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error('no-idb'));
      if (_db) return res(_db);
      var rq = indexedDB.open('mypath-files', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('files'); };
      rq.onsuccess = function () { _db = rq.result; res(_db); };
      rq.onerror = function () { rej(rq.error || new Error('idb-open')); };
    });
  }
  function idbPut(id, blob) {
    return idbOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').put(blob, id);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { rej(tx.error || new Error('idb-put')); };
        tx.onabort = function () { rej(tx.error || new Error('idb-abort')); };
      });
    });
  }
  function idbGet(id) {
    return idbOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('files', 'readonly');
        var rq = tx.objectStore('files').get(id);
        rq.onsuccess = function () { res(rq.result || null); };
        rq.onerror = function () { rej(rq.error || new Error('idb-get')); };
      });
    });
  }
  function idbDel(id) {
    return idbOpen().then(function (db) {
      return new Promise(function (res) {
        var tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').delete(id);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { res(false); };
      });
    });
  }
  function dataURLtoBlob(d) {
    try {
      var parts = d.split(',');
      var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'application/octet-stream';
      var bin = atob(parts[1]);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: mime });
    } catch (e) { return null; }
  }
  function blobUrlOpen(blob, name, download) {
    var url = URL.createObjectURL(blob);
    if (download) {
      var a = document.createElement('a');
      a.href = url; a.download = name || 'file';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 300000);
      return;
    }
    var w = window.open(url, '_blank');
    if (!w) {
      var a2 = document.createElement('a');
      a2.href = url; a2.download = name || 'file';
      document.body.appendChild(a2); a2.click(); a2.remove();
    }
    setTimeout(function () { URL.revokeObjectURL(url); }, 300000);
  }
  function openLibFile(id, download) {
    var rec = (S.library || []).filter(function (f) { return f.id === id; })[0];
    if (!rec) return;
    if (rec.data) {
      var b = dataURLtoBlob(rec.data);
      if (b) return blobUrlOpen(b, rec.name, download);
    }
    idbGet(id).then(function (blob) {
      if (!blob) return toast('الملف مش محفوظ على هالجهاز');
      blobUrlOpen(blob, rec.name, download);
    }).catch(function () { toast('ما قدرنا نفتح الملف'); });
  }
  function migrateLibrary() {
    if (!S || !S.library || !S.library.length) return;
    var moved = false;
    S.library.forEach(function (f) {
      if (f.data) {
        var b = dataURLtoBlob(f.data);
        if (b) { idbPut(f.id, b).then(function () {}).catch(function () {}); f.hasFile = true; }
        f.data = ''; moved = true;
      }
    });
    if (moved) saveUser();
  }
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    var b = document.getElementById('installBtn');
    if (b) { b.hidden = false; }
    var c = document.getElementById('installCard');
    if (c) { c.hidden = false; }
    var ios = document.getElementById('installIos');
    if (ios) { ios.hidden = true; }
    var oth = document.getElementById('installOther');
    if (oth) { oth.hidden = true; }
  });
  window.addEventListener('appinstalled', function () {
    deferredInstall = null;
    var c = document.getElementById('installCard');
    if (c) { c.hidden = true; }
    toast('انثبتت المنصة على شاشتك');
  });

  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.innerHTML = '<div>' + esc(msg) + '</div>';
    clearTimeout(toastT); toastT = setTimeout(function () { t.innerHTML = ''; }, 2600);
  }
  function hash(txt) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      });
    }
    var h = 0; for (var i = 0; i < txt.length; i++) { h = ((h << 5) - h + txt.charCodeAt(i)) | 0; }
    return Promise.resolve('x' + (h >>> 0).toString(16));
  }
  function recCode() {
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 12; i++) { s += abc[Math.floor(Math.random() * abc.length)]; }
    return s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12);
  }

  /* ---------------- الحالة ---------------- */
  var CUR = null;       // الاسم المستعار
  var S = null;         // بيانات المستخدم
  var view = 'home';
  var libFilter = 'الكل';
  var libQuery = '';

  function defaults(nick) {
    return {
      nick: nick,
      name: nick,
      avatar: '🚀',
      branch: 'علمي',
      goal: 120,
      target: 90,
      subjects: BRANCHES['علمي'].slice(),
      theme: '',
      log: {},            // { '2027-01-01': { 'الرياضيات': 45 } } بالدقائق
      sched: [],          // [{id, day, subject, from, to}]
      pledge: {},         // { '2027-01-01': { 'صلاة الفجر في وقتها': true } }
      customPledge: [],
      streak: { count: 0, last: '' },
      marks: [],          // [{id, subject, mark, date}]
      dream: { title: '', why: '' },
      library: [],        // [{id, name, subject, kind, unit, size, data, date, by, hasFile}]
      admin: false,       // صلاحية المشرف (الرفع للمكتبة) على هذا الجهاز
      chat: [],           // [{who, text, att}]
      pomo: { focus: 25, short: 5, long: 15, round: 4 },
      notif: { on: false, log: {} },
      attempts: []        // [{id, subject, date, score, total, pct}]
    };
  }

  function saveUser() {
    if (!CUR) return;
    store(LS_DATA + CUR, S);
  }
  function accounts() { return load(LS_ACC, {}); }

  /* ---------------- الدخول ---------------- */
  function setAuthMode(mode) {
    $$('.seg-b[data-auth]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.auth === mode)); });
    $('#signupOnly').hidden = mode !== 'signup';
    $('#aGo').textContent = mode === 'signup' ? 'أنشئ الحساب' : 'دخول';
    $('#authHint').textContent = mode === 'signup'
      ? 'حسابك محفوظ على جهازك الآن، وبنزامنه على السحابة قريباً. بدون إيميل ولا رقم هوية.'
      : 'ادخل باسمك المستعار وكلمة المرور.';
    $('#authForm').dataset.mode = mode;
    $('#recoverForm').hidden = true;
    $('#authForm').hidden = false;
    $('#forgotBtn').hidden = false;
    hideErr();
  }
  function hideErr() { var e = $('#aErr'); e.hidden = true; e.textContent = ''; }
  function showErr(m) { var e = $('#aErr'); e.textContent = m; e.hidden = false; }

  function doAuth(ev) {
    ev.preventDefault();
    var mode = $('#authForm').dataset.mode || 'login';
    var nick = $('#aNick').value.trim().replace(/\s+/g, ' ');
    var pass = $('#aPass').value;
    if (!nick || nick.length < 3) return showErr('الاسم المستعار لازم ٣ أحرف على الأقل.');
    if (!pass || pass.length < 6) return showErr('كلمة المرور لازم ٦ خانات على الأقل.');
    var accs = accounts();
    var key = nick.toLowerCase();

    hash(pass + '|' + key).then(function (h) {
      if (mode === 'signup') {
        if (accs[key]) return showErr('الاسم محجوز. جرّب اسم تاني أو سجّل دخول.');
        var code = recCode();
        accs[key] = { nick: nick, pass: h, code: code, branch: $('#aBranch').value, avatar: selectedAv('#avRow') };
        store(LS_ACC, accs);
        var s = defaults(nick);
        s.branch = $('#aBranch').value;
        s.avatar = selectedAv('#avRow');
        s.subjects = (BRANCHES[s.branch] || BRANCHES['علمي']).slice();
        store(LS_DATA + key, s);
        enter(key);
        setTimeout(function () {
          alert('احفظ رمز الاسترجاع هذا — ما رح يظهر مرة تانية:\n\n' + code + '\n\nتستخدمه إذا نسيت كلمة المرور.');
        }, 250);
      } else {
        if (!accs[key]) return showErr('ما في حساب بهذا الاسم. اعمل حساب جديد.');
        if (accs[key].pass !== h) return showErr('كلمة المرور غلط.');
        enter(key);
      }
    });
  }

  function enter(key) {
    CUR = key;
    S = load(LS_DATA + key, defaults(key));
    S = Object.assign(defaults(key), S);
    store(LS_SESS, key);
    $('#auth').hidden = true;
    $('#app').hidden = false;
    applyTheme();
    hydrateSettings();
    initInstall();
    go('home');
  }

  function selectedAv(sel) {
    var b = $(sel + ' [aria-checked="true"]');
    return b ? b.dataset.av : AVATARS[0];
  }
  function avHtml(sel) {
    return AVATARS.map(function (a) {
      return '<button class="av" type="button" data-av="' + a + '" role="radio" aria-checked="' +
        (a === (sel || AVATARS[0])) + '" aria-label="أفتار"><svg class="i"><use href="#i-' + a + '"/></svg></button>';
    }).join('');
  }

  /* ---------------- المظهر ---------------- */
  function applyTheme() {
    var t = (S && S.theme) || load(LS_THEME, '');
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else if (t === 'light') document.documentElement.removeAttribute('data-theme');
    else {
      var dark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
      if (dark) document.documentElement.setAttribute('data-theme', 'dark');
      else document.documentElement.removeAttribute('data-theme');
    }
  }

  /* ---------------- التنقل ---------------- */
  function go(v) {
    view = v;
    $$('.view').forEach(function (s) { s.hidden = s.id !== 'v-' + v; });
    $$('.tab').forEach(function (b) {
      if (b.dataset.go === v) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    var titles = { home: 'الرئيسية', assistant: 'المساعد الدراسي', timer: 'الجدول والمؤقت', progress: 'تقدمي', library: 'المكتبة', more: 'المزيد',
      exams: 'امتحاناتي' };
    $('#hdrTitle').textContent = titles[v] || 'My Path';
    window.scrollTo(0, 0);
    if (v === 'home') renderHome();
    if (v === 'timer') renderTimer();
    if (v === 'progress') renderProgress();
    if (v === 'library') renderLibrary();
    if (v === 'more') renderMore();
    if (v === 'assistant') renderChat();
    if (v === 'exams') renderExams();
  }

  /* ---------------- الرئيسية ---------------- */
  function renderHome() {
    $('#homeName').textContent = S.name || S.nick;
    $('#homeBranch').textContent = 'الفرع ' + S.branch + ' · ' + arNum(S.subjects.length) + ' مواد';
    var mins = todayMinutes();
    var pct = Math.min(100, Math.round(mins / (S.goal || 120) * 100));
    var ring = $('#homeRing');
    ring.style.background = 'conic-gradient(var(--mint) ' + pct + '%, var(--surface-2) 0)';
    $('#homeRingTxt').textContent = arNum(pct) + '%';

    var now = new Date();
    var dLeft = Math.max(0, Math.ceil((EXAM_DATE - now) / 86400000));
    if ($('#cdToday')) $('#cdToday').textContent = now.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    $('#cdDays').textContent = arNum(dLeft);
    if ($('#cdDayUnit')) $('#cdDayUnit').textContent = 'يوم';
    var span = EXAM_DATE - JOURNEY_START;
    var done = Math.min(100, Math.max(0, Math.round((now - JOURNEY_START) / span * 100)));
    $('#cdBar').style.width = done + '%';
    if ($('#cdJourney')) $('#cdJourney').textContent = 'قطعت ' + arNum(done) + '% من رحلة التوجيهي';

    $('#streakPill').textContent = arNum(S.streak.count || 0) + ' يوم';
    renderHomeExams();
  }

  function todayMinutes() {
    var t = S.log[todayKey()] || {};
    return Object.keys(t).reduce(function (a, k) { return a + t[k]; }, 0);
  }

  /* ---------------- امتحاناتي (الرئيسية) ---------------- */
  function renderHomeExams() {
    var bySub = {};
    (CLOUD_EXAMS || []).forEach(function (e) { (bySub[e.subject] = bySub[e.subject] || []).push(e); });
    var subjects = Object.keys(bySub);
    var rows = subjects.map(function (sub) {
      var exs = bySub[sub];
      var qn = exs.reduce(function (n, e) { return n + ((CLOUD_Q[e.id] || []).length); }, 0);
      var ext = exs.filter(function (e) { return !!e.url; }).length;
      var sub2 = arNum(exs.length) + ' امتحان' + (qn ? ' · ' + qWord(qn) : '') + (ext ? ' · ' + arNum(ext) + ' خارجي' : '');
      return '<div class="lib-item"><span class="ic"><svg class="i"><use href="#i-exam"/></svg></span>' +
        '<div class="grow"><b>' + esc(sub) + '</b><span class="small muted">' + sub2 + '</span></div>' +
        '<button class="link-b" data-exopen="' + esc(sub) + '">افتح</button></div>';
    });
    if ($('#hxCount')) $('#hxCount').textContent = arNum((CLOUD_EXAMS || []).length) + ' امتحان';
    var att = (S.attempts || []).slice(-3).reverse().map(function (x) {
      return '<div class="row between small"><span>' + esc(x.subject) + ' · ' + esc(x.date) + '</span><b>' + arNum(x.pct) + '%</b></div>';
    });
    var html = rows.length ? rows.join('') : '<div class="empty">ما في امتحانات بعد. أول ما توصل الأسئلة بتنزل هون.</div>';
    if (att.length) html += '<div class="stack tight" style="margin-top:8px"><span class="small muted">آخر نتائجك</span>' + att.join('') + '</div>';
    if ($('#hxList')) $('#hxList').innerHTML = html;
  }

  /* ---------------- المساعد ---------------- */
  function renderChat() {
    var log = S.chat || [];
    if (!log.length) {
      log = [{
        who: 'bot',
        text: 'أهلاً ' + (S.name || '') + '\nأنا مساعدك الدراسي. اسألني عن أي درس، أو ارفع صورة سؤال وبنحلّه سوا.\nجرب: «اشرحلي الزخم الخطي» أو «اختبرني في الوحدة الأولى».'
      }];
      S.chat = log; saveUser();
    }
    $('#chatLog').innerHTML = log.map(function (m) {
      return '<div class="msg ' + (m.who === 'me' ? 'me' : 'bot') + '">' + esc(m.text) +
        (m.att ? '<span class="att">' + esc(m.att) + '</span>' : '') + '</div>';
    }).join('');
    $('#chatLog').scrollTop = 99999;
  }

  function sendChat(text, att) {
    text = (text || '').trim();
    if (!text && !att) return;
    S.chat.push({ who: 'me', text: text || 'ملف مرفق', att: att || '' });
    var reply = att
      ? 'استلمت الملف «' + att + '» ✅\nالمحرك الذكي لسا مو موصول بهاي النسخة، بس بمجرد ما نربطه رح أرجعلك بالحل خطوة خطوة على الصورة نفسها.'
      : 'سؤالك محفوظ ✅\nهاي النسخة الأولى من المنصة، والمحرك الذكي بينوصل بالمرحلة الجاية. وقتها رح أشرحلك وأختبرك وأصححلك جوّا المحادثة.';
    S.chat.push({ who: 'bot', text: reply });
    saveUser();
    renderChat();
  }

  /* ---------------- المؤقت ---------------- */
  var tm = { phase: 'focus', total: 25 * 60, left: 25 * 60, running: false, id: null, subject: '', count: 0 };

  function pm() { return S.pomo || { focus: 25, short: 5, long: 15, round: 4 }; }
  function phaseMin(p) {
    var c = pm();
    return Math.max(1, Math.round(p === 'long' ? c.long : p === 'short' ? c.short : c.focus));
  }
  function applyPomo(preserve) {
    var t = phaseMin(tm.phase) * 60;
    if (!preserve || tm.total !== t) { tm.total = t; tm.left = t; }
  }
  function hydratePomo() {
    var c = pm();
    if ($('#pmFocus')) $('#pmFocus').value = c.focus;
    if ($('#pmShort')) $('#pmShort').value = c.short;
    if ($('#pmLong')) $('#pmLong').value = c.long;
    if ($('#pmRound')) $('#pmRound').value = c.round;
  }

  function renderTimer() {
    var opts = S.subjects.map(function (s) { return '<option' + (s === (tm.subject || S.subjects[0]) ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('');
    $('#tmSubject').innerHTML = opts;
    $('#scSubject').innerHTML = opts;
    tm.subject = $('#tmSubject').value || S.subjects[0];
    $('#scDay').innerHTML = DAYS.map(function (d, i) { return '<option value="' + i + '">' + d + '</option>'; }).join('');
    applyPomo(tm.running);
    hydratePomo();
    renderNotifState();
    drawClock();
    drawBreakdown();
    drawSchedule();
  }

  function drawClock() {
    var m = Math.floor(tm.left / 60), s = tm.left % 60;
    $('#tmClock').textContent = pad(m) + ':' + pad(s);
    var pct = 100 - Math.round(tm.left / tm.total * 100);
    $('.tm-ring').style.background =
      'radial-gradient(circle at 50% 45%,var(--surface) 62%,transparent 63%),conic-gradient(var(--mint) ' + pct + '%,var(--surface-2) 0)';
    var ph = $('#tmPhase');
    if (ph) ph.textContent = tm.phase === 'long' ? 'راحة طويلة' : tm.phase === 'short' ? 'راحة قصيرة' : 'تركيز';
    $('#tmStart').textContent = tm.running ? 'إيقاف مؤقت' : (tm.left < tm.total ? 'كمّل' : 'ابدأ');
    $('#tmToday').textContent = 'اليوم: ' + arNum(todayMinutes()) + ' دقيقة من ' + arNum(S.goal) + ' دقيقة';
  }

  function tick() {
    if (!tm.running) return;
    tm.left--;
    if (tm.left <= 0) {
      tm.running = false; clearInterval(tm.id);
      var mins = Math.round(tm.total / 60);
      if (tm.phase === 'focus') {
        logMinutes(tm.subject, mins);
        tm.count = (tm.count || 0) + 1;
        var perRound = Math.max(2, Math.round(pm().round || 4));
        tm.phase = (tm.count % perRound === 0) ? 'long' : 'short';
        notifyUser('خلصت جلسة التركيز', 'سجّلنا ' + mins + ' دقيقة. خد راحة، انت تستاهل.');
      } else {
        tm.phase = 'focus';
        notifyUser('خلصت الراحة', 'يلا نرجع للتركيز.');
      }
      applyPomo(false);
      renderTimer();
      return;
    }
    drawClock();
  }

  function logMinutes(subject, mins) {
    var k = todayKey();
    S.log[k] = S.log[k] || {};
    S.log[k][subject] = (S.log[k][subject] || 0) + mins;
    // السلسلة
    if (todayMinutes() >= 20) {
      if (S.streak.last !== k) {
        var y = new Date(Date.now() - 86400000);
        S.streak.count = (S.streak.last === todayKey(y)) ? (S.streak.count || 0) + 1 : 1;
        S.streak.last = k;
      }
    }
    saveUser();
  }

  function drawBreakdown() {
    var t = S.log[todayKey()] || {};
    var keys = Object.keys(t);
    if (!keys.length) { $('#tmBreak').innerHTML = '<div class="empty">ما في دقائق مسجّلة اليوم بعد. ابدأ جلسة.</div>'; return; }
    var max = Math.max.apply(null, keys.map(function (k) { return t[k]; }));
    $('#tmBreak').innerHTML = keys.map(function (k) {
      return '<div><div class="row between small"><span>' + esc(k) + '</span><b>' + arNum(t[k]) + ' د</b></div>' +
        '<div class="bar"><i style="width:' + Math.round(t[k] / max * 100) + '%"></i></div></div>';
    }).join('');
  }

  function drawSchedule() {
    var rows = (S.sched || []).slice().sort(function (a, b) { return a.day - b.day || a.from.localeCompare(b.from); });
    if (!rows.length) { $('#scList').innerHTML = '<div class="empty">جدولك فاضي. أضف أول فترة دراسة فوق.</div>'; return; }
    $('#scList').innerHTML = rows.map(function (r) {
      return '<div class="lib-item"><span class="ic">' + ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'][r.day] + '</span>' +
        '<div class="grow"><b>' + esc(r.subject) + '</b><span class="small muted">' + esc(r.from) + ' – ' + esc(r.to) + '</span></div>' +
        '<button class="btn ghost" data-delsched="' + esc(r.id) + '">حذف</button></div>';
    }).join('');
  }

  /* ---------------- تقدمي ---------------- */
  function renderProgress() {
    var opts = S.subjects.map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('');
    $('#mkSubject').innerHTML = opts;
    var avg = S.marks.length ? Math.round(S.marks.reduce(function (a, m) { return a + Number(m.mark); }, 0) / S.marks.length) : null;
    $('#mkAvg').textContent = avg == null ? '—' : arNum(avg) + '%';
    $('#mkBar').style.width = avg == null ? '0%' : Math.min(100, avg) + '%';
    $('#mkHint').textContent = avg == null ? 'ما في علامات بعد. أضف أول علامة.' :
      (avg >= S.target ? 'واصل، انت فوق هدفك (' + arNum(S.target) + '%)' : 'باقي ' + arNum(Math.max(0, S.target - avg)) + '% لهدفك (' + arNum(S.target) + '%)');
    $('#mkList').innerHTML = S.marks.slice().reverse().map(function (m) {
      return '<div class="row between small"><span>' + esc(m.subject) + '</span><b>' + arNum(m.mark) + '%</b></div>';
    }).join('');

    $('#drTitle').value = S.dream.title || '';
    $('#drWhy').value = S.dream.why || '';
  }


  /* ---------------- المكتبة ---------------- */
  function renderLibrary() {
    var isAdmin = !!S.admin;
    var uc = $('#libUploadCard');
    if (uc) uc.hidden = !isAdmin;
    var opts = S.subjects.map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('');
    $('#libSubject').innerHTML = opts;
    var kinds = ['الكل'].concat(S.subjects);
    $('#libFilters').innerHTML = kinds.map(function (k) {
      return '<button class="chip' + (k === libFilter ? ' on' : '') + '" data-libf="' + esc(k) + '">' + esc(k) + '</button>';
    }).join('');
    var q = (libQuery || '').trim().toLowerCase();
    function keep(f) {
      if (libFilter !== 'الكل' && f.subject !== libFilter) return false;
      if (!q) return true;
      var hay = ((f.name || '') + ' ' + (f.subject || '') + ' ' + (f.unit || '')).toLowerCase();
      return hay.indexOf(q) > -1;
    }
    var remoteRows = (CLOUD_LIB || []).filter(keep).map(function (f) {
      return {
        id: f.id, name: f.name, subject: f.subject, kind: f.kind, unit: f.unit || '',
        size: f.size, remote: true, storage_path: f.storage_path, url: f.url || '',
        date: String(f.created_at || '').slice(0, 10)
      };
    });
    var list = remoteRows.concat((S.library || []).filter(keep));
    $('#libCount').textContent = arNum(((S.library || []).length) + (CLOUD_LIB || []).length) + ' ملف';
    if (!list.length) {
      $('#libList').innerHTML = '<div class="empty">' + (q ? 'ما في نتائج لهالبحث.' : (isAdmin ? 'المكتبة فاضية. ارفع أول ملف.' : 'المكتبة فاضية لسا.')) + '</div>';
      return;
    }
    $('#libList').innerHTML = list.slice().reverse().map(function (f) {
      return '<div class="lib-item"><span class="ic"><svg class="i"><use href="#i-' + (f.kind === 'امتحان' ? 'exam' : 'doc') + '"/></svg></span>' +
        '<div class="grow"><b>' + esc(f.name) + '</b><span class="small muted">' + esc(f.subject) +
        (f.unit ? ' · ' + esc(f.unit) : '') + ' · ' + esc(f.kind) + '</span></div>' +
        (f.remote ?
          (f.url ?
            ('<span class="lib-actions"><button class="link-b" data-liburl="' + esc(f.url) + '">افتح</button></span>') :
          ('<span class="lib-actions"><button class="link-b" data-openr="' + esc(f.storage_path) + '">فتح</button>' +
            (isAdmin ? '<button class="link-b" data-dlr="' + esc(f.storage_path) + '">تنزيل</button>' +
              '<button class="link-b del" data-delr="' + esc(f.id) + '" data-path="' + esc(f.storage_path) + '">حذف</button>' : '') + '</span>')) :
          ((f.hasFile || f.data) ?
            ('<span class="lib-actions"><button class="link-b" data-open="' + esc(f.id) + '">فتح</button>' +
              (isAdmin ? '<button class="link-b" data-dl="' + esc(f.id) + '">تنزيل</button>' +
                '<button class="link-b del" data-del="' + esc(f.id) + '">حذف</button>' : '') + '</span>') :
            (isAdmin ? '<span class="lib-actions"><button class="link-b del" data-del="' + esc(f.id) + '">حذف</button></span>' :
              '<span class="small muted">—</span>'))) +
        '</div>';
    }).join('');
  }

  /* ---------------- المزيد ---------------- */
  function hydrateSettings() {
    $('#stName').value = S.name || '';
    $('#stBranch').innerHTML = Object.keys(BRANCHES).map(function (b) {
      return '<option' + (b === S.branch ? ' selected' : '') + '>' + b + '</option>';
    }).join('');
    $('#stGoal').value = S.goal;
    $('#stTarget').value = S.target;
    $('#stAv').innerHTML = avHtml(S.avatar);
    $('#adminState').textContent = S.admin ? (cloudOn() ? 'مسجّل' : 'مفعّلة') : 'مقفلة';
    if ($('#cloudAdmin')) $('#cloudAdmin').hidden = !cloudOn();
    if ($('#adminCode')) $('#adminCode').parentNode.hidden = cloudOn();
    if ($('#adminOn')) $('#adminOn').hidden = cloudOn() || !!S.admin;
    if ($('#adminOff')) $('#adminOff').hidden = !S.admin;
    if ($('#impBox')) $('#impBox').hidden = !(cloudOn() && !!adminToken() && !!S.admin);
    $('#adminOff').hidden = !S.admin;
    $('#adminOn').hidden = !!S.admin;
  }

  var modalOk = null;
  function showModal(title, text, okLabel, onOk) {
    $('#modalTitle').textContent = title;
    $('#modalText').textContent = text;
    $('#modalOk').textContent = okLabel || 'تأكيد';
    modalOk = onOk || null;
    $('#modal').hidden = false;
  }
  function closeModal() {
    $('#modal').hidden = true;
    modalOk = null;
  }
  function deleteAccount() {
    if (!CUR) return;
    var key = CUR;
    var lib = (S && S.library) || [];
    var accs = accounts();
    delete accs[key];
    store(LS_ACC, accs);
    lib.forEach(function (f) { if (f && f.id) { try { idbDel(f.id); } catch (e) {} } });
    drop(LS_DATA + key);
    drop(LS_SESS);
    CUR = null; S = null; libQuery = ''; libFilter = 'الكل';
    closeModal();
    $('#app').hidden = true;
    $('#auth').hidden = false;
    setAuthMode('login');
    $('#aNick').value = ''; $('#aPass').value = '';
    toast('انحذف الحساب وبياناته من هذا الجهاز');
  }

  function initInstall() {
    var card = $('#installCard');
    if (!card) return;
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    if (standalone) { card.hidden = true; return; }
    card.hidden = false;
    var ua = navigator.userAgent || '';
    var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (deferredInstall) {
      $('#installBtn').hidden = false; $('#installIos').hidden = true; $('#installOther').hidden = true;
    } else if (ios) {
      $('#installBtn').hidden = true; $('#installIos').hidden = false; $('#installOther').hidden = true;
    } else {
      $('#installBtn').hidden = true; $('#installIos').hidden = true; $('#installOther').hidden = false;
    }
  }

  function renderMore() {
    renderNotifState();
  }

  function upStatus(msg, kind) {
    var el = $('#libUpStatus');
    if (!el) return;
    el.hidden = !msg;
    el.textContent = msg || '';
    el.style.color = kind === false ? 'var(--danger)' : (kind === true ? 'var(--mint-2)' : 'var(--text-2)');
  }

  /* ---------------- تنبيهات ---------------- */
  function notifOn() { return !!(S && S.notif && S.notif.on); }
  function notifyUser(title, body) {
    toast(title + (body ? ' — ' + body : ''));
    try {
      if ('Notification' in window && Notification.permission === 'granted' && notifOn()) {
        new Notification(title, { body: body || '', icon: 'icons/icon-192.png', tag: 'mypath-' + Date.now() });
      }
    } catch (e) {}
  }
  function renderNotifState() {
    var st = $('#notifState');
    if (!st) return;
    var on = notifOn();
    st.textContent = on ? 'شغالة' : 'مقفلة';
    $('#notifOn').hidden = on;
    $('#notifOff').hidden = !on;
    var h = $('#notifHint');
    if (!on) { h.hidden = true; return; }
    h.hidden = false;
    if ('Notification' in window && Notification.permission === 'denied') {
      h.textContent = 'المتصفح مانع تنبيهات الموقع. بتقدر ترجّعها من إعدادات الموقع بالمتصفح، وهلق بتنوصلك التنبيهات جوّا المنصة.';
    } else {
      h.textContent = 'خلي المنصة مفتوحة أو مثبّتة على شاشتك عشان يوصلك التنبيه بوقته.';
    }
  }
  function enableNotif() {
    var fired = false;
    var on = function () {
      if (fired) return;
      fired = true;
      S.notif = S.notif || { log: {} };
      S.notif.on = true;
      saveUser();
      renderNotifState();
      toast('صارت تنبيهات الجدول شغالة');
    };
    if (!('Notification' in window) || Notification.permission === 'granted') return on();
    try {
      var p = Notification.requestPermission(on);
      if (p && p.then) p.then(on).catch(on);
      setTimeout(on, 2500);
    } catch (e) { on(); }
  }
  function checkSchedule() {
    if (!S || !notifOn()) return;
    var now = new Date();
    var day = now.getDay();
    var hm = pad(now.getHours()) + ':' + pad(now.getMinutes());
    var k = todayKey();
    S.notif.log = S.notif.log || {};
    var fired = S.notif.log[k] = S.notif.log[k] || [];
    var changed = false;
    (S.sched || []).forEach(function (r) {
      if (Number(r.day) !== day || r.from !== hm || fired.indexOf(r.id) > -1) return;
      fired.push(r.id); changed = true;
      notifyUser('وقت ' + r.subject, 'فترتك من ' + r.from + ' لـ ' + r.to + ' — يلا نبلش.');
    });
    if (changed) {
      var keys = Object.keys(S.notif.log).sort();
      while (keys.length > 7) { delete S.notif.log[keys.shift()]; }
      saveUser();
    }
  }

  /* ---------------- الامتحانات ---------------- */
  var ex = { run: false, qs: [], picks: [], i: 0, left: 0, id: null, subject: '', title: '', total: 0 };

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function examQs(examId) { return (CLOUD_Q[examId] || []); }

  function renderExams() {
    var opts = S.subjects.map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('');
    if ($('#exaSubject')) $('#exaSubject').innerHTML = opts;
    if ($('#exBank')) $('#exBank').textContent = arNum((CLOUD_EXAMS || []).length) + ' امتحان';
    if ($('#exAdd')) $('#exAdd').hidden = !S.admin;
    var box = $('#exList');
    if (!box) return;
    if (!(CLOUD_EXAMS || []).length) {
      box.innerHTML = '<div class="empty">ما في امتحانات بعد. أول ما توصل الأسئلة بتنزل هون.</div>';
      return;
    }
    var bySub = {};
    (CLOUD_EXAMS || []).forEach(function (e) { (bySub[e.subject] = bySub[e.subject] || []).push(e); });
    var html = Object.keys(bySub).map(function (sub) {
      var rows = bySub[sub].slice().sort(function (a, b) {
        var ka = (a.kind === 'شامل') ? 1 : 0, kb = (b.kind === 'شامل') ? 1 : 0;
        if (ka !== kb) return ka - kb;
        var oa = Number(a.sort_order || 0), ob = Number(b.sort_order || 0);
        if (oa !== ob) return oa - ob;
        return String(a.title).localeCompare(String(b.title), 'ar');
      });
      function card(e) {
        var n = examQs(e.id).length;
        if (e.url) {
          return '<div class="lib-item"><span class="ic"><svg class="i"><use href="#i-exam"/></svg></span>' +
            '<div class="grow"><b>' + esc(e.title) + '</b><span class="small muted">امتحان خارجي' +
            (e.lesson ? ' · ' + esc(e.lesson) : '') + (e.source ? ' · ' + esc(e.source) : '') + '</span></div>' +
            '<button class="link-b" data-exlink="' + esc(e.url) + '">افتح</button></div>';
        }
        return '<div class="lib-item"><span class="ic"><svg class="i"><use href="#i-exam"/></svg></span>' +
          '<div class="grow"><b>' + esc(e.title) + '</b><span class="small muted">' + qWord(n) +
          (e.lesson ? ' · ' + esc(e.lesson) : '') + '</span></div>' +
          '<button class="link-b" data-exstart="' + esc(e.id) + '">ابدأ</button></div>';
      }
      var lessonItems = rows.filter(function (e) { return e.kind !== 'شامل'; }).map(card).join('');
      var allItems = rows.filter(function (e) { return e.kind === 'شامل'; }).map(card).join('');
      return '<div class="stack tight ex-group"><b class="small ex-sub">' + esc(sub) + '</b>' +
        (lessonItems ? '<div class="ex-sec">امتحانات الدروس</div>' + lessonItems : '') +
        (allItems ? '<div class="ex-sec">امتحانات شاملة ومجمّعة</div>' + allItems : '') +
        '</div>';
    }).join('');
    box.innerHTML = html;
  }

  function startExam(examId) {
    var exam = (CLOUD_EXAMS || []).filter(function (e) { return e.id === examId; })[0];
    if (!exam) return toast('ما لقينا الامتحان');
    var bank = examQs(examId);
    if (!bank.length) return toast('هذا الامتحان ما فيه أسئلة بعد');
    var want = Math.min(30, bank.length);
    ex.qs = shuffle(bank).slice(0, want).map(function (q) {
      var order = shuffle(q.opts.map(function (_, i) { return i; }));
      return { q: q.q, unit: q.unit || '', opts: order.map(function (i) { return q.opts[i]; }), a: order.indexOf(q.a) };
    });
    ex.picks = ex.qs.map(function () { return -1; });
    ex.i = 0; ex.subject = exam.subject; ex.title = exam.title; ex.run = true;
    ex.left = Math.max(1, Number($('#exMin').value) || 30) * 60;
    ex.total = ex.left;
    $('#exRun').hidden = false;
    $('#exResult').hidden = true;
    if ($('#exSetup')) $('#exSetup').hidden = true;
    clearInterval(ex.id);
    ex.id = setInterval(exTick, 1000);
    drawExamQ();
    $('#exRun').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function exTick() {
    if (!ex.run) return;
    ex.left--;
    var m = Math.floor(ex.left / 60), s = ex.left % 60;
    $('#exClock').textContent = pad(m) + ':' + pad(s);
    if (ex.left <= 0) {
      clearInterval(ex.id);
      toast('خلص الوقت — بنسلّم الامتحان');
      submitExam();
    }
  }

  function drawExamQ() {
    var q = ex.qs[ex.i];
    if (!q) return;
    $('#exProg').textContent = 'سؤال ' + arNum(ex.i + 1) + ' من ' + arNum(ex.qs.length);
    $('#exBar').style.width = Math.round((ex.i + 1) / ex.qs.length * 100) + '%';
    var opts = q.opts.map(function (o, i) {
      return '<button class="opt-b' + (ex.picks[ex.i] === i ? ' on' : '') + '" data-opt="' + i + '">' +
        '<span class="opt-k">' + ['أ', 'ب', 'ج', 'د', 'هـ', 'و'][i] + '</span>' + esc(o) + '</button>';
    }).join('');
    $('#exQ').innerHTML = '<div class="exam-q"><b>' + esc(q.q) + '</b>' +
      (q.unit ? '<span class="small muted">' + esc(q.unit) + '</span>' : '') + '</div>' +
      '<div class="opts">' + opts + '</div>';
    $('#exPrev').disabled = ex.i === 0;
    $('#exNext').hidden = ex.i >= ex.qs.length - 1;
  }

  function submitExam() {
    if (!ex.run) return;
    ex.run = false;
    clearInterval(ex.id);
    var score = 0, wrong = [];
    ex.qs.forEach(function (q, i) {
      if (ex.picks[i] === q.a) score++;
      else wrong.push({ q: q.q, unit: q.unit, right: q.opts[q.a], pick: ex.picks[i] > -1 ? q.opts[ex.picks[i]] : '' });
    });
    var pct = Math.round(score / ex.qs.length * 100);
    S.attempts = S.attempts || [];
    S.attempts.push({ id: 'a' + Date.now(), subject: ex.subject, title: ex.title, date: todayKey(), score: score, total: ex.qs.length, pct: pct });
    saveUser();
    if (cloudOn()) {
      sbWrite('POST', '/rest/v1/rpc/attempt_add', {
        p_student: S.name || S.nick, p_subject: (ex.subject + ' — ' + ex.title).slice(0, 60),
        p_score: score, p_total: ex.qs.length, p_pct: pct
      }, CLOUD.anon).catch(function () {});
    }
    $('#exRun').hidden = true;
    if ($('#exSetup')) $('#exSetup').hidden = false;
    var r = $('#exResult');
    r.hidden = false;
    r.innerHTML = '<div class="row between"><b>نتيجتك</b><span class="pill">' + esc(ex.title) + '</span></div>' +
      '<div class="cd-num"><b>' + arNum(score) + '</b><span>من ' + arNum(ex.qs.length) + '</span></div>' +
      '<p class="small muted">' + arNum(pct) + '% — ' + (pct >= 85 ? 'ممتاز، استمر' : pct >= 60 ? 'كويس، راجع أخطاءك وبتتحسن' : 'ما تزعل، راجع أخطاءك وحدة وحدة') + '</p>' +
      (wrong.length ? '<div class="stack tight">' + wrong.map(function (w) {
        return '<div class="mist-item"><p class="small"><b>' + esc(w.q) + '</b></p>' +
          '<p class="small muted">جوابك: ' + esc(w.pick || 'ما جاوبت') + '</p>' +
          '<p class="small">الصح: ' + esc(w.right) + '</p></div>';
      }).join('') + '</div>' : '<p class="small">ما في ولا غلطة 👌') +
      '<button class="btn primary" id="exAgain">امتحان جديد</button>';
    $('#exAgain').addEventListener('click', function () { r.hidden = true; renderExams(); });
  }

  /* ---------------- التقرير الأسبوعي ---------------- */
  function renderReport() {
    var days = [], total = 0, bySub = {};
    for (var i = 6; i >= 0; i--) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      var k = todayKey(d);
      var t = S.log[k] || {};
      var m = Object.keys(t).reduce(function (a, x) { return a + t[x]; }, 0);
      days.push({ d: d, m: m });
      total += m;
      Object.keys(t).forEach(function (x) { bySub[x] = (bySub[x] || 0) + t[x]; });
    }
    var first = days[0].d, last = days[days.length - 1].d;
    $('#rpRange').textContent = arNum(first.getDate()) + '/' + arNum(first.getMonth() + 1) + ' — ' + arNum(last.getDate()) + '/' + arNum(last.getMonth() + 1);
    $('#rpTotal').textContent = arNum(total);
    var best = days.slice().sort(function (a, b) { return b.m - a.m; })[0];
    $('#rpSub').textContent = total
      ? ('معدل ' + arNum(Math.round(total / 7)) + ' دقيقة باليوم · أحسن يوم: ' + DAYS[best.d.getDay()] + ' بـ ' + arNum(best.m) + ' دقيقة · سلسلتك ' + arNum((S.streak || {}).count || 0) + ' يوم')
      : 'ما في دقائق مسجّلة هالأسبوع. ابدأ جلسة تركيز وحدة وبتشوف الفرق.';
    var maxD = Math.max.apply(null, days.map(function (x) { return x.m; }).concat([1]));
    $('#rpDays').innerHTML = days.map(function (x) {
      return '<div><div class="row between small"><span>' + DAYS[x.d.getDay()] + '</span><b>' + arNum(x.m) + ' د</b></div>' +
        '<div class="bar"><i style="width:' + Math.round(x.m / maxD * 100) + '%"></i></div></div>';
    }).join('');
    var subs = Object.keys(bySub).sort(function (a, b) { return bySub[b] - bySub[a]; });
    var maxS = Math.max.apply(null, subs.map(function (s) { return bySub[s]; }).concat([1]));
    $('#rpSubs').innerHTML = subs.length ? subs.map(function (s) {
      return '<div><div class="row between small"><span>' + esc(s) + '</span><b>' + arNum(bySub[s]) + ' د</b></div>' +
        '<div class="bar"><i style="width:' + Math.round(bySub[s] / maxS * 100) + '%"></i></div></div>';
    }).join('') : '<div class="empty">ما في بيانات مواد بعد.</div>';
    var since = todayKey(new Date(Date.now() - 6 * 86400000));
    var att = (S.attempts || []).filter(function (a) { return a.date >= since; });
    $('#rpExams').innerHTML = att.length ? att.slice().reverse().map(function (a) {
      return '<div class="row between small"><span>' + esc(a.subject) + ' · ' + esc(a.date) + '</span><b>' + arNum(a.pct) + '%</b></div>';
    }).join('') : '<div class="empty">ما في امتحانات هالأسبوع.</div>';
  }

  /* ---------------- الأحداث ---------------- */
  function bind() {
    // الدخول
    $$('.seg-b[data-auth]').forEach(function (b) {
      b.addEventListener('click', function () { setAuthMode(b.dataset.auth); });
    });
    $('#authForm').addEventListener('submit', doAuth);
    $('#forgotBtn').addEventListener('click', function () {
      $('#authForm').hidden = true; $('#forgotBtn').hidden = true; $('#recoverForm').hidden = false;
    });
    $('#recoverBack').addEventListener('click', function () { setAuthMode('login'); });
    $('#recoverForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nick = $('#rNick').value.trim().toLowerCase();
      var code = $('#rCode').value.trim().toUpperCase();
      var pass = $('#rPass').value;
      var accs = accounts();
      var e = $('#rErr'); e.hidden = true;
      if (!accs[nick]) { e.textContent = 'ما في حساب بهذا الاسم.'; e.hidden = false; return; }
      if ((accs[nick].code || '').toUpperCase() !== code) { e.textContent = 'رمز الاسترجاع غلط.'; e.hidden = false; return; }
      if (pass.length < 6) { e.textContent = 'كلمة المرور لازم ٦ خانات.'; e.hidden = false; return; }
      hash(pass + '|' + nick).then(function (h) {
        accs[nick].pass = h; store(LS_ACC, accs);
        toast('تغيّرت كلمة المرور، سجّل دخول');
        setAuthMode('login');
        $('#aNick').value = accs[nick].nick;
      });
    });

    // التنقل
    document.addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-go]');
      if (t) { go(t.dataset.go); return; }
      var av = ev.target.closest('.av');
      if (av) {
        $$('.av', av.parentNode).forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        av.setAttribute('aria-checked', 'true');
        return;
      }
      var q = ev.target.closest('[data-quick]');
      if (q) { sendChat(q.dataset.quick + ' ' + (tm.subject || S.subjects[0])); return; }
      var sb = ev.target.closest('[data-sub]');
      if (sb) { go('timer'); setTimeout(function () { $('#tmSubject').value = sb.dataset.sub; }, 30); return; }
      var lf = ev.target.closest('[data-libf]');
      if (lf) { libFilter = lf.dataset.libf; renderLibrary(); return; }
      var lo = ev.target.closest('[data-open]');
      if (lo) { ev.preventDefault(); openLibFile(lo.dataset.open, false); return; }
      var ld = ev.target.closest('[data-dl]');
      if (ld) { ev.preventDefault(); openLibFile(ld.dataset.dl, true); return; }
      var ds = ev.target.closest('[data-delsched]');
      if (ds) {
        S.sched = S.sched.filter(function (r) { return r.id !== ds.dataset.delsched; });
        saveUser(); drawSchedule(); toast('انحذفت الفترة'); return;
      }
    });

    // الثيم
    $('#themeBtn').addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      S.theme = dark ? 'light' : 'dark';
      store(LS_THEME, S.theme); saveUser(); applyTheme();
    });

    // المؤقت
    $('#tmStart').addEventListener('click', function () {
      tm.subject = $('#tmSubject').value;
      tm.running = !tm.running;
      if (tm.running) tm.id = setInterval(tick, 1000);
      else clearInterval(tm.id);
      drawClock();
    });
    $('#tmReset').addEventListener('click', function () {
      tm.running = false; clearInterval(tm.id); tm.left = tm.total; drawClock();
    });
    $('#tmSubject').addEventListener('change', function () { tm.subject = this.value; });

    // الجدول
    $('#scAdd').addEventListener('click', function () {
      var day = Number($('#scDay').value), from = $('#scFrom').value, to = $('#scTo').value, sub = $('#scSubject').value;
      if (!from || !to || from >= to) return toast('تأكد من الوقت');
      S.sched.push({ id: 'b' + Date.now(), day: day, subject: sub, from: from, to: to });
      saveUser(); drawSchedule(); toast('انضافت للجدول');
    });

    // تقدمي
    $('#mkAdd').addEventListener('click', function () {
      var m = Number($('#mkMark').value);
      if (!m || m < 0 || m > 100) return toast('اكتب علامة بين ٠ و١٠٠');
      S.marks.push({ id: 'm' + Date.now(), subject: $('#mkSubject').value, mark: m, date: todayKey() });
      $('#mkMark').value = ''; saveUser(); renderProgress(); toast('انحفظت العلامة');
    });
    $('#drSave').addEventListener('click', function () {
      S.dream = { title: $('#drTitle').value.trim(), why: $('#drWhy').value.trim() };
      saveUser(); toast('حلمك محفوظ، وبنذكّرك فيه');
    });

    // المكتبة
    $('#libSearch').addEventListener('input', function () {
      libQuery = this.value;
      renderLibrary();
    });
    $('#libFile').addEventListener('change', function () {
      var n = this.files ? this.files.length : 0;
      $('#libFileName').textContent = n ? (n === 1 ? this.files[0].name : n + ' ملفات مختارة') : 'اختار ملفات للرفع';
      $('#libFileName').parentNode.classList.toggle('on', !!n);
    });
    $('#libUpload').addEventListener('click', function () {
      upStatus('بدأ الرفع…');
      var files = $('#libFile').files;
      if (!files || !files.length) { upStatus('اختار ملف أول', false); return toast('اختار ملف أول'); }
      var subject = $('#libSubject').value, kind = $('#libKind').value, unit = $('#libUnit').value.trim();
      var MAX = MAX_MB * 1024 * 1024;
      if (cloudOn()) {
        if (!adminToken()) { upStatus('سجّل دخول المشرف من المزيد أول', false); return toast('سجّل دخول المشرف من المزيد أول'); }
        var arr = Array.prototype.slice.call(files);
        var doneC = 0, okC = 0, failC = 0, lastErr = '';
        function stepC() {
          if (++doneC < arr.length) return;
          loadCloudLibrary().then(function () {
            renderLibrary();
            $('#libFile').value = ''; $('#libUnit').value = '';
            $('#libFileName').textContent = 'اختار ملفات للرفع';
            $('#libFileName').parentNode.classList.remove('on');
            if (okC) upStatus('تم رفع ' + arNum(okC) + ' ملف للمكتبة ✓', true);
            else upStatus('ما انرفع: ' + (lastErr || 'خطأ غير معروف'), false);
            toast(okC ? ('انرفع ' + arNum(okC) + ' ملف للمكتبة') : ('ما انرفع: ' + (lastErr || 'خطأ غير معروف')));
          });
        }
        arr.forEach(function (f) {
          if (f.size > MAX) { failC++; lastErr = 'الملف أكبر من ' + MAX_MB + ' ميجا'; stepC(); return; }
          var cid = 'f' + Date.now() + Math.random().toString(36).slice(2, 8);
          var ext = (f.name.match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0];
          var cpath = cid + ext;
          adminReady().then(function (tk) {
            return fetch(sbUrl('/storage/v1/object/library/' + encodeURIComponent(cpath)), {
              method: 'POST',
              headers: { 'apikey': CLOUD.anon, 'Authorization': 'Bearer ' + tk, 'Content-Type': f.type || 'application/octet-stream', 'x-upsert': 'true' },
              body: f
            }).then(function (r) { if (!r.ok) throw new Error('upload ' + r.status); })
              .then(function () {
                return sbWrite('POST', '/rest/v1/library_files', {
                  name: f.name, subject: subject, kind: kind, unit: unit,
                  size: f.size, storage_path: cpath, uploaded_by: S.nick
                }, tk);
              });
          }).then(function () { okC++; upStatus('جاري الرفع… (' + arNum(okC + failC) + '/' + arNum(arr.length) + ')'); stepC(); })
            .catch(function (e) { failC++; lastErr = (e && e.message) ? e.message : 'error'; upStatus('فشل الرفع: ' + lastErr, false); stepC(); });
        });
        return;
      }
      var left = files.length, ok = 0, big = 0, bad = 0, bigFile = null;
      Array.prototype.forEach.call(files, function (f) {
        var rec = {
          id: 'f' + Date.now() + Math.random().toString(36).slice(2, 8),
          name: f.name, subject: subject, kind: kind, unit: unit,
          size: f.size, date: todayKey(), by: S.nick, data: '', hasFile: false
        };
        S.library.push(rec);
        if (f.size > MAX) { big++; bigFile = f; finish(); return; }
        idbPut(rec.id, f).then(function () {
          rec.hasFile = true; ok++;
        }).catch(function () {
          bad++;
          var i = S.library.indexOf(rec);
          if (i > -1) S.library.splice(i, 1);
        }).then(finish);
      });
      function finish() {
        if (--left > 0) return;
        saveUser(); renderLibrary();
        $('#libFile').value = ''; $('#libUnit').value = '';
        $('#libFileName').textContent = 'اختار ملفات للرفع';
        $('#libFileName').parentNode.classList.remove('on');
        if (ok) upStatus('تم رفع ' + arNum(ok) + ' ملف (على هذا الجهاز)', true);
        else upStatus('ما انرفع — جرّب ملف أصغر', false);
        if (ok && !big && !bad) toast('انرفع ' + arNum(ok) + ' ملف للمكتبة');
        else if (ok) toast('انرفع ' + arNum(ok) + ' ملف · ' + arNum(big + bad) + ' ما انرفعوا');
        else if (big) {
          var mb = (bigFile ? bigFile.size : 0) / 1048576;
          toast((bigFile ? '«' + bigFile.name + '» حجمه ' : 'الملف حجمه ') + arNum(mb.toFixed(1)) + ' ميجا — الحد ' + arNum(MAX_MB) + ' ميجا');
        }
        else toast('ما قدرنا نخزّن الملف على هالجهاز');
      }
    });

    // صلاحية المشرف
    $('#delAccBtn').addEventListener('click', function () {
      showModal('حذف الحساب من هذا الجهاز',
        'رح ينحذف حسابك وكل بياناتك على هذا الجهاز (العلامات، الجدول، الملفات) نهائيًا. ما في رجعة، وما في طريقة نرجّعها.',
        'احذف نهائيًا', deleteAccount);
    });
    $('#modalCancel').addEventListener('click', closeModal);
    $('#modalOk').addEventListener('click', function () { if (modalOk) modalOk(); });
    $('#modal').addEventListener('click', function (ev) { if (ev.target === this) closeModal(); });

    $('#installBtn').addEventListener('click', function () {
      if (!deferredInstall) return;
      var pr = deferredInstall;
      deferredInstall = null;
      $('#installBtn').hidden = true;
      pr.prompt();
      if (pr.userChoice && pr.userChoice.then) {
        pr.userChoice.then(function (c) {
          if (c && c.outcome === 'accepted') toast('تمام — بتلاقي أيقونة المنصة على شاشتك');
        });
      }
    });

    if ($('#adminLogin')) $('#adminLogin').addEventListener('click', function () {
      var em = ($('#adminEmail').value || '').trim(), pw = $('#adminPass').value;
      if (!em || !pw) return toast('اكتب الإيميل وكلمة المرور');
      cloudLogin(em, pw).then(function () {
        $('#adminPass').value = '';
        return fetch(sbUrl('/rest/v1/admins?select=user_id'), { headers: sbHeaders(adminToken()) })
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; })
          .then(function (rows) {
            var isAdm = Array.isArray(rows) && rows.length > 0;
            S.admin = isAdm; saveUser(); hydrateSettings();
            if (isAdm) {
              toast('تم دخول المشرف');
              loadCloudLibrary().then(renderLibrary);
              loadCloudExams().then(function () { return loadCloudQuestions(); })
                .then(function () { renderExams(); renderHomeExams(); });
            } else {
              renderLibrary();
              toast('دخلت الحساب، بس مش مضاف كمشرف — سطر admins ناقص');
            }
          });
      }).catch(function (e) {
        toast('فشل الدخول: ' + ((e && e.message) ? e.message : 'تحقق من الإيميل وكلمة المرور'));
      });
    });

    if ($('#impExams')) $('#impExams').addEventListener('click', importExamLinks);
    if ($('#impLib')) $('#impLib').addEventListener('click', importLibLinks);
    $('#adminOn').addEventListener('click', function () {
      var code = ($('#adminCode').value || '').trim().toUpperCase();
      if (!code) return toast('حط رمز المشرف');
      hash(code).then(function (h) {
        if (h !== ADMIN_HASH) { toast('الرمز غلط'); return; }
        S.admin = true; saveUser(); hydrateSettings(); renderLibrary();
        $('#adminCode').value = '';
        toast('صارت عندك صلاحية المشرف — بتقدر ترفع للمكتبة');
      });
    });
    $('#adminOff').addEventListener('click', function () {
      S.admin = false; saveUser(); hydrateSettings(); renderLibrary();
      toast('انلغت صلاحية المشرف');
    });

    // المزيد
    $('#stSave').addEventListener('click', function () {
      S.name = $('#stName').value.trim() || S.nick;
      var b = $('#stBranch').value;
      if (b !== S.branch) {
        S.branch = b;
        S.subjects = (BRANCHES[b] || BRANCHES['علمي']).slice();
      }
      S.goal = Math.max(20, Math.min(600, Number($('#stGoal').value) || 120));
      S.target = Math.max(50, Math.min(100, Number($('#stTarget').value) || 90));
      S.avatar = selectedAv('#stAv');
      saveUser(); hydrateSettings(); renderHome(); toast('انحفظت الإعدادات');
    });
    $('#logoutBtn').addEventListener('click', function () {
      drop(LS_SESS); CUR = null; S = null;
      $('#app').hidden = true; $('#auth').hidden = false;
      setAuthMode('login');
    });
    $('#resetBtn').addEventListener('click', function () {
      if (!confirm('رح تنمسح مذاكرتك ومهامك وعلاماتك، وحسابك بيضل. متأكد؟')) return;
      var acc = accounts()[CUR];
      S = defaults(acc.nick); S.branch = acc.branch; S.avatar = acc.avatar;
      S.subjects = (BRANCHES[acc.branch] || BRANCHES['علمي']).slice();
      saveUser(); hydrateSettings(); go('home'); toast('انضبطت بياناتك');
    });

    // المساعد
    $('#sendBtn').addEventListener('click', function () {
      var v = $('#chatInput').value; $('#chatInput').value = ''; sendChat(v, '');
    });
    $('#chatInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var v = this.value; this.value = ''; sendChat(v, ''); }
    });
    $('#attachBtn').addEventListener('click', function () { $('#attachInput').click(); });
    $('#attachInput').addEventListener('change', function () {
      if (this.files && this.files[0]) { sendChat('', this.files[0].name); this.value = ''; }
    });

    // البومودورو — كل طالب بيحدد مدده
    $('#pmSave').addEventListener('click', function () {
      S.pomo = {
        focus: Math.max(1, Math.min(120, Number($('#pmFocus').value) || 25)),
        short: Math.max(1, Math.min(60, Number($('#pmShort').value) || 5)),
        long: Math.max(1, Math.min(60, Number($('#pmLong').value) || 15)),
        round: Math.max(2, Math.min(12, Number($('#pmRound').value) || 4))
      };
      tm.running = false; clearInterval(tm.id);
      tm.phase = 'focus'; tm.count = 0;
      applyPomo(false);
      saveUser(); hydratePomo(); drawClock();
      toast('انحفظت مدد البومودورو');
    });

    // تنبيهات الجدول
    $('#notifOn').addEventListener('click', enableNotif);
    $('#notifOff').addEventListener('click', function () {
      S.notif = S.notif || { log: {} };
      S.notif.on = false; saveUser(); renderNotifState();
      toast('انوقفت تنبيهات الجدول');
    });

    // الامتحانات
    $('#exPrev').addEventListener('click', function () { if (ex.i > 0) { ex.i--; drawExamQ(); } });
    $('#exNext').addEventListener('click', function () { if (ex.i < ex.qs.length - 1) { ex.i++; drawExamQ(); } });
    $('#exSubmit').addEventListener('click', function () {
      showModal('تسليم الامتحان', 'بتسلّم هلق وبتطلع علامتك وأخطاؤك؟', 'سلّم', function () { closeModal(); submitExam(); });
    });
    $('#exaAdd').addEventListener('click', function () {
      var sub = $('#exaSubject').value;
      var title = ($('#exaTitle').value || '').trim();
      var raw = ($('#exaJson').value || '').trim();
      if (!title) return toast('اكتب اسم الامتحان');
      if (!raw) return toast('الصق الأسئلة أول');
      var arr;
      try { arr = JSON.parse(raw); } catch (e) { return toast('الصيغة غلط — لازم تكون JSON'); }
      if (!Array.isArray(arr)) arr = [arr];
      var items = [];
      arr.forEach(function (q) {
        if (!q || !q.q || !Array.isArray(q.opts) || q.opts.length < 2) return;
        var k = Number(q.a);
        if (isNaN(k) || k < 0 || k >= q.opts.length) return;
        items.push({ unit: q.unit ? String(q.unit) : '', q: String(q.q), opts: q.opts.map(String), a: k });
      });
      if (!items.length) return toast('ما في أسئلة صالحة بالصيغة');
      if (!cloudOn() || !adminToken()) return toast('سجّل دخول المشرف من المزيد أول');
      var eid = '';
      adminReady().then(function (tk) {
        return sbWrite('POST', '/rest/v1/exams', { subject: sub, title: title, lesson: title }, tk, 'return=representation')
          .then(function (rows) {
            eid = rows && rows[0] ? rows[0].id : '';
            if (!eid) throw new Error('no-exam');
            return sbWrite('POST', '/rest/v1/exam_questions', items.map(function (it) {
              return { exam_id: eid, subject: sub, unit: it.unit, q: it.q, opts: it.opts, a: it.a };
            }), tk);
          });
      }).then(function () { return loadCloudExams(); })
        .then(function () { return loadCloudQuestions(); })
        .then(function () {
          $('#exaJson').value = ''; $('#exaTitle').value = '';
          renderExams(); renderHomeExams();
          toast('انضاف الامتحان (' + arNum(items.length) + ' سؤال)');
        })
        .catch(function () { toast('ما انضاف الامتحان — تأكد إنك مسجّل مشرف'); });
    });

    // امتحاناتي من الرئيسية
    $('#hxAll').addEventListener('click', function () { go('exams'); });

    // أزرار القوائم الجديدة
    document.addEventListener('click', function (ev) {
      var t;
      if ((t = ev.target.closest('[data-liburl]'))) {
        ev.preventDefault();
        var llu = t.dataset.liburl;
        if (llu) { var llw = window.open(llu, '_blank'); if (!llw) location.href = llu; }
        return;
      }
      if ((t = ev.target.closest('[data-openr]'))) {
        ev.preventDefault();
        var ru = cloudPublicUrl(t.dataset.openr);
        var rw = window.open(ru, '_blank');
        if (!rw) location.href = ru;
        return;
      }
      if ((t = ev.target.closest('[data-dlr]'))) {
        ev.preventDefault();
        var du = cloudPublicUrl(t.dataset.dlr);
        var da = document.createElement('a');
        da.href = du; da.download = ''; da.target = '_blank';
        document.body.appendChild(da); da.click(); da.remove();
        return;
      }
      if ((t = ev.target.closest('[data-delr]'))) {
        var rid = t.dataset.delr, rpath = t.dataset.path;
        showModal('حذف الملف', 'رح ينحذف الملف من مكتبة كل الطلاب.', 'احذف', function () {
          closeModal();
          adminReady().then(function (tk) {
            return sbWrite('DELETE', '/rest/v1/library_files?id=eq.' + encodeURIComponent(rid), null, tk)
              .then(function () {
                return fetch(sbUrl('/storage/v1/object/library/' + encodeURIComponent(rpath)), { method: 'DELETE', headers: sbHeaders(tk) }).catch(function () {});
              });
          }).then(function () {
            loadCloudLibrary().then(renderLibrary);
            toast('انحذف الملف');
          }).catch(function () { toast('ما قدرنا نحذف — تأكد إنك مسجّل مشرف'); });
        });
        return;
      }
      if ((t = ev.target.closest('[data-del]'))) {
        var fid = t.dataset.del;
        showModal('حذف الملف', 'رح ينحذف الملف من المكتبة نهائيًا.', 'احذف', function () {
          S.library = (S.library || []).filter(function (f) { return f.id !== fid; });
          try { idbDel(fid); } catch (e) {}
          saveUser(); closeModal(); renderLibrary(); toast('انحذف الملف');
        });
        return;
      }
      if ((t = ev.target.closest('[data-delq]'))) {
        var qid = t.dataset.delq, wasLocal = false;
        Object.keys(S.qbank || {}).forEach(function (k) {
          var before = (S.qbank[k] || []).length;
          S.qbank[k] = (S.qbank[k] || []).filter(function (q) { return q.id !== qid; });
          if ((S.qbank[k] || []).length !== before) wasLocal = true;
        });
        saveUser();
        if (!wasLocal && cloudOn()) {
          adminReady().then(function (tk) {
            return sbWrite('DELETE', '/rest/v1/exam_questions?id=eq.' + encodeURIComponent(qid), null, tk);
          }).then(function () { return loadCloudQuestions(); })
            .then(function () { renderExams(); renderHomeExams(); })
            .catch(function () { toast('ما قدرنا نحذف السؤال'); });
          return;
        }
        renderExams(); renderHomeExams(); return;
      }
      if ((t = ev.target.closest('[data-exstart]'))) {
        startExam(t.dataset.exstart);
        return;
      }
      if ((t = ev.target.closest('[data-exopen]'))) {
        go('exams');
        return;
      }
      if ((t = ev.target.closest('[data-exlink]'))) {
        ev.preventDefault();
        var lu = t.dataset.exlink;
        if (lu) { var lw = window.open(lu, '_blank'); if (!lw) location.href = lu; }
        return;
      }
      if ((t = ev.target.closest('[data-opt]'))) {
        if (!ex.run) return;
        ex.picks[ex.i] = Number(t.dataset.opt);
        drawExamQ();
      }
    });

    // تبويبات داخلية
    $$('.seg-b[data-ttab]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.seg-b[data-ttab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        $('#pane-timer').hidden = b.dataset.ttab !== 'timer';
        $('#pane-sched').hidden = b.dataset.ttab !== 'sched';
        $('#pane-report').hidden = b.dataset.ttab !== 'report';
        if (b.dataset.ttab === 'report') renderReport();
      });
    });
  }

  /* ---------------- الإقلاع ---------------- */
  function dateLine() {
    var d = new Date();
    var greg = d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var hij = '';
    try {
      var h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
      hij = /هـ/.test(h) ? h : h + ' هـ';
    } catch (e) {}
    return hij ? greg + ' · ' + hij : greg;
  }

  function boot() {
    window.__MP_BUILD_OK = BUILD;
    var vEl0 = document.getElementById('appVer');
    if (vEl0) vEl0.textContent = 'الإصدار ' + arNum(BUILD);
    $('#hdrDate').textContent = dateLine();
    setTimeout(function () { try { migrateLibrary(); } catch (e) {} }, 300);
    $('#avRow').innerHTML = avHtml(AVATARS[0]);
    $('#aBranch').innerHTML = Object.keys(BRANCHES).map(function (b) { return '<option>' + b + '</option>'; }).join('');
    bind();
    if (cloudOn()) {
      setTimeout(function () {
        loadCloudLibrary().then(function (ok) { if (ok && S && view === 'library') renderLibrary(); });
        loadCloudExams().then(function () { return loadCloudQuestions(); })
          .then(function (ok) { if (ok && S) { renderHomeExams(); if (view === 'exams') renderExams(); } });
      }, 700);
    }
    setInterval(checkSchedule, 20000);
    setTimeout(checkSchedule, 4000);
    applyTheme();
    var sess = load(LS_SESS, '');
    if (sess && accounts()[sess]) {
      enter(sess);
    } else {
      setAuthMode(Object.keys(accounts()).length ? 'login' : 'signup');
      $('#auth').hidden = false;
      $('#app').hidden = true;
    }
    var vEl = document.getElementById('appVer');
    if (vEl) vEl.textContent = 'الإصدار ' + arNum(BUILD);
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').then(function (reg) { if (reg && reg.update) reg.update(); }).catch(function () {});
      var swapped = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (swapped) return; swapped = true; location.reload();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
