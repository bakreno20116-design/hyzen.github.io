/* lang.js : عربي / English */
(function () {
  var lang = 'en';
  try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}

  // كل سطر: English=العربي
  var T = `
Home=الرئيسية
HOME=الرئيسية
Shop=المتجر
Call=اتصل بنا
About=من نحن
Cart=السلة
Sign In=تسجيل الدخول
Sign Up=إنشاء حساب
Logout=تسجيل الخروج
Orders=الطلبات
Spent=المصروف
My Orders=طلباتي
My Cart=سلتي
My Account=حسابي
Account=الحساب
Admin Panel=لوحة التحكم
Are you sure you want to logout?=متأكد بدك تسجل خروج؟
Start Shopping=ابدأ التسوق
Digital goods, delivered instantly. Browse the shop and find something worth keeping.=منتجات رقمية بتوصلك فوراً. تصفح المتجر ولاقي إشي بيستاهل.
Search products...=ابحث...
Search=ابحث
Trending Now=الرائج الآن
Most Popular=الأكثر طلباً
Discover what everyone's buying right now=شوف شو الكل عم يشتري هلأ
Go to Shop=اذهب للمتجر
Why Us=ليش إحنا
Why Choose Hyzen=ليش تختار Hyzen
Premium service trusted by thousands of gamers worldwide=خدمة مميزة بيثق فيها آلاف اللاعبين حول العالم
Happy Buyers=مشترين مبسوطين
A community of satisfied gamers who love our service and products.=مجتمع لاعبين راضيين وبيحبوا خدمتنا ومنتجاتنا.
Trusted Sellers=بائعين موثوقين
All sellers are verified to provide a safe and secure marketplace.=كل البائعين موثقين لسوق آمن ومضمون.
Fast Delivery=توصيل سريع
Get your items instantly with our fast and reliable delivery system.=استلم أغراضك فوراً بنظام توصيل سريع وموثوق.
Safe Deals=صفقات آمنة
Shop with confidence knowing your transactions are fully protected.=تسوق بثقة، معاملاتك محمية بالكامل.
FAQ=الأسئلة الشائعة
Common Questions=أسئلة متكررة
Everything you need to know before your first purchase=كل اللي لازم تعرفه قبل أول عملية شراء
How does the delivery process work?=كيف بتتم عملية التوصيل؟
After payment confirmation, your items are delivered directly to your Roblox account within minutes. Our system is automated for the fastest experience.=بعد تأكيد الدفع، بتوصل أغراضك مباشرة على حسابك في Roblox خلال دقائق. نظامنا تلقائي لأسرع تجربة.
Are the items legitimate and safe?=هل الأغراض أصلية وآمنة؟
Yes, all items are sourced from trusted long-term players. We guarantee the safety of every transaction with our verified escrow system.=نعم، كل الأغراض من لاعبين موثوقين. منضمن أمان كل عملية بنظام وساطة موثق.
What payment methods do you accept?=شو طرق الدفع المقبولة؟
We accept Visa, Mastercard, PayPal, and other secure payment gateways. All transactions are encrypted end-to-end for your security.=منقبل Visa وMastercard وPayPal وبوابات دفع آمنة تانية. كل المعاملات مشفرة لحمايتك.
Can I get a refund if I change my mind?=بقدر أسترد المصاري إذا غيرت رأيي؟
Refunds are available before delivery. Once items are transferred to your account, please check our Refund Policy page for detailed eligibility.=الاسترداد متاح قبل التوصيل. بعد نقل الأغراض لحسابك، راجع صفحة سياسة الاسترداد.
Do you offer bulk purchase discounts?=في خصومات على الكميات؟
Yes! Bulk orders receive special discounts. Contact our support team for a custom quote based on your order size.=أكيد! الطلبات الكبيرة إلها خصومات خاصة. تواصل مع الدعم لعرض سعر حسب حجم طلبك.
Is my Roblox account at risk?=في خطر على حسابي في Roblox؟
Not at all. We never ask for your password. All trades happen safely through the in-game trading system with verified sellers.=أبداً. ما منطلب كلمة السر نهائياً. كل التبادلات بتتم بأمان من خلال نظام التبادل داخل اللعبة مع بائعين موثقين.
Your premium destination for Roblox digital goods. Setting the standard since day one.=وجهتك المميزة لمنتجات Roblox الرقمية. منحط المعيار من أول يوم.
Navigate=التنقل
Legal & Support=القانونية والدعم
Terms of Service=شروط الخدمة
Refund & Return Policy=سياسة الاسترداد والإرجاع
Call Us=اتصل بنا
Stay Updated=ضلك على اطلاع
Get exclusive deals and new drops straight to your inbox.=بتوصلك العروض الحصرية والمنتجات الجديدة على إيميلك.
Your email=إيميلك
© 2025 Hyzen Shop. All rights reserved.=© 2025 Hyzen Shop. جميع الحقوق محفوظة.
© 2026 Hyzen Shop. All rights reserved.=© 2026 Hyzen Shop. جميع الحقوق محفوظة.
Secure Payments=دفع آمن
Our Store=متجرنا
Explore premium Roblox digital goods, curated just for you=اكتشف منتجات Roblox المميزة، مختارة إلك
Default=الافتراضي
Newest=الأحدث
Price: Low to High=السعر: من الأقل للأكثر
Price: High to Low=السعر: من الأكثر للأقل
Name: A to Z=الاسم: من A إلى Z
Name: Z to A=الاسم: من Z إلى A
Browse Categories=تصفح الفئات
Pick a game and explore its digital treasures=اختار لعبة واكتشف كنوزها
All Items=كل المنتجات
Our Collection=مجموعتنا
Every product is verified and instantly delivered=كل منتج موثق وبيتوصل فوراً
No products found=ما في منتجات
Add to Cart=أضف للسلة
Added!=انضاف!
Added to Cart ✅=انضاف للسلة ✅
Low Stock=كمية قليلة
PRODUCT=المنتج
Loading...=جاري التحميل...
Available:=المتوفر:
Buy Now=اشتري الآن
Secure Checkout 100%=دفع آمن 100%
Instant Delivery=توصيل فوري
Explore More=اكتشف المزيد
You May Also Like=ممكن يعجبك كمان
Handpicked recommendations just for you=اقتراحات مختارة إلك
Your Cart=سلتك
Review your items before checkout=راجع أغراضك قبل الدفع
Your cart is empty=سلتك فاضية
Your cart is empty!=سلتك فاضية!
Continue Shopping=كمّل تسوق
Remove=حذف
Order Summary=ملخص الطلب
Subtotal=المجموع الفرعي
Tax (5%)=الضريبة (5%)
Total=المجموع
Total (incl. tax)=المجموع (مع الضريبة)
Proceed to Checkout=إتمام الشراء
Please sign in first to complete your purchase!=سجل دخول أول عشان تكمل الشراء!
Admin accounts cannot place orders. Please use a regular user account.=حساب الأدمن ما بيقدر يطلب. استعمل حساب عادي.
Track your orders and account details=تابع طلباتك وتفاصيل حسابك
Active Member=عضو نشط
Total Orders=عدد الطلبات
Total Spent=مجموع المصروف
Member Since=عضو منذ
Order History=سجل الطلبات
All=الكل
Pending=قيد الانتظار
Processing=قيد التنفيذ
Completed=مكتمل
Start shopping to see your orders here=ابدأ التسوق لتشوف طلباتك هون
⚠️ Please sign in first!=⚠️ سجل دخول أول!
Welcome=أهلاً
Access your account to continue shopping=ادخل لحسابك لتكمل التسوق
Email or Username=الإيميل أو اسم المستخدم
Password=كلمة السر
Remember me=تذكرني
Forgot password?=نسيت كلمة السر؟
First Name=الاسم الأول
Last Name=اسم العائلة
Full Name=الاسم الكامل
Email Address=البريد الإلكتروني
At least 8 characters=8 خانات على الأقل
I agree to=أوافق على
Terms=الشروط
Policy=السياسة
Create Account=إنشاء حساب
Create one now=اعمل حساب هلأ
Sign in instead=سجل دخول
Sign in to=سجل دخول إلى
Create your=اعمل
Or continue with=أو كمّل عن طريق
Don't have an account?=ما عندك حساب؟
Already have an account?=عندك حساب؟
Enter your credentials to access your account=أدخل بياناتك للدخول لحسابك
Join Hyzen and start your journey=انضم لـ Hyzen وابدأ رحلتك
Start your journey with Hyzen today=ابدأ رحلتك مع Hyzen اليوم
Success!=تم بنجاح!
Password strength=قوة كلمة السر
Please enter a valid email=أدخل إيميل صحيح
Please enter your first name=أدخل اسمك الأول
Please enter your last name=أدخل اسم العائلة
Please enter your full name=أدخل اسمك الكامل
Password must be at least 8 characters=كلمة السر لازم 8 خانات على الأقل
Sending...=جاري الإرسال...
Connecting...=جاري الاتصال...
Coming Soon=قريباً
Invalid Email=إيميل غير صحيح
Email Sent! 📧=تم إرسال الإيميل! 📧
Welcome back! Redirecting...=أهلاً من جديد! جاري التحويل...
Account created successfully!=تم إنشاء الحساب!
Our Story=قصتنا
Welcome to=أهلاً بكم في
Your trusted marketplace for premium Roblox digital goods. We deliver quality, speed, and satisfaction — every single time.=سوقك الموثوق لمنتجات Roblox المميزة. جودة وسرعة ورضا كل مرة.
Built by Gamers, for Gamers=من لاعبين، للاعبين
Hyzen Shop started with a simple mission: to make premium Roblox items accessible, affordable, and instantly deliverable to players around the world.=بدأ Hyzen Shop بهدف بسيط: أغراض Roblox مميزة، بأسعار مناسبة، وتوصيل فوري للاعبين حول العالم.
We understand the passion behind every game, every rare item, and every collection. That's why we hand-pick every product we offer and ensure it reaches you the moment you complete your purchase.=منفهم الشغف ورا كل لعبة وكل غرض نادر، عشان هيك منختار كل منتج بعناية ومنوصلك ياه أول ما تكمل الشراء.
Explore Our Store=تصفح متجرنا
Happy Clients=عملاء سعداء
Orders Delivered=طلبات تم توصيلها
Live Support=دعم مباشر
Secure Payment=دفع آمن
Why Choose Us=ليش تختارنا
We're not just another store — we're your gaming partner=إحنا مش مجرد متجر، إحنا شريكك باللعب
All digital goods are delivered to your account within minutes after your purchase is confirmed.=كل المنتجات بتوصل حسابك خلال دقائق من تأكيد الشراء.
100% Secure=آمن 100%
Your payment info is protected with encryption. We never store or share your personal data.=معلومات دفعك محمية بالتشفير. ما منخزن ولا منشارك بياناتك.
24/7 Support=دعم 24/7
Our friendly team is always ready to help you — day or night. Just reach out anytime.=فريقنا جاهز يساعدك ليل نهار. تواصل معنا بأي وقت.
Learn More=اعرف أكثر
About Our Journey=عن رحلتنا
Discover what makes Hyzen Shop unique=اكتشف شو بيميز Hyzen Shop
Our Mission=مهمتنا
To provide gamers worldwide with safe, instant, and affordable access to premium Roblox digital goods.=نوفر للاعبين منتجات Roblox بأمان وسرعة وسعر مناسب.
Our Vision=رؤيتنا
To become the most trusted and loved Roblox marketplace globally, setting the standard for quality and reliability.=نكون أكثر سوق Roblox موثوق ومحبوب بالعالم.
Our Values=قيمنا
Trust, transparency, and gamer-first approach. Every decision we make prioritizes our community's satisfaction.=الثقة والشفافية واللاعب أولاً. رضا مجتمعنا أولويتنا بكل قرار.
Our Team=فريقنا
A dedicated team of gamers, developers, and support experts working 24/7 to deliver the best experience possible.=فريق من لاعبين ومطورين ودعم بيشتغلوا 24/7 لأفضل تجربة.
Ready to Start?=جاهز تبدأ؟
Join thousands of happy gamers who trust Hyzen Shop for their digital collection=انضم لآلاف اللاعبين اللي بيثقوا بـ Hyzen Shop
Shop Now=تسوق الآن
Contact Us=تواصل معنا
Call Our Team=اتصل بفريقنا
Talk directly with our support team for instant help with your orders=احكي مع فريق الدعم مباشرة لمساعدة فورية بطلباتك
Customer Support=خدمة العملاء
Available Now=متاحين الآن
Call Now=اتصل الآن
Working Hours=ساعات العمل
Sunday - Thursday=الأحد - الخميس
Friday=الجمعة
Saturday=السبت
Prefer a written message?=بتفضل الكتابة؟
Send us a message instead →=ابعتلنا رسالة ←
Last updated: January 2025=آخر تحديث: كانون الثاني 2025
1. Our Commitment=1. التزامنا
At Hyzen Shop, we stand behind the quality of every product we sell. Your satisfaction is our top priority, and we're committed to resolving any issues you may encounter.=في Hyzen Shop منضمن جودة كل منتج منبيعه. رضاك أولويتنا، وملتزمين بحل أي مشكلة بتواجهك.
2. Refund Eligibility=2. أحقية الاسترداد
You may be eligible for a refund if:=ممكن يحقلك الاسترداد إذا:
The product was not delivered within the promised timeframe=ما توصل المنتج بالوقت الموعود
The item received is significantly different from what was advertised=الغرض المستلم مختلف بشكل واضح عن المعروض
Technical issues prevent us from fulfilling your order=مشاكل تقنية منعتنا من تنفيذ طلبك
Duplicate charges occurred due to a system error=انسحب المبلغ مرتين بسبب خطأ بالنظام
3. Non-Refundable Cases=3. حالات ما فيها استرداد
Refunds cannot be issued in the following cases:=ما في استرداد بالحالات التالية:
The product was successfully delivered to your account=المنتج توصل لحسابك بنجاح
You changed your mind after purchase=غيرت رأيك بعد الشراء
You provided incorrect account information=أعطيت معلومات حساب غلط
The item was used, modified, or transferred to another account=الغرض انستعمل أو تعدل أو انتقل لحساب تاني
4. How to Request a Refund=4. كيف تطلب استرداد
To request a refund, contact our support team within 24 hours of your purchase. Provide your order number, purchase date, and a detailed description of the issue.=تواصل مع الدعم خلال 24 ساعة من الشراء، وابعت رقم الطلب وتاريخ الشراء ووصف مفصل للمشكلة.
5. Refund Processing Time=5. مدة الاسترداد
Approved refunds are processed within 3-7 business days. The time it takes for the refund to appear in your account depends on your payment method and provider.=الاسترداد الموافق عليه بيتنفذ خلال 3-7 أيام عمل. ظهور المبلغ بحسابك بيعتمد على طريقة الدفع والمزود.
6. Exchange Policy=6. سياسة التبديل
In some cases, we may offer to exchange your product for a similar item of equal value instead of a refund. This is subject to product availability and mutual agreement.=أحياناً ممكن نعرض نبدل المنتج بغرض مشابه بنفس القيمة بدل الاسترداد، حسب التوفر واتفاق الطرفين.
7. Dispute Resolution=7. حل الخلافات
If you're not satisfied with our refund decision, please reach out to us directly before initiating a chargeback. We're committed to finding a fair resolution for both parties.=إذا مش راضي عن قرارنا، تواصل معنا مباشرة قبل ما تعترض عند البنك. ملتزمين بحل عادل للطرفين.
8. Contact Support=8. تواصل مع الدعم
For any refund-related questions or to submit a request, please reach out through our Call page or official channels. Our team is available to help you 24/7.=لأي سؤال أو طلب استرداد، تواصل معنا من صفحة اتصل بنا أو قنواتنا الرسمية. فريقنا متاح 24/7.
Legal=قانوني
1. Introduction=1. مقدمة
Welcome to Hyzen Shop. By accessing or using our website, you agree to be bound by these Terms of Service. Please read them carefully before using our services.=أهلاً في Hyzen Shop. باستخدامك لموقعنا بتوافق على شروط الخدمة، فاقرأها منيح قبل الاستخدام.
2. Products & Services=2. المنتجات والخدمات
Hyzen Shop provides digital goods related to Roblox games. All products are:=بيوفر Hyzen Shop منتجات رقمية لألعاب Roblox. كل المنتجات:
Digital and delivered electronically to your account=رقمية وبتوصل لحسابك إلكترونياً
Verified and legitimate before being listed=موثقة وأصلية قبل عرضها
Subject to availability and may change without notice=حسب التوفر وممكن تتغير بدون إشعار
Priced in Jordanian Dinar (JOD) unless stated otherwise=مسعرة بالدينار الأردني إلا إذا ذكر غير هيك
3. Account & Purchases=3. الحساب والمشتريات
To purchase from Hyzen Shop, you must provide accurate information including your Roblox username. You are responsible for maintaining the confidentiality of your account details and for all activities under your account.=للشراء لازم تعطي معلومات صحيحة منها اسم مستخدم Roblox. إنت مسؤول عن سرية حسابك وكل نشاط عليه.
4. Payment Terms=4. شروط الدفع
All payments must be completed before delivery. We accept various secure payment methods. Prices include all applicable fees unless stated otherwise.=الدفع لازم يكتمل قبل التوصيل. منقبل عدة طرق دفع آمنة. الأسعار شاملة الرسوم إلا إذا ذكر غير هيك.
5. Delivery=5. التوصيل
Digital products are typically delivered within minutes to a few hours after payment confirmation. Delivery times may vary based on product type and availability.=عادة بتوصل المنتجات خلال دقائق لساعات قليلة بعد تأكيد الدفع، حسب نوع المنتج وتوفره.
6. Prohibited Uses=6. الاستخدامات الممنوعة
You agree not to use our services for any unlawful purpose or in any way that could damage, disable, or impair the website.=بتوافق ما تستعمل خدماتنا لأي غرض غير قانوني أو بأي طريقة بتضر الموقع أو بتعطله.
7. Changes to Terms=7. تعديل الشروط
We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the service constitutes acceptance of the modified terms.=إلنا الحق نعدل الشروط بأي وقت، والتعديل بيسري فور نشره. استمرارك بالاستخدام يعني موافقتك.
8. Contact Us=8. تواصل معنا
If you have any questions about these Terms, please contact us through our Call page or via our official social media channels.=لأي سؤال عن الشروط، تواصل معنا من صفحة اتصل بنا أو حساباتنا الرسمية.
Minecraft Store=متجر Minecraft
Minecraft Coming Soon=Minecraft قريباً
Browse Roblox Items=تصفح أغراض Roblox
Notify Me=خبروني
`;
  var D = {};
  function norm(s) { return s.replace(/\s+/g, ' ').replace(/’/g, "'").trim(); }
  T.trim().split('\n').forEach(function (l) { var i = l.indexOf('='); D[norm(l.slice(0, i))] = l.slice(i + 1); });

  function tr(s) {
    var k = norm(s), m;
    if (D[k]) return D[k];
    if ((m = k.match(/^(\d+) left$/))) return 'باقي ' + m[1];
    return null;
  }
  function text(n) {
    if (n.parentElement && n.parentElement.closest('script,style,#langToggle,#modeToggle')) return;
    var a = tr(n.nodeValue);
    if (a) n.nodeValue = ' ' + a + ' ';
  }
  function walk(node) {
    if (node.nodeType === 3) return text(node);
    if (node.nodeType !== 1) return;
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) text(n);
    [node].concat([].slice.call(node.querySelectorAll('[placeholder]'))).forEach(function (el) {
      var p = el.getAttribute('placeholder'), a = p && tr(p);
      if (a) el.setAttribute('placeholder', a);
    });
  }

  // تطبيق الوضع المحفوظ
  try { document.documentElement.setAttribute('data-theme', localStorage.getItem('theme') || 'dark'); } catch (e) {}

  // حتى الأرقام فوق السلة وكلمة NEW تضل مقروءة بالوضع الصباحي
  var lightFix = document.createElement('style');
  lightFix.textContent = ':root[data-theme="light"] .cart-count,:root[data-theme="light"] .product-badge{color:#fff}';
  document.head.appendChild(lightFix);

  function addToggle() {
    document.querySelectorAll('.mobile-menu').forEach(function (menu) {
      if (menu.querySelector('#langToggle')) return;
      var b = document.createElement('a');
      b.href = '#';
      b.id = 'langToggle';
      b.textContent = lang === 'ar' ? 'English' : 'العربية';
      b.onclick = function (e) {
        e.preventDefault();
        try { localStorage.setItem('lang', lang === 'ar' ? 'en' : 'ar'); } catch (err) {}
        location.reload();
      };
      // مكانه بعد الهوم مباشرة
      // أول القائمة زر الوضع، وبعده اللغة
      var m = document.createElement('a');
      m.href = '#';
      m.id = 'modeToggle';
      m.setAttribute('role', 'switch');
      m.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px';
      var label = document.createElement('span');
      label.textContent = lang === 'ar' ? 'الوضع الصباحي' : 'Light Mode';
      var track = document.createElement('span');
      var knob = document.createElement('span');
      track.dir = 'ltr';
      track.style.cssText = 'display:block;width:51px;height:31px;border-radius:31px;position:relative;flex:none;transition:background .3s';
      knob.style.cssText = 'display:block;width:27px;height:27px;border-radius:50%;background:#fff;position:absolute;top:2px;left:2px;box-shadow:0 3px 8px rgba(0,0,0,.25);transition:transform .3s';
      track.appendChild(knob);
      m.append(label, track);
      function paint() {
        var on = document.documentElement.getAttribute('data-theme') === 'light';
        track.style.background = on ? '#34c759' : 'rgba(120,120,128,.36)';
        knob.style.transform = on ? 'translateX(20px)' : 'none';
        m.setAttribute('aria-checked', on);
      }
      m.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (err) {}
        paint();
      };
      paint();
      menu.insertBefore(m, menu.firstChild);
      menu.insertBefore(b, m.nextSibling);
    });
  }

  function start() {
    addToggle();
    if (lang !== 'ar') return;
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    // زر "Go to Shop" مقسوم أحرف، فبنبدله كلمة وحدة
    document.querySelectorAll('.premium-txt-wrapper').forEach(function (w) {
      w.innerHTML = '<span class="premium-letter">اذهب للمتجر</span>';
    });
    walk(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'characterData') text(m.target);
        m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    ['alert', 'confirm'].forEach(function (f) {
      var o = window[f].bind(window);
      window[f] = function (s) { return o(tr(String(s)) || s); };
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
