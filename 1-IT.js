// =========================================================================
// IT Essentials Interactive Course Platform — Application Script
// =========================================================================

    // =========================================================================
    // 1. CURRICULUM DATA & GUIDES
    // =========================================================================
    const STAGES = [
  {
    "id": "dec2bin",
    "num": 1,
    "title": "العشري إلى الثنائي",
    "en": "Decimal → Binary",
    "shortDesc": "تحويل الأعداد الصحيحة بالأوزان أو القسمة على 2، وتحويل الكسور بالضرب في 2.",
    "shortDescEn": "Convert integers using binary weights or division by 2, and fractions by successive multiplication by 2.",
    "quickMethodSummaryEn": "• Integer Part: Write powers of 2 (128 64 32 16 8 4 2 1), light up active bits with 1 and remainder 0, or divide by 2 reading remainders bottom-up.<br>• Fractional Part: Multiply fraction by 2, extract integer bit, and read top-to-bottom.<br>• Solved Example: (150)₁₀ = 128+16+4+2 = (10010110)₂, and (12.25)₁₀ = (1100.01)₂.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>أولًا: الأعداد الصحيحة (طريقتان)</h4>\n        <ul class=\"guide-list\">\n          <li><strong>طريقة الأوزان (الأسرع):</strong> اكتب مضاعفات العدد 2 من اليمين لليسار: <span class=\"mono\">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span>. نوّر الأرقام التي مجموعها يساوي العدد بـ <strong>1</strong> والباقي <strong>0</strong>.</li>\n          <li><strong>طريقة القسمة على 2:</strong> اقسم العدد على 2؛ إن لم يوجد كسر (<span class=\"mono\">.0</span>) اكتب <strong>0</strong>، وإن ظهر نصف (<span class=\"mono\">.5</span>) اكتب <strong>1</strong> وأكمل بالجزء الصحيح فقط حتى يصل اليسار إلى 0، ثم اقرأ الناتج <strong>من أسفل إلى أعلى</strong>.</li>\n          <li><strong>مثال الشيت المحلول:</strong> <span class=\"mono\">(150)₁₀ = 128 + 16 + 4 + 2 = (10010110)₂</span>.</li>\n        </ul>\n      </div>\n      <div class=\"guide-section\">\n        <h4>ثانيًا: الأعداد الكسرية (الضرب في 2)</h4>\n        <ul class=\"guide-list\">\n          <li>افصل الصحيح عن الكسر، واضرب الجزء الكسري في 2 وخذ الرقم الصحيح على اليسار (<span class=\"mono\">0</span> أو <span class=\"mono\">1</span>).</li>\n          <li>توقف عندما يصبح الجزء على اليمين <span class=\"mono\">.0</span>، ثم اقرأ <strong>من أعلى إلى أسفل</strong> (عكس القسمة!) ولا تنسَ النقطة العشرية (<span class=\"mono\">.</span>).</li>\n          <li><strong>مثال الشيت المحلول:</strong> <span class=\"mono\">(12.25)₁₀</span> ← الصحيح <span class=\"mono\">12 = 1100</span>، والكسر <span class=\"mono\">0.25×2=0.5 (0)</span> ثم <span class=\"mono\">0.5×2=1.0 (1)</span> ← الناتج <span class=\"mono\">(1100.01)₂</span>.</li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>1. Converting Integer Part (Two Standard Methods)</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Method 1: Powers of 2 Weights (Fastest):</strong> Write powers of 2 from right to left: <span class=\"mono\">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span>. Place a <strong>1</strong> under the weights that sum up exactly to the number, and <strong>0</strong> elsewhere.</li>\n          <li><strong>Method 2: Successive Division by 2:</strong> Divide the integer by 2. If no fraction exists (<span class=\"mono\">.0</span>), record remainder <strong>0</strong>. If a half appears (<span class=\"mono\">.5</span>), record remainder <strong>1</strong>. Continue dividing the integer quotient until reaching 0, then read remainders <strong>from bottom to top</strong> (most significant bit to least significant bit).</li>\n          <li><strong>Solved Model Example:</strong> <span class=\"mono\">(150)₁₀ = 128 + 16 + 4 + 2 = (10010110)₂</span>.</li>\n        </ul>\n      </div>\n      <div class=\"guide-section\">\n        <h4>2. Converting Fractional Part (Successive Multiplication by 2)</h4>\n        <ul class=\"guide-list\">\n          <li>Separate the integer from the fractional part. Multiply the fractional part by 2.</li>\n          <li>Extract the integer digit generated on the left (<span class=\"mono\">0</span> or <span class=\"mono\">1</span>).</li>\n          <li>Continue multiplying the new fractional remainder by 2 until the fraction reaches <span class=\"mono\">.0</span> or desired precision.</li>\n          <li>Read the extracted integer bits <strong>from top to bottom</strong> (opposite of division!), placed immediately after the radix point (<span class=\"mono\">.</span>).</li>\n          <li><strong>Solved Model Example:</strong> <span class=\"mono\">(12.25)₁₀</span> → Integer <span class=\"mono\">12 = 1100</span>, Fraction <span class=\"mono\">0.25 × 2 = 0.5 (0)</span> then <span class=\"mono\">0.5 × 2 = 1.0 (1)</span> → Result <span class=\"mono\">(1100.01)₂</span>.</li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "bin2dec",
    "num": 2,
    "title": "الثنائي إلى العشري",
    "en": "Binary → Decimal",
    "shortDesc": "تحديد الوحايد فقط وجمع أوزان قوى 2 الموجبة قبل العلامة والسالبة بعدها.",
    "shortDescEn": "Identify active 1 bits and sum positive powers of 2 before the point and negative powers after.",
    "quickMethodSummaryEn": "• Rule of Ones: Write powers of 2 above each bit (1 2 4 8 16 32 ...) and negative powers after the point (0.5 0.25 0.125).<br>• Underline and sum weights for 1 bits only, ignoring 0 bits.<br>• Solved Example: (11111111)₂ = 128+64+32+16+8+4+2+1 = (255)₁₀, and (1100110.111)₂ = (102.875)₁₀.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>خطوات الحل السريعة</h4>\n        <ul class=\"guide-list\">\n          <li><strong>قبل النقطة العشرية:</strong> اكتب قوى 2 فوق الخانات بدءًا من اليمين: <span class=\"mono\">1، 2، 4، 8، 16، 32، 64، 128...</span></li>\n          <li><strong>بعد النقطة العشرية:</strong> اكتب القوى السالبة من اليسار لليمين: <span class=\"mono\">2⁻¹=0.5، 2⁻²=0.25، 2⁻³=0.125...</span></li>\n          <li><strong>نصيحة الامتحان الذهبية:</strong> ضع خطًا تحت أوزان الـ <strong>1</strong> فقط وتجاهل الأصفار تمامًا، ثم اجمعها ذهنيًا أو على ورقة المسودة.</li>\n          <li><strong>مثال الشيت:</strong> <span class=\"mono\">(11111111)₂ = 128+64+32+16+8+4+2+1 = (255)₁₀</span>.</li>\n          <li><strong>مثال كسري:</strong> <span class=\"mono\">(1100110.111)₂ = 64+32+4+2 + 0.5+0.25+0.125 = (102.875)₁₀</span>.</li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Step-by-Step Solution Method</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Before the Radix Point (Integer Part):</strong> Write increasing powers of 2 above bits starting from right to left: <span class=\"mono\">2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64, 2⁷=128...</span></li>\n          <li><strong>After the Radix Point (Fractional Part):</strong> Write decreasing negative powers of 2 from left to right: <span class=\"mono\">2⁻¹=0.5, 2⁻²=0.25, 2⁻³=0.125, 2⁻⁴=0.0625...</span></li>\n          <li><strong>Golden Exam Tip:</strong> Underline the weights corresponding to <strong>1</strong> bits only and completely ignore <strong>0</strong> bits, then add up the active weights.</li>\n          <li><strong>Solved Example (Integer):</strong> <span class=\"mono\">(11111111)₂ = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = (255)₁₀</span>.</li>\n          <li><strong>Solved Example (Fractional):</strong> <span class=\"mono\">(1100110.111)₂ = (64 + 32 + 4 + 2) + (0.5 + 0.25 + 0.125) = (102.875)₁₀</span>.</li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "oct2dec",
    "num": 3,
    "title": "الثماني إلى العشري",
    "en": "Octal → Decimal",
    "shortDesc": "ضرب كل خانة ثمانية في قوى الأساس 8 (1، 8، 64، 512) وجمع النواتج.",
    "shortDescEn": "Multiply each octal digit by its positional power of 8 (1, 8, 64, 512...).",
    "quickMethodSummaryEn": "• Powers of 8: Multiply each digit from the right by positional weights: (units × 1) + (eights × 8) + (sixty-fours × 64) + ...<br>• Fractional Part: Multiply digits after point by 8⁻¹ (÷8) and 8⁻² (÷64).<br>• Solved Example: (234)₈ = (4×1) + (3×8) + (2×64) = 4 + 24 + 128 = (156)₁₀.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>قاعدة أوزان قوى الأساس 8</h4>\n        <ul class=\"guide-list\">\n          <li><strong>الأوزان من اليمين لليسار:</strong>\n            <br>• الخانة الأولى (الآحاد): <span class=\"mono\">8⁰ = 1</span>\n            <br>• الخانة الثانية (العشرات الثمانية): <span class=\"mono\">8¹ = 8</span>\n            <br>• الخانة الثالثة (المئات الثمانية): <span class=\"mono\">8² = 64</span>\n            <br>• الخانة الرابعة: <span class=\"mono\">8³ = 512</span>\n          </li>\n          <li><strong>الكسور الثمانية (بعد الفاصلة):</strong>\n            <br>• أول خانة بعد الفاصلة: <span class=\"mono\">× 8⁻¹ = ÷ 8</span> (مثلاً <span class=\"mono\">0.4₈ = 4/8 = 0.5</span>)\n            <br>• ثاني خانة بعد الفاصلة: <span class=\"mono\">× 8⁻² = ÷ 64</span>\n          </li>\n          <li><strong>مثال الشيت الرسمي:</strong>\n            <br><span class=\"mono\">(234)₈ = (2 × 64) + (3 × 8) + (4 × 1) = 128 + 24 + 4 = (156)₁₀</span>.\n          </li>\n          <li><strong>مثال ثانٍ من الشيت:</strong>\n            <br><span class=\"mono\">(25)₈ = (2 × 8) + (5 × 1) = 16 + 5 = (21)₁₀</span>.\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Positional Weights of Base 8</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Weights from Right to Left:</strong>\n            <br>• 1st digit (Units): <span class=\"mono\">8⁰ = 1</span>\n            <br>• 2nd digit (Eights): <span class=\"mono\">8¹ = 8</span>\n            <br>• 3rd digit (Sixty-fours): <span class=\"mono\">8² = 64</span>\n            <br>• 4th digit: <span class=\"mono\">8³ = 512</span>\n          </li>\n          <li><strong>Octal Fractions (After Radix Point):</strong>\n            <br>• 1st digit after point: <span class=\"mono\">× 8⁻¹ = ÷ 8</span> (e.g. <span class=\"mono\">0.4₈ = 4/8 = 0.5₁₀</span>)\n            <br>• 2nd digit after point: <span class=\"mono\">× 8⁻² = ÷ 64</span>\n          </li>\n          <li><strong>Official Model Example:</strong> Convert <span class=\"mono\">(234)₈</span> to Decimal:\n            <br>• 4 × 1 = 4\n            <br>• 3 × 8 = 24\n            <br>• 2 × 64 = 128\n            <br>Sum: <span class=\"mono\">128 + 24 + 4 = (156)₁₀</span>.\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "dec2oct",
    "num": 4,
    "title": "العشري إلى الثماني",
    "en": "Decimal → Octal",
    "shortDesc": "القسمة المتتالية على 8 مع تدوين البواقي من أسفل لأعلى، أو التحويل عبر الجسر الثنائي.",
    "shortDescEn": "Successive division by 8 recording remainders bottom-up, or via the fast binary bridge.",
    "quickMethodSummaryEn": "• Division by 8: Divide integer by 8 repeatedly, record remainders, and read bottom-to-top.<br>• Binary Bridge: Convert decimal to binary with weights first, then group every 3 bits.<br>• Solved Example: (91)₁₀ = 91÷8=11 (rem 3) | 11÷8=1 (rem 3) | 1÷8=0 (rem 1) ← (133)₈.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>طريقتان معتمدتان للتحويل</h4>\n        <ul class=\"guide-list\">\n          <li><strong>الطريقة 1 (القسمة المتتالية على 8):</strong>\n            <br>نقسم العدد على 8؛ نسجل الناتج والباقي، ثم نقسم الناتج على 8 مجددًا حتى نصل إلى الناتج 0.\n            <br>نقرأ عمود البواقي <strong>من أسفل إلى أعلى</strong> (الأسفل هو الخانة الأكثر أهمية على اليسار).\n          </li>\n          <li><strong>مثال الشيت الرسمي:</strong> تحويل <span class=\"mono\">(91)₁₀</span> إلى ثماني:\n            <br>• 91 ÷ 8 = 11 والباقي <strong>3</strong> (الآحاد)\n            <br>• 11 ÷ 8 = 1 والباقي <strong>3</strong>\n            <br>• 1 ÷ 8 = 0 والباقي <strong>1</strong> (الخانة الأخيرة)\n            <br>← الناتج بقراءة البواقي من أسفل لأعلى: <span class=\"mono\">(133)₈</span>.\n          </li>\n          <li><strong>الطريقة 2 (الجسر الثنائي السريع):</strong>\n            <br>حوّل العشري إلى ثنائي بالأوزان أولاً، ثم قسّم الناتج لمجموعات من 3 بت من اليمين واقرأ كل مجموعة بـ (4 2 1).\n          </li>\n          <li><strong>الكسور العشرية:</strong> اضرب الكسر في 8 واسحب الجزء الصحيح من أعلى لأسفل (مثلاً: <span class=\"mono\">0.25 × 8 = 2.0 ← .2₈</span>).</li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Two Standard Academic Methods</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Method 1 (Successive Division by 8):</strong>\n            <br>Divide the number by 8. Record the quotient and the remainder, then divide the quotient by 8 again until reaching quotient 0.\n            <br>Read the column of remainders <strong>from bottom to top</strong> (the bottom remainder is the most significant digit MSB on the left).\n          </li>\n          <li><strong>Official Model Example:</strong> Convert <span class=\"mono\">(91)₁₀</span> to Octal:\n            <br>• 91 ÷ 8 = 11, remainder <strong>3</strong> (least significant digit)\n            <br>• 11 ÷ 8 = 1, remainder <strong>3</strong>\n            <br>• 1 ÷ 8 = 0, remainder <strong>1</strong> (most significant digit)\n            <br>← Reading bottom-up gives: <span class=\"mono\">(133)₈</span>.\n          </li>\n          <li><strong>Method 2 (Fast Binary Bridge):</strong>\n            <br>Convert decimal to binary using powers of 2 first, then partition the binary string into groups of 3 bits from right to left and read each with weights (4 2 1).\n          </li>\n          <li><strong>Fractional Part:</strong> Multiply the fraction by 8 and extract the integer part from top to bottom (e.g. <span class=\"mono\">0.25 × 8 = 2.0 → .2₈</span>).</li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "hex2dec",
    "num": 5,
    "title": "السادس عشر إلى العشري",
    "en": "Hexadecimal → Decimal",
    "shortDesc": "ضرب كل خانة في قوى 16 (1، 16، 256) مع تعويض الحروف (A=10 إلى F=15).",
    "shortDescEn": "Multiply each hex symbol by powers of 16 (1, 16, 256...) replacing A–F with values.",
    "quickMethodSummaryEn": "• Positional Powers of 16: Multiply digits by (16⁰=1, 16¹=16, 16²=256...) substituting letters: A=10, B=11, C=12, D=13, E=14, F=15.<br>• Solved Example: (2AB)₁₆ = (11×1) + (10×16) + (2×256) = 11 + 160 + 512 = (683)₁₀.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>قاعدة أوزان قوى الأساس 16</h4>\n        <ul class=\"guide-list\">\n          <li><strong>جدول الحروف الأساسي:</strong>\n            <br><span class=\"mono\">A=10 | B=11 | C=12 | D=13 | E=14 | F=15</span>\n          </li>\n          <li><strong>الأوزان من اليمين لليسار:</strong>\n            <br>• الخانة الأولى: <span class=\"mono\">16⁰ = 1</span>\n            <br>• الخانة الثانية: <span class=\"mono\">16¹ = 16</span>\n            <br>• الخانة الثالثة: <span class=\"mono\">16² = 256</span>\n            <br>• الخانة الرابعة: <span class=\"mono\">16³ = 4096</span>\n          </li>\n          <li><strong>مثال الشيت الرسمي (2AB)₁₆:</strong>\n            <br>• B (11) × 1 = 11\n            <br>• A (10) × 16 = 160\n            <br>• 2 × 256 = 512\n            <br>المجموع: 512 + 160 + 11 = <span class=\"mono\">(683)₁₀</span>.\n          </li>\n          <li><strong>مثال الشيت (E16)₁₆:</strong>\n            <br>• 6 × 1 = 6 | 1 × 16 = 16 | E (14) × 256 = 3584\n            <br>المجموع: 3584 + 16 + 6 = <span class=\"mono\">(3606)₁₀</span>.\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Positional Weights of Base 16</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Symbol Values to Remember:</strong>\n            <br><span class=\"mono\">A = 10, B = 11, C = 12, D = 13, E = 14, F = 15</span>.\n          </li>\n          <li><strong>Weights from Right to Left:</strong>\n            <br>• 1st digit: <span class=\"mono\">16⁰ = 1</span>\n            <br>• 2nd digit: <span class=\"mono\">16¹ = 16</span>\n            <br>• 3rd digit: <span class=\"mono\">16² = 256</span>\n            <br>• 4th digit: <span class=\"mono\">16³ = 4096</span>\n          </li>\n          <li><strong>Official Model Example:</strong> Convert <span class=\"mono\">(2AB)₁₆</span> to Decimal:\n            <br>• B (11) × 1 = 11\n            <br>• A (10) × 16 = 160\n            <br>• 2 × 256 = 512\n            <br>Sum: <span class=\"mono\">512 + 160 + 11 = (683)₁₀</span>.\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "dec2hex",
    "num": 6,
    "title": "العشري إلى السادس عشر",
    "en": "Decimal → Hexadecimal",
    "shortDesc": "القسمة المتتالية على 16 مع تحويل البواقي (10–15) إلى حروف وقراءتها من أسفل لأعلى.",
    "shortDescEn": "Successive division by 16 substituting remainders 10–15 with symbols A–F.",
    "quickMethodSummaryEn": "• Division by 16: Divide integer by 16, record remainders, substitute 10-15 with letters (A-F), and read bottom-to-top.<br>• Letters: 10=A, 11=B, 12=C, 13=D, 14=E, 15=F.<br>• Solved Example: (3606)₁₀ = 3606÷16=225 (rem 6) | 225÷16=14 (rem 14=E) | 14÷16=0 (rem 14=E) ← (E16)₁₆.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>خطوات القسمة على 16 واستبدال الحروف</h4>\n        <ul class=\"guide-list\">\n          <li>اقسم العدد على 16 ودون الناتج والباقي.</li>\n          <li><strong>تحويل البواقي إلى حروف:</strong>\n            <br>إن كان الباقي <span class=\"mono\">10=A | 11=B | 12=C | 13=D | 14=E | 15=F</span>.\n          </li>\n          <li>نقرأ البواقي دائمًا <strong>من أسفل إلى أعلى</strong>.</li>\n          <li><strong>مثال الشيت الرسمي (151)₁₀:</strong>\n            <br>• 151 ÷ 16 = 9 والباقي <strong>7</strong>\n            <br>• 9 ÷ 16 = 0 والباقي <strong>9</strong>\n            <br>← الناتج: <span class=\"mono\">(97)₁₆</span>.\n          </li>\n          <li><strong>مثال الشيت (22)₁₀:</strong>\n            <br>• 22 ÷ 16 = 1 والباقي <strong>6</strong>\n            <br>• 1 ÷ 16 = 0 والباقي <strong>1</strong>\n            <br>← الناتج: <span class=\"mono\">(16)₁₆</span>.\n          </li>\n          <li><strong>مثال البواقي الحرفية (204)₁₀:</strong>\n            <br>• 204 ÷ 16 = 12 والباقي 12 (<span class=\"mono\">C</span>)\n            <br>• 12 ÷ 16 = 0 والباقي 12 (<span class=\"mono\">C</span>)\n            <br>← الناتج: <span class=\"mono\">(CC)₁₆</span>.\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Division by 16 & Letter Substitutions</h4>\n        <ul class=\"guide-list\">\n          <li><strong>The 16 Hexadecimal Symbols:</strong>\n            <br>Digits <span class=\"mono\">0 to 9</span> remain unchanged.\n            <br>Values 10 through 15 are replaced by letters: <span class=\"mono\">10=A, 11=B, 12=C, 13=D, 14=E, 15=F</span>.\n          </li>\n          <li><strong>Successive Division Steps:</strong>\n            <br>1) Divide the decimal integer by 16 and record quotient and remainder.\n            <br>2) If the remainder is between 10 and 15, substitute it with its hex letter.\n            <br>3) Continue dividing quotients by 16 until reaching 0.\n            <br>4) Read remainders <strong>from bottom to top</strong> (bottom remainder is the leftmost MSB).\n          </li>\n          <li><strong>Official Model Example:</strong> Convert <span class=\"mono\">(3606)₁₀</span> to Hexadecimal:\n            <br>• 3606 ÷ 16 = 225, remainder <strong>6</strong>\n            <br>• 225 ÷ 16 = 14, remainder <strong>1</strong>\n            <br>• 14 ÷ 16 = 0, remainder <strong>14 → E</strong>\n            <br>← Reading bottom-up: <span class=\"mono\">(E16)₁₆</span>.\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "oct2bin",
    "num": 7,
    "title": "الثماني إلى الثنائي",
    "en": "Octal → Binary",
    "shortDesc": "فك كل خانة ثمانية بمفردها إلى 3 بت ثنائية باستخدام أوزان 4 2 1.",
    "shortDescEn": "Expand each octal digit (0–7) independently into 3 binary bits (weights 4 2 1).",
    "quickMethodSummaryEn": "• 3-Bit Rule: Decompose every octal digit (0–7) into exactly 3 binary bits with weights (4 2 1).<br>• Caution: Keep leading zeros in inner digits (e.g. 1 → 001, 2 → 010).<br>• Solved Example: (754)₈ → [7=111] [5=101] [4=100] = (111101100)₂.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>القاعدة الذهبية: 3 بت لكل رقم</h4>\n        <ul class=\"guide-list\">\n          <li>كل خانة في النظام الثماني (<span class=\"mono\">0–7</span>) تُفك إلى <strong>3 خانات ثنائية بالضبط</strong> بأوزان: <span class=\"mono\">4 | 2 | 1</span>.</li>\n          <li><strong>انتبه للأصفار على اليسار:</strong> الرقم <span class=\"mono\">1</span> يُكتب <span class=\"mono\">001</span>، والرقم <span class=\"mono\">2</span> يُكتب <span class=\"mono\">010</span>. لا تسقط الأصفار الوسطية!</li>\n          <li><strong>أمثلة الشيت :</strong>\n            <br>• <span class=\"mono\">(14)₈ = 001 100 = (001100)₂</span>\n            <br>• <span class=\"mono\">(32)₈ = 011 010 = (011010)₂</span>\n            <br>• <span class=\"mono\">(77)₈ = 111 111 = (111111)₂</span>\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Golden Rule: 3 Bits Per Octal Digit</h4>\n        <ul class=\"guide-list\">\n          <li>Every octal digit (<span class=\"mono\">0–7</span>) expands into <strong>exactly 3 binary bits</strong> using weights: <span class=\"mono\">4 | 2 | 1</span>.</li>\n          <li><strong>Pay Close Attention to Zeros:</strong> Digit <span class=\"mono\">1</span> must be written as <span class=\"mono\">001</span>, and digit <span class=\"mono\">2</span> as <span class=\"mono\">010</span>. Never drop internal zeros!</li>\n          <li><strong>Official Model Examples:</strong>\n            <br>• <span class=\"mono\">(14)₈ = 001 100 = (001100)₂</span>\n            <br>• <span class=\"mono\">(32)₈ = 011 010 = (011010)₂</span>\n            <br>• <span class=\"mono\">(754)₈ = [111] [101] [100] = (111101100)₂</span>\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "bin2oct",
    "num": 8,
    "title": "الثنائي إلى الثماني",
    "en": "Binary → Octal",
    "shortDesc": "تجميع الخانات الثنائية في مجموعات ثلاثية بدءًا من اليمين مع إكمال الأصفار.",
    "shortDescEn": "Group binary bits into 3-bit triplets starting from right to left.",
    "quickMethodSummaryEn": "• Triplet Grouping: Partition binary string into 3-bit groups from right to left.<br>• Pad leftmost group with zeros if incomplete, then read each group using weights (4 2 1).<br>• Solved Example: (111101100)₂ → [111=7] [101=5] [100=4] = (754)₈.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>خطوات التجميع</h4>\n        <ul class=\"guide-list\">\n          <li><strong>الأعداد الصحيحة:</strong> قسّم السلسلة الثنائية إلى مجموعات من <strong>3 خانات بدءًا من اليمين نحو اليسار</strong>.</li>\n          <li><strong>إكمال الأصفار:</strong> إن بقيت خانة أو خانتان في المجموعة الأخيرة على اليسار، <strong>ضع أصفارًا على يسارها</strong> لتكتمل 3 بت.</li>\n          <li><strong>في الكسور:</strong> التجميع يبدأ <strong>من النقطة نحو اليمين</strong> (وإكمال الأصفار يكون على أقصى اليمين).</li>\n          <li>احسب قيمة كل مجموعة بجمع أوزان الوحايد فوق <span class=\"mono\">4 | 2 | 1</span>.</li>\n          <li><strong>أمثلة الشيت:</strong>\n            <br>• <span class=\"mono\">(11001011)₂ ← [011] [001] [011] = (313)₈</span>\n            <br>• <span class=\"mono\">(1011110)₂ ← [001] [011] [110] = (136)₈</span>\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Grouping into Triplets</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Start Grouping from the Right:</strong> Split the binary integer string into groups of <strong>3 bits from right to left</strong>.</li>\n          <li><strong>Padding with Leading Zeros:</strong> If the leftmost group has fewer than 3 bits, add zeros to its left until it has 3 full bits.</li>\n          <li><strong>Read Each Group:</strong> Calculate the value of each 3-bit group using weights <span class=\"mono\">(4 2 1)</span>.</li>\n          <li><strong>Official Model Examples:</strong>\n            <br>• <span class=\"mono\">(11001011)₂ ← [011=3] [001=1] [011=3] = (313)₈</span>\n            <br>• <span class=\"mono\">(1011110)₂ ← [001=1] [011=3] [110=6] = (136)₈</span>\n            <br>• <span class=\"mono\">(111101100)₂ ← [111=7] [101=5] [100=4] = (754)₈</span>\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "hex2bin",
    "num": 9,
    "title": "السادس عشر إلى الثنائي",
    "en": "Hexadecimal → Binary",
    "shortDesc": "فك كل حرف أو رقم في السادس عشر إلى 4 بت ثنائية باستخدام أوزان 8 4 2 1.",
    "shortDescEn": "Expand each hexadecimal symbol independently into 4 binary bits (weights 8 4 2 1).",
    "quickMethodSummaryEn": "• 4-Bit Rule: Decompose each hex symbol into exactly 4 binary bits using weights (8 4 2 1).<br>• Remember Letters: A=10 (1010), B=11 (1011), C=12 (1100), D=13 (1101), E=14 (1110), F=15 (1111).<br>• Solved Example: (1EC)₁₆ → [1=0001] [E=1110] [C=1100] = (111101100)₂.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>القاعدة الذهبية: 4 بت لكل رمز</h4>\n        <ul class=\"guide-list\">\n          <li>كل رمز في السادس عشر يُفك إلى <strong>4 خانات ثنائية بالضبط</strong> بأوزان: <span class=\"mono\">8 | 4 | 2 | 1</span>.</li>\n          <li><strong>حروف السادس عشر وقيمها:</strong> <span class=\"mono\">A=10 (1010) | B=11 (1011) | C=12 (1100) | D=13 (1101) | E=14 (1110) | F=15 (1111)</span>.</li>\n          <li><strong>أمثلة الشيت:</strong>\n            <br>• <span class=\"mono\">(2AB)₁₆ ← 2=0010 | A=1010 | B=1011 ← (001010101011)₂</span>\n            <br>• <span class=\"mono\">(A5C)₁₆ ← A=1010 | 5=0101 | C=1100 ← (101001011100)₂</span>\n            <br>• <span class=\"mono\">(E16)₁₆ ← E=1110 | 1=0001 | 6=0110 ← (111000010110)₂</span>\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Golden Rule: 4 Bits Per Hex Symbol</h4>\n        <ul class=\"guide-list\">\n          <li>Every hexadecimal symbol expands into <strong>exactly 4 binary bits</strong> using weights: <span class=\"mono\">8 | 4 | 2 | 1</span>.</li>\n          <li><strong>Hex Letters Reference:</strong>\n            <br>• <span class=\"mono\">A (10) = 8 + 2 = 1010</span>\n            <br>• <span class=\"mono\">B (11) = 8 + 2 + 1 = 1011</span>\n            <br>• <span class=\"mono\">C (12) = 8 + 4 = 1100</span>\n            <br>• <span class=\"mono\">D (13) = 8 + 4 + 1 = 1101</span>\n            <br>• <span class=\"mono\">E (14) = 8 + 4 + 2 = 1110</span>\n            <br>• <span class=\"mono\">F (15) = 8 + 4 + 2 + 1 = 1111</span>\n          </li>\n          <li><strong>Official Model Example:</strong> Convert <span class=\"mono\">(1EC)₁₆</span> to Binary:\n            <br>• 1 → 0001\n            <br>• E (14) → 1110\n            <br>• C (12) → 1100\n            <br>← Concatenated Result: <span class=\"mono\">(000111101100)₂ = (111101100)₂</span>.\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "bin2hex",
    "num": 10,
    "title": "الثنائي إلى السادس عشر",
    "en": "Binary → Hexadecimal",
    "shortDesc": "تجميع الخانات الثنائية في مجموعات رباعية من اليمين وتحويل كل مجموعة برمز.",
    "shortDescEn": "Group binary bits into 4-bit quads from right to left, mapping 10–15 to A–F.",
    "quickMethodSummaryEn": "• Quad Grouping: Partition binary string into 4-bit groups from right to left.<br>• Pad leftmost group with zeros if incomplete, then read each quad using weights (8 4 2 1) and map 10-15 to letters (A-F).<br>• Solved Example: (111101100)₂ → [0001=1] [1110=E] [1100=C] = (1EC)₁₆.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>خطوات التجميع الرباعي</h4>\n        <ul class=\"guide-list\">\n          <li>قسّم السلسلة الثنائية لمجموعات من <strong>4 خانات بدءًا من اليمين نحو اليسار</strong>.</li>\n          <li>أكمل المجموعة الأخيرة على اليسار بأصفار لتصبح 4 خانات.</li>\n          <li>اجمع أوزان الـ 1 في كل مجموعة: <span class=\"mono\">8 | 4 | 2 | 1</span>. إن زاد المجموع عن 9 حوّله للحرف المقابل (<span class=\"mono\">10=A</span> حتى <span class=\"mono\">15=F</span>).</li>\n          <li><strong>أمثلة الشيت:</strong>\n            <br>• <span class=\"mono\">(11001011)₂ ← [1100=C] [1011=B] = (CB)₁₆</span>\n            <br>• <span class=\"mono\">(1011110)₂ ← [0101=5] [1110=E] = (5E)₁₆</span>\n            <br>• <span class=\"mono\">(00100111)₂ ← [0010=2] [0111=7] = (27)₁₆</span>\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Grouping into 4-Bit Quads</h4>\n        <ul class=\"guide-list\">\n          <li><strong>Start Grouping from the Right:</strong> Split the binary integer string into groups of <strong>4 bits from right to left</strong>.</li>\n          <li><strong>Padding with Leading Zeros:</strong> If the leftmost group has fewer than 4 bits, add zeros on its left until it has 4 full bits.</li>\n          <li><strong>Calculate and Map:</strong> Read each 4-bit group using weights <span class=\"mono\">(8 4 2 1)</span>. If the value is between 10 and 15, convert it to its hex letter (<span class=\"mono\">10=A</span> through <span class=\"mono\">15=F</span>).</li>\n          <li><strong>Official Model Examples:</strong>\n            <br>• <span class=\"mono\">(11001011)₂ ← [1100=C] [1011=B] = (CB)₁₆</span>\n            <br>• <span class=\"mono\">(1011110)₂ ← [0101=5] [1110=E] = (5E)₁₆</span>\n            <br>• <span class=\"mono\">(00100111)₂ ← [0010=2] [0111=7] = (27)₁₆</span>\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "oct2hex",
    "num": 11,
    "title": "الثماني إلى السادس عشر",
    "en": "Octal → Hexadecimal",
    "shortDesc": "الجسر الثنائي: فك كل خانة ثمانية لـ 3 بت أولًا، ثم تجميع الخانات كل 4 بت من اليمين.",
    "shortDescEn": "Convert octal to binary (3 bits), then regroup into 4 bits for hex.",
    "quickMethodSummaryEn": "• Binary Bridge Station: There is no direct conversion between Octal and Hex.<br>• Step 1: Decompose each octal digit into 3 bits (4 2 1).<br>• Step 2: Regroup the binary bits into 4 bits from right to left (8 4 2 1).<br>• Solved Example: (754)₈ → 111 101 100 → [0001=1] [1110=E] [1100=C] = (1EC)₁₆.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>طريقة الجسر الثنائي (Binary Bridge)</h4>\n        <p style=\"color:var(--text-muted);margin-bottom:8px;\">لا يوجد تحويل مباشر بين الثماني والسادس عشر؛ نستخدم <strong>النظام الثنائي كمحطة وسيطة (جسر)</strong>:</p>\n        <ul class=\"guide-list\">\n          <li><strong>الخطوة 1 (من ثماني لثنائي):</strong> فك كل رقم ثماني إلى <strong>3 بت</strong> (أوزان 4 2 1).</li>\n          <li><strong>الخطوة 2 (من ثنائي لسادس عشر):</strong> قسّم السلسلة الناتجة لمجموعات من <strong>4 بت بدءًا من اليمين</strong>، مع إكمال الأصفار على أقصى اليسار إن لزم.</li>\n          <li><strong>أمثلة الشيت:</strong>\n            <br>• <span class=\"mono\">(754)₈ ← [111][101][100] = 111101100₂ ← [0001=1][1110=E][1100=C] = (1EC)₁₆</span>\n            <br>• <span class=\"mono\">(71)₈ ← [111][001] = 111001₂ ← [0011=3][1001=9] = (39)₁₆</span>\n            <br>• <span class=\"mono\">(550)₈ ← [101][101][000] = 101101000₂ ← [0001=1][0110=6][1000=8] = (168)₁₆</span>\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Binary Bridge Method</h4>\n        <p style=\"color:var(--text-muted);margin-bottom:8px;\">No direct conversion exists between Base 8 and Base 16; we use the <strong>Binary System as an intermediate bridge</strong>:</p>\n        <ul class=\"guide-list\">\n          <li><strong>Step 1 (Octal to Binary):</strong> Decompose each octal digit into <strong>3 binary bits</strong> (weights 4 2 1).</li>\n          <li><strong>Step 2 (Binary to Hexadecimal):</strong> Partition the resulting binary bitstream into groups of <strong>4 bits starting from right to left</strong>, padding the left with zeros if necessary.</li>\n          <li><strong>Official Model Examples:</strong>\n            <br>• <span class=\"mono\">(754)₈ ← [111][101][100] = 111101100₂ ← [0001=1][1110=E][1100=C] = (1EC)₁₆</span>\n            <br>• <span class=\"mono\">(71)₈ ← [111][001] = 111001₂ ← [0011=3][1001=9] = (39)₁₆</span>\n            <br>• <span class=\"mono\">(550)₈ ← [101][101][000] = 101101000₂ ← [0001=1][0110=6][1000=8] = (168)₁₆</span>\n          </li>\n        </ul>\n      </div>\n    "
  },
  {
    "id": "hex2oct",
    "num": 12,
    "title": "السادس عشر إلى الثماني",
    "en": "Hexadecimal → Octal",
    "shortDesc": "الجسر الثنائي: فك كل رمز سادس عشر لـ 4 بت أولًا، ثم تجميع الخانات كل 3 بت من اليمين.",
    "shortDescEn": "Convert hex to binary (4 bits), then regroup into 3 bits for octal.",
    "quickMethodSummaryEn": "• Reverse Binary Bridge: Use the binary system as an intermediate bridge in reverse.<br>• Step 1: Decompose each hex symbol into 4 bits (8 4 2 1).<br>• Step 2: Regroup the binary bits into 3 bits from right to left (4 2 1).<br>• Solved Example: (E16)₁₆ → 1110 0001 0110 → [111=7] [000=0] [010=2] [110=6] = (7026)₈.",
    "guideHtml": "\n      <div class=\"guide-section\">\n        <h4>طريقة الجسر الثنائي (Binary Bridge)</h4>\n        <p style=\"color:var(--text-muted);margin-bottom:8px;\">نستخدم النظام الثنائي كجسر وسيط بالخطوات المعاكسة:</p>\n        <ul class=\"guide-list\">\n          <li><strong>الخطوة 1 (من سادس عشر لثنائي):</strong> فك كل رمز سادس عشر إلى <strong>4 بت</strong> (أوزان 8 4 2 1). تذكر الحروف (A=10 إلى F=15).</li>\n          <li><strong>الخطوة 2 (من ثنائي لثماني):</strong> قسّم السلسلة الناتجة لمجموعات من <strong>3 بت بدءًا من اليمين</strong>، مع إكمال الأصفار على اليسار إن لزم، واقرأ كل مجموعة بأوزان (4 2 1).</li>\n          <li><strong>أمثلة الشيت:</strong>\n            <br>• <span class=\"mono\">(E16)₁₆ ← E=1110 | 1=0001 | 6=0110 ← 111000010110₂ ← [111=7] [000=0] [010=2] [110=6] = (7026)₈</span>\n            <br>• <span class=\"mono\">(2AB)₁₆ ← 2=0010 | A=1010 | B=1011 ← 001010101011₂ ← [001=1] [010=2] [101=5] [011=3] = (1253)₈</span>\n            <br>• <span class=\"mono\">(CEF)₁₆ ← C=1100 | E=1110 | F=1111 ← 110011101111₂ ← [110=6] [011=3] [101=5] [111=7] = (6357)₈</span>\n          </li>\n        </ul>\n        \n      </div>\n    ",
    "guideHtmlEn": "\n      <div class=\"guide-section\">\n        <h4>Reverse Binary Bridge Method</h4>\n        <p style=\"color:var(--text-muted);margin-bottom:8px;\">We use the binary system as an intermediate bridge in reverse:</p>\n        <ul class=\"guide-list\">\n          <li><strong>Step 1 (Hexadecimal to Binary):</strong> Decompose each hex symbol into <strong>4 binary bits</strong> (weights 8 4 2 1). Remember letters (A=10 to F=15).</li>\n          <li><strong>Step 2 (Binary to Octal):</strong> Partition the resulting binary bitstream into groups of <strong>3 bits starting from right to left</strong>, padding the left with zeros if necessary, and read each group with weights (4 2 1).</li>\n          <li><strong>Official Model Examples:</strong>\n            <br>• <span class=\"mono\">(E16)₁₆ ← E=1110 | 1=0001 | 6=0110 ← 111000010110₂ ← [111=7] [000=0] [010=2] [110=6] = (7026)₈</span>\n            <br>• <span class=\"mono\">(2AB)₁₆ ← 2=0010 | A=1010 | B=1011 ← 001010101011₂ ← [001=1] [010=2] [101=5] [011=3] = (1253)₈</span>\n            <br>• <span class=\"mono\">(CEF)₁₆ ← C=1100 | E=1110 | F=1111 ← 110011101111₂ ← [110=6] [011=3] [101=5] [111=7] = (6357)₈</span>\n          </li>\n        </ul>\n      </div>\n    "
  }
];

    // Assign category and sheetSecNum to each stage for robust multi-category rendering
    STAGES.forEach(s => {
      if (!s.category) {
        s.category = s.num <= 6 ? 'dec' : (s.num <= 10 ? 'bin' : 'bridge');
      }
      if (!s.sheetSecNum) {
        s.sheetSecNum = s.num;
      }
    });

    const TUTORIAL_SHEET_SECTIONS = [
  {
    "num": 1,
    "title": "1. من عشري إلى ثنائي (Decimal → Binary)",
    "titleEn": "1. Decimal → Binary Conversion",
    "desc": "تحويل الأعداد الصحيحة والكسور بالضرب المتتالي في 2",
    "descEn": "Converting integers via binary weights or division by 2, and fractions via successive multiplication by 2",
    "samples": [
      "150",
      "12.25",
      "26.2",
      "675",
      "34.625"
    ],
    "stageId": "dec2bin"
  },
  {
    "num": 2,
    "title": "2. من ثنائي إلى عشري (Binary → Decimal)",
    "titleEn": "2. Binary → Decimal Conversion",
    "desc": "حساب مجموع قوى 2 للأعداد الصحيحة والقوى السالبة للكسور",
    "descEn": "Summing active powers of 2 for integers and negative fractional powers (0.5, 0.25, 0.125)",
    "samples": [
      "11111111",
      "10101010",
      "110000111",
      "1100110.1110",
      "110011"
    ],
    "stageId": "bin2dec"
  },
  {
    "num": 3,
    "title": "3. من ثماني إلى عشري (Octal → Decimal)",
    "titleEn": "3. Octal → Decimal Conversion",
    "desc": "الضرب في قوى الأساس 8 (8⁰=1، 8¹=8، 8²=64)",
    "descEn": "Multiplying digits by powers of 8 (8⁰=1, 8¹=8, 8²=64) and negative powers for fractions",
    "samples": [
      "234",
      "25"
    ],
    "stageId": "oct2dec"
  },
  {
    "num": 4,
    "title": "4. من عشري إلى ثماني (Decimal → Octal)",
    "titleEn": "4. Decimal → Octal Conversion",
    "desc": "القسمة المتتالية على 8 مع تدوين البواقي أو عبر الجسر الثنائي",
    "descEn": "Successive division by 8 reading remainders bottom-up, or via the intermediate binary bridge",
    "samples": [
      "91",
      "15",
      "20"
    ],
    "stageId": "dec2oct"
  },
  {
    "num": 5,
    "title": "5. من سادس عشر إلى عشري (Hex → Decimal)",
    "titleEn": "5. Hexadecimal → Decimal Conversion",
    "desc": "الضرب في قوى 16 (16⁰=1، 16¹=16، 16²=256) مع التعويض عن الحروف A-F",
    "descEn": "Multiplying symbols by powers of 16 with letters A–F (A=10 through F=15)",
    "samples": [
      "2AB",
      "16",
      "1A",
      "22",
      "3F",
      "CC",
      "97"
    ],
    "stageId": "hex2dec"
  },
  {
    "num": 6,
    "title": "6. من عشري إلى سادس عشر (Decimal → Hex)",
    "titleEn": "6. Decimal → Hexadecimal Conversion",
    "desc": "القسمة المتتالية على 16 وتحويل البواقي من 10-15 إلى رموز A-F",
    "descEn": "Successive division by 16 and converting remainders 10–15 into symbols A–F",
    "samples": [
      "91",
      "15",
      "20"
    ],
    "stageId": "dec2hex"
  },
  {
    "num": 7,
    "title": "7. من سادس عشر إلى ثنائي (Hex → Binary)",
    "titleEn": "7. Hexadecimal → Binary Conversion",
    "desc": "فك كل رمز سادس عشر إلى 4 بت ثنائية مستقلة (أوزان 8 4 2 1)",
    "descEn": "Expanding each hexadecimal symbol into a 4-bit binary nibble (weights 8 4 2 1)",
    "samples": [
      "1E0D",
      "1A",
      "22",
      "3F",
      "CC",
      "16",
      "97"
    ],
    "stageId": "hex2bin"
  },
  {
    "num": 8,
    "title": "8. من ثنائي إلى سادس عشر (Binary → Hex)",
    "titleEn": "8. Binary → Hexadecimal Conversion",
    "desc": "تجميع الخانات من اليمين في مجموعات رباعية (4 بت) مع إكمال الأصفار يساراً",
    "descEn": "Grouping binary bits into 4-bit nibbles from right to left with leading zeros padded on the left",
    "samples": [
      "11001011",
      "1011110",
      "00100111"
    ],
    "stageId": "bin2hex"
  },
  {
    "num": 9,
    "title": "9. من ثماني إلى ثنائي (Octal → Binary)",
    "titleEn": "9. Octal → Binary Conversion",
    "desc": "فك كل رقم ثماني إلى 3 بت ثنائية بأوزان (4 2 1)",
    "descEn": "Expanding each octal digit into a 3-bit binary triplet (weights 4 2 1)",
    "samples": [
      "754",
      "25",
      "14",
      "32",
      "71",
      "43",
      "56"
    ],
    "stageId": "oct2bin"
  },
  {
    "num": 10,
    "title": "10. من ثنائي إلى ثماني (Binary → Octal)",
    "titleEn": "10. Binary → Octal Conversion",
    "desc": "تجميع الخانات من اليمين في مجموعات ثلاثية (3 بت) وقراءتها بأوزان 4 2 1",
    "descEn": "Grouping binary bits into 3-bit triplets from right to left with weights (4 2 1)",
    "samples": [
      "111101",
      "1011110",
      "11001011"
    ],
    "stageId": "bin2oct"
  },
  {
    "num": 11,
    "title": "11. من سادس عشر إلى ثماني (الجسر الثنائي)",
    "titleEn": "11. Hexadecimal → Octal (Binary Bridge)",
    "desc": "محطة ثنائية وسيطة: فك رباعيات (4 بت) ثم إعادة التجميع ثلاثيات (3 بت)",
    "descEn": "Intermediate binary bridge: expand into 4-bit nibbles, then regroup into 3-bit triplets",
    "samples": [
      "E16",
      "2AB",
      "CEF"
    ],
    "stageId": "hex2oct"
  },
  {
    "num": 12,
    "title": "12. من ثماني إلى سادس عشر (الجسر الثنائي)",
    "titleEn": "12. Octal → Hexadecimal (Binary Bridge)",
    "desc": "محطة ثنائية وسيطة: فك ثلاثيات (3 بت) ثم إعادة التجميع رباعيات (4 بت)",
    "descEn": "Intermediate binary bridge: expand into 3-bit triplets, then regroup into 4-bit nibbles",
    "samples": [
      "754",
      "71",
      "550"
    ],
    "stageId": "oct2hex"
  },
  {
    "num": 13,
    "title": "13. أسئلة الإكمال والمفاهيم ومجالات القيم",
    "titleEn": "13. Theoretical Concepts, Encoding & Range Problems",
    "desc": "تمثيل الحروف، حساب عدد البتات لـ 0-9999، ومجالات القيم (2ⁿ, 10ⁿ, 16ⁿ, 8ⁿ)",
    "descEn": "Character encoding (ASCII), bit calculation for 0–9999, SKU codes, and value ranges (2ⁿ, 10ⁿ, 16ⁿ, 8ⁿ)",
    "samples": [
      "C=1100",
      "CC=204",
      "0:9999 → 14 bit",
      "2ⁿ, 10ⁿ, 16ⁿ, 8ⁿ"
    ],
    "stageId": "concepts"
  }
];

    const TUTORIAL_SHEET_QUESTIONS = [
  {
    "sheetId": "s1_q1_150",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 1: من عشري لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_dec",
    "bitCount": 8,
    "targetNum": 150,
    "showWeights": true,
    "showSumHint": true,
    "prompt": "حوّل العدد العشري <strong>(150)₁₀</strong> إلى ثنائي بطريقة التنوير (أوزان قوى 2):",
    "displayHtml": "<span class=\"big-number\">150<sub>10</sub> → (?)<sub>2</sub></span>",
    "expected": "10010110",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (طريقة التنوير بأوزان قوى 2):</strong><br>\n      أوزان قوى 2 للـ 8 بت: <span class=\"mono\">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span><br>\n      • 150 ≥ 128 ← ننوّر <strong>128</strong> (يتبقى 150 - 128 = 22)<br>\n      • 22 < 64 و 22 < 32 ← نضع <strong>0</strong> و <strong>0</strong><br>\n      • 22 ≥ 16 ← ننوّر <strong>16</strong> (يتبقى 22 - 16 = 6)<br>\n      • 6 < 8 ← نضع <strong>0</strong><br>\n      • 6 ≥ 4 ← ننوّر <strong>4</strong> (يتبقى 6 - 4 = 2)<br>\n      • 2 ≥ 2 ← ننوّر <strong>2</strong> (يتبقى 0)<br>\n      • نضع <strong>0</strong> تحت الـ 1.<br>\n      الناتج: <span class=\"mono\">(150)₁₀ = (10010110)₂</span>.\n    ",
    "skillLabel": "شيت 1: تحويل 150 إلى ثنائي"
  },
  {
    "sheetId": "s1_q2_12_25",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 1: من عشري لثنائي",
    "difficulty": "sheet",
    "isFraction": true,
    "type": "typing",
    "keypad": [
      "0",
      "1",
      ".",
      " "
    ],
    "placeholder": "مثال: 1100.01",
    "prompt": "حوّل العدد العشري الكسري <strong>(12.25)₁₀</strong> إلى ثنائي:",
    "displayHtml": "<span class=\"big-number\">12.25<sub>10</sub> → (?)<sub>2</sub></span>",
    "expected": "1100.01",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (فصل الصحيح عن الكسر):</strong><br>\n      1) <strong>الجزء الصحيح (12):</strong> بالأوزان 8 + 4 = 12 ← <span class=\"mono\">1100</span>.<br>\n      2) <strong>الجزء الكسري (0.25):</strong> الضرب المتتالي في 2 وقراءة الناتج من أعلى لأسفل:<br>\n      • <span class=\"mono\">0.25 × 2 = 0.50</span> ← نأخذ <strong>0</strong><br>\n      • <span class=\"mono\">0.50 × 2 = 1.00</span> ← نأخذ <strong>1</strong> (انتهى الكسر)<br>\n      الكسر الثنائي: <span class=\"mono\">.01</span><br>\n      الناتج النهائي: <span class=\"mono\">(12.25)₁₀ = (1100.01)₂</span>.\n    ",
    "skillLabel": "شيت 1: تحويل 12.25 إلى ثنائي"
  },
  {
    "sheetId": "s1_q3_26_2",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 1: من عشري لثنائي",
    "difficulty": "sheet",
    "isFraction": true,
    "type": "typing",
    "keypad": [
      "0",
      "1",
      ".",
      " "
    ],
    "placeholder": "مثال: 11010.0011",
    "prompt": "حوّل العدد العشري الكسري <strong>(26.2)₁₀</strong> إلى ثنائي (اكتب لأول 4 خانات بعد العلامة):",
    "displayHtml": "<span class=\"big-number\">26.2<sub>10</sub> → (?)<sub>2</sub></span>",
    "expected": "11010.0011",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات لشيت الكلية:</strong><br>\n      1) <strong>الصحيح (26):</strong> بالأوزان: 16 + 8 + 2 = 26 ← <span class=\"mono\">11010</span>.<br>\n      2) <strong>الكسر (0.2):</strong> نضرب في 2 مع أخذ الرقم الصحيح من أعلى لأسفل:<br>\n      • <span class=\"mono\">0.2 × 2 = 0.4</span> ← نأخذ <strong>0</strong><br>\n      • <span class=\"mono\">0.4 × 2 = 0.8</span> ← نأخذ <strong>0</strong><br>\n      • <span class=\"mono\">0.8 × 2 = 1.6</span> ← نأخذ <strong>1</strong> (يتبقى 0.6)<br>\n      • <span class=\"mono\">0.6 × 2 = 1.2</span> ← نأخذ <strong>1</strong> (يتبقى 0.2 دوري)<br>\n      الكسر الناتج لأول 4 خانات: <span class=\"mono\">.0011</span><br>\n      الناتج كما في الشيت: <span class=\"mono\">(26.2)₁₀ = (11010.0011)₂</span>.\n    ",
    "skillLabel": "شيت 1: تحويل 26.2 إلى ثنائي"
  },
  {
    "sheetId": "s1_q4_675",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 1: من عشري لثنائي",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      " "
    ],
    "placeholder": "مثال: 1010100011",
    "prompt": "حوّل العدد العشري الكبير <strong>(675)₁₀</strong> إلى ثنائي بأوزان قوى 2:",
    "displayHtml": "<span class=\"big-number\">675<sub>10</sub> → (?)<sub>2</sub></span>",
    "expected": "1010100011",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (التفكيك بأوزان قوى 2):</strong><br>\n      أكبر قوة للعدد 2 أصغر من 675 هي 512:<br>\n      • 675 ≥ 512 ← نأخذ <strong>512</strong> (يتبقى 163)<br>\n      • 163 < 256 ← نضع <strong>0</strong><br>\n      • 163 ≥ 128 ← نأخذ <strong>128</strong> (يتبقى 35)<br>\n      • 35 < 64 ← نضع <strong>0</strong><br>\n      • 35 ≥ 32 ← نأخذ <strong>32</strong> (يتبقى 3)<br>\n      • 3 < 16 ، 3 < 8 ، 3 < 4 ← أصفار <span class=\"mono\">000</span><br>\n      • 3 ≥ 2 ← نأخذ <strong>2</strong> (يتبقى 1)<br>\n      • 1 ≥ 1 ← نأخذ <strong>1</strong><br>\n      الناتج: <span class=\"mono\">(675)₁₀ = (1010100011)₂</span>.\n    ",
    "skillLabel": "شيت 1: تحويل 675 إلى ثنائي"
  },
  {
    "sheetId": "s1_q5_34_625",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 1: من عشري لثنائي",
    "difficulty": "sheet",
    "isFraction": true,
    "type": "typing",
    "keypad": [
      "0",
      "1",
      ".",
      " "
    ],
    "placeholder": "مثال: 100010.101",
    "prompt": "حوّل العدد العشري الكسري <strong>(34.625)₁₀</strong> إلى ثنائي:",
    "displayHtml": "<span class=\"big-number\">34.625<sub>10</sub> → (?)<sub>2</sub></span>",
    "expected": "100010.101",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      1) الصحيح (34): 32 + 2 ← <span class=\"mono\">100010</span>.<br>\n      2) الكسر (0.625): نضرب في 2 من أعلى لأسفل:<br>\n      • <span class=\"mono\">0.625 × 2 = 1.25</span> ← نأخذ <strong>1</strong><br>\n      • <span class=\"mono\">0.250 × 2 = 0.50</span> ← نأخذ <strong>0</strong><br>\n      • <span class=\"mono\">0.500 × 2 = 1.00</span> ← نأخذ <strong>1</strong> (انتهى)<br>\n      (أو بالأوزان السالبة: 0.5 + 0.125 = 0.625 ← <span class=\"mono\">.101</span>)<br>\n      الناتج النهائي: <span class=\"mono\">(34.625)₁₀ = (100010.101)₂</span>.\n    ",
    "skillLabel": "شيت 1: تحويل 34.625 إلى ثنائي"
  },
  {
    "sheetId": "s2_q1_255",
    "secNum": 2,
    "stageId": "bin2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 2: من ثنائي لعشري",
    "difficulty": "sheet",
    "type": "highlight_sum",
    "binStr": "11111111",
    "prompt": "حوّل الرقم الثنائي <strong>(11111111)₂</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">11111111<sub>2</sub> → (?)<sub>10</sub></span>",
    "expected": "255",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      كل الخانات الـ 8 منوّرة (1):<br>\n      <span class=\"mono\">128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255</span><br>\n      <em>(قاعدة شيت الكلية: 2ⁿ - 1 حيث n=8 بت ← 2⁸ - 1 = 256 - 1 = 255)</em>.<br>\n      الناتج: <span class=\"mono\">(255)₁₀</span>.\n    ",
    "skillLabel": "شيت 2: تحويل 11111111 لعشري"
  },
  {
    "sheetId": "s2_q2_170",
    "secNum": 2,
    "stageId": "bin2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 2: من ثنائي لعشري",
    "difficulty": "sheet",
    "type": "highlight_sum",
    "binStr": "10101010",
    "prompt": "حوّل الرقم الثنائي <strong>(10101010)₂</strong> إلى عشري بجمع أوزان الخانات:",
    "displayHtml": "<span class=\"big-number\">10101010<sub>2</sub> → (?)<sub>10</sub></span>",
    "expected": "170",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      نجمع أوزان قوى 2 للوحايد فقط:<br>\n      <span class=\"mono\">128 + 32 + 8 + 2 = 170</span>.<br>\n      الناتج: <span class=\"mono\">(170)₁₀</span>.\n    ",
    "skillLabel": "شيت 2: تحويل 10101010 لعشري"
  },
  {
    "sheetId": "s2_q3_391",
    "secNum": 2,
    "stageId": "bin2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 2: من ثنائي لعشري",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 391",
    "prompt": "احسب القيمة العشرية للرقم الثنائي <strong>(110000111)₂</strong>:",
    "displayHtml": "<span class=\"big-number\">110000111<sub>2</sub> → (?)<sub>10</sub></span>",
    "expected": "391",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      الأوزان فوق الوحايد من اليمين (2⁰ إلى 2⁸):<br>\n      • 2⁸ = 256<br>\n      • 2⁷ = 128<br>\n      • 2² = 4<br>\n      • 2¹ = 2<br>\n      • 2⁰ = 1<br>\n      المجموع: <span class=\"mono\">256 + 128 + 4 + 2 + 1 = 391</span>.<br>\n      الناتج: <span class=\"mono\">(391)₁₀</span>.\n    ",
    "skillLabel": "شيت 2: تحويل 110000111 لعشري"
  },
  {
    "sheetId": "s2_q4_102_875",
    "secNum": 2,
    "stageId": "bin2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 2: من ثنائي لعشري",
    "difficulty": "sheet",
    "isFraction": true,
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "."
    ],
    "placeholder": "مثال: 102.875",
    "prompt": "احسب القيمة العشرية للرقم الثنائي الكسري <strong>(1100110.1110)₂</strong>:",
    "displayHtml": "<span class=\"big-number\">1100110.1110<sub>2</sub> → (?)<sub>10</sub></span>",
    "expected": "102.875",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      1) <strong>الجزء الصحيح (1100110):</strong> 64 + 32 + 4 + 2 = <strong>102</strong>.<br>\n      2) <strong>الجزء الكسري (.1110):</strong> نجمع القوى السالبة للعدد 2 بعد العلامة:<br>\n      • أول خانة: 1 × 2⁻¹ = 0.5<br>\n      • ثاني خانة: 1 × 2⁻² = 0.25<br>\n      • ثالث خانة: 1 × 2⁻³ = 0.125<br>\n      • رابع خانة: 0 × 2⁻⁴ = 0<br>\n      مجموع الكسر: <span class=\"mono\">0.5 + 0.25 + 0.125 = 0.875</span>.<br>\n      الناتج النهائي: <span class=\"mono\">(102.875)₁₀</span>.\n    ",
    "skillLabel": "شيت 2: تحويل 1100110.1110 لعشري"
  },
  {
    "sheetId": "s2_q5_51",
    "secNum": 2,
    "stageId": "bin2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 2: من ثنائي لعشري",
    "difficulty": "sheet",
    "type": "highlight_sum",
    "binStr": "110011",
    "prompt": "حوّل الرقم الثنائي <strong>(110011)₂</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">110011<sub>2</sub> → (?)<sub>10</sub></span>",
    "expected": "51",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      أوزان الخانات من اليمين (1، 2، 4، 8، 16، 32):<br>\n      نجمع أوزان الوحايد: <span class=\"mono\">32 + 16 + 2 + 1 = 51</span>.<br>\n      الناتج: <span class=\"mono\">(51)₁₀</span>.\n    ",
    "skillLabel": "شيت 2: تحويل 110011 لعشري"
  },
  {
    "sheetId": "s3_q1_234",
    "secNum": 3,
    "stageId": "oct2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 3: من ثماني لعشري",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 156",
    "prompt": "حوّل العدد الثماني <strong>(234)₈</strong> إلى عشري بالضرب في قوى الأساس 8:",
    "displayHtml": "<span class=\"big-number\">234<sub>8</sub> → (?)<sub>10</sub></span>",
    "expected": "156",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الضرب في قوى الأساس 8):</strong><br>\n      أوزان الخانات من اليمين: 8⁰ = 1 ، 8¹ = 8 ، 8² = 64<br>\n      • الخانة 4: 4 × 1 = 4<br>\n      • الخانة 3: 3 × 8 = 24<br>\n      • الخانة 2: 2 × 64 = 128<br>\n      المجموع: <span class=\"mono\">128 + 24 + 4 = 156</span>.<br>\n      الناتج: <span class=\"mono\">(234)₈ = (156)₁₀</span>.\n    ",
    "skillLabel": "شيت 3: تحويل 234 الثماني لعشري"
  },
  {
    "sheetId": "s3_q2_25",
    "secNum": 3,
    "stageId": "oct2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 3: من ثماني لعشري",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 21",
    "prompt": "حوّل العدد الثماني <strong>(25)₈</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">25<sub>8</sub> → (?)<sub>10</sub></span>",
    "expected": "21",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      الأوزان من اليمين (1 ، 8):<br>\n      • 5 × 8⁰ = 5 × 1 = 5<br>\n      • 2 × 8¹ = 2 × 8 = 16<br>\n      المجموع: <span class=\"mono\">16 + 5 = 21</span>.<br>\n      الناتج: <span class=\"mono\">(25)₈ = (21)₁₀</span>.\n    ",
    "skillLabel": "شيت 3: تحويل 25 الثماني لعشري"
  },
  {
    "sheetId": "s4_q1_91",
    "secNum": 4,
    "stageId": "dec2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 4: من عشري لثماني",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "placeholder": "مثال: 133",
    "prompt": "حوّل العدد العشري <strong>(91)₁₀</strong> إلى ثماني (بالقسمة على 8 أو عبر الجسر الثنائي):",
    "displayHtml": "<span class=\"big-number\">91<sub>10</sub> → (?)<sub>8</sub></span>",
    "expected": "133",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (القسمة المتتالية على 8 مع تدوين البواقي):</strong><br>\n      • <span class=\"mono\">91 ÷ 8 = 11</span> والباقي <strong>3</strong> (خانة الآحاد الأولى)<br>\n      • <span class=\"mono\">11 ÷ 8 = 1</span> والباقي <strong>3</strong><br>\n      • <span class=\"mono\">1 ÷ 8 = 0</span> والباقي <strong>1</strong><br>\n      نقرأ البواقي من أسفل إلى أعلى (من اليسار لليمين): <span class=\"mono\">(133)₈</span>.<br>\n      <em>طريقة بديلة عبر الجسر الثنائي: 91 = (1011011)₂ ← تقسيم ثلاثيات [001] [011] [011] = (133)₈</em>.\n    ",
    "skillLabel": "شيت 4: تحويل 91 لثماني"
  },
  {
    "sheetId": "s4_q2_15",
    "secNum": 4,
    "stageId": "dec2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 4: من عشري لثماني",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "placeholder": "مثال: 17",
    "prompt": "حوّل العدد العشري <strong>(15)₁₀</strong> إلى ثماني:",
    "displayHtml": "<span class=\"big-number\">15<sub>10</sub> → (?)<sub>8</sub></span>",
    "expected": "17",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 15 ÷ 8 = 1 والباقي <strong>7</strong><br>\n      • 1 ÷ 8 = 0 والباقي <strong>1</strong><br>\n      نقرأ من أسفل لأعلى: <span class=\"mono\">(17)₈</span>.\n    ",
    "skillLabel": "شيت 4: تحويل 15 لثماني"
  },
  {
    "sheetId": "s4_q3_20",
    "secNum": 4,
    "stageId": "dec2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 4: من عشري لثماني",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "placeholder": "مثال: 24",
    "prompt": "حوّل العدد العشري <strong>(20)₁₀</strong> إلى ثماني:",
    "displayHtml": "<span class=\"big-number\">20<sub>10</sub> → (?)<sub>8</sub></span>",
    "expected": "24",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 20 ÷ 8 = 2 والباقي <strong>4</strong><br>\n      • 2 ÷ 8 = 0 والباقي <strong>2</strong><br>\n      الناتج: <span class=\"mono\">(24)₈</span>.\n    ",
    "skillLabel": "شيت 4: تحويل 20 لثماني"
  },
  {
    "sheetId": "s5_q1_E16",
    "secNum": 5,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 5: من سادس عشر لعشري",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 3606",
    "prompt": "حوّل العدد السادس عشر <strong>(E16)₁₆</strong> إلى عشري بالضرب في قوى الأساس 16:",
    "displayHtml": "<span class=\"big-number\">E16<sub>16</sub> → (?)<sub>10</sub></span>",
    "expected": "3606",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الضرب في قوى الأساس 16):</strong><br>\n      الأوزان من اليمين: 16⁰ = 1 ، 16¹ = 16 ، 16² = 256<br>\n      تذكر أن الحرف E قيمته 14:<br>\n      • 6 × 1 = 6<br>\n      • 1 × 16 = 16<br>\n      • E(14) × 256 = 3584<br>\n      المجموع: <span class=\"mono\">3584 + 16 + 6 = 3606</span>.<br>\n      الناتج: <span class=\"mono\">(E16)₁₆ = (3606)₁₀</span>.\n    ",
    "skillLabel": "شيت 5: تحويل E16 لعشري"
  },
  {
    "sheetId": "s5_q2_389",
    "secNum": 5,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 5: من سادس عشر لعشري",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 905",
    "prompt": "حوّل العدد السادس عشر <strong>(389)₁₆</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">389<sub>16</sub> → (?)<sub>10</sub></span>",
    "expected": "905",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      الأوزان: 1 ، 16 ، 256<br>\n      • 9 × 1 = 9<br>\n      • 8 × 16 = 128<br>\n      • 3 × 256 = 768<br>\n      المجموع: <span class=\"mono\">768 + 128 + 9 = 905</span>.<br>\n      الناتج: <span class=\"mono\">(389)₁₆ = (905)₁₀</span>.\n    ",
    "skillLabel": "شيت 5: تحويل 389 لعشري"
  },
  {
    "sheetId": "s5_q3_2AB",
    "secNum": 5,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 5: من سادس عشر لعشري",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 683",
    "prompt": "حوّل العدد السادس عشر <strong>(2AB)₁₆</strong> إلى عشري (تذكر: A=10, B=11):",
    "displayHtml": "<span class=\"big-number\">2AB<sub>16</sub> → (?)<sub>10</sub></span>",
    "expected": "683",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      نعوض عن الحروف: A = 10 ، B = 11<br>\n      • B(11) × 1 = 11<br>\n      • A(10) × 16 = 160<br>\n      • 2 × 256 = 512<br>\n      المجموع: <span class=\"mono\">512 + 160 + 11 = 683</span>.<br>\n      الناتج: <span class=\"mono\">(2AB)₁₆ = (683)₁₀</span>.\n    ",
    "skillLabel": "شيت 5: تحويل 2AB لعشري"
  },
  {
    "sheetId": "s6_q1_22",
    "secNum": 6,
    "stageId": "dec2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 6: من عشري لسادس عشر",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "placeholder": "مثال: 16",
    "prompt": "حوّل العدد العشري <strong>(22)₁₀</strong> إلى سادس عشر:",
    "displayHtml": "<span class=\"big-number\">22<sub>10</sub> → (?)<sub>16</sub></span>",
    "expected": "16",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (القسمة على 16):</strong><br>\n      • 22 ÷ 16 = 1 والباقي <strong>6</strong><br>\n      • 1 ÷ 16 = 0 والباقي <strong>1</strong><br>\n      نقرأ من أسفل لأعلى: <span class=\"mono\">(16)₁₆</span>.\n    ",
    "skillLabel": "شيت 6: تحويل 22 لسادس عشر"
  },
  {
    "sheetId": "s6_q2_151",
    "secNum": 6,
    "stageId": "dec2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 6: من عشري لسادس عشر",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "placeholder": "مثال: 97",
    "prompt": "حوّل العدد العشري <strong>(151)₁₀</strong> إلى سادس عشر:",
    "displayHtml": "<span class=\"big-number\">151<sub>10</sub> → (?)<sub>16</sub></span>",
    "expected": "97",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 151 ÷ 16 = 9 والباقي <strong>7</strong> (لأن 9 × 16 = 144)<br>\n      • 9 ÷ 16 = 0 والباقي <strong>9</strong><br>\n      نقرأ من أسفل لأعلى: <span class=\"mono\">(97)₁₆</span>.\n    ",
    "skillLabel": "شيت 6: تحويل 151 لسادس عشر"
  },
  {
    "sheetId": "s6_q3_10",
    "secNum": 6,
    "stageId": "dec2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 6: من عشري لسادس عشر",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "0",
      "1"
    ],
    "placeholder": "مثال: A",
    "prompt": "حوّل العدد العشري <strong>(10)₁₀</strong> إلى سادس عشر:",
    "displayHtml": "<span class=\"big-number\">10<sub>10</sub> → (?)<sub>16</sub></span>",
    "expected": "A",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      في النظام السادس عشر، الأعداد من 10 إلى 15 تُمثّل برموز حرفية:<br>\n      10=A ، 11=B ، 12=C ، 13=D ، 14=E ، 15=F.<br>\n      إذن (10)₁₀ = <span class=\"mono\">(A)₁₆</span>.\n    ",
    "skillLabel": "شيت 6: تحويل 10 لسادس عشر"
  },
  {
    "sheetId": "s7_q1_2AB",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 7: من سادس عشر لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 4,
    "symbols": [
      "2",
      "A",
      "B"
    ],
    "weights": [
      8,
      4,
      2,
      1
    ],
    "prompt": "فك كل رمز سادس عشر في <strong>(2AB)₁₆</strong> إلى 4 خانات ثنائية كاملة (أوزان 8 4 2 1):",
    "displayHtml": "<span class=\"big-number\">2AB<sub>16</sub> → (?)<sub>2</sub></span>",
    "expected": "001010101011",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (فك كل رمز لـ 4 خانات ثنائية بأوزان 8 4 2 1):</strong><br>\n      • 2 = 0010<br>\n      • A (10) = 8 + 2 = 1010<br>\n      • B (11) = 8 + 2 + 1 = 1011<br>\n      الناتج: <span class=\"mono\">[0010] [1010] [1011] = (1010101011)₂</span>.\n    ",
    "skillLabel": "شيت 7: تحويل 2AB لثنائي"
  },
  {
    "sheetId": "s7_q2_A5C",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 7: من سادس عشر لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 4,
    "symbols": [
      "A",
      "5",
      "C"
    ],
    "weights": [
      8,
      4,
      2,
      1
    ],
    "prompt": "فك كل رمز في <strong>(A5C)₁₆</strong> إلى 4 خانات ثنائية:",
    "displayHtml": "<span class=\"big-number\">A5C<sub>16</sub> → (?)<sub>2</sub></span>",
    "expected": "101001011100",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • A (10) = 1010<br>\n      • 5 = 0101<br>\n      • C (12) = 8 + 4 = 1100<br>\n      الناتج: <span class=\"mono\">(101001011100)₂</span>.\n    ",
    "skillLabel": "شيت 7: تحويل A5C لثنائي"
  },
  {
    "sheetId": "s7_q3_E16",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 7: من سادس عشر لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 4,
    "symbols": [
      "E",
      "1",
      "6"
    ],
    "weights": [
      8,
      4,
      2,
      1
    ],
    "prompt": "فك رموز <strong>(E16)₁₆</strong> إلى ثنائي (احذر: الرمز 1 يُكتب في 4 خانات كاملة 0001):",
    "displayHtml": "<span class=\"big-number\">E16<sub>16</sub> → (?)<sub>2</sub></span>",
    "expected": "111000010110",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (تنبيه قاعدة الأصفار اليسارية داخل الرمز):</strong><br>\n      • E (14) = 8 + 4 + 2 = 1110<br>\n      • 1 = <strong>0001</strong> (إلزامية تمثيل 4 خانات كاملة)<br>\n      • 6 = 4 + 2 = 0110<br>\n      الناتج: <span class=\"mono\">(111000010110)₂</span>.\n    ",
    "skillLabel": "شيت 7: تحويل E16 لثنائي"
  },
  {
    "sheetId": "s8_q1_11001011",
    "secNum": 8,
    "stageId": "bin2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 8: من ثنائي لسادس عشر",
    "difficulty": "sheet",
    "type": "grouping",
    "binStr": "11001011",
    "groupSize": 4,
    "weightsLabel": "8 4 2 1",
    "prompt": "قسّم الرقم الثنائي <strong>(11001011)₂</strong> من اليمين لرباعيات واحسب رمز كل رباعية بالسادس عشر:",
    "displayHtml": "<span class=\"big-number\">11001011<sub>2</sub> → (?)<sub>16</sub></span>",
    "expected": "CB",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      تقسيم رباعيات من اليمين بأوزان (8 4 2 1):<br>\n      • <span class=\"mono\">[1100]</span> = 8 + 4 = 12 ← <strong>C</strong><br>\n      • <span class=\"mono\">[1011]</span> = 8 + 2 + 1 = 11 ← <strong>B</strong><br>\n      الناتج: <span class=\"mono\">(CB)₁₆</span>.\n    ",
    "skillLabel": "شيت 8: تحويل 11001011 لسادس عشر"
  },
  {
    "sheetId": "s8_q2_1011110",
    "secNum": 8,
    "stageId": "bin2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 8: من ثنائي لسادس عشر",
    "difficulty": "sheet",
    "type": "grouping",
    "binStr": "1011110",
    "groupSize": 4,
    "weightsLabel": "8 4 2 1",
    "prompt": "قسّم <strong>(1011110)₂</strong> لرباعيات من اليمين مع إكمال صفر يساراً واكتب الناتج بالسادس عشر:",
    "displayHtml": "<span class=\"big-number\">1011110<sub>2</sub> → (?)<sub>16</sub></span>",
    "expected": "5E",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      تقسيم رباعيات مع إكمال صفر يساراً: <span class=\"mono\">[0101] [1110]</span><br>\n      • <span class=\"mono\">[0101]</span> = 4 + 1 = <strong>5</strong><br>\n      • <span class=\"mono\">[1110]</span> = 8 + 4 + 2 = 14 ← <strong>E</strong><br>\n      الناتج: <span class=\"mono\">(5E)₁₆</span>.\n    ",
    "skillLabel": "شيت 8: تحويل 1011110 لسادس عشر"
  },
  {
    "sheetId": "s8_q3_00100111",
    "secNum": 8,
    "stageId": "bin2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 8: من ثنائي لسادس عشر",
    "difficulty": "sheet",
    "type": "grouping",
    "binStr": "00100111",
    "groupSize": 4,
    "weightsLabel": "8 4 2 1",
    "prompt": "احسب قيمة الرمزين في <strong>(00100111)₂</strong> بالسادس عشر:",
    "displayHtml": "<span class=\"big-number\">00100111<sub>2</sub> → (?)<sub>16</sub></span>",
    "expected": "27",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • <span class=\"mono\">[0010]</span> = <strong>2</strong><br>\n      • <span class=\"mono\">[0111]</span> = 4 + 2 + 1 = <strong>7</strong><br>\n      الناتج: <span class=\"mono\">(27)₁₆</span>.\n    ",
    "skillLabel": "شيت 8: تحويل 00100111 لسادس عشر"
  },
  {
    "sheetId": "s9_q1_14",
    "secNum": 9,
    "stageId": "oct2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 9: من ثماني لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 3,
    "symbols": [
      "1",
      "4"
    ],
    "weights": [
      4,
      2,
      1
    ],
    "prompt": "فك كل رقم ثماني في <strong>(14)₈</strong> إلى 3 خانات ثنائية بأوزان (4 2 1):",
    "displayHtml": "<span class=\"big-number\">14<sub>8</sub> → (?)<sub>2</sub></span>",
    "expected": "001100",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (فك كل رقم ثماني لـ 3 خانات بأوزان 4 2 1):</strong><br>\n      • 1 = 001<br>\n      • 4 = 100<br>\n      الناتج: <span class=\"mono\">(001100)₂ = (1100)₂</span>.\n    ",
    "skillLabel": "شيت 9: تحويل 14 الثماني لثنائي"
  },
  {
    "sheetId": "s9_q2_32",
    "secNum": 9,
    "stageId": "oct2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 9: من ثماني لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 3,
    "symbols": [
      "3",
      "2"
    ],
    "weights": [
      4,
      2,
      1
    ],
    "prompt": "فك أرقام العدد الثماني <strong>(32)₈</strong> إلى ثنائي:",
    "displayHtml": "<span class=\"big-number\">32<sub>8</sub> → (?)<sub>2</sub></span>",
    "expected": "011010",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 3 = 2 + 1 = 011<br>\n      • 2 = 010<br>\n      الناتج: <span class=\"mono\">(011010)₂ = (11010)₂</span>.\n    ",
    "skillLabel": "شيت 9: تحويل 32 الثماني لثنائي"
  },
  {
    "sheetId": "s9_q3_77",
    "secNum": 9,
    "stageId": "oct2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 9: من ثماني لثنائي",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 3,
    "symbols": [
      "7",
      "7"
    ],
    "weights": [
      4,
      2,
      1
    ],
    "prompt": "فك العدد الثماني <strong>(77)₈</strong> إلى ثنائي:",
    "displayHtml": "<span class=\"big-number\">77<sub>8</sub> → (?)<sub>2</sub></span>",
    "expected": "111111",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 7 = 4 + 2 + 1 = 111<br>\n      • 7 = 4 + 2 + 1 = 111<br>\n      الناتج: <span class=\"mono\">(111111)₂</span>.\n    ",
    "skillLabel": "شيت 9: تحويل 77 الثماني لثنائي"
  },
  {
    "sheetId": "s10_q1_11001011",
    "secNum": 10,
    "stageId": "bin2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 10: من ثنائي لثماني",
    "difficulty": "sheet",
    "type": "grouping",
    "binStr": "11001011",
    "groupSize": 3,
    "weightsLabel": "4 2 1",
    "prompt": "قسّم الرقم الثنائي <strong>(11001011)₂</strong> من اليمين لثلاثيات واكتب الرقم الثماني لكل مجموعة:",
    "displayHtml": "<span class=\"big-number\">11001011<sub>2</sub> → (?)<sub>8</sub></span>",
    "expected": "313",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      تقسيم ثلاثيات من اليمين مع إكمال صفر يساراً (أوزان 4 2 1):<br>\n      • <span class=\"mono\">[011]</span> = 2 + 1 = <strong>3</strong><br>\n      • <span class=\"mono\">[001]</span> = <strong>1</strong><br>\n      • <span class=\"mono\">[011]</span> = 2 + 1 = <strong>3</strong><br>\n      الناتج: <span class=\"mono\">(313)₈</span>.\n    ",
    "skillLabel": "شيت 10: تحويل 11001011 لثماني"
  },
  {
    "sheetId": "s10_q2_1011110",
    "secNum": 10,
    "stageId": "bin2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 10: من ثنائي لثماني",
    "difficulty": "sheet",
    "type": "grouping",
    "binStr": "1011110",
    "groupSize": 3,
    "weightsLabel": "4 2 1",
    "prompt": "قسّم <strong>(1011110)₂</strong> لثلاثيات من اليمين مع إكمال صفرين يساراً:",
    "displayHtml": "<span class=\"big-number\">1011110<sub>2</sub> → (?)<sub>8</sub></span>",
    "expected": "136",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      تقسيم ثلاثيات مع إكمال صفرين يساراً: <span class=\"mono\">[001] [011] [110]</span><br>\n      • <span class=\"mono\">[001]</span> = <strong>1</strong><br>\n      • <span class=\"mono\">[011]</span> = <strong>3</strong><br>\n      • <span class=\"mono\">[110]</span> = 4 + 2 = <strong>6</strong><br>\n      الناتج: <span class=\"mono\">(136)₈</span>.\n    ",
    "skillLabel": "شيت 10: تحويل 1011110 لثماني"
  },
  {
    "sheetId": "s10_q3_00100111",
    "secNum": 10,
    "stageId": "bin2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 10: من ثنائي لثماني",
    "difficulty": "sheet",
    "type": "grouping",
    "binStr": "00100111",
    "groupSize": 3,
    "weightsLabel": "4 2 1",
    "prompt": "قسّم <strong>(00100111)₂</strong> لثلاثيات واكتب الأرقام الثمانية الناتجة:",
    "displayHtml": "<span class=\"big-number\">00100111<sub>2</sub> → (?)<sub>8</sub></span>",
    "expected": "047",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      تقسيم ثلاثيات من اليمين: <span class=\"mono\">[000] [100] [111]</span><br>\n      • <span class=\"mono\">[000]</span> = <strong>0</strong><br>\n      • <span class=\"mono\">[100]</span> = <strong>4</strong><br>\n      • <span class=\"mono\">[111]</span> = 4 + 2 + 1 = <strong>7</strong><br>\n      الناتج: <span class=\"mono\">(047)₈ = (47)₈</span>.\n    ",
    "skillLabel": "شيت 10: تحويل 00100111 لثماني"
  },
  {
    "sheetId": "s11_q1_E16",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 11: من سادس عشر لثماني",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "E",
      "1",
      "6"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "1110",
      "0001",
      "0110"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 4,
    "prompt": "طبّق <strong>الجسر الثنائي بنفسك</strong> لتحويل <strong>(E16)₁₆</strong> إلى ثماني (فك رباعيات ثم تجميع ثلاثيات):",
    "displayHtml": "<span class=\"big-number\">E16<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "7026",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي الكامل):</strong><br>\n      1) <strong>فك كل رمز سادس عشر لـ 4 خانات ثنائية كاملة (8 4 2 1):</strong><br>\n      • E (14) = 1110<br>\n      • 1 = 0001 (تنبيه: 4 خانات كاملة)<br>\n      • 6 = 0110<br>\n      الرقم الثنائي الكامل: <span class=\"mono\">(111000010110)₂</span>.<br>\n      2) <strong>تقسيم السلسلة من اليمين لثلاثيات (4 2 1):</strong><br>\n      <span class=\"mono\">[111] [000] [010] [110]</span><br>\n      3) <strong>حساب أرقام الثماني:</strong><br>\n      • [111] = 4 + 2 + 1 = <strong>7</strong><br>\n      • [000] = <strong>0</strong><br>\n      • [010] = <strong>2</strong><br>\n      • [110] = 4 + 2 = <strong>6</strong><br>\n      الناتج النهائي: <span class=\"mono\">(7026)₈</span>.\n    ",
    "skillLabel": "شيت 11: تحويل E16 لثماني بالجسر"
  },
  {
    "sheetId": "s11_q2_2AB",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 11: من سادس عشر لثماني",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "2",
      "A",
      "B"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "0010",
      "1010",
      "1011"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 4,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(2AB)₁₆</strong> إلى ثماني بنفسك:",
    "displayHtml": "<span class=\"big-number\">2AB<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "1253",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي):</strong><br>\n      1) فك الرباعيات (8 4 2 1):<br>\n      • 2 = 0010<br>\n      • A (10) = 1010<br>\n      • B (11) = 1011<br>\n      الثنائي: <span class=\"mono\">(001010101011)₂</span>.<br>\n      2) تقسيم ثلاثيات من اليمين: <span class=\"mono\">[001] [010] [101] [011]</span><br>\n      3) حساب أرقام الثماني: [001]=1 ، [010]=2 ، [101]=5 ، [011]=3.<br>\n      الناتج النهائي: <span class=\"mono\">(1253)₈</span>.\n    ",
    "skillLabel": "شيت 11: تحويل 2AB لثماني بالجسر"
  },
  {
    "sheetId": "s11_q3_CEF",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 11: من سادس عشر لثماني",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "C",
      "E",
      "F"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "1100",
      "1110",
      "1111"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 4,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(CEF)₁₆</strong> إلى ثماني بنفسك:",
    "displayHtml": "<span class=\"big-number\">CEF<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "6357",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي):</strong><br>\n      1) فك رموز السادس عشر (8 4 2 1):<br>\n      • C (12) = 1100<br>\n      • E (14) = 1110<br>\n      • F (15) = 1111<br>\n      الثنائي: <span class=\"mono\">(110011101111)₂</span>.<br>\n      2) تقسيم ثلاثيات من اليمين: <span class=\"mono\">[110] [011] [101] [111]</span><br>\n      3) حساب قيم الثماني: [110]=6 ، [011]=3 ، [101]=5 ، [111]=7.<br>\n      الناتج النهائي: <span class=\"mono\">(6357)₈</span>.\n    ",
    "skillLabel": "شيت 11: تحويل CEF لثماني بالجسر"
  },
  {
    "sheetId": "s12_q1_754",
    "secNum": 12,
    "stageId": "oct2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 12: من ثماني لسادس عشر",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "7",
      "5",
      "4"
    ],
    "srcWeights": [
      4,
      2,
      1
    ],
    "srcGroupSize": 3,
    "expectedSrcBins": [
      "111",
      "101",
      "100"
    ],
    "targetGroupSize": 4,
    "targetWeightsLabel": "8 4 2 1",
    "targetGroupsCount": 3,
    "prompt": "طبّق <strong>الجسر الثنائي بنفسك</strong> لتحويل <strong>(754)₈</strong> إلى سادس عشر (فك ثلاثيات ثم تجميع رباعيات):",
    "displayHtml": "<span class=\"big-number\">754<sub>8</sub> → (?)<sub>16</sub></span>",
    "expected": "1EC",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي الكامل):</strong><br>\n      1) <strong>فك كل رقم ثماني لـ 3 خانات ثنائية (4 2 1):</strong><br>\n      • 7 = 111<br>\n      • 5 = 101<br>\n      • 4 = 100<br>\n      السلسلة الثنائية الناتجة: <span class=\"mono\">(111101100)₂</span>.<br>\n      2) <strong>تقسيم السلسلة من اليمين لرباعيات مع إكمال 3 أصفار يساراً:</strong><br>\n      <span class=\"mono\">[0001] [1110] [1100]</span><br>\n      3) <strong>حساب رموز السادس عشر (8 4 2 1):</strong><br>\n      • [0001] = <strong>1</strong><br>\n      • [1110] = 8 + 4 + 2 = 14 ← <strong>E</strong><br>\n      • [1100] = 8 + 4 = 12 ← <strong>C</strong><br>\n      الناتج النهائي: <span class=\"mono\">(1EC)₁₆</span>.\n    ",
    "skillLabel": "شيت 12: تحويل 754 لسادس عشر بالجسر"
  },
  {
    "sheetId": "s12_q2_71",
    "secNum": 12,
    "stageId": "oct2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 12: من ثماني لسادس عشر",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "7",
      "1"
    ],
    "srcWeights": [
      4,
      2,
      1
    ],
    "srcGroupSize": 3,
    "expectedSrcBins": [
      "111",
      "001"
    ],
    "targetGroupSize": 4,
    "targetWeightsLabel": "8 4 2 1",
    "targetGroupsCount": 2,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(71)₈</strong> إلى سادس عشر بنفسك:",
    "displayHtml": "<span class=\"big-number\">71<sub>8</sub> → (?)<sub>16</sub></span>",
    "expected": "39",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي):</strong><br>\n      1) فك الثلاثيات (4 2 1):<br>\n      • 7 = 111<br>\n      • 1 = 001<br>\n      الثنائي: <span class=\"mono\">(111001)₂</span>.<br>\n      2) تقسيم رباعيات من اليمين مع إكمال صفرين يساراً: <span class=\"mono\">[0011] [1001]</span><br>\n      3) حساب السادس عشر:<br>\n      • [0011] = 2 + 1 = <strong>3</strong><br>\n      • [1001] = 8 + 1 = <strong>9</strong><br>\n      الناتج: <span class=\"mono\">(39)₁₆</span>.\n    ",
    "skillLabel": "شيت 12: تحويل 71 لسادس عشر بالجسر"
  },
  {
    "sheetId": "s12_q3_550",
    "secNum": 12,
    "stageId": "oct2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال الشيت 12: من ثماني لسادس عشر",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "5",
      "5",
      "0"
    ],
    "srcWeights": [
      4,
      2,
      1
    ],
    "srcGroupSize": 3,
    "expectedSrcBins": [
      "101",
      "101",
      "000"
    ],
    "targetGroupSize": 4,
    "targetWeightsLabel": "8 4 2 1",
    "targetGroupsCount": 3,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(550)₈</strong> إلى سادس عشر بنفسك:",
    "displayHtml": "<span class=\"big-number\">550<sub>8</sub> → (?)<sub>16</sub></span>",
    "expected": "168",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي):</strong><br>\n      1) فك الثلاثيات (4 2 1):<br>\n      • 5 = 101<br>\n      • 5 = 101<br>\n      • 0 = 000<br>\n      الثنائي: <span class=\"mono\">(101101000)₂</span>.<br>\n      2) تقسيم رباعيات من اليمين مع إكمال 3 أصفار يساراً: <span class=\"mono\">[0001] [0110] [1000]</span><br>\n      3) حساب السادس عشر:<br>\n      • [0001] = <strong>1</strong><br>\n      • [0110] = 4 + 2 = <strong>6</strong><br>\n      • [1000] = <strong>8</strong><br>\n      الناتج: <span class=\"mono\">(168)₁₆</span>.\n    ",
    "skillLabel": "شيت 12: تحويل 550 لسادس عشر بالجسر"
  },
  {
    "sheetId": "s13_q1_c_bin",
    "secNum": 13,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1"
    ],
    "placeholder": "مثال: 1100",
    "prompt": "<strong>أكمل (Complete Questions):</strong> الرمز C في النظام السادس عشر يُعادل بالثنائي: <span class=\"mono\">C₁₆ = (?)₂</span>",
    "displayHtml": "<span class=\"big-number\">C<sub>16</sub> = (?)<sub>2</sub></span>",
    "expected": "1100",
    "solutionHtml": "\n      <strong>شرح السؤال:</strong><br>\n      الحرف C في السادس عشر يُساوي 12 في العشري.<br>\n      بأوزان قوى 2 للرباعية (8 4 2 1): 8 + 4 = 12 ← <span class=\"mono\">(1100)₂</span>.\n    ",
    "skillLabel": "إكمال: تمثيل C بالثنائي"
  },
  {
    "sheetId": "s13_q2_cc_dec",
    "secNum": 13,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 204",
    "prompt": "<strong>أكمل (Complete Questions):</strong> العدد CC في النظام السادس عشر يُعادل بالعشري: <span class=\"mono\">(CC)₁₆ = (?)₁₀</span>",
    "displayHtml": "<span class=\"big-number\">CC<sub>16</sub> = (?)<sub>10</sub></span>",
    "expected": "204",
    "solutionHtml": "\n      <strong>شرح السؤال:</strong><br>\n      الأوزان: 16⁰ = 1 ، 16¹ = 16<br>\n      • C(12) × 1 = 12<br>\n      • C(12) × 16 = 192<br>\n      المجموع: <span class=\"mono\">192 + 12 = 204</span>.<br>\n      إذن: <span class=\"mono\">(CC)₁₆ = (204)₁₀</span>.\n    ",
    "skillLabel": "إكمال: تحويل CC لعشري"
  },
  {
    "sheetId": "s13_q3_dec15_hex",
    "secNum": 13,
    "stageId": "dec2hex",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>أكمل:</strong> The hexadecimal equivalent of a decimal 15 is:",
    "displayHtml": "<span class=\"big-number\">15<sub>10</sub> → (?)<sub>16</sub></span>",
    "choices": [
      {
        "text": "F",
        "correct": true
      },
      {
        "text": "E",
        "correct": false
      },
      {
        "text": "15",
        "correct": false
      },
      {
        "text": "10",
        "correct": false
      }
    ],
    "expected": "F",
    "solutionHtml": "في النظام السادس عشر، الأرقام 10-15 تقابلها A-F، والعدد 15 يقابله الحرف <strong>F</strong>.",
    "skillLabel": "إكمال: تمثيل 15 بالسادس عشر"
  },
  {
    "sheetId": "s13_q4_bits_0_9999",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>سؤال 20 في الشيت:</strong> How many bits would be required to encode decimal numbers 0 to 9999 in binary?",
    "displayHtml": "<span class=\"big-number\">0 : 9999 → (?) bits</span>",
    "choices": [
      {
        "text": "14 bit (لأن 2¹⁴ = 16384 ≥ 10000)",
        "correct": true
      },
      {
        "text": "13 bit (لأن 2¹³ = 8192)",
        "correct": false
      },
      {
        "text": "10 bit",
        "correct": false
      },
      {
        "text": "16 bit",
        "correct": false
      }
    ],
    "expected": "14 bit",
    "solutionHtml": "\n      <strong>شرح السؤال:</strong><br>\n      الأعداد من 0 إلى 9999 تمثل 10,000 قيمة مختلفة.<br>\n      نبحث عن أصغر قوة n للعدد 2 بحيث تكون 2ⁿ ≥ 10,000:<br>\n      • 2¹³ = 8192 (أقل من 10000 ولا تكفي)<br>\n      • 2¹⁴ = 16,384 ≥ 10,000 (تكفي وتغطي جميع الأرقام)<br>\n      إذن الإجابة المعتمدة في الشيت: <strong>14 bit</strong>.\n    ",
    "skillLabel": "مفاهيم: عدد البتات لتمثيل 0-9999"
  },
  {
    "sheetId": "s13_q5_n3_bin",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>مسائل المدى (صفحة 4):</strong> عند N = 3 بت في النظام الثنائي (Binary)، ما عدد القيم (Number of values) ومدى القيم (Value Range)؟",
    "displayHtml": "<span class=\"big-number\">N = 3 (Binary)</span>",
    "choices": [
      {
        "text": "Number of values = 2³ = 8 ، Value Range = 0 : 7",
        "correct": true
      },
      {
        "text": "Number of values = 3 ، Value Range = 0 : 3",
        "correct": false
      },
      {
        "text": "Number of values = 6 ، Value Range = 0 : 5",
        "correct": false
      },
      {
        "text": "Number of values = 8 ، Value Range = 1 : 8",
        "correct": false
      }
    ],
    "expected": "Number of values = 2³ = 8",
    "solutionHtml": "\n      <strong>قاعدة الشيت:</strong><br>\n      • Number of values = 2ⁿ = 2³ = <strong>8</strong>.<br>\n      • Value Range = 0 إلى (2ⁿ - 1) = 0 إلى 7 (<span class=\"mono\">0 : 7</span>).\n    ",
    "skillLabel": "مفاهيم: المدى في الثنائي"
  },
  {
    "sheetId": "s13_q6_n4_dec",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>مسائل المدى (صفحة 4):</strong> عند N = 4 خانات في النظام العشري (Decimal)، ما عدد القيم والمدى؟",
    "displayHtml": "<span class=\"big-number\">N = 4 (Decimal)</span>",
    "choices": [
      {
        "text": "Number of values = 10⁴ = 10000 ، Value Range = 0 : 9999",
        "correct": true
      },
      {
        "text": "Number of values = 1000 ، Value Range = 0 : 1000",
        "correct": false
      },
      {
        "text": "Number of values = 40 ، Value Range = 0 : 39",
        "correct": false
      }
    ],
    "expected": "Number of values = 10⁴ = 10000",
    "solutionHtml": "Number of values = 10⁴ = 10,000 ، Value Range = 10⁴ - 1 = 9999 (من 0 إلى 9999).",
    "skillLabel": "مفاهيم: المدى في العشري"
  },
  {
    "sheetId": "s13_q7_n1_hex",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>مسائل المدى (صفحة 4):</strong> عند N = 1 خانة في النظام السادس عشر (Hexadecimal)، ما عدد القيم والمدى؟",
    "displayHtml": "<span class=\"big-number\">N = 1 (Hexadecimal)</span>",
    "choices": [
      {
        "text": "Number of values = 16¹ = 16 ، Value Range = 0 : 15 (0 : F)",
        "correct": true
      },
      {
        "text": "Number of values = 1 ، Value Range = 0 : 1",
        "correct": false
      },
      {
        "text": "Number of values = 15 ، Value Range = 1 : 15",
        "correct": false
      }
    ],
    "expected": "Number of values = 16¹ = 16",
    "solutionHtml": "Number of values = 16¹ = 16 ، Value Range = 16¹ - 1 = 15 (من 0 إلى 15 أي 0 إلى F).",
    "skillLabel": "مفاهيم: المدى في السادس عشر"
  },
  {
    "sheetId": "s13_q8_n5_oct",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "أسئلة الإكمال والمفاهيم (صفحة 3 و 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>مسائل المدى (صفحة 4):</strong> عند N = 5 خانات في النظام الثماني (Octal)، ما عدد القيم والمدى؟",
    "displayHtml": "<span class=\"big-number\">N = 5 (Octal)</span>",
    "choices": [
      {
        "text": "Number of values = 8⁵ = 32768 ، Value Range = 0 : 32767",
        "correct": true
      },
      {
        "text": "Number of values = 40 ، Value Range = 0 : 39",
        "correct": false
      },
      {
        "text": "Number of values = 85 ، Value Range = 0 : 84",
        "correct": false
      }
    ],
    "expected": "Number of values = 8⁵ = 32768",
    "solutionHtml": "Number of values = 8⁵ = 32,768 ، Value Range = 8⁵ - 1 = 32,767 (من 0 إلى 32767).",
    "skillLabel": "مفاهيم: المدى في الثماني"
  },
  {
    "sheetId": "s_rev_156_oct",
    "secNum": 4,
    "stageId": "dec2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (عشري لثماني)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "placeholder": "مثال: 234",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد العشري <strong>(156)₁₀</strong> إلى ثماني (القسمة على 8 مع تدوين البواقي):",
    "displayHtml": "<span class=\"big-number\">156<sub>10</sub> → (?)<sub>8</sub></span>",
    "expected": "234",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (القسمة المتتالية على 8 مع تدوين البواقي):</strong><br>\n      • 156 ÷ 8 = 19 والباقي <strong>4</strong> (الآحاد)<br>\n      • 19 ÷ 8 = 2 والباقي <strong>3</strong><br>\n      • 2 ÷ 8 = 0 والباقي <strong>2</strong><br>\n      نقرأ البواقي من أسفل لأعلى: <span class=\"mono\">(234)₈</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 156 لثماني"
  },
  {
    "sheetId": "s_rev_683_hex",
    "secNum": 6,
    "stageId": "dec2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (عشري لسادس عشر)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "placeholder": "مثال: 2AB",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد العشري <strong>(683)₁₀</strong> إلى سادس عشر:",
    "displayHtml": "<span class=\"big-number\">683<sub>10</sub> → (?)<sub>16</sub></span>",
    "expected": "2AB",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (القسمة المتتالية على 16):</strong><br>\n      • 683 ÷ 16 = 42 والباقي <strong>11</strong> (الحرف <strong>B</strong>)<br>\n      • 42 ÷ 16 = 2 والباقي <strong>10</strong> (الحرف <strong>A</strong>)<br>\n      • 2 ÷ 16 = 0 والباقي <strong>2</strong><br>\n      نقرأ من أسفل لأعلى: <span class=\"mono\">(2AB)₁₆</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 683 لسادس عشر"
  },
  {
    "sheetId": "s_rev_3606_hex",
    "secNum": 6,
    "stageId": "dec2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (عشري لسادس عشر)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "placeholder": "مثال: E16",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد العشري <strong>(3606)₁₀</strong> إلى سادس عشر:",
    "displayHtml": "<span class=\"big-number\">3606<sub>10</sub> → (?)<sub>16</sub></span>",
    "expected": "E16",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 3606 ÷ 16 = 225 والباقي <strong>6</strong><br>\n      • 225 ÷ 16 = 14 والباقي <strong>1</strong><br>\n      • 14 ÷ 16 = 0 والباقي <strong>14</strong> (الحرف <strong>E</strong>)<br>\n      نقرأ من أسفل لأعلى: <span class=\"mono\">(E16)₁₆</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 3606 لسادس عشر"
  },
  {
    "sheetId": "s_rev_21_oct",
    "secNum": 4,
    "stageId": "dec2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (عشري لثماني)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "placeholder": "مثال: 25",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد العشري <strong>(21)₁₀</strong> إلى ثماني:",
    "displayHtml": "<span class=\"big-number\">21<sub>10</sub> → (?)<sub>8</sub></span>",
    "expected": "25",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 21 ÷ 8 = 2 والباقي <strong>5</strong><br>\n      • 2 ÷ 8 = 0 والباقي <strong>2</strong><br>\n      الناتج: <span class=\"mono\">(25)₈</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 21 لثماني"
  },
  {
    "sheetId": "s_cross_A5C_dec",
    "secNum": 5,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (سادس عشر لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 2652",
    "prompt": "حوّل العدد السادس عشر الوارد بالشيت <strong>(A5C)₁₆</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">A5C<sub>16</sub> → (?)<sub>10</sub></span>",
    "expected": "2652",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الضرب في قوى 16):</strong><br>\n      الأوزان: 1 ، 16 ، 256<br>\n      • C(12) × 1 = 12<br>\n      • 5 × 16 = 80<br>\n      • A(10) × 256 = 2560<br>\n      المجموع: <span class=\"mono\">2560 + 80 + 12 = (2652)₁₀</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل A5C لعشري"
  },
  {
    "sheetId": "s_cross_A5C_oct",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (سادس عشر لثماني)",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "A",
      "5",
      "C"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "1010",
      "0101",
      "1100"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 4,
    "prompt": "طبّق الجسر الثنائي بنفسك لتحويل <strong>(A5C)₁₆</strong> إلى ثماني:",
    "displayHtml": "<span class=\"big-number\">A5C<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "5134",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي):</strong><br>\n      1) فك الرباعيات (8 4 2 1):<br>\n      • A(10) = 1010 ، 5 = 0101 ، C(12) = 1100<br>\n      الثنائي: <span class=\"mono\">(101001011100)₂</span><br>\n      2) تقسيم ثلاثيات من اليمين: <span class=\"mono\">[101] [001] [011] [100]</span><br>\n      3) قيم الثلاثيات: [101]=5 ، [001]=1 ، [011]=3 ، [100]=4.<br>\n      الناتج النهائي: <span class=\"mono\">(5134)₈</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل A5C لثماني بالجسر"
  },
  {
    "sheetId": "s_cross_CEF_dec",
    "secNum": 5,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (سادس عشر لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 3311",
    "prompt": "احسب القيمة العشرية للعدد السادس عشر الوارد بالشيت <strong>(CEF)₁₆</strong>:",
    "displayHtml": "<span class=\"big-number\">CEF<sub>16</sub> → (?)<sub>10</sub></span>",
    "expected": "3311",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • F(15) × 1 = 15<br>\n      • E(14) × 16 = 224<br>\n      • C(12) × 256 = 3072<br>\n      المجموع: <span class=\"mono\">3072 + 224 + 15 = (3311)₁₀</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل CEF لعشري"
  },
  {
    "sheetId": "s_cross_CEF_bin",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (سادس عشر لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 4,
    "symbols": [
      "C",
      "E",
      "F"
    ],
    "weights": [
      8,
      4,
      2,
      1
    ],
    "prompt": "فك رموز <strong>(CEF)₁₆</strong> إلى ثنائي بأوزان (8 4 2 1):",
    "displayHtml": "<span class=\"big-number\">CEF<sub>16</sub> → (?)<sub>2</sub></span>",
    "expected": "110011101111",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • C (12) = 8 + 4 = 1100<br>\n      • E (14) = 8 + 4 + 2 = 1110<br>\n      • F (15) = 8 + 4 + 2 + 1 = 1111<br>\n      الناتج: <span class=\"mono\">(110011101111)₂</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل CEF لثنائي"
  },
  {
    "sheetId": "s_cross_754_dec",
    "secNum": 3,
    "stageId": "oct2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (ثماني لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 492",
    "prompt": "احسب القيمة العشرية للعدد الثماني الوارد بالشيت <strong>(754)₈</strong>:",
    "displayHtml": "<span class=\"big-number\">754<sub>8</sub> → (?)<sub>10</sub></span>",
    "expected": "492",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      الأوزان: 1 ، 8 ، 64<br>\n      • 4 × 1 = 4<br>\n      • 5 × 8 = 40<br>\n      • 7 × 64 = 448<br>\n      المجموع: <span class=\"mono\">448 + 40 + 4 = (492)₁₀</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل 754 لعشري"
  },
  {
    "sheetId": "s_cross_754_bin",
    "secNum": 9,
    "stageId": "oct2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (ثماني لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 3,
    "symbols": [
      "7",
      "5",
      "4"
    ],
    "weights": [
      4,
      2,
      1
    ],
    "prompt": "فك كل رقم في <strong>(754)₈</strong> إلى 3 خانات ثنائية:",
    "displayHtml": "<span class=\"big-number\">754<sub>8</sub> → (?)<sub>2</sub></span>",
    "expected": "111101100",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 7 = 111<br>\n      • 5 = 101<br>\n      • 4 = 100<br>\n      الناتج: <span class=\"mono\">(111101100)₂</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل 754 لثنائي"
  },
  {
    "sheetId": "s_cross_71_dec",
    "secNum": 3,
    "stageId": "oct2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (ثماني لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 57",
    "prompt": "احسب القيمة العشرية للعدد الثماني <strong>(71)₈</strong>:",
    "displayHtml": "<span class=\"big-number\">71<sub>8</sub> → (?)<sub>10</sub></span>",
    "expected": "57",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 1 × 1 = 1<br>\n      • 7 × 8 = 56<br>\n      المجموع: <span class=\"mono\">56 + 1 = (57)₁₀</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل 71 لعشري"
  },
  {
    "sheetId": "s_cross_550_dec",
    "secNum": 3,
    "stageId": "oct2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال امتداد من الشيت (ثماني لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 360",
    "prompt": "احسب القيمة العشرية للعدد الثماني <strong>(550)₈</strong>:",
    "displayHtml": "<span class=\"big-number\">550<sub>8</sub> → (?)<sub>10</sub></span>",
    "expected": "360",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 0 × 1 = 0<br>\n      • 5 × 8 = 40<br>\n      • 5 × 64 = 320<br>\n      المجموع: <span class=\"mono\">320 + 40 = (360)₁₀</span>.\n    ",
    "skillLabel": "شيت امتداد: تحويل 550 لعشري"
  },
  {
    "sheetId": "s_cross_102_875_bin",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (عشري لثنائي)",
    "difficulty": "sheet",
    "isFraction": true,
    "type": "typing",
    "keypad": [
      "0",
      "1",
      ".",
      " "
    ],
    "placeholder": "مثال: 1100110.111",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد العشري الكسري <strong>(102.875)₁₀</strong> إلى ثنائي:",
    "displayHtml": "<span class=\"big-number\">102.875<sub>10</sub> → (?)<sub>2</sub></span>",
    "expected": "1100110.111",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      1) الصحيح (102): 64 + 32 + 4 + 2 ← <span class=\"mono\">1100110</span>.<br>\n      2) الكسر (0.875): 0.5 + 0.25 + 0.125 ← <span class=\"mono\">.111</span>.<br>\n      الناتج النهائي: <span class=\"mono\">(1100110.111)₂</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 102.875 لثنائي"
  },
  {
    "sheetId": "s_cross_133_dec",
    "secNum": 3,
    "stageId": "oct2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (ثماني لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 91",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد الثماني <strong>(133)₈</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">133<sub>8</sub> → (?)<sub>10</sub></span>",
    "expected": "91",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 3 × 1 = 3<br>\n      • 3 × 8 = 24<br>\n      • 1 × 64 = 64<br>\n      المجموع: <span class=\"mono\">64 + 24 + 3 = (91)₁₀</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 133 لعشري"
  },
  {
    "sheetId": "s_cross_97_dec",
    "secNum": 5,
    "stageId": "hex2dec",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (سادس عشر لعشري)",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 151",
    "prompt": "<strong>مسألة عكسية من الشيت:</strong> حوّل العدد السادس عشر <strong>(97)₁₆</strong> إلى عشري:",
    "displayHtml": "<span class=\"big-number\">97<sub>16</sub> → (?)<sub>10</sub></span>",
    "expected": "151",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 7 × 1 = 7<br>\n      • 9 × 16 = 144<br>\n      المجموع: <span class=\"mono\">144 + 7 = (151)₁₀</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 97 لعشري"
  },
  {
    "sheetId": "s_cross_5E_bin",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (سادس عشر لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 4,
    "symbols": [
      "5",
      "E"
    ],
    "weights": [
      8,
      4,
      2,
      1
    ],
    "prompt": "فك رموز السادس عشر <strong>(5E)₁₆</strong> إلى ثنائي بأوزان (8 4 2 1):",
    "displayHtml": "<span class=\"big-number\">5E<sub>16</sub> → (?)<sub>2</sub></span>",
    "expected": "01011110",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • 5 = 0101<br>\n      • E(14) = 8 + 4 + 2 = 1110<br>\n      الناتج: <span class=\"mono\">(01011110)₂ = (1011110)₂</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 5E لثنائي"
  },
  {
    "sheetId": "s_cross_CB_bin",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (سادس عشر لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "groupSize": 4,
    "symbols": [
      "C",
      "B"
    ],
    "weights": [
      8,
      4,
      2,
      1
    ],
    "prompt": "فك رموز <strong>(CB)₁₆</strong> إلى ثنائي:",
    "displayHtml": "<span class=\"big-number\">CB<sub>16</sub> → (?)<sub>2</sub></span>",
    "expected": "11001011",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      • C(12) = 8 + 4 = 1100<br>\n      • B(11) = 8 + 2 + 1 = 1011<br>\n      الناتج: <span class=\"mono\">(11001011)₂</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل CB لثنائي"
  },
  {
    "sheetId": "s_cross_1EC_oct",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (سادس عشر لثماني)",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "1",
      "E",
      "C"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "0001",
      "1110",
      "1100"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 3,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(1EC)₁₆</strong> إلى ثماني بنفسك:",
    "displayHtml": "<span class=\"big-number\">1EC<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "754",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات (الجسر الثنائي):</strong><br>\n      1) فك الرباعيات: 1=0001 ، E=1110 ، C=1100 ← <span class=\"mono\">(111101100)₂</span>.<br>\n      2) تقسيم ثلاثيات: <span class=\"mono\">[111] [101] [100]</span>.<br>\n      3) حساب الثماني: [111]=7 ، [101]=5 ، [100]=4.<br>\n      الناتج النهائي: <span class=\"mono\">(754)₈</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 1EC لثماني بالجسر"
  },
  {
    "sheetId": "s_cross_39_oct",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (سادس عشر لثماني)",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "3",
      "9"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "0011",
      "1001"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 2,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(39)₁₆</strong> إلى ثماني بنفسك:",
    "displayHtml": "<span class=\"big-number\">39<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "71",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      1) فك الرباعيات: 3=0011 ، 9=1001 ← <span class=\"mono\">(111001)₂</span>.<br>\n      2) تقسيم ثلاثيات: <span class=\"mono\">[111] [001]</span>.<br>\n      3) حساب الثماني: [111]=7 ، [001]=1.<br>\n      الناتج النهائي: <span class=\"mono\">(71)₈</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 39 لثماني بالجسر"
  },
  {
    "sheetId": "s_cross_168_oct",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال عكسي من الشيت (سادس عشر لثماني)",
    "difficulty": "sheet",
    "type": "bridge_interactive",
    "symbols": [
      "1",
      "6",
      "8"
    ],
    "srcWeights": [
      8,
      4,
      2,
      1
    ],
    "srcGroupSize": 4,
    "expectedSrcBins": [
      "0001",
      "0110",
      "1000"
    ],
    "targetGroupSize": 3,
    "targetWeightsLabel": "4 2 1",
    "targetGroupsCount": 3,
    "prompt": "طبّق الجسر الثنائي لتحويل <strong>(168)₁₆</strong> إلى ثماني بنفسك:",
    "displayHtml": "<span class=\"big-number\">168<sub>16</sub> → (?)<sub>8</sub></span>",
    "expected": "550",
    "solutionHtml": "\n      <strong>طريقة الفيديوهات:</strong><br>\n      1) فك الرباعيات: 1=0001 ، 6=0110 ، 8=1000 ← <span class=\"mono\">(101101000)₂</span>.<br>\n      2) تقسيم ثلاثيات: <span class=\"mono\">[101] [101] [000]</span>.<br>\n      3) حساب الثماني: [101]=5 ، [101]=5 ، [000]=0.<br>\n      الناتج النهائي: <span class=\"mono\">(550)₈</span>.\n    ",
    "skillLabel": "شيت عكسي: تحويل 168 لثماني بالجسر"
  },
  {
    "sheetId": "s_th_cpu",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 1 و 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 2 في الشيت):</strong> CPU stands for :",
    "displayHtml": "<span class=\"big-number\">CPU = (?)</span>",
    "choices": [
      {
        "text": "Central Processing Unit",
        "correct": true
      },
      {
        "text": "Computer Processing Unit",
        "correct": false
      },
      {
        "text": "Control Program Unit",
        "correct": false
      },
      {
        "text": "Central Power Unit",
        "correct": false
      }
    ],
    "expected": "Central Processing Unit",
    "solutionHtml": "CPU هي اختصار لوحدة المعالجة المركزية: <strong>Central Processing Unit</strong>.",
    "skillLabel": "مفاهيم: معنى CPU"
  },
  {
    "sheetId": "s_th_speed",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 1 و 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 3 في الشيت):</strong> Processor speed is measured by :",
    "displayHtml": "<span class=\"big-number\">CPU Speed = (?)</span>",
    "choices": [
      {
        "text": "Hertz (HZ)",
        "correct": true
      },
      {
        "text": "Byte (B)",
        "correct": false
      },
      {
        "text": "Bit / Sec",
        "correct": false
      },
      {
        "text": "Watt (W)",
        "correct": false
      }
    ],
    "expected": "Hertz (HZ)",
    "solutionHtml": "سرعة المعالج تُقاس بالهيرتز <strong>Hertz (HZ)</strong>، حيث 1 HZ = Cycle / Sec.",
    "skillLabel": "مفاهيم: وحدة قياس سرعة المعالج"
  },
  {
    "sheetId": "s_th_system_comp",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 1 و 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 1 في الشيت):</strong> The computer system consists of :",
    "displayHtml": "<span class=\"big-number\">Computer System = (?)</span>",
    "choices": [
      {
        "text": "Hardware , Software , Data , User",
        "correct": true
      },
      {
        "text": "CPU , RAM , ROM , Disk",
        "correct": false
      },
      {
        "text": "Input , Output , Storage",
        "correct": false
      },
      {
        "text": "Windows , Linux , macOS",
        "correct": false
      }
    ],
    "expected": "Hardware , Software , Data , User",
    "solutionHtml": "يتكون نظام الحاسوب من أربعة عناصر رئيسية: <strong>Hardware , Software , Data , User</strong>.",
    "skillLabel": "مفاهيم: مكونات نظام الحاسوب"
  },
  {
    "sheetId": "s_th_n2_last",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 6 في الشيت):</strong> Last number in Decimal when n = 2 is :",
    "displayHtml": "<span class=\"big-number\">n = 2 (Decimal) → Last Number = (?)</span>",
    "choices": [
      {
        "text": "10² - 1 = 99",
        "correct": true
      },
      {
        "text": "10² = 100",
        "correct": false
      },
      {
        "text": "2¹⁰ - 1 = 1023",
        "correct": false
      },
      {
        "text": "90",
        "correct": false
      }
    ],
    "expected": "10² - 1 = 99",
    "solutionHtml": "آخر رقم أو أعلى قيمة في النظام العشري لـ n خانات تُحسب بالقانون: <strong>10ⁿ - 1</strong>، وعند n=2 يكون: 10² - 1 = <strong>99</strong>.",
    "skillLabel": "مفاهيم: أعلى قيمة في العشري لخانين"
  },
  {
    "sheetId": "s_th_n3_vals",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 5 في الشيت):</strong> Number of values in Decimal when No. of Bits = 3 is :",
    "displayHtml": "<span class=\"big-number\">n = 3 (Decimal) → No. of Values = (?)</span>",
    "choices": [
      {
        "text": "10³ = 1000",
        "correct": true
      },
      {
        "text": "10³ - 1 = 999",
        "correct": false
      },
      {
        "text": "2³ = 8",
        "correct": false
      },
      {
        "text": "300",
        "correct": false
      }
    ],
    "expected": "10³ = 1000",
    "solutionHtml": "عدد القيم الممكنة هو الأساس مرفوعاً للقوة n: <strong>10³ = 1000</strong> قيمة (من 0 إلى 999).",
    "skillLabel": "مفاهيم: عدد القيم في العشري لـ 3 خانات"
  },
  {
    "sheetId": "s_th_sku",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 1 و 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 13 في الشيت):</strong> SKU Number: A higher number here generally means :",
    "displayHtml": "<span class=\"big-number\">Higher SKU Number → (?)</span>",
    "choices": [
      {
        "text": "it’s a more powerful processor",
        "correct": true
      },
      {
        "text": "it has lower clock speed",
        "correct": false
      },
      {
        "text": "it consumes less power always",
        "correct": false
      },
      {
        "text": "it is an older generation",
        "correct": false
      }
    ],
    "expected": "it’s a more powerful processor",
    "solutionHtml": "رقم الـ SKU الأعلى في نفس الفئة يعني معالجاً أقوى بمميزات أو سرعة أعلى: <strong>it’s a more powerful processor</strong>.",
    "skillLabel": "مفاهيم: مدلول رقم SKU"
  },
  {
    "sheetId": "s_th_ascii",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 4)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 18 و 19 في الشيت):</strong> _____ is the most widely used alphanumeric code for computer input and output :",
    "displayHtml": "<span class=\"big-number\">(?) is the most widely used alphanumeric code</span>",
    "choices": [
      {
        "text": "ASCII",
        "correct": true
      },
      {
        "text": "BCD",
        "correct": false
      },
      {
        "text": "EBCDIC",
        "correct": false
      },
      {
        "text": "Gray Code",
        "correct": false
      }
    ],
    "expected": "ASCII",
    "solutionHtml": "كود <strong>ASCII</strong> (American Standard Code for Information Interchange) هو أشهر كود لتمثيل الحروف والأرقام لمدخلات ومخرجات الحاسوب.",
    "skillLabel": "مفاهيم: كود ASCII"
  },
  {
    "sheetId": "s_th_bit_switch",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "مفاهيم أساسيات تكنولوجيا المعلومات (صفحة 2 و 3)",
    "difficulty": "sheet",
    "type": "choice",
    "prompt": "<strong>Complete (سؤال 16 في الشيت):</strong> Bit (0 OR 1) can be represented by a switch as :",
    "displayHtml": "<span class=\"big-number\">Bit = Switch (?)</span>",
    "choices": [
      {
        "text": "OFF or ON (0 or 1)",
        "correct": true
      },
      {
        "text": "High or Low voltage only",
        "correct": false
      },
      {
        "text": "Open circuit permanently",
        "correct": false
      }
    ],
    "expected": "OFF or ON (0 or 1)",
    "solutionHtml": "البت هو أصغر وحدة تخزين ويُمثّل بمفتاح كهربائي: <strong>OFF (0) or ON (1)</strong>.",
    "skillLabel": "مفاهيم: تمثيل البت بمفتاح"
  },
  {
    "sheetId": "s_cross_91_bin",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (عشري لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_dec",
    "bitCount": 8,
    "decVal": 91,
    "expected": "01011011",
    "prompt": "حوّل العدد <strong>(91)₁₀</strong> من الشيت إلى ثنائي بتشغيل المفاتيح التي مجموعها 91:",
    "solutionHtml": "طريقة الأوزان (8 4 2 1 و 128 64 32 16):<br>• 91 = 64 + 16 + 8 + 2 + 1<br>المفاتيح النشطة: 64, 16, 8, 2, 1 = <span class=\"mono\">01011011₂</span>.",
    "skillLabel": "شيت: تحويل 91 لثنائي"
  },
  {
    "sheetId": "s_cross_15_bin",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (عشري لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_dec",
    "bitCount": 8,
    "decVal": 15,
    "expected": "00001111",
    "prompt": "حوّل العدد <strong>(15)₁₀</strong> من الشيت إلى ثنائي بتشغيل المفاتيح المناسبة:",
    "solutionHtml": "طريقة الأوزان:<br>• 15 = 8 + 4 + 2 + 1<br>الناتج بـ 8 بت: <span class=\"mono\">00001111₂</span> (أو 1111₂).",
    "skillLabel": "شيت: تحويل 15 لثنائي"
  },
  {
    "sheetId": "s_cross_20_bin",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (عشري لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_dec",
    "bitCount": 8,
    "decVal": 20,
    "expected": "00010100",
    "prompt": "حوّل العدد <strong>(20)₁₀</strong> من الشيت إلى ثنائي:",
    "solutionHtml": "طريقة الأوزان:<br>• 20 = 16 + 4<br>الناتج بـ 8 بت: <span class=\"mono\">00010100₂</span>.",
    "skillLabel": "شيت: تحويل 20 لثنائي"
  },
  {
    "sheetId": "s_cross_22_bin",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (عشري لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_dec",
    "bitCount": 8,
    "decVal": 22,
    "expected": "00010110",
    "prompt": "حوّل العدد <strong>(22)₁₀</strong> من الشيت إلى ثنائي:",
    "solutionHtml": "طريقة الأوزان:<br>• 22 = 16 + 4 + 2<br>الناتج بـ 8 بت: <span class=\"mono\">00010110₂</span>.",
    "skillLabel": "شيت: تحويل 22 لثنائي"
  },
  {
    "sheetId": "s_cross_10_bin",
    "secNum": 1,
    "stageId": "dec2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (عشري لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_dec",
    "bitCount": 8,
    "decVal": 10,
    "expected": "00001010",
    "prompt": "حوّل العدد <strong>(10)₁₀</strong> من الشيت إلى ثنائي:",
    "solutionHtml": "طريقة الأوزان:<br>• 10 = 8 + 2<br>الناتج بـ 8 بت: <span class=\"mono\">00001010₂</span> (أو 1010₂).",
    "skillLabel": "شيت: تحويل 10 لثنائي"
  },
  {
    "sheetId": "s_bridge_oct14_hex",
    "secNum": 12,
    "stageId": "oct2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (ثماني لسادس عشر)",
    "difficulty": "sheet",
    "type": "bridge_two_step",
    "fromBase": 8,
    "toBase": 16,
    "inputVal": "14",
    "step1Expected": "001100",
    "step2Expected": "C",
    "prompt": "حوّل <strong>(14)₈</strong> إلى سادس عشر عبر <strong>الجسر الثنائي</strong> (حوّل كل خانة لـ 3 بت أولاً ثم قسّم لـ 4 بت):",
    "solutionHtml": "خطوة 1: فك كل خانة ثمانية إلى 3 بت (4 2 1):<br>1 → 001 | 4 → 100 ➔ الثنائي: 001100₂.<br>خطوة 2: تجميع كل 4 بت من اليمين (8 4 2 1):<br>1100 = 8+4 = 12 = C.<br>الناتج النهائي: <span class=\"mono\">(C)₁₆</span>.",
    "skillLabel": "شيت: تحويل 14 من ثماني لسادس عشر"
  },
  {
    "sheetId": "s_bridge_oct32_hex",
    "secNum": 12,
    "stageId": "oct2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (ثماني لسادس عشر)",
    "difficulty": "sheet",
    "type": "bridge_two_step",
    "fromBase": 8,
    "toBase": 16,
    "inputVal": "32",
    "step1Expected": "011010",
    "step2Expected": "1A",
    "prompt": "حوّل <strong>(32)₈</strong> إلى سادس عشر عبر <strong>الجسر الثنائي</strong>:",
    "solutionHtml": "خطوة 1: فك كل خانة إلى 3 بت:<br>3 → 011 | 2 → 010 ➔ الثنائي: 011010₂.<br>خطوة 2: تجميع 4 بت من اليمين:<br>1010 = 10 = A | 0001 = 1.<br>الناتج النهائي: <span class=\"mono\">(1A)₁₆</span>.",
    "skillLabel": "شيت: تحويل 32 من ثماني لسادس عشر"
  },
  {
    "sheetId": "s_bridge_oct77_hex",
    "secNum": 12,
    "stageId": "oct2hex",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (ثماني لسادس عشر)",
    "difficulty": "sheet",
    "type": "bridge_two_step",
    "fromBase": 8,
    "toBase": 16,
    "inputVal": "77",
    "step1Expected": "111111",
    "step2Expected": "3F",
    "prompt": "حوّل <strong>(77)₈</strong> إلى سادس عشر عبر <strong>الجسر الثنائي</strong>:",
    "solutionHtml": "خطوة 1: فك كل خانة إلى 3 بت:<br>7 → 111 | 7 → 111 ➔ الثنائي: 111111₂.<br>خطوة 2: تجميع 4 بت من اليمين:<br>1111 = 15 = F | 0011 = 3.<br>الناتج النهائي: <span class=\"mono\">(3F)₁₆</span>.",
    "skillLabel": "شيت: تحويل 77 من ثماني لسادس عشر"
  },
  {
    "sheetId": "s_bridge_hexE16_oct",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (سادس عشر لثماني)",
    "difficulty": "sheet",
    "type": "bridge_two_step",
    "fromBase": 16,
    "toBase": 8,
    "inputVal": "E16",
    "step1Expected": "111000010110",
    "step2Expected": "7026",
    "prompt": "حوّل <strong>(E16)₁₆</strong> إلى ثماني عبر <strong>الجسر الثنائي</strong>:",
    "solutionHtml": "خطوة 1: فك كل حرف لـ 4 بت (8 4 2 1):<br>E (14) → 1110 | 1 → 0001 | 6 → 0110 ➔ 111000010110₂.<br>خطوة 2: تجميع كل 3 بت من اليمين:<br>110 = 6 | 010 = 2 | 000 = 0 | 111 = 7.<br>الناتج النهائي: <span class=\"mono\">(7026)₈</span>.",
    "skillLabel": "شيت: تحويل E16 من سادس عشر لثماني"
  },
  {
    "sheetId": "s_q_hex389_bin",
    "secNum": 7,
    "stageId": "hex2bin",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (سادس عشر لثنائي)",
    "difficulty": "sheet",
    "type": "switchboard_grouped",
    "inputVal": "389",
    "groupSize": 4,
    "weights": [
      8,
      4,
      2,
      1
    ],
    "expected": "001110001001",
    "prompt": "حوّل <strong>(389)₁₆</strong> من الشيت إلى ثنائي بتمثيل كل خانة بـ 4 مفاتيح ثنائية:",
    "solutionHtml": "طريقة 4 بت (8 4 2 1):<br>• 3 = 2 + 1 ➔ <span class=\"mono\">0011</span><br>• 8 = 8 ➔ <span class=\"mono\">1000</span><br>• 9 = 8 + 1 ➔ <span class=\"mono\">1001</span><br>الناتج مجمعاً: <span class=\"mono\">001110001001₂</span>.",
    "skillLabel": "شيت: تحويل 389 لثنائي"
  },
  {
    "sheetId": "s_bridge_hex389_oct",
    "secNum": 11,
    "stageId": "hex2oct",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال إضافي من الشيت (سادس عشر لثماني)",
    "difficulty": "sheet",
    "type": "bridge_two_step",
    "fromBase": 16,
    "toBase": 8,
    "inputVal": "389",
    "step1Expected": "001110001001",
    "step2Expected": "1611",
    "prompt": "حوّل <strong>(389)₁₆</strong> إلى ثماني عبر <strong>الجسر الثنائي</strong>:",
    "solutionHtml": "خطوة 1: الثنائي هو 001110001001₂.<br>خطوة 2: تجميع كل 3 بت من اليمين (4 2 1):<br>001 = 1 | 001 = 1 | 110 = 6 | 001 = 1.<br>الناتج النهائي: <span class=\"mono\">(1611)₈</span>.",
    "skillLabel": "شيت: تحويل 389 من سادس عشر لثماني"
  },
  {
    "sheetId": "s_th_bits_0_9999",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال مراجعة الشيت: حساب عدد البتات",
    "difficulty": "sheet",
    "type": "multiple_choice",
    "prompt": "من مراجعة الشيت: كم عدد البتات (Bits) اللازمة لتمثيل الأرقام في المدى من <strong>0 إلى 9999</strong>؟",
    "displayHtml": "<span class=\"big-number\">Range: 0 → 9999</span>",
    "choices": [
      {
        "text": "14 bit (لأن 2¹⁴ = 16384 ≥ 10000)",
        "correct": true
      },
      {
        "text": "13 bit (لأن 2¹³ = 8192)",
        "correct": false
      },
      {
        "text": "10 bit (لأن 10³ = 1000)",
        "correct": false
      },
      {
        "text": "16 bit فقط",
        "correct": false
      }
    ],
    "expected": "14 bit (لأن 2¹⁴ = 16384 ≥ 10000)",
    "solutionHtml": "لحساب عدد البتات لتمثيل N قيمة:<br>• عدد القيم من 0 إلى 9999 هو 10000 قيمة.<br>• نحتاج 2ⁿ ≥ 10000.<br>• 2¹³ = 8192 (أقل من 10000 فلا تكفي).<br>• 2¹⁴ = 16384 ≥ 10000.<br>إذن نحتاج <strong>14 بت</strong>.",
    "skillLabel": "مفاهيم: حساب البتات لمدى معين"
  },
  {
    "sheetId": "s_th_rev_c_bin",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال مراجعة الشيت: أكمل الفراغ",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1"
    ],
    "placeholder": "مثال: 1100",
    "prompt": "من مراجعة الشيت (Complete): ما هو المكافئ الثنائي للحرف <strong>(C)₁₆</strong>؟",
    "displayHtml": "<span class=\"big-number\">C<sub>16</sub> = (?)<sub>2</sub></span>",
    "expected": "1100",
    "solutionHtml": "في النظام السادس عشر:<br>• A = 10, B = 11, <strong>C = 12</strong>.<br>• 12 = 8 + 4 ➔ <span class=\"mono\">1100₂</span>.",
    "skillLabel": "مراجعة شيت: C16 لثنائي"
  },
  {
    "sheetId": "s_th_rev_cc_dec",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال مراجعة الشيت: أكمل الفراغ",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "placeholder": "مثال: 204",
    "prompt": "من مراجعة الشيت (Complete): ما هو المكافئ العشري للعدد <strong>(CC)₁₆</strong>؟",
    "displayHtml": "<span class=\"big-number\">CC<sub>16</sub> = (?)<sub>10</sub></span>",
    "expected": "204",
    "solutionHtml": "• الخانة الأولى: C × 16⁰ = 12 × 1 = 12<br>• الخانة الثانية: C × 16¹ = 12 × 16 = 192<br>• المجموع: 192 + 12 = <span class=\"mono\">204₁₀</span>.",
    "skillLabel": "مراجعة شيت: CC16 لعشري"
  },
  {
    "sheetId": "s_th_rev_15_hex",
    "secNum": 13,
    "stageId": "concepts",
    "fromSheet": true,
    "sheetSectionTitle": "سؤال مراجعة الشيت: أكمل الفراغ",
    "difficulty": "sheet",
    "type": "typing",
    "keypad": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "placeholder": "مثال: F",
    "prompt": "من مراجعة الشيت (Complete): ما هو المكافئ في النظام السادس عشر للعدد <strong>(15)₁₀</strong>؟",
    "displayHtml": "<span class=\"big-number\">15<sub>10</sub> = (?)<sub>16</sub></span>",
    "expected": "F",
    "solutionHtml": "في النظام السادس عشر، الأعداد من 10 إلى 15 تُمثل بحروف: A=10, B=11, C=12, D=13, E=14, <strong>F=15</strong>.",
    "skillLabel": "مراجعة شيت: 15 لعشري"
  }
];

    const ACHIEVEMENTS = [
  {
    "id": "first_win",
    "label": "🌟 أول خطوة صحيحة",
    "labelEn": "🌟 First Win",
    "desc": "حل أول تحدٍ بنجاح",
    "descEn": "Solve first challenge correctly"
  },
  {
    "id": "streak_5",
    "label": "🔥 سلسلة نارية (5)",
    "labelEn": "🔥 Streak Fire (5)",
    "desc": "5 إجابات صحيحة متتالية",
    "descEn": "5 consecutive correct answers"
  },
  {
    "id": "frac_master",
    "label": "⚖️ خبير الكسور",
    "labelEn": "⚖️ Fractions Master",
    "desc": "إتقان سؤال كسري صحيح",
    "descEn": "Master fractional conversion problems"
  },
  {
    "id": "hex_lord",
    "label": "🔠 سيد السادس عشر",
    "labelEn": "🔠 Hexadecimal Ace",
    "desc": "إكمال مستوى في السادس عشر",
    "descEn": "Complete a hexadecimal level"
  },
  {
    "id": "bridge_master",
    "label": "🌉 سيد الجسر الثنائي",
    "labelEn": "🌉 Binary Bridge Master",
    "desc": "إتقان التحويل بين الثماني والسادس عشر",
    "descEn": "Master Octal ↔ Hexadecimal conversions"
  },
  {
    "id": "sheet_champ",
    "label": "🎓 بطل شيت الكلية",
    "labelEn": "🎓 Sheet Champion",
    "desc": "حل شيت الكلية (توتوريال 3) بنجاح",
    "descEn": "Solve all tutorial sheet questions"
  },
  {
    "id": "trap_hunter",
    "label": "🛡️ صائد الأخطاء الشائعة",
    "labelEn": "🛡️ Trap Hunter",
    "desc": "كشف خطأ شائع بنجاح",
    "descEn": "Detect and correct tricky exam traps"
  },
  {
    "id": "exam_champ",
    "label": "🏆 بطل المختبر",
    "labelEn": "🏆 Lab Champion",
    "desc": "اجتياز الاختبار النهائي بنسبة 80%+",
    "descEn": "Pass final exam with 80%+ score"
  },
  {
    "id": "sheet_master",
    "label": "🏛️ خبير شيت التحويلات",
    "labelEn": "🏛️ Sheet Master",
    "desc": "اجتياز امتحان شيت الكلية الشامل بنسبة 75%+",
    "descEn": "Pass full sheet exam with 75%+ score"
  },
  {
    "id": "midterm_ace",
    "label": "🎯 متفوق الميدتيرم",
    "labelEn": "🎯 Midterm Ace",
    "desc": "الحصول على 85%+ في اختبار الميدتيرم التجريبي",
    "descEn": "Score 85%+ in simulated midterm exam"
  }
];

    const RANKS = [
      { minXp: 0, title: 'مبتدئ الأرقام', titleEn: 'Number Rookie' },
      { minXp: 150, title: 'مستكشف الثنائي', titleEn: 'Binary Explorer' },
      { minXp: 350, title: 'خبير الثماني والسادس عشر', titleEn: 'Octal & Hex Specialist' },
      { minXp: 650, title: 'مهندس الجسر الثنائي', titleEn: 'Binary Bridge Engineer' },
      { minXp: 1000, title: 'بطل الأنظمة العددية', titleEn: 'Number Systems Champion' },
      { minXp: 1500, title: 'أستاذ التحويلات الرقمية', titleEn: 'Digital Conversions Master' }
    ];

    function defaultState() {
      return {
        xp: 0,
        streak: 0,
        bestStreak: 0,
        completed: {}, // { 'dec2bin_easy': true, ... }
        sheetSolved: {},
        badges: [],
        mistakes: [], // [{ id, stageId, difficulty, skillLabel, promptSummary, count }]
        skillStats: {} // { stageId: { ok: 0, err: 0 } }
      };
    }

    let state = loadState();

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        return Object.assign(defaultState(), JSON.parse(raw));
      } catch (e) {
        return defaultState();
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
      renderHud();
    }

    function unlockBadge(id) {
      if (!state.badges.includes(id)) {
        state.badges.push(id);
        saveState();
      }
    }

    // =========================================================================
    // 3. MATH HELPERS & NORMALIZERS
    // =========================================================================
    function normalizeArabicInput(str) {
      const arabicNums = '٠١٢٣٤٥٦٧٨٩';
      return String(str)
        .trim()
        .replace(/[٠-٩]/g, d => String(arabicNums.indexOf(d)))
        .replace(/[٫,]/g, '.')
        .replace(/\s+/g, '')
        .toUpperCase();
    }

    function randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function decIntToBin(n) {
      return n.toString(2);
    }

    function decFracToBin(val) {
      const intPart = Math.floor(val);
      let frac = +(val - intPart).toFixed(6);
      let intBin = intPart.toString(2);
      if (frac === 0) return intBin;
      let fracBin = '';
      let guard = 0;
      while (frac > 0 && guard < 6) {
        frac = +(frac * 2).toFixed(6);
        if (frac >= 1) {
          fracBin += '1';
          frac = +(frac - 1).toFixed(6);
        } else {
          fracBin += '0';
        }
        guard++;
      }
      return intBin + '.' + fracBin;
    }

    function explainDecFracSteps(val) {
      const intPart = Math.floor(val);
      const intBin = intPart.toString(2);
      let frac = +(val - intPart).toFixed(6);
      const lines = [];
      lines.push(`1) <strong>الجزء الصحيح (${intPart}):</strong> بالتحويل للأوزان يعطي <span class="mono">${intBin}</span>.`);
      if (frac > 0) {
        lines.push(`2) <strong>الجزء الكسري (${frac}):</strong> نضرب في 2 ونقرأ الصحيح <strong>من أعلى لأسفل</strong>:`);
        let cur = frac;
        let bits = '';
        let step = 0;
        while (cur > 0 && step < 6) {
          const prod = +(cur * 2).toFixed(6);
          const bit = prod >= 1 ? 1 : 0;
          bits += bit;
          lines.push(`&nbsp;&nbsp;• <span class="mono">${cur} × 2 = ${prod.toFixed(3).replace(/0+$/,'').replace(/\.$/,'')}</span> ← نأخذ <strong>${bit}</strong>`);
          cur = +(prod - bit).toFixed(6);
          step++;
        }
        lines.push(`3) ندمج الجزأين بالعلامة العشرية: <span class="mono">(${intBin}.${bits})₂</span>.`);
      }
      return lines.join('<br>');
    }

    function explainDecIntWeights(n) {
      const bin = n.toString(2);
      const used = [];
      for (let i = 0; i < bin.length; i++) {
        if (bin[i] === '1') {
          used.push(Math.pow(2, bin.length - 1 - i));
        }
      }
      return `الأوزان المستخدمة لجمع <strong>${n}</strong> هي: <span class="mono">${used.join(' + ')} = ${n}</span>.<br>نضع <strong>1</strong> تحت كل وزن استخدمناه و<strong>0</strong> تحت الباقي ← الناتج: <span class="mono">(${bin})₂</span>.`;
    }

    function explainBinToDec(binStr) {
      const [intPart, fracPart] = binStr.split('.');
      const terms = [];
      let total = 0;
      for (let i = 0; i < intPart.length; i++) {
        const p = intPart.length - 1 - i;
        if (intPart[i] === '1') {
          const v = Math.pow(2, p);
          terms.push(`2<sup>${p}</sup> (${v})`);
          total += v;
        }
      }
      if (fracPart) {
        for (let j = 0; j < fracPart.length; j++) {
          const p = -(j + 1);
          if (fracPart[j] === '1') {
            const v = Math.pow(2, p);
            terms.push(`2<sup>${p}</sup> (${v})`);
            total += v;
          }
        }
      }
      return `نأخذ الخانات التي تساوي <strong>1</strong> فقط ونتجاهل الأصفار:<br><span class="mono">${terms.join(' + ')} = <strong>${total}</strong></span>.`;
    }

    function padLeftToMultiple(bin, size) {
      const rem = bin.length % size;
      const padCount = rem === 0 ? 0 : size - rem;
      return { padded: '0'.repeat(padCount) + bin, padCount };
    }

    function splitGroups(bin, size) {
      const { padded, padCount } = padLeftToMultiple(bin, size);
      const groups = [];
      for (let i = 0; i < padded.length; i += size) {
        groups.push(padded.slice(i, i + size));
      }
      return { padded, padCount, groups };
    }

    // =========================================================================
    // 4. QUESTION FACTORY (Curated Video Examples + Smart Procedural Generator)
    // =========================================================================
    function makeDec2BinQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const n = pick([6, 9, 10, 12, 13, 14, 19, 21, 25, 27]);
        const bitCount = n >= 16 ? 5 : 4;
        return {
          stageId: 'dec2bin',
          difficulty,
          isAdaptive,
          type: 'switchboard_dec',
          prompt: 'استخدم <strong>طريقة تنوير الأوزان</strong> لتحويل العدد العشري التالي إلى النظام الثنائي:',
          displayHtml: `<span class="big-number">${n}<sub>10</sub></span>`,
          targetNum: n,
          bitCount,
          showWeights: true,
          showSumHint: true,
          expected: n.toString(2).padStart(bitCount, '0'),
          solutionHtml: explainDecIntWeights(n),
          skillLabel: 'تحويل العشري الصحيح بالأوزان'
        };
      }

      if (difficulty === 'medium') {
        const useVideo = !isAdaptive && Math.random() < 0.45;
        const n = useVideo ? 150 : randInt(35, 220);
        const mode = Math.random() < 0.55 ? 'switchboard_dec' : 'typing';
        const bitCount = n >= 128 ? 8 : (n >= 64 ? 7 : 6);
        if (mode === 'switchboard_dec') {
          return {
            stageId: 'dec2bin',
            difficulty,
            isAdaptive,
            isVideoExample: useVideo,
            type: 'switchboard_dec',
            prompt: 'نوّر الأوزان الصحيحة لتكوين العدد العشري التالي بالثنائي (جرّب دون مساعدة الجمع!):',
            displayHtml: `<span class="big-number">${n}<sub>10</sub></span>`,
            targetNum: n,
            bitCount,
            showWeights: true,
            showSumHint: false,
            expected: n.toString(2).padStart(bitCount, '0'),
            solutionHtml: explainDecIntWeights(n),
            skillLabel: 'تحويل أعداد عشرية متوسطة للثنائي'
          };
        }
        return {
          stageId: 'dec2bin',
          difficulty,
          isAdaptive,
          isVideoExample: useVideo,
          type: 'typing',
          keypad: ['0', '1'],
          placeholder: 'مثال: 10010110',
          prompt: 'حوّل العدد العشري التالي إلى النظام الثنائي (بالقسمة على 2 أو بالأوزان) واكتب الناتج:',
          displayHtml: `<span class="big-number">${n}<sub>10</sub></span>`,
          expected: n.toString(2),
          checkFn: (ans) => ans.replace(/^0+(?=\d)/, '') === n.toString(2),
          diagnoseFn: (ans) => {
            const rev = n.toString(2).split('').reverse().join('');
            if (ans === rev && rev !== n.toString(2)) {
              return 'تنبيه مهم! يبدو أنك قرأت بواقي القسمة من أعلى إلى أسفل. في الأعداد الصحيحة نقرأ دائمًا <strong>من أسفل إلى أعلى</strong>!';
            }
            if (/[^01]/.test(ans)) return 'النظام الثنائي يقبل الرقمين 0 و 1 فقط.';
            return 'راجع مجموع الأوزان المقابلة للوحايد في إجابتك وتأكد من تطابقها مع العدد المطلوب.';
          },
          solutionHtml: explainDecIntWeights(n),
          skillLabel: 'كتابة ناتج العشري إلى الثنائي'
        };
      }

      // Hard: Fractions or Mistake Detection
      if (!isAdaptive && Math.random() < 0.28) {
        return {
          stageId: 'dec2bin',
          difficulty: 'hard',
          isAdaptive,
          type: 'choice',
          isTrap: true,
          prompt: '<strong>تحدي كشف الخطأ:</strong> حاول طالب تحويل <span class="mono">(12.25)₁₀</span> فكتب الناتج <span class="mono">(1100.10)₂</span>. ما الخطأ الذي وقع فيه؟',
          displayHtml: `<span class="big-number">12.25<sub>10</sub> → 1100.10<sub>2</sub> ❌</span>`,
          choices: [
            { text: 'قرأ ناتج ضرب الكسر (0.25) من أسفل لأعلى بدل من أعلى لأسفل', correct: true },
            { text: 'أخطأ في تحويل الجزء الصحيح (12)', correct: false },
            { text: 'نسي ضرب الجزء الكسري في 8', correct: false },
            { text: 'الإجابة صحيحة ولا يوجد خطأ', correct: false }
          ],
          solutionHtml: 'في الكسور نضرب في 2 ونقرأ الأرقام الصحيحة <strong>من أعلى إلى أسفل</strong>: <span class="mono">0.25×2=0.5 (0)</span> ثم <span class="mono">0.5×2=1.0 (1)</span>، إذن الكسر هو <span class="mono">.01</span> وليس <span class="mono">.10</span>.',
          skillLabel: 'اتجاه القراءة في الكسور العشرية'
        };
      }

      const useVideoFrac = !isAdaptive && Math.random() < 0.45;
      const fracPool = [0.25, 0.5, 0.75, 0.125, 0.375, 0.625];
      const val = useVideoFrac ? 12.25 : +(randInt(5, 25) + pick(fracPool)).toFixed(3);
      const expected = decFracToBin(val);
      return {
        stageId: 'dec2bin',
        difficulty: 'hard',
        isAdaptive,
        isVideoExample: useVideoFrac,
        isFraction: true,
        type: 'typing',
        keypad: ['0', '1', '.'],
        placeholder: 'مثال: 1100.01',
        prompt: 'حوّل <strong>العدد الكسري</strong> التالي من العشري إلى الثنائي (لا تنسَ العلامة العشرية!):',
        displayHtml: `<span class="big-number">${val}<sub>10</sub></span>`,
        expected,
        checkFn: (ans) => {
          const clean = ans.replace(/^0+(?=\d)/, '');
          return clean === expected;
        },
        diagnoseFn: (ans) => {
          if (!ans.includes('.')) return 'لقد نسيت وضع العلامة العشرية (.) للفصل بين الجزء الصحيح والجزء الكسري!';
          const [iAns, fAns] = ans.split('.');
          const [iExp, fExp] = expected.split('.');
          if (iAns.replace(/^0+(?=\d)/, '') === iExp && fAns === fExp.split('').reverse().join('') && fAns !== fExp) {
            return 'الجزء الصحيح ممتاز! لكنك عكست اتجاه قراءة الجزء الكسري — تذكر أن الضرب في 2 يُقرأ <strong>من أعلى إلى أسفل</strong>.';
          }
          if (iAns.replace(/^0+(?=\d)/, '') !== iExp) return 'راجع تحويل الجزء الصحيح قبل العلامة العشرية أولًا.';
          return 'الجزء الصحيح سليم، راجع خطوات ضرب الجزء الكسري في 2.';
        },
        solutionHtml: explainDecFracSteps(val),
        skillLabel: 'تحويل الكسور من العشري إلى الثنائي'
      };
    }

    function makeBin2DecQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const useVideo = !isAdaptive && Math.random() < 0.4;
        const n = useVideo ? 12 : randInt(5, 15);
        const bin = n.toString(2).padStart(4, '0');
        return {
          stageId: 'bin2dec',
          difficulty,
          isAdaptive,
          isVideoExample: useVideo,
          type: 'highlight_sum',
          prompt: 'اضغط على خانات <strong>الوحايد (1)</strong> لتحديدها (كما في نصيحة الامتحان)، ثم اكتب مجموع أوزانها العشري:',
          binStr: bin,
          expected: String(n),
          checkFn: (ans) => Number(ans) === n,
          diagnoseFn: () => 'تأكد من جمع الأوزان الموجودة فوق خانات الرقم (1) فقط وتجاهل الأصفار (0).',
          solutionHtml: explainBinToDec(bin),
          skillLabel: 'تحويل الثنائي القصير إلى عشري'
        };
      }

      if (difficulty === 'medium') {
        const n = randInt(25, 190);
        const bin = n.toString(2);
        return {
          stageId: 'bin2dec',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9'],
          placeholder: 'اكتب القيمة العشرية...',
          prompt: 'حوّل الرقم الثنائي التالي إلى النظام العشري بجمع قوى العدد 2 للوحايد فقط:',
          displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
          expected: String(n),
          checkFn: (ans) => Number(ans) === n,
          diagnoseFn: () => 'ابدأ الترقيم من اليمين بالقوة 2⁰=1 ثم ضاعفها (2، 4، 8، 16، 32...) واجمع ما فوق الوحايد فقط.',
          solutionHtml: explainBinToDec(bin),
          skillLabel: 'تحويل الثنائي الطويل إلى عشري'
        };
      }

      // Hard: Fractional Binary -> Decimal
      const useVideo = !isAdaptive && Math.random() < 0.45;
      const fracBits = pick(['01', '1', '11', '101', '011', '001']);
      const intVal = useVideo ? 12 : randInt(5, 29);
      const binStr = useVideo ? '1100.01' : `${intVal.toString(2)}.${fracBits}`;
      const [ip, fp] = binStr.split('.');
      let expectedNum = parseInt(ip, 2);
      for (let i = 0; i < fp.length; i++) {
        if (fp[i] === '1') expectedNum += Math.pow(2, -(i + 1));
      }
      expectedNum = +expectedNum.toFixed(4);

      return {
        stageId: 'bin2dec',
        difficulty: 'hard',
        isAdaptive,
        isVideoExample: useVideo,
        isFraction: true,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','8','9','.'],
        placeholder: 'مثال: 12.25',
        prompt: 'حوّل <strong>الرقم الثنائي الكسري</strong> التالي إلى عشري (تذكر: القوى بعد العلامة هي 0.5 ثم 0.25 ثم 0.125):',
        displayHtml: `<span class="big-number">${binStr}<sub>2</sub></span>`,
        expected: String(expectedNum),
        checkFn: (ans) => Math.abs(parseFloat(ans) - expectedNum) < 0.0001,
        diagnoseFn: (ans) => {
          if (!ans.includes('.')) return 'الرقم يحتوي على كسر بعد العلامة! لا تنسَ حساب القوى السالبة (2⁻¹=0.5، 2⁻²=0.25، 2⁻³=0.125).';
          return 'تأكد من ترتيب القوى السالبة من اليسار لليمين بعد النقطة: أول خانة = 0.5، الثانية = 0.25، الثالثة = 0.125.';
        },
        solutionHtml: explainBinToDec(binStr),
        skillLabel: 'تحويل الكسور الثنائية إلى عشري'
      };
    }

    function makeOct2BinQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const d1 = randInt(1, 7);
        const d2 = randInt(0, 7);
        const oct = `${d1}${d2}`;
        const expected = d1.toString(2).padStart(3,'0') + d2.toString(2).padStart(3,'0');
        return {
          stageId: 'oct2bin',
          difficulty,
          isAdaptive,
          type: 'switchboard_grouped',
          groupSize: 3,
          symbols: [String(d1), String(d2)],
          weights: [4, 2, 1],
          showWeights: true,
          prompt: 'فكّ كل رقم ثماني إلى <strong>3 خانات ثنائية</strong> بطريقة التنوير (أوزان 4 2 1):',
          displayHtml: `<span class="big-number">${oct}<sub>8</sub></span>`,
          expected,
          solutionHtml: `نفك كل رقم لـ 3 خانات:<br>• <span class="mono">${d1} → ${d1.toString(2).padStart(3,'0')}</span><br>• <span class="mono">${d2} → ${d2.toString(2).padStart(3,'0')}</span><br>الناتج: <span class="mono">(${expected})₂</span>.`,
          skillLabel: 'تفكيك الثماني بأوزان (4 2 1)'
        };
      }

      if (difficulty === 'medium') {
        const useVideo = !isAdaptive && Math.random() < 0.45;
        const oct = useVideo ? '413' : `${randInt(1,7)}${randInt(0,7)}${randInt(0,7)}`;
        const syms = oct.split('');
        const expected = syms.map(d => parseInt(d, 8).toString(2).padStart(3,'0')).join('');
        return {
          stageId: 'oct2bin',
          difficulty,
          isAdaptive,
          isVideoExample: useVideo,
          type: 'switchboard_grouped',
          groupSize: 3,
          symbols: syms,
          weights: [4, 2, 1],
          showWeights: true,
          prompt: 'حوّل العدد الثماني التالي إلى ثنائي بتحديد الـ 3 خانات لكل رقم:',
          displayHtml: `<span class="big-number">${oct}<sub>8</sub></span>`,
          expected,
          solutionHtml: syms.map(d => `• <span class="mono">${d} → ${parseInt(d,8).toString(2).padStart(3,'0')}</span>`).join('<br>') + `<br>الناتج: <span class="mono">(${expected})₂</span>.`,
          skillLabel: 'تحويل عدد ثماني من 3 أرقام للثنائي'
        };
      }

      // Hard: Direct typing of 3-4 digit octal (including 0 inside) without switches
      const oct = `${randInt(4,7)}${pick([0,1,2])}${randInt(3,7)}${randInt(0,7)}`;
      const syms = oct.split('');
      const expected = syms.map(d => parseInt(d, 8).toString(2).padStart(3,'0')).join('');
      return {
        stageId: 'oct2bin',
        difficulty: 'hard',
        isAdaptive,
        type: 'typing',
        keypad: ['0', '1', ' '],
        placeholder: 'مثال: 100 001 011',
        prompt: 'حوّل العدد الثماني التالي إلى ثنائي مباشرة بالكتابة (احذر من نسيان الأصفار داخل كل مجموعة من 3 خانات!):',
        displayHtml: `<span class="big-number">${oct}<sub>8</sub></span>`,
        expected,
        checkFn: (ans) => ans === expected || ans === expected.replace(/^0+/, ''),
        diagnoseFn: (ans) => {
          if (ans.length < expected.length - 2) return 'إجابتك أقصر من المتوقع! تذكر أن كل رقم ثماني (حتى 0 و 1) يجب أن يُكتب في <strong>3 خانات كاملة</strong> مثل 000 و 001.';
          return 'تأكد من تمثيل كل رقم منفردًا بأوزان (4 2 1) ثم رصّ المجموعات بنفس الترتيب.';
        },
        solutionHtml: syms.map(d => `• <span class="mono">${d} → ${parseInt(d,8).toString(2).padStart(3,'0')}</span>`).join('<br>') + `<br>الناتج الكامل: <span class="mono">(${expected})₂</span>.`,
        skillLabel: 'كتابة الثماني إلى ثنائي مع الأصفار الداخلية'
      };
    }

    function makeBin2OctQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const oct = `${randInt(1,7)}${randInt(1,7)}`;
        const bin = oct.split('').map(d => parseInt(d,8).toString(2).padStart(3,'0')).join('');
        return {
          stageId: 'bin2oct',
          difficulty,
          isAdaptive,
          type: 'grouping',
          groupSize: 3,
          weightsLabel: '4 2 1',
          binStr: bin,
          prompt: 'قسّمنا الرقم الثنائي من اليمين إلى مجموعات من <strong>3 خانات</strong>. احسب قيمة كل مجموعة بالأوزان (4 2 1):',
          displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
          expected: oct,
          solutionHtml: `المجموعات من اليسار لليمين:<br>` + splitGroups(bin, 3).groups.map(g => `• <span class="mono">${g}</span> = <strong>${parseInt(g,2)}</strong>`).join('<br>') + `<br>الناتج: <span class="mono">(${oct})₈</span>.`,
          skillLabel: 'تجميع الثنائي إلى ثماني (مجموعات مكتملة)'
        };
      }

      if (difficulty === 'medium') {
        const useVideo = !isAdaptive && Math.random() < 0.45;
        const bin = useVideo ? '1100001011' : ('1' + Array.from({length: pick([6,7,9])}, () => randInt(0,1)).join(''));
        const { groups, padCount } = splitGroups(bin, 3);
        const oct = groups.map(g => parseInt(g, 2).toString(8)).join('');
        return {
          stageId: 'bin2oct',
          difficulty,
          isAdaptive,
          isVideoExample: useVideo,
          type: 'grouping',
          groupSize: 3,
          weightsLabel: '4 2 1',
          binStr: bin,
          prompt: `انتبه! العدد يحتاج إكمال <strong>${padCount} أصفار على اليسار</strong> لتكتمل كل مجموعة من 3 خانات. أوجد الرقم الثماني لكل مجموعة:`,
          displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
          expected: oct,
          solutionHtml: `التقسيم من اليمين وإكمال اليسار بـ ${padCount} صفر:<br>` + groups.map(g => `• <span class="mono">[${g}]</span> = <strong>${parseInt(g,2)}</strong>`).join('<br>') + `<br>الناتج: <span class="mono">(${oct})₈</span>.`,
          skillLabel: 'تجميع الثنائي للثماني مع إكمال أصفار اليسار'
        };
      }

      // Hard: Either Trap Question or Unassisted Typing with padding
      if (!isAdaptive && Math.random() < 0.3) {
        return {
          stageId: 'bin2oct',
          difficulty: 'hard',
          isAdaptive,
          type: 'choice',
          isTrap: true,
          prompt: '<strong>تحدي كشف الخطأ:</strong> لتحويل <span class="mono">(11011)₂</span> إلى الثماني، قسّمها طالب من اليسار هكذا: <span class="mono">[110] [110]</span> فحصل على <span class="mono">(66)₈</span>. ما الصواب؟',
          displayHtml: `<span class="big-number">11011<sub>2</sub> → (?)<sub>8</sub></span>`,
          choices: [
            { text: 'نبدأ التجميع من اليمين ونضيف صفرًا على اليسار: [011] [011] ← الناتج (33)₈', correct: true },
            { text: 'إجابته صحيحة لأن إضافة صفر على اليمين لا تغير الرقم', correct: false },
            { text: 'نجمع كل 4 خانات وليس 3 خانات', correct: false },
            { text: 'نحذف الخانتين الزائدتين على اليمين', correct: false }
          ],
          solutionHtml: 'القاعدة الذهبية: التجميع دائمًا <strong>من اليمين لليسار</strong>، وإضافة الأصفار تكون <strong>على اليسار فقط</strong>: <span class="mono">[011] [011] = (33)₈</span>.',
          skillLabel: 'قاعدة التجميع من اليمين للثماني'
        };
      }

      const bin = '1' + Array.from({length: pick([7, 9, 10])}, () => randInt(0,1)).join('');
      const { groups } = splitGroups(bin, 3);
      const oct = groups.map(g => parseInt(g, 2).toString(8)).join('');
      return {
        stageId: 'bin2oct',
        difficulty: 'hard',
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7'],
        placeholder: 'مثال: 1413',
        prompt: 'قسّم الرقم الثنائي بنفسك <strong>من اليمين لليسار</strong> إلى ثلاثيات وحوّله إلى النظام الثماني:',
        displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
        expected: oct,
        checkFn: (ans) => ans.replace(/^0+(?=\d)/, '') === oct.replace(/^0+(?=\d)/, ''),
        diagnoseFn: (ans) => {
          if (/[89]/.test(ans)) return 'مستحيل! النظام الثماني يحتوي على الأرقام من 0 إلى 7 فقط، ولا يوجد به 8 أو 9.';
          return 'تأكد أنك بدأت التجميع من اليمين لليسار (3 خانات لكل مجموعة) وأضفت الأصفار الناقصة على اليسار فقط.';
        },
        solutionHtml: `التقسيم من اليمين: <span class="mono">${groups.map(g => '['+g+']').join(' ')}</span><br>` + groups.map(g => `• <span class="mono">${g}</span> = <strong>${parseInt(g,2)}</strong>`).join('<br>') + `<br>الناتج: <span class="mono">(${oct})₈</span>.`,
        skillLabel: 'التحويل المباشر من الثنائي للثماني'
      };
    }

    function makeHex2BinQuestion(difficulty, isAdaptive = false) {
      const hexChars = '0123456789ABCDEF';
      if (difficulty === 'easy') {
        const h1 = pick(['A','B','C','D','E','F']);
        const h2 = pick(['1','2','3','5','7','9']);
        const hex = h1 + h2;
        const expected = parseInt(h1,16).toString(2).padStart(4,'0') + parseInt(h2,16).toString(2).padStart(4,'0');
        return {
          stageId: 'hex2bin',
          difficulty,
          isAdaptive,
          type: 'switchboard_grouped',
          groupSize: 4,
          symbols: [h1, h2],
          weights: [8, 4, 2, 1],
          showWeights: true,
          prompt: 'استخدم <strong>طريقة التنوير</strong> (4 خانات بأوزان 8 4 2 1) لتحويل العدد السادس عشر التالي إلى ثنائي:',
          displayHtml: `<span class="big-number">${hex}<sub>16</sub></span>`,
          expected,
          solutionHtml: [h1, h2].map(c => `• <span class="mono">${c} (${parseInt(c,16)}) → ${parseInt(c,16).toString(2).padStart(4,'0')}</span>`).join('<br>') + `<br>الناتج: <span class="mono">(${expected})₂</span>.`,
          skillLabel: 'تفكيك رموز السادس عشر بأوزان (8 4 2 1)'
        };
      }

      if (difficulty === 'medium') {
        const useVideo = !isAdaptive && Math.random() < 0.45;
        const hex = useVideo ? 'A1F' : (pick(['A','B','C','D','E','F']) + pick(['0','1','4','7','9']) + pick(['8','B','D','E','F']));
        const syms = hex.split('');
        const expected = syms.map(c => parseInt(c,16).toString(2).padStart(4,'0')).join('');
        return {
          stageId: 'hex2bin',
          difficulty,
          isAdaptive,
          isVideoExample: useVideo,
          type: 'switchboard_grouped',
          groupSize: 4,
          symbols: syms,
          weights: [8, 4, 2, 1],
          showWeights: true,
          prompt: 'حوّل العدد السادس عشر التالي إلى ثنائي (تذكر: A=10, B=11, C=12, D=13, E=14, F=15):',
          displayHtml: `<span class="big-number">${hex}<sub>16</sub></span>`,
          expected,
          solutionHtml: syms.map(c => `• <span class="mono">${c} (${parseInt(c,16)}) → ${parseInt(c,16).toString(2).padStart(4,'0')}</span>`).join('<br>') + `<br>الناتج: <span class="mono">(${expected})₂</span>.`,
          skillLabel: 'تحويل السادس عشر من 3 رموز للثنائي'
        };
      }

      // Hard: Direct typing without switches
      const hex = pick(['9','A','B','C','D','E','F']) + pick(['0','2','5','C']) + pick(['7','A','E','F']);
      const syms = hex.split('');
      const expected = syms.map(c => parseInt(c,16).toString(2).padStart(4,'0')).join('');
      return {
        stageId: 'hex2bin',
        difficulty: 'hard',
        isAdaptive,
        type: 'typing',
        keypad: ['0', '1', ' '],
        placeholder: 'مثال: 1010 0001 1111',
        prompt: 'اكتب المكافئ الثنائي الكامل للعدد السادس عشر التالي مباشرة (كل رمز = 4 خانات):',
        displayHtml: `<span class="big-number">${hex}<sub>16</sub></span>`,
        expected,
        checkFn: (ans) => ans === expected,
        diagnoseFn: (ans) => {
          if (ans.length !== expected.length) return `يجب أن يكون طول الناتج ${expected.length} خانة (${syms.length} رموز × 4 خانات لكل رمز). لا تحذف الأصفار داخل أي مجموعة!`;
          return 'تأكد من قيمة كل حرف (A=10..F=15) ومجموع أوزان (8 4 2 1) لكل رمز.';
        },
        solutionHtml: syms.map(c => `• <span class="mono">${c} (${parseInt(c,16)}) → ${parseInt(c,16).toString(2).padStart(4,'0')}</span>`).join('<br>') + `<br>الناتج: <span class="mono">(${expected})₂</span>.`,
        skillLabel: 'كتابة السادس عشر إلى ثنائي مباشرة'
      };
    }

    function makeBin2HexQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const h1 = pick(['1','2','3','5','9','A','C']);
        const h2 = pick(['A','B','D','E','F']);
        const hex = h1 + h2;
        const bin = parseInt(h1,16).toString(2).padStart(4,'0') + parseInt(h2,16).toString(2).padStart(4,'0');
        return {
          stageId: 'bin2hex',
          difficulty,
          isAdaptive,
          type: 'grouping',
          groupSize: 4,
          weightsLabel: '8 4 2 1',
          binStr: bin,
          prompt: 'احسب قيمة كل مجموعة من <strong>4 خانات</strong> بأوزان (8 4 2 1)، ولا تنسَ تحويل الأرقام من 10 إلى 15 إلى حروف (A–F):',
          displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
          expected: hex,
          solutionHtml: splitGroups(bin, 4).groups.map(g => {
            const v = parseInt(g, 2);
            return `• <span class="mono">${g}</span> = ${v} ${v >= 10 ? `← الحرف <strong>${v.toString(16).toUpperCase()}</strong>` : ''}`;
          }).join('<br>') + `<br>الناتج: <span class="mono">(${hex})₁₆</span>.`,
          skillLabel: 'تجميع الثنائي للسادس عشر (4 خانات)'
        };
      }

      if (difficulty === 'medium') {
        const useVideo = !isAdaptive && Math.random() < 0.45;
        const bin = useVideo ? '1100001011' : ('1' + Array.from({length: pick([8,9,10])}, () => randInt(0,1)).join(''));
        const { groups, padCount } = splitGroups(bin, 4);
        const hex = groups.map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
        return {
          stageId: 'bin2hex',
          difficulty,
          isAdaptive,
          isVideoExample: useVideo,
          type: 'grouping',
          groupSize: 4,
          weightsLabel: '8 4 2 1',
          binStr: bin,
          prompt: `تم تجميع الخانات من اليمين إلى رباعيات مع إكمال اليسار بـ <strong>${padCount} أصفار</strong>. اكتب رمز السادس عشر لكل مجموعة:`,
          displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
          expected: hex,
          solutionHtml: groups.map(g => {
            const v = parseInt(g, 2);
            return `• <span class="mono">[${g}]</span> = ${v} ${v >= 10 ? `← <strong>${v.toString(16).toUpperCase()}</strong>` : ''}`;
          }).join('<br>') + `<br>الناتج: <span class="mono">(${hex})₁₆</span>.`,
          skillLabel: 'تحويل الثنائي للسادس عشر مع إكمال اليسار'
        };
      }

      // Hard: Trap or Direct Typing
      if (!isAdaptive && Math.random() < 0.3) {
        return {
          stageId: 'bin2hex',
          difficulty: 'hard',
          isAdaptive,
          type: 'choice',
          isTrap: true,
          prompt: '<strong>تحدي كشف الخطأ:</strong> حوّل طالب الرقم <span class="mono">(1100001011)₂</span> إلى السادس عشر فكتب <span class="mono">(3011)₁₆</span>. لماذا إجابته خاطئة؟',
          displayHtml: `<span class="big-number">[0011] [0000] [1011] → 3011<sub>16</sub> ❌</span>`,
          choices: [
            { text: 'كتب الرقم 11 كخانتين بدل استبداله بالحرف B؛ الصواب هو (30B)₁₆', correct: true },
            { text: 'المجموعة [0000] تساوي 1 وليس 0', correct: false },
            { text: 'كان يجب تقسيمه إلى 3 خانات بدل 4 خانات', correct: false },
            { text: 'الحرف المقابل للرقم 11 هو A وليس B', correct: false }
          ],
          solutionHtml: 'في النظام السادس عشر، أي ناتج بين 10 و15 يجب كتابته كحرف واحد (<span class="mono">A=10, B=11, C=12, D=13, E=14, F=15</span>). لذلك <span class="mono">1011 = 11 = B</span>، والناتج الصحيح هو <span class="mono">(30B)₁₆</span>.',
          skillLabel: 'عدم الخلط بين الأرقام والحروف في السادس عشر'
        };
      }

      const bin = '1' + Array.from({length: pick([9, 10, 11])}, () => randInt(0,1)).join('');
      const { groups } = splitGroups(bin, 4);
      const hex = groups.map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
      return {
        stageId: 'bin2hex',
        difficulty: 'hard',
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'],
        placeholder: 'مثال: 30B',
        prompt: 'قسّم الرقم الثنائي بنفسك من اليمين إلى مجموعات من <strong>4 خانات</strong> واكتب الناتج بالسادس عشر:',
        displayHtml: `<span class="big-number">${bin}<sub>2</sub></span>`,
        expected: hex,
        checkFn: (ans) => ans.replace(/^0+(?=[0-9A-F])/, '') === hex.replace(/^0+(?=[0-9A-F])/, ''),
        diagnoseFn: (ans) => {
          if (ans.length > groups.length) return 'إجابتك بها خانات أكثر من عدد المجموعات! هل كتبت 10 أو 11 أو 15 كرقمين بدل الحروف A–F؟';
          return 'تأكد من التجميع من اليمين إلى اليسار (كل 4 خانات) واستخدام الأوزان (8 4 2 1) لكل مجموعة مستقلة.';
        },
        solutionHtml: `التقسيم من اليمين: <span class="mono">${groups.map(g => '['+g+']').join(' ')}</span><br>` + groups.map(g => {
          const v = parseInt(g, 2);
          return `• <span class="mono">${g}</span> = ${v}${v>=10 ? ` ← <strong>${v.toString(16).toUpperCase()}</strong>`:''}`;
        }).join('<br>') + `<br>الناتج: <span class="mono">(${hex})₁₆</span>.`,
        skillLabel: 'التحويل المباشر من الثنائي للسادس عشر'
      };
    }

    function makeOct2HexQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const oct = pick(['75', '52', '63', '47', '36', '71', '66', '55', '34', '27']);
        const syms = oct.split('');
        const fullBin = parseInt(oct, 8).toString(2);
        const { groups, padCount } = splitGroups(fullBin, 4);
        const hex = groups.map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
        const expectedSrcBins = syms.map(d => parseInt(d, 8).toString(2).padStart(3, '0'));
        return {
          stageId: 'oct2hex',
          difficulty,
          isAdaptive,
          type: 'bridge_interactive',
          symbols: syms,
          srcWeights: [4, 2, 1],
          srcGroupSize: 3,
          expectedSrcBins,
          targetGroupSize: 4,
          targetWeightsLabel: '8 4 2 1',
          targetGroupsCount: groups.length,
          prompt: 'طبّق <strong>الجسر الثنائي بنفسك بالكامل</strong>: <strong>1)</strong> فك كل رقم ثماني لـ 3 خانات ثنائية بتنوير الأوزان (4 2 1). <strong>2)</strong> اكتب رمز السادس عشر لكل مجموعة (8 4 2 1):',
          displayHtml: `<span class="big-number">${oct}<sub>8</sub> → (?)<sub>16</sub></span>`,
          expected: hex,
          solutionHtml: `
            <strong>الحل الكامل للجسر الثنائي:</strong><br>
            1) فك كل رقم لـ 3 خانات بأوزان (4 2 1):<br>
            ${syms.map(d => `• <span class="mono">${d} → ${parseInt(d,8).toString(2).padStart(3,'0')}</span>`).join('<br>')}<br>
            الرقم الثنائي الكامل: <span class="mono">(${fullBin})₂</span><br>
            2) تجميع رباعيات من اليمين بأوزان (8 4 2 1)${padCount > 0 ? ` مع إكمال اليسار بـ ${padCount} أصفار` : ''}:<br>
            ${groups.map(g => {
              const v = parseInt(g, 2);
              return `• <span class="mono">[${g}]</span> = ${v}${v >= 10 ? ` ← <strong>${v.toString(16).toUpperCase()}</strong>` : ''}`;
            }).join('<br>')}<br>
            الناتج النهائي: <span class="mono">(${hex})₁₆</span>.
          `,
          skillLabel: 'تطبيق الجسر الثنائي بالكامل (فك الخانات وتجميعها تفاعليًا)'
        };
      }

      if (difficulty === 'medium') {
        const usePreset = !isAdaptive && Math.random() < 0.65;
        const oct = usePreset ? pick(['1413', '413', '345', '172', '516', '724', '631', '457', '263', '705']) : `${randInt(1,7)}${randInt(0,7)}${randInt(0,7)}`;
        const isVid = (oct === '1413' || oct === '413');
        const syms = oct.split('');
        const fullBin = parseInt(oct, 8).toString(2);
        const { groups, padCount } = splitGroups(fullBin, 4);
        const hex = groups.map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
        return {
          stageId: 'oct2hex',
          difficulty,
          isAdaptive,
          isVideoExample: isVid,
          type: 'bridge_two_inputs',
          keypad: ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F',' '],
          finalPlaceholder: 'مثال: 30B أو 1D4',
          expectedBin: fullBin,
          expected: hex,
          srcRuleLabel: 'فك كل رقم ثماني لـ 3 خانات بأوزان 4 2 1',
          targetRuleLabel: 'تجميع رباعيات من اليمين بأوزان 8 4 2 1',
          step1Tip: 'فك كل رقم ثماني منفردًا إلى 3 خانات ثنائية كاملة (أوزان 4 2 1).',
          step2Tip: 'قسّم الناتج الثنائي من اليمين لرباعيات بأوزان (8 4 2 1) مع تحويل 10–15 إلى A–F.',
          prompt: isVid
            ? `📌 <strong>مسألة ربط نموذجية:</strong> حوّل العدد الثماني <strong>(${oct})₈</strong> إلى السادس عشر بتطبيق محطة الجسر الثنائي بنفسك:`
            : `حوّل العدد الثماني <strong>(${oct})₈</strong> إلى السادس عشر بنفسك: اكتب السلسلة الثنائية أولاً ثم الناتج النهائي بالسادس عشر:`,
          displayHtml: `<span class="big-number">${oct}<sub>8</sub> → (?)<sub>16</sub></span>`,
          solutionHtml: `
            <strong>الحل الكامل للجسر الثنائي:</strong><br>
            ${isVid ? `<div style="color:var(--warn);margin-bottom:6px;">💡 <em>تلميح: طبّق الجسر الثنائي عبر فك الثماني لـ 3 بت أولاً ثم إعادة التجميع الرباعي!</em></div>` : ''}
            1) فك كل رقم لـ 3 خانات (4 2 1):<br>
            ${syms.map(d => `• <span class="mono">${d} → ${parseInt(d,8).toString(2).padStart(3,'0')}</span>`).join('<br>')}<br>
            الرقم الثنائي: <span class="mono">(${fullBin})₂</span><br>
            2) تجميع رباعيات من اليمين مع إكمال ${padCount} أصفار يسارًا:<br>
            ${groups.map(g => {
              const v = parseInt(g, 2);
              return `• <span class="mono">[${g}]</span> = ${v}${v >= 10 ? ` ← <strong>${v.toString(16).toUpperCase()}</strong>` : ''}`;
            }).join('<br>')}<br>
            الناتج: <span class="mono">(${hex})₁₆</span>.
          `,
          skillLabel: 'كتابة السلسلة الثنائية والناتج النهائي للجسر الثنائي'
        };
      }

      // Hard: Choice Trap or Direct Typing
      if (!isAdaptive && Math.random() < 0.35) {
        return {
          stageId: 'oct2hex',
          difficulty: 'hard',
          isAdaptive,
          type: 'choice',
          isTrap: true,
          prompt: '<strong>تحدي كشف الخطأ:</strong> حوّل طالب العدد <span class="mono">(75)₈</span> مباشرة إلى السادس عشر فكتب <span class="mono">(75)₁₆</span> ظنًا منه أن الأرقام لا تتغير. ما التعليق الصحيح والحل الدقيق؟',
          displayHtml: `<span class="big-number">75<sub>8</sub> → 75<sub>16</sub> ❌</span>`,
          choices: [
            { text: 'خطأ؛ الأساسان 8 و 16 مختلفان ويجب المرور بالجسر الثنائي: (75)₈ = (111101)₂ = [0011] [1101] = (3D)₁₆', correct: true },
            { text: 'إجابته صحيحة تمامًا لأن الأرقام 7 و 5 موجودة في النظامين', correct: false },
            { text: 'الخطأ فقط أنه لم يعكس الترتيب، والصواب هو (57)₁₆', correct: false },
            { text: 'يجب ضرب كل خانة في 8 ثم القسمة على 2 فقط دون المرور بالثنائي', correct: false }
          ],
          expected: '3D',
          solutionHtml: 'لا يمكن نقل الأرقام مباشرة بين الثماني والسادس عشر لاختلاف الأساس. الجسر الثنائي هو الأضمن:<br>1) فك <span class="mono">7=111, 5=101 ← (111101)₂</span>.<br>2) تقسيم رباعي من اليمين: <span class="mono">[0011] [1101] = (3D)₁₆</span>.',
          skillLabel: 'كشف خطأ النقل المباشر بين الثماني والسادس عشر'
        };
      }

      const oct = pick(['172', '345', '75', '264', '516', '371', '462', '607', '52', '63']);
      const syms = oct.split('');
      const fullBin = parseInt(oct, 8).toString(2);
      const { groups, padCount } = splitGroups(fullBin, 4);
      const hex = groups.map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
      return {
        stageId: 'oct2hex',
        difficulty: 'hard',
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'],
        placeholder: 'مثال: 3D أو 1E5',
        prompt: 'حوّل العدد الثماني التالي إلى السادس عشر مباشرة دون أي مساعدة (طبّق الجسر الثنائي بنفسك على المسودة واكتب الناتج النهائي):',
        displayHtml: `<span class="big-number">${oct}<sub>8</sub> → (?)<sub>16</sub></span>`,
        expected: hex,
        checkFn: (ans) => ans.replace(/^0+(?=[0-9A-F])/, '') === hex.replace(/^0+(?=[0-9A-F])/, ''),
        diagnoseFn: (ans) => {
          if (ans === oct) return 'حذارِ! لا يمكنك نقل الأرقام نفسها؛ الأساس 8 يختلف عن 16. استخدم الجسر الثنائي (فك كل رقم لـ 3 خانات ثم جمّع كل 4 خانات من اليمين).';
          if (/[G-Z]/.test(ans)) return 'حروف السادس عشر تتوقف عند F (من A إلى F فقط).';
          return 'تأكد من تطبيق الجسر الثنائي بدقة: فك الثلاثيات (4 2 1) ثم تجميع الرباعيات من اليمين (8 4 2 1) وإكمال اليسار بأصفار.';
        },
        solutionHtml: `
          <strong>الحل الكامل عبر الجسر الثنائي:</strong><br>
          • تفكيك الثلاثيات: ${syms.map(d => `<span class="mono">${d} = ${parseInt(d,8).toString(2).padStart(3,'0')}</span>`).join(' ، ')} ← الثنائي: <span class="mono">(${fullBin})₂</span><br>
          • تقسيم رباعيات من اليمين: <span class="mono">${groups.map(g => '['+g+']').join(' ')}</span><br>
          • قيم الرموز: ${groups.map(g => {
            const v = parseInt(g, 2);
            return `<span class="mono">${g} = ${v}${v >= 10 ? ` (${v.toString(16).toUpperCase()})` : ''}</span>`;
          }).join(' ، ')}<br>
          • الناتج النهائي: <span class="mono">(${hex})₁₆</span>.
        `,
        skillLabel: 'التحويل المباشر من الثماني للسادس عشر بالجسر الثنائي'
      };
    }

    function makeHex2OctQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const hex = pick(['3D', '2A', '1F', '5B', '6C', '7E', '4A', '35', '52', '63']);
        const syms = hex.split('');
        const fullBin = parseInt(hex, 16).toString(2);
        const { groups, padCount } = splitGroups(fullBin, 3);
        const oct = groups.map(g => parseInt(g, 2).toString(8)).join('');
        const expectedSrcBins = syms.map(c => parseInt(c, 16).toString(2).padStart(4, '0'));
        return {
          stageId: 'hex2oct',
          difficulty,
          isAdaptive,
          type: 'bridge_interactive',
          symbols: syms,
          srcWeights: [8, 4, 2, 1],
          srcGroupSize: 4,
          expectedSrcBins,
          targetGroupSize: 3,
          targetWeightsLabel: '4 2 1',
          targetGroupsCount: groups.length,
          prompt: 'طبّق <strong>الجسر الثنائي بنفسك بالكامل</strong>: <strong>1)</strong> فك كل رمز سادس عشر لـ 4 خانات ثنائية بتنوير الأوزان (8 4 2 1). <strong>2)</strong> اكتب الرقم الثماني لكل مجموعة ثلاثية (4 2 1):',
          displayHtml: `<span class="big-number">${hex}<sub>16</sub> → (?)<sub>8</sub></span>`,
          expected: oct,
          solutionHtml: `
            <strong>الحل الكامل للجسر الثنائي:</strong><br>
            1) فك كل رمز لـ 4 خانات بأوزان (8 4 2 1):<br>
            ${syms.map(c => `• <span class="mono">${c} (${parseInt(c,16)}) → ${parseInt(c,16).toString(2).padStart(4,'0')}</span>`).join('<br>')}<br>
            الرقم الثنائي الكامل: <span class="mono">(${fullBin})₂</span><br>
            2) تجميع ثلاثيات من اليمين بأوزان (4 2 1)${padCount > 0 ? ` مع إكمال اليسار بـ ${padCount} أصفار` : ''}:<br>
            ${groups.map(g => `• <span class="mono">[${g}]</span> = <strong>${parseInt(g,2)}</strong>`).join('<br>')}<br>
            الناتج النهائي: <span class="mono">(${oct})₈</span>.
          `,
          skillLabel: 'تطبيق الجسر الثنائي من السادس عشر للثماني تفاعليًا'
        };
      }

      if (difficulty === 'medium') {
        const usePreset = !isAdaptive && Math.random() < 0.65;
        const hex = usePreset ? pick(['30B', 'A1F', '10B', 'B4', '1C8', 'A5', '2E1', 'D6', 'F2', '3C9', '7B', '1A3']) : (pick(['A','B','C','D','E','F']) + pick(['1','4','7','9','A']));
        const isVid = (hex === '30B' || hex === 'A1F' || hex === '10B');
        const syms = hex.split('');
        const fullBin = parseInt(hex, 16).toString(2);
        const { groups, padCount } = splitGroups(fullBin, 3);
        const oct = groups.map(g => parseInt(g, 2).toString(8)).join('');
        return {
          stageId: 'hex2oct',
          difficulty,
          isAdaptive,
          isVideoExample: isVid,
          type: 'bridge_two_inputs',
          keypad: ['0','1','2','3','4','5','6','7',' '],
          finalPlaceholder: 'مثال: 1413 أو 5037',
          expectedBin: fullBin,
          expected: oct,
          srcRuleLabel: 'فك كل رمز سادس عشر لـ 4 خانات بأوزان 8 4 2 1',
          targetRuleLabel: 'تجميع ثلاثيات من اليمين بأوزان 4 2 1',
          step1Tip: 'فك كل رمز سادس عشر منفردًا إلى 4 خانات ثنائية كاملة (أوزان 8 4 2 1).',
          step2Tip: 'قسّم الناتج الثنائي من اليمين لثلاثيات بأوزان (4 2 1) واكتب أرقام الثماني.',
          prompt: isVid
            ? `📌 <strong>مسألة ربط نموذجية:</strong> حوّل العدد السادس عشر <strong>(${hex})₁₆</strong> إلى ثماني بتطبيق محطة الجسر الثنائي بنفسك:`
            : `حوّل العدد السادس عشر <strong>(${hex})₁₆</strong> إلى ثماني بنفسك: اكتب السلسلة الثنائية أولاً ثم الناتج النهائي بالثماني:`,
          displayHtml: `<span class="big-number">${hex}<sub>16</sub> → (?)<sub>8</sub></span>`,
          solutionHtml: `
            <strong>الحل الكامل عبر الجسر الثنائي:</strong><br>
            ${isVid ? `<div style="color:var(--warn);margin-bottom:6px;">💡 <em>تلميح: طبّق الجسر الثنائي عبر فك السادس عشر لـ 4 بت أولاً ثم إعادة التجميع الثلاثي!</em></div>` : ''}
            1) تفكيك رموز السادس عشر إلى 4 خانات ثنائية كاملة:<br>
            ${syms.map(c => `• <span class="mono">${c} (${parseInt(c,16)}) → ${parseInt(c,16).toString(2).padStart(4,'0')}</span>`).join('<br>')}<br>
            الرقم الثنائي: <span class="mono">(${fullBin})₂</span><br>
            2) تجميع ثلاثيات من اليمين مع إكمال ${padCount} أصفار يسارًا:<br>
            ${groups.map(g => `• <span class="mono">[${g}]</span> = <strong>${parseInt(g,2)}</strong>`).join('<br>')}<br>
            الناتج: <span class="mono">(${oct})₈</span>.
          `,
          skillLabel: 'كتابة السلسلة الثنائية والناتج النهائي للجسر الثنائي'
        };
      }

      // Hard: Trap Choice or Direct Typing
      if (!isAdaptive && Math.random() < 0.35) {
        return {
          stageId: 'hex2oct',
          difficulty: 'hard',
          isAdaptive,
          type: 'choice',
          isTrap: true,
          prompt: '<strong>تحدي كشف الخطأ:</strong> لتحويل <span class="mono">(1F)₁₆</span> إلى الثماني، فك طالب الرمز 1 كـ <span class="mono">1</span> والرمز F كـ <span class="mono">1111</span>، فكتب <span class="mono">11111₂ = (37)₈</span>. ما الخلل في طريقته رغم تطابق الناتج صدفة؟',
          displayHtml: `<span class="big-number">1F<sub>16</sub> → [1][1111] ⚠️</span>`,
          choices: [
            { text: 'كل رمز سادس عشر يجب أن يُكتب في 4 خانات كاملة (1 يكتب 0001)؛ وإهمال الأصفار داخل الأعداد الأخرى يسبب أخطاء جسيمة', correct: true },
            { text: 'طريقته صحيحة دائمًا لأن الصفر على اليسار لا قيمة له إطلاقًا', correct: false },
            { text: 'كان يجب تجميع الناتج الثنائي لرباعيات وليس ثلاثيات', correct: false },
            { text: 'الحرف F قيمته 16 وليس 15', correct: false }
          ],
          expected: '37',
          solutionHtml: 'القاعدة الأساسية: كل رمز سادس عشر يجب أن يُمثّل بـ <strong>4 خانات كاملة</strong> (<span class="mono">1 = 0001</span>). لو كان العدد <span class="mono">(A1F)₁₆</span> وأهمل الطالب أصفار الـ 1 لفسد التجميع بالكامل!',
          skillLabel: 'إلزامية تمثيل كل رمز سادس عشر بـ 4 خانات كاملة'
        };
      }

      const hex = pick(['2A', '3D', 'B4', '5F', '1A3', '7E', 'C6', '8D', '4B', 'A5']);
      const syms = hex.split('');
      const fullBin = parseInt(hex, 16).toString(2);
      const { groups, padCount } = splitGroups(fullBin, 3);
      const oct = groups.map(g => parseInt(g, 2).toString(8)).join('');
      return {
        stageId: 'hex2oct',
        difficulty: 'hard',
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7'],
        placeholder: 'مثال: 75 أو 264',
        prompt: 'حوّل العدد السادس عشر التالي إلى ثماني مباشرة بالكتابة (استخدم مسودة الهامش لتطبيق الجسر الثنائي: فك رباعيات ثم تجميع ثلاثيات):',
        displayHtml: `<span class="big-number">${hex}<sub>16</sub> → (?)<sub>8</sub></span>`,
        expected: oct,
        checkFn: (ans) => ans.replace(/^0+(?=\d)/, '') === oct.replace(/^0+(?=\d)/, ''),
        diagnoseFn: (ans) => {
          if (/[89]/.test(ans)) return 'خطأ! النظام الثماني لا يحتوي على 8 أو 9 أبدًا؛ أرقامه من 0 إلى 7 فقط.';
          if (ans === hex) return 'لا تنقل رموز السادس عشر؛ استخدم الجسر الثنائي للتحويل إلى الثماني.';
          return 'تأكد من تطبيق الجسر الثنائي: فك كل رمز سادس عشر إلى 4 خانات (8 4 2 1) ثم قسّم الناتج من اليمين لثلاثيات (4 2 1).';
        },
        solutionHtml: `
          <strong>الحل الكامل عبر الجسر الثنائي:</strong><br>
          • تفكيك الرباعيات: ${syms.map(c => `<span class="mono">${c} (${parseInt(c,16)}) = ${parseInt(c,16).toString(2).padStart(4,'0')}</span>`).join(' ، ')} ← الثنائي: <span class="mono">(${fullBin})₂</span><br>
          • تقسيم ثلاثيات من اليمين: <span class="mono">${groups.map(g => '['+g+']').join(' ')}</span><br>
          • قيم الثلاثيات: ${groups.map(g => `<span class="mono">${g} = <strong>${parseInt(g,2)}</strong></span>`).join(' ، ')}<br>
          • الناتج النهائي: <span class="mono">(${oct})₈</span>.
        `,
        skillLabel: 'التحويل المباشر من السادس عشر للثماني بالجسر الثنائي'
      };
    }

    
    // -------------------------------------------------------------------------
    // NEW MAKER: Octal -> Decimal (oct2dec)
    // -------------------------------------------------------------------------
    function makeOct2DecQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const samples = [
          { oct: '25', dec: 21 },
          { oct: '14', dec: 12 },
          { oct: '32', dec: 26 },
          { oct: '71', dec: 57 },
          { oct: '43', dec: 35 },
          { oct: '56', dec: 46 }
        ];
        const item = pick(samples);
        const d1 = Number(item.oct[0]);
        const d0 = Number(item.oct[1]);
        return {
          stageId: 'oct2dec',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9'],
          placeholder: 'مثال: 21',
          prompt: 'حوّل العدد الثماني <strong>(' + item.oct + ')₈</strong> إلى النظام العشري (اضرب الخانات في قوى 8: الآحاد × 1، العشرات × 8):',
          displayHtml: '<span class="big-number">' + item.oct + '<sub>8</sub> → (?)<sub>10</sub></span>',
          expected: String(item.dec),
          checkFn: (ans) => Number(ans.trim()) === item.dec,
          diagnoseFn: () => 'اضرب خانة العشرات الثمانية في 8 وخانة الآحاد في 1 ثم اجمع الناتجين.',
          solutionHtml: 'طريقة قوى 8:<br>• ' + d1 + ' × 8¹ = ' + (d1 * 8) + '<br>• ' + d0 + ' × 8⁰ = ' + d0 + '<br>المجموع: ' + (d1 * 8) + ' + ' + d0 + ' = <strong>' + item.dec + '₁₀</strong>.',
          skillLabel: 'تحويل الثماني لعشري (خانتان)'
        };
      }

      if (difficulty === 'medium') {
        const samples = [
          { oct: '234', dec: 156 },
          { oct: '754', dec: 492 },
          { oct: '550', dec: 360 },
          { oct: '133', dec: 91 },
          { oct: '341', dec: 225 }
        ];
        const item = pick(samples);
        const d2 = Number(item.oct[0]);
        const d1 = Number(item.oct[1]);
        const d0 = Number(item.oct[2]);
        return {
          stageId: 'oct2dec',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9'],
          placeholder: 'مثال: 156',
          prompt: 'حوّل العدد الثماني <strong>(' + item.oct + ')₈</strong> إلى عشري (أوزان الخانات: 8²=64، 8¹=8، 8⁰=1):',
          displayHtml: '<span class="big-number">' + item.oct + '<sub>8</sub> → (?)<sub>10</sub></span>',
          expected: String(item.dec),
          checkFn: (ans) => Number(ans.trim()) === item.dec,
          diagnoseFn: () => 'احسب: (الخانة الثالثة × 64) + (الخانة الثانية × 8) + (الخانة الأولى × 1).',
          solutionHtml: 'طريقة قوى 8:<br>• ' + d2 + ' × 8² = ' + d2 + ' × 64 = ' + (d2 * 64) + '<br>• ' + d1 + ' × 8¹ = ' + d1 + ' × 8 = ' + (d1 * 8) + '<br>• ' + d0 + ' × 8⁰ = ' + d0 + ' × 1 = ' + d0 + '<br>المجموع: ' + (d2 * 64) + ' + ' + (d1 * 8) + ' + ' + d0 + ' = <strong>' + item.dec + '₁₀</strong>.',
          skillLabel: 'تحويل الثماني لعشري (3 خانات)'
        };
      }

      // Hard: Fraction or Pitfall
      const fracSamples = [
        { oct: '25.4', dec: '21.5', expText: '21.5', d1: 2, d0: 5, f: 4, fDec: 0.5 },
        { oct: '14.2', dec: '12.25', expText: '12.25', d1: 1, d0: 4, f: 2, fDec: 0.25 },
        { oct: '32.4', dec: '26.5', expText: '26.5', d1: 3, d0: 2, f: 4, fDec: 0.5 }
      ];
      const item = pick(fracSamples);
      return {
        stageId: 'oct2dec',
        difficulty,
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','8','9','.'],
        placeholder: 'مثال: 21.5',
        prompt: '<strong>تحدٍّ كسري:</strong> حوّل العدد الثماني الكسري <strong>(' + item.oct + ')₈</strong> إلى النظام العشري:',
        displayHtml: '<span class="big-number">' + item.oct + '<sub>8</sub> → (?)<sub>10</sub></span>',
        expected: item.expText,
        checkFn: (ans) => Math.abs(Number(ans.trim()) - Number(item.dec)) < 0.001,
        diagnoseFn: () => 'افصل الصحيح عن الكسر؛ الصحيح يُضرب في قوى 8 (8 و 1) والكسر يُقسم على 8 (أو يُضرب في 8⁻¹).',
        solutionHtml: 'طريقة الحل:<br>• الجزء الصحيح: (' + item.d1 + ' × 8) + (' + item.d0 + ' × 1) = ' + ((item.d1 * 8) + item.d0) + '<br>• الجزء الكسري: ' + item.f + ' × 8⁻¹ = ' + item.f + ' ÷ 8 = ' + item.fDec + '<br>المجموع الكلي: ' + ((item.d1 * 8) + item.d0) + ' + ' + item.fDec + ' = <strong>' + item.dec + '₁₀</strong>.',
        skillLabel: 'تحويل كسر ثماني إلى عشري'
      };
    }

    // -------------------------------------------------------------------------
    // NEW MAKER: Decimal -> Octal (dec2oct)
    // -------------------------------------------------------------------------
    function makeDec2OctQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const samples = [
          { dec: 15, oct: '17' },
          { dec: 20, oct: '24' },
          { dec: 21, oct: '25' },
          { dec: 57, oct: '71' },
          { dec: 26, oct: '32' },
          { dec: 12, oct: '14' }
        ];
        const item = pick(samples);
        const q1 = Math.floor(item.dec / 8);
        const r1 = item.dec % 8;
        return {
          stageId: 'dec2oct',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7'],
          placeholder: 'مثال: 17',
          prompt: 'حوّل العدد العشري <strong>(' + item.dec + ')₁₀</strong> إلى ثماني (القسمة على 8 مع تدوين البواقي من أسفل لأعلى):',
          displayHtml: '<span class="big-number">' + item.dec + '<sub>10</sub> → (?)<sub>8</sub></span>',
          expected: item.oct,
          checkFn: (ans) => ans.trim() === item.oct,
          diagnoseFn: () => 'اقسم العدد على 8؛ الباقي هو خانة الآحاد، والناتج هو الخانة التالية.',
          solutionHtml: 'القسمة على 8:<br>• ' + item.dec + ' ÷ 8 = ' + q1 + ' والباقي <strong>' + r1 + '</strong><br>• ' + q1 + ' ÷ 8 = 0 والباقي <strong>' + q1 + '</strong><br>قراءة البواقي من أسفل لأعلى: <span class="mono">(' + item.oct + ')₈</span>.',
          skillLabel: 'تحويل العشري لثماني بالقسمة على 8'
        };
      }

      if (difficulty === 'medium') {
        const samples = [
          { dec: 91, oct: '133' },
          { dec: 156, oct: '234' },
          { dec: 360, oct: '550' },
          { dec: 492, oct: '754' },
          { dec: 250, oct: '372' }
        ];
        const item = pick(samples);
        let cur = item.dec;
        const steps = [];
        while (cur > 0) {
          const nxt = Math.floor(cur / 8);
          const r = cur % 8;
          steps.push('• ' + cur + ' ÷ 8 = ' + nxt + ' والباقي <strong>' + r + '</strong>');
          cur = nxt;
        }
        return {
          stageId: 'dec2oct',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7'],
          placeholder: 'مثال: 133',
          prompt: 'حوّل العدد العشري <strong>(' + item.dec + ')₁₀</strong> إلى ثماني بالقسمة المتتالية على 8:',
          displayHtml: '<span class="big-number">' + item.dec + '<sub>10</sub> → (?)<sub>8</sub></span>',
          expected: item.oct,
          checkFn: (ans) => ans.trim() === item.oct,
          diagnoseFn: () => 'تأكد من قراءة البواقي من أسفل خطوة إلى أعلى خطوة لتكوين العدد الثماني من اليسار لليمين.',
          solutionHtml: 'خطوات القسمة المتتالية على 8:<br>' + steps.join('<br>') + '<br>نقرأ البواقي من أسفل لأعلى: <span class="mono">(' + item.oct + ')₈</span>.',
          skillLabel: 'القسمة المتتالية على 8 مع تدوين البواقي'
        };
      }

      // Hard: Decimals with fraction
      const fracSamples = [
        { dec: '12.25', oct: '14.2' },
        { dec: '21.5', oct: '25.4' },
        { dec: '102.875', oct: '146.7' }
      ];
      const item = pick(fracSamples);
      return {
        stageId: 'dec2oct',
        difficulty,
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','.'],
        placeholder: 'مثال: 14.2',
        prompt: '<strong>تحدٍّ كسري:</strong> حوّل العدد العشري الكسري <strong>(' + item.dec + ')₁₀</strong> إلى ثماني (حوّل الصحيح بالقسمة والكسر بالضرب في 8):',
        displayHtml: '<span class="big-number">' + item.dec + '<sub>10</sub> → (?)<sub>8</sub></span>',
        expected: item.oct,
        checkFn: (ans) => ans.trim() === item.oct,
        diagnoseFn: () => 'اضرب الكسر العشري في 8؛ الجزء الصحيح الناتج هو الخانة بعد الفاصلة الثمانية.',
        solutionHtml: 'طريقة الحل:<br>• الصحيح يُقسم على 8.<br>• الكسر يُضرب في 8: مثلاً 0.25 × 8 = 2.0 (الجزء الصحيح 2).<br>الناتج النهائي: <span class="mono">(' + item.oct + ')₈</span>.',
        skillLabel: 'تحويل كسر عشري إلى ثماني'
      };
    }

    // -------------------------------------------------------------------------
    // NEW MAKER: Hexadecimal -> Decimal (hex2dec)
    // -------------------------------------------------------------------------
    function makeHex2DecQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const samples = [
          { hex: '1A', dec: 26, h1: '1', h0: 'A', v1: 1, v0: 10 },
          { hex: '22', dec: 34, h1: '2', h0: '2', v1: 2, v0: 2 },
          { hex: '3F', dec: 63, h1: '3', h0: 'F', v1: 3, v0: 15 },
          { hex: 'CC', dec: 204, h1: 'C', h0: 'C', v1: 12, v0: 12 },
          { hex: '16', dec: 22, h1: '1', h0: '6', v1: 1, v0: 6 },
          { hex: '97', dec: 151, h1: '9', h0: '7', v1: 9, v0: 7 }
        ];
        const item = pick(samples);
        return {
          stageId: 'hex2dec',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9'],
          placeholder: 'مثال: 26',
          prompt: 'حوّل العدد السادس عشر <strong>(' + item.hex + ')₁₆</strong> إلى عشري (تذكر: A=10, B=11, C=12, D=13, E=14, F=15):',
          displayHtml: '<span class="big-number">' + item.hex + '<sub>16</sub> → (?)<sub>10</sub></span>',
          expected: String(item.dec),
          checkFn: (ans) => Number(ans.trim()) === item.dec,
          diagnoseFn: () => 'اضرب الخانة اليسرى في 16 والخانة اليمنى في 1، وعوض عن أي حرف بقيمته العددية.',
          solutionHtml: 'طريقة قوى 16:<br>• ' + item.h1 + ' (' + item.v1 + ') × 16¹ = ' + (item.v1 * 16) + '<br>• ' + item.h0 + ' (' + item.v0 + ') × 16⁰ = ' + item.v0 + '<br>المجموع: ' + (item.v1 * 16) + ' + ' + item.v0 + ' = <strong>' + item.dec + '₁₀</strong>.',
          skillLabel: 'تحويل السادس عشر لعشري (خانتان)'
        };
      }

      if (difficulty === 'medium') {
        const samples = [
          { hex: '2AB', dec: 683, exp: '• 2 × 256 = 512<br>• A (10) × 16 = 160<br>• B (11) × 1 = 11' },
          { hex: '389', dec: 905, exp: '• 3 × 256 = 768<br>• 8 × 16 = 128<br>• 9 × 1 = 9' },
          { hex: 'E16', dec: 3606, exp: '• E (14) × 256 = 3584<br>• 1 × 16 = 16<br>• 6 × 1 = 6' },
          { hex: 'A5C', dec: 2652, exp: '• A (10) × 256 = 2560<br>• 5 × 16 = 80<br>• C (12) × 1 = 12' },
          { hex: 'CEF', dec: 3311, exp: '• C (12) × 256 = 3072<br>• E (14) × 16 = 224<br>• F (15) × 1 = 15' }
        ];
        const item = pick(samples);
        return {
          stageId: 'hex2dec',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9'],
          placeholder: 'مثال: 683',
          prompt: 'حوّل العدد السادس عشر <strong>(' + item.hex + ')₁₆</strong> إلى عشري (أوزان الخانات: 16²=256، 16¹=16، 16⁰=1):',
          displayHtml: '<span class="big-number">' + item.hex + '<sub>16</sub> → (?)<sub>10</sub></span>',
          expected: String(item.dec),
          checkFn: (ans) => Number(ans.trim()) === item.dec,
          diagnoseFn: () => 'اضرب كل خانة في وزنها المقابل (256، 16، 1) مع تعويض الحروف بأرقامها.',
          solutionHtml: 'طريقة قوى 16:<br>' + item.exp + '<br>المجموع الكلي: <strong>' + item.dec + '₁₀</strong>.',
          skillLabel: 'تحويل السادس عشر لعشري بأوزان 256 و 16 و 1'
        };
      }

      // Hard: Hex fraction
      const fracSamples = [
        { hex: '2A.8', dec: '42.5', exp: 'الصحيح: 2×16 + 10 = 42 | الكسر: 8/16 = 0.5' },
        { hex: '1.4', dec: '1.25', exp: 'الصحيح: 1 | الكسر: 4/16 = 0.25' },
        { hex: 'C.4', dec: '12.25', exp: 'الصحيح: C = 12 | الكسر: 4/16 = 0.25' }
      ];
      const item = pick(fracSamples);
      return {
        stageId: 'hex2dec',
        difficulty,
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','8','9','.'],
        placeholder: 'مثال: 42.5',
        prompt: '<strong>تحدٍّ كسري:</strong> حوّل العدد السادس عشر الكسري <strong>(' + item.hex + ')₁₆</strong> إلى عشري:',
        displayHtml: '<span class="big-number">' + item.hex + '<sub>16</sub> → (?)<sub>10</sub></span>',
        expected: item.dec,
        checkFn: (ans) => Math.abs(Number(ans.trim()) - Number(item.dec)) < 0.001,
        diagnoseFn: () => 'الخانة الأولى بعد الفاصلة في السادس عشر تُقسم على 16 (وزنها 16⁻¹ = 1/16).',
        solutionHtml: 'طريقة الحل:<br>• ' + item.exp + '<br>الناتج النهائي: <strong>' + item.dec + '₁₀</strong>.',
        skillLabel: 'تحويل كسر سادس عشر إلى عشري'
      };
    }

    // -------------------------------------------------------------------------
    // NEW MAKER: Decimal -> Hexadecimal (dec2hex)
    // -------------------------------------------------------------------------
    function makeDec2HexQuestion(difficulty, isAdaptive = false) {
      if (difficulty === 'easy') {
        const samples = [
          { dec: 10, hex: 'A' },
          { dec: 15, hex: 'F' },
          { dec: 22, hex: '16' },
          { dec: 26, hex: '1A' },
          { dec: 34, hex: '22' },
          { dec: 45, hex: '2D' }
        ];
        const item = pick(samples);
        const q = Math.floor(item.dec / 16);
        const r = item.dec % 16;
        const rLetter = r === 10 ? 'A' : (r === 11 ? 'B' : (r === 12 ? 'C' : (r === 13 ? 'D' : (r === 14 ? 'E' : (r === 15 ? 'F' : String(r))))));
        return {
          stageId: 'dec2hex',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'],
          placeholder: 'مثال: 16',
          prompt: 'حوّل العدد العشري <strong>(' + item.dec + ')₁₀</strong> إلى سادس عشر (القسمة على 16 مع استبدال البواقي 10–15 بالحروف):',
          displayHtml: '<span class="big-number">' + item.dec + '<sub>10</sub> → (?)<sub>16</sub></span>',
          expected: item.hex,
          checkFn: (ans) => ans.trim().toUpperCase() === item.hex,
          diagnoseFn: () => 'اقسم على 16 وتذكر استبدال الباقي بالحرف المقابل إن كان 10 فأكثر (10=A, 11=B, 12=C...).',
          solutionHtml: 'القسمة على 16:<br>• ' + item.dec + ' ÷ 16 = ' + q + ' والباقي <strong>' + r + '</strong>' + (r >= 10 ? ' (يُكتب بالحرف <strong>' + rLetter + '</strong>)' : '') + '<br>نقرأ البواقي من أسفل لأعلى: <span class="mono">(' + item.hex + ')₁₆</span>.',
          skillLabel: 'تحويل العشري لسادس عشر بالقسمة على 16'
        };
      }

      if (difficulty === 'medium') {
        const samples = [
          { dec: 151, hex: '97' },
          { dec: 204, hex: 'CC' },
          { dec: 683, hex: '2AB' },
          { dec: 250, hex: 'FA' },
          { dec: 905, hex: '389' }
        ];
        const item = pick(samples);
        let cur = item.dec;
        const steps = [];
        const letterMap = { 10: 'A', 11: 'B', 12: 'C', 13: 'D', 14: 'E', 15: 'F' };
        while (cur > 0) {
          const nxt = Math.floor(cur / 16);
          const r = cur % 16;
          const rSym = letterMap[r] || String(r);
          steps.push('• ' + cur + ' ÷ 16 = ' + nxt + ' والباقي <strong>' + r + '</strong>' + (r >= 10 ? ' (' + rSym + ')' : ''));
          cur = nxt;
        }
        return {
          stageId: 'dec2hex',
          difficulty,
          isAdaptive,
          type: 'typing',
          keypad: ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'],
          placeholder: 'مثال: 97',
          prompt: 'حوّل العدد العشري <strong>(' + item.dec + ')₁₀</strong> إلى سادس عشر بالقسمة المتتالية على 16:',
          displayHtml: '<span class="big-number">' + item.dec + '<sub>10</sub> → (?)<sub>16</sub></span>',
          expected: item.hex,
          checkFn: (ans) => ans.trim().toUpperCase() === item.hex,
          diagnoseFn: () => 'اقسم العدد على 16 ودون البواقي مع تحويل ما بين 10 و 15 إلى حروف A-F، ثم اقرأ من أسفل لأعلى.',
          solutionHtml: 'خطوات القسمة المتتالية على 16:<br>' + steps.join('<br>') + '<br>نقرأ البواقي من أسفل لأعلى: <span class="mono">(' + item.hex + ')₁₆</span>.',
          skillLabel: 'القسمة المتتالية على 16 واستبدال الحروف'
        };
      }

      // Hard: Large or Fractions
      const samples = [
        { dec: '3606', hex: 'E16', isFrac: false },
        { dec: '12.25', hex: 'C.4', isFrac: true, exp: '12 = C | 0.25 × 16 = 4.0' },
        { dec: '26.5', hex: '1A.8', isFrac: true, exp: '26 = 1A | 0.5 × 16 = 8.0' },
        { dec: '34.625', hex: '22.A', isFrac: true, exp: '34 = 22 | 0.625 × 16 = 10.0 (A)' }
      ];
      const item = pick(samples);
      return {
        stageId: 'dec2hex',
        difficulty,
        isAdaptive,
        type: 'typing',
        keypad: ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F','.'],
        placeholder: 'مثال: ' + item.hex,
        prompt: item.isFrac
          ? '<strong>تحدٍّ كسري:</strong> حوّل العدد العشري الكسري <strong>(' + item.dec + ')₁₀</strong> إلى سادس عشر (اضرب الكسر في 16):'
          : 'حوّل العدد العشري الكبير <strong>(' + item.dec + ')₁₀</strong> من الشيت إلى سادس عشر بالقسمة على 16:',
        displayHtml: '<span class="big-number">' + item.dec + '<sub>10</sub> → (?)<sub>16</sub></span>',
        expected: item.hex,
        checkFn: (ans) => ans.trim().toUpperCase() === item.hex,
        diagnoseFn: () => 'في الكسور: اضرب الكسر العشري في 16 وحوّل الناتج لصحيح وحرف إن لزم.',
        solutionHtml: item.isFrac
          ? 'طريقة حل الكسر:<br>• ' + item.exp + '<br>الناتج النهائي: <span class="mono">(' + item.hex + ')₁₆</span>.'
          : '3606 ÷ 16 = 225 والباقي 6<br>225 ÷ 16 = 14 والباقي 1<br>14 ÷ 16 = 0 والباقي 14 (E)<br>الناتج من أسفل لأعلى: <span class="mono">(E16)₁₆</span>.',
        skillLabel: item.isFrac ? 'تحويل كسر عشري إلى سادس عشر' : 'تحويل عشري كبير لسادس عشر'
      };
    }

    function generateQuestionFor(stageId, difficulty, isAdaptive = false) {
      switch (stageId) {
        case 'dec2bin': return makeDec2BinQuestion(difficulty, isAdaptive);
        case 'bin2dec': return makeBin2DecQuestion(difficulty, isAdaptive);
        case 'oct2dec': return makeOct2DecQuestion(difficulty, isAdaptive);
        case 'dec2oct': return makeDec2OctQuestion(difficulty, isAdaptive);
        case 'hex2dec': return makeHex2DecQuestion(difficulty, isAdaptive);
        case 'dec2hex': return makeDec2HexQuestion(difficulty, isAdaptive);
        case 'oct2bin': return makeOct2BinQuestion(difficulty, isAdaptive);
        case 'bin2oct': return makeBin2OctQuestion(difficulty, isAdaptive);
        case 'hex2bin': return makeHex2BinQuestion(difficulty, isAdaptive);
        case 'bin2hex': return makeBin2HexQuestion(difficulty, isAdaptive);
        case 'oct2hex': return makeOct2HexQuestion(difficulty, isAdaptive);
        case 'hex2oct': return makeHex2OctQuestion(difficulty, isAdaptive);
        default: return makeDec2BinQuestion(difficulty, isAdaptive);
      }
    }

    
    const COURSE_LECTURES = [
      {
        num: 1,
        id: 'lec1',
        title: 'مكونات نظام الحاسوب وبنية العتاد',
        en: 'Computer System Components & Hardware Architecture',
        badge: 'المحاضرة 1: أساسيات العتاد',
        color: '#fb923c',
        status: 'مكتملة ونشطة 100%',
        isCurrent: false,
        viewTarget: 'lec1',
        summary: 'يتناول هذا القسم المكونات الأربعة الأساسية لأي نظام حاسوبي: العتاد (Hardware)، البرمجيات (Software)، البيانات (Data)، والمستخدم (User). كما يشرح دور المعالج المركزي (CPU)، وقياس تردده بالهرتز (Hz)، ومفهوم رقم SKU لإدارة المخازن.',
        topics: [
          'المكونات الـ 4 الأساسية لنظام الحاسوب: Hardware, Software, Data, User',
          'وحدة المعالجة المركزية (CPU) ودورها كعقل الحاسوب في المعالجة والتحكم',
          'وحدة قياس سرعة وتردد المعالج: الهرتز (Hertz / Hz) ومضاعفاته (GHz, MHz)',
          'اللوحة الأم (Motherboard) ومنافذ التوصيل ووحدات التغذية الكهربائية',
          'مدلول رقم SKU (Stock Keeping Unit) لتتبع قطع العتاد في المستودعات'
        ],
        sheetQuestions: [
          'ما هي المكونات الأربعة الأساسية لنظام الحاسوب؟ (Hardware, Software, Data, User)',
          'ماذا تعني وحدة المعالجة المركزية (CPU) وما وظيفتها؟',
          'بماذا تُقاس سرعة المعالج وتردده؟ (الهرتز / Hertz)',
          'ما هو مدلول رقم SKU في إدارة المخازن؟'
        ],
        summaryEn: "Covers digital computer anatomy: central processing unit (CPU), memory hierarchies (registers, cache, RAM, ROM), motherboards, system buses, and I/O subsystems.",
        topicsEn: ["Von Neumann Architecture & System Buses (Data, Address, Control)","CPU Core Components: Control Unit (CU) & Arithmetic Logic Unit (ALU)","Primary Memory Hierarchies: RAM, ROM, Cache & CPU Registers","Input, Output & Secondary Storage Technologies"],
        sheetQuestionsEn: ["What are the primary functions of the Control Unit (CU) and ALU?","Compare volatile RAM and non-volatile ROM in speed and persistence","Identify the three types of system buses in computer architecture"]
      },
      {
        num: 2,
        id: 'lec2',
        title: 'تمثيل البيانات ووحدات التخزين والترميز',
        en: 'Data Representation, Storage Units & Character Codes',
        badge: 'المحاضرة 2: تمثيل البيانات',
        color: '#10b981',
        status: 'متاح للمراجعة',
        isCurrent: false,
        summary: 'يشرح كيف يُخزن الحاسوب البيانات في صورة بتات (Bits)، حيث يمثل كل بت مفتاحاً كهربائياً (0 = OFF، 1 = ON)، وتجميع كل 8 بت في بايت (Byte)، ومضاعفات التخزين (KB, MB, GB, TB)، وشفرة ASCII القياسية لتمثيل الحروف والأرقام.',
        topics: [
          'أصغر وحدة تخزين: البت (Bit) وتمثيله بمفتاح كهربائي (OFF = 0, ON = 1)',
          'البايت (Byte = 8 Bits) ومضاعفات التخزين الرقمي (KB, MB, GB, TB)',
          'شفرة ASCII القياسية لتمثيل الرموز والحروف (7-bit و 8-bit)',
          'حساب المدى الأقصى وقوانين السعة: 2ⁿ في النظام الثنائي و 10ⁿ في العشري'
        ],
        sheetQuestions: [
          'كيف يُمثل البت في الدوائر الإلكترونية؟ (OFF or ON / 0 or 1)',
          'ما هو كود ASCII وما فائدته؟ (ترميز قياسي لتمثيل الرموز)',
          'ما هي أعلى قيمة يمكن تمثيلها في العشري بخانتين؟ (10² - 1 = 99)'
        ],
        summaryEn: "Explores how digital computers encode text, images, and characters into binary, covering 7-bit ASCII, Extended 8-bit ASCII, UTF-8, and Unicode.",
        topicsEn: ["Analog Signals vs Discrete Digital Signals","Standard ASCII (7 bits = 128 characters) & Extended ASCII (8 bits = 256)","Unicode Standard & Universal UTF-8 / UTF-16 Character Encoding","Image and Multimedia Representation: Pixels, Color Depth & Resolution"],
        sheetQuestionsEn: ["How many characters can standard 7-bit ASCII represent? (128 characters)","Convert character 'A' (ASCII 65) to binary: (01000001)₂","Explain the distinction between ASCII and modern Unicode UTF-8"]
      },
      {
        num: 3,
        id: 'lec3',
        title: 'الأنظمة العددية والتحويلات الـ 12 وشيت الكلية',
        en: 'Number Systems, All 12 Conversions & College Sheet',
        badge: 'المحاضرة 3 ⭐: المحاضرة الحالية (نشطة 100%)',
        color: '#f59e0b',
        status: 'مكتملة بالكامل ومتاحة للتدريب',
        isCurrent: true,
        summary: 'المحاضرة المركزية لمقرر تكنولوجيا المعلومات وتتضمن الشرح التفاعلي الكامل للأنظمة العددية الأربعة (الثنائي، الثماني، العشري، والسادس عشر)، والتحويلات الـ 12 كاملةً مقسمة في خانات، وحل شيت المقرر (توتوريال 3) كاملاً بالخطوات النموذجية، والاختبارات التجريبية.',
        topics: [
          'النظام العشري (Decimal Base 10) والنظام الثنائي (Binary Base 2)',
          'النظام الثماني (Octal Base 8) والنظام السادس عشر (Hexadecimal Base 16)',
          'التحويلات الـ 12 الكاملة مقسمة (من وإلى العشري، من وإلى الثنائي، والجسر الثنائي)',
          'طريقة الأوزان (128..1) والقسمة المتتالية والضرب في 2 للكسور',
          'محطة الجسر الثنائي (Binary Bridge) بين الثماني والسادس عشر تفاعلياً',
          'حل جميع مسائل شيت التحويلات المعتمد الـ 12 قسماً (90 سؤالاً تفاعلياً)',
          'مركز اختبارات الميدتيرم وامتحان الشيت الشامل والتقييم بالتقدير الجامعي'
        ],
        sheetQuestions: [
          'جميع مسائل شيت المقرر الرسمية (توتوريال 3) بأقسامها الـ 12 بالكامل',
          'حساب عدد البتات اللازمة لتمثيل المدى من 0 إلى 9999 (14 بت لأن 2¹⁴ = 16384)',
          'إكمال الفراغات: C₁₆ = 1100₂ ، CC₁₆ = 204₁₀ ، 15₁₀ = F₁₆'
        ],
        summaryEn: "The core curriculum module: comprehensive interactive study of the four foundational number systems (Decimal, Binary, Octal, Hexadecimal), all 12 conversion pathways, step-by-step algorithms, and Tutorial Sheet 3.",
        topicsEn: ["Positional Radix Systems: Decimal (10), Binary (2), Octal (8), Hex (16)","All 12 Complete Conversion Routes (To/From Decimal, Direct Binary, & Bridge)","Weights Method, Successive Division by Base, & Fractional Multiplication","The Binary Bridge (Octal ↔ Hexadecimal via 3-bit and 4-bit Groupings)","Solving All 90 Official Tutorial Sheet 3 Problems with Model Steps","Assessment Suites & College Evaluation Simulator (A+ to F)"],
        sheetQuestionsEn: ["Solve all 90 Tutorial Sheet 3 official problems across all 12 sections","Calculate minimum bits required to represent range 0 to 9999 (14 bits: 2¹⁴ = 16384)","Complete blanks: C₁₆ = 1100₂ , CC₁₆ = 204₁₀ , 15₁₀ = F₁₆"]
      },
      {
        num: 4,
        id: 'lec4',
        title: 'الحساب الثنائي والبوابات المنطقية',
        en: 'Binary Arithmetic & Logic Gates',
        badge: 'المحاضرة 4: الحساب والمنطق',
        color: '#a855f7',
        status: 'متاح للمطالعة',
        isCurrent: false,
        summary: 'يتناول العمليات الحسابية داخل الحاسوب في النظام الثنائي (الجمع الثنائي، الطرح بالمتمم الأحادي 1s Complement والمتمم الثنائي 2s Complement)، بالإضافة للبوابات المنطقية الأساسية وجداول الحقيقة (Truth Tables).',
        topics: [
          'قواعد الجمع الثنائي: 0+0=0, 0+1=1, 1+0=1, 1+1=0 مع حمل 1, 1+1+1=1 مع حمل 1',
          'تمثيل الأعداد السالبة: المتمم الأحادي (1s Complement) والمتمم الثنائي (2s Complement)',
          'البوابات المنطقية الأساسية: AND (الضرب المنطقي)، OR (الجمع المنطقي)، NOT (العاكس)',
          'البوابات المشتقة: NAND, NOR, XOR (المقارن المنطقي)',
          'بناء جدول الحقيقة (Truth Table) وتطبيقات الدوائر المنطقية'
        ],
        sheetQuestions: [
          'قواعد الجمع الثنائي والحمل (Carry)',
          'كيفية إيجاد المتمم الثنائي (قلب البتات + 1)',
          'مخرجات بوابة AND و OR'
        ],
        summaryEn: "Fundamental digital logic: binary addition, subtraction with Two's Complement, truth tables, and primary logic gates (AND, OR, NOT, XOR, NAND, NOR).",
        topicsEn: ["Binary Addition Rules, Sum Bits, and Carry Generation","Signed Number Representation: Sign-Magnitude, One's & Two's Complement","Fundamental Logic Gates: AND, OR, and Inverter NOT","Derived Universal Logic Gates: NAND, NOR, and Exclusive-OR (XOR)","Truth Table Construction & Digital Circuit Analysis"],
        sheetQuestionsEn: ["Binary addition rules: 1 + 1 = 0 with Carry 1","How to compute Two's Complement (Invert all bits + 1)","Determine truth table outputs for AND, OR, and XOR gates"]
      }
    ];

    
    // Helper: Translate question prompts to academic English
    function translatePromptToEn(prompt) {
      if (!prompt || typeof prompt !== 'string') return '';
      let s = prompt;

      // Specific stage prompts
      s = s.replace(/استخدم <strong>طريقة تنوير الأوزان<\/strong> لتحويل العدد العشري التالي إلى النظام الثنائي:/g,
        'Use <strong>powers of 2 weights method</strong> to convert the following decimal number to binary:');
      s = s.replace(/نوّر الأوزان الصحيحة لتكوين العدد العشري التالي بالثنائي \(جرّب دون مساعدة الجمع!\):/g,
        'Light up active bit weights to form the decimal number in binary (try without addition hints!):');
      s = s.replace(/حوّل العدد العشري التالي إلى النظام الثنائي \(بالقسمة على 2 أو بالأوزان\) واكتب الناتج:/g,
        'Convert the following decimal number to binary (via division by 2 or weights) and enter the result:');
      s = s.replace(/حوّل <strong>العدد الكسري<\/strong> التالي من العشري إلى الثنائي \(لا تنسَ العلامة العشرية!\):/g,
        'Convert the following <strong>fractional number</strong> from decimal to binary (include the radix point!):');
      s = s.replace(/اضغط على خانات <strong>الوحايد \(1\)<\/strong> لتحديدها \(كما في نصيحة الامتحان\)، ثم اكتب مجموع أوزانها العشري:/g,
        'Click the <strong>1-bits</strong> to highlight them (standard exam method), then compute their decimal sum:');
      s = s.replace(/حوّل الرقم الثنائي التالي إلى النظام العشري بجمع قوى العدد 2 للوحايد فقط:/g,
        'Convert the following binary number to decimal by summing powers of 2 for active 1-bits:');
      s = s.replace(/حوّل <strong>الرقم الثنائي الكسري<\/strong> التالي إلى عشري \(تذكر: القوى بعد العلامة هي 0\.5 ثم 0\.25 ثم 0\.125\):/g,
        'Convert the following <strong>fractional binary number</strong> to decimal (remember fractional powers: 0.5, 0.25, 0.125):');
      s = s.replace(/فكّ كل رقم ثماني إلى <strong>3 خانات ثنائية<\/strong> بطريقة التنوير \(أوزان 4 2 1\):/g,
        'Expand each octal digit into <strong>3 binary bits</strong> using weights (4 2 1):');
      s = s.replace(/حوّل العدد الثماني التالي إلى ثنائي بتحديد الـ 3 خانات لكل رقم:/g,
        'Convert the following octal number to binary by specifying the 3 bits for each digit:');
      s = s.replace(/حوّل العدد الثماني التالي إلى ثنائي مباشرة بالكتابة \(احذر من نسيان الأصفار داخل كل مجموعة من 3 خانات!\):/g,
        'Convert the following octal number directly to binary (do not omit inner zeros in 3-bit groups!):');
      s = s.replace(/قسّمنا الرقم الثنائي من اليمين إلى مجموعات من <strong>3 خانات<\/strong>\. احسب قيمة كل مجموعة بالأوزان \(4 2 1\):/g,
        'Grouped from right to left into <strong>3-bit chunks</strong>. Calculate the octal value of each chunk using weights (4 2 1):');
      s = s.replace(/انتبه! العدد يحتاج إكمال <strong>(\d+|\$\{padCount\}) أصفار على اليسار<\/strong> لتكتمل كل مجموعة من 3 خانات\. أوجد الرقم الثماني لكل مجموعة:/g,
        'Notice! Padded with <strong>$1 leading zeros</strong> on the far left to complete 3-bit groups. Find the octal digit for each chunk:');
      s = s.replace(/قسّم الرقم الثنائي بنفسك <strong>من اليمين لليسار<\/strong> إلى ثلاثيات وحوّله إلى النظام الثماني:/g,
        'Group the binary number <strong>from right to left</strong> into 3-bit triplets and convert to octal:');
      s = s.replace(/استخدم <strong>طريقة التنوير<\/strong> \(4 خانات بأوزان 8 4 2 1\) لتحويل العدد السادس عشر التالي إلى ثنائي:/g,
        'Use <strong>bit-lighting method</strong> (4 bits with weights 8 4 2 1) to convert hexadecimal to binary:');
      s = s.replace(/حوّل العدد السادس عشر التالي إلى ثنائي \(تذكر: A=10, B=11, C=12, D=13, E=14, F=15\):/g,
        'Convert the following hexadecimal to binary (remember: A=10, B=11, C=12, D=13, E=14, F=15):');
      s = s.replace(/اكتب المكافئ الثنائي الكامل للعدد السادس عشر التالي مباشرة \(كل رمز = 4 خانات\):/g,
        'Enter the full binary equivalent for the hexadecimal number directly (each symbol = 4 bits):');
      s = s.replace(/احسب قيمة كل مجموعة من <strong>4 خانات<\/strong> بأوزان \(8 4 2 1\)، ولا تنسَ تحويل الأرقام من 10 إلى 15 إلى حروف \(A–F\):/g,
        'Calculate the symbol for each <strong>4-bit group</strong> (8 4 2 1), converting values 10 to 15 to letters (A–F):');
      s = s.replace(/تم تجميع الخانات من اليمين إلى رباعيات مع إكمال اليسار بـ <strong>(\d+|\$\{padCount\}) أصفار<\/strong>\. اكتب رمز السادس عشر لكل مجموعة:/g,
        'Grouped from right into 4-bit nibbles with <strong>$1 leading zeros</strong>. Enter the hex symbol for each group:');
      s = s.replace(/قسّم الرقم الثنائي بنفسك من اليمين إلى مجموعات من <strong>4 خانات<\/strong> واكتب الناتج بالسادس عشر:/g,
        'Group the binary number from right into <strong>4-bit nibbles</strong> and enter the hexadecimal result:');
      s = s.replace(/طبّق <strong>الجسر الثنائي بنفسك بالكامل<\/strong>: <strong>1\)<\/strong> فك كل رقم ثماني لـ 3 خانات ثنائية بتنوير الأوزان \(4 2 1\)\. <strong>2\)<\/strong> اكتب رمز السادس عشر لكل مجموعة \(8 4 2 1\):/g,
        'Apply the <strong>Binary Bridge step by step</strong>: <strong>1)</strong> Expand each octal digit into 3 bits (4 2 1). <strong>2)</strong> Write the hex symbol for each 4-bit group (8 4 2 1):');
      s = s.replace(/حوّل العدد الثماني التالي إلى السادس عشر مباشرة دون أي مساعدة \(طبّق الجسر الثنائي بنفسك على المسودة واكتب الناتج النهائي\):/g,
        'Convert octal to hexadecimal directly (apply binary bridge on scratchpad and enter final result):');
      s = s.replace(/طبّق <strong>الجسر الثنائي بنفسك بالكامل<\/strong>: <strong>1\)<\/strong> فك كل رمز سادس عشر لـ 4 خانات ثنائية بتنوير الأوزان \(8 4 2 1\)\. <strong>2\)<\/strong> اكتب الرقم الثماني لكل مجموعة ثلاثية \(4 2 1\):/g,
        'Apply the <strong>Binary Bridge step by step</strong>: <strong>1)</strong> Expand each hex symbol into 4 bits (8 4 2 1). <strong>2)</strong> Write the octal digit for each 3-bit group (4 2 1):');
      s = s.replace(/حوّل العدد السادس عشر التالي إلى ثماني مباشرة بالكتابة \(استخدم مسودة الهامش لتطبيق الجسر الثنائي: فك رباعيات ثم تجميع ثلاثيات\):/g,
        'Convert hexadecimal to octal directly (use scratchpad: expand to 4-bit nibbles, regroup to 3-bit triplets):');

      // Conversions with parameters
      s = s.replace(/حوّل العدد الثماني <strong>\((.*?)\)₈<\/strong> إلى (النظام العشري|عشري)/g, 'Convert the octal number <strong>($1)₈</strong> to decimal');
      s = s.replace(/حوّل <strong>العدد الثماني<\/strong> <strong>\((.*?)\)₈<\/strong> إلى النظام العشري/g, 'Convert the octal number <strong>($1)₈</strong> to decimal');
      s = s.replace(/<strong>تحدٍّ كسري:<\/strong> حوّل العدد الثماني الكسري <strong>\((.*?)\)₈<\/strong> إلى عشري/g, '<strong>Fractional Challenge:</strong> Convert fractional octal <strong>($1)₈</strong> to decimal');

      s = s.replace(/حوّل العدد العشري <strong>\((.*?)\)₁₀<\/strong> إلى (النظام الثماني|ثماني)/g, 'Convert decimal number <strong>($1)₁₀</strong> to octal');
      s = s.replace(/<strong>تحدٍّ كسري:<\/strong> حوّل العدد العشري الكسري <strong>\((.*?)\)₁₀<\/strong> إلى ثماني/g, '<strong>Fractional Challenge:</strong> Convert fractional decimal <strong>($1)₁₀</strong> to octal');

      s = s.replace(/حوّل العدد السادس عشر <strong>\((.*?)\)₁₆<\/strong> إلى (النظام العشري|عشري)/g, 'Convert hexadecimal number <strong>($1)₁₆</strong> to decimal');
      s = s.replace(/<strong>تحدٍّ كسري:<\/strong> حوّل العدد السادس عشر الكسري <strong>\((.*?)\)₁₆<\/strong> إلى عشري/g, '<strong>Fractional Challenge:</strong> Convert fractional hexadecimal <strong>($1)₁₆</strong> to decimal');

      s = s.replace(/حوّل العدد العشري <strong>\((.*?)\)₁₀<\/strong> إلى (النظام السادس عشر|سادس عشر)/g, 'Convert decimal number <strong>($1)₁₀</strong> to hexadecimal');
      s = s.replace(/<strong>تحدٍّ كسري:<\/strong> حوّل العدد العشري الكسري <strong>\((.*?)\)₁₀<\/strong> إلى سادس عشر/g, '<strong>Fractional Challenge:</strong> Convert fractional decimal <strong>($1)₁₀</strong> to hexadecimal');

      // Common conversions in tutorials
      s = s.replace(/حوّل العدد العشري <strong>(.*?)<\/strong> إلى ثنائي بطريقة التنوير \(أوزان قوى 2\):/g, 'Convert decimal <strong>$1</strong> to binary via powers of 2 weights:');
      s = s.replace(/حوّل العدد العشري <strong>(.*?)<\/strong> إلى ثماني بطريقة القسمة على 8:/g, 'Convert decimal <strong>$1</strong> to octal via successive division by 8:');
      s = s.replace(/حوّل العدد العشري <strong>(.*?)<\/strong> إلى سادس عشر بطريقة القسمة على 16:/g, 'Convert decimal <strong>$1</strong> to hexadecimal via division by 16:');
      s = s.replace(/حوّل العدد الثنائي <strong>(.*?)<\/strong> إلى عشري بجمع الأوزان:/g, 'Convert binary <strong>$1</strong> to decimal by summing active weights:');
      s = s.replace(/حوّل العدد الثماني <strong>(.*?)<\/strong> إلى ثنائي:/g, 'Convert octal <strong>$1</strong> to binary:');
      s = s.replace(/حوّل العدد الثنائي <strong>(.*?)<\/strong> إلى ثماني:/g, 'Convert binary <strong>$1</strong> to octal:');
      s = s.replace(/حوّل العدد السادس عشر <strong>(.*?)<\/strong> إلى ثنائي:/g, 'Convert hexadecimal <strong>$1</strong> to binary:');
      s = s.replace(/حوّل العدد الثنائي <strong>(.*?)<\/strong> إلى سادس عشر:/g, 'Convert binary <strong>$1</strong> to hexadecimal:');
      s = s.replace(/حوّل العدد الثماني <strong>(.*?)<\/strong> إلى سادس عشر عبر الجسر الثنائي:/g, 'Convert octal <strong>$1</strong> to hexadecimal via binary bridge:');
      s = s.replace(/حوّل العدد السادس عشر <strong>(.*?)<\/strong> إلى ثماني عبر الجسر الثنائي:/g, 'Convert hexadecimal <strong>$1</strong> to octal via binary bridge:');

      // Hints in parens
      s = s.replace(/\(اضرب الخانات في قوى 8: الآحاد × 1، العشرات × 8\):/g, '(multiply digits by powers of 8: 1s digit × 1, 8s digit × 8):');
      s = s.replace(/\(بالقسمة المتتالية على 8 وقراءة البواقي من أسفل لأعلى\):/g, '(via successive division by 8 reading remainders bottom-up):');
      s = s.replace(/\(اضرب الخانات في أوزان قوى 16: الرمز الأيمن × 1 والأيسر × 16\):/g, '(multiply digits by powers of 16: right symbol × 1, left symbol × 16):');
      s = s.replace(/\(بالقسمة المتتالية على 16 وتحويل البواقي 10-15 لحروف\):/g, '(via successive division by 16 and converting remainders 10–15 to letters):');
      s = s.replace(/\(اجمع: الجزء الصحيح \+ كسر قوى 8\):/g, '(sum: integer part + fractional powers of 8):');
      s = s.replace(/\(اضرب الكسر في 8 واسحب الصحيح\):/g, '(multiply fraction by 8 and extract integer):');
      s = s.replace(/\(اجمع: الصحيح \+ كسر قوى 16\):/g, '(sum: integer part + fractional powers of 16):');
      s = s.replace(/\(اضرب الكسر في 16 واسحب الرمز\):/g, '(multiply fraction by 16 and extract hex symbol):');

      // Error challenges & sheet prefixes
      s = s.replace(/<strong>تحدي كشف الخطأ:<\/strong> حاول طالب تحويل/g, '<strong>Error Detection Challenge:</strong> A student tried to convert');
      s = s.replace(/<strong>تحدي كشف الخطأ:<\/strong> لتحويل/g, '<strong>Error Detection Challenge:</strong> To convert');
      s = s.replace(/<strong>تحدي كشف الخطأ:<\/strong> حوّل طالب/g, '<strong>Error Detection Challenge:</strong> A student converted');
      s = s.replace(/ما هو الخطأ الذي وقع فيه؟/g, 'What mistake was made?');
      s = s.replace(/أي رمز من التالي غير صالح/g, 'Which of the following symbols is invalid');

      // Sheet prefixes
      s = s.replace(/<strong>سؤال (\d+) في الشيت:<\/strong>/g, '<strong>Tutorial Question $1:</strong>');
      s = s.replace(/<strong>مسائل المدى \(صفحة (\d+)\):<\/strong>/g, '<strong>Range Problems (Page $1):</strong>');
      s = s.replace(/<strong>Complete \(سؤال (\d+).*?في الشيت\):<\/strong>/g, '<strong>Complete (Tutorial Q$1):</strong>');
      s = s.replace(/من مراجعة الشيت \(Complete\):/g, 'From Sheet Review (Complete):');
      s = s.replace(/من مراجعة الشيت:/g, 'From Sheet Review:');
      s = s.replace(/كم عدد البتات \(Bits\) اللازمة لتمثيل الأرقام في المدى من/g, 'How many bits are required to represent numbers in the range from');
      s = s.replace(/ما هو المكافئ الثنائي للحرف/g, 'What is the binary equivalent of');
      s = s.replace(/ما هو المكافئ العشري للعدد/g, 'What is the decimal equivalent of');
      s = s.replace(/ما هو المكافئ في النظام السادس عشر للعدد/g, 'What is the hexadecimal equivalent of');

      // Fallback single phrases
      s = s.replace(/حوّل العدد الثماني/g, 'Convert the octal number');
      s = s.replace(/حوّل العدد العشري/g, 'Convert the decimal number');
      s = s.replace(/حوّل العدد السادس عشر/g, 'Convert the hexadecimal number');
      s = s.replace(/حوّل العدد الثنائي/g, 'Convert the binary number');
      s = s.replace(/إلى النظام العشري/g, 'to decimal');
      s = s.replace(/إلى النظام الثماني/g, 'to octal');
      s = s.replace(/إلى النظام السادس عشر/g, 'to hexadecimal');
      s = s.replace(/إلى النظام الثنائي/g, 'to binary');
      s = s.replace(/إلى ثنائي/g, 'to binary');
      s = s.replace(/إلى عشري/g, 'to decimal');
      s = s.replace(/إلى ثماني/g, 'to octal');
      s = s.replace(/إلى سادس عشر/g, 'to hexadecimal');

      return s;
    }

    // Helper: Get step-by-step academic solution in current language
    function getSolutionStepsHtml(q, lang = currentLang) {
      if (lang !== 'en') return q.solutionHtml;
      if (q.solutionHtmlEn) return q.solutionHtmlEn;

      const fromBaseMap = {
        dec2bin: 10, bin2dec: 2, oct2dec: 8, dec2oct: 10,
        hex2dec: 16, dec2hex: 10, oct2bin: 8, bin2oct: 2,
        hex2bin: 16, bin2hex: 2, oct2hex: 8, hex2oct: 16
      };
      const toBaseMap = {
        dec2bin: 2, bin2dec: 10, oct2dec: 10, dec2oct: 8,
        hex2dec: 10, dec2hex: 16, oct2bin: 2, bin2oct: 8,
        hex2bin: 2, bin2hex: 16, oct2hex: 16, hex2oct: 8
      };

      if (q.stageId && fromBaseMap[q.stageId] && toBaseMap[q.stageId]) {
        const fromBase = fromBaseMap[q.stageId];
        const toBase = toBaseMap[q.stageId];
        const rawVal = q.targetNum !== undefined ? String(q.targetNum) : (q.inputVal || q.expected);
        if (rawVal) {
          const solved = solveConversionDetailed(String(rawVal), fromBase, toBase, 'en');
          if (solved && solved.stepsHtml) {
            return solved.stepsHtml;
          }
        }
      }

      // Fallback translation of common solution strings
      let s = q.solutionHtml || '';
      s = s.replace(/طريقة الحل النموذجية/g, 'Standard Academic Solution Steps');
      s = s.replace(/طريقة التنوير بأوزان قوى 2/g, 'Powers of 2 Bit-Lighting Method');
      s = s.replace(/أوزان قوى 2 للـ 8 بت:/g, 'Powers of 2 for 8 bits:');
      s = s.replace(/ننوّر/g, 'Light up');
      s = s.replace(/يتبقى/g, 'Remainder');
      s = s.replace(/نضع/g, 'Set');
      s = s.replace(/طريقة قوى 8:/g, 'Powers of 8 Method:');
      s = s.replace(/طريقة قوى 16:/g, 'Powers of 16 Method:');
      s = s.replace(/الجسر الثنائي/g, 'Binary Bridge');
      s = s.replace(/فك إلى ثنائي/g, 'Expand to Binary');
      s = s.replace(/تجميع الخانات/g, 'Regrouping bits');
      return s;
    }

    // =========================================================================
    // VISUAL SVG DIAGRAMS ENGINE (Theme & Bilingual Adaptive)
    // =========================================================================
    const SVG_SHARED_DEFS = `
      <defs>
        <pattern id="svgGridPat" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--svg-grid)" />
        </pattern>
        <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="var(--primary)" />
        </marker>
        <marker id="arrOrange" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="var(--orange)" />
        </marker>
        <marker id="arrGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="var(--accent)" />
        </marker>
        <marker id="arrWarn" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="var(--warn)" />
        </marker>
        <marker id="arrPurple" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="var(--purple)" />
        </marker>
      </defs>
    `;

    let _svgUid = 0;
    function uniquifySvgIds(svgStr) {
      const uid = ++_svgUid;
      const ids = ['svgGridPat', 'arrBlue', 'arrOrange', 'arrGreen', 'arrWarn', 'arrPurple'];
      let out = svgStr;
      ids.forEach(id => {
        const next = `${id}_u${uid}`;
        out = out.split(`id="${id}"`).join(`id="${next}"`).split(`url(#${id})`).join(`url(#${next})`);
      });
      return out;
    }

    function getNumberSystemsMapSvg(isEn) {
      return uniquifySvgIds(`
        <svg viewBox="0 0 760 185" style="width:100%;height:auto;display:block;" role="img" aria-label="${isEn ? 'Number Systems Relationship Diagram' : 'خريطة الأنظمة العددية الأربعة'}">
          ${SVG_SHARED_DEFS}
          <rect x="2" y="2" width="756" height="181" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.2"/>
          <rect x="2" y="2" width="756" height="181" rx="12" fill="url(#svgGridPat)"/>

          <!-- Connecting Routes -->
          <!-- Dec <-> Bin (Direct Center) -->
          <line x1="380" y1="54" x2="380" y2="112" stroke="var(--orange)" stroke-width="2.2" marker-end="url(#arrOrange)"/>
          <line x1="380" y1="114" x2="380" y2="56" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrGreen)"/>
          <rect x="336" y="73" width="88" height="20" rx="10" fill="var(--svg-node)" stroke="var(--orange)" stroke-width="1"/>
          <text x="380" y="87" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--orange-fg)">${isEn ? 'Weights / ÷2' : 'الأوزان / ÷2'}</text>

          <!-- Dec <-> Oct -->
          <path d="M 300 32 Q 210 38 175 64" fill="none" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          <rect x="180" y="26" width="82" height="18" rx="9" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="221" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-muted)">÷8 ⟷ ×8ⁿ</text>

          <!-- Dec <-> Hex -->
          <path d="M 460 32 Q 550 38 585 64" fill="none" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          <rect x="498" y="26" width="88" height="18" rx="9" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="542" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-muted)">÷16 ⟷ ×16ⁿ</text>

          <!-- Oct <-> Bin (3-bit) -->
          <path d="M 195 112 Q 245 142 300 144" fill="none" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#arrGreen)"/>
          <rect x="200" y="128" width="82" height="20" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="241" y="141" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-fg)">3 Bits (4-2-1)</text>

          <!-- Hex <-> Bin (4-bit) -->
          <path d="M 565 112 Q 515 142 460 144" fill="none" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#arrGreen)"/>
          <rect x="478" y="128" width="86" height="20" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="521" y="141" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-fg)">4 Bits (8-4-2-1)</text>

          <!-- Bridge Highlight Arc Oct <-> Hex -->
          <path d="M 145 122 Q 380 190 615 122" fill="none" stroke="var(--purple)" stroke-width="2" stroke-dasharray="5 4"/>
          <rect x="308" y="158" width="144" height="20" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.2"/>
          <text x="380" y="171" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--purple-fg)">🌉 ${isEn ? 'Binary Bridge Route' : 'الجسر الثنائي (8 ↔ 2 ↔ 16)'}</text>

          <!-- Node: Decimal (Top) -->
          <rect x="300" y="10" width="160" height="44" rx="11" fill="var(--svg-node)" stroke="var(--orange)" stroke-width="2.2"/>
          <circle cx="322" cy="32" r="13" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/>
          <text x="322" y="36" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="900" fill="var(--orange)">10</text>
          <text x="400" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">${isEn ? 'Decimal System' : 'النظام العشري'}</text>
          <text x="400" y="44" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="var(--svg-muted)">0 – 9</text>

          <!-- Node: Octal (Left) -->
          <rect x="28" y="66" width="180" height="48" rx="12" fill="var(--svg-node)" stroke="var(--warn)" stroke-width="2.2"/>
          <circle cx="52" cy="90" r="14" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.5"/>
          <text x="52" y="94" text-anchor="middle" font-family="Consolas,monospace" font-size="12" font-weight="900" fill="var(--warn)">8</text>
          <text x="132" y="85" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">${isEn ? 'Octal System' : 'النظام الثماني'}</text>
          <text x="132" y="102" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="var(--warn-fg)">0–7 • 3 Bits</text>

          <!-- Node: Binary (Center Bottom) -->
          <rect x="300" y="114" width="160" height="42" rx="11" fill="var(--svg-node)" stroke="var(--accent)" stroke-width="2.4"/>
          <circle cx="322" cy="135" r="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="322" y="139" text-anchor="middle" font-family="Consolas,monospace" font-size="12" font-weight="900" fill="var(--accent)">2</text>
          <text x="400" y="131" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">${isEn ? 'Binary Core' : 'النظام الثنائي'}</text>
          <text x="400" y="146" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="var(--accent-fg)">0 , 1 (Bits)</text>

          <!-- Node: Hexadecimal (Right) -->
          <rect x="552" y="66" width="180" height="48" rx="12" fill="var(--svg-node)" stroke="var(--purple)" stroke-width="2.2"/>
          <circle cx="576" cy="90" r="14" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.5"/>
          <text x="576" y="94" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="900" fill="var(--purple)">16</text>
          <text x="656" y="85" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">${isEn ? 'Hexadecimal' : 'السادس عشر'}</text>
          <text x="656" y="102" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="var(--purple-fg)">0–9, A–F • 4 Bits</text>
        </svg>
      `);
    }

    function getStageCardDiagramSvg(stageId, isEn) {
      const box = (x, w, label, sub, stroke, fill) => `
        <rect x="${x}" y="12" width="${w}" height="46" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <text x="${x + w/2}" y="32" text-anchor="middle" font-family="Consolas,monospace" font-size="11.5" font-weight="800" fill="var(--svg-text)">${label}</text>
        <text x="${x + w/2}" y="49" text-anchor="middle" font-size="8.5" font-weight="700" fill="${stroke}">${sub}</text>
      `;
      const schemas = {
        dec2bin: `
          ${box(6, 62, '(150)₁₀', 'Decimal', 'var(--orange)', 'var(--orange-soft)')}
          <line x1="72" y1="35" x2="96" y2="35" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          <rect x="98" y="12" width="112" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="154" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="8.5" fill="var(--svg-muted)">128 64 32 16 8 4 2 1</text>
          <text x="154" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" font-weight="800" fill="var(--accent)">1 0 0 1 0 1 1 0</text>
          <line x1="214" y1="35" x2="238" y2="35" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
          ${box(240, 74, '10010110₂', 'Binary', 'var(--accent)', 'var(--accent-soft)')}
        `,
        bin2dec: `
          ${box(6, 76, '(1101)₂', 'Active 1s', 'var(--accent)', 'var(--accent-soft)')}
          <line x1="86" y1="35" x2="110" y2="35" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
          <rect x="112" y="12" width="110" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="167" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9" font-weight="700" fill="var(--warn)">8 + 4 + 0 + 1</text>
          <text x="167" y="48" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">${isEn ? 'Sum 1-bits' : 'جمع الوحايد'}</text>
          <line x1="226" y1="35" x2="248" y2="35" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          ${box(250, 64, '(13)₁₀', 'Decimal', 'var(--orange)', 'var(--orange-soft)')}
        `,
        oct2dec: `
          ${box(6, 62, '(234)₈', 'Octal', 'var(--warn)', 'var(--warn-soft)')}
          <line x1="72" y1="35" x2="96" y2="35" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>
          <rect x="98" y="12" width="128" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="162" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--warn)">×64   ×8   ×1</text>
          <text x="162" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="9" fill="var(--svg-muted)">128 + 24 + 4</text>
          <line x1="230" y1="35" x2="250" y2="35" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          ${box(252, 62, '(156)₁₀', 'Decimal', 'var(--orange)', 'var(--orange-soft)')}
        `,
        dec2oct: `
          ${box(6, 62, '(91)₁₀', 'Decimal', 'var(--orange)', 'var(--orange-soft)')}
          <line x1="72" y1="35" x2="96" y2="35" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          <rect x="98" y="12" width="128" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="162" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--warn)">÷ 8  (Rem ↑)</text>
          <text x="162" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="9" fill="var(--svg-muted)">3  ←  3  ←  1</text>
          <line x1="230" y1="35" x2="250" y2="35" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>
          ${box(252, 62, '(133)₈', 'Octal', 'var(--warn)', 'var(--warn-soft)')}
        `,
        hex2dec: `
          ${box(6, 62, '(2AB)₁₆', 'Hex', 'var(--purple)', 'var(--purple-soft)')}
          <line x1="72" y1="35" x2="94" y2="35" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
          <rect x="96" y="12" width="130" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="161" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9" font-weight="800" fill="var(--purple)">×256  ×16  ×1</text>
          <text x="161" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="9" fill="var(--svg-muted)">A=10, B=11 → Sum</text>
          <line x1="230" y1="35" x2="250" y2="35" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          ${box(252, 62, '(683)₁₀', 'Decimal', 'var(--orange)', 'var(--orange-soft)')}
        `,
        dec2hex: `
          ${box(6, 64, '(428)₁₀', 'Decimal', 'var(--orange)', 'var(--orange-soft)')}
          <line x1="74" y1="35" x2="96" y2="35" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrOrange)"/>
          <rect x="98" y="12" width="126" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="161" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--purple)">÷ 16 (Rem ↑)</text>
          <text x="161" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="9" fill="var(--svg-muted)">10→A .. 15→F</text>
          <line x1="228" y1="35" x2="250" y2="35" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
          ${box(252, 62, '(1AC)₁₆', 'Hex', 'var(--purple)', 'var(--purple-soft)')}
        `,
        oct2bin: `
          ${box(6, 56, '(7)₈', '1 Digit', 'var(--warn)', 'var(--warn-soft)')}
          <line x1="66" y1="35" x2="94" y2="35" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>
          <rect x="96" y="12" width="124" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="158" y="28" text-anchor="middle" font-family="Consolas,monospace" font-size="9" font-weight="800" fill="var(--accent)">${isEn ? '3-Bit Weights' : 'أوزان ثلاثية'}</text>
          <text x="158" y="47" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="800" fill="var(--svg-text)">[ 4 | 2 | 1 ]</text>
          <line x1="224" y1="35" x2="246" y2="35" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
          ${box(248, 66, '(111)₂', '3 Bits', 'var(--accent)', 'var(--accent-soft)')}
        `,
        bin2oct: `
          ${box(6, 76, '110|101₂', 'Group 3←', 'var(--accent)', 'var(--accent-soft)')}
          <line x1="86" y1="35" x2="108" y2="35" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
          <rect x="110" y="12" width="118" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="169" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--warn)">[4+2] | [4+1]</text>
          <text x="169" y="47" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">${isEn ? 'Pad zeros left' : 'أصفار على اليسار'}</text>
          <line x1="232" y1="35" x2="252" y2="35" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>
          ${box(254, 60, '(65)₈', 'Octal', 'var(--warn)', 'var(--warn-soft)')}
        `,
        hex2bin: `
          ${box(6, 56, '(E)₁₆', 'E = 14', 'var(--purple)', 'var(--purple-soft)')}
          <line x1="66" y1="35" x2="94" y2="35" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
          <rect x="96" y="12" width="124" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="158" y="28" text-anchor="middle" font-family="Consolas,monospace" font-size="9" font-weight="800" fill="var(--accent)">${isEn ? '4-Bit Nibble' : 'أوزان رباعية'}</text>
          <text x="158" y="47" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="800" fill="var(--svg-text)">[8|4|2|1]</text>
          <line x1="224" y1="35" x2="246" y2="35" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
          ${box(248, 66, '(1110)₂', '4 Bits', 'var(--accent)', 'var(--accent-soft)')}
        `,
        bin2hex: `
          ${box(6, 78, '1010|1111', 'Group 4←', 'var(--accent)', 'var(--accent-soft)')}
          <line x1="88" y1="35" x2="108" y2="35" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
          <rect x="110" y="12" width="118" height="46" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="169" y="29" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--purple)">10(A) | 15(F)</text>
          <text x="169" y="47" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">${isEn ? '8-4-2-1 sum' : 'تجميع 4 بت'}</text>
          <line x1="232" y1="35" x2="252" y2="35" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
          ${box(254, 60, '(AF)₁₆', 'Hex', 'var(--purple)', 'var(--purple-soft)')}
        `,
        oct2hex: `
          ${box(6, 56, 'Octal₈', '3 Bits', 'var(--warn)', 'var(--warn-soft)')}
          <line x1="65" y1="35" x2="88" y2="35" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>
          <rect x="90" y="10" width="136" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 2"/>
          <text x="158" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="var(--accent-fg)">🌉 ${isEn ? 'Binary Bridge' : 'الجسر الثنائي'}</text>
          <text x="158" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--svg-text)">3-bit → 4-bit</text>
          <line x1="229" y1="35" x2="252" y2="35" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
          ${box(254, 60, 'Hex₁₆', '4 Bits', 'var(--purple)', 'var(--purple-soft)')}
        `,
        hex2oct: `
          ${box(6, 56, 'Hex₁₆', '4 Bits', 'var(--purple)', 'var(--purple-soft)')}
          <line x1="65" y1="35" x2="88" y2="35" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
          <rect x="90" y="10" width="136" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 2"/>
          <text x="158" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="var(--accent-fg)">🌉 ${isEn ? 'Binary Bridge' : 'الجسر الثنائي'}</text>
          <text x="158" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--svg-text)">4-bit → 3-bit</text>
          <line x1="229" y1="35" x2="252" y2="35" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>
          ${box(254, 60, 'Octal₈', '3 Bits', 'var(--warn)', 'var(--warn-soft)')}
        `
      };
      const inner = schemas[stageId] || schemas.dec2bin;
      return uniquifySvgIds(`<svg viewBox="0 0 320 70" style="width:100%;height:auto;display:block;">${SVG_SHARED_DEFS}<rect x="0" y="0" width="320" height="70" rx="8" fill="url(#svgGridPat)"/>${inner}</svg>`);
    }

    function getStageModalDiagramSvg(stageId, isEn) {
      let body = '';
      if (stageId === 'dec2bin') {
        body = `
          <text x="280" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--primary)">${isEn ? 'Dual Strategy: Weights Ruler & Radix Split (.25 Fraction)' : 'رسم توضيحي: مسطرة الأوزان (150) وفصل الصحيح عن الكسر (12.25)'}</text>
          ${[128,64,32,16,8,4,2,1].map((w, i) => {
            const bit = '10010110'[i];
            const on = bit === '1';
            const x = 32 + i * 62;
            return `
              <rect x="${x}" y="32" width="54" height="46" rx="8" fill="${on ? 'var(--accent-soft)' : 'var(--svg-node)'}" stroke="${on ? 'var(--accent)' : 'var(--border)'}" stroke-width="1.6"/>
              <text x="${x+27}" y="49" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" font-weight="700" fill="${on ? 'var(--accent-fg)' : 'var(--svg-muted)'}">${w}</text>
              <text x="${x+27}" y="69" text-anchor="middle" font-family="Consolas,monospace" font-size="14" font-weight="900" fill="${on ? 'var(--accent)' : 'var(--svg-muted)'}">${bit}</text>
            `;
          }).join('')}
          <rect x="42" y="92" width="210" height="42" rx="9" fill="var(--orange-soft)" stroke="var(--orange)"/>
          <text x="147" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="var(--orange-fg)">${isEn ? 'Integer: ÷2 Read Bottom-Up ↑' : 'الجزء الصحيح: قسمة ÷2 (اقرأ من أسفل ↑)'}</text>
          <text x="147" y="126" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" fill="var(--svg-text)">12₁₀ = 1100₂</text>
          <rect x="308" y="92" width="210" height="42" rx="9" fill="var(--warn-soft)" stroke="var(--warn)"/>
          <text x="413" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="var(--warn-fg)">${isEn ? 'Fraction: ×2 Read Top-Down ↓' : 'الجزء الكسري: ضرب ×2 (اقرأ من أعلى ↓)'}</text>
          <text x="413" y="126" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" fill="var(--svg-text)">0.25₁₀ = .01₂</text>
          <circle cx="280" cy="113" r="14" fill="var(--svg-node)" stroke="var(--accent)" stroke-width="2"/>
          <text x="280" y="118" text-anchor="middle" font-family="Consolas,monospace" font-size="18" font-weight="900" fill="var(--accent)">.</text>
        `;
      } else if (stageId === 'bin2dec') {
        body = `
          <text x="280" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent)">${isEn ? 'Positive & Negative Powers of 2 Across the Radix Point (1100110.111)₂' : 'قوى 2 الموجبة قبل العلامة والسالبة بعدها للرقم الكسري (1100110.111)₂'}</text>
          ${[['64','1',true],['32','1',true],['16','0',false],['8','0',false],['4','1',true],['2','1',true],['1','0',false],['.','.',true],['.5','1',true],['.25','1',true],['.125','1',true]].map((item, idx) => {
            const x = 18 + idx * 48;
            if (item[0] === '.') return `<text x="${x+20}" y="80" text-anchor="middle" font-size="22" font-weight="900" fill="var(--warn)">.</text>`;
            return `
              <rect x="${x}" y="34" width="42" height="54" rx="7" fill="${item[2] ? 'var(--accent-soft)' : 'var(--svg-node)'}" stroke="${item[2] ? 'var(--accent)' : 'var(--border)'}"/>
              <text x="${x+21}" y="52" text-anchor="middle" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="${item[2] ? 'var(--accent-fg)' : 'var(--svg-muted)'}">${item[0]}</text>
              <text x="${x+21}" y="76" text-anchor="middle" font-family="Consolas,monospace" font-size="14" font-weight="900" fill="${item[2] ? 'var(--svg-text)' : 'var(--svg-muted)'}">${item[1]}</text>
            `;
          }).join('')}
          <rect x="80" y="102" width="400" height="32" rx="8" fill="var(--orange-soft)" stroke="var(--orange)"/>
          <text x="280" y="122" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="800" fill="var(--svg-text)">(64 + 32 + 4 + 2) + (0.5 + 0.25 + 0.125) = (102.875)₁₀</text>
        `;
      } else if (stageId === 'oct2hex' || stageId === 'hex2oct') {
        const isO2H = stageId === 'oct2hex';
        body = `
          <text x="280" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--purple)">${isEn ? (isO2H ? 'Binary Bridge: Octal (754)₈ → Binary → Hexadecimal (1EC)₁₆' : 'Reverse Binary Bridge: Hex (E16)₁₆ → Binary → Octal (7026)₈') : (isO2H ? 'الجسر الثنائي خطوة بخطوة: (754)₈ ← ثنائي ← (1EC)₁₆' : 'الجسر الثنائي المعاكس خطوة بخطوة: (E16)₁₆ ← ثنائي ← (7026)₈')}</text>
          <rect x="20" y="36" width="130" height="44" rx="9" fill="${isO2H ? 'var(--warn-soft)' : 'var(--purple-soft)'}" stroke="${isO2H ? 'var(--warn)' : 'var(--purple)'}" stroke-width="1.8"/>
          <text x="85" y="54" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="900" fill="var(--svg-text)">${isO2H ? '7  |  5  |  4' : 'E  |  1  |  6'}</text>
          <text x="85" y="71" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-muted)">${isO2H ? 'Step 1: 3-bit expand' : 'Step 1: 4-bit expand'}</text>
          <line x1="154" y1="58" x2="184" y2="58" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arrGreen)"/>
          <rect x="188" y="34" width="184" height="48" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="280" y="53" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="800" fill="var(--accent-fg)">${isO2H ? '111 101 100₂' : '1110 0001 0110₂'}</text>
          <text x="280" y="71" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="var(--svg-text)">${isO2H ? '→ 0001 | 1110 | 1100' : '→ 111 | 000 | 010 | 110'}</text>
          <line x1="376" y1="58" x2="406" y2="58" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arrGreen)"/>
          <rect x="410" y="36" width="130" height="44" rx="9" fill="${isO2H ? 'var(--purple-soft)' : 'var(--warn-soft)'}" stroke="${isO2H ? 'var(--purple)' : 'var(--warn)'}" stroke-width="1.8"/>
          <text x="475" y="54" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="900" fill="var(--svg-text)">${isO2H ? '(1 E C)₁₆' : '(7 0 2 6)₈'}</text>
          <text x="475" y="71" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-muted)">${isO2H ? 'Step 2: 4-bit group' : 'Step 2: 3-bit group'}</text>
          <rect x="85" y="98" width="390" height="30" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
          <text x="280" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-muted)">${isEn ? 'Always regroup from RIGHT to LEFT, and pad missing zeros on the FAR LEFT only!' : 'التجميع يبدأ دائماً من اليمين إلى اليسار، وإكمال الأصفار يكون على أقصى اليسار فقط!'}</text>
        `;
      } else if (stageId === 'oct2bin' || stageId === 'bin2oct' || stageId === 'hex2bin' || stageId === 'bin2hex') {
        const isHex = stageId.includes('hex');
        const weights = isHex ? '8  4  2  1' : '4  2  1';
        const bitsCount = isHex ? 4 : 3;
        const accentColor = isHex ? 'var(--purple)' : 'var(--warn)';
        const accentSoft = isHex ? 'var(--purple-soft)' : 'var(--warn-soft)';
        body = `
          <text x="280" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="${accentColor}">${isEn ? `Direct Grouping Architecture: Each Base-${isHex?16:8} Digit = ${bitsCount} Binary Bits` : `آلية التجميع المباشر: كل خانة في النظام ${isHex ? 'السادس عشر' : 'الثماني'} تعادل ${bitsCount} خانات ثنائية بالضبط`}</text>
          <rect x="45" y="38" width="120" height="50" rx="10" fill="${accentSoft}" stroke="${accentColor}" stroke-width="2"/>
          <text x="105" y="60" text-anchor="middle" font-family="Consolas,monospace" font-size="14" font-weight="900" fill="var(--svg-text)">${isHex ? 'C  =  12' : '5  ,  3'}</text>
          <text x="105" y="78" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">${isHex ? 'Base 16 Symbol' : 'Base 8 Digits'}</text>
          <line x1="170" y1="63" x2="210" y2="63" stroke="${accentColor}" stroke-width="2.2" marker-end="${isHex ? 'url(#arrPurple)' : 'url(#arrWarn)'}"/>
          <rect x="215" y="35" width="150" height="56" rx="10" fill="var(--svg-node)" stroke="var(--accent)" stroke-width="2"/>
          <text x="290" y="54" text-anchor="middle" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="var(--svg-muted)">${isEn ? 'Bit Weights:' : 'أوزان الخانات:'} (${weights})</text>
          <text x="290" y="76" text-anchor="middle" font-family="Consolas,monospace" font-size="13.5" font-weight="900" fill="var(--accent)">${isHex ? '[ 1  1  0  0 ]' : '[ 1  0  1 ]'}</text>
          <line x1="370" y1="63" x2="410" y2="63" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arrGreen)"/>
          <rect x="415" y="38" width="110" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
          <text x="470" y="60" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="900" fill="var(--svg-text)">${isHex ? '1100₂' : '101011₂'}</text>
          <text x="470" y="78" text-anchor="middle" font-size="9.5" fill="var(--accent-fg)">${bitsCount}-Bit Chunk</text>
          <text x="280" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-muted)">${isEn ? 'Never drop inner zeros! Each digit must retain all required bit slots.' : 'انتبه: لا تحذف الأصفار الداخلية أو الصفر على اليسار داخل المجموعة!'}</text>
        `;
      } else {
        const isHex = stageId.includes('hex');
        const isToDec = stageId.endsWith('2dec');
        const base = isHex ? 16 : 8;
        const c = isHex ? 'var(--purple)' : 'var(--warn)';
        const soft = isHex ? 'var(--purple-soft)' : 'var(--warn-soft)';
        body = `
          <text x="280" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="${c}">${isToDec ? (isEn ? `Positional Weights Conversion: Multiply Digits by Base ${base} Powers` : `التحويل للعشري بالضرب في قوى الأساس ${base}`) : (isEn ? `Successive Division by ${base} & Bottom-Up Remainder Reading` : `القسمة المتتالية على ${base} وقراءة البواقي من أسفل لأعلى`)}</text>
          <rect x="40" y="36" width="140" height="54" rx="10" fill="${isToDec ? soft : 'var(--orange-soft)'}" stroke="${isToDec ? c : 'var(--orange)'}" stroke-width="2"/>
          <text x="110" y="59" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="900" fill="var(--svg-text)">${isHex ? (isToDec ? '(2AB)₁₆' : '(683)₁₀') : (isToDec ? '(234)₈' : '(91)₁₀')}</text>
          <text x="110" y="78" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">${isEn ? 'Input Value' : 'العدد المعطى'}</text>
          <line x1="185" y1="63" x2="215" y2="63" stroke="${c}" stroke-width="2.2" marker-end="${isHex ? 'url(#arrPurple)' : 'url(#arrWarn)'}"/>
          <rect x="220" y="36" width="150" height="54" rx="10" fill="var(--svg-node)" stroke="var(--border)" stroke-width="1.6"/>
          <text x="295" y="58" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" font-weight="800" fill="${c}">${isToDec ? `×${base}²  |  ×${base}¹  |  ×${base}⁰` : `÷ ${base}  →  Rem ↑`}</text>
          <text x="295" y="78" text-anchor="middle" font-size="9" fill="var(--svg-muted)">${isToDec ? (isEn ? 'Sum Weighted Terms' : 'جمع القيم الموزونة') : (isEn ? 'Read Bottom-Up ↑' : 'اقرأ البواقي من أسفل ↑')}</text>
          <line x1="375" y1="63" x2="405" y2="63" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arrGreen)"/>
          <rect x="410" y="36" width="115" height="54" rx="10" fill="${isToDec ? 'var(--orange-soft)' : soft}" stroke="${isToDec ? 'var(--orange)' : c}" stroke-width="2"/>
          <text x="467" y="59" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="900" fill="var(--svg-text)">${isHex ? (isToDec ? '(683)₁₀' : '(2AB)₁₆') : (isToDec ? '(156)₁₀' : '(133)₈')}</text>
          <text x="467" y="78" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">${isEn ? 'Result Base' : 'الناتج النهائي'}</text>
          <text x="280" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-muted)">${isHex ? 'A=10 • B=11 • C=12 • D=13 • E=14 • F=15' : `Base ${base}: Valid digits ${base === 8 ? '0–7' : '0–9, A–F'}`}</text>
        `;
      }
      return uniquifySvgIds(`
        <div class="guide-diagram-box">
          <svg viewBox="0 0 560 142" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
            ${SVG_SHARED_DEFS}
            <rect x="1" y="1" width="558" height="140" rx="11" fill="var(--svg-bg)" stroke="var(--border)"/>
            <rect x="1" y="1" width="558" height="140" rx="11" fill="url(#svgGridPat)"/>
            ${body}
          </svg>
        </div>
      `);
    }

    function getLectureCardSvg(lecNum) {
      const svgs = {
        1: `<svg viewBox="0 0 320 76"><rect x="1" y="1" width="318" height="74" rx="10" fill="var(--svg-bg)" stroke="var(--border)"/>
              <rect x="24" y="16" width="44" height="44" rx="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.8"/>
              <text x="46" y="42" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="900" fill="var(--orange)">CPU</text>
              <line x1="72" y1="38" x2="108" y2="38" stroke="var(--orange)" stroke-width="1.8" stroke-dasharray="3 2"/>
              <rect x="110" y="16" width="96" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
              <text x="158" y="34" text-anchor="middle" font-family="Consolas,monospace" font-size="10" font-weight="800" fill="var(--accent-fg)">RAM ↔ SSD</text>
              <text x="158" y="50" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">GHz • IPOS</text>
              <line x1="210" y1="38" x2="244" y2="38" stroke="var(--purple)" stroke-width="1.8" stroke-dasharray="3 2"/>
              <rect x="246" y="16" width="52" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.6"/>
              <text x="272" y="42" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="900" fill="var(--purple)">GPU</text></svg>`,
        2: `<svg viewBox="0 0 320 76"><rect x="1" y="1" width="318" height="74" rx="10" fill="var(--svg-bg)" stroke="var(--border)"/>
              <rect x="30" y="11" width="260" height="15" rx="5" fill="var(--teal-soft)" stroke="var(--teal)"/><text x="160" y="22" text-anchor="middle" font-size="9" font-weight="800" fill="var(--teal-fg)">User Apps • IDEs • Browsers</text>
              <rect x="30" y="30" width="260" height="17" rx="5" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="160" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-fg)">OS Kernel • Scheduler • Drivers</text>
              <rect x="30" y="51" width="260" height="14" rx="5" fill="var(--warn-soft)" stroke="var(--warn)"/><text x="160" y="61" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--warn-fg)">Hardware (CPU • RAM • Disk)</text></svg>`,
        3: `<svg viewBox="0 0 320 76"><rect x="1" y="1" width="318" height="74" rx="10" fill="var(--svg-bg)" stroke="var(--border)"/>
              <circle cx="48" cy="38" r="22" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.8"/><text x="48" y="42" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="900" fill="var(--orange)">₂₀₁</text>
              <line x1="74" y1="38" x2="104" y2="38" stroke="var(--accent)" stroke-width="2"/>
              <rect x="108" y="16" width="104" height="44" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/><text x="160" y="35" text-anchor="middle" font-family="Consolas,monospace" font-size="11.5" font-weight="900" fill="var(--warn-fg)">10 ↔ 2 ↔ 8 ↔ 16</text><text x="160" y="51" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">12 Conversion Routes</text>
              <line x1="216" y1="38" x2="246" y2="38" stroke="var(--purple)" stroke-width="2"/>
              <circle cx="272" cy="38" r="22" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/><text x="272" y="42" text-anchor="middle" font-family="Consolas,monospace" font-size="11.5" font-weight="900" fill="var(--purple)">0xFF</text></svg>`,
        4: `<svg viewBox="0 0 320 76"><rect x="1" y="1" width="318" height="74" rx="10" fill="var(--svg-bg)" stroke="var(--border)"/>
              <ellipse cx="48" cy="38" rx="28" ry="14" fill="var(--rose-soft)" stroke="var(--rose)"/><text x="48" y="41" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">Start</text>
              <line x1="78" y1="38" x2="102" y2="38" stroke="var(--rose)" stroke-width="1.8"/>
              <rect x="104" y="22" width="54" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="131" y="41" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--svg-text)">Code</text>
              <line x1="160" y1="38" x2="182" y2="38" stroke="var(--accent)" stroke-width="1.8"/>
              <polygon points="212,16 244,38 212,60 180,38" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/><text x="212" y="41" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">i &gt; 0?</text>
              <line x1="246" y1="38" x2="264" y2="38" stroke="var(--purple)" stroke-width="1.8"/>
              <ellipse cx="288" cy="38" rx="24" ry="14" fill="var(--purple-soft)" stroke="var(--purple)"/><text x="288" y="41" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">End</text></svg>`,
        5: `<svg viewBox="0 0 320 76"><rect x="1" y="1" width="318" height="74" rx="10" fill="var(--svg-bg)" stroke="var(--border)"/>
              <circle cx="56" cy="38" r="15" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.8"/><text x="56" y="41" text-anchor="middle" font-size="9" font-weight="800" fill="var(--teal)">PC</text>
              <line x1="74" y1="38" x2="128" y2="38" stroke="var(--teal)" stroke-width="1.8" stroke-dasharray="4 2"/>
              <rect x="130" y="22" width="60" height="32" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/><text x="160" y="41" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="800" fill="var(--accent-fg)">Router</text>
              <line x1="192" y1="38" x2="244" y2="38" stroke="var(--purple)" stroke-width="1.8" stroke-dasharray="4 2"/>
              <circle cx="264" cy="38" r="18" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/><text x="264" y="41" text-anchor="middle" font-family="Consolas,monospace" font-size="9" font-weight="800" fill="var(--purple)">IPv4</text></svg>`,
        6: `<svg viewBox="0 0 320 76"><rect x="1" y="1" width="318" height="74" rx="10" fill="var(--svg-bg)" stroke="var(--border)"/>
              <path d="M56 14 L78 22 V38 C78 51 67 60 56 64 C45 60 34 51 34 38 V22 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
              <path d="M47 38 L53 44 L66 31" stroke="var(--accent)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
              <rect x="104" y="18" width="184" height="40" rx="8" fill="var(--svg-node)" stroke="var(--border)"/>
              <text x="196" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">ESD Safety • Troubleshooting</text>
              <text x="196" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="var(--warn-fg)">Cybersecurity & Backups</text></svg>`
      };
      return `<div class="lec-card-visual">${svgs[lecNum] || svgs[1]}</div>`;
    }

    function getTheoryGuideDiagramSvg(lecKey, idx, isEn) {
      let inner = '';
      let w = 580, h = 148;
      if (lecKey === 'lec1') {
        const cards = [
          // 0: IT & Domains
          `
            <circle cx="290" cy="74" r="32" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.2"/>
            <text x="290" y="72" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--primary)">IT Hub</text>
            <text x="290" y="87" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">Digital Core</text>
            ${[
              [95,30,'Cybersecurity','الأمن السيبراني','var(--danger)','var(--danger-soft)'],
              [485,30,'Cloud Computing','الحوسبة السحابية','var(--accent)','var(--accent-soft)'],
              [95,116,'Data Science','علم البيانات','var(--warn)','var(--warn-soft)'],
              [485,116,'Networking & Dev','الشبكات والبرمجة','var(--purple)','var(--purple-soft)']
            ].map(([cx,cy,en,ar,c,bg]) => `
              <line x1="${cx < 290 ? cx+58 : cx-58}" y1="${cy}" x2="${cx < 290 ? 258 : 322}" y2="74" stroke="${c}" stroke-width="1.8" stroke-dasharray="4 3"/>
              <rect x="${cx-68}" y="${cy-18}" width="136" height="36" rx="10" fill="${bg}" stroke="${c}" stroke-width="1.6"/>
              <text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-text)">${isEn ? en : ar}</text>
            `).join('')}
          `,
          // 1: 4 Computer Pillars
          `
            ${[
              [18,'Hardware','العتاد المادي','CPU / Screen','var(--primary)','var(--primary-soft)'],
              [158,'Software','البرمجيات','Banking App','var(--accent)','var(--accent-soft)'],
              [298,'Data','البيانات الخام','PIN / Balance','var(--warn)','var(--warn-soft)'],
              [438,'User','المستخدم','Operator','var(--purple)','var(--purple-soft)']
            ].map(([x,en,ar,sub,c,bg], i) => `
              <rect x="${x}" y="28" width="124" height="90" rx="12" fill="${bg}" stroke="${c}" stroke-width="2"/>
              <text x="${x+62}" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="var(--svg-text)">${isEn ? en : ar}</text>
              <text x="${x+62}" y="80" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" font-weight="700" fill="${c}">${sub}</text>
              <text x="${x+62}" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-muted)">ATM Pillar #${i+1}</text>
              ${i < 3 ? `<line x1="${x+124}" y1="73" x2="${x+140}" y2="73" stroke="var(--svg-muted)" stroke-width="2"/>` : ''}
            `).join('')}
          `,
          // 2: IPOS + GIGO
          `
            <rect x="18" y="34" width="110" height="52" rx="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="73" y="56" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--svg-text)">${isEn?'1. Input':'1. الإدخال'}</text><text x="73" y="74" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="var(--primary)">5 + 3</text>
            <line x1="132" y1="60" x2="176" y2="60" stroke="var(--primary)" stroke-width="2.2" marker-end="url(#arrBlue)"/>
            <rect x="180" y="24" width="130" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="245" y="48" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--svg-text)">${isEn?'2. Process':'2. المعالجة'}</text><text x="245" y="68" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="var(--accent-fg)">CPU Execution</text>
            <line x1="314" y1="60" x2="360" y2="60" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arrGreen)"/>
            <rect x="364" y="34" width="110" height="52" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="2"/><text x="419" y="56" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--svg-text)">${isEn?'3. Output':'3. الإخراج'}</text><text x="419" y="74" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" fill="var(--purple-fg)">Result = 8</text>
            <rect x="180" y="96" width="130" height="36" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/><text x="245" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--warn-fg)">${isEn?'4. Storage ↕ Save':'4. التخزين الدائم ↕'}</text>
            <rect x="492" y="26" width="76" height="106" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6"/><text x="530" y="58" text-anchor="middle" font-family="Consolas,monospace" font-size="12" font-weight="900" fill="var(--danger)">GIGO</text><text x="530" y="78" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-text)">${isEn?'Bad In':'مدخل فاسد'}</text><text x="530" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--danger-fg)">${isEn?'Bad Out':'مخرج فاسد'}</text>
          `,
          // 3: CPU Cores & GHz Wave
          `
            <rect x="26" y="18" width="230" height="112" rx="12" fill="var(--svg-node)" stroke="var(--primary)" stroke-width="2"/>
            <text x="141" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--primary)">CPU Multi-Core Package</text>
            <rect x="44" y="48" width="90" height="30" rx="6" fill="var(--primary-soft)" stroke="var(--primary)"/><text x="89" y="67" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">Core 1</text>
            <rect x="148" y="48" width="90" height="30" rx="6" fill="var(--primary-soft)" stroke="var(--primary)"/><text x="193" y="67" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">Core 2</text>
            <rect x="44" y="86" width="90" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="89" y="105" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">Core 3</text>
            <rect x="148" y="86" width="90" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="193" y="105" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">Core 4</text>
            <rect x="284" y="24" width="270" height="100" rx="12" fill="var(--svg-node)" stroke="var(--warn)" stroke-width="1.8"/>
            <text x="419" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--warn-fg)">Clock Signal: 3.5 GHz = 3.5B Cycles/sec</text>
            <polyline points="304,92 324,92 324,62 348,62 348,92 372,92 372,62 396,62 396,92 420,92 420,62 444,62 444,92 468,92 468,62 492,62 492,92 534,92" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
            <text x="419" y="112" text-anchor="middle" font-size="9" fill="var(--svg-muted)">${isEn?'Cycles + Architecture (IPC) + Cache':'التردد + المعمارية + الكاش = الأداء الحقيقي'}</text>
          `,
          // 4: CPU vs GPU Parallelism
          `
            <rect x="24" y="20" width="248" height="108" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8"/>
            <text x="148" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="var(--primary)">CPU (Sequential Logic)</text>
            <rect x="44" y="54" width="46" height="44" rx="6" fill="var(--svg-node)" stroke="var(--primary)"/><text x="67" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">C1</text>
            <rect x="98" y="54" width="46" height="44" rx="6" fill="var(--svg-node)" stroke="var(--primary)"/><text x="121" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">C2</text>
            <rect x="152" y="54" width="46" height="44" rx="6" fill="var(--svg-node)" stroke="var(--primary)"/><text x="175" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">C3</text>
            <rect x="206" y="54" width="46" height="44" rx="6" fill="var(--svg-node)" stroke="var(--primary)"/><text x="229" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="var(--svg-text)">C4</text>
            <text x="148" y="117" text-anchor="middle" font-size="9" fill="var(--svg-muted)">Few Complex Control Cores</text>
            <rect x="308" y="20" width="248" height="108" rx="12" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/>
            <text x="432" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="var(--purple)">GPU (Massive Parallelism)</text>
            ${[0,1,2].map(r => [0,1,2,3,4,5,6,7].map(col => `<rect x="${330+col*26}" y="${52+r*16}" width="20" height="11" rx="3" fill="var(--purple)"/>`).join('')).join('')}
            <text x="432" y="117" text-anchor="middle" font-size="9" fill="var(--svg-muted)">Thousands of Cores • 3D & AI Workloads</text>
          `,
          // 5: RAM & Storage Hierarchy
          `
            ${[['1 KB','~1,000 Bytes','var(--svg-muted)'],['1 MB','~1,000 KB','var(--primary)'],['1 GB','~1,000 MB','var(--accent)'],['1 TB','~1,000 GB','var(--purple)']].map(([u,sub,c], i) => {
              const x = 22 + i * 138;
              return `
                <rect x="${x}" y="22" width="118" height="72" rx="10" fill="var(--svg-node)" stroke="${c}" stroke-width="2"/>
                <text x="${x+59}" y="52" text-anchor="middle" font-family="Consolas,monospace" font-size="16" font-weight="900" fill="${c}">${u}</text>
                <text x="${x+59}" y="76" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="var(--svg-muted)">${sub}</text>
                ${i < 3 ? `<line x1="${x+120}" y1="58" x2="${x+134}" y2="58" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrWarn)"/>` : ''}
              `;
            }).join('')}
            <rect x="44" y="106" width="492" height="28" rx="8" fill="var(--warn-soft)" stroke="var(--warn)"/>
            <text x="290" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="var(--warn-fg)">⚡ ${isEn ? 'RAM = Volatile (Lost when Power OFF) | 1GB = 200 Photos (5MB each)' : 'ذاكرة RAM متطايرة (تفقد محتواها بفصل الكهرباء) | 1GB ≈ 200 صورة (5MB للصورة)'}</text>
          `,
          // 6: HDD vs SSD Cutaway
          `
            <rect x="24" y="18" width="252" height="114" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>
            <text x="150" y="38" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--warn-fg)">HDD (Magnetic Spinning Disk)</text>
            <circle cx="88" cy="80" r="32" fill="var(--svg-node)" stroke="var(--warn)" stroke-width="2"/>
            <circle cx="88" cy="80" r="10" fill="var(--warn)" opacity="0.5"/>
            <line x1="140" y1="108" x2="102" y2="86" stroke="var(--svg-text)" stroke-width="3" stroke-linecap="round"/>
            <text x="205" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-text)">• Moving Parts</text>
            <text x="205" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-fg)">• Low Cost / GB</text>
            <rect x="304" y="18" width="252" height="114" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="430" y="38" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--accent-fg)">SSD (Solid-State Flash Chips)</text>
            <rect x="328" y="54" width="38" height="46" rx="5" fill="var(--svg-node)" stroke="var(--accent)" stroke-width="1.8"/>
            <rect x="374" y="54" width="38" height="46" rx="5" fill="var(--svg-node)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="485" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-text)">• No Moving Parts</text>
            <text x="485" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--primary)">• Ultra-Fast Boot ⚡</text>
          `,
          // 7: IT Student Spec Balance
          `
            <text x="290" y="22" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--primary)">${isEn ? 'Step 1: Identify Purpose → Ideal IT Student Configuration' : 'الخطوة 1: تحديد الغرض ← التجميعة المثالية لطالب البرمجة'}</text>
            ${[
              [24,'CPU','Multi-Core','var(--primary)','var(--primary-soft)'],
              [162,'RAM','16 GB (32 VMs)','var(--accent)','var(--accent-soft)'],
              [300,'Storage','512GB-1TB SSD','var(--warn)','var(--warn-soft)'],
              [438,'GPU','Integrated / AI','var(--purple)','var(--purple-soft)']
            ].map(([x,t,v,c,bg]) => `
              <rect x="${x}" y="38" width="120" height="82" rx="11" fill="${bg}" stroke="${c}" stroke-width="2"/>
              <text x="${x+60}" y="68" text-anchor="middle" font-family="Consolas,monospace" font-size="14" font-weight="900" fill="${c}">${t}</text>
              <text x="${x+60}" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-text)">${v}</text>
            `).join('')}
          `
        ];
        inner = cards[idx] || cards[0];
      } else if (lecKey === 'lec2') {
        const cards = [
          // 0: Onion Layer Stack
          `
            <rect x="65" y="14" width="450" height="28" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/><text x="290" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">1. User (Human Operator) ↕</text>
            <rect x="95" y="48" width="390" height="28" rx="8" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8"/><text x="290" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">2. Application Software (Word, VS Code, Browsers) ↕</text>
            <rect x="125" y="82" width="330" height="28" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/><text x="290" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">3. System Software & OS Kernel (Windows, Linux) ↕</text>
            <rect x="155" y="114" width="270" height="24" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/><text x="290" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--warn-fg)">4. Physical Hardware (CPU, RAM, Disk)</text>
          `,
          // 1: System vs Application Taxonomy
          `
            <rect x="200" y="12" width="180" height="32" rx="9" fill="var(--svg-node)" stroke="var(--primary)" stroke-width="2"/><text x="290" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--primary)">${isEn?'Computer Software':'تصنيف البرمجيات'}</text>
            <line x1="240" y1="44" x2="145" y2="68" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrGreen)"/>
            <line x1="340" y1="44" x2="435" y2="68" stroke="var(--purple)" stroke-width="2" marker-end="url(#arrPurple)"/>
            <rect x="30" y="70" width="230" height="62" rx="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="145" y="92" text-anchor="middle" font-size="11" font-weight="900" fill="var(--accent-fg)">System Software</text>
            <text x="145" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">OS • Device Drivers • Utilities</text>
            <rect x="320" y="70" width="230" height="62" rx="11" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/>
            <text x="435" y="92" text-anchor="middle" font-size="11" font-weight="900" fill="var(--purple-fg)">Application Software</text>
            <text x="435" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">Browsers • IDEs • Games • Office</text>
          `,
          // 2: 7 OS Functions Hub
          `
            <rect x="215" y="48" width="150" height="52" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>
            <text x="290" y="71" text-anchor="middle" font-size="12" font-weight="900" fill="var(--accent-fg)">OS Kernel</text>
            <text x="290" y="88" text-anchor="middle" font-size="9" fill="var(--svg-text)">7 Core Functions</text>
            ${[
              [22,16,'CPU Scheduling','var(--primary)'],
              [22,60,'RAM & Virtual Mem','var(--primary)'],
              [22,104,'Files & Folders','var(--warn)'],
              [418,16,'Device Drivers','var(--purple)'],
              [418,60,'Security & Users','var(--danger)'],
              [418,104,'UI (GUI/CLI) & Net','var(--accent)']
            ].map(([x,y,txt,c]) => `
              <rect x="${x}" y="${y}" width="140" height="30" rx="8" fill="var(--svg-node)" stroke="${c}" stroke-width="1.6"/>
              <text x="${x+70}" y="${y+19}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--svg-text)">${txt}</text>
              <line x1="${x < 290 ? x+140 : x}" y1="${y+15}" x2="${x < 290 ? 215 : 365}" y2="74" stroke="${c}" stroke-width="1.4" stroke-dasharray="3 2"/>
            `).join('')}
          `,
          // 3: CPU Time Slicing & Virtual Memory
          `
            <text x="290" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="var(--primary)">${isEn?'CPU Time-Slicing (Multitasking) & Virtual Memory Paging':'تقطيع الزمن للمعالج (Quantum) والذاكرة الافتراضية'}</text>
            <rect x="30" y="34" width="120" height="34" rx="6" fill="var(--primary-soft)" stroke="var(--primary)"/><text x="90" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">P1: IDE (Slice)</text>
            <rect x="160" y="34" width="120" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="220" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">P2: Browser</text>
            <rect x="290" y="34" width="120" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)"/><text x="350" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">P3: Music</text>
            <rect x="420" y="34" width="130" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple)"/><text x="485" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">Context Switch</text>
            <rect x="85" y="88" width="160" height="40" rx="9" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="165" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-fg)">Physical RAM (Fast)</text>
            <line x1="250" y1="108" x2="328" y2="108" stroke="var(--warn)" stroke-width="2" stroke-dasharray="4 2"/>
            <rect x="332" y="88" width="165" height="40" rx="9" fill="var(--warn-soft)" stroke="var(--warn)"/><text x="414" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--warn-fg)">Disk Virtual Page File</text>
          `,
          // 4: Boot Sequence Pipeline
          `
            ${[
              [18,'1. Power On','زر الطاقة','Electrical','var(--warn)','var(--warn-soft)'],
              [158,'2. BIOS/UEFI','فحص POST','ROM Firmware','var(--primary)','var(--primary-soft)'],
              [298,'3. Bootloader','محمل الإقلاع','Loads Kernel','var(--purple)','var(--purple-soft)'],
              [438,'4. OS Desktop','نظام التشغيل','Loaded in RAM','var(--accent)','var(--accent-soft)']
            ].map(([x,t,sub,d,c,bg], i) => `
              <rect x="${x}" y="30" width="122" height="86" rx="11" fill="${bg}" stroke="${c}" stroke-width="1.8"/>
              <text x="${x+61}" y="58" text-anchor="middle" font-size="11" font-weight="900" fill="var(--svg-text)">${t}</text>
              <text x="${x+61}" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="${c}">${isEn ? d : sub}</text>
              ${i < 3 ? `<line x1="${x+122}" y1="73" x2="${x+140}" y2="73" stroke="${c}" stroke-width="2" marker-end="url(#arrBlue)"/>` : ''}
            `).join('')}
          `,
          // 5: Utility Software Toolkit
          `
            ${[
              [24,'Antivirus','الحماية من الفيروسات','var(--danger)','var(--danger-soft)'],
              [162,'Backup','النسخ الاحتياطي','var(--primary)','var(--primary-soft)'],
              [300,'Compression','ضغط ZIP/RAR','var(--purple)','var(--purple-soft)'],
              [438,'Maintenance','الصيانة والتنظيف','var(--accent)','var(--accent-soft)']
            ].map(([x,en,ar,c,bg]) => `
              <rect x="${x}" y="32" width="118" height="82" rx="12" fill="${bg}" stroke="${c}" stroke-width="2"/>
              <text x="${x+59}" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="${c}">${en}</text>
              <text x="${x+59}" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-text)">${ar}</text>
            `).join('')}
          `,
          // 6: 3 Translators Comparison
          `
            <rect x="20" y="14" width="540" height="34" rx="8" fill="var(--primary-soft)" stroke="var(--primary)"/><text x="290" y="35" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-text)">1. Compiler (C++): Full Source → Stand-alone Machine .EXE (Fastest Execution)</text>
            <rect x="20" y="56" width="540" height="34" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="290" y="77" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-text)">2. Interpreter (Python): Line-by-Line Execution (No .EXE • Stops at 1st error)</text>
            <rect x="20" y="98" width="540" height="34" rx="8" fill="var(--warn-soft)" stroke="var(--warn)"/><text x="290" y="119" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-text)">3. Assembler: Low-Level Mnemonics (MOV, ADD) → Machine Code 010101</text>
          `,
          // 7: Software Selection Decision Factors
          `
            ${[['Compatibility','التوافق'],['Cost & License','التكلفة والترخيص'],['Vendor Support','الدعم والتحديث'],['Usability','سهولة الاستخدام']].map(([en,ar], i) => {
              const x = 22 + i * 138;
              return `<rect x="${x}" y="34" width="120" height="76" rx="10" fill="var(--svg-node)" stroke="var(--primary)" stroke-width="1.8"/>
                <text x="${x+60}" y="66" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--primary)">${en}</text>
                <text x="${x+60}" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-text)">${ar}</text>`;
            }).join('')}
          `
        ];
        inner = cards[idx] || cards[0];
      } else if (lecKey === 'lec4') {
        h = idx === 3 ? 175 : 148;
        const cards = [
          // 0: Logic Precision & 10/0 Error
          `
            <rect x="24" y="28" width="248" height="90" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8"/>
            <text x="148" y="54" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--primary)">${isEn?'Human Reasoning':'الفهم البشري (تخمين)'}</text>
            <text x="148" y="82" text-anchor="middle" font-size="10" fill="var(--svg-text)">"Divide ~ by 0" → Guesses intent</text>
            <rect x="308" y="28" width="248" height="90" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.8"/>
            <text x="432" y="54" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--danger)">${isEn?'Computer Logic':'منطق الحاسوب (دقة صارمة)'}</text>
            <text x="432" y="82" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="800" fill="var(--danger-fg)">10 / 0 → ZeroDivisionError ❌</text>
          `,
          // 1: Language Abstraction Ladder
          `
            <rect x="30" y="16" width="520" height="32" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/><text x="290" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-fg)">High-Level (Python, Java, C++) — Human-Readable</text>
            <line x1="290" y1="48" x2="290" y2="60" stroke="var(--primary)" stroke-width="2"/>
            <rect x="60" y="60" width="460" height="32" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/><text x="290" y="80" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" font-weight="800" fill="var(--warn-fg)">Assembly (MOV, ADD) — Hardware Mnemonics</text>
            <line x1="290" y1="92" x2="290" y2="104" stroke="var(--primary)" stroke-width="2"/>
            <rect x="90" y="104" width="400" height="30" rx="8" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8"/><text x="290" y="123" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="800" fill="var(--svg-text)">Machine Language (10110000 01100001) — Direct CPU Voltage</text>
          `,
          // 2: Problem to Program Pipeline
          `
            ${[
              [16,'1. Problem','المشكلة','var(--danger)','var(--danger-soft)'],
              [128,'2. Algorithm','الخوارزمية','var(--warn)','var(--warn-soft)'],
              [240,'3. Flowchart','خريطة التدفق','var(--primary)','var(--primary-soft)'],
              [352,'4. Code','كتابة الكود','var(--purple)','var(--purple-soft)'],
              [464,'5. Output','التشغيل','var(--accent)','var(--accent-soft)']
            ].map(([x,en,ar,c,bg], i) => `
              <rect x="${x}" y="38" width="98" height="70" rx="10" fill="${bg}" stroke="${c}" stroke-width="1.8"/>
              <text x="${x+49}" y="68" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--svg-text)">${en}</text>
              <text x="${x+49}" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="${c}">${ar}</text>
              ${i < 4 ? `<line x1="${x+99}" y1="73" x2="${x+110}" y2="73" stroke="${c}" stroke-width="2"/>` : ''}
            `).join('')}
          `,
          // 3: Standard Flowchart Symbols Reference
          `
            <text x="290" y="20" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--primary)">${isEn ? 'Standard Flowchart Shapes Reference' : 'دليل الأشكال الهندسية القياسية لخرائط التدفق'}</text>
            <!-- Oval -->
            <ellipse cx="68" cy="70" rx="46" ry="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/>
            <text x="68" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">Start / End</text>
            <text x="68" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--primary-fg)">${isEn?'Terminal':'البداية/النهاية'}</text>
            <!-- Parallelogram -->
            <polygon points="154,50 228,50 212,90 138,90" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="2"/>
            <text x="183" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--svg-text)">Read / Print</text>
            <text x="183" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--purple-fg)">${isEn?'Input/Output':'إدخال / إخراج'}</text>
            <!-- Rectangle -->
            <rect x="248" y="48" width="90" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="293" y="74" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" font-weight="800" fill="var(--svg-text)">Sum = A+B</text>
            <text x="293" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-fg)">${isEn?'Process':'عملية حسابية'}</text>
            <!-- Diamond -->
            <polygon points="410,44 456,70 410,96 364,70" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>
            <text x="410" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="var(--svg-text)">i &lt;= 4?</text>
            <text x="410" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--warn-fg)">${isEn?'Decision (Y/N)':'اتخاذ القرار'}</text>
            <!-- Arrow -->
            <line x1="482" y1="70" x2="546" y2="70" stroke="var(--primary)" stroke-width="3" marker-end="url(#arrBlue)"/>
            <text x="516" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-muted)">${isEn?'Flowline':'اتجاه التدفق'}</text>
            <text x="290" y="150" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">${isEn?'Every Yes/No branch must have an explicit direction arrow!':'انتبه: شكل المعين هو الوحيد الذي يخرج منه فرعان (Yes / No)'}</text>
          `,
          // 4: Trace Table Concept
          `
            <rect x="28" y="24" width="210" height="98" rx="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8"/>
            <text x="133" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="var(--primary)">Loop Iteration Logic</text>
            <text x="133" y="76" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" fill="var(--svg-text)">i = 1; Sum = 0</text>
            <text x="133" y="98" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" fill="var(--warn-fg)">Sum = Sum + i; i++</text>
            <line x1="244" y1="73" x2="294" y2="73" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#arrGreen)"/>
            <rect x="300" y="20" width="252" height="106" rx="10" fill="var(--svg-node)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="426" y="42" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--accent-fg)">Trace Table Memory Log</text>
            <text x="426" y="66" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="var(--svg-text)">Step 1: i=1 | Sum=1</text>
            <text x="426" y="86" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="var(--svg-text)">Step 2: i=2 | Sum=3</text>
            <text x="426" y="106" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="var(--primary)">Step 4: Sum=10 → Print!</text>
          `
        ];
        inner = cards[idx] || cards[0];
      }
      return uniquifySvgIds(`
        <div class="guide-diagram-box">
          <svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:0 auto;">
            ${SVG_SHARED_DEFS}
            <rect x="1" y="1" width="${w-2}" height="${h-2}" rx="12" fill="var(--svg-bg)" stroke="var(--border)"/>
            <rect x="1" y="1" width="${w-2}" height="${h-2}" rx="12" fill="url(#svgGridPat)"/>
            ${inner}
          </svg>
        </div>
      `);
    }

    function renderLecturesDashboard() {
      const container = document.getElementById('lectureGrid');
      if (!container) return;
      const isEn = (currentLang === 'en');

      const lecPalettes = {
        1: { accent: 'var(--orange)', soft: 'var(--orange-soft)', fg: 'var(--orange-fg)' },
        2: { accent: 'var(--accent)', soft: 'var(--accent-soft)', fg: 'var(--accent-fg)' },
        3: { accent: 'var(--warn)', soft: 'var(--warn-soft)', fg: 'var(--warn-fg)' },
        4: { accent: 'var(--rose)', soft: 'var(--rose-soft)', fg: 'var(--rose-fg)' },
        5: { accent: 'var(--purple)', soft: 'var(--purple-soft)', fg: 'var(--purple-fg)' },
        6: { accent: 'var(--teal)', soft: 'var(--teal-soft)', fg: 'var(--teal-fg)' }
      };

      container.innerHTML = COURSE_LECTURES.map(lec => {
        const isCurrent = lec.isCurrent;
        const p = lecPalettes[lec.num] || lecPalettes[1];
        const badgeText = isEn
          ? (isCurrent ? 'Lecture 3 ⭐: Active Core' : `Lecture ${lec.num}: Module`)
          : (isCurrent ? 'المحاضرة 3 ⭐: النواة النشطة' : lec.badge);
        const statusText = isEn
          ? (isCurrent ? 'Active & Ready' : 'Overview Ready')
          : (isCurrent ? 'نشط وتفاعلي' : lec.status);
        const titleText = isEn ? lec.en : lec.title;
        const subTitleText = isEn
          ? `Module ${lec.num} • IT Essentials Curriculum`
          : `المحاضرة ${lec.num} • أساسيات تكنولوجيا المعلومات`;
        const summaryText = isEn ? (lec.summaryEn || lec.summary) : lec.summary;
        const topicsList = (isEn && lec.topicsEn ? lec.topicsEn : lec.topics).slice(0, 4);

        return `
          <div class="lecture-card ${isCurrent ? 'active-lecture' : ''}" style="--card-accent:${p.accent};--card-soft:${p.soft};--card-fg:${p.fg};">
            <div>
              ${getLectureCardSvg(lec.num)}
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
                <span class="lecture-badge">
                  ${badgeText}
                </span>
                <span class="tag ${isCurrent ? 'hard' : 'easy'}" style="font-size:0.75rem;">${statusText}</span>
              </div>
              <h3 style="font-size:1.15rem;font-weight:800;color:var(--text);margin-bottom:4px;">${titleText}</h3>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:10px;">${subTitleText}</div>
              <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.55;">${summaryText}</p>

              <div style="font-size:0.82rem;font-weight:700;color:${p.fg};margin-top:12px;">${isEn ? 'Key Topics & Learning Outcomes:' : 'أبرز محاور ومخرجات المحاضرة:'}</div>
              <ul class="lecture-topics-list">
                ${topicsList.map(t => `<li>${t}</li>`).join('')}
              </ul>
            </div>

            <div style="margin-top:14px;border-top:1px solid var(--border);padding-top:14px;">
              ${isCurrent ? `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
                  <button class="btn btn-primary btn-sm" onclick="showView('stages')">${isEn ? '🚀 Conversions Lab' : '🚀 مختبر التحويلات'}</button>
                  <button class="btn btn-accent btn-sm" onclick="showView('sheet')">${isEn ? '📝 Tutorial 3 Sheet' : '📝 شيت المحاضرة 3'}</button>
                </div>
                <button class="btn btn-warn btn-sm btn-full" onclick="showView('calc')">${isEn ? '🧮 Converter & Step Solver' : '🧮 حاسبة التحويلات وخطوات الحل'}</button>
              ` : (lec.num === 1 || lec.num === 2 || lec.num === 4) ? `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
                  <button class="btn btn-primary btn-sm" onclick="showView('lec${lec.num}')">${isEn ? `📖 Study Lecture ${lec.num}` : `📖 شرح المحاضرة ${lec.num}`}</button>
                  <button class="btn btn-accent btn-sm" onclick="startLecPractice('lec${lec.num}', 'all')">${isEn ? `📝 Tutorial ${lec.num === 4 ? '5' : lec.num} Sheet` : `📝 شيت المحاضرة ${lec.num}`}</button>
                </div>
                <button class="btn btn-outline btn-sm btn-full" onclick="showView('lec${lec.num}')">${isEn ? `🚀 Launch Interactive Lab ${lec.num}` : `🚀 فتح المعمل التفاعلي للمحاضرة ${lec.num}`}</button>
              ` : `
                <button class="btn btn-outline btn-sm btn-full" onclick="openLectureModal('${lec.id}')">
                  ${isEn ? `📖 Review Lecture ${lec.num} Summary & Concepts` : `📖 استعراض ملخص وأسئلة المحاضرة ${lec.num}`}
                </button>
              `}
            </div>
          </div>
        `;
      }).join('');
    }


    function openLectureModal(lecId) {
      currentGuideLectureId = lecId;
      currentGuideStageId = null;
      const lec = COURSE_LECTURES.find(l => l.id === lecId);
      if (!lec) return;
      const modal = document.getElementById('guideModal');
      const title = document.getElementById('guideModalTitle');
      const body = document.getElementById('guideModalBody');
      const isEn = (currentLang === 'en');

      const tipBadge = `
        <div class="glossary-tip-badge" style="width:100%;justify-content:center;font-size:0.88rem;padding:10px 16px;margin-bottom:16px;">
          <span>${isEn ? '💡 Tip: Click on ANY word or full sentence (or highlight any text) to view its Arabic translation & pronunciation! 🔊' : '💡 تلميح: انقر على أي كلمة أو جملة كاملة (أو حدد النص بالماوس) لعرض ترجمتها الفورية بالعربية والاستماع لنطقها! 🔊'}</span>
        </div>
      `;

      title.textContent = isEn ? `📚 Lecture ${lec.num}: ${lec.en}` : `📚 ${lec.badge}: ${lec.title}`;
      const summaryText = isEn ? decorateHtmlWithGlossary(lec.summaryEn || lec.summary) : lec.summary;
      const topicsList = isEn ? (lec.topicsEn || lec.topics) : lec.topics;
      const sheetQs = isEn ? (lec.sheetQuestionsEn || lec.sheetQuestions) : lec.sheetQuestions;

      body.innerHTML = tipBadge + `
        <div style="background:var(--primary-soft);border:1px solid rgba(20,184,166,0.3);border-radius:12px;padding:14px;margin-bottom:16px;">
          <h4 style="color:var(--primary-fg);margin-bottom:4px;">${isEn ? lec.en : lec.title}</h4>
          <p style="font-size:0.9rem;color:var(--text);line-height:1.6;">${summaryText}</p>
        </div>

        <h4 style="font-size:1rem;color:var(--warn);margin-bottom:8px;">${isEn ? '📌 Detailed Lecture Topics & Key Concepts:' : '📌 محاور وموضوعات المحاضرة التفصيلية:'}</h4>
        <ul class="guide-list" style="margin-bottom:18px;">
          ${topicsList.map(t => `<li><strong>${isEn ? decorateHtmlWithGlossary(t) : t}</strong></li>`).join('')}
        </ul>

        <h4 style="font-size:1rem;color:var(--accent);margin-bottom:8px;">${isEn ? '📝 Tutorial Sheet Questions for this Lecture:' : '📝 أسئلة هذه المحاضرة في شيت الكلية:'}</h4>
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px;font-size:0.88rem;line-height:1.6;">
          ${sheetQs ? (isEn ? decorateHtmlWithGlossary(sheetQs) : sheetQs) : ''}
        </div>
      `;
      modal.classList.add('open');
    }

    let currentGuideStageId = null;
    let currentGuideLectureId = null;


    function solveConversionDetailed(inputVal, fromBase, toBase, lang = currentLang) {
  inputVal = inputVal.trim().toUpperCase();
  fromBase = parseInt(fromBase, 10);
  toBase = parseInt(toBase, 10);
  const isEn = (lang === 'en');

  if (fromBase === toBase) {
    return {
      result: inputVal,
      stepsHtml: isEn 
        ? `Number is already in the target base (${inputVal}).` 
        : `العدد بنفس النظام المطلوب بالفعل (${inputVal}).`
    };
  }

  const [intPart, fracPart] = inputVal.split('.');

  // Validation
  const validChars = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9A-F]+$/
  };

  if (!validChars[fromBase].test(intPart) || (fracPart && !validChars[fromBase].test(fracPart))) {
    return {
      error: isEn
        ? `Invalid input for Base ${fromBase}. Please enter valid digits for this numeral system.`
        : `المدخل غير صالح للنظام ذي الأساس ${fromBase}. تأكد من كتابة أرقام صحيحة تنتمي للنظام.`
    };
  }

  const baseNamesEn = { 2: 'Binary', 8: 'Octal', 10: 'Decimal', 16: 'Hexadecimal' };
  const baseNamesAr = { 2: 'الثنائي', 8: 'الثماني', 10: 'العشري', 16: 'السادس عشر' };
  const baseNames = isEn ? baseNamesEn : baseNamesAr;

  // Case 1: Dec -> Bin
  if (fromBase === 10 && toBase === 2) {
    const intNum = parseInt(intPart, 10);
    const binInt = intNum.toString(2);
    const usedWeights = [];
    for (let i = 0; i < binInt.length; i++) {
      if (binInt[i] === '1') usedWeights.push(Math.pow(2, binInt.length - 1 - i));
    }

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>1. Integer Part Conversion (${intNum})₁₀ → Binary:</strong><br>
        • <strong>Powers of 2 Weights Method:</strong> Write powers of 2 (<span class="mono">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span>)<br>
        • Active weights summing to ${intNum}: <span class="mono">${usedWeights.join(' + ')} = ${intNum}</span>.<br>
        • Set <strong>1</strong> under active weights and <strong>0</strong> elsewhere → <span class="mono">(${binInt})₂</span>.<br>
        • <em>Or via Successive Division by 2:</em> Divide quotient repeatedly and read remainders <strong>from bottom to top</strong>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>1. تحويل الجزء الصحيح (${intNum}):</strong><br>
        • <strong>طريقة الأوزان:</strong> نكتب قوى 2 (<span class="mono">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span>)<br>
        • نحدد الأرقام التي مجموعها يساوي ${intNum}: <span class="mono">${usedWeights.join(' + ')} = ${intNum}</span>.<br>
        • نضع <strong>1</strong> تحت الأوزان المستخدمة و<strong>0</strong> تحت الباقي ← <span class="mono">(${binInt})₂</span>.<br>
        • <em>أو بالقسمة على 2:</em> نقسم ونقرأ البواقي <strong>من أسفل إلى أعلى</strong>.
      </div>
    `;

    let binFrac = '';
    if (fracPart) {
      let fracVal = parseFloat('0.' + fracPart);
      steps += isEn ? `
        <div class="calc-step-card" style="margin-top:10px;">
          <strong>2. Fractional Part Conversion (0.${fracPart}) by Multiplying by 2:</strong><br>
          Multiply by 2 repeatedly and extract the integer bit (0 or 1):<br>
      ` : `
        <div class="calc-step-card" style="margin-top:10px;">
          <strong>2. تحويل الجزء الكسري (0.${fracPart}) بالضرب في 2:</strong><br>
          نضرب في 2 ونسحب الجزء الصحيح، ونكرر حتى نصل لـ 0 أو 6 خانات:<br>
      `;
      let count = 0;
      while (fracVal > 0 && count < 6) {
        const mult = fracVal * 2;
        const intBit = Math.floor(mult);
        steps += `• ${fracVal.toFixed(3)} × 2 = ${mult.toFixed(3)} ← ${isEn ? 'Integer bit' : 'نسحب'} <strong>${intBit}</strong><br>`;
        binFrac += intBit;
        fracVal = +(mult - intBit).toFixed(3);
        count++;
      }
      steps += `${isEn ? 'Reading top-to-bottom gives' : 'القراءة من أعلى لأسفل'} ← <span class="mono">.${binFrac}</span></div>`;
    }

    const finalRes = binFrac ? `(${binInt}.${binFrac})₂` : `(${binInt})₂`;
    return { result: finalRes, stepsHtml: steps };
  }

  // Case 2: Bin -> Dec
  if (fromBase === 2 && toBase === 10) {
    const intTerms = [];
    let intSum = 0;
    const len = intPart.length;
    for (let i = 0; i < len; i++) {
      if (intPart[i] === '1') {
        const w = Math.pow(2, len - 1 - i);
        intTerms.push(w);
        intSum += w;
      }
    }

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>1. Integer Part Conversion (${intPart})₂ → Decimal:</strong><br>
        • Write positional powers of 2 above bits from right to left (1, 2, 4, 8, 16, 32...).<br>
        • Active weights for 1 bits: <span class="mono">${intTerms.length ? intTerms.join(' + ') : '0'} = ${intSum}</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>1. تحويل الجزء الصحيح (${intPart})₂:</strong><br>
        • نكتب قوى 2 فوق الخانات من اليمين (1، 2، 4، 8، 16...).<br>
        • نجمع أوزان الخانات التي قيمتها 1 فقط: <span class="mono">${intTerms.length ? intTerms.join(' + ') : '0'} = ${intSum}</span>.
      </div>
    `;

    let fracSum = 0;
    if (fracPart) {
      const fracTerms = [];
      steps += isEn ? `
        <div class="calc-step-card" style="margin-top:10px;">
          <strong>2. Fractional Part Conversion (0.${fracPart})₂ → Decimal:</strong><br>
          Negative powers of 2 after the point: 2⁻¹=0.5, 2⁻²=0.25, 2⁻³=0.125...<br>
      ` : `
        <div class="calc-step-card" style="margin-top:10px;">
          <strong>2. تحويل الجزء الكسري (0.${fracPart})₂:</strong><br>
          قوى 2 السالبة بعد العلامة: 2⁻¹=0.5 ، 2⁻²=0.25 ، 2⁻³=0.125...<br>
      `;
      for (let i = 0; i < fracPart.length; i++) {
        if (fracPart[i] === '1') {
          const w = Math.pow(2, -(i + 1));
          fracTerms.push(w);
          fracSum += w;
        }
      }
      steps += `• ${isEn ? 'Sum of active fractional weights' : 'مجموع أوزان الوحايد بعد العلامة'}: <span class="mono">${fracTerms.length ? fracTerms.join(' + ') : '0'} = ${fracSum}</span></div>`;
    }

    const finalVal = fracPart ? (intSum + fracSum).toString() : intSum.toString();
    return { result: `(${finalVal})₁₀`, stepsHtml: steps };
  }

  // Case 3: Dec -> Oct
  if (fromBase === 10 && toBase === 8) {
    const intNum = parseInt(intPart, 10);
    const octInt = intNum.toString(8);
    let temp = intNum;
    const divSteps = [];
    while (temp > 0) {
      const q = Math.floor(temp / 8);
      const r = temp % 8;
      divSteps.push(`• ${temp} ÷ 8 = ${q} (${isEn ? 'remainder' : 'باقي'} <strong>${r}</strong>)`);
      temp = q;
    }

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>1. Integer Part (${intNum})₁₀ → Octal (Division by 8):</strong><br>
        ${divSteps.join('<br>')}<br>
        • Read remainders <strong>from bottom to top</strong> (most significant to least significant) → <span class="mono">(${octInt})₈</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>1. تحويل الجزء الصحيح (${intNum}) بالقسمة على 8:</strong><br>
        ${divSteps.join('<br>')}<br>
        • نقرأ البواقي <strong>من أسفل إلى أعلى</strong> ← <span class="mono">(${octInt})₈</span>.
      </div>
    `;

    return { result: `(${octInt})₈`, stepsHtml: steps };
  }

  // Case 4: Oct -> Dec
  if (fromBase === 8 && toBase === 10) {
    const terms = [];
    let sum = 0;
    const len = intPart.length;
    for (let i = 0; i < len; i++) {
      const d = parseInt(intPart[i], 10);
      const w = Math.pow(8, len - 1 - i);
      const val = d * w;
      terms.push(`(${d} × ${w} = ${val})`);
      sum += val;
    }

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Positional Powers of Base 8:</strong><br>
        Multiply each digit from the right by powers of 8 (8⁰=1, 8¹=8, 8²=64...):<br>
        • ${terms.join(' + ')}<br>
        • ${isEn ? 'Total Decimal Sum' : 'المجموع العشري'}: <span class="mono">${sum}₁₀</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>طريقة الضرب في قوى الأساس 8:</strong><br>
        نضرب كل خانة بدءاً من اليمين في وزنها (8⁰=1، 8¹=8، 8²=64...):<br>
        • ${terms.join(' + ')}<br>
        • المجموع العشري: <span class="mono">${sum}₁₀</span>.
      </div>
    `;

    return { result: `(${sum})₁₀`, stepsHtml: steps };
  }

  // Case 5: Dec -> Hex
  if (fromBase === 10 && toBase === 16) {
    const intNum = parseInt(intPart, 10);
    const hexInt = intNum.toString(16).toUpperCase();
    let temp = intNum;
    const divSteps = [];
    while (temp > 0) {
      const q = Math.floor(temp / 16);
      const r = temp % 16;
      const rSym = r >= 10 ? `${r} (${r.toString(16).toUpperCase()})` : r;
      divSteps.push(`• ${temp} ÷ 16 = ${q} (${isEn ? 'remainder' : 'باقي'} <strong>${rSym}</strong>)`);
      temp = q;
    }

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>1. Integer Part (${intNum})₁₀ → Hexadecimal (Division by 16):</strong><br>
        ${divSteps.join('<br>')}<br>
        • Map remainders 10–15 to letters: A=10, B=11, C=12, D=13, E=14, F=15.<br>
        • Read remainders <strong>from bottom to top</strong> → <span class="mono">(${hexInt})₁₆</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>1. تحويل الجزء الصحيح (${intNum}) بالقسمة على 16:</strong><br>
        ${divSteps.join('<br>')}<br>
        • استبدال البواقي (10=A إلى 15=F) والقراءة <strong>من أسفل إلى أعلى</strong> ← <span class="mono">(${hexInt})₁₆</span>.
      </div>
    `;

    return { result: `(${hexInt})₁₆`, stepsHtml: steps };
  }

  // Case 6: Hex -> Dec
  if (fromBase === 16 && toBase === 10) {
    const terms = [];
    let sum = 0;
    const len = intPart.length;
    for (let i = 0; i < len; i++) {
      const sym = intPart[i];
      const d = parseInt(sym, 16);
      const w = Math.pow(16, len - 1 - i);
      const val = d * w;
      terms.push(`(${sym}[${d}] × ${w} = ${val})`);
      sum += val;
    }

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Positional Powers of Base 16:</strong><br>
        Weights from right to left: 16⁰=1, 16¹=16, 16²=256... substituting letters A–F with values:<br>
        • ${terms.join(' + ')}<br>
        • Total Decimal Sum: <span class="mono">${sum}₁₀</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>طريقة الضرب في قوى 16:</strong><br>
        الأوزان من اليمين (16⁰=1، 16¹=16، 16²=256...) مع تعويض الحروف A=10 إلى F=15:<br>
        • ${terms.join(' + ')}<br>
        • المجموع العشري: <span class="mono">${sum}₁₀</span>.
      </div>
    `;

    return { result: `(${sum})₁₀`, stepsHtml: steps };
  }

  // Case 7: Oct -> Bin
  if (fromBase === 8 && toBase === 2) {
    const tripletSteps = [];
    let binFull = '';
    for (const d of intPart) {
      const b = parseInt(d, 8).toString(2).padStart(3, '0');
      tripletSteps.push(`• ${d} → <strong>${b}</strong>`);
      binFull += b;
    }
    const cleanBin = binFull.replace(/^0+/, '') || '0';

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Golden Rule: 3 Bits per Octal Digit (Weights 4 2 1):</strong><br>
        Decompose each digit independently into 3 binary bits:<br>
        ${tripletSteps.join('<br>')}<br>
        • Result: <span class="mono">(${cleanBin})₂</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>القاعدة الذهبية: 3 بت لكل رقم ثماني (4 2 1):</strong><br>
        نفك كل رقم ثماني بمفرده إلى 3 خانات ثنائية:<br>
        ${tripletSteps.join('<br>')}<br>
        • الناتج النهائي: <span class="mono">(${cleanBin})₂</span>.
      </div>
    `;

    return { result: `(${cleanBin})₂`, stepsHtml: steps };
  }

  // Case 8: Bin -> Oct
  if (fromBase === 2 && toBase === 8) {
    const pad = (3 - (intPart.length % 3)) % 3;
    const padded = '0'.repeat(pad) + intPart;
    const groups = padded.match(/.{3}/g) || [];
    const grpSteps = [];
    let octRes = '';
    groups.forEach(g => {
      const val = parseInt(g, 2);
      grpSteps.push(`• [${g}] = <strong>${val}</strong>`);
      octRes += val;
    });

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Grouping into Triplets (3-bit Groups from Right to Left):</strong><br>
        ${pad > 0 ? `• Pad with ${pad} leading zeros: <span class="mono">${padded}</span><br>` : ''}
        ${grpSteps.join('<br>')}<br>
        • Result: <span class="mono">(${octRes})₈</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>التجميع الثلاثي من اليمين لليسار:</strong><br>
        ${pad > 0 ? `• إضافة ${pad} أصفار يساراً: <span class="mono">${padded}</span><br>` : ''}
        ${grpSteps.join('<br>')}<br>
        • الناتج النهائي: <span class="mono">(${octRes})₈</span>.
      </div>
    `;

    return { result: `(${octRes})₈`, stepsHtml: steps };
  }

  // Case 9: Hex -> Bin
  if (fromBase === 16 && toBase === 2) {
    const quadSteps = [];
    let binFull = '';
    for (const c of intPart) {
      const v = parseInt(c, 16);
      const b = v.toString(2).padStart(4, '0');
      quadSteps.push(`• ${c} (${v}) → <strong>${b}</strong>`);
      binFull += b;
    }
    const cleanBin = binFull.replace(/^0+/, '') || '0';

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Golden Rule: 4 Bits per Hex Symbol (Weights 8 4 2 1):</strong><br>
        Decompose each symbol independently into 4 binary bits:<br>
        ${quadSteps.join('<br>')}<br>
        • Result: <span class="mono">(${cleanBin})₂</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>القاعدة الذهبية: 4 بت لكل رمز سادس عشر (8 4 2 1):</strong><br>
        نفك كل رمز بمفرده إلى 4 خانات ثنائية:<br>
        ${quadSteps.join('<br>')}<br>
        • الناتج النهائي: <span class="mono">(${cleanBin})₂</span>.
      </div>
    `;

    return { result: `(${cleanBin})₂`, stepsHtml: steps };
  }

  // Case 10: Bin -> Hex
  if (fromBase === 2 && toBase === 16) {
    const pad = (4 - (intPart.length % 4)) % 4;
    const padded = '0'.repeat(pad) + intPart;
    const groups = padded.match(/.{4}/g) || [];
    const grpSteps = [];
    let hexRes = '';
    groups.forEach(g => {
      const val = parseInt(g, 2);
      const sym = val.toString(16).toUpperCase();
      grpSteps.push(`• [${g}] = ${val}${val >= 10 ? ` → <strong>${sym}</strong>` : ''}`);
      hexRes += sym;
    });

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Grouping into 4-Bit Quads from Right to Left:</strong><br>
        ${pad > 0 ? `• Pad with ${pad} leading zeros: <span class="mono">${padded}</span><br>` : ''}
        ${grpSteps.join('<br>')}<br>
        • Result: <span class="mono">(${hexRes})₁₆</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>التجميع الرباعي من اليمين لليسار:</strong><br>
        ${pad > 0 ? `• إضافة ${pad} أصفار يساراً: <span class="mono">${padded}</span><br>` : ''}
        ${grpSteps.join('<br>')}<br>
        • الناتج النهائي: <span class="mono">(${hexRes})₁₆</span>.
      </div>
    `;

    return { result: `(${hexRes})₁₆`, stepsHtml: steps };
  }

  // Case 11: Oct -> Hex (Binary Bridge)
  if (fromBase === 8 && toBase === 16) {
    let binFull = '';
    const s1 = [];
    for (const d of intPart) {
      const b = parseInt(d, 8).toString(2).padStart(3, '0');
      s1.push(`• ${d} → ${b}`);
      binFull += b;
    }
    const pad = (4 - (binFull.length % 4)) % 4;
    const padded = '0'.repeat(pad) + binFull;
    const quads = padded.match(/.{4}/g) || [];
    const s2 = [];
    let finalHex = '';
    quads.forEach(q => {
      const v = parseInt(q, 2);
      const sym = v.toString(16).toUpperCase();
      s2.push(`• [${q}] = ${v}${v >= 10 ? ` → <strong>${sym}</strong>` : ''}`);
      finalHex += sym;
    });

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Binary Bridge Method (Octal → Binary → Hexadecimal):</strong><br>
        <strong>Step 1 (Octal → Binary):</strong> Expand each octal digit into 3 bits (4 2 1):<br>
        ${s1.join('<br>')}<br>
        Intermediate Binary: <span class="mono">(${binFull})₂</span>
      </div>
      <div class="calc-step-card" style="margin-top:10px;">
        <strong>Step 2 (Binary → Hexadecimal):</strong> Regroup into 4-bit quads from the right:<br>
        ${pad > 0 ? `• Pad with ${pad} leading zeros: <span class="mono">${padded}</span><br>` : ''}
        ${s2.join('<br>')}<br>
        • Final Result: <span class="mono">(${finalHex})₁₆</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>طريقة الجسر الثنائي (ثماني ← ثنائي ← سادس عشر):</strong><br>
        <strong>الخطوة 1:</strong> فك كل رقم ثماني إلى 3 بت (4 2 1):<br>
        ${s1.join('<br>')}<br>
        السلسلة الثنائية الناتجة: <span class="mono">(${binFull})₂</span>
      </div>
      <div class="calc-step-card" style="margin-top:10px;">
        <strong>الخطوة 2:</strong> تجميع رباعيات من اليمين لسادس عشر:<br>
        ${pad > 0 ? `• إضافة ${pad} أصفار يساراً: <span class="mono">${padded}</span><br>` : ''}
        ${s2.join('<br>')}<br>
        • الناتج النهائي: <span class="mono">(${finalHex})₁₆</span>.
      </div>
    `;

    return { result: `(${finalHex})₁₆`, stepsHtml: steps };
  }

  // Case 12: Hex -> Oct (Reverse Binary Bridge)
  if (fromBase === 16 && toBase === 8) {
    let binFull = '';
    const s1 = [];
    for (const c of intPart) {
      const v = parseInt(c, 16);
      const b = v.toString(2).padStart(4, '0');
      s1.push(`• ${c} (${v}) → ${b}`);
      binFull += b;
    }
    const pad = (3 - (binFull.length % 3)) % 3;
    const padded = '0'.repeat(pad) + binFull;
    const triplets = padded.match(/.{3}/g) || [];
    const s2 = [];
    let finalOct = '';
    triplets.forEach(t => {
      const v = parseInt(t, 2);
      s2.push(`• [${t}] = <strong>${v}</strong>`);
      finalOct += v;
    });

    let steps = isEn ? `
      <div class="calc-step-card">
        <strong>Reverse Binary Bridge Method (Hexadecimal → Binary → Octal):</strong><br>
        <strong>Step 1 (Hexadecimal → Binary):</strong> Expand each hex symbol into 4 bits (8 4 2 1):<br>
        ${s1.join('<br>')}<br>
        Intermediate Binary: <span class="mono">(${binFull})₂</span>
      </div>
      <div class="calc-step-card" style="margin-top:10px;">
        <strong>Step 2 (Binary → Octal):</strong> Regroup into 3-bit triplets from the right:<br>
        ${pad > 0 ? `• Pad with ${pad} leading zeros: <span class="mono">${padded}</span><br>` : ''}
        ${s2.join('<br>')}<br>
        • Final Result: <span class="mono">(${finalOct})₈</span>.
      </div>
    ` : `
      <div class="calc-step-card">
        <strong>طريقة الجسر الثنائي المعاكس (سادس عشر ← ثنائي ← ثماني):</strong><br>
        <strong>الخطوة 1:</strong> فك كل رمز سادس عشر إلى 4 بت (8 4 2 1):<br>
        ${s1.join('<br>')}<br>
        السلسلة الثنائية الناتجة: <span class="mono">(${binFull})₂</span>
      </div>
      <div class="calc-step-card" style="margin-top:10px;">
        <strong>الخطوة 2:</strong> تجميع ثلاثيات من اليمين لثماني:<br>
        ${pad > 0 ? `• إضافة ${pad} أصفار يساراً: <span class="mono">${padded}</span><br>` : ''}
        ${s2.join('<br>')}<br>
        • الناتج النهائي: <span class="mono">(${finalOct})₈</span>.
      </div>
    `;

    return { result: `(${finalOct})₈`, stepsHtml: steps };
  }

  // Fallback
  const decVal = parseInt(inputVal, fromBase);
  const outVal = decVal.toString(toBase).toUpperCase();
  return {
    result: `(${outVal})`,
    stepsHtml: isEn 
      ? `Converted from Base ${fromBase} to Base ${toBase} via decimal: (${decVal})₁₀ → (${outVal}).` 
      : `تم التحويل من أساس ${fromBase} إلى أساس ${toBase} عبر النظام العشري: (${decVal})₁₀ ← (${outVal}).`
  };
}

    function runCalculator() {
      const inputEl = document.getElementById('calcInputVal');
      const fromEl = document.getElementById('calcFromBase');
      const toEl = document.getElementById('calcToBase');
      const resContainer = document.getElementById('calcResultContainer');
      const finalOut = document.getElementById('calcFinalOutput');
      const stepsOut = document.getElementById('calcStepsOutput');

      const rawVal = normalizeArabicInput(inputEl.value).trim().toUpperCase();
      const fromBase = parseInt(fromEl.value, 10);
      const toBase = parseInt(toEl.value, 10);

      if (!rawVal) {
        inputEl.focus();
        return;
      }

      const res = solveConversionDetailed(rawVal, fromBase, toBase);
      if (res.error) {
        finalOut.textContent = '❌ خطأ في المدخلات';
        stepsOut.innerHTML = `<div style="color:var(--danger);font-weight:bold;">${res.error}</div>`;
        resContainer.classList.remove('hidden');
        return;
      }

      finalOut.innerHTML = res.result;
      stepsOut.innerHTML = res.stepsHtml;
      resContainer.classList.remove('hidden');
    }
    window.runCalculator = runCalculator;

    // Quick example buttons & keypad helpers
    function loadCalcSample(value, fromBase, toBase) {
      const inputEl = document.getElementById('calcInputVal');
      const fromEl = document.getElementById('calcFromBase');
      const toEl = document.getElementById('calcToBase');
      if (!inputEl || !fromEl || !toEl) return;
      fromEl.value = String(fromBase);
      toEl.value = String(toBase);
      inputEl.value = value;
      runCalculator();
      const resContainer = document.getElementById('calcResultContainer');
      if (resContainer && !resContainer.classList.contains('hidden')) {
        resContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    window.loadCalcSample = loadCalcSample;

    function appendCalcKey(key) {
      const inputEl = document.getElementById('calcInputVal');
      if (!inputEl) return;
      inputEl.value = (inputEl.value + key).toUpperCase();
      inputEl.focus();
    }
    window.appendCalcKey = appendCalcKey;

    function clearCalcInput() {
      const inputEl = document.getElementById('calcInputVal');
      if (!inputEl) return;
      inputEl.value = '';
      const resContainer = document.getElementById('calcResultContainer');
      if (resContainer) resContainer.classList.add('hidden');
      inputEl.focus();
    }
    window.clearCalcInput = clearCalcInput;


    // =========================================================================
    // 5. GAME SESSION CONTROLLER (Adaptive Engine + Mistake Tracking)
    // =========================================================================
    let session = null;

    function startStageSession(stageId, difficulty) {
      const stage = STAGES.find(s => s.id === stageId);
      const diffLabels = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };
      const diffLabelsEn = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
      const queue = [];
      for (let i = 0; i < 4; i++) {
        queue.push(generateQuestionFor(stageId, difficulty, false));
      }
      session = {
        mode: 'stage',
        stageId,
        difficulty,
        title: `${stage.title} — مستوى ${diffLabels[difficulty]}`,
        titleEn: `${stage.en} — ${diffLabelsEn[difficulty]} Level`,
        queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };
      showView('arena');
      renderCurrentQuestion();
    }

    
    function renderSheetDashboard() {
      const grid = document.getElementById('sheetGrid');
      if (!grid) return;
      const solvedMap = state.sheetSolved || {};
      const isEn = (currentLang === 'en');

      grid.innerHTML = TUTORIAL_SHEET_SECTIONS.map(sec => {
        const secQuestions = TUTORIAL_SHEET_QUESTIONS.filter(q => q.secNum === sec.num);
        const solvedCount = secQuestions.filter(q => !!solvedMap[q.sheetId]).length;
        const allDone = (solvedCount === secQuestions.length && secQuestions.length > 0);

        let cardPalette = { accent: 'var(--teal)', soft: 'var(--teal-soft)', fg: 'var(--teal-fg)' };
        if (sec.stageId === 'concepts') cardPalette = { accent: 'var(--pink)', soft: 'var(--pink-soft)', fg: 'var(--pink-fg)' };
        else if (sec.num <= 2) cardPalette = { accent: 'var(--orange)', soft: 'var(--orange-soft)', fg: 'var(--orange-fg)' };
        else if (sec.num <= 4) cardPalette = { accent: 'var(--warn)', soft: 'var(--warn-soft)', fg: 'var(--warn-fg)' };
        else if (sec.num <= 6) cardPalette = { accent: 'var(--rose)', soft: 'var(--rose-soft)', fg: 'var(--rose-fg)' };
        else if (sec.num <= 8) cardPalette = { accent: 'var(--teal)', soft: 'var(--teal-soft)', fg: 'var(--teal-fg)' };
        else if (sec.num <= 10) cardPalette = { accent: 'var(--accent)', soft: 'var(--accent-soft)', fg: 'var(--accent-fg)' };
        else cardPalette = { accent: 'var(--purple)', soft: 'var(--purple-soft)', fg: 'var(--purple-fg)' };

        const typeTag = sec.stageId === 'concepts'
          ? (isEn ? '🧠 Concepts & Range' : '🧠 مفاهيم ومجالات قيم')
          : (isEn ? '🔢 Numeral Conversion' : '🔢 تحويل عددي');
        const doneText = allDone
          ? (isEn ? '✓ Completed' : '✓ مكتمل')
          : (isEn ? `${solvedCount} / ${secQuestions.length} Solved` : `${solvedCount} / ${secQuestions.length} محلولة`);
        const btnText = allDone
          ? (isEn ? '🔄 Retrain Section' : '🔄 تدريب إضافي')
          : (isEn ? '▶️ Solve Exercises' : '▶️ حل مسائل هذا السؤال');

        const secTitle = isEn ? (sec.titleEn || sec.title) : sec.title;
        const secDesc = isEn ? (sec.descEn || sec.desc) : sec.desc;

        return `
          <div class="sheet-card" style="--card-accent:${cardPalette.accent};--card-soft:${cardPalette.soft};--card-fg:${cardPalette.fg};">
            <div>
              <div class="sheet-card-head">
                <span class="tag ${allDone ? 'easy' : (sec.stageId === 'concepts' ? 'medium' : 'adaptive')}">${typeTag}</span>
                <span style="font-size:0.8rem;color:${allDone ? 'var(--accent-fg)' : 'var(--text-muted)'};font-weight:bold;">
                  ${doneText}
                </span>
              </div>
              <div class="sheet-card-title">${secTitle}</div>
              <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">${secDesc}</p>
              <div class="sheet-samples">
                ${sec.samples.map(s => `<span class="sheet-sample-chip">${s}</span>`).join('')}
              </div>
            </div>
            <div>
              <button class="btn btn-outline btn-sm btn-full" onclick="startSheetSectionSession(${sec.num})">
                ${btnText} (${secQuestions.length} ${isEn ? 'Problems' : 'مسائل'})
              </button>
            </div>
          </div>
        `;
      }).join('');
    }


    function startSheetSectionSession(secNum) {
      const queue = TUTORIAL_SHEET_QUESTIONS.filter(q => q.secNum === secNum);
      if (!queue.length) return;
      const secMeta = TUTORIAL_SHEET_SECTIONS.find(s => s.num === secNum);
      session = {
        mode: 'sheet',
        sheetSecNum: secNum,
        stageId: queue[0].stageId || 'sheet',
        difficulty: 'sheet',
        title: `📝 ${secMeta ? secMeta.title : 'سؤال الشيت ' + secNum}`,
        titleEn: `📝 ${secMeta ? (secMeta.titleEn || secMeta.title) : 'Sheet Section ' + secNum}`,
        queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };
      showView('arena');
      renderCurrentQuestion();
    }

    function startFullSheetSession() {
      // All conversion questions (sections 1 to 12)
      const queue = TUTORIAL_SHEET_QUESTIONS.filter(q => q.secNum <= 12);
      session = {
        mode: 'sheet',
        sheetSecNum: null,
        stageId: 'sheet',
        difficulty: 'sheet',
        title: `📝 شيت الكلية الشامل (توتوريال 3 - ${queue.length} مسألة تحويل)`,
        titleEn: `📝 Comprehensive Sheet Practice (Tutorial 3 - ${queue.length} Problems)`,
        queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };
      showView('arena');
      renderCurrentQuestion();
    }

    function startRandomSheetSession(count = 10) {
      const allQ = [...TUTORIAL_SHEET_QUESTIONS];
      for (let i = allQ.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQ[i], allQ[j]] = [allQ[j], allQ[i]];
      }
      const queue = allQ.slice(0, count);
      session = {
        mode: 'sheet',
        sheetSecNum: null,
        stageId: 'sheet',
        difficulty: 'sheet',
        title: `🎲 تدريب عشوائي من شيت الكلية (${count} مسائل)`,
        titleEn: `🎲 Quick Random Sheet Practice (${count} Problems)`,
        queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };
      showView('arena');
      renderCurrentQuestion();
    }

    function startMistakeSession() {
      if (!state.mistakes.length) return;
      const queue = state.mistakes.slice(0, 8).map(m => {
        const q = generateQuestionFor(m.stageId, m.difficulty || 'medium', true);
        q.fromMistakeId = m.id;
        return q;
      });
      session = {
        mode: 'mistakes',
        stageId: queue[0].stageId,
        difficulty: 'mixed',
        title: '🎯 جلسة مراجعة وتصحيح الأخطاء',
        titleEn: '🎯 Targeted Mistake Correction Session',
        queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };
      showView('arena');
      renderCurrentQuestion();
    }

    
    function startCustomExam(type) {
      let queue = [];
      let examTitle = '';
      let examTitleEn = '';
      const isEn = (currentLang === 'en');

      if (type === 'lec1_exam') {
        examTitle = 'امتحان المحاضرة 1: مدخل IT ومكونات الحاسوب (25 سؤالاً)';
        examTitleEn = 'Lecture 1 Exam: IT & Computer Systems (25 Questions)';
        const allQ = LEC1_DATA.LEC1_MCQS.map(q => ({
          stageId: 'lec1',
          sheetSectionTitle: isEn ? 'Lecture 1 Exam' : 'امتحان المحاضرة 1',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.15rem;font-weight:bold;color:var(--primary);text-align:center;padding:10px;">Q${q.num}. ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({
            label: opt,
            labelEn: q.optionsEn[idx],
            correct: (idx === q.ans)
          })),
          solutionHtml: `<strong>${isEn ? 'Model Explanation:' : 'الشرح النموذجي:'}</strong><br>${isEn ? q.expEn : q.expAr}`,
          expected: String.fromCharCode(65 + q.ans)
        }));
        queue = allQ.sort(() => Math.random() - 0.5).slice(0, 25);
      } else if (type === 'lec2_exam') {
        examTitle = 'امتحان المحاضرة 2: أنظمة التشغيل والبرمجيات (25 سؤالاً)';
        examTitleEn = 'Lecture 2 Exam: Operating Systems & Software (25 Questions)';
        const allQ = LEC2_DATA.LEC2_MCQS.map(q => ({
          stageId: 'lec2',
          sheetSectionTitle: isEn ? 'Lecture 2 Exam' : 'امتحان المحاضرة 2',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.15rem;font-weight:bold;color:var(--accent);text-align:center;padding:10px;">Q${q.num}. ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({
            label: opt,
            labelEn: q.optionsEn[idx],
            correct: (idx === q.ans)
          })),
          solutionHtml: `<strong>${isEn ? 'Model Explanation:' : 'الشرح النموذجي:'}</strong><br>${isEn ? q.expEn : q.expAr}`,
          expected: String.fromCharCode(65 + q.ans)
        }));
        queue = allQ.sort(() => Math.random() - 0.5).slice(0, 25);
      } else if (type === 'lec4_exam') {
        examTitle = 'امتحان المحاضرة 4: البرمجة والمترجمات وخرائط التدفق (25 سؤالاً)';
        examTitleEn = 'Lecture 4 Exam: Programming & Flowcharts (25 Questions)';
        const cQ = LEC4_DATA.LEC4_COMPLETE.map(q => ({
          stageId: 'lec4',
          sheetSectionTitle: isEn ? 'Complete' : 'إكمال',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--warn);text-align:center;padding:10px;">${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({
            label: opt,
            labelEn: q.optionsEn[idx],
            correct: (idx === q.ans)
          })),
          solutionHtml: isEn ? q.expEn : q.expAr,
          expected: q.expected
        }));
        const tfQ = LEC4_DATA.LEC4_TRUE_FALSE.map(q => ({
          stageId: 'lec4',
          sheetSectionTitle: isEn ? 'True/False' : 'صح/خطأ',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--accent);text-align:center;padding:10px;">${isEn ? q.qEn : q.qAr}</div>`,
          choices: [
            { label: isEn ? 'True' : 'صواب (True)', labelEn: 'True', correct: q.ans === true },
            { label: isEn ? 'False' : 'خطأ (False)', labelEn: 'False', correct: q.ans === false }
          ],
          solutionHtml: isEn ? q.expEn : q.expAr,
          expected: q.ans ? 'True' : 'False'
        }));
        const flowQ = LEC4_DATA.LEC4_FLOWCHARTS.map(prob => ({
          stageId: 'lec4',
          sheetSectionTitle: isEn ? 'Flowchart Trace' : 'تتبع تدفق',
          difficulty: 'hard',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? prob.qEn : prob.qAr,
          displayHtml: `
            <div style="font-size:1.05rem;font-weight:bold;color:var(--primary);text-align:center;margin-bottom:8px;">${prob.num}. ${isEn ? prob.titleEn : prob.titleAr}</div>
            <div class="flowchart-diagram-box">${prob.svgDiagram}</div>
          `,
          choices: prob.choices.map(c => ({
            label: isEn ? c.labelEn : c.label,
            labelEn: c.labelEn,
            correct: c.correct
          })),
          solutionHtml: isEn ? prob.explanationEn : prob.explanationAr,
          expected: prob.expected
        }));
        queue = [...cQ, ...tfQ, ...flowQ];
      } else if (type === 'grand_final') {
        examTitle = 'الامتحان النهائي الشامل لمقرر تكنولوجيا المعلومات (50 سؤالاً)';
        examTitleEn = 'Grand Final Exam for IT Essentials (50 Comprehensive Questions)';
        const q1 = LEC1_DATA.LEC1_MCQS.map(q => ({
          stageId: 'lec1',
          difficulty: 'medium',
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--primary);text-align:center;padding:10px;">[Module 1] ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({ label: opt, labelEn: q.optionsEn[idx], correct: (idx === q.ans) })),
          solutionHtml: isEn ? q.expEn : q.expAr,
          expected: String.fromCharCode(65 + q.ans)
        })).sort(() => Math.random() - 0.5).slice(0, 13);

        const q2 = LEC2_DATA.LEC2_MCQS.map(q => ({
          stageId: 'lec2',
          difficulty: 'medium',
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--accent);text-align:center;padding:10px;">[Module 2] ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({ label: opt, labelEn: q.optionsEn[idx], correct: (idx === q.ans) })),
          solutionHtml: isEn ? q.expEn : q.expAr,
          expected: String.fromCharCode(65 + q.ans)
        })).sort(() => Math.random() - 0.5).slice(0, 13);

        const q3 = TUTORIAL_SHEET_QUESTIONS.sort(() => Math.random() - 0.5).slice(0, 14);

        const q4 = LEC4_DATA.LEC4_FLOWCHARTS.map(prob => ({
          stageId: 'lec4',
          difficulty: 'hard',
          type: 'choice',
          prompt: isEn ? prob.qEn : prob.qAr,
          displayHtml: `
            <div style="font-size:1.05rem;font-weight:bold;color:var(--warn);text-align:center;margin-bottom:8px;">[Module 4] ${prob.num}. ${isEn ? prob.titleEn : prob.titleAr}</div>
            <div class="flowchart-diagram-box">${prob.svgDiagram}</div>
          `,
          choices: prob.choices.map(c => ({ label: isEn ? c.labelEn : c.label, labelEn: c.labelEn, correct: c.correct })),
          solutionHtml: isEn ? prob.explanationEn : prob.explanationAr,
          expected: prob.expected
        })).concat(LEC4_DATA.LEC4_COMPLETE.slice(0, 5).map(q => ({
          stageId: 'lec4',
          difficulty: 'medium',
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--warn);text-align:center;padding:10px;">[Module 4] ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({ label: opt, labelEn: q.optionsEn[idx], correct: (idx === q.ans) })),
          solutionHtml: isEn ? q.expEn : q.expAr,
          expected: q.expected
        }))).slice(0, 10);

        queue = [...q1, ...q2, ...q3, ...q4].sort(() => Math.random() - 0.5);
      } else if (type === 'sheet_full') {
        examTitle = '🏛️ امتحان شيت الكلية الشامل (توتوريال 3)';
        examTitleEn = '🏛️ Comprehensive Sheet Exam (Tutorial 3)';
        // Pick 2 from each section 1 to 12, plus 1 from concepts
        for (let s = 1; s <= 12; s++) {
          const secQs = TUTORIAL_SHEET_QUESTIONS.filter(q => q.secNum === s);
          const shuffled = [...secQs].sort(() => 0.5 - Math.random());
          queue.push(...shuffled.slice(0, 2));
        }
        const conceptQs = TUTORIAL_SHEET_QUESTIONS.filter(q => q.secNum === 13);
        const shuffConc = [...conceptQs].sort(() => 0.5 - Math.random());
        queue.push(...shuffConc.slice(0, 1));
        queue.sort(() => 0.5 - Math.random());
      } else if (type === 'midterm') {
        examTitle = '🎯 اختبار الميدتيرم التجريبي (Midterm Exam)';
        examTitleEn = '🎯 Simulated Midterm Exam (IT Essentials)';
        // 15 focused questions
        const fractions = TUTORIAL_SHEET_QUESTIONS.filter(q => q.sheetId && (q.sheetId.includes('frac') || q.prompt.includes('كسر')));
        const bridges = TUTORIAL_SHEET_QUESTIONS.filter(q => q.type === 'bridge_two_step');
        const hexDec = TUTORIAL_SHEET_QUESTIONS.filter(q => q.stageId === 'hex2dec' || q.stageId === 'dec2hex');
        const concepts = TUTORIAL_SHEET_QUESTIONS.filter(q => q.stageId === 'concepts');
        const others = TUTORIAL_SHEET_QUESTIONS.filter(q => !fractions.includes(q) && !bridges.includes(q) && !hexDec.includes(q) && !concepts.includes(q));

        const pick = (arr, n) => [...arr].sort(() => 0.5 - Math.random()).slice(0, n);
        queue.push(...pick(fractions, 3));
        queue.push(...pick(bridges, 3));
        queue.push(...pick(hexDec, 3));
        queue.push(...pick(concepts, 2));
        queue.push(...pick(others, 4));
        queue.sort(() => 0.5 - Math.random());
      } else if (type === 'speed') {
        examTitle = '⚡ كويز السرعة للتحويلات (Speed Quiz)';
        examTitleEn = '⚡ Speed Conversion Blitz (Speed Quiz)';
        // 10 fast questions: switches and grouped
        const quickQs = TUTORIAL_SHEET_QUESTIONS.filter(q => q.type === 'switchboard_dec' || q.type === 'switchboard_grouped' || q.type === 'grouping');
        queue = [...quickQs].sort(() => 0.5 - Math.random()).slice(0, 10);
      } else {
        // Final
        startFinalExam();
        return;
      }

      session = {
        mode: 'custom_exam',
        examType: type,
        stageId: 'exam',
        difficulty: 'sheet',
        title: examTitle,
        titleEn: examTitleEn,
        queue: queue.map(q => ({ ...q })),
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };

      showView('arena');
      renderCurrentQuestion();
    }
    window.startCustomExam = startCustomExam;

    function startFinalExam() {
      const queue = [
        generateQuestionFor('dec2bin', 'easy'),
        generateQuestionFor('dec2bin', 'hard'),
        generateQuestionFor('bin2dec', 'easy'),
        generateQuestionFor('bin2dec', 'hard'),
        generateQuestionFor('oct2dec', 'medium'),
        generateQuestionFor('oct2dec', 'hard'),
        generateQuestionFor('dec2oct', 'medium'),
        generateQuestionFor('dec2oct', 'hard'),
        generateQuestionFor('hex2dec', 'medium'),
        generateQuestionFor('hex2dec', 'hard'),
        generateQuestionFor('dec2hex', 'medium'),
        generateQuestionFor('dec2hex', 'hard'),
        generateQuestionFor('oct2bin', 'medium'),
        generateQuestionFor('bin2oct', 'medium'),
        generateQuestionFor('hex2bin', 'medium'),
        generateQuestionFor('bin2hex', 'medium'),
        generateQuestionFor('oct2hex', 'medium'),
        generateQuestionFor('hex2oct', 'medium')
      ];
      session = {
        mode: 'exam',
        stageId: 'dec2bin',
        difficulty: 'exam',
        title: '🏆 الاختبار النهائي الشامل (جميع التحويلات)',
        titleEn: '🏆 Comprehensive Final Exam (All 12 Conversions)',
        queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };
      showView('arena');
      renderCurrentQuestion();
    }

    function recordMistake(q) {
      const skillLabel = q.skillLabel || 'general';
      const key = `${q.stageId}_${q.difficulty}_${skillLabel}`;
      const existing = state.mistakes.find(m => m.id === key);
      if (existing) {
        existing.count++;
      } else {
        state.mistakes.push({
          id: key,
          stageId: q.stageId,
          difficulty: q.difficulty,
          skillLabel: q.skillLabel || '',
          count: 1
        });
      }
      saveState();
    }

    function clearMistake(mistakeId) {
      state.mistakes = state.mistakes.filter(m => m.id !== mistakeId);
      saveState();
    }

    // =========================================================================
    
    /* ==========================================================================
       LECTURES 1, 2, AND 4 EXTENDED SUITE (DATA & INTERACTIVE ENGINES)
       ========================================================================== */
    const LEC1_DATA = {"LEC1_MCQS":[{"num":1,"qEn":"What is Information Technology (IT)?","qAr":"ما هو تعريف تكنولوجيا المعلومات (IT)؟","optionsEn":["The study of electrical circuits only","The use of computers, software, networks, data, and digital technologies to manage information","The process of manufacturing computers","The use of the Internet only"],"optionsAr":["دراسة الدوائر الكهربائية فقط","استخدام الحواسيب، البرمجيات، الشبكات، البيانات والتقنيات الرقمية لإدارة المعلومات","عملية تصنيع أجهزة الحاسوب","استخدام شبكة الإنترنت فقط"],"ans":1,"expEn":"Information Technology (IT) encompasses the complete ecosystem: computer systems, software, networking, databases, and digital tools used to create, process, store, secure, and exchange information.","expAr":"تكنولوجيا المعلومات (IT) تشمل المنظومة المتكاملة: الحواسيب، البرمجيات، الشبكات، قواعد البيانات والأدوات الرقمية لإنشاء ومعالجة وتخزين وتأمين وتبادل المعلومات."},{"num":2,"qEn":"Which of the following is NOT listed as an area of IT in the lecture?","qAr":"أي مما يلي لا يُعد من مجالات تكنولوجيا المعلومات المذكورة في المحاضرة؟","optionsEn":["Cybersecurity","Cloud Computing","Data Science","Civil Engineering"],"optionsAr":["الأمن السيبراني (Cybersecurity)","الحوسبة السحابية (Cloud Computing)","علم البيانات (Data Science)","الهندسة المدنية (Civil Engineering)"],"ans":3,"expEn":"Civil Engineering is an engineering field focused on physical structures, whereas Cybersecurity, Cloud Computing, and Data Science are core areas of IT.","expAr":"الهندسة المدنية تتعلق بالمنشآت المادية والبنية التحتية، بينما الأمن السيبراني والحوسبة السحابية وعلم البيانات هي من فروع تكنولوجيا المعلومات الأساسية."},{"num":3,"qEn":"Which IT area focuses on protecting systems and information?","qAr":"أي مجالات تكنولوجيا المعلومات يركز أساساً على حماية الأنظمة والمعلومات؟","optionsEn":["Cybersecurity","Hardware","Data Science","Programming"],"optionsAr":["الأمن السيبراني (Cybersecurity)","العتاد المادي (Hardware)","علم البيانات (Data Science)","البرمجة (Programming)"],"ans":0,"expEn":"Cybersecurity specializes in safeguarding digital networks, computers, applications, and sensitive information from cyber threats and unauthorized access.","expAr":"الأمن السيبراني يتخصص في حماية الشبكات الرقمية والأجهزة والتطبيقات والمعلومات الحساسة من التهديدات والاختراقات."},{"num":4,"qEn":"Which of the following is an example of IT in everyday life?","qAr":"أي من التطبيقات التالية يمثل نموذجاً لتكنولوجيا المعلومات في حياتنا اليومية؟","optionsEn":["Online banking","Social media","Smart homes","All of the above"],"optionsAr":["الخدمات المصرفية عبر الإنترنت","وسائل التواصل الاجتماعي","المنازل الذكية (Smart Homes)","جميع ما سبق"],"ans":3,"expEn":"Information Technology powers online financial transactions, global communications, social networks, and smart automated home systems.","expAr":"تتغلغل تكنولوجيا المعلومات في إدارة الحسابات البنكية الرقمية، منصات التواصل، والأجهزة المنزلية الذكية المتصلة."},{"num":5,"qEn":"According to the lecture, IT can be used to:","qAr":"وفق ما ورد في المحاضرة، يمكن استخدام تكنولوجيا المعلومات من أجل:","optionsEn":["Create and process information only","Store information only","Create, process, store, secure, and exchange information","Manufacture electronic devices only"],"optionsAr":["إنشاء ومعالجة المعلومات فقط","تخزين المعلومات فقط","إنشاء ومعالجة وتخزين وتأمين وتبادل المعلومات","تصنيع الأجهزة الإلكترونية فقط"],"ans":2,"expEn":"The comprehensive scope of IT covers the entire information lifecycle: creating, processing, storing, securing, and transmitting data.","expAr":"تغطي تكنولوجيا المعلومات دورة حياة المعلومات بالكامل: الإنشاء، المعالجة، التخزين، التأمين، والتبادل."},{"num":6,"qEn":"A computer is best described as:","qAr":"أدق تعريف للحاسوب (Computer) هو أنه:","optionsEn":["A device that only stores data","An electronic device that accepts data, processes it, stores data, and produces information","A machine used only for calculations","A device that only connects to the Internet"],"optionsAr":["جهاز يقوم بحفظ البيانات فقط","جهاز إلكتروني يستقبل البيانات، ويعالجها، ويخزنها، ويُنتج المعلومات المفيدة","آلة مخصصة للحسابات الرياضية فقط","جهاز وظيفته الوحيدة الاتصال بالإنترنت"],"ans":1,"expEn":"A computer is an electronic system that takes raw data (Input), computes it (Process), saves it (Storage), and yields results (Output).","expAr":"الحاسوب هو نظام إلكتروني يستقبل البيانات الأولية (مدخلات)، يعالجها، يحفظها في وسائط التخزين، ويُخرج نتائج مفهومة (مخرجات)."},{"num":7,"qEn":"Which sequence best represents how a computer works?","qAr":"ما هو التسلسل الصحيح الذي يمثل دورة عمل الحاسوب الأساسية؟","optionsEn":["Output → Input → Process → Storage","Input → Process → Storage → Output","Storage → Output → Input → Process","Process → Input → Output → Storage"],"optionsAr":["إخراج → إدخال → معالجة → تخزين","إدخال (Input) → معالجة (Process) → تخزين (Storage) → إخراج (Output)","تخزين → إخراج → إدخال → معالجة","معالجة → إدخال → إخراج → تخزين"],"ans":1,"expEn":"The IPOS cycle: Input (raw data) → Process (CPU computation) → Storage (saving data) → Output (presenting results).","expAr":"دورة IPOS القياسية: إدخال البيانات ← معالجتها بالمعالج ← حفظها بالتخزين ← عرض المخرجات للمستخدم."},{"num":8,"qEn":"In the calculator example 5 + 3 = 8, what is 5 + 3?","qAr":"في مثال الآلة الحاسبة 5 + 3 = 8، ماذا تمثل الأرقام والعملية (5 + 3)؟","optionsEn":["Output","Storage","Input","Software"],"optionsAr":["مخرجات (Output)","تخزين (Storage)","مدخلات (Input)","برمجيات (Software)"],"ans":2,"expEn":"5 + 3 are the raw numbers and command entered by the user, which represent Input.","expAr":"الأرقام 5 و 3 وعلامة الجمع تمثل البيانات الأولية المدخلة من المستخدم (مدخلات / Input)."},{"num":9,"qEn":"In the same calculator example, what is 8?","qAr":"في نفس مثال الآلة الحاسبة (5 + 3 = 8)، ماذا يمثل الرقم 8؟","optionsEn":["Input","Output","Processing","Hardware"],"optionsAr":["مدخلات (Input)","مخرجات (Output)","معالجة (Processing)","عتاد مادي (Hardware)"],"ans":1,"expEn":"8 is the final result produced after processing the addition, which represents Output.","expAr":"الرقم 8 هو الناتج النهائي المحسوب الذي تعرضه الشاشة، ويمثل المخرجات (Output)."},{"num":10,"qEn":"Which of the following is a physical part of a computer system?","qAr":"أي مما يلي يُعد جزءاً مادياً ملموساً من أجزاء الحاسوب؟","optionsEn":["Software","Data","Hardware","Instructions"],"optionsAr":["البرمجيات (Software)","البيانات (Data)","العتاد المادي (Hardware)","التعليمات (Instructions)"],"ans":2,"expEn":"Hardware refers to all physical, tangible components such as the keyboard, CPU, RAM, and monitor.","expAr":"العتاد المادي (Hardware) هو كافة المكونات الملموسة في الحاسوب مثل المعالج، الرام، الشاشة، واللوحة الأم."},{"num":11,"qEn":"What is software?","qAr":"ما هو مفهوم البرمجيات (Software)؟","optionsEn":["The physical parts of a computer","The instructions and programs that run the computer","The person using the computer","Raw facts only"],"optionsAr":["الأجزاء الفيزيائية الملموسة للحاسوب","مجموعة التعليمات والبرامج التي تُشغّل الحاسوب وتوجه العتاد","الشخص الذي يستخدم الحاسوب","الحقائق الأولية المجردة فقط"],"ans":1,"expEn":"Software consists of instructions, scripts, and programs that direct the hardware on what actions to execute.","expAr":"البرمجيات هي مجموعة البرامج والأوامر التي توجه العتاد المادي للقيام بمهام محددة."},{"num":12,"qEn":"What is data in a computer system?","qAr":"ما هي البيانات (Data) في نظام الحاسوب؟","optionsEn":["The person operating the computer","The physical components","The raw facts the computer stores and processes","The programs installed on the computer"],"optionsAr":["المستخدم الذي يُشغل الحاسوب","المكونات المادية للعتاد","الحقائق الأولية المجردة التي يخزنها ويعالجها الحاسوب","البرامج المثبتة على الحاسوب"],"ans":2,"expEn":"Data represents unorganized, raw facts, numbers, text, or signals before being processed into meaningful information.","expAr":"البيانات هي الحقائق والأرقام المجردة غير المعالجة، والتي تتحول بالمعالجة إلى معلومات ذات معنى."},{"num":13,"qEn":"Who is considered the user in a computer system?","qAr":"من هو المستخدم (User) في نظام الحاسوب؟","optionsEn":["The CPU","The person who operates and controls the system","The operating system","The motherboard"],"optionsAr":["المعالج المركزي (CPU)","الشخص الذي يُشغل النظام ويتحكم فيه ويوجه أوامره","نظام التشغيل","اللوحة الأم"],"ans":1,"expEn":"The user is the human operator who inputs data, interacts with software, and utilizes the system outputs.","expAr":"المستخدم هو العنصر البشري الذي يتعامل مع الحاسوب ويُدخل البيانات ويتلقى النتائج."},{"num":14,"qEn":"In an ATM system, which item is hardware?","qAr":"في مثال ماكينة الصراف الآلي (ATM)، أي من العناصر التالية يمثل العتاد المادي (Hardware)؟","optionsEn":["Banking application","Account information","Bank customer","Card reader"],"optionsAr":["تطبيق إدارة الحسابات المصرفية","بيانات رصيد الحساب","عميل البنك","قارئ البطاقات (Card reader)"],"ans":3,"expEn":"The card reader, keypad, cash dispenser, and screen are physical hardware parts of the ATM.","expAr":"قارئ البطاقات ولوحة الأزرار وشاشة الصراف وشاحن النقدية هي أجزاء مادية ملموسة (Hardware)."},{"num":15,"qEn":"In an ATM system, the banking application is an example of:","qAr":"في نفس ماكينة الصراف الآلي، تطبيق المعاملات البنكية يمثل نموذجاً لـ:","optionsEn":["Hardware","Software","Data","User"],"optionsAr":["عتاد مادي (Hardware)","برمجيات (Software)","بيانات (Data)","مستخدم (User)"],"ans":1,"expEn":"The banking application that processes transactions and communicates with bank servers is Software.","expAr":"البرنامج المثبت على ماكينة الصراف لإدارة السحب والإيداع هو برمجيات (Software)."},{"num":16,"qEn":"What is the main role of the CPU?","qAr":"ما هو الدور الأساسي لوحدة المعالجة المركزية (CPU)؟","optionsEn":["Store files permanently","Execute and process instructions","Display images only","Connect the computer to the Internet"],"optionsAr":["حفظ وتخزين الملفات بشكل دائم","تنفيذ ومعالجة تعليمات البرامج والعمليات الحسابية والمنطقية","عرض الصور على الشاشة فقط","توصيل الحاسوب بشبكة الإنترنت"],"ans":1,"expEn":"The Central Processing Unit (CPU) is the primary brain of the computer that fetches, decodes, and executes instructions.","expAr":"المعالج المركزي (CPU) هو عقل الحاسوب، يقوم بجلب وفك تشفير وتنفيذ التعليمات وإدارة سريان العمليات."},{"num":17,"qEn":"What is the main role of RAM?","qAr":"ما هو الدور الأساسي لذاكرة الوصول العشوائي (RAM)؟","optionsEn":["Permanent file storage","Temporary working memory","Graphics processing only","Connecting hardware components"],"optionsAr":["تخزين الملفات بشكل دائم","ذاكرة عمل مؤقتة وسريعة للبرامج النشطة حالياً","معالجة الرسوميات فقط","توصيل قطع العتاد ببعضها"],"ans":1,"expEn":"RAM is high-speed temporary memory where active applications, OS kernel, and immediate working data reside.","expAr":"الرام هي ذاكرة مؤقتة فائقة السرعة تحتفظ بالبرامج والبيانات قيد الاستخدام المباشر من المعالج."},{"num":18,"qEn":"Which component connects the major components of a computer?","qAr":"أي قطعة في الحاسوب تُعد اللوحة الأساسية التي تصل كافة المكونات ببعضها؟","optionsEn":["GPU","SSD","Motherboard","Monitor"],"optionsAr":["كارت الشاشة (GPU)","وحدة التخزين (SSD)","اللوحة الأم (Motherboard)","الشاشة (Monitor)"],"ans":2,"expEn":"The Motherboard houses the CPU socket, RAM slots, PCIe lanes, chipset, and connectors that bridge all components together.","expAr":"اللوحة الأم (Motherboard) هي الدارة المركزية التي تربط المعالج بالذاكرة ووحدات التخزين والمنافذ."},{"num":19,"qEn":"Which component is designed especially for graphics and parallel workloads?","qAr":"أي مكون مصمم خصيصاً لمعالجة الرسوميات والعمليات المتوازية الضخمة؟","optionsEn":["HDD","GPU","RAM","Keyboard"],"optionsAr":["القرص الصلب (HDD)","معالج الرسوميات (GPU)","ذاكرة الرام (RAM)","لوحة المفاتيح (Keyboard)"],"ans":1,"expEn":"The Graphics Processing Unit (GPU) features thousands of cores optimized for parallel computation (3D rendering, video encoding, AI/ML models).","expAr":"معالج الرسوميات (GPU) يحتوي على آلاف الأنوية المتخصصة في إنجاز آلاف الحسابات الرياضية في وقت متزامن (توازي)."},{"num":20,"qEn":"Which component keeps files and programs long-term?","qAr":"أي مكون مخصص للاحتفاظ بالملفات والبرامج على المدى الطويل حتى بعد فصل الكهرباء؟","optionsEn":["RAM","CPU","SSD/HDD storage","Cache only"],"optionsAr":["ذاكرة الرام (RAM)","المعالج (CPU)","وحدات التخزين الدائم (SSD / HDD)","الذاكرة المخبأة (Cache) فقط"],"ans":2,"expEn":"Secondary storage (SSD / HDD) provides non-volatile data retention for operating systems, apps, and user files.","expAr":"وحدات التخزين الثانوية (SSD أو HDD) غير متطايرة وتحفظ الملفات بشكل دائم دون الحاجة للكهرباء."},{"num":21,"qEn":"Which of the following is NOT one of the advantages or useful characteristics of computers listed in the lecture?","qAr":"أي مما يلي ليس من خصائص ومزايا الحواسيب المذكورة في المحاضرة؟","optionsEn":["Speed","Automation","Versatility","Human emotions"],"optionsAr":["السرعة الفائقة (Speed)","التشغيل الآلي (Automation)","تعدد الاستخدامات (Versatility)","المشاعر والعواطف البشرية (Human emotions)"],"ans":3,"expEn":"Computers possess speed, accuracy, diligence, automation, and versatility, but have no emotions or feelings.","expAr":"الحواسيب تتميز بالسرعة والدقة والتكرار وتعدد المهام، لكنها مجردة تماماً من العواطف أو المشاعر."},{"num":22,"qEn":"The ability of a computer to perform repetitive tasks automatically is called:","qAr":"قدرة الحاسوب على أداء المهام المتكررة بصورة آلية ودون ملل تُعرف بـ:","optionsEn":["Storage","Automation","Accuracy","Connectivity"],"optionsAr":["التخزين (Storage)","الأتمتة والتشغيل الآلي (Automation)","الدقة (Accuracy)","الاتصالية (Connectivity)"],"ans":1,"expEn":"Automation enables machines to repeat calculations and processes thousands of times with identical consistency.","expAr":"الأتمتة (Automation) تعني تنفيذ العمليات المعقدة أو المتكررة تلقائياً بمجرد إعطائها التعليمات."},{"num":23,"qEn":"Using the same computer for programming, gaming, education, research, and business demonstrates:","qAr":"استخدام نفس جهاز الحاسوب في البرمجة، الألعاب، التعليم، البحث العلمي، وإدارة الأعمال يعبر عن خاصية:","optionsEn":["Volatility","Versatility","Storage","Clock speed"],"optionsAr":["التطاير (Volatility)","تعدد الاستخدامات والمرونة (Versatility)","التخزين (Storage)","تردد الساعة (Clock speed)"],"ans":1,"expEn":"Versatility means a general-purpose computer can perform wildly different tasks simply by running different software.","expAr":"المرونة وتعدد الاستخدامات (Versatility) هي قدرة الحاسوب على تغيير وظيفته تماماً بتغيير البرنامج المشغل."},{"num":24,"qEn":"What does GIGO stand for?","qAr":"إلى ماذا يرمز الاختصار المشهور عالمياً في الحاسب (GIGO)؟","optionsEn":["Graphics Input, Graphics Output","Garbage In, Garbage Out","General Input, General Output","Gigabytes In, Gigabytes Out"],"optionsAr":["Graphics Input, Graphics Output","Garbage In, Garbage Out (مدخلات فاسدة تُعطي مخرجات فاسدة)","General Input, General Output","Gigabytes In, Gigabytes Out"],"ans":1,"expEn":"GIGO (Garbage In, Garbage Out) emphasizes that computers compute strictly what is provided; incorrect inputs produce incorrect outputs.","expAr":"مبدأ GIGO يعني: إذا كانت المدخلات خاطئة أو غير دقيقة، فإن النتائج والمخرجات ستكون خاطئة حتماً."},{"num":25,"qEn":"What does the GIGO principle mean?","qAr":"ما هو المعنى العلمي لمبدأ GIGO في علوم الحاسوب؟","optionsEn":["Computers always produce correct answers","Incorrect input can lead to incorrect output","Computers cannot process incorrect data","Computers automatically correct all errors"],"optionsAr":["الحاسوب ينتج دائماً إجابات صحيحة مهما حدث","المدخلات غير الصحيحة أو الخاطئة تقود بالضرورة إلى مخرجات خاطئة","الحواسيب ترفض معالجة البيانات غير الصحيحة","الحاسوب يصحح أخطاء المستخدم تلقائياً"],"ans":1,"expEn":"A computer follows instructions unconditionally; if given flawed data or false assumptions, its calculated output will also be flawed.","expAr":"الحاسوب ينفذ التعليمات بمنطق بحت، فإذا غُذّي ببيانات خاطئة، فإنه يُخرج نتائج خاطئة دون أن ينبه المستخدم إلى عدم صحتها واقعياً."},{"num":26,"qEn":"CPU stands for:","qAr":"ما هو الاسم الكامل للاختصار CPU؟","optionsEn":["Computer Processing Utility","Central Processing Unit","Central Programming Unit","Computer Performance Unit"],"optionsAr":["Computer Processing Utility","Central Processing Unit (وحدة المعالجة المركزية)","Central Programming Unit","Computer Performance Unit"],"ans":1,"expEn":"CPU stands for Central Processing Unit.","expAr":"الاختصار CPU يعني وحدة المعالجة المركزية (Central Processing Unit)."},{"num":27,"qEn":"Which of the following is an important CPU specification?","qAr":"أي من العوامل التالية يُعد من أهم مواصفات تقييم أداء المعالج (CPU)؟","optionsEn":["Number of cores","Number of threads","Clock speed","All of the above"],"optionsAr":["عدد الأنوية (Cores)","عدد المسارات (Threads)","سرعة التردد (Clock speed)","جميع ما سبق"],"ans":3,"expEn":"A processor's performance is determined by its architecture, core count, thread count, clock frequency (GHz), and cache size.","expAr":"يتحدد أداء المعالج بعدد الأنوية الفيزيائية، المسارات البرمجية، سرعة التردد بالجيجاهرتز، وحجم الذاكرة المخبأة."},{"num":28,"qEn":"CPU clock speed is commonly measured in:","qAr":"ما هي الوحدة الشائعة المستخدمة لقياس سرعة تردد المعالج (Clock Speed)؟","optionsEn":["GB","GHz","TB","MB"],"optionsAr":["جيجابايت (GB)","جيجاهرتز (GHz)","تيرابايت (TB)","ميجابايت (MB)"],"ans":1,"expEn":"Clock speed is measured in Gigahertz (GHz), indicating billions of clock cycles per second.","expAr":"تُقاس سرعة نبضات المعالج بوحدة الجيجاهرتز (GHz)، والتي تعبر عن مليار دورة في الثانية."},{"num":29,"qEn":"A CPU running at 3.5 GHz performs approximately:","qAr":"معالج يعمل بتردد قدره 3.5 GHz يُنفذ تقريباً في الثانية الواحدة:","optionsEn":["3.5 thousand clock cycles per second","3.5 million clock cycles per second","3.5 billion clock cycles per second","3.5 trillion clock cycles per second"],"optionsAr":["3.5 ألف دورة نبضية في الثانية","3.5 مليون دورة نبضية في الثانية","3.5 مليار دورة نبضية في الثانية (3.5 billion cycles/sec)","3.5 تريليون دورة نبضية في الثانية"],"ans":2,"expEn":"Giga signifies 10^9 (billion). 3.5 GHz equals 3,500,000,000 clock cycles each second.","expAr":"بادئة جيجا (Giga) تعني مليار (10⁹). إذن 3.5 جيجاهرتز تعني 3.5 مليار نبضة/دورة ساعة في الثانية."},{"num":30,"qEn":"Why can we NOT compare CPUs using GHz alone?","qAr":"لماذا لا نستطيع مقارنة أداء المعالجات بالاعتماد على تردد الجيجاهرتز (GHz) وحده؟","optionsEn":["GHz measures storage capacity","Other factors such as architecture, cores, cache, power limits, and workload also matter","GHz measures RAM capacity","All CPUs have the same GHz"],"optionsAr":["لأن الجيجاهرتز يقيس سعة التخزين","لأن هناك عوامل حاسمة أخرى كالبنية المعمارية، عدد الأنوية، الكاش، واستهلاك الطاقة","لأن الجيجاهرتز يقيس سعة ذاكرة الرام","لأن جميع المعالجات لها نفس التردد"],"ans":1,"expEn":"Instructions Per Cycle (IPC), microarchitecture efficiency, cache memory, core counts, and thermal envelopes heavily alter actual throughput beyond raw GHz.","expAr":"المعمارية الحديثة تنفذ تعليمات أكثر لكل نبضة (IPC)، لذا فمعالج حديث بتردد أقل قد يتفوق على معالج قديم بتردد أعلى."},{"num":31,"qEn":"A CPU core is:","qAr":"نواة المعالج (CPU Core) هي عبارة عن:","optionsEn":["A storage device","An individual processing unit inside the CPU","A type of RAM","A graphics card"],"optionsAr":["وحدة تخزين بيانات","وحدة معالجة فردية مستقلة مدمجة داخل المعالج","نوع من أنواع ذاكرة الوصول العشوائي","بطاقة شاشة ورسوميات"],"ans":1,"expEn":"A core is an independent processing unit capable of executing its own instruction stream simultaneously with other cores.","expAr":"النواة هي وحدة معالجة كاملة داخل الشريحة تستطيع قراءة وتنفيذ التعليمات باستقلالية عن الأنوية الأخرى."},{"num":32,"qEn":"Which statement best describes a GPU?","qAr":"أي من العبارات التالية تصف معالج الرسوميات (GPU) بدقة؟","optionsEn":["It is designed mainly for permanent storage","It is designed to perform many calculations in parallel","It only connects input devices","It replaces RAM"],"optionsAr":["مصمم أساساً للتخزين الدائم للملفات","مصمم لتنفيذ آلاف العمليات الحسابية المتزامنة على التوازي (Parallel Processing)","وظيفته الوحيدة توصيل أجهزة الإدخال","يحل محل ذاكرة الرام تماماً"],"ans":1,"expEn":"GPUs excel at SIMD (Single Instruction Multiple Data) parallelism, handling thousands of pixel calculations and matrix operations concurrently.","expAr":"يتميز معالج الرسوميات بقدرته الهائلة على معالجة البيانات المتوازية (Parallel Computing) للصور، الفيديو، ومصفوفات الذكاء الاصطناعي."},{"num":33,"qEn":"Which type of GPU has dedicated graphics memory (VRAM)?","qAr":"أي نوع من بطاقات الرسوميات يحتوي على ذاكرة مخصصة للرسوميات (VRAM) منفصلة عن الرام؟","optionsEn":["Integrated GPU","Dedicated GPU","CPU cache","HDD"],"optionsAr":["كارت الشاشة المدمج (Integrated GPU)","كارت الشاشة المنفصل (Dedicated GPU)","كاش المعالج (CPU Cache)","القرص الصلب (HDD)"],"ans":1,"expEn":"A dedicated (discrete) GPU has its own high-bandwidth Video RAM (VRAM), whereas an integrated GPU shares system RAM.","expAr":"كارت الشاشة المنفصل (Dedicated GPU) يمتلك ذاكرة VRAM مخصصة وفائقة السرعة لا تشارك ذاكرة النظام الرئيسية."},{"num":34,"qEn":"Which component is particularly important for 3D rendering and many AI workloads?","qAr":"أي مكون يُعد فائق الأهمية والرئيسي لأعمال الريندر ثلاثي الأبعاد وتطبيقات الذكاء الاصطناعي الحديثة؟","optionsEn":["Keyboard","GPU","HDD","Monitor"],"optionsAr":["لوحة المفاتيح","معالج الرسوميات (GPU)","القرص الميكانيكي (HDD)","الشاشة"],"ans":1,"expEn":"Modern AI (deep learning matrix multiplication) and 3D graphics rely heavily on GPU tensor and CUDA cores.","expAr":"يعتمد تدريب نماذج الذكاء الاصطناعي والرندرة ثلاثية الأبعاد على قوة الحوسبة المتوازية في كروت الشاشة (GPU)."},{"num":35,"qEn":"In a computer game, which statement is most accurate?","qAr":"أثناء تشغيل لعبة فيديو حاسوبية حديثة، أي العبارات التالية هي الأدق علمياً؟","optionsEn":["The GPU handles all system tasks","The CPU renders every visual scene by itself","The CPU handles game logic and system tasks while the GPU renders the visual scene","RAM performs all graphics processing"],"optionsAr":["كارت الشاشة يتولى جميع مهام النظام بالكامل","المعالج يقوم برسم المشاهد المرئية بنفسه دون مساعدة","المعالج (CPU) يُدير المنطق الفيزيائي والذكاء الاصطناعي للعبة، بينما كارت الشاشة (GPU) يرسم الإطارات والمشاهد المرئية","ذاكرة الرام تقوم بجميع مهام المعالجة الرسومية"],"ans":2,"expEn":"The CPU calculates physics, game state, artificial intelligence, and player logic, while the GPU renders frames, shaders, lighting, and textures.","expAr":"المعالج يدير حسابات الحركة وقواعد اللعبة والذكاء الاصطناعي للأعداء، بينما يتولى كارت الشاشة رسم المشاهد والإضاءة والإطارات."},{"num":36,"qEn":"RAM stands for:","qAr":"ما هو المعنى الكامل للاختصار RAM؟","optionsEn":["Random Access Memory","Rapid Application Memory","Read Access Machine","Random Application Module"],"optionsAr":["Random Access Memory (ذاكرة الوصول العشوائي)","Rapid Application Memory","Read Access Machine","Random Application Module"],"ans":0,"expEn":"RAM stands for Random Access Memory, meaning any storage location can be accessed directly in constant time.","expAr":"الاسم هو Random Access Memory، وسميت بالعشوائية لإمكانية الوصول لأي خانة بالذاكرة مباشرة بنفس السرعة."},{"num":37,"qEn":"RAM is described as volatile because:","qAr":"تُوصف ذاكرة الرام (RAM) بأنها متطايرة (Volatile) بسبب:","optionsEn":["It is very slow","Its contents are lost when power is turned off","It stores files permanently","It has mechanical moving parts"],"optionsAr":["لأن سرعتها بطيئة جداً","لأنها تفقد كافة محتوياتها وبياناتها بمجرد انقطاع التيار الكهربائي","لأنها تحفظ الملفات بصورة أبدية","لأنها تحتوي على أجزاء ميكانيكية متحركة"],"ans":1,"expEn":"Volatile memory requires continuous electrical power to maintain its stored states; shutting off power erases the data.","expAr":"الذاكرة المتطايرة تتطلب تياراً كهربائياً مستمراً لحفظ شحنات الترانزستورات، وعند إيقاف التشغيل تفقد كل محتوياتها."},{"num":38,"qEn":"More RAM generally allows a computer to:","qAr":"زيادة سعة ذاكرة الرام (RAM) في الجهاز تسمح عموماً بـ:","optionsEn":["Keep more applications and data active","Permanently store more files","Increase monitor size","Replace the CPU"],"optionsAr":["إبقاء تطبيقات وبيانات أكثر نشطة في الخلفية والتنقل بينها بسلاسة (Multitasking)","حفظ وتخزين ملفات أكثر بشكل دائم عند إطفاء الجهاز","تكبير حجم الشاشة تلقائياً","الاستغناء عن المعالج المركزي"],"ans":0,"expEn":"Additional RAM prevents the OS from swapping to slower virtual memory on disk, allowing heavy multitasking without stutter.","expAr":"سعة الرام الأكبر تتيح تشغيل برامج متعددة وتبويبات تصفح كثيرة والآلات الافتراضية دون بطء أو لجوء للذاكرة الافتراضية."},{"num":39,"qEn":"According to the lecture, 1 GB is approximately:","qAr":"وفق ما ورد في المحاضرة كقيمة تقريبية، 1 جيجابايت (1 GB) تساوي تقريباً:","optionsEn":["100 MB","500 MB","1,000 MB","10,000 MB"],"optionsAr":["100 ميجابايت","500 ميجابايت","1,000 ميجابايت (1,000 MB)","10,000 ميجابايت"],"ans":2,"expEn":"In standard decimal prefixes used in the lecture: 1 GB ≈ 1,000 MB (or 1,024 MB in binary binary MiB).","expAr":"في النظام العشري المعتمد في المحاضرة للمقارنات: 1 GB يُعادل تقريباً 1000 ميجابايت (MB)."},{"num":40,"qEn":"According to the lecture, 1 TB is approximately:","qAr":"وفق ما ورد في المحاضرة، 1 تيرابايت (1 TB) تساوي تقريباً:","optionsEn":["100 GB","500 GB","1,000 GB","10,000 GB"],"optionsAr":["100 جيجابايت","500 جيجابايت","1,000 جيجابايت (1,000 GB)","10,000 جيجابايت"],"ans":2,"expEn":"1 Terabyte (TB) ≈ 1,000 Gigabytes (GB).","expAr":"1 تيرابايت تعادل تقريباً 1000 جيجابايت (GB)."},{"num":41,"qEn":"If one photo requires approximately 5 MB, approximately how many such photos could theoretically fit in 1 GB?","qAr":"إذا كانت الصورة الواحدة تستهلك في المتوسط 5 MB، فكم صورة من هذا الحجم يمكن تخزينها نظرياً في سعة 1 GB؟","optionsEn":["20","50","100","200"],"optionsAr":["20 صورة","50 صورة","100 صورة","200 صورة (1000 ÷ 5 = 200)"],"ans":3,"expEn":"1 GB = 1,000 MB. Dividing 1,000 MB by 5 MB per photo gives exactly 200 photos.","expAr":"بما أن 1 GB = 1000 MB، إذن عدد الصور = 1000 ÷ 5 = 200 صورة."},{"num":42,"qEn":"If one video requires 2 GB, approximately how many such videos theoretically fit in 100 GB?","qAr":"إذا كان ملف الفيديو الواحد يشغل سعة 2 GB، فكم فيديو يمكن حفظه نظرياً على قرص بسعة 100 GB؟","optionsEn":["20","50","100","200"],"optionsAr":["20 فيديو","50 فيديو (100 ÷ 2 = 50)","100 فيديو","200 فيديو"],"ans":1,"expEn":"100 GB divided by 2 GB per video yields 50 videos.","expAr":"السعة الكلية 100 جيجا ÷ سعة الفيديو 2 جيجا = 50 فيديو."},{"num":43,"qEn":"An HDD stores data using:","qAr":"يقوم القرص الصلب الميكانيكي التقليدي (HDD) بتخزين البيانات باستخدام:","optionsEn":["Flash memory only","Magnetic rotating disks","RAM modules","CPU cores"],"optionsAr":["رقاقات الذاكرة الوميضية فقط","أقراص ممغنطة دوارة ورؤوس قراءة ميكانيكية","شرائح الرام","أنوية المعالج"],"ans":1,"expEn":"Hard Disk Drives (HDDs) record magnetic patterns onto spinning metal platters read by mechanical heads.","expAr":"يعتمد HDD على أقراص دائرية مغناطيسية تدور بسرعة (مثل 7200 RPM) مع إبرة ميكانيكية للقراءة والكتابة."},{"num":44,"qEn":"Which is an advantage of HDDs?","qAr":"ما هي الميزة الأساسية لأقراص HDD مقارنة بأقراص SSD؟","optionsEn":["No moving parts","Faster than SSDs","Lower cost per GB","More resistant to physical shock than SSDs"],"optionsAr":["عدم وجود أجزاء متحركة","سرعة أعلى من أقراص SSD","تكلفة مالية أقل لكل جيجابايت (Lower cost per GB)","مقاومة أعلى للصدمات والسقوط"],"ans":2,"expEn":"HDDs offer economical massive storage: you get significantly more gigabytes per dollar than with SSDs.","expAr":"الميزة الاقتصادية لـ HDD هي التكلفة المنخفضة جداً مقابل السعات الضخمة (رخيص للـ 4TB و 8TB للأرشيف)."},{"num":45,"qEn":"Which is an advantage of SSDs?","qAr":"ما هي الميزة الأهم لوحدات التخزين الحديثة SSD مقارنة بـ HDD؟","optionsEn":["Mechanical moving parts","Faster file access","Usually cheaper per GB than HDDs","Slower startup"],"optionsAr":["وجود أجزاء ميكانيكية تدور","سرعة فائقة في فتح الملفات والإقلاع (Faster file access)","أرخص سعراً لكل جيجابايت من HDD","إقلاع أبطأ للنظام"],"ans":1,"expEn":"Solid State Drives deliver near-instant seek times, high IOPS, silent operation, and dramatic speedups in booting and app loading.","expAr":"أقراص SSD أسرع بعدة أضعاف في فتح النظام والبرامج ونقل البيانات لغياب التأخير الميكانيكي."},{"num":46,"qEn":"Which statement about SSDs is correct?","qAr":"أي العبارات التالية صحيحة تماماً بخصوص أقراص SSD؟","optionsEn":["They use magnetic rotating disks","They contain many mechanical moving parts","They use flash memory and have no mechanical moving parts","They are always cheaper than HDDs"],"optionsAr":["تستخدم أقراصاً ممغنطة تدور بسرعة عالية","تحتوي على العديد من التروس والأذرع الميكانيكية","تعتمد على الذاكرة الوميضية (Flash Memory) وخالية تماماً من الأجزاء الميكانيكية المتحركة","دائماً أرخص سعراً من أقراص HDD في كل السعات"],"ans":2,"expEn":"SSDs utilize NAND flash memory chips with zero moving parts, making them silent, durable against drops, and extremely fast.","expAr":"تعتمد الـ SSD على شرائح إلكترونية صلبة (NAND Flash) بدون أي قطع متحركة، مما يجعلها صامتة ومقاومة للاهتزازات."},{"num":47,"qEn":"Which storage device is generally more suitable when inexpensive large-capacity storage is the main priority?","qAr":"أي وحدات التخزين تكون الخيار الأنسب عندما تكون الأولوية القصوى هي السعة الضخمة بأقل تكلفة مادية؟","optionsEn":["RAM","HDD","GPU","CPU cache"],"optionsAr":["ذاكرة الرام (RAM)","القرص الصلب الميكانيكي (HDD)","معالج الرسوميات (GPU)","ذاكرة الكاش"],"ans":1,"expEn":"HDDs remain the industry choice for economical bulk storage, long-term archives, and backup servers.","expAr":"أقراص HDD هي الخيار الأمثل للنسخ الاحتياطي وتخزين الأفلام والملفات الكبيرة الضخمة بميزانية محدودة."},{"num":48,"qEn":"What should be the FIRST step when choosing a computer?","qAr":"ما هي الخطوة الأولى والأساسية التي يجب تحديدها قبل شراء أو تجميع جهاز حاسوب؟","optionsEn":["Buy the computer with the fastest CPU","Choose the largest SSD","Identify your purpose","Choose a dedicated GPU"],"optionsAr":["شراء المعالج الأسرع في السوق فوراً","اختيار أكبر سعة SSD متاحة","تحديد طبيعة استخدامك والغرض من الجهاز وميزانيتك (Identify your purpose)","شراء كارت شاشة منفصل غالٍ في كل الأحوال"],"ans":2,"expEn":"Understanding your workload requirements (office work vs programming vs 3D gaming vs video editing) dictates the optimal balance of hardware components.","expAr":"الخطوة الأولى دائماً هي تحديد الغرض والاحتياج الفعلي؛ فطالب البرمجة يحتاج مواصفات تختلف عن المصمم أو اللاعب."},{"num":49,"qEn":"Which specification is a practical starting point for the programming/IT student example in the lecture?","qAr":"وفق ما ورد في المحاضرة، ما هي المواصفات المبدئية العملية الموصى بها لطالب تكنولوجيا المعلومات والبرمجة؟","optionsEn":["2 GB RAM and 128 GB HDD","4 GB RAM and no storage","16 GB RAM and 512 GB–1 TB SSD","64 GB RAM and 10 TB HDD in every case"],"optionsAr":["رام 2 GB وقرص ميكانيكي 128 GB","رام 4 GB وبدون قرص تخزين","ذاكرة رام 16 GB ووحدة تخزين سريعة 512 GB إلى 1 TB SSD","رام 64 GB وقرص 10 TB HDD في كافة الحالات"],"ans":2,"expEn":"16 GB of RAM allows running modern IDEs, Docker, and Virtual Machines smoothly, paired with a fast 512GB-1TB NVMe SSD.","expAr":"سعة 16 جيجا رام مع قرص SSD بسعة 512GB إلى 1TB تمنح الطالب سرعة فائقة في بيئات التطوير والآلات الافتراضية."},{"num":50,"qEn":"Which statement correctly describes cloud computing?","qAr":"أي العبارات التالية تصف مفهوم الحوسبة السحابية (Cloud Computing) بشكل صحيح؟","optionsEn":["A computer that has no Internet connection","Computing resources delivered over a network/Internet","A type of CPU","A permanent replacement for RAM"],"optionsAr":["جهاز حاسوب غير متصل بأي شبكة إنترنت","توفير الموارد الحاسوبية (المعالجة، التخزين، الخوادم) كخدمات عبر الشبكة والإنترنت","نوع خاص من المعالجات المركزية","بديل دائم لذاكرة الوصول العشوائي"],"ans":1,"expEn":"Cloud computing delivers on-demand computing services (servers, storage, databases, networking, software) over the Internet.","expAr":"الحوسبة السحابية هي تقديم الموارد والخدمات الحاسوبية (تخزين، خوادم، برمجيات) عند الطلب عبر الإنترنت."}],"LEC1_WRITTEN":[{"num":1,"qEn":"Explain the four main parts of a computer system and give an example of each using an ATM.","qAr":"اشرح الأجزاء الأربعة الرئيسية لنظام الحاسوب، واضرب مثالاً عملياً على كل جزء باستخدام ماكينة الصراف الآلي (ATM).","answerEn":"\n      <strong>The Four Main Components of a Computer System (with ATM Case Study):</strong>\n      <ol style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>Hardware:</strong> The physical, tangible components. <em>ATM Example:</em> Screen, numeric keypad, card reader, and cash dispenser.</li>\n        <li><strong>Software:</strong> The set of instructions and programs that direct the hardware. <em>ATM Example:</em> The banking transaction application interface.</li>\n        <li><strong>Data:</strong> The raw facts and figures processed by the system. <em>ATM Example:</em> Customer account number, entered PIN, account balance, and withdrawal amount.</li>\n        <li><strong>User:</strong> The human agent operating and interacting with the system. <em>ATM Example:</em> The bank customer or the maintenance technician.</li>\n      </ol>\n    ","answerAr":"\n      <strong>الأجزاء الأربعة الرئيسية لنظام الحاسوب (مع تطبيق عملي على ماكينة الصراف ATM):</strong>\n      <ol style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>العتاد المادي (Hardware):</strong> المكونات الفيزيائية الملموسة. <em>مثال الصراف:</em> الشاشة، لوحة الأزرار الرقمية، قارئ البطاقات، ووحدة إخراج النقود.</li>\n        <li><strong>البرمجيات (Software):</strong> التعليمات والبرامج التي تُشغل العتاد وتدير العمليات. <em>مثال الصراف:</em> تطبيق المعاملات البنكية الذي يتحقق من الحساب وينفذ السحب.</li>\n        <li><strong>البيانات (Data):</strong> الأرقام والحقائق الخام قيد المعالجة. <em>مثال الصراف:</em> رقم الحساب، الرقم السري (PIN)، رصيد الحساب، والمبلغ المطلوب سحبه.</li>\n        <li><strong>المستخدم (User):</strong> العنصر البشري الذي يتعامل مع النظام. <em>مثال الصراف:</em> عميل البنك الذي يقوم بالمعاملة أو موظف الصيانة.</li>\n      </ol>\n    "},{"num":2,"qEn":"Compare CPU, GPU, RAM, and storage according to their main roles in a computer.","qAr":"قارن بين المعالج (CPU)، كارت الشاشة (GPU)، الرام (RAM)، والتخزين (Storage) من حيث الدور الأساسي لكل منهم في الحاسوب.","answerEn":"\n      <strong>Comparative Roles of Primary Computer Components:</strong>\n      <ul style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>CPU (Central Processing Unit):</strong> The central brain responsible for general-purpose computing, running the OS kernel, orchestrating system tasks, and sequential instruction execution. Key specs: clock speed (GHz), core & thread counts, and cache.</li>\n        <li><strong>GPU (Graphics Processing Unit):</strong> A specialized massively parallel processor designed to handle thousands of concurrent mathematical calculations for rendering 3D graphics, processing video streams, and accelerating AI/machine learning workloads.</li>\n        <li><strong>RAM (Random Access Memory):</strong> Ultra-fast, temporary working memory that holds currently running programs and immediate data. It is <em>volatile</em> (contents are wiped when power is cut).</li>\n        <li><strong>Storage (SSD / HDD):</strong> Non-volatile long-term repository that permanently retains the OS, installed software, documents, and media files even when power is off.</li>\n      </ul>\n    ","answerAr":"\n      <strong>مقارنة الأدوار الرئيسية لمكونات الحاسوب الأساسية:</strong>\n      <ul style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>المعالج (CPU):</strong> عقل النظام المركزي المسؤول عن معالجة التعليمات العامة، إدارة نظام التشغيل، والعمليات المتسلسلة. أهم مواصفاته: التردد بالجيجاهرتز، عدد الأنوية والمسارات، وحجم الكاش.</li>\n        <li><strong>معالج الرسوميات (GPU):</strong> معالج متخصص في المعالجة المتوازية الضخمة (Parallel Processing) لآلاف الحسابات في لحظة واحدة؛ وهو ركيزة تشغيل الجرافيك ثلاثي الأبعاد وعمليات الذكاء الاصطناعي.</li>\n        <li><strong>ذاكرة الرام (RAM):</strong> ذاكرة عمل سريعة جداً ومؤقتة، تحتفظ بالبرامج والبيانات النشطة قيد التنفيذ؛ وهي <em>متطايرة</em> تفقد بياناتها بمجرد إطفاء الجهاز.</li>\n        <li><strong>وحدة التخزين (SSD / HDD):</strong> وسيط التخزين الدائم غير المتطاير لحفظ نظام التشغيل والبرامج والملفات والصور حتى بعد انقطاع التيار الكهربائي.</li>\n      </ul>\n    "},{"num":3,"qEn":"Compare HDD and SSD and explain when you might choose each one.","qAr":"قارن بين الأقراص الصلبة (HDD) وأقراص الحالة الصلبة (SSD)، وميّز متى تختار كل نوع منهما.","answerEn":"\n      <strong>HDD vs SSD Comparison & Usage Guidelines:</strong>\n      <ul style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>HDD (Hard Disk Drive):</strong> Uses magnetic rotating platters and moving actuator arms. Slower read/write speeds, sensitive to physical shock and vibration, but offers very low cost per gigabyte in massive capacities (e.g., 4TB, 8TB+).<br>\n        <em>When to choose:</em> Ideal for high-capacity secondary storage, cold archiving, media servers, and external system backups where speed is not critical.</li>\n        <li><strong>SSD (Solid State Drive):</strong> Uses flash NAND memory with zero mechanical moving parts. Delivers near-instant access, silent operation, high physical shock resistance, and dramatic speedups in OS boot and app loading.<br>\n        <em>When to choose:</em> Essential as the primary OS drive, application drive, and for software development, gaming, and creative video editing.</li>\n        <li><strong>Optimal Hybrid Setup:</strong> Use a fast NVMe SSD (512GB - 1TB) for the operating system and key programs, combined with a large HDD (2TB+) for cost-effective mass storage of large files and backups.</li>\n      </ul>\n    ","answerAr":"\n      <strong>مقارنة شاملة بين HDD و SSD وحالات الاختيار:</strong>\n      <ul style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>القرص الميكانيكي (HDD):</strong> يعتمد على أقراص مغناطيسية دوارة ورؤوس ميكانيكية. سرعته بطيئة ويتأثر بالصدمات، لكنه يتميز بتكلفة رخيصة جداً مقابل السعات الضخمة.<br>\n        <em>متى تختاره؟</em> عندما تحتاج لتخزين كميات هائلة من البيانات، الأرشيف طويل الأمد، السيرفرات، والنسخ الاحتياطي دون الحاجة لسرعة فائقة.</li>\n        <li><strong>قرص الحالة الصلبة (SSD):</strong> يعتمد على رقاقات ذاكرة وميضية (NAND Flash) بدون أي أجزاء متحركة. فائق السرعة، صامت تماماً، مقاوم للسقوط، ويقلص وقت إقلاع النظام وفتح البرامج إلى ثوانٍ معدودة.<br>\n        <em>متى تختاره؟</em> كقرص أساسي لنظام التشغيل، بيئات البرمجة والتطوير، الألعاب، ومونتاج الفيديو.</li>\n        <li><strong>التوليفة المثالية المعتمدة:</strong> استخدام SSD سريع (512GB - 1TB) للنظام والبرمجيات، مع إضافة قرص HDD بسعة كبيرة للملفات الضخمة والنسخ الاحتياطي.</li>\n      </ul>\n    "}]};
    const LEC2_DATA = {"LEC2_MCQS":[{"num":1,"qEn":"Which statement best describes computer software?","qAr":"أي من العبارات التالية تقدم الوصف الأدق للبرمجيات (Software)؟","optionsEn":["Only the physical components of a computer","A collection of programs, instructions, data, and related information that tells a computer how to perform tasks","Only files stored on an SSD","Only applications connected to the Internet"],"optionsAr":["المكونات المادية الفيزيائية للحاسوب فقط","مجموعة البرامج والتعليمات والبيانات والمعلومات التي توجه الحاسوب لكيفية أداء المهام","الملفات المحفوظة على أقراص SSD فقط","التطبيقات المتصلة بالإنترنت فقط"],"ans":1,"expEn":"Software encompasses the intangible programs, instructions, and configuration files that instruct computer hardware on how to operate and execute user tasks.","expAr":"البرمجيات تشمل البرامج والأكواد والتعليمات المنطقية التي تخبر العتاد المادي بالخطوات المطلوب تنفيذها."},{"num":2,"qEn":"Which statement correctly describes the relationship between hardware and software?","qAr":"أي من العبارات التالية تصف العلاقة التبادلية بين العتاد (Hardware) والبرمجيات (Software) بشكل صحيح؟","optionsEn":["Hardware is useful without software in all cases","Software can operate without hardware","Hardware performs the work, while software tells hardware what work to perform","Hardware and software are the same thing"],"optionsAr":["العتاد مفيد بمفرده دون الحاجة لأي برمجيات في كل الأحوال","البرمجيات تعمل وتُنفذ بدون وجود عتاد مادي","العتاد يؤدي وينفذ العمل المادي، بينما تخبره البرمجيات بما يجب فعله وكيفية إنجازه","العتاد والبرمجيات هما نفس الشيء تماماً"],"ans":2,"expEn":"Hardware provides the physical execution capabilities (circuits, buses, arithmetic units), while software provides the logical direction and instructions.","expAr":"العتاد يوفر الطاقة والدوائر الفيزيائية للتنفيذ، بينما توفر البرمجيات التوجيه والأوامر المنطقية لتلك الدوائر."},{"num":3,"qEn":"Which of the following is an example of hardware?","qAr":"أي مما يلي يُعد نموذجاً للعتاد المادي (Hardware)؟","optionsEn":["Windows","Microsoft Word","RAM","Google Chrome"],"optionsAr":["نظام ويندوز (Windows)","برنامج وورد (Microsoft Word)","ذاكرة الرام (RAM)","متصفح جوجل كروم"],"ans":2,"expEn":"RAM is a physical memory module with silicone chips, whereas Windows, Word, and Chrome are software.","expAr":"ذاكرة الرام (RAM) هي قطعة مادية إلكترونية ملموسة، بينما البقية برمجيات وتطبيقات."},{"num":4,"qEn":"Which of the following is an example of software?","qAr":"أي مما يلي يُعد نموذجاً للبرمجيات (Software)؟","optionsEn":["Motherboard","Keyboard","SSD","Linux"],"optionsAr":["اللوحة الأم (Motherboard)","لوحة المفاتيح (Keyboard)","قرص التخزين (SSD)","نظام لينكس (Linux)"],"ans":3,"expEn":"Linux is an operating system (software), while Motherboard, Keyboard, and SSD are physical hardware devices.","expAr":"لينكس (Linux) هو نظام تشغيل برمجي متكامل، بينما البقية أجهزة مادية ملموسة."},{"num":5,"qEn":"Which is one task that software allows users to perform?","qAr":"أي مما يلي يُعد من المهام والوظائف التي تمكن البرمجيات المستخدم من إنجازها؟","optionsEn":["Control computer hardware","Create and edit documents","Browse the Internet","All of the above"],"optionsAr":["التحكم في عتاد الحاسوب وإدارته","إنشاء وتعديل المستندات","تصفح شبكة الإنترنت","جميع ما سبق"],"ans":3,"expEn":"System software controls the hardware, while application software enables document editing, web browsing, and multimedia.","expAr":"تتيح البرمجيات إدارة مكونات العتاد عبر نظام التشغيل، وأداء كافة الأنشطة اليومية عبر التطبيقات."},{"num":6,"qEn":"A program is best described as:","qAr":"البرنامج (Program) يُعرّف في أبسط وأدق صوره بأنه:","optionsEn":["A set of instructions written to perform a specific task","The physical components of a computer","A collection of users","A type of storage device"],"optionsAr":["مجموعة من التعليمات والأوامر المكتوبة لتنفيذ مهمة أو حل مشكلة محددة","المكونات الفيزيائية المادية للحاسوب","مجموعة من مستخدمي الشبكة","نوع من أنواع وسائط التخزين"],"ans":0,"expEn":"A computer program is a sequence of structured instructions written in a programming language to solve a specific problem or perform an operation.","expAr":"البرنامج هو تتابع منظم من الأوامر المكتوبة بلغة برمجة لتحقيق هدف أو معالجة معينة."},{"num":7,"qEn":"Which may be included in a complete software system in addition to programs?","qAr":"ما الذي قد يتضمنه نظام البرمجيات المتكامل بالإضافة إلى ملفات البرامج التنفيذية؟","optionsEn":["Configuration files and libraries","Only CPU cores","Only hardware cables","Only monitor settings"],"optionsAr":["ملفات التهيئة والإعدادات والمكتبات البرمجية المساعدة (Configuration files and libraries)","أنوية المعالج المركزي فقط","كابلات التوصيل المادية فقط","إعدادات الشاشة الفيزيائية فقط"],"ans":0,"expEn":"Complete software packages include executable binaries, dynamic link libraries (DLLs), configuration files, documentation, and asset databases.","expAr":"يحتوي نظام البرمجيات على ملفات التشغيل، والمكتبات البرمجية المشتركة (Libraries)، وملفات الإعدادات والتوثيق."},{"num":8,"qEn":"Computer software is divided into which two major categories?","qAr":"تنقسم برمجيات الحاسوب أساساً إلى فئتين رئيسيتين هما:","optionsEn":["Internal and external software","System software and application software","Desktop and laptop software","Input and output software"],"optionsAr":["برمجيات داخلية وخارجية","برمجيات النظام (System Software) والبرمجيات التطبيقية (Application Software)","برمجيات الأجهزة المكتبية والمحمولة","برمجيات الإدخال والإخراج"],"ans":1,"expEn":"Software taxonomy cleanly bifurcates into System Software (OS, drivers, utilities) and Application Software (end-user productivity tools).","expAr":"التصنيف الرئيسي للبرمجيات يفرق بين برمجيات النظام (كأنظمة التشغيل والتعريفات) والتطبيقات (كالبرامج المكتبية والألعاب)."},{"num":9,"qEn":"What is the main purpose of system software?","qAr":"ما هو الهدف والوظيفة الأساسية لبرمجيات النظام (System Software)؟","optionsEn":["To manage the computer and control hardware resources","To create only presentations","To edit only images","To provide entertainment only"],"optionsAr":["إدارة الحاسوب وتشغيل العتاد والتحكم في موارده الأساسية وتوفير بيئة للتطبيقات","إنشاء العروض التقديمية فقط","تعديل الصور الرقمية فقط","توفير الترفيه والألعاب فقط"],"ans":0,"expEn":"System software acts as the foundational layer that manages processor cycles, RAM allocation, peripheral interfaces, and disk storage.","expAr":"برمجيات النظام مسؤولة عن تشغيل المكونات المادية، وإدارة الذاكرة، وجدولة المعالجة، وتوفير الخدمات المشتركة للتطبيقات."},{"num":10,"qEn":"Which of the following is system software?","qAr":"أي مما يلي يندرج تحت تصنيف برمجيات النظام (System Software)؟","optionsEn":["Operating system","Word processor","Web browser","Presentation software"],"optionsAr":["نظام التشغيل (Operating system)","معالج الكلمات","متصفح الويب","برنامج العروض التقديمية"],"ans":0,"expEn":"An Operating System is the primary system software responsible for hardware resource orchestration.","expAr":"نظام التشغيل هو البرنامج النظامي المركزي الذي يدير كامل الجهاز وموارده."},{"num":11,"qEn":"What is application software mainly designed to do?","qAr":"ما هو الغرض الأساسي الذي صُممت من أجله البرمجيات التطبيقية (Application Software)؟","optionsEn":["Manage hardware resources only","Help users perform specific tasks","Replace the motherboard","Control electrical power"],"optionsAr":["إدارة موارد العتاد فقط دون تدخل المستخدم","مساعدة المستخدمين في إنجاز مهام وإنتاجية محددة (كتابة، تصفح، تصميم)","استبدال اللوحة الأم","التحكم في الكهرباء المادية للجهاز"],"ans":1,"expEn":"Application software solves specific user problems or fulfills productive and creative tasks (spreadsheets, media editing, browsing).","expAr":"البرمجيات التطبيقية موجهة للمستخدم النهائي لمساعدته في حل مشكلات وأداء أعمال محددة."},{"num":12,"qEn":"Which of the following is an example of application software?","qAr":"أي من البرامج التالية يُعد نموذجاً للبرمجيات التطبيقية (Application Software)؟","optionsEn":["Device driver","Operating system","Web browser","Language translator"],"optionsAr":["تعريف الجهاز (Device driver)","نظام التشغيل","متصفح الويب (Web browser)","مترجم لغات البرمجة"],"ans":2,"expEn":"A web browser (Chrome, Firefox, Safari) is an application program that lets users access web content.","expAr":"متصفح الويب هو برنامج تطبيقي صمم لتمكين المستخدم من تصفح مواقع الإنترنت واستعراضها."},{"num":13,"qEn":"What is an Operating System (OS)?","qAr":"ما هو نظام التشغيل (Operating System / OS)؟","optionsEn":["A type of hardware","The main system software that manages hardware and software resources","A document editing program","A storage device"],"optionsAr":["نوع من أنواع العتاد المادي الملموس","برنامج النظام الرئيسي الشامل الذي يدير موارد العتاد والبرمجيات ويوفر بيئة التشغيل","برنامج لكتابة وتحرير النصوص فقط","وحدة تخزين بيانات"],"ans":1,"expEn":"An Operating System is system software that manages computer hardware, software resources, and provides common services for computer programs.","expAr":"نظام التشغيل هو برنامج النظام الأساسي الذي يتحكم بالعتاد المادي، ويدير العمليات والذاكرة، ويوفر واجهة للمستخدم والتطبيقات."},{"num":14,"qEn":"The operating system acts as an interface between:","qAr":"يعمل نظام التشغيل كحلقة وصل ووسيط تفاعلي بين:","optionsEn":["Users, applications, and hardware","Only the CPU and RAM","Only the Internet and printer","Only applications and files"],"optionsAr":["المستخدمين، والتطبيقات البرمجية، والعتاد المادي (Users, applications, and hardware)","المعالج والرام فقط","الإنترنت والطابعة فقط","التطبيقات والملفات فقط"],"ans":0,"expEn":"The OS stands between human users, high-level application software, and low-level physical hardware.","expAr":"يمثل نظام التشغيل الوسيط الذي يربط المستخدم بالتطبيقات والعتاد، ليسمح للمستخدمين بالاستفادة من قدرات الجهاز دون تعقيد."},{"num":15,"qEn":"Which of the following is an operating system?","qAr":"أي مما يلي يُعد نظام تشغيل (Operating System)؟","optionsEn":["Microsoft Word","Adobe Photoshop","Android","Google Docs"],"optionsAr":["مايكروسوفت وورد","أدوبي فوتوشوب","أندرويد (Android)","جوجل دوكس"],"ans":2,"expEn":"Android is a mobile operating system based on a modified version of the Linux kernel.","expAr":"أندرويد (Android) هو نظام تشغيل مخصص للهواتف والأجهزة الذكية، بينما البقية تطبيقات."},{"num":16,"qEn":"Applications normally access hardware by:","qAr":"كيف تصل التطبيقات البرمجية عادة إلى مكونات العتاد المادي؟","optionsEn":["Controlling hardware directly in every case","Requesting services from the operating system","Bypassing the operating system","Replacing device drivers"],"optionsAr":["التحكم في العتاد مباشرة وبصورة حرة في كافة الأحوال","طلب الخدمات والوصول من نظام التشغيل عبر نداءات النظام (System Calls)","تجاوز نظام التشغيل وتجاهله","استبدال ملفات تعريف العتاد"],"ans":1,"expEn":"Applications make system calls to the OS kernel, which mediates and authorizes hardware access to maintain system stability and security.","expAr":"تطلب التطبيقات خدمات العتاد من نظام التشغيل لحماية الجهاز من التضارب والانهيار وضمان أمان البيانات."},{"num":17,"qEn":"Which OS function controls how CPU time is shared between programs?","qAr":"أي وظيفة من وظائف نظام التشغيل تتحكم في توزيع ومشاركة وقت المعالج بين البرامج المختلفة؟","optionsEn":["File management","Processor management","User interface","Security management"],"optionsAr":["إدارة الملفات","إدارة المعالج وجدولة العمليات (Processor management)","واجهة المستخدم","إدارة الأمان"],"ans":1,"expEn":"Processor management (CPU scheduling) decides which processes obtain CPU cycles and allocates time slices.","expAr":"إدارة المعالج (Processor Management) مسؤولة عن جدولة العمليات وتوزيع وقت المعالج على البرامج بعدالة وكفاءة."},{"num":18,"qEn":"Which OS function controls the use of RAM?","qAr":"أي وظيفة من وظائف نظام التشغيل تتحكم في تخصيص واستخدام ذاكرة الرام (RAM)؟","optionsEn":["Memory management","File management","Networking","Device management"],"optionsAr":["إدارة الذاكرة (Memory management)","إدارة الملفات","إدارة الشبكات","إدارة الأجهزة والتعريفات"],"ans":0,"expEn":"Memory management tracks every byte in RAM, allocates memory blocks to active applications, and reclaims memory when programs close.","expAr":"إدارة الذاكرة تتابع المساحات المشغولة والفارغة في الرام، وتخصص المساحة اللازمة لكل برنامج وتسترجعها عند إغلاقه."},{"num":19,"qEn":"Which OS function organizes files and folders?","qAr":"أي وظيفة من وظائف نظام التشغيل تتولى تنظيم وهيكلة الملفات والمجلدات؟","optionsEn":["Processor management","File management","Device management","Networking"],"optionsAr":["إدارة المعالج","إدارة الملفات (File management)","إدارة الأجهزة","إدارة الشبكات"],"ans":1,"expEn":"File management organizes data into structured hierarchies of directories, manages file names, paths, permissions, and metadata.","expAr":"إدارة الملفات تنظم حفظ البيانات في بنية شجرية من المجلدات، وتدير التسميات والامتدادات وصلاحيات الوصول."},{"num":20,"qEn":"Which OS function controls input, output, and storage devices?","qAr":"أي وظيفة في نظام التشغيل تتحكم في أجهزة الإدخال والإخراج ووسائط التخزين؟","optionsEn":["Device management","File management","User interface","CPU scheduling"],"optionsAr":["إدارة الأجهزة (Device management)","إدارة الملفات","واجهة المستخدم","جدولة المعالج"],"ans":0,"expEn":"Device management utilizes device drivers to communicate with, buffer data for, and control peripheral hardware (printers, keyboards, USB drives).","expAr":"إدارة الأجهزة تنسق الاتصال مع كافة الملحقات ووحدات الإدخال والإخراج عبر برامج التعريف المخصصة."},{"num":21,"qEn":"Which OS function manages users, passwords, and permissions?","qAr":"أي وظيفة من وظائف نظام التشغيل تدير حسابات المستخدمين وكلمات المرور وتصاريح الأمان؟","optionsEn":["Networking","Security and user management","File compression","CPU translation"],"optionsAr":["الشبكات","الأمان وإدارة المستخدمين (Security and user management)","ضغط الملفات","ترجمة المعالج"],"ans":1,"expEn":"Security management handles authentication (passwords, biometrics), authorization, user account control, and access permissions.","expAr":"إدارة الأمان والمستخدمين تتولى تسجيل الدخول، حماية الحسابات بكلمات السر، ومنع الوصول غير المصرح به للملفات الحساسة."},{"num":22,"qEn":"When a stored program begins running, it becomes a:","qAr":"عندما يبدأ برنامج مخزن في التنفيذ ويتم تحميله في الذاكرة، فإنه يُسمى في نظام التشغيل:","optionsEn":["Driver","Process","Folder","Utility"],"optionsAr":["تعريف جهاز (Driver)","عملية قيد التنفيذ (Process)","مجلد (Folder)","أداة صيانة (Utility)"],"ans":1,"expEn":"A process is a program in execution, consisting of program code, current activity, registers, and memory space allocated by the OS.","expAr":"العملية (Process) هي برنامج قيد التشغيل في الذاكرة، يخصص له المعالج موارد ووقت للتنفيذ."},{"num":23,"qEn":"What does multitasking allow?","qAr":"ما الذي تُتيحه خاصية تعدد المهام (Multitasking) في نظام التشغيل؟","optionsEn":["Only one program to run at a time","Several programs to appear to run at the same time","The CPU to stop working","Storage to replace RAM permanently"],"optionsAr":["تشغيل برنامج واحد فقط في كل مرة","تشغيل عدة برامج في وقت متزامن والانتقال السريع بينها بسلاسة","توقف المعالج عن العمل","استبدال التخزين بالرام نهائياً"],"ans":1,"expEn":"Multitasking allows the operating system to rapidly switch CPU execution between multiple active processes, giving the user the illusion of simultaneous execution.","expAr":"تعدد المهام يتيح للمعالج التبديل فائق السرعة بين البرامج المفتوحة بحيث تبدو للمستخدم كأنها تعمل في نفس اللحظة معاً."},{"num":24,"qEn":"What is CPU scheduling?","qAr":"ما هو مفهوم جدولة المعالج (CPU Scheduling)؟","optionsEn":["Choosing which file extension to use","The OS deciding which process gets CPU time and for how long","Installing an operating system","Managing only printers"],"optionsAr":["اختيار امتدادات الملفات المناسبة","قرار نظام التشغيل بتحديد أي العمليات تحظى بوقت المعالج ولكم من الوقت (Time Slicing)","عملية تثبيت نظام التشغيل على القرص","إدارة الطابعات فقط"],"ans":1,"expEn":"CPU scheduling determines the order and duration in which waiting processes are assigned CPU processing execution time.","expAr":"جدولة المعالج هي الآلية التي يحدد بها نظام التشغيل أي برنامج يحصل على دور المعالجة والمدة الممنوحة له."},{"num":25,"qEn":"What is the main goal of CPU scheduling?","qAr":"ما هو الهدف الأساسي من عملية جدولة المعالج (CPU Scheduling)؟","optionsEn":["Use the processor efficiently while keeping the computer responsive","Use all RAM permanently","Reduce storage capacity","Stop multitasking"],"optionsAr":["استغلال طاقة المعالج بأعلى كفاءة مع الحفاظ على استجابة وسرعة الجهاز للمستخدم","استهلاك الرام بالكامل دائماً","تقليل سعة التخزين","إيقاف خاصية تعدد المهام"],"ans":0,"expEn":"The primary objectives of CPU scheduling are maximizing CPU utilization and throughput while minimizing latency and response time.","expAr":"الهدف هو تحقيق أقصى استفادة من قدرات المعالج دون أن يشعر المستخدم بأي تأخير أو تجمد في النظام."},{"num":26,"qEn":"What does the operating system do during memory management?","qAr":"ما هي المهام التي يضطلع بها نظام التشغيل أثناء إدارة الذاكرة (Memory Management)؟","optionsEn":["Allocates memory to programs","Tracks used RAM","Releases memory when programs close","All of the above"],"optionsAr":["تخصيص مساحات الذاكرة للبرامج عند فتحها","تتبع المساحات المشغولة والشاغرة في الرام بدقة","تحرير وإفراغ مساحات الذاكرة عند إغلاق البرامج","جميع ما سبق"],"ans":3,"expEn":"Memory management covers dynamic allocation, bounds protection, address translation, and garbage reclamation when tasks exit.","expAr":"تشمل إدارة الذاكرة حجز المواقع للبرامج، وحمايتها من التداخل، ومراقبة الاستهلاك، وإعادة تدوير المساحات بعد انتهاء المهام."},{"num":27,"qEn":"If physical RAM becomes limited, the operating system may use part of storage as:","qAr":"عندما توشك ذاكرة الرام الفعلية على النفاد والامتلاء، قد يلجأ نظام التشغيل لاستخدام جزء من القرص كـ:","optionsEn":["Cache memory","Virtual memory","VRAM","Firmware"],"optionsAr":["ذاكرة مخبأة (Cache)","ذاكرة افتراضية (Virtual Memory / Paging File)","ذاكرة كارت الشاشة (VRAM)","البرمجيات الثابتة (Firmware)"],"ans":1,"expEn":"Virtual memory uses secondary storage as an overflow buffer (paging file or swap space) to simulate additional RAM.","expAr":"الذاكرة الافتراضية (Virtual Memory) تستخدم جزءاً من مساحة القرص كامتداد مؤقت للرام لتفادي انهيار البرامج عند امتلاء الذاكرة."},{"num":28,"qEn":"Compared with physical RAM, virtual memory is generally:","qAr":"بالمقارنة مع ذاكرة الرام الفعلية، فإن الذاكرة الافتراضية (Virtual Memory) تكون عموماً:","optionsEn":["Faster","Slower","Exactly the same speed","Not related to storage"],"optionsAr":["أسرع بكثير","أبطأ بكثير (Slower)","بنفس السرعة تماماً","لا علاقة لها بالتخزين"],"ans":1,"expEn":"Storage bus transfer rates and latency (even on NVMe SSDs) are orders of magnitude slower than direct RAM electrical memory buses.","expAr":"الذاكرة الافتراضية أبطأ بكثير من الرام لأن سرعة التخزين والقرص أقل بكثير من سرعة نقل شرائح الرام المباشرة."},{"num":29,"qEn":"Which of the following may be managed by the operating system's file management function?","qAr":"أي من العناصر التالية يخضع لإدارة وظيفة إدارة الملفات في نظام التشغيل؟","optionsEn":["File names","File extensions","Access permissions","All of the above"],"optionsAr":["أسماء الملفات (File names)","امتدادات الملفات (File extensions)","صلاحيات القراءة والكتابة (Access permissions)","جميع ما سبق"],"ans":3,"expEn":"File systems regulate naming conventions, file extension associations, directory nesting, file attributes, and read/write security permissions.","expAr":"تتحكم إدارة الملفات في تسمية الملفات، تحديد نوعها عبر الامتداد، وتحديد من يحق له فتحها أو تعديلها."},{"num":30,"qEn":"What defines how files are organized and stored?","qAr":"ما هو الهيكل البرمجي الذي يحدد كيفية تنظيم وتخزين واسترجاع الملفات على وسائط التخزين؟","optionsEn":["A file system","A device driver","A compiler","A GUI"],"optionsAr":["نظام الملفات (File System مثل NTFS أو FAT32 أو ext4)","تعريف الجهاز","المترجم (Compiler)","الواجهة الرسومية (GUI)"],"ans":0,"expEn":"A file system (NTFS, FAT32, APFS, ext4) controls how data is indexed, retrieved, and physically organized on storage drives.","expAr":"نظام الملفات (File System) هو المعيار الذي يحدد طريقة ترتيب البيانات والقطاعات على القرص لتمكين النظام من قراءتها."},{"num":31,"qEn":"How do most hardware devices communicate with the operating system?","qAr":"كيف تتواصل معظم أجهزة العتاد الملحقة مع نظام التشغيل؟","optionsEn":["Through device drivers","Through word processors","Through spreadsheets","Through compilers only"],"optionsAr":["من خلال برامج تعريف الأجهزة (Device Drivers)","من خلال برامج معالجة الكلمات","من خلال جداول البيانات","من خلال المترجمات فقط"],"ans":0,"expEn":"Hardware components and peripherals communicate through specialized software modules called device drivers.","expAr":"تعريف الجهاز (Device Driver) يعمل كمترجم فوري بين لغة العتاد الكهربائية وبين نظام التشغيل."},{"num":32,"qEn":"A device driver is:","qAr":"تعريف الجهاز (Device Driver) هو عبارة عن:","optionsEn":["Application software for editing documents","System software that allows the OS to communicate with a specific hardware device","A type of cloud application","A programming language"],"optionsAr":["برنامج تطبيقي لتحرير المستندات","برنامج نظام يتيح لنظام التشغيل التواصل والتحكم في جهاز عتاد مادي محدد","تطبيق سحابي عبر الإنترنت","لغة من لغات البرمجة"],"ans":1,"expEn":"A device driver is low-level system software that translates generic OS commands into hardware-specific signals.","expAr":"برنامج التعريف هو برنامج نظام متخصص يترجم أوامر النظام العامة إلى أوامر تفهمها القطعة المادية (كالطابعة أو الشاشة)."},{"num":33,"qEn":"Which of the following is an example of a device driver?","qAr":"أي مما يلي يمثل نموذجاً لبرنامج تعريف جهاز (Device Driver)؟","optionsEn":["Printer driver","Microsoft Word","Google Docs","Presentation file"],"optionsAr":["برنامج تعريف الطابعة (Printer driver)","مايكروسوفت وورد","جوجل دوكس","ملف عرض تقديمي"],"ans":0,"expEn":"A printer driver enables the OS and software to send print commands and rasterized graphics to a specific printer model.","expAr":"تعريف الطابعة هو البرنامج الذي يُمكّن نظام التشغيل من إرسال الأوراق والبيانات إلى الطابعة بالطريقة التي تفهمها."},{"num":34,"qEn":"The process that occurs when a computer starts and loads the operating system is called:","qAr":"العملية التي تحدث عند تشغيل الحاسوب وتحميل نظام التشغيل من القرص إلى الرام تُسمى:","optionsEn":["Compiling","Booting","Compressing","Scheduling"],"optionsAr":["الترجمة البرمجية (Compiling)","الإقلاع وبدء التشغيل (Booting)","ضغط الملفات (Compressing)","الجدولة (Scheduling)"],"ans":1,"expEn":"Booting (bootstrapping) is the initialization process where the UEFI/BIOS initializes hardware and loads the OS kernel into RAM.","expAr":"الإقلاع (Booting) هو مرحلة تشغيل الحاسوب، حيث يقوم برنامج BIOS/UEFI بفحص العتاد وتحميل نواة نظام التشغيل في الذاكرة."},{"num":35,"qEn":"Which OS type is designed for smartphones and tablets?","qAr":"أي نوع من أنظمة التشغيل مصمم خصيصاً للهواتف الذكية والأجهزة اللوحية؟","optionsEn":["Desktop OS","Server OS","Mobile OS","Real-time OS only"],"optionsAr":["أنظمة سطح المكتب (Desktop OS)","أنظمة الخوادم (Server OS)","أنظمة تشغيل الهواتف المحمولة (Mobile OS مثل Android و iOS)","أنظمة الزمن الحقيقي فقط"],"ans":2,"expEn":"Mobile OS platforms (Android, iOS) are optimized for touchscreens, mobile connectivity, sensors, and power efficiency.","expAr":"أنظمة الهواتف المحمولة مصممة لتلائم شاشات اللمس، وإدارة البطارية، والاتصال الخلوي وحساسات الحركة."},{"num":36,"qEn":"Which OS type is used inside specialized devices such as smart TVs, routers, cars, and IoT devices?","qAr":"أي نوع من أنظمة التشغيل يُستخدم داخل الأجهزة المتخصصة مثل الشاشات الذكية، أجهزة الراوتر، والسيارات الذكية؟","optionsEn":["Embedded OS","Desktop OS","Server OS","General-purpose application software"],"optionsAr":["نظام التشغيل المدمج / المضمن (Embedded OS)","نظام سطح المكتب","نظام الخوادم","برمجيات التطبيقات العامة"],"ans":0,"expEn":"An embedded operating system is a dedicated, compact OS embedded into specialized hardware appliances and IoT devices.","expAr":"نظام التشغيل المدمج (Embedded OS) هو نظام مصغر وخفيف مبرمج لأداء وظيفة محددة داخل جهاز معين كالسيارات والغسالات الذكية والراوتر."},{"num":37,"qEn":"A real-time operating system is designed to:","qAr":"نظام تشغيل الوقت الحقيقي (Real-Time OS / RTOS) صُمم أساساً من أجل:","optionsEn":["Respond within strict timing requirements","Run only word processors","Replace all device drivers","Provide cloud storage only"],"optionsAr":["الاستجابة الفورية للأحداث والعمليات وفق محددات زمنية صارمة وفورية (Strict Timing)","تشغيل برامج كتابة النصوص فقط","الاستغناء عن كافة التعريفات","توفير مساحات تخزين سحابية فقط"],"ans":0,"expEn":"Real-time operating systems (RTOS) guarantee predictable and deterministically bounded response times, crucial in aviation, medical equipment, and automotive braking.","expAr":"أنظمة الوقت الحقيقي تضمن معالجة البيانات دون أي تأخير زمني مسموح، وتُستخدم في أجهزة الطيران، الأجهزة الطبية، ومكابح السيارات (ABS)."},{"num":38,"qEn":"Which interface uses windows, icons, menus, buttons, and a pointer?","qAr":"أي نوع من واجهات المستخدم يعتمد على النوافذ والأيقونات والقوائم والأزرار ومؤشر الفأرة؟","optionsEn":["CLI","GUI","API","Compiler"],"optionsAr":["واجهة السطر البرمجي (CLI)","واجهة المستخدم الرسومية (GUI - Graphical User Interface)","واجهة برمجة التطبيقات (API)","المترجم"],"ans":1,"expEn":"A Graphical User Interface (GUI) uses visual components (WIMP: Windows, Icons, Menus, Pointer) to make interaction intuitive.","expAr":"الواجهة الرسومية (GUI) هي واجهة بصرية ملونة تعتمد على الأيقونات والفأرة والنوافذ لتسهيل التفاعل دون الحاجة لحفظ أوامر."},{"num":39,"qEn":"In a command-line interface (CLI), users primarily:","qAr":"في واجهة السطر البرمجي (CLI - Command Line Interface)، يتعامل المستخدم أساساً من خلال:","optionsEn":["Click icons only","Type commands using text","Use only touch gestures","Work without an operating system"],"optionsAr":["الضغط على الأيقونات بالماوس فقط","كتابة الأوامر والتعليمات النصية عبر لوحة المفاتيح","استخدام إيماءات اللمس فقط","العمل دون وجود نظام تشغيل"],"ans":1,"expEn":"In a Command Line Interface (CLI), the user interacts by typing textual commands into a terminal shell (like bash or PowerShell).","expAr":"واجهة الأوامر النصية تعتمد على إدخال أوامر نصية مباشرة من لوحة المفاتيح في شاشة سوداء أو سطر أوامر."},{"num":40,"qEn":"What is the purpose of utility software?","qAr":"ما هو الغرض من برمجيات الخدمات والصيانة (Utility Software)؟","optionsEn":["Maintain, protect, analyze, and optimize a computer system","Replace computer hardware","Develop only games","Store data without software"],"optionsAr":["صيانة النظام وحمايته وتحليله وتحسين كفاءة أدائه وإدارة ملفاته","استبدال العتاد المادي للحاسوب","تطوير ألعاب الفيديو فقط","حفظ البيانات بدون الحاجة لبرامج"],"ans":0,"expEn":"Utility software helps manage, maintain, tune, and protect computer resources (antivirus, disk cleanup, defragmenters, compression).","expAr":"برمجيات الصيانة والأدوات المساعدة وظيفتها دعم وصيانة النظام وفحص الأقراص وتنظيفها وحمايتها من الفيروسات."},{"num":41,"qEn":"Which utility creates copies of important files?","qAr":"أي من البرمجيات المساعدة التالية تختص بإنشاء نسخ احتياطية للملفات المهمة لحمايتها من الضياع؟","optionsEn":["Antivirus software","Backup software","Compression software","System monitor"],"optionsAr":["مضاد الفيروسات (Antivirus)","برامج النسخ الاحتياطي (Backup software)","برامج الضغط (Compression)","مراقب النظام"],"ans":1,"expEn":"Backup software duplicates critical files and system images to external or cloud locations for disaster recovery.","expAr":"برامج النسخ الاحتياطي (Backup) تنسخ الملفات إلى وسائط أخرى لاسترجاعها في حال تلف القرص أو حدوث عطل."},{"num":42,"qEn":"Which utility reduces file size?","qAr":"أي نوع من البرمجيات المساعدة التالية يتولى تقليص حجم الملفات لتوفير مساحة التخزين؟","optionsEn":["Compression software","Backup software","Recovery software","Device driver"],"optionsAr":["برمجيات ضغط الملفات (Compression software مثل ZIP و RAR)","برامج النسخ الاحتياطي","برامج استعادة الملفات","تعريف الجهاز"],"ans":0,"expEn":"File compression tools (like ZIP, 7z) use encoding algorithms to compress data, reducing storage footprints and bandwidth use.","expAr":"برامج الضغط تقلل حجم الملفات عبر خوارزميات إزالة التكرار، لتسهيل إرسالها وتوفير مساحة القرص."},{"num":43,"qEn":"Why are programming language translators needed?","qAr":"لماذا تبرز الحاجة الملحة لوجود مترجمات لغات البرمجة (Translators)؟","optionsEn":["Processors execute machine language, while programmers often use high-level or assembly languages","CPUs cannot process any instructions","Programs are always written in machine code","They increase monitor resolution"],"optionsAr":["لأن المعالجات لا تفهم وتنفذ سوى لغة الآلة الثنائية (0 و 1)، بينما يكتب المبرمجون بلغات عالية المستوى قريبة للبشر","لأن المعالج عاجز عن معالجة التعليمات","لأن البرامج تُكتب دوماً بلغة الآلة مباشرة","لأنها ترفع دقة شاشة العرض"],"ans":0,"expEn":"Computers only execute native binary machine code (0s and 1s); translators bridge human-readable programming syntax into executable processor instructions.","expAr":"الحاسوب يفهم الإشارات الكهربائية الثنائية فقط؛ لذا نحتاج للمترجم لتحويل الكود المكتوب بلغة مفهومة للبشر إلى لغة الآلة."},{"num":44,"qEn":"Which translator converts a high-level program into executable or lower-level form?","qAr":"أي نوع من المترجمات يترجم كامل البرنامج عالي المستوى دفعة واحدة إلى ملف تنفيذي للآلة؟","optionsEn":["Compiler","Assembler","Device driver","Utility"],"optionsAr":["المترجم الشامل (Compiler)","المجمع (Assembler)","تعريف الجهاز","أداة صيانة"],"ans":0,"expEn":"A compiler translates the entire high-level source code into machine/intermediate code all at once before execution.","expAr":"المترجم (Compiler) يقرأ ويترجم البرنامج بأكمله دفعة واحدة ويُنتج ملفاً تنفيذياً جاهزاً (مثل C++ و Java)."},{"num":45,"qEn":"Which translator processes instructions during program execution?","qAr":"أي نوع من المترجمات يقرأ ويترجم وينفذ تعليمات الكود سطراً بسطر أثناء التشغيل؟","optionsEn":["Compiler","Interpreter","Assembler","Backup utility"],"optionsAr":["المترجم الشامل (Compiler)","المفسر الفوري (Interpreter)","المجمع (Assembler)","أداة النسخ الاحتياطي"],"ans":1,"expEn":"An interpreter reads and executes source code line-by-line in real-time (e.g., Python, JavaScript).","expAr":"المفسر (Interpreter) يترجم الكود وينفذه سطراً بسطر في وقت التشغيل، ويتوقف عند أول خطأ يواجهه."},{"num":46,"qEn":"What does an assembler convert?","qAr":"ما الذي يقوم المجمع (Assembler) بتحويله وترجمته تحديداً؟","optionsEn":["Machine code into English","Assembly language into machine code","High-level language into images","Files into folders"],"optionsAr":["لغة الآلة إلى لغة إنجليزية","لغة التجميع الرمزية (Assembly Language) إلى لغة الآلة الثنائية (Machine Code)","اللغات عالية المستوى إلى صور","الملفات إلى مجلدات"],"ans":1,"expEn":"An assembler translates mnemonic assembly language assembly instructions (e.g., MOV, ADD) into raw binary machine code.","expAr":"المجمع يترجم شفرات لغة التجميع الرمزية (مثل ADD و MOV) إلى لغة الآلة المكونة من أصفار وآحاد."},{"num":47,"qEn":"Which statement describes general-purpose software?","qAr":"أي من العبارات التالية تصف البرمجيات العامة الأغراض (General-Purpose Software)؟","optionsEn":["It is developed for one specific organization only","It is designed for many different users and organizations","It only manages hardware","It is always open source"],"optionsAr":["مخصصة لمنظمة أو شركة واحدة فقط ولا تناسب غيرها","مصممة لتخدم فئات واسعة ومتنوعة من المستخدمين والمؤسسات (مثل برامج الأوفيس والمتصفحات)","تدير العتاد فقط دون برامج أخرى","دائماً ما تكون مفتوحة المصدر مجاناً"],"ans":1,"expEn":"General-purpose software (e.g., spreadsheets, browsers, graphic editors) meets broad, universal needs across millions of users.","expAr":"البرمجيات عامة الأغراض صُممت لتلبي احتياجات عامة وشائعة لجمهور واسع من المستخدمين والمؤسسات."},{"num":48,"qEn":"Which is an example of custom software from the lecture?","qAr":"أي مما يلي يُعد نموذجاً للبرمجيات المصممة خصيصاً (Custom Software) المذكورة في المحاضرة؟","optionsEn":["University registration system","Generic web browser","Microsoft Word","Photoshop"],"optionsAr":["نظام التسجيل والجداول الخاص بالجامعة (University registration system)","متصفح ويب عام","برنامج مايكروسوفت وورد","برنامج فوتوشوب"],"ans":0,"expEn":"Custom (bespoke) software is engineered specifically to cater to one organization's unique operational workflows (like a university portal).","expAr":"البرمجيات المخصصة (Custom Software) تُبنى خصيصاً لتلبية متطلبات جهة واحدة معينة كنظام تسجيل الطلاب بجامعة معينة."},{"num":49,"qEn":"Which application delivery model is accessed through a web browser?","qAr":"أي نموذج من نماذج تشغيل التطبيقات يتم الوصول إليه واستخدامه مباشرة عبر متصفح الويب؟","optionsEn":["Desktop application","Mobile application","Web application","Device driver"],"optionsAr":["تطبيقات سطح المكتب المستقلة","تطبيقات الهاتف المحمول","تطبيقات الويب (Web application)","تعريف الأجهزة"],"ans":2,"expEn":"Web applications run on remote web servers and are accessed on the client side via any standard web browser without local installation.","expAr":"تطبيقات الويب تعمل على خوادم الإنترنت ويستخدمها العميل مباشرة عبر المتصفح دون الحاجة لتثبيتها محلياً."},{"num":50,"qEn":"Which statement about software selection is most appropriate?","qAr":"أي العبارات التالية هي الأصح والأكثر شمولاً عند اتخاذ قرار اختيار البرمجيات المناسبة لمؤسسة أو فرد؟","optionsEn":["Choose software based only on price","Consider compatibility, requirements, security, licensing, usability, support, and privacy","Ignore system requirements","Always choose subscription software"],"optionsAr":["اختيار البرمجيات بناءً على عامل السعر وحده فقط","مراعاة التوافق، المتطلبات، الأمان، التراخيص، سهولة الاستخدام، الدعم الفني، وحماية الخصوصية","تجاهل متطلبات تشغيل النظام والعتاد","اختيار البرمجيات القائمة على الاشتراكات الشهرية دائماً"],"ans":1,"expEn":"A thorough software evaluation assesses functional requirements, hardware compatibility, total cost of ownership, vendor support, security posture, and licensing terms.","expAr":"القرار الاحترافي لاختيار البرمجيات يتطلب دراسة متأنية لمدى توافقه مع الأجهزة، أمانه، شروط ترخيصه، وسهولة دعمه وصيانته."}],"LEC2_WRITTEN":[{"num":51,"qEn":"Explain the major functions of an Operating System.","qAr":"اشرح الوظائف والمهام الرئيسية السبع لنظام التشغيل (Operating System).","answerEn":"\n      <strong>The 7 Major Functions of an Operating System:</strong>\n      <ol style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>Processor Management (CPU Scheduling):</strong> Controls how processor time is allocated between competing processes, managing multitasking and threads.</li>\n        <li><strong>Memory Management:</strong> Tracks every byte in RAM, allocates memory to programs, ensures memory protection between apps, and handles virtual memory.</li>\n        <li><strong>File Management:</strong> Organizes data into hierarchical directories/folders, handles file naming, file extensions, and security access permissions.</li>\n        <li><strong>Device Management:</strong> Coordinates communication with input, output, and storage hardware peripherals via device drivers.</li>\n        <li><strong>Security and User Management:</strong> Controls user accounts, authentication (passwords/biometrics), access permissions, and protects against unauthorized access.</li>\n        <li><strong>User Interface (UI):</strong> Allows humans to interact with the computer using a Graphical User Interface (GUI) or Command-Line Interface (CLI).</li>\n        <li><strong>Networking Management:</strong> Coordinates network protocols, socket connections, file sharing, and remote access.</li>\n      </ol>\n    ","answerAr":"\n      <strong>الوظائف السبع الأساسية لنظام التشغيل (Operating System Functions):</strong>\n      <ol style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>إدارة المعالج (Processor Management):</strong> جدولة العمليات وتوزيع وقت المعالج بين البرامج المختلفة وتنسيق تعدد المهام (Multitasking).</li>\n        <li><strong>إدارة الذاكرة (Memory Management):</strong> تتبع الرام، وحجز مساحات للبرامج عند تشغيلها، وحمايتها، وإدارتها عند استخدام الذاكرة الافتراضية.</li>\n        <li><strong>إدارة الملفات (File Management):</strong> تنظيم حفظ الملفات والمجلدات وتسميتها وتحديد امتداداتها وصلاحيات القراءة والكتابة.</li>\n        <li><strong>إدارة الأجهزة والملحقات (Device Management):</strong> تنظيم الاتصال بوحدات الإدخال والإخراج والتخزين عبر برامج التعريف (Drivers).</li>\n        <li><strong>إدارة الأمان والمستخدمين (Security & User Management):</strong> إدارة حسابات المستخدمين وكلمات المرور وتحديد الصلاحيات لمنع الاختراق.</li>\n        <li><strong>واجهة المستخدم (User Interface):</strong> تمكين المستخدم من التفاعل مع النظام إما عبر الواجهة الرسومية (GUI) أو الأوامر النصية (CLI).</li>\n        <li><strong>إدارة الشبكات (Networking):</strong> إدارة الاتصال بالشبكات المحلية والإنترنت وبروتوكولات نقل الملفات ومشاركة الموارد.</li>\n      </ol>\n    "},{"num":52,"qEn":"Compare a compiler, interpreter, and assembler.","qAr":"قارن بين المترجم (Compiler)، المفسر (Interpreter)، والمجمع (Assembler).","answerEn":"\n      <strong>Comparative Analysis of Language Translators:</strong>\n      <table style=\"width:100%;border-collapse:collapse;margin-top:8px;font-size:0.88rem;\">\n        <tr style=\"background:rgba(56,189,248,0.15);\">\n          <th style=\"padding:6px;border:1px solid var(--border);\">Feature</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">Compiler</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">Interpreter</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">Assembler</th>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>Input Language</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">High-Level (C, C++, Java)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">High-Level (Python, JS)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Low-Level (Assembly)</td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>Translation Method</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Translates entire program at once</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Translates line-by-line while running</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Translates mnemonics to binary</td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>Execution Speed</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Very Fast (pre-compiled machine code)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Slower (translated during execution)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Fastest (direct 1-to-1 machine map)</td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>Output File</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Generates standalone executable (.exe)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">No independent executable generated</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Generates object machine code (.obj)</td>\n        </tr>\n      </table>\n    ","answerAr":"\n      <strong>مقارنة علمية دقيقة بين المترجم، المفسر، والمجمع:</strong>\n      <table style=\"width:100%;border-collapse:collapse;margin-top:8px;font-size:0.88rem;\">\n        <tr style=\"background:rgba(56,189,248,0.15);\">\n          <th style=\"padding:6px;border:1px solid var(--border);\">وجه المقارنة</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">المترجم (Compiler)</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">المفسر (Interpreter)</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">المجمع (Assembler)</th>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>لغة الإدخال</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">لغات عالية المستوى (C++, C, Java)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">لغات عالية المستوى (Python, JavaScript)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">لغة التجميع منخفضة المستوى (Assembly)</td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>طريقة الترجمة</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">يترجم كامل البرنامج دفعة واحدة مسبقاً</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">يترجم وينفذ سطراً بسطر أثناء التشغيل</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">يحول الأوامر الرمزية مباشرة لثنائي</td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>سرعة التنفيذ</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">سريعة جداً (كود آلة جاهز)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">أبطأ (بسبب الترجمة الفورية المتكررة)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">فائقة السرعة وقريبة للعتاد</td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><strong>الملف الناتج</strong></td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">يُنتج ملفاً تنفيذياً مستقلاً (.exe)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">لا ينتج ملف تنفيذي مستقل</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">ينتج ملف كود آلة كائني (.obj)</td>\n        </tr>\n      </table>\n    "},{"num":53,"qEn":"Differentiate between system software and application software and give examples of each.","qAr":"فرّق بين برمجيات النظام (System Software) والبرمجيات التطبيقية (Application Software) مع ذكر أمثلة على كل نوع.","answerEn":"\n      <strong>System Software vs Application Software:</strong>\n      <ul style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>System Software:</strong>\n          <br>• <em>Purpose:</em> Manages and controls computer hardware and internal operations, providing an execution platform for applications.\n          <br>• <em>Interaction:</em> Works primarily in the background without requiring continuous direct user intervention.\n          <br>• <em>Examples:</em> Operating Systems (Windows, Linux, macOS), Device Drivers, Utility Tools (antivirus, disk defrag), and Translators (compilers, assemblers).\n        </li>\n        <li><strong>Application Software:</strong>\n          <br>• <em>Purpose:</em> Designed directly for end-users to perform specific productive, educational, or entertainment tasks.\n          <br>• <em>Interaction:</em> Direct interactive front-end interface where the user commands the workflow.\n          <br>• <em>Examples:</em> Word processors (MS Word), Web browsers (Chrome, Edge), Graphics editors (Photoshop), Database software, and Video players.\n        </li>\n      </ul>\n    ","answerAr":"\n      <strong>الفرق بين برمجيات النظام والبرمجيات التطبيقية:</strong>\n      <ul style=\"margin-top:8px;line-height:1.7;\">\n        <li><strong>برمجيات النظام (System Software):</strong>\n          <br>• <em>الهدف:</em> إدارة وتشغيل العتاد المادي والعمليات الداخلية وتوفير بيئة عمل تشغيلية للتطبيقات.\n          <br>• <em>طبيعة العمل:</em> تعمل أساساً في الخلفية لتنظيم الموارد وحمايتها.\n          <br>• <em>أمثلة:</em> أنظمة التشغيل (Windows, Linux), برامج تعريف القطع (Drivers), أدوات الصيانة ومكافحة الفيروسات, ومترجمات اللغات.\n        </li>\n        <li><strong>البرمجيات التطبيقية (Application Software):</strong>\n          <br>• <em>الهدف:</em> موجهة للمستخدم لمساعدته في أداء أعمال ومهام محددة (كتابة، تصفح، تصميم، ألعاب).\n          <br>• <em>طبيعة العمل:</em> يتفاعل معها المستخدم مباشرة من خلال واجهة المستخدم.\n          <br>• <em>أمثلة:</em> برامج معالجة الكلمات (Word), متصفحات الإنترنت (Chrome), برامج الجرافيك (Photoshop), وقواعد البيانات.\n        </li>\n      </ul>\n    "}]};
    const LEC4_DATA = {"LEC4_COMPLETE":[{"num":1,"qEn":"__________ is the language that powers our world.","qAr":"__________ هي اللغة التي تدير وتحرك عالمنا الحديث.","expected":"Programming","alternatives":["code","programming language"],"optionsEn":["Programming","Hardware","Electricity","Internet"],"optionsAr":["البرمجة (Programming)","العتاد المادي","الكهرباء","الإنترنت"],"ans":0,"expEn":"Programming powers phones, robots, banks, and smart systems worldwide.","expAr":"البرمجة هي اللغة المحركة للتقنيات والأنظمة الذكية والمصارف والسيارات في عالمنا."},{"num":2,"qEn":"It runs your __________, controls robots, manages banks, and even drives cars.","qAr":"إنها تُشغل هاتفك الـ __________، وتتحكم بالروبوتات، وتدير البنوك وحتى تقود السيارات.","expected":"phone","alternatives":["phones","computer","devices"],"optionsEn":["phone","desk","engine","paper"],"optionsAr":["الهاتف المحمول (phone)","المكتب","المحرك الميكانيكي","الأوراق"],"ans":0,"expEn":"Smartphones and handheld devices run on intricate software and applications.","expAr":"تدير البرمجة الهواتف الذكية وكافة الأجهزة الرقمية الحديثة."},{"num":3,"qEn":"Behind every smart system, there is __________.","qAr":"وراء كل نظام ذكي، توجد فكرة بسيطة مكتوبة في صورة __________.","expected":"code","alternatives":["a simple idea written as code","simple idea written as code"],"optionsEn":["a simple idea written as code","magic","human feelings","accidental luck"],"optionsAr":["فكرة بسيطة مكتوبة ككود (a simple idea written as code)","سحر","مشاعر إنسانية","صدفة بحتة"],"ans":0,"expEn":"All complex smart algorithms stem from clear, logical instructions encoded in software.","expAr":"كل نظام ذكي في جوهره عبارة عن فكرة منطقية بسيطة صيغت بدقة في صورة شفرة برمجية."},{"num":4,"qEn":"Programming gives the computer a set of __________.","qAr":"البرمجة تمنح الحاسوب مجموعة من الـ __________ لتنفيذ مهمة محددة.","expected":"instructions","alternatives":["commands","directions"],"optionsEn":["instructions","emotions","guesses","hard drives"],"optionsAr":["التعليمات والأوامر (instructions)","المشاعر","التخمينات","الأقراص الصلبة"],"ans":0,"expEn":"Programming is precisely defined as providing step-by-step instructions for the computer to execute.","expAr":"البرمجة هي إعطاء الحاسوب أوامر وتعليمات متسلسلة ودقيقة ليتبعها."},{"num":5,"qEn":"The computer follows the __________ we give it.","qAr":"الحاسوب ينفذ ويتبع بالضبط الـ __________ التي نعطيها له، حتى لو كانت خاطئة.","expected":"instructions","alternatives":["code","commands"],"optionsEn":["instructions","feelings","dreams","unspoken wishes"],"optionsAr":["التعليمات التي نعطيها له (instructions)","الأحاسيس","الأحلام","الرغبات غير المعلنة"],"ans":0,"expEn":"Computers follow logical instructions literally, without independent discernment.","expAr":"ينفذ الحاسوب الأوامر المعطاة له بحرفية تامة دون تخمين أو اجتهاد شخصي."},{"num":6,"qEn":"We tell the computer what to do using __________.","qAr":"نخبر الحاسوب بما يجب عليه فعله باستخدام __________.","expected":"programming languages","alternatives":["code","programming language"],"optionsEn":["programming languages","talking voice","hand gestures","mind reading"],"optionsAr":["لغات البرمجة (programming languages)","الصوت البشري العادي","إشارات اليد","قراءة الأفكار"],"ans":0,"expEn":"Programming languages (Python, C++, Java) serve as the communication medium between humans and computers.","expAr":"لغات البرمجة هي وسيلة التفاهم والتخاطب بين الإنسان والآلة."},{"num":7,"qEn":"Programming helps us turn ideas into __________.","qAr":"تساعدنا البرمجة في تحويل الأفكار النظرية إلى __________ وحلول رقمية واقعية.","expected":"actions","alternatives":["digital solutions","actions and solutions"],"optionsEn":["actions","hardware","guesses","physical cables"],"optionsAr":["أفعال وتطبيقات وحلول رقمية (actions / digital solutions)","عتاد مادي","تخمينات","أسلاك وتوصيلات"],"ans":0,"expEn":"Programming translates abstract problem-solving concepts into functional digital solutions.","expAr":"البرمجة تحول الأفكار والابتكارات إلى برامج وحلول رقمية تنفذ على أرض الواقع."},{"num":8,"qEn":"Computers understand special __________ called code.","qAr":"تفهم أجهزة الحاسوب تعليمات خاصة تُسمى الـ __________.","expected":"instructions","alternatives":["commands","language"],"optionsEn":["instructions","whispers","signals","emojis"],"optionsAr":["تعليمات (instructions)","همسات","إشارات لاسلكية","إيموجي"],"ans":0,"expEn":"Code comprises structured instructions encoded in machine or programming syntax.","expAr":"الكود هو الشفرة المكتوبة التي تترجم إلى أوامر قابلة للفهم والتنفيذ على الحاسوب."},{"num":9,"qEn":"If we give wrong instructions, the computer still __________ them.","qAr":"إذا أعطينا الحاسوب تعليمات خاطئة، فإن الحاسوب سيظل __________ كما هي.","expected":"follows","alternatives":["executes","runs"],"optionsEn":["follows","corrects","ignores","deletes"],"optionsAr":["ينفذها ويتبعها بحرفية (follows / executes)","يصححها تلقائياً","يتجاهلها تماماً","يحذفها فوراً"],"ans":0,"expEn":"Computers lack common sense; they faithfully execute erroneous logic (GIGO), leading to incorrect output.","expAr":"الحاسوب لا يمتلك عقلاً ليميز الخطأ المنطقي، فسينفذ الخطوات كما أُعطيت له مما ينتج أخطاء منطقية."},{"num":10,"qEn":"Programming is very __________ for our modern life.","qAr":"تُعد البرمجة أمراً فائق الـ __________ والضرورة لحياتنا الحديثة.","expected":"important","alternatives":["essential","crucial"],"optionsEn":["important","unnecessary","harmful","optional only for games"],"optionsAr":["الأهمية والضرورة (important / essential)","عديم الفائدة","ضار","اختياري للألعاب فقط"],"ans":0,"expEn":"Programming underpins modern infrastructure, commerce, medicine, education, and transport.","expAr":"البرمجة هي العمود الفقري لكافة قطاعات الحياة المعاصرة من طب وملاحة وبنوك وتواصل."}],"LEC4_TRUE_FALSE":[{"num":1,"qEn":"Programming is the language that powers our world.","qAr":"البرمجة هي اللغة التي تدير وتحرك عالمنا المعاصر.","ans":true,"expEn":"True. Software and code drive infrastructure, banking, medical systems, and technology across the globe.","expAr":"صواب (True). البرمجة تدير كافة الأجهزة الذكية والشبكات والمؤسسات الحيوية."},{"num":2,"qEn":"Computers can understand our talking voice directly without translation.","qAr":"تستطيع أجهزة الحاسوب فهم صوتنا البشري المحكي مباشرة بدون أي ترجمة أو معالجة.","ans":false,"expEn":"False. Human speech must be digitized, processed via natural language processing (NLP), and translated into binary machine code.","expAr":"خطأ (False). الحاسوب لا يفهم الصوت البشري مباشرة، بل يحتاج إلى تحويل الإشارة التناظرية لثنائية ومعالجتها بخوارزميات ذكاء اصطناعي."},{"num":3,"qEn":"Programming helps robots and cars work.","qAr":"تساعد البرمجة الروبوتات والسيارات الذكية على العمل وأداء مهامها.","ans":true,"expEn":"True. Embedded software and autonomous algorithms dictate robotic motion and vehicle control.","expAr":"صواب (True). البرمجيات المدمجة وأنظمة التحكم الذكية هي التي توجه حركة الروبوتات والسيارات."},{"num":4,"qEn":"Code is another word for instructions.","qAr":"شفرة الكود (Code) هي مرادف وتعبير آخر عن التعليمات والأوامر (Instructions).","ans":true,"expEn":"True. Code consists of the programmatic instructions given to a machine.","expAr":"صواب (True). الكود هو صياغة برمجية لمجموعة التعليمات الموجهة للحاسوب."},{"num":5,"qEn":"Computers can guess what we want.","qAr":"تستطيع أجهزة الحاسوب أن تخمن وتحزر ما نريده دون إعطائها أوامر صريحة.","ans":false,"expEn":"False. Computers have zero intuition; they only follow explicit logical rules and algorithms.","expAr":"خطأ (False). الحاسوب لا يُخمن ولا يفكر ذاتياً، بل ينفذ ما يُبرمج عليه فقط بحرفية."},{"num":6,"qEn":"We use programming to tell the computer what to do.","qAr":"نحن نستخدم البرمجة لإخبار وتوجيه الحاسوب بالمهام المطلوب تنفيذها.","ans":true,"expEn":"True. Programming is the primary method humans use to instruct and control computers.","expAr":"صواب (True). البرمجة هي الوسيلة المعتمدة لإعطاء التعليمات وحل المشكلات عبر الحاسوب."},{"num":7,"qEn":"A computer understands everything we say.","qAr":"يفهم الحاسوب كل شيء نقوله بطبيعته الإنسانية.","ans":false,"expEn":"False. Computers only understand structured binary instructions and defined syntaxes.","expAr":"خطأ (False). الحاسوب لا يفهم سوى لغة الآلة الثنائية والأوامر المحددة مسبقاً في برمجته."},{"num":8,"qEn":"If we give wrong steps, the computer makes mistakes too.","qAr":"إذا أعطينا الحاسوب خطوات خوارزمية خاطئة، فإنه سيقع في الخطأ ويُعطي نتائج خاطئة أيضاً.","ans":true,"expEn":"True (The GIGO principle). The computer faithfully executes flawed logic, producing incorrect results.","expAr":"صواب (True). وفق مبدأ GIGO، تطبيق خطوات خاطئة منطقياً ينتج مخرجات خاطئة بالضرورة."},{"num":9,"qEn":"Programming is used only in games.","qAr":"تُستخدم البرمجة في صناعة وتطوير ألعاب الفيديو فقط.","ans":false,"expEn":"False. Programming is utilized in medicine, space exploration, banking, aviation, science, and every modern domain.","expAr":"خطأ (False). البرمجة عصب كافة العلوم والصناعات من طب وفضاء وهندسة وبنوك واقتصاد."},{"num":10,"qEn":"Behind every smart system, there is code.","qAr":"خلف كل نظام تقني ذكي، توجد شفرة برمجية وأكواد محكمة الصنع.","ans":true,"expEn":"True. All artificial intelligence, automated machinery, and smart devices rely entirely on written code.","expAr":"صواب (True). الكود البرمجي هو المحرك الخفي لكافة الأنظمة والأجهزة الذكية."}],"LEC4_FLOWCHARTS":[{"num":1,"titleEn":"Variable Swapping & Arithmetic Trace","titleAr":"تتبع قيم المتغيرات والعمليات الحسابية المتتالية (Problem 1)","qEn":"What will be the output of the program (the printed values of A and B) after all the steps are executed?","qAr":"ما هي مخرجات البرنامج (القيم المطبوعة للمتغيرين A و B) بعد تنفيذ كافة خطوات خريطة التدفق؟","codeFlow":["Start","A = 10","B = 5","A = A - B","B = A + B","Print A, B","End"],"svgDiagram":"\n      <svg viewBox=\"0 0 320 380\" style=\"width:100%;max-width:320px;margin:auto;display:block;\">\n        <defs>\n          <marker id=\"arrow1\" markerWidth=\"10\" markerHeight=\"10\" refX=\"5\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L6,3 z\" fill=\"#38bdf8\" />\n          </marker>\n        </defs>\n        <!-- Start -->\n        <ellipse cx=\"160\" cy=\"30\" rx=\"55\" ry=\"18\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"35\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"12\" font-weight=\"bold\">Start</text>\n        <line x1=\"160\" y1=\"48\" x2=\"160\" y2=\"75\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow1)\"/>\n        <!-- A = 10 -->\n        <rect x=\"90\" y=\"75\" width=\"140\" height=\"32\" rx=\"4\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"13\" font-family=\"monospace\">A = 10</text>\n        <line x1=\"160\" y1=\"107\" x2=\"160\" y2=\"135\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow1)\"/>\n        <!-- B = 5 -->\n        <rect x=\"90\" y=\"135\" width=\"140\" height=\"32\" rx=\"4\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"13\" font-family=\"monospace\">B = 5</text>\n        <line x1=\"160\" y1=\"167\" x2=\"160\" y2=\"195\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow1)\"/>\n        <!-- A = A - B -->\n        <rect x=\"80\" y=\"195\" width=\"160\" height=\"32\" rx=\"4\" fill=\"rgba(245,158,11,0.15)\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"13\" font-family=\"monospace\">A = A - B</text>\n        <line x1=\"160\" y1=\"227\" x2=\"160\" y2=\"255\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow1)\"/>\n        <!-- B = A + B -->\n        <rect x=\"80\" y=\"255\" width=\"160\" height=\"32\" rx=\"4\" fill=\"rgba(245,158,11,0.15)\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"13\" font-family=\"monospace\">B = A + B</text>\n        <line x1=\"160\" y1=\"287\" x2=\"160\" y2=\"315\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow1)\"/>\n        <!-- Print A, B -->\n        <polygon points=\"100,315 240,315 220,345 80,345\" fill=\"rgba(168,85,247,0.2)\" stroke=\"#a855f7\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"334\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"12\" font-weight=\"bold\">Print A, B</text>\n        <line x1=\"160\" y1=\"345\" x2=\"160\" y2=\"365\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow1)\"/>\n        <!-- End -->\n        <ellipse cx=\"160\" cy=\"370\" rx=\"45\" ry=\"12\" fill=\"rgba(239,68,68,0.15)\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"374\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">End</text>\n      </svg>\n    ","traceTable":[{"step":"1. Initial assignment","A":"10","B":"-","note":"A receives value 10"},{"step":"2. Initial assignment","A":"10","B":"5","note":"B receives value 5"},{"step":"3. Calculation: A = A - B","A":"5","B":"5","note":"A becomes 10 - 5 = 5"},{"step":"4. Calculation: B = A + B","A":"5","B":"10","note":"B becomes 5 + 5 = 10"},{"step":"5. Output statement","A":"5","B":"10","note":"Prints: A = 5, B = 10"}],"expected":"A=5, B=10","choices":[{"label":"A = 5, B = 10","labelEn":"A = 5, B = 10","correct":true},{"label":"A = 10, B = 5","labelEn":"A = 10, B = 5","correct":false},{"label":"A = 5, B = 5","labelEn":"A = 5, B = 5","correct":false},{"label":"A = 15, B = 10","labelEn":"A = 15, B = 10","correct":false}],"explanationEn":"Step 1: A = 10. Step 2: B = 5. Step 3: A = 10 - 5 = 5. Step 4: B = 5 + 5 = 10. Final output is A = 5, B = 10 (this is a variable swap without a temporary variable!).","explanationAr":"الخطوة 1: قيمة A تساوي 10. الخطوة 2: قيمة B تساوي 5. الخطوة 3: تصبح A = 10 - 5 = 5. الخطوة 4: تصبح B = 5 + 5 = 10. الناتج المطبوع هو: A = 5 و B = 10 (هذه خوارزمية تبديل قيمتي متغيرين دون استخدام متغير ثالث مؤقت!)."},{"num":2,"titleEn":"Taylor Series Approximation Loop","titleAr":"حلقة التجميع التقريبية ومتسلسلة القيم (Problem 2)","qEn":"If the input is N = 1, what will be the final output printed by the program?","qAr":"إذا كانت القيمة المدخلة هي N = 1، فما هي القيمة النهائية المطبوعة للناتج S؟","codeFlow":["START","Read n  (n = 1)","S = 0","T = n   (T = 1)","f = 1","Condition: |T| > 0.4 ?","  Yes branch: S = S + T, f = f + 1, T = T * n / f, repeat","  No branch:  S = S + 1, Print S, END"],"svgDiagram":"\n      <svg viewBox=\"0 0 340 440\" style=\"width:100%;max-width:340px;margin:auto;display:block;\">\n        <defs>\n          <marker id=\"arrow2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"4\" refY=\"2\" orient=\"auto\">\n            <path d=\"M0,0 L0,4 L4,2 z\" fill=\"#38bdf8\" />\n          </marker>\n        </defs>\n        <ellipse cx=\"170\" cy=\"20\" rx=\"45\" ry=\"14\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <text x=\"170\" y=\"24\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">START</text>\n        <line x1=\"170\" y1=\"34\" x2=\"170\" y2=\"52\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        \n        <polygon points=\"120,52 230,52 210,76 100,76\" fill=\"rgba(168,85,247,0.15)\" stroke=\"#a855f7\" stroke-width=\"2\"/>\n        <text x=\"165\" y=\"68\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\">Read n</text>\n        <line x1=\"165\" y1=\"76\" x2=\"165\" y2=\"94\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        \n        <rect x=\"110\" y=\"94\" width=\"110\" height=\"24\" rx=\"3\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"165\" y=\"110\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-family=\"monospace\">S = 0</text>\n        <line x1=\"165\" y1=\"118\" x2=\"165\" y2=\"134\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        \n        <rect x=\"110\" y=\"134\" width=\"110\" height=\"24\" rx=\"3\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"165\" y=\"150\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-family=\"monospace\">T = n</text>\n        <line x1=\"165\" y1=\"158\" x2=\"165\" y2=\"174\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        \n        <rect x=\"110\" y=\"174\" width=\"110\" height=\"24\" rx=\"3\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"165\" y=\"190\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-family=\"monospace\">f = 1</text>\n        <line x1=\"165\" y1=\"198\" x2=\"165\" y2=\"218\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        \n        <!-- Decision Diamond: |T| > 0.4 ? -->\n        <polygon points=\"165,218 225,248 165,278 105,248\" fill=\"rgba(245,158,11,0.15)\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n        <text x=\"165\" y=\"244\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-weight=\"bold\">|T| &gt;</text>\n        <text x=\"165\" y=\"258\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-weight=\"bold\">0.4 ?</text>\n        \n        <!-- Yes branch (right and loop back) -->\n        <line x1=\"225\" y1=\"248\" x2=\"265\" y2=\"248\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"240\" y=\"240\" fill=\"#10b981\" font-size=\"10\" font-weight=\"bold\">Yes</text>\n        <line x1=\"265\" y1=\"248\" x2=\"265\" y2=\"280\" stroke=\"#10b981\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        <rect x=\"220\" y=\"280\" width=\"90\" height=\"22\" rx=\"3\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\"/>\n        <text x=\"265\" y=\"295\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">S = S + T</text>\n        <line x1=\"265\" y1=\"302\" x2=\"265\" y2=\"318\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        <rect x=\"220\" y=\"318\" width=\"90\" height=\"22\" rx=\"3\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\"/>\n        <text x=\"265\" y=\"333\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">f = f + 1</text>\n        <line x1=\"265\" y1=\"340\" x2=\"265\" y2=\"356\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        <rect x=\"215\" y=\"356\" width=\"100\" height=\"22\" rx=\"3\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\"/>\n        <text x=\"265\" y=\"371\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">T = T*n/f</text>\n        <!-- Loop back arrow -->\n        <line x1=\"315\" y1=\"367\" x2=\"330\" y2=\"367\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <line x1=\"330\" y1=\"367\" x2=\"330\" y2=\"210\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <line x1=\"330\" y1=\"210\" x2=\"175\" y2=\"210\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n\n        <!-- No branch (downwards) -->\n        <line x1=\"165\" y1=\"278\" x2=\"165\" y2=\"310\" stroke=\"#ef4444\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        <text x=\"145\" y=\"295\" fill=\"#ef4444\" font-size=\"10\" font-weight=\"bold\">No</text>\n        <rect x=\"120\" y=\"310\" width=\"90\" height=\"24\" rx=\"3\" fill=\"rgba(168,85,247,0.15)\" stroke=\"#a855f7\"/>\n        <text x=\"165\" y=\"326\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-family=\"monospace\">S = S + 1</text>\n        <line x1=\"165\" y1=\"334\" x2=\"165\" y2=\"356\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        \n        <polygon points=\"120,356 220,356 200,380 100,380\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\"/>\n        <text x=\"160\" y=\"372\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">Print S</text>\n        <line x1=\"160\" y1=\"380\" x2=\"160\" y2=\"400\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow2)\"/>\n        <ellipse cx=\"160\" cy=\"410\" rx=\"35\" ry=\"12\" fill=\"rgba(239,68,68,0.15)\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"414\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-weight=\"bold\">END</text>\n      </svg>\n    ","traceTable":[{"step":"Init","n":"1","S":"0","T":"1","f":"1","cond":"-","action":"Variables initialized"},{"step":"Iter 1","n":"1","S":"0 + 1 = 1","T":"1","f":"1","cond":"|1| > 0.4 (True)","action":"S=1; f=2; T = 1*1/2 = 0.5"},{"step":"Iter 2","n":"1","S":"1 + 0.5 = 1.5","T":"0.5","f":"2","cond":"|0.5| > 0.4 (True)","action":"S=1.5; f=3; T = 0.5*1/3 ≈ 0.1667"},{"step":"Iter 3 Check","n":"1","S":"1.5","T":"0.1667","f":"3","cond":"|0.1667| > 0.4 (False)","action":"Takes 'No' branch: S = S + 1 = 2.5"},{"step":"Output","n":"1","S":"2.5","T":"0.1667","f":"3","cond":"-","action":"Prints S = 2.5"}],"expected":"2.5","choices":[{"label":"2.5","labelEn":"2.5","correct":true},{"label":"1.5","labelEn":"1.5","correct":false},{"label":"3.0","labelEn":"3.0","correct":false},{"label":"2.0","labelEn":"2.0","correct":false}],"explanationEn":"Iteration 1: |1| > 0.4 is True -> S = 0 + 1 = 1, f = 2, T = 1/2 = 0.5. Iteration 2: |0.5| > 0.4 is True -> S = 1 + 0.5 = 1.5, f = 3, T = 0.5/3 ≈ 0.1667. Next check: |0.1667| > 0.4 is False (No branch) -> S = S + 1 = 1.5 + 1 = 2.5. Final output: 2.5.","explanationAr":"التكرار 1: الشرط |1| > 0.4 صحيح ← S = 0 + 1 = 1، وتصبح f = 2، و T = 0.5. التكرار 2: الشرط |0.5| > 0.4 ما زال صحيحاً ← S = 1 + 0.5 = 1.5، وتصبح f = 3، و T = 0.1667. الفحص التالي: الشرط غير متحقق (No) ← ينتقل لفرع S = S + 1 فتصبح 1.5 + 1 = 2.5، ويُطبع الناتج 2.5."},{"num":3,"titleEn":"Positive & Negative Numbers Average Filter","titleAr":"حساب متوسط الأعداد الموجبة والسالبة (Problem 3)","qEn":"If the user enters the following 10 numbers: -2, 5, -3, 4, -1, 6, 2, -4, 3, 1. What will be the output values of avg1 and avg2?","qAr":"إذا أدخل المستخدم الأعداد العشرة التالية: -2، 5، -3، 4، -1، 6، 2، -4، 3، 1. فما هي القيم الناتجة للمتغيرين avg1 و avg2؟","codeFlow":["START","neg = 0, n = 0, pos = 0, p = 0, count = 1","Loop while count < 11 (10 numbers total):","  Input X","  If X < 0: neg = neg + X, n = n + 1","  Else if X > 0: pos = pos + X, p = p + 1","  count = count + 1","After loop exit:","  avg1 = neg / n","  avg2 = pos / p","output avg1, avg2","END"],"svgDiagram":"<svg viewBox=\"0 0 380 485\" style=\"width:100%;max-width:380px;margin:auto;display:block;\">\n        <defs>\n          <marker id=\"arrow3\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--primary)\" />\n          </marker>\n          <marker id=\"arrow3g\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--accent)\" />\n          </marker>\n          <marker id=\"arrow3r\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--danger)\" />\n          </marker>\n        </defs>\n        <ellipse cx=\"170\" cy=\"22\" rx=\"46\" ry=\"14\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2\"/>\n        <text x=\"170\" y=\"26\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">START</text>\n        <line x1=\"170\" y1=\"36\" x2=\"170\" y2=\"54\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow3)\"/>\n\n        <rect x=\"60\" y=\"56\" width=\"220\" height=\"24\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"1.6\"/>\n        <text x=\"170\" y=\"72\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">neg=0, n=0, pos=0, p=0</text>\n        <line x1=\"170\" y1=\"80\" x2=\"170\" y2=\"96\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow3)\"/>\n\n        <rect x=\"110\" y=\"98\" width=\"120\" height=\"22\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"1.6\"/>\n        <text x=\"170\" y=\"113\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">count = 1</text>\n        <line x1=\"170\" y1=\"120\" x2=\"170\" y2=\"140\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow3)\"/>\n\n        <!-- input X -->\n        <polygon points=\"120,142 230,142 212,166 102,166\" fill=\"var(--purple-soft)\" stroke=\"var(--purple)\" stroke-width=\"1.8\"/>\n        <text x=\"166\" y=\"158\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10.5\" font-weight=\"bold\">input X</text>\n        <line x1=\"166\" y1=\"166\" x2=\"166\" y2=\"184\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow3)\"/>\n\n        <!-- Diamond: is X < 0 ? -->\n        <polygon points=\"166,186 220,208 166,230 112,208\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.8\"/>\n        <text x=\"166\" y=\"211\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"9.5\" font-weight=\"bold\">is X &lt; 0 ?</text>\n\n        <!-- Yes: neg=neg+X, n=n+1 -->\n        <line x1=\"220\" y1=\"208\" x2=\"256\" y2=\"208\" stroke=\"var(--accent)\" stroke-width=\"2\" marker-end=\"url(#arrow3g)\"/>\n        <text x=\"235\" y=\"201\" fill=\"var(--accent)\" font-size=\"9.5\" font-weight=\"bold\">Yes</text>\n        <rect x=\"258\" y=\"193\" width=\"108\" height=\"30\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n        <text x=\"312\" y=\"206\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"8.5\" font-family=\"monospace\">neg = neg + X</text>\n        <text x=\"312\" y=\"218\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"8.5\" font-family=\"monospace\">n = n + 1</text>\n        <polyline points=\"312,223 312,334 228,334\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.8\" marker-end=\"url(#arrow3)\"/>\n\n        <!-- No branch down to is X > 0 ? -->\n        <line x1=\"166\" y1=\"230\" x2=\"166\" y2=\"254\" stroke=\"var(--danger)\" stroke-width=\"2\" marker-end=\"url(#arrow3r)\"/>\n        <text x=\"150\" y=\"246\" fill=\"var(--danger)\" font-size=\"9.5\" font-weight=\"bold\">No</text>\n        <polygon points=\"166,256 220,278 166,300 112,278\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.8\"/>\n        <text x=\"166\" y=\"281\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"9.5\" font-weight=\"bold\">is X &gt; 0 ?</text>\n\n        <!-- Yes for X > 0 -->\n        <line x1=\"220\" y1=\"278\" x2=\"256\" y2=\"278\" stroke=\"var(--accent)\" stroke-width=\"2\" marker-end=\"url(#arrow3g)\"/>\n        <text x=\"235\" y=\"271\" fill=\"var(--accent)\" font-size=\"9.5\" font-weight=\"bold\">Yes</text>\n        <rect x=\"258\" y=\"263\" width=\"108\" height=\"30\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n        <text x=\"312\" y=\"276\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"8.5\" font-family=\"monospace\">pos = pos + X</text>\n        <text x=\"312\" y=\"288\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"8.5\" font-family=\"monospace\">p = p + 1</text>\n        <line x1=\"258\" y1=\"286\" x2=\"228\" y2=\"334\" stroke=\"var(--primary)\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\"/>\n\n        <!-- No branch down to count = count + 1 -->\n        <line x1=\"166\" y1=\"300\" x2=\"166\" y2=\"320\" stroke=\"var(--danger)\" stroke-width=\"2\" marker-end=\"url(#arrow3r)\"/>\n        <text x=\"150\" y=\"314\" fill=\"var(--danger)\" font-size=\"9.5\" font-weight=\"bold\">No</text>\n\n        <!-- count = count + 1 -->\n        <rect x=\"108\" y=\"322\" width=\"116\" height=\"24\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"1.6\"/>\n        <text x=\"166\" y=\"338\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"9.5\" font-family=\"monospace\">count = count + 1</text>\n        <line x1=\"166\" y1=\"346\" x2=\"166\" y2=\"364\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow3)\"/>\n\n        <!-- Loop diamond: count < 11 ? -->\n        <polygon points=\"166,366 226,388 166,410 106,388\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.8\"/>\n        <text x=\"166\" y=\"391\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"9\" font-weight=\"bold\">count &lt; 11 ?</text>\n\n        <!-- Loop Yes back up left side to input X -->\n        <polyline points=\"106,388 22,388 22,130 166,130\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\" marker-end=\"url(#arrow3g)\"/>\n        <text x=\"58\" y=\"381\" fill=\"var(--accent)\" font-size=\"9.5\" font-weight=\"bold\">Yes (Loop)</text>\n\n        <!-- Loop exit No: avg1 & avg2 -->\n        <line x1=\"166\" y1=\"410\" x2=\"166\" y2=\"432\" stroke=\"var(--danger)\" stroke-width=\"2\" marker-end=\"url(#arrow3r)\"/>\n        <text x=\"150\" y=\"425\" fill=\"var(--danger)\" font-size=\"9.5\" font-weight=\"bold\">No</text>\n        <rect x=\"66\" y=\"434\" width=\"200\" height=\"24\" rx=\"4\" fill=\"var(--purple-soft)\" stroke=\"var(--purple)\" stroke-width=\"1.6\"/>\n        <text x=\"166\" y=\"450\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"9.5\" font-family=\"monospace\">avg1=neg/n, avg2=pos/p</text>\n        <text x=\"166\" y=\"476\" text-anchor=\"middle\" fill=\"var(--svg-muted)\" font-size=\"9\">→ Print avg1, avg2 → END</text>\n      </svg>","traceTable":[{"step":"Negative numbers","values":"-2, -3, -1, -4","sum":"neg = -10","count":"n = 4","avg":"avg1 = -10 / 4 = -2.5"},{"step":"Positive numbers","values":"5, 4, 6, 2, 3, 1","sum":"pos = 21","count":"p = 6","avg":"avg2 = 21 / 6 = 3.5"},{"step":"Summary","values":"10 numbers total","sum":"Total = 11","count":"4 neg + 6 pos","avg":"avg1 = -2.5, avg2 = 3.5"}],"expected":"avg1 = -2.5, avg2 = 3.5","choices":[{"label":"avg1 = -2.5 , avg2 = 3.5","labelEn":"avg1 = -2.5 , avg2 = 3.5","correct":true},{"label":"avg1 = -2.0 , avg2 = 3.0","labelEn":"avg1 = -2.0 , avg2 = 3.0","correct":false},{"label":"avg1 = 2.5 , avg2 = -3.5","labelEn":"avg1 = 2.5 , avg2 = -3.5","correct":false},{"label":"avg1 = -10 , avg2 = 21","labelEn":"avg1 = -10 , avg2 = 21","correct":false}],"explanationEn":"Negative numbers are [-2, -3, -1, -4]: Sum = -10, count n = 4 -> avg1 = -10 / 4 = -2.5. Positive numbers are [5, 4, 6, 2, 3, 1]: Sum = 21, count p = 6 -> avg2 = 21 / 6 = 3.5.","explanationAr":"الأعداد السالبة هي [-2، -3، -1، -4]: مجموعها = -10، وعددها n = 4، إذن avg1 = -10 ÷ 4 = -2.5. الأعداد الموجبة هي [5، 4، 6، 2، 3، 1]: مجموعها = 21، وعددها p = 6، إذن avg2 = 21 ÷ 6 = 3.5."},{"num":4,"titleEn":"Accumulator Loop Tracing (Sum 1 to 4)","titleAr":"حلقة التراكم والجمع المتكرر (Problem 4)","qEn":"What is the output printed by the program?","qAr":"ما هو الناتج النهائي المطبوع بواسطة البرنامج؟","codeFlow":["Start","i = 1","Sum = 0","Loop condition: is i <= 4 ?","  Yes: Sum = Sum + i, i = i + 1, repeat loop","  No:  Print Sum, End"],"svgDiagram":"\n      <svg viewBox=\"0 0 320 380\" style=\"width:100%;max-width:320px;margin:auto;display:block;\">\n        <defs>\n          <marker id=\"arrow4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"4\" refY=\"2\" orient=\"auto\">\n            <path d=\"M0,0 L0,4 L4,2 z\" fill=\"#38bdf8\" />\n          </marker>\n        </defs>\n        <ellipse cx=\"160\" cy=\"25\" rx=\"45\" ry=\"14\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"29\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">Start</text>\n        <line x1=\"160\" y1=\"39\" x2=\"160\" y2=\"60\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        \n        <rect x=\"110\" y=\"60\" width=\"100\" height=\"24\" rx=\"3\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\"/>\n        <text x=\"160\" y=\"76\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-family=\"monospace\">i = 1</text>\n        <line x1=\"160\" y1=\"84\" x2=\"160\" y2=\"105\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        \n        <rect x=\"105\" y=\"105\" width=\"110\" height=\"24\" rx=\"3\" fill=\"rgba(16,185,129,0.15)\" stroke=\"#10b981\"/>\n        <text x=\"160\" y=\"121\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-family=\"monospace\">Sum = 0</text>\n        <line x1=\"160\" y1=\"129\" x2=\"160\" y2=\"155\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        \n        <!-- Diamond: i <= 4 ? -->\n        <polygon points=\"160,155 215,180 160,205 105,180\" fill=\"rgba(245,158,11,0.15)\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n        <text x=\"160\" y=\"184\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">i &lt;= 4 ?</text>\n        \n        <!-- Yes branch (left and loop) -->\n        <line x1=\"105\" y1=\"180\" x2=\"65\" y2=\"180\" stroke=\"#10b981\" stroke-width=\"2\"/>\n        <text x=\"75\" y=\"172\" fill=\"#10b981\" font-size=\"10\" font-weight=\"bold\">Yes</text>\n        <line x1=\"65\" y1=\"180\" x2=\"65\" y2=\"230\" stroke=\"#10b981\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        <rect x=\"20\" y=\"230\" width=\"100\" height=\"24\" rx=\"3\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\"/>\n        <text x=\"70\" y=\"246\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">Sum = Sum + i</text>\n        <line x1=\"70\" y1=\"254\" x2=\"70\" y2=\"280\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        <rect x=\"30\" y=\"280\" width=\"80\" height=\"24\" rx=\"3\" fill=\"rgba(56,189,248,0.15)\" stroke=\"#38bdf8\"/>\n        <text x=\"70\" y=\"296\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-family=\"monospace\">i = i + 1</text>\n        <!-- Loop back -->\n        <line x1=\"70\" y1=\"304\" x2=\"70\" y2=\"330\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <line x1=\"70\" y1=\"330\" x2=\"5\" y2=\"330\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <line x1=\"5\" y1=\"330\" x2=\"5\" y2=\"145\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n        <line x1=\"5\" y1=\"145\" x2=\"160\" y2=\"145\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n\n        <!-- No branch (right to Print Sum) -->\n        <line x1=\"215\" y1=\"180\" x2=\"255\" y2=\"180\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n        <text x=\"230\" y=\"172\" fill=\"#ef4444\" font-size=\"10\" font-weight=\"bold\">No</text>\n        <line x1=\"255\" y1=\"180\" x2=\"255\" y2=\"230\" stroke=\"#ef4444\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        <polygon points=\"215,230 305,230 285,256 195,256\" fill=\"rgba(168,85,247,0.15)\" stroke=\"#a855f7\"/>\n        <text x=\"250\" y=\"247\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">Print Sum</text>\n        <line x1=\"250\" y1=\"256\" x2=\"250\" y2=\"285\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow4)\"/>\n        <ellipse cx=\"250\" cy=\"295\" rx=\"35\" ry=\"12\" fill=\"rgba(239,68,68,0.15)\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n        <text x=\"250\" y=\"299\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10\" font-weight=\"bold\">End</text>\n      </svg>\n    ","traceTable":[{"step":"Init","i":"1","Sum":"0","cond":"1 <= 4 (True)","action":"Sum = 0 + 1 = 1, i = 2"},{"step":"Loop 1","i":"2","Sum":"1","cond":"2 <= 4 (True)","action":"Sum = 1 + 2 = 3, i = 3"},{"step":"Loop 2","i":"3","Sum":"3","cond":"3 <= 4 (True)","action":"Sum = 3 + 3 = 6, i = 4"},{"step":"Loop 3","i":"4","Sum":"6","cond":"4 <= 4 (True)","action":"Sum = 6 + 4 = 10, i = 5"},{"step":"Loop Exit","i":"5","Sum":"10","cond":"5 <= 4 (False)","action":"Exit loop, Print Sum = 10"}],"expected":"10","choices":[{"label":"10","labelEn":"10","correct":true},{"label":"6","labelEn":"6","correct":false},{"label":"15","labelEn":"15","correct":false},{"label":"4","labelEn":"4","correct":false}],"explanationEn":"This loop calculates the sum of numbers from 1 to 4: 1 + 2 + 3 + 4 = 10. When i reaches 5, the condition i <= 4 becomes False, and the program prints 10.","explanationAr":"هذه حلقة تكرارية تجمع الأعداد من 1 إلى 4: 1 + 2 + 3 + 4 = 10. عندما تصبح i = 5 يفشل الشرط (5 <= 4) ويخرج البرنامج من الحلقة ليطبع الناتج 10."},{"num":5,"titleEn":"Step-Decrement Countdown Loop","titleAr":"حلقة التناقص بمقدار خطوتين وطباعة القيم (Problem 5)","qEn":"What is the output printed by the program?","qAr":"ما هي المخرجات المطبوعة بواسطة البرنامج؟","codeFlow":["Start","i = 5","Loop condition: is i > 0 ?","  Yes: Print i, i = i - 2, repeat","  No:  End"],"svgDiagram":"<svg viewBox=\"0 0 340 340\" style=\"width:100%;max-width:340px;margin:auto;display:block;\">\n        <defs>\n          <marker id=\"arrow5\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--primary)\" />\n          </marker>\n          <marker id=\"arrow5g\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--accent)\" />\n          </marker>\n          <marker id=\"arrow5r\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\">\n            <path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--danger)\" />\n          </marker>\n        </defs>\n        <ellipse cx=\"185\" cy=\"24\" rx=\"46\" ry=\"14\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2\"/>\n        <text x=\"185\" y=\"28\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">Start</text>\n        <line x1=\"185\" y1=\"38\" x2=\"185\" y2=\"62\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow5)\"/>\n\n        <rect x=\"135\" y=\"64\" width=\"100\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"1.8\"/>\n        <text x=\"185\" y=\"81\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"12\" font-family=\"monospace\">i = 5</text>\n        <line x1=\"185\" y1=\"90\" x2=\"185\" y2=\"118\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow5)\"/>\n\n        <!-- Diamond: i > 0 ? -->\n        <polygon points=\"185,120 242,146 185,172 128,146\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"2\"/>\n        <text x=\"185\" y=\"150\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">i &gt; 0 ?</text>\n\n        <!-- Yes branch (left downwards) -->\n        <polyline points=\"128,146 88,146 88,184\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\" marker-end=\"url(#arrow5g)\"/>\n        <text x=\"104\" y=\"138\" fill=\"var(--accent)\" font-size=\"10\" font-weight=\"bold\">Yes</text>\n\n        <polygon points=\"50,186 138,186 122,212 34,212\" fill=\"var(--purple-soft)\" stroke=\"var(--purple)\" stroke-width=\"1.8\"/>\n        <text x=\"86\" y=\"203\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"11\" font-weight=\"bold\">Print i</text>\n        <line x1=\"86\" y1=\"212\" x2=\"86\" y2=\"238\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow5)\"/>\n\n        <rect x=\"42\" y=\"240\" width=\"90\" height=\"26\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.8\"/>\n        <text x=\"87\" y=\"257\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10.5\" font-family=\"monospace\">i = i - 2</text>\n\n        <!-- Clean outer left loop back arrow to above condition -->\n        <polyline points=\"87,266 87,298 16,298 16,104 185,104\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arrow5)\"/>\n\n        <!-- No branch (right to End) -->\n        <polyline points=\"242,146 286,146 286,214\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"2\" marker-end=\"url(#arrow5r)\"/>\n        <text x=\"262\" y=\"138\" fill=\"var(--danger)\" font-size=\"10\" font-weight=\"bold\">No</text>\n\n        <ellipse cx=\"286\" cy=\"230\" rx=\"38\" ry=\"14\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2\"/>\n        <text x=\"286\" y=\"234\" text-anchor=\"middle\" fill=\"var(--svg-text)\" font-size=\"10.5\" font-weight=\"bold\">End</text>\n      </svg>","traceTable":[{"step":"Init","i":"5","cond":"5 > 0 (True)","print":"5","nextI":"5 - 2 = 3"},{"step":"Iter 2","i":"3","cond":"3 > 0 (True)","print":"3","nextI":"3 - 2 = 1"},{"step":"Iter 3","i":"1","cond":"1 > 0 (True)","print":"1","nextI":"1 - 2 = -1"},{"step":"Iter 4 Check","i":"-1","cond":"-1 > 0 (False)","print":"(stops)","nextI":"-"}],"expected":"5, 3, 1","choices":[{"label":"5, 3, 1","labelEn":"5, 3, 1","correct":true},{"label":"5, 4, 3, 2, 1","labelEn":"5, 4, 3, 2, 1","correct":false},{"label":"5, 3, 1, -1","labelEn":"5, 3, 1, -1","correct":false},{"label":"3, 1","labelEn":"3, 1","correct":false}],"explanationEn":"Iteration 1: i = 5 (prints 5, i becomes 3). Iteration 2: i = 3 (prints 3, i becomes 1). Iteration 3: i = 1 (prints 1, i becomes -1). Next check: -1 > 0 is False, so loop terminates. Final output is 5, 3, 1.","explanationAr":"التكرار 1: تبدأ i بـ 5 (تطبع 5 ثم تصبح 3). التكرار 2: i = 3 (تطبع 3 ثم تصبح 1). التكرار 3: i = 1 (تطبع 1 ثم تصبح -1). التكرار 4: يفشل الشرط (-1 > 0) فيتوقف البرنامج. الناتج المطبوع بالتتابع هو: 5 ثم 3 ثم 1."}]};
    const LECTURES_THEORY_GUIDES = {"LEC1_GUIDE":[{"icon":"🌐","titleAr":"1. مفهوم تكنولوجيا المعلومات (IT) والمجالات الأساسية","titleEn":"1. Information Technology (IT) Concept & Core Domains","contentAr":"\n      <strong>ما هي تكنولوجيا المعلومات (Information Technology)؟</strong><br>\n      هي الاستخدام الشامل لأجهزة الحاسوب، البرمجيات، الشبكات، البيانات والتقنيات الرقمية لإنشاء، معالجة، تخزين، تأمين وتبادل كافة أشكال المعلومات الإلكترونية.<br><br>\n      <strong>أبرز مجالات وتخصصات تكنولوجيا المعلومات:</strong>\n      <ul>\n        <li><strong>الأمن السيبراني (Cybersecurity):</strong> حماية الأنظمة الرقمية والشبكات والبيانات الحساسة من الهجمات والتهديدات والاختراقات.</li>\n        <li><strong>الحوسبة السحابية (Cloud Computing):</strong> تقديم وإدارة الخدمات والموارد الحاسوبية (الخوادم، قواعد البيانات، والتخزين) عبر الإنترنت عند الطلب.</li>\n        <li><strong>علم البيانات (Data Science):</strong> استخراج المعرفة والأنماط المفيدة من كميات البيانات الضخمة لدعم اتخاذ القرارات.</li>\n      </ul>\n      <strong>تكنولوجيا المعلومات في حياتنا اليومية:</strong><br>\n      تتغلغل في الخدمات المصرفية الرقمية (Online Banking)، منصات التواصل الاجتماعي، والمنازل والسيارات الذكية.\n    ","contentEn":"\n      <strong>What is Information Technology (IT)?</strong><br>\n      Information Technology is the comprehensive use of computers, software, networks, data, and digital technologies to create, process, store, secure, and exchange all forms of electronic information.<br><br>\n      <strong>Core Domains & Specializations in IT:</strong>\n      <ul>\n        <li><strong>Cybersecurity:</strong> Safeguarding digital networks, computer systems, and confidential data from cyber threats and unauthorized access.</li>\n        <li><strong>Cloud Computing:</strong> On-demand delivery of computing resources (servers, storage, databases, and software) over the Internet.</li>\n        <li><strong>Data Science:</strong> Extracting actionable insights and structured knowledge from raw and massive datasets to empower smart decisions.</li>\n      </ul>\n      <strong>Everyday Examples of IT:</strong><br>\n      Online banking systems, social media networks, and automated smart homes.\n    "},{"icon":"🖥️","titleAr":"2. تعريف الحاسوب والأركان الـ 4 الأساسية لنظام الحاسوب","titleEn":"2. Computer Definition & The 4 Main System Components","contentAr":"\n      <strong>تعريف الحاسوب (Computer):</strong><br>\n      هو جهاز إلكتروني يستقبل البيانات الأولية (Input)، ويعالجها وفق أوامر محددة (Process)، ويخزنها (Storage)، ويُنتج المعلومات والنتائج المفيدة للمستخدم (Output).<br><br>\n      <strong>المكونات الأربعة الأساسية لأي نظام حاسوبي:</strong>\n      <ol>\n        <li><strong>العتاد المادي (Hardware):</strong> الأجزاء الفيزيائية الملموسة للحاسوب (مثل: الشاشة، المعالج CPU، الرام RAM، واللوحة الأم).</li>\n        <li><strong>البرمجيات (Software):</strong> مجموعة التعليمات والبرامج التي تُشغل الحاسوب وتوجه العتاد لأداء المهام.</li>\n        <li><strong>البيانات (Data):</strong> الحقائق والأرقام الأولية غير المعالجة التي يستقبلها ويخزنها الحاسوب.</li>\n        <li><strong>المستخدم (User):</strong> العنصر البشري الذي يُشغل النظام ويتحكم فيه ويوجه أوامره ويتلقى نتائجه.</li>\n      </ol>\n      <div style=\"background:rgba(56,189,248,0.08);border-right:3px solid var(--primary);padding:10px 14px;border-radius:6px;margin-top:10px;\">\n        <strong>مثال تطبيقي (ماكينة الصراف الآلي ATM):</strong><br>\n        • العتاد: الشاشة، لوحة المفاتيح الرقمية، وقارئ البطاقات.<br>\n        • البرمجيات: تطبيق المعاملات البنكية والسحب.<br>\n        • البيانات: رقم الحساب، الرقم السري (PIN)، ورصيد الحساب.<br>\n        • المستخدم: عميل البنك الذي يُجري العملية.\n      </div>\n    ","contentEn":"\n      <strong>What is a Computer?</strong><br>\n      An electronic device that accepts raw data (Input), processes it through logical instructions (Process), stores information (Storage), and produces meaningful results (Output).<br><br>\n      <strong>The 4 Foundational Components of Every Computer System:</strong>\n      <ol>\n        <li><strong>Hardware:</strong> Physical, tangible components of the computer (e.g., monitor, CPU, RAM, motherboard).</li>\n        <li><strong>Software:</strong> Programs and instruction sets that direct and control the physical hardware.</li>\n        <li><strong>Data:</strong> Unprocessed, raw facts, numbers, and symbols stored and manipulated by the computer.</li>\n        <li><strong>User:</strong> The human operator who interacts with, commands, and benefits from the system.</li>\n      </ol>\n      <div style=\"background:rgba(56,189,248,0.08);border-left:3px solid var(--primary);padding:10px 14px;border-radius:6px;margin-top:10px;\">\n        <strong>Case Study (Automated Teller Machine - ATM):</strong><br>\n        • Hardware: Display screen, keypad, and card reader.<br>\n        • Software: The banking transaction application.<br>\n        • Data: Account number, PIN code, and balance records.<br>\n        • User: The bank customer performing transactions.\n      </div>\n    "},{"icon":"⚡","titleAr":"3. دورة عمل الحاسوب (IPOS Cycle) ومبدأ GIGO","titleEn":"3. Computer Working Cycle (IPOS) & The GIGO Principle","contentAr":"\n      <strong>دورة عمل الحاسوب الأساسية (IPOS Cycle):</strong><br>\n      <span class=\"mono\" style=\"font-size:1rem;color:var(--primary);\">إدخال (Input) → معالجة (Process) → تخزين (Storage) → إخراج (Output)</span><br><br>\n      <strong>مثال الآلة الحاسبة (5 + 3 = 8):</strong>\n      <ul>\n        <li><strong>المدخلات (Input):</strong> كتابة الرقمين 5 و 3 وعملية الجمع (+).</li>\n        <li><strong>المعالجة (Processing):</strong> قيام المعالج بحساب ناتج الجمع في وحدة الحساب والمنطق (ALU).</li>\n        <li><strong>التخزين (Storage):</strong> حفظ الأرقام والناتج مؤقتاً في الذاكرة.</li>\n        <li><strong>المخرجات (Output):</strong> ظهور الرقم 8 على الشاشة.</li>\n      </ul>\n      <strong>مبدأ GIGO (Garbage In, Garbage Out):</strong><br>\n      الحاسوب لا يفكر ولا يخمن ولا يمتلك مشاعر بشرية؛ بل يتبع الأوامر حرفياً. فإذا كانت المدخلات خاطئة، ستكون المخرجات خاطئة حتماً!\n    ","contentEn":"\n      <strong>The Standard IPOS Cycle:</strong><br>\n      <span class=\"mono\" style=\"font-size:1rem;color:var(--primary);\">Input → Process → Storage → Output</span><br><br>\n      <strong>The Calculator Example (5 + 3 = 8):</strong>\n      <ul>\n        <li><strong>Input:</strong> Entering numbers 5, 3, and the addition operator (+).</li>\n        <li><strong>Process:</strong> The CPU Arithmetic Logic Unit (ALU) computes the sum.</li>\n        <li><strong>Storage:</strong> Temporarily retaining numbers and results in memory registers.</li>\n        <li><strong>Output:</strong> Displaying the final result 8 on the screen.</li>\n      </ul>\n      <strong>The GIGO Principle (Garbage In, Garbage Out):</strong><br>\n      Computers follow instructions blindly without intuition or emotions. Erroneous input inevitably leads to incorrect output.\n    "},{"icon":"🧠","titleAr":"4. وحدة المعالجة المركزية (CPU) والتردد بالجيجاهرتز (GHz)","titleEn":"4. Central Processing Unit (CPU) & Clock Speed (GHz)","contentAr":"\n      <strong>وظيفة المعالج المركزي (CPU):</strong><br>\n      هو عقل الحاسوب الرئيسي المسؤول عن جلب وفك تشفير وتنفيذ تعليمات البرامج وإجراء العمليات الحسابية والمنطقية.<br><br>\n      <strong>أهم مواصفات المعالج:</strong>\n      <ul>\n        <li><strong>عدد الأنوية (Cores):</strong> النواة هي وحدة معالجة مستقلة داخل الشريحة تستطيع تنفيذ الأوامر بالتوازي مع الأنوية الأخرى.</li>\n        <li><strong>عدد المسارات (Threads):</strong> مسارات المعالجة البرمجية المتزامنة لكل نواة.</li>\n        <li><strong>تردد الساعة (Clock Speed):</strong> يُقاس بالجيجاهرتز (GHz).</li>\n      </ul>\n      <strong>معادلة التردد (Clock Speed Math):</strong><br>\n      • 1 GHz = 1 مليار دورة نبضية في الثانية (1 Billion cycles/sec).<br>\n      • معالج يعمل بتردد <strong>3.5 GHz</strong> يُنفذ تقريباً <strong>3.5 مليار دورة نبضية في كل ثانية</strong>!<br>\n      <em>لماذا لا نقارن المعالجات بالـ GHz وحده؟</em> لأن البنية المعمارية (Architecture)، والتعليمات المنفذة بكل دورة (IPC)، وسعة الكاش تؤثر بشكل حاسم على الأداء الفعلي.\n    ","contentEn":"\n      <strong>Central Processing Unit (CPU) Role:</strong><br>\n      The primary brain that executes software instructions, performs mathematical computations, and directs hardware activities.<br><br>\n      <strong>Key CPU Performance Specifications:</strong>\n      <ul>\n        <li><strong>Cores:</strong> An individual physical processing unit inside the CPU chip executing independent instruction streams.</li>\n        <li><strong>Threads:</strong> Virtual execution paths that allow each core to handle multiple tasks concurrently.</li>\n        <li><strong>Clock Speed (GHz):</strong> Measured in Gigahertz, indicating clock cycles per second.</li>\n      </ul>\n      <strong>Clock Speed Calculation:</strong><br>\n      • 1 GHz = 1,000,000,000 cycles per second.<br>\n      • A <strong>3.5 GHz CPU</strong> executes approximately <strong>3.5 billion clock cycles every single second</strong>!<br>\n      <em>Why GHz alone is insufficient:</em> Microarchitecture efficiency, Instructions Per Cycle (IPC), cache hierarchies, and thermal design dictate real-world speed beyond raw frequency.\n    "},{"icon":"🎮","titleAr":"5. معالج الرسوميات (GPU) والحوسبة المتوازية والذكاء الاصطناعي","titleEn":"5. Graphics Processing Unit (GPU), Parallelism & AI","contentAr":"\n      <strong>ما هو معالج الرسوميات (GPU)؟</strong><br>\n      معالج يحتوي على آلاف الأنوية المصممة خصيصاً لإجراء آلاف الحسابات الرياضية في وقت واحد على التوازي (Massive Parallelism).<br><br>\n      <strong>الأنواع الأساسية لكروت الشاشة:</strong>\n      <ul>\n        <li><strong>كارت شاشة مدمج (Integrated GPU):</strong> مدمج داخل شريحة المعالج ويشارك ذاكرة الرام الأساسية؛ مناسب للأعمال المكتبية والبرمجة العادية.</li>\n        <li><strong>كارت شاشة منفصل (Dedicated GPU):</strong> بطاقة مستقلة تماماً تمتلك ذاكرة فيديو مخصصة وفائقة السرعة (VRAM)؛ ضرورية للريندر ثلاثي الأبعاد، الألعاب، ونماذج الذكاء الاصطناعي (AI).</li>\n      </ul>\n      <strong>توزيع الأدوار أثناء الألعاب ثلاثية الأبعاد:</strong><br>\n      المعالج (CPU) يُدير منطق اللعبة والفيزياء وسلوك الشخصيات، بينما كارت الشاشة (GPU) يرسم المشاهد والإطارات والمؤثرات البصرية.\n    ","contentEn":"\n      <strong>What is a Graphics Processing Unit (GPU)?</strong><br>\n      A specialized processor with thousands of smaller cores engineered for massive parallel workloads, calculating thousands of mathematical operations concurrently.<br><br>\n      <strong>Main GPU Types:</strong>\n      <ul>\n        <li><strong>Integrated GPU:</strong> Built into the CPU die, sharing system RAM; ideal for general computing and coding.</li>\n        <li><strong>Dedicated GPU:</strong> Standalone expansion card with its own dedicated high-speed Video RAM (VRAM); essential for 3D rendering, machine learning, and gaming.</li>\n      </ul>\n      <strong>Workload Division in 3D Games:</strong><br>\n      The CPU calculates game mechanics, artificial intelligence, and physics, while the GPU renders complex geometry, textures, shaders, and lighting.\n    "},{"icon":"💾","titleAr":"6. ذاكرة الرام (RAM) ومسائل السعات التخزينية","titleEn":"6. Random Access Memory (RAM) & Capacity Calculations","contentAr":"\n      <strong>ذاكرة الوصول العشوائي (RAM):</strong><br>\n      ذاكرة عمل سريعة جداً ومؤقتة تحتفظ بالبرامج والبيانات النشطة قيد الاستخدام المباشر. وتوصف بأنها <strong>متطايرة (Volatile)</strong> لأنها تفقد كافة محتوياتها بمجرد انقطاع التيار الكهربائي.<br><br>\n      <strong>فائدة زيادة سعة الرام:</strong><br>\n      تتيح تشغيل برامج وتطبيقات متعددة في نفس الوقت والتنقل السلس بينها دون بطء.<br><br>\n      <strong>قوانين ومسائل السعات المعتمدة بالمحاضرة:</strong>\n      <ul>\n        <li>1 GB ≈ 1,000 MB &nbsp;|&nbsp; 1 TB ≈ 1,000 GB</li>\n        <li><strong>مسألة الصور:</strong> إذا كانت الصورة 5 MB، كم صورة تسعها 1 GB؟<br>\n        الحل: 1000 MB ÷ 5 MB = <strong>200 صورة</strong>.</li>\n        <li><strong>مسألة الفيديو:</strong> إذا كان الفيديو 2 GB، كم فيديو يسعه قرص 100 GB؟<br>\n        الحل: 100 GB ÷ 2 GB = <strong>50 فيديو</strong>.</li>\n      </ul>\n    ","contentEn":"\n      <strong>Random Access Memory (RAM):</strong><br>\n      Ultra-fast, temporary working memory holding currently active software and working data. It is <strong>volatile</strong>, losing all contents when power is shut off.<br><br>\n      <strong>Benefit of Higher RAM:</strong><br>\n      Enables heavy multitasking, allowing multiple resource-intensive applications and browser tabs to remain active without stuttering.<br><br>\n      <strong>Lecture Capacity Math:</strong>\n      <ul>\n        <li>1 GB ≈ 1,000 MB &nbsp;|&nbsp; 1 TB ≈ 1,000 GB</li>\n        <li><strong>Photo Calculation:</strong> If 1 photo = 5 MB, how many fit in 1 GB?<br>\n        Result: 1,000 MB / 5 MB = <strong>200 photos</strong>.</li>\n        <li><strong>Video Calculation:</strong> If 1 video = 2 GB, how many fit in 100 GB?<br>\n        Result: 100 GB / 2 GB = <strong>50 videos</strong>.</li>\n      </ul>\n    "},{"icon":"💿","titleAr":"7. مقارنة وسائط التخزين: أقراص HDD مقابل أقراص SSD","titleEn":"7. Storage Technologies: HDD vs SSD Comparison","contentAr":"\n      <strong>القرص الصلب الميكانيكي (HDD - Hard Disk Drive):</strong><br>\n      • يعتمد على أقراص ممغنطة دوارة ورؤوس ميكانيكية.<br>\n      • <em>الميزة:</em> تكلفة منخفضة جداً لكل جيجابايت (سعات ضخمة ورخيصة مثل 4TB و 8TB).<br>\n      • <em>العيوب:</em> بطيء في القراءة والكتابة، صوته مسموع، ويتأثر بالصدمات الميكانيكية.<br><br>\n      <strong>قرص الحالة الصلبة (SSD - Solid State Drive):</strong><br>\n      • يعتمد على شرائح الذاكرة الوميضية (Flash Memory) وخالٍ تماماً من الأجزاء المتحركة.<br>\n      • <em>الميزة:</em> سرعة فائقة في الإقلاع وفتح البرامج، صامت، ومقاوم للاهتزاز والسقوط.<br><br>\n      <strong>التوليفة المثالية المعتمدة:</strong><br>\n      استخدام قرص SSD سريع لنظام التشغيل والتطبيقات، مع إضافة قرص HDD كبير للأرشيف والنسخ الاحتياطي.\n    ","contentEn":"\n      <strong>Hard Disk Drive (HDD):</strong><br>\n      • Utilizes spinning magnetic platters and mechanical read/write arms.<br>\n      • <em>Advantage:</em> Exceptionally low cost per gigabyte for massive capacities (e.g., 4TB, 8TB).<br>\n      • <em>Drawbacks:</em> Slower transfer speeds, mechanical noise, sensitive to physical drops.<br><br>\n      <strong>Solid State Drive (SSD):</strong><br>\n      • Employs NAND flash memory chips with zero mechanical moving parts.<br>\n      • <em>Advantage:</em> Blazing fast file access, near-instant OS boot, silent operation, and shock resistance.<br><br>\n      <strong>Optimal Hybrid Architecture:</strong><br>\n      Pair a fast NVMe SSD for system binaries and development IDEs with a large-capacity HDD for cold archiving and backups.\n    "},{"icon":"🎯","titleAr":"8. معايير اختيار الحاسوب ومواصفات طالب البرمجة","titleEn":"8. Computer Selection Criteria & Specs for IT Students","contentAr":"\n      <strong>الخطوة الأولى عند اختيار أو شراء الحاسوب:</strong><br>\n      <span style=\"color:var(--primary);font-weight:bold;\">تحديد الهدف والغرض من الاستخدام (Identify your purpose) والميزانية المتاحة.</span><br><br>\n      <strong>المواصفات العملية الموصى بها لطالب تكنولوجيا المعلومات والبرمجة:</strong>\n      <ul>\n        <li><strong>المعالج (CPU):</strong> معالج حديث متعدد الأنوية (Modern Multi-Core) بتردد مناسب (~3.5 GHz).</li>\n        <li><strong>الذاكرة (RAM):</strong> سعة <strong>16 GB</strong> كبداية عملية ممتازة لتشغيل بيئات التطوير (IDEs) والآلات الافتراضية.</li>\n        <li><strong>وحدة التخزين:</strong> قرص سريع <strong>512 GB إلى 1 TB SSD</strong>.</li>\n        <li><strong>كارت الشاشة (GPU):</strong> الكارت المدمج كافٍ لمعظم مهام الكلية، بينما يُنصح بالكارت المنفصل لمن يهتم بالذكاء الاصطناعي والتصميم ثلاثي الأبعاد.</li>\n      </ul>\n      <strong>الحوسبة السحابية (Cloud Computing):</strong><br>\n      توفير الموارد الحاسوبية (المعالجة، التخزين، الخوادم) كخدمات عبر الشبكة والإنترنت عند الحاجة.\n    ","contentEn":"\n      <strong>First Step in Computer Selection:</strong><br>\n      <span style=\"color:var(--primary);font-weight:bold;\">Identify your specific purpose, software requirements, and budget.</span><br><br>\n      <strong>Recommended Specifications for a First-Year IT / Programming Student:</strong>\n      <ul>\n        <li><strong>CPU:</strong> Modern multi-core processor (6+ cores, ~3.5 GHz clock speed).</li>\n        <li><strong>RAM:</strong> <strong>16 GB RAM</strong> as a reliable baseline for running code IDEs, Docker, and Virtual Machines.</li>\n        <li><strong>Storage:</strong> Fast <strong>512 GB to 1 TB NVMe SSD</strong>.</li>\n        <li><strong>GPU:</strong> Integrated graphics suffice for coursework; a dedicated GPU is recommended for AI deep learning, 3D graphics, and gaming.</li>\n      </ul>\n      <strong>Cloud Computing:</strong><br>\n      On-demand delivery of virtualized computing power, storage, and networking over the Internet.\n    "}],"LEC2_GUIDE":[{"icon":"💾","titleAr":"1. مفهوم البرمجيات (Software) والعلاقة مع العتاد (Hardware)","titleEn":"1. Software Definition & Hardware Interdependence","contentAr":"\n      <strong>ما هي البرمجيات (Computer Software)؟</strong><br>\n      هي مجموعة متكاملة من البرامج، التعليمات، البيانات، والمكتبات المساعدة التي تخبر العتاد المادي بما يجب تنفيذه وكيفية إنجازه.<br><br>\n      <strong>العلاقة التكاملية بين العتاد والبرمجيات:</strong><br>\n      • العتاد المادي (Hardware) يوفر القدرة الفيزيائية والدوائر الإلكترونية لتنفيذ العمل.<br>\n      • البرمجيات (Software) توجه العتاد وتحدد الأوامر والخطوات المنطقية للتشغيل.<br>\n      <em>لا يمكن لأحدهما أن يعمل أو يقدم فائدة دون وجود الآخر!</em><br><br>\n      <strong>البرنامج (Program):</strong> هو مجموعة مرتبة من التعليمات المكتوبة لحل مشكلة محددة أو تنفيذ وظيفة معينة.\n    ","contentEn":"\n      <strong>What is Computer Software?</strong><br>\n      Software comprises the programs, instructions, procedures, configuration files, and documentation that command computer hardware on what operations to execute.<br><br>\n      <strong>Symbiotic Relationship Between Hardware & Software:</strong><br>\n      • Hardware performs the physical operations through electrical circuitry.<br>\n      • Software dictates the instructions and sequences to be executed.<br>\n      <em>Neither can deliver utility without the other!</em><br><br>\n      <strong>A Computer Program:</strong> A structured set of instructions coded in a programming language to achieve a specific outcome.\n    "},{"icon":"📦","titleAr":"2. تصنيف البرمجيات: برمجيات النظام مقابل البرمجيات التطبيقية","titleEn":"2. Software Taxonomy: System Software vs Application Software","contentAr":"\n      <strong>1. برمجيات النظام (System Software):</strong><br>\n      برامج مسؤولة عن إدارة الحاسوب والتحكم في موارده الفيزيائية وتوفير منصة لتشغيل التطبيقات. <em>أمثلة:</em> نظام التشغيل (OS)، برامج تعريف الأجهزة (Drivers)، وأدوات الصيانة (Utilities).<br><br>\n      <strong>2. البرمجيات التطبيقية (Application Software):</strong><br>\n      برامج صُممت مباشرة لمساعدة المستخدم في أداء مهام وإنتاجية محددة. <em>أمثلة:</em> متصفحات الويب (Chrome)، معالجات النصوص (Word)، وبرامج الجرافيك.<br><br>\n      <strong>البرمجيات العامة (General-Purpose) مقابل المخصصة (Custom):</strong><br>\n      • <em>العامة الأغراض:</em> تخدم ملايين المستخدمين والمؤسسات (مثل حزمة أوفيس).<br>\n      • <em>المخصصة (Bespoke):</em> تُبنى خصيصاً لجهة معينة لتلائم متطلباتها الفريدة (مثل نظام تسجيل الطلاب بجامعة معينة).<br><br>\n      <strong>تطبيقات الويب (Web Applications):</strong> برامج تعمل على خوادم سحابية ويصل إليها المستخدم عبر المتصفح دون تثبيت محلي.\n    ","contentEn":"\n      <strong>1. System Software:</strong><br>\n      Controls hardware operations, manages system resources, and provides a runtime execution platform. <em>Examples:</em> Operating Systems (Windows, Linux), Device Drivers, and Utility Tools.<br><br>\n      <strong>2. Application Software:</strong><br>\n      Designed to help human users accomplish specific functional, educational, or creative tasks. <em>Examples:</em> Web browsers (Chrome, Edge), Word processors (MS Word), and photo editors.<br><br>\n      <strong>General-Purpose vs Custom Software:</strong><br>\n      • <em>General-Purpose:</em> Built for diverse, mass-market users (spreadsheets, media players).<br>\n      • <em>Custom (Bespoke):</em> Tailor-made for a specific organization's unique requirements (e.g., university enrollment portal).<br><br>\n      <strong>Web Applications:</strong> Cloud-hosted applications accessible universally through web browsers without local installation.\n    "},{"icon":"🎛️","titleAr":"3. نظام التشغيل (OS) ووظائفه السبع الكبرى","titleEn":"3. Operating System (OS) & Its 7 Core Functions","contentAr":"\n      <strong>ما هو نظام التشغيل (OS)؟</strong><br>\n      هو البرنامج النظامي الرئيسي الذي يعمل كوسيط بين المستخدم، التطبيقات، والعتاد المادي، ويدير كافة موارد الحاسوب.<br><br>\n      <strong>الوظائف السبع الأساسية لنظام التشغيل:</strong>\n      <ol>\n        <li><strong>إدارة المعالج (Processor Management / CPU Scheduling):</strong> تنظيم وقت المعالج بين العمليات وإدارة تعدد المهام (Multitasking).</li>\n        <li><strong>إدارة الذاكرة (Memory Management):</strong> تتبع وحجز وتحرير مساحات الرام، وإدارة <strong>الذاكرة الافتراضية (Virtual Memory)</strong> على القرص عند امتلاء الرام (وهي أبطأ من الرام).</li>\n        <li><strong>إدارة الملفات (File Management):</strong> تنظيم الملفات في مجلدات هرمية عبر <strong>نظام الملفات (File System)</strong>، وإدارة الامتدادات وصلاحيات الوصول.</li>\n        <li><strong>إدارة الأجهزة (Device Management):</strong> تنسيق الاتصال مع الملحقات ووحدات الإدخال/الإخراج عبر <strong>برامج التعريف (Device Drivers)</strong>.</li>\n        <li><strong>إدارة الأمان والمستخدمين (Security & User Management):</strong> إدارة حسابات الدخول، كلمات المرور، ومنع الوصول غير المصرح به.</li>\n        <li><strong>واجهة المستخدم (User Interface):</strong> توفير بيئة تفاعل عبر الواجهة الرسومية (GUI) بالأيقونات والنوافذ أو سطر الأوامر (CLI).</li>\n        <li><strong>إدارة الشبكات (Networking):</strong> تنسيق الاتصالات الشبكية ومشاركة الملفات والموارد.</li>\n      </ol>\n    ","contentEn":"\n      <strong>What is an Operating System (OS)?</strong><br>\n      The master system software that mediates interactions between users, software applications, and physical hardware, arbitrating shared resources.<br><br>\n      <strong>The 7 Major OS Functions:</strong>\n      <ol>\n        <li><strong>Processor Management (CPU Scheduling):</strong> Allocating processor time slices and managing concurrent processes (Multitasking).</li>\n        <li><strong>Memory Management:</strong> Tracking, allocating, and releasing RAM bytes, and using <strong>Virtual Memory</strong> paging when physical RAM is exhausted.</li>\n        <li><strong>File Management:</strong> Organizing directory trees via <strong>File Systems</strong>, tracking extensions, and enforcing access permissions.</li>\n        <li><strong>Device Management:</strong> Facilitating I/O peripheral communication through specialized <strong>Device Drivers</strong>.</li>\n        <li><strong>Security & User Management:</strong> Controlling authentication, authorization, passwords, and access security.</li>\n        <li><strong>User Interface (UI):</strong> Offering Graphical User Interfaces (GUI) with icons and windows, or text-driven Command-Line Interfaces (CLI).</li>\n        <li><strong>Networking:</strong> Managing network interfaces, IP communication, and remote shared resources.</li>\n      </ol>\n    "},{"icon":"⏱️","titleAr":"4. العمليات (Processes) وجدولة المعالج وتعدد المهام (Multitasking)","titleEn":"4. Processes, CPU Scheduling & Multitasking","contentAr":"\n      <strong>العملية (Process):</strong><br>\n      هي برنامج قيد التنفيذ تم تحميله في الذاكرة ومعه مساحة العمل المخصصة له وسجلات المعالج.<br><br>\n      <strong>تعدد المهام (Multitasking):</strong><br>\n      قدرة نظام التشغيل على تشغيل عدة برامج في وقت واحد والانتقال السريع بينها بحيث تبدو للمستخدم أنها تعمل متزامنة تماماً.<br><br>\n      <strong>جدولة المعالج (CPU Scheduling):</strong><br>\n      آلية يقرر بها نظام التشغيل أي العمليات تحصل على وقت المعالج، ولكم من الوقت (Time Slice).<br>\n      <em>الهدف الأساسي:</em> استغلال المعالج بأعلى كفاءة مع الحفاظ على سرعة واستجابة النظام للمستخدم.\n    ","contentEn":"\n      <strong>A Process:</strong><br>\n      A program currently loaded in RAM and actively executing, possessing its own address space and execution state.<br><br>\n      <strong>Multitasking:</strong><br>\n      The OS capability to rapidly interleave CPU execution across multiple active programs, presenting seamless concurrent execution to the user.<br><br>\n      <strong>CPU Scheduling:</strong><br>\n      The core mechanism by which the OS allocates CPU time slices to waiting processes.<br>\n      <em>Primary Goal:</em> Maximize processor throughput while ensuring low latency and continuous system responsiveness.\n    "},{"icon":"🚀","titleAr":"5. الإقلاع (Booting) وأنواع أنظمة التشغيل","titleEn":"5. Booting Process & Categories of Operating Systems","contentAr":"\n      <strong>الإقلاع (Booting):</strong><br>\n      هو التسلسل التلقائي الذي يحدث عند تشغيل الحاسوب، حيث يقوم نظام BIOS/UEFI بفحص العتاد وتحميل نواة نظام التشغيل من القرص إلى الرام.<br><br>\n      <strong>أبرز تصنيفات وأنواع أنظمة التشغيل:</strong>\n      <ul>\n        <li><strong>أنظمة سطح المكتب (Desktop OS):</strong> مثل Windows و macOS و Linux؛ للأجهزة الشخصية والمكتبية.</li>\n        <li><strong>أنظمة الهواتف (Mobile OS):</strong> مثل Android و iOS؛ مصممة لشاشات اللمس وإدارة البطارية والاتصالات اللاسلكية.</li>\n        <li><strong>الأنظمة المدمجة (Embedded OS):</strong> أنظمة مصغرة مدمجة داخل أجهزة متخصصة (الشاشات الذكية، أجهزة الراوتر، السيارات، وأجهزة IoT).</li>\n        <li><strong>أنظمة الوقت الحقيقي (Real-Time OS - RTOS):</strong> مصممة للاستجابة الفورية والحاسمة خلال حدود زمنية صارمة جداً (أجهزة الطيران، الأجهزة الطبية، ومكابح السيارات).</li>\n      </ul>\n    ","contentEn":"\n      <strong>The Booting Process:</strong><br>\n      The initial hardware bootstrap where UEFI/BIOS tests components and loads the operating system kernel from storage into active RAM.<br><br>\n      <strong>Operating System Categories:</strong>\n      <ul>\n        <li><strong>Desktop OS:</strong> Windows, macOS, and Linux for workstation and general desktop computing.</li>\n        <li><strong>Mobile OS:</strong> Android and iOS, engineered for touch interfaces, cellular connectivity, and battery management.</li>\n        <li><strong>Embedded OS:</strong> Compact systems tailored for specialized smart hardware (smart TVs, routers, vehicle control, IoT devices).</li>\n        <li><strong>Real-Time Operating Systems (RTOS):</strong> Engineered for deterministic, zero-tolerance response times (aviation flight controls, medical robotics, automotive ABS).</li>\n      </ul>\n    "},{"icon":"🔧","titleAr":"6. برمجيات الصيانة والخدمات المساعدة (Utility Software)","titleEn":"6. Utility Software (Maintenance, Protection & Compression)","contentAr":"\n      <strong>برمجيات الصيانة والخدمات (Utility Software):</strong><br>\n      برامج متخصصة في مساعدة نظام التشغيل على صيانة وحماية وتحليل وتحسين كفاءة أداء الحاسوب.<br><br>\n      <strong>أهم أدوات الصيانة:</strong>\n      <ul>\n        <li><strong>مضادات الفيروسات (Antivirus Software):</strong> فحص النظام وحمايته من البرمجيات الخبيثة وبرامج الفدية.</li>\n        <li><strong>برامج النسخ الاحتياطي (Backup Software):</strong> إنشاء نسخ طبق الأصل من الملفات الهامة لاسترجاعها عند تلف الأقراص أو الأعطال.</li>\n        <li><strong>برامج ضغط الملفات (Compression Software):</strong> تقليص أحجام الملفات عبر خوارزميات إزالة التكرار لتوفير المساحة وتسهيل إرسالها (مثل ZIP و RAR).</li>\n      </ul>\n    ","contentEn":"\n      <strong>Utility Software:</strong><br>\n      Support programs designed to optimize, configure, protect, and maintain computer performance and storage health.<br><br>\n      <strong>Primary Utilities:</strong>\n      <ul>\n        <li><strong>Antivirus & Anti-Malware:</strong> Scans, quarantines, and cleans malicious scripts and viruses.</li>\n        <li><strong>Backup Utilities:</strong> Duplicates crucial directories and system images to external or cloud targets for disaster recovery.</li>\n        <li><strong>File Compression Tools:</strong> Applies lossless algorithms to shrink file sizes (e.g., ZIP, 7z) to conserve storage capacity.</li>\n      </ul>\n    "},{"icon":"🔄","titleAr":"7. مترجمات لغات البرمجة: المترجم، المفسر، والمجمع","titleEn":"7. Programming Language Translators: Compiler, Interpreter & Assembler","contentAr":"\n      <strong>لماذا نحتاج المترجمات؟</strong><br>\n      المعالجات لا تفهم سوى لغة الآلة الثنائية (Machine Code: 0 و 1)، بينما يكتب المبرمجون بلغات عالية المستوى قريبة للغة البشر.<br><br>\n      <strong>المقارنة الدقيقة بين المترجمات الثلاثة:</strong>\n      <ul>\n        <li><strong>المترجم (Compiler):</strong> يترجم كامل الكود المكتوب بلغة عالية المستوى (C++, Java) دفعة واحدة قبل التشغيل، ويُنتج ملفاً تنفيذياً مستقلاً (.exe)، وتنفيذه سريع جداً.</li>\n        <li><strong>المفسر (Interpreter):</strong> يقرأ ويترجم وينفذ الكود سطراً بسطر أثناء وقت التشغيل (Python, JavaScript)، وأبطأ في التنفيذ ويتوقف عند أول خطأ.</li>\n        <li><strong>المجمع (Assembler):</strong> يُحول لغة التجميع منخفضة المستوى (Assembly Language) ذات الأوامر الرمزية مباشرة إلى لغة الآلة.</li>\n      </ul>\n    ","contentEn":"\n      <strong>Why Translators are Essential:</strong><br>\n      Hardware microprocessors only execute binary machine code (0s and 1s), whereas developers write in expressive, high-level languages.<br><br>\n      <strong>The 3 Translator Types:</strong>\n      <ul>\n        <li><strong>Compiler:</strong> Translates high-level source code (C++, Java) into machine code all at once before execution, outputting a standalone executable (.exe). Delivers maximum execution speed.</li>\n        <li><strong>Interpreter:</strong> Parses and executes instructions line-by-line in real-time (Python, JS). Slower and halts at the first runtime error.</li>\n        <li><strong>Assembler:</strong> Converts low-level mnemonic Assembly language directly into raw machine instructions.</li>\n      </ul>\n    "},{"icon":"⚖️","titleAr":"8. معايير تقييم واختيار البرمجيات (Software Selection)","titleEn":"8. Professional Software Selection Criteria","contentAr":"\n      <strong>القاعدة الذهبية في اختيار البرمجيات:</strong><br>\n      لا تختر البرامج بالاعتماد على السعر وحده مطلقاً!<br><br>\n      <strong>المعايير الاحترافية الشاملة الواجب مراعاتها:</strong>\n      <ol>\n        <li><strong>التوافق (Compatibility):</strong> ملائمة البرنامج لنظام التشغيل والعتاد.</li>\n        <li><strong>متطلبات النظام (System Requirements):</strong> التأكد من توفر المعالج والرام والمساحة الكافية.</li>\n        <li><strong>الأمان والخصوصية (Security & Privacy):</strong> تشفير البيانات وحمايتها من الثغرات.</li>\n        <li><strong>التراخيص (Licensing):</strong> فهم شروط الملكية والتكلفة الإجمالية (شراء دائم مقابل اشتراك سحابي).</li>\n        <li><strong>سهولة الاستخدام والدعم الفني (Usability & Support):</strong> وضوح الواجهة وتوفر الدعم والتحديثات الدورية.</li>\n      </ol>\n    ","contentEn":"\n      <strong>The Golden Rule of Software Selection:</strong><br>\n      Never select software solutions based on price alone!<br><br>\n      <strong>Comprehensive Evaluation Criteria:</strong>\n      <ol>\n        <li><strong>Compatibility:</strong> Ensuring smooth interoperability with current OS and hardware.</li>\n        <li><strong>System Requirements:</strong> Verifying minimum CPU, RAM, and storage specifications.</li>\n        <li><strong>Security & Privacy:</strong> Confirming robust encryption standards and compliance.</li>\n        <li><strong>Licensing:</strong> Assessing total cost of ownership (perpetual license vs cloud subscription).</li>\n        <li><strong>Usability & Vendor Support:</strong> Intuitive ergonomics, active documentation, and timely patches.</li>\n      </ol>\n    "}],"LEC4_GUIDE":[{"icon":"💻","titleAr":"1. مفهوم البرمجة والكود ولماذا تحرك عالمنا","titleEn":"1. What is Programming, Code & Why It Powers Our World","contentAr":"\n      <strong>ما هي البرمجة (Programming)؟</strong><br>\n      البرمجة هي عملية إعطاء الحاسوب مجموعة منظمة من التعليمات الدقيقة والأوامر لتنفيذ مهمة محددة أو حل مشكلة حسابية أو عملية.<br><br>\n      <strong>الكود (Code):</strong><br>\n      هو الشفرة واللغة التي تحول الأفكار والخطط النظرية إلى أفعال وحلول رقمية واقعية. خلف كل نظام تقني ذكي فكرة بسيطة كُتبت في صورة كود.<br><br>\n      <strong>كيف يفهمنا الحاسوب؟</strong><br>\n      الحواسيب لا تفكر، لا تخمن، ولا تمتلك حدساً بشرياً؛ بل تنفذ التعليمات المنطقية الواضحة حرفياً حتى لو كانت خاطئة! ومثال ذلك: محاولة قسمة أي عدد على صفر (10 / 0) تسبب خطأ فورياً لتنافيها مع المنطق الرياضي.\n    ","contentEn":"\n      <strong>What is Programming?</strong><br>\n      The process of providing a computer with a structured sequence of unambiguous instructions to accomplish a specific task or solve a computational problem.<br><br>\n      <strong>Code:</strong><br>\n      The expressive symbolic language that translates human ideas into automated digital solutions. Behind every smart system lies a simple idea written as code.<br><br>\n      <strong>How Computers Understand Us:</strong><br>\n      Computers cannot think, guess, or deduce unspoken intent. They follow logical instructions strictly. For instance, typing 10/0 immediately triggers a fatal division-by-zero error due to invalid logic.\n    "},{"icon":"📜","titleAr":"2. لغات البرمجة: عالية المستوى مقابل منخفضة المستوى","titleEn":"2. Programming Languages: High-Level vs Low-Level","contentAr":"\n      <strong>لغات البرمجة (Programming Languages):</strong><br>\n      هي وسيلة التواصل والتخاطب بين الإنسان والآلة، وتنقسم إلى نوعين رئيسيين:\n      <ul>\n        <li><strong>اللغات عالية المستوى (High-Level Languages):</strong> قريبة جداً من لغة البشر الطبيعية وتعتمد على كلمات إنجليزية شائعة (مثل Python و Java و C++)؛ سهلة القراءة والفهم والكتابة والصيانة.</li>\n        <li><strong>اللغات منخفضة المستوى (Low-Level Languages):</strong> قريبة من منطق الآلة والمعمارية الفيزيائية للمعالج (مثل لغة التجميع Assembly ولغة الآلة Machine Code)؛ أصعب في الكتابة ولكنها تمنح تحكماً مباشراً وفائقاً في العتاد.</li>\n      </ul>\n      <strong>المترجمات الثلاثة (Translators):</strong><br>\n      • المترجم (Compiler): يترجم كامل البرنامج دفعة واحدة.<br>\n      • المفسر (Interpreter): يترجم وينفذ الكود سطراً بسطر في وقت التشغيل.<br>\n      • المجمع (Assembler): يحول شفرات لغة التجميع إلى لغة الآلة.\n    ","contentEn":"\n      <strong>Programming Languages:</strong><br>\n      The communication bridge between humans and computing hardware, divided into two distinct strata:\n      <ul>\n        <li><strong>High-Level Languages:</strong> Closer to human English syntax (e.g., Python, Java, C++); far easier to comprehend, author, debug, and maintain.</li>\n        <li><strong>Low-Level Languages:</strong> Closely aligned with hardware execution logic (e.g., Assembly, Machine Code); steeper learning curve, but delivers direct hardware control.</li>\n      </ul>\n      <strong>The 3 Translator Archetypes:</strong><br>\n      • Compiler: Translates entire source files at once into standalone binaries.<br>\n      • Interpreter: Processes and evaluates instructions line-by-line at runtime.<br>\n      • Assembler: Maps low-level mnemonic Assembly instructions directly into machine code.\n    "},{"icon":"📋","titleAr":"3. من المشكلة إلى البرنامج ومن الخوارزمية إلى خريطة التدفق","titleEn":"3. Problem to Algorithm, and Algorithm to Flowchart","contentAr":"\n      <strong>المسار المنطقي لصناعة الحلول الرقمية:</strong><br>\n      <span class=\"mono\" style=\"font-size:1rem;color:var(--primary);\">مشكلة (Problem) ← خوارزمية (Algorithm) ← خريطة تدفق (Flowchart) ← كود برمجي (Code)</span><br><br>\n      <strong>الخوارزمية (Algorithm):</strong><br>\n      قائمة مرتبة بدقة من الخطوات المنطقية المتسلسلة لحل مشكلة معينة، تشبه وصفة الطهي الدقيقة، حيث يجب أن تُنفذ كل خطوة في ترتيبها الصحيح تماماً.<br><br>\n      <strong>خريطة التدفق (Flowchart):</strong><br>\n      رسم بياني توضيحي يُمثل خطوات الخوارزمية باستخدام أشكال هندسية قياسية موصولة بأسهم، وتساعد المبرمجين على تخطيط المنطق، اكتشاف الأخطاء مبكراً، وتنظيم التفكير بصرياً.\n    ","contentEn":"\n      <strong>The Digital Solution Pipeline:</strong><br>\n      <span class=\"mono\" style=\"font-size:1rem;color:var(--primary);\">Problem → Algorithm → Flowchart → Source Code</span><br><br>\n      <strong>An Algorithm:</strong><br>\n      An ordered, finite sequence of unambiguous instructions to solve a problem—similar to a cooking recipe where each instruction must occur in precise sequential order.<br><br>\n      <strong>A Flowchart:</strong><br>\n      A graphical diagram that visualizes algorithm logic using standardized geometric shapes connected by directional arrows, assisting in debugging, planning, and structural clarity.\n    "},{"icon":"📐","titleAr":"4. الأشكال الهندسية القياسية لخرائط التدفق (Flowchart Symbols)","titleEn":"4. Standard Flowchart Geometric Symbols","contentAr":"\n      <strong>الأشكال الهندسية المعتمدة عالمياً في خرائط التدفق:</strong>\n      <table style=\"width:100%;border-collapse:collapse;margin-top:10px;font-size:0.88rem;\">\n        <tr style=\"background:rgba(56,189,248,0.15);\">\n          <th style=\"padding:6px;border:1px solid var(--border);\">الشكل الهندسي</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">الوظيفة والدلالة</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">أمثلة ونماذج</th>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">البيضاوي (Oval)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">البداية والنهاية (Terminator)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">Start / End</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">متوازي الأضلاع (Parallelogram)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">المدخلات والمخرجات (I/O)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">Read A, B / Print S</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">المستطيل (Rectangle)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">العمليات الحسابية والتعيين (Process)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">A = 10 / S = S + T</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">المعين (Diamond)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">شروط اتخاذ القرار والتكرار (Decision)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">If A &gt; B / |T| &gt; 0.4 ?</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">الأسهم (Arrows)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">خطوط مسار التدفق المنطقي (Flowlines)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">تحدد اتجاه تسلسل التنفيذ</td>\n        </tr>\n      </table>\n    ","contentEn":"\n      <strong>Standard Flowchart Symbols:</strong>\n      <table style=\"width:100%;border-collapse:collapse;margin-top:10px;font-size:0.88rem;\">\n        <tr style=\"background:rgba(56,189,248,0.15);\">\n          <th style=\"padding:6px;border:1px solid var(--border);\">Geometric Symbol</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">Function & Meaning</th>\n          <th style=\"padding:6px;border:1px solid var(--border);\">Examples</th>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">Oval / Capsule</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Start / End (Terminator)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">Start / End</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">Parallelogram</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Input & Output (I/O)</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">Read A, B / Print S</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">Rectangle</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Arithmetic Process / Assignment</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">A = 10 / S = S + T</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">Diamond</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Decision / Branching / Loop Condition</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\"><span class=\"mono\">If A &gt; B / |T| &gt; 0.4 ?</span></td>\n        </tr>\n        <tr>\n          <td style=\"padding:6px;border:1px solid var(--border);font-weight:bold;\">Arrowed Lines</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Flowlines showing sequence</td>\n          <td style=\"padding:6px;border:1px solid var(--border);\">Directs execution path</td>\n        </tr>\n      </table>\n    "},{"icon":"🔄","titleAr":"5. مهارة تتبع الكود وجداول المتغيرات (Trace Tables)","titleEn":"5. Code Tracing Mastery & Variable Trace Tables","contentAr":"\n      <strong>ما هو تتبع الخوارزمية (Trace Table)؟</strong><br>\n      هو جدول يدوي يُسجل فيه المبرمج أو الطالب قيم المتغيرات خطوة بخطوة عند كل تكرار في البرنامج، للتأكد من صحة النتائج المطبوعة واكتشاف الأخطاء المنطقية.<br><br>\n      <strong>أهم الحالات التطبيقية الواردة في شيت التوتوريال:</strong>\n      <ul>\n        <li><strong>المسألة 1 (تبديل القيم دون متغير ثالث):</strong> A=10, B=5 ← ثم A=A-B (تصبح 5) ← ثم B=A+B (تصبح 10) ← الناتج A=5 و B=10.</li>\n        <li><strong>المسألة 2 (متسلسلة تايلور والشرط الحرج):</strong> التكرار يستمر طالما |T| > 0.4، ثم يخرج ويضيف 1 ليصبح الناتج 2.5.</li>\n        <li><strong>المسألة 3 (فلترة الأعداد الموجبة والسالبة):</strong> تجميع 10 أعداد وحساب المتوسطين avg1=-2.5 و avg2=3.5.</li>\n        <li><strong>المسألة 4 (المتراكم الجمعي):</strong> جمع الأعداد من 1 إلى 4 (1 + 2 + 3 + 4 = 10).</li>\n        <li><strong>المسألة 5 (حلقة التناقص بخطوتين):</strong> البدء بـ 5 وطرح 2 في كل لفة (تطبع 5 ثم 3 ثم 1).</li>\n      </ul>\n    ","contentEn":"\n      <strong>What is a Trace Table?</strong><br>\n      A structured matrix used to manually simulate program execution step-by-step, recording variable states after every assignment and iteration.<br><br>\n      <strong>Core Flowchart Patterns from the Tutorial:</strong>\n      <ul>\n        <li><strong>Problem 1 (In-Place Variable Swap):</strong> A=10, B=5 → A=A-B (becomes 5) → B=A+B (becomes 10) → Outputs A=5, B=10.</li>\n        <li><strong>Problem 2 (Threshold Loop Termination):</strong> Loops while |T| > 0.4, terminates at T=0.1667, adds 1 to S, yielding 2.5.</li>\n        <li><strong>Problem 3 (Conditional Partition Filter):</strong> Splits 10 user numbers into positive and negative sums, computing avg1=-2.5 and avg2=3.5.</li>\n        <li><strong>Problem 4 (Summation Accumulator):</strong> Accumulates integers 1 through 4 (1+2+3+4 = 10).</li>\n        <li><strong>Problem 5 (Decrementing Sequence):</strong> Starts at i=5, steps downward by -2, printing 5, 3, 1 before terminating.</li>\n      </ul>\n    "}]};

    // In-page selection state tracker
    const inPageQuestionState = {
      lec1: {},
      lec2: {},
      lec4: {}
    };

    // Sub-tab switchers
    function setLec1SubTab(tab) {
      document.querySelectorAll('#viewLec1 .subnav-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.getElementById('subnavLec1' + tab.charAt(0).toUpperCase() + tab.slice(1));
      if (activeBtn) activeBtn.classList.add('active');

      document.getElementById('lec1GuideContent').classList.toggle('hidden', tab !== 'guide');
      document.getElementById('lec1SheetContent').classList.toggle('hidden', tab !== 'sheet');
      document.getElementById('lec1WrittenContent').classList.toggle('hidden', tab !== 'written');
      document.getElementById('lec1BuilderContent').classList.toggle('hidden', tab !== 'builder');

      if (tab === 'guide') renderLec1Guide();
      if (tab === 'sheet') renderLec1Questions();
      if (tab === 'written') renderLec1Written();
      if (tab === 'builder') updatePcEvaluator();
    }

    function setLec2SubTab(tab) {
      document.querySelectorAll('#viewLec2 .subnav-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.getElementById('subnavLec2' + tab.charAt(0).toUpperCase() + tab.slice(1));
      if (activeBtn) activeBtn.classList.add('active');

      document.getElementById('lec2GuideContent').classList.toggle('hidden', tab !== 'guide');
      document.getElementById('lec2SheetContent').classList.toggle('hidden', tab !== 'sheet');
      document.getElementById('lec2WrittenContent').classList.toggle('hidden', tab !== 'written');
      document.getElementById('lec2SimContent').classList.toggle('hidden', tab !== 'sim');

      if (tab === 'guide') renderLec2Guide();
      if (tab === 'sheet') renderLec2Questions();
      if (tab === 'written') renderLec2Written();
    }

    function setLec4SubTab(tab) {
      document.querySelectorAll('#viewLec4 .subnav-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.getElementById('subnavLec4' + tab.charAt(0).toUpperCase() + tab.slice(1));
      if (activeBtn) activeBtn.classList.add('active');

      document.getElementById('lec4GuideContent').classList.toggle('hidden', tab !== 'guide');
      document.getElementById('lec4SheetContent').classList.toggle('hidden', tab !== 'sheet');
      document.getElementById('lec4FlowContent').classList.toggle('hidden', tab !== 'flow');

      if (tab === 'guide') renderLec4Guide();
      if (tab === 'sheet') renderLec4Questions();
      if (tab === 'flow') renderLec4Flowcharts();
    }

    // Guide Renderers
    /** Render theory cards with interactive visual diagrams and bilingual glossary markup. */
    function renderLectureTheoryGuide(lecKey, guideArrKey, containerId) {
      const isEn = (currentLang === 'en');
      const container = document.getElementById(containerId);
      if (!container) return;
      const guides = LECTURES_THEORY_GUIDES[guideArrKey] || [];
      const GUIDE_PALETTES = [
        { tone: 'orange', accent: 'var(--orange)', soft: 'var(--orange-soft)', fg: 'var(--orange-fg)' },
        { tone: 'emerald', accent: 'var(--accent)', soft: 'var(--accent-soft)', fg: 'var(--accent-fg)' },
        { tone: 'purple', accent: 'var(--purple)', soft: 'var(--purple-soft)', fg: 'var(--purple-fg)' },
        { tone: 'amber', accent: 'var(--warn)', soft: 'var(--warn-soft)', fg: 'var(--warn-fg)' },
        { tone: 'rose', accent: 'var(--rose)', soft: 'var(--rose-soft)', fg: 'var(--rose-fg)' },
        { tone: 'teal', accent: 'var(--teal)', soft: 'var(--teal-soft)', fg: 'var(--teal-fg)' }
      ];

      container.innerHTML = guides.map((g, idx) => {
        const pal = GUIDE_PALETTES[idx % GUIDE_PALETTES.length];
        const title = isEn ? g.titleEn : g.titleAr;
        const rawContent = isEn ? g.contentEn : g.contentAr;
        const content = isEn ? decorateHtmlWithGlossary(rawContent) : rawContent;
        const diagramHtml = getTheoryGuideDiagramSvg(lecKey, idx, isEn);
        const dividerHtml = idx > 0 ? `
          <div class="section-divider compact" data-tone="${pal.tone}">
            <span class="divider-line divider-line-start"></span>
            <span class="divider-pill">
              <span class="divider-dot"></span>
              <span class="divider-label">${g.icon} ${isEn ? `Part ${idx + 1}` : `الجزء ${idx + 1}`}</span>
              <span class="divider-dot"></span>
            </span>
            <span class="divider-line divider-line-end"></span>
          </div>
        ` : '';
        return `${dividerHtml}
          <div class="guide-card" style="--card-accent:${pal.accent};--card-soft:${pal.soft};--card-fg:${pal.fg};">
            <div class="guide-card-header">
              <div class="guide-card-icon">${g.icon}</div>
              <h3 style="font-size:1.15rem;color:${pal.fg};font-weight:800;">${title}</h3>
            </div>
            ${diagramHtml}
            <div style="font-size:0.92rem;color:var(--text);line-height:1.7;">
              ${content}
            </div>
          </div>
        `;
      }).join('');
    }

    function renderLec1Guide() {
      renderLectureTheoryGuide('lec1', 'LEC1_GUIDE', 'lec1GuideContent');
    }

    function renderLec2Guide() {
      renderLectureTheoryGuide('lec2', 'LEC2_GUIDE', 'lec2GuideContent');
    }

    function renderLec4Guide() {
      renderLectureTheoryGuide('lec4', 'LEC4_GUIDE', 'lec4GuideContent');
    }

    // In-page Questions List Renderers
    function renderLec1Questions() {
      const isEn = (currentLang === 'en');
      const container = document.getElementById('lec1QuestionsList');
      if (!container) return;
      const list = LEC1_DATA.LEC1_MCQS;

      container.innerHTML = list.map((q, qIdx) => {
        const prompt = isEn ? q.qEn : q.qAr;
        const opts = isEn ? q.optionsEn : q.optionsAr;
        const selected = inPageQuestionState.lec1[qIdx];
        const isAnswered = (selected !== undefined);
        const exp = isEn ? q.expEn : q.expAr;

        return `
          <div class="question-item-card" id="lec1_qCard_${qIdx}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div style="font-weight:700;color:var(--text);font-size:0.95rem;">
                <span class="mono" style="color:var(--primary);font-size:1rem;margin-inline-end:6px;">Q${q.num}.</span>
                ${isEn ? decorateHtmlWithGlossary(prompt) : prompt}
              </div>
              <span class="tag easy" style="font-size:0.75rem;">MCQ</span>
            </div>

            <div class="q-opt-grid">
              ${opts.map((opt, optIdx) => {
                let cls = '';
                if (isAnswered) {
                  if (optIdx === q.ans) cls = 'opt-correct';
                  else if (optIdx === selected) cls = 'opt-wrong';
                }
                return `
                  <button type="button" class="q-opt-btn ${cls}" onclick="handleInPageAnswer('lec1', ${qIdx}, ${optIdx})">
                    <span class="choice-indicator">${String.fromCharCode(65 + optIdx)}</span>
                    <span>${isEn ? decorateHtmlWithGlossary(opt) : opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${isAnswered ? `
              <div style="margin-top:12px;padding:10px 14px;background:${selected === q.ans ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'};border:1px solid ${selected === q.ans ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};border-radius:8px;font-size:0.86rem;line-height:1.6;">
                <strong>${selected === q.ans ? (isEn ? '✅ Correct Answer!' : '✅ إجابة نموذجية صحيحة! (+10 XP)') : (isEn ? '❌ Incorrect Answer' : '❌ إجابة غير دقيقة')}</strong><br>
                <span>${isEn ? decorateHtmlWithGlossary(exp) : exp}</span>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function renderLec2Questions() {
      const isEn = (currentLang === 'en');
      const container = document.getElementById('lec2QuestionsList');
      if (!container) return;
      const list = LEC2_DATA.LEC2_MCQS;

      container.innerHTML = list.map((q, qIdx) => {
        const prompt = isEn ? q.qEn : q.qAr;
        const opts = isEn ? q.optionsEn : q.optionsAr;
        const selected = inPageQuestionState.lec2[qIdx];
        const isAnswered = (selected !== undefined);
        const exp = isEn ? q.expEn : q.expAr;

        return `
          <div class="question-item-card" id="lec2_qCard_${qIdx}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div style="font-weight:700;color:var(--text);font-size:0.95rem;">
                <span class="mono" style="color:var(--primary);font-size:1rem;margin-inline-end:6px;">Q${q.num}.</span>
                ${isEn ? decorateHtmlWithGlossary(prompt) : prompt}
              </div>
              <span class="tag easy" style="font-size:0.75rem;">MCQ</span>
            </div>

            <div class="q-opt-grid">
              ${opts.map((opt, optIdx) => {
                let cls = '';
                if (isAnswered) {
                  if (optIdx === q.ans) cls = 'opt-correct';
                  else if (optIdx === selected) cls = 'opt-wrong';
                }
                return `
                  <button type="button" class="q-opt-btn ${cls}" onclick="handleInPageAnswer('lec2', ${qIdx}, ${optIdx})">
                    <span class="choice-indicator">${String.fromCharCode(65 + optIdx)}</span>
                    <span>${isEn ? decorateHtmlWithGlossary(opt) : opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${isAnswered ? `
              <div style="margin-top:12px;padding:10px 14px;background:${selected === q.ans ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'};border:1px solid ${selected === q.ans ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};border-radius:8px;font-size:0.86rem;line-height:1.6;">
                <strong>${selected === q.ans ? (isEn ? '✅ Correct Answer!' : '✅ إجابة نموذجية صحيحة! (+10 XP)') : (isEn ? '❌ Incorrect Answer' : '❌ إجابة غير دقيقة')}</strong><br>
                <span>${isEn ? decorateHtmlWithGlossary(exp) : exp}</span>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function renderLec4Questions() {
      const isEn = (currentLang === 'en');
      const container = document.getElementById('lec4QuestionsList');
      if (!container) return;
      const completes = LEC4_DATA.LEC4_COMPLETE;
      const tfs = LEC4_DATA.LEC4_TRUE_FALSE;

      let html = `
        <h4 style="color:var(--warn);margin-bottom:14px;font-size:1.05rem;">
          ${isEn ? '✏️ Part 1: Complete Questions (10 Exercises)' : '✏️ الجزء الأول: أسئلة الإكمال وتثبيت المفاهيم (10 أسئلة)'}
        </h4>
      `;

      html += completes.map((q, qIdx) => {
        const prompt = isEn ? q.qEn : q.qAr;
        const opts = isEn ? q.optionsEn : q.optionsAr;
        const key = 'c_' + qIdx;
        const selected = inPageQuestionState.lec4[key];
        const isAnswered = (selected !== undefined);
        const exp = isEn ? q.expEn : q.expAr;

        return `
          <div class="question-item-card" id="lec4_cCard_${qIdx}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div style="font-weight:700;color:var(--text);font-size:0.95rem;">
                <span class="mono" style="color:var(--warn);margin-inline-end:6px;">Complete ${q.num}.</span>
                ${isEn ? decorateHtmlWithGlossary(prompt) : prompt}
              </div>
              <span class="tag medium" style="font-size:0.75rem;">Complete</span>
            </div>

            <div class="q-opt-grid">
              ${opts.map((opt, optIdx) => {
                let cls = '';
                if (isAnswered) {
                  if (optIdx === q.ans) cls = 'opt-correct';
                  else if (optIdx === selected) cls = 'opt-wrong';
                }
                return `
                  <button type="button" class="q-opt-btn ${cls}" onclick="handleInPageAnswer('lec4', '${key}', ${optIdx}, ${q.ans})">
                    <span class="choice-indicator">${String.fromCharCode(65 + optIdx)}</span>
                    <span>${isEn ? decorateHtmlWithGlossary(opt) : opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${isAnswered ? `
              <div style="margin-top:12px;padding:10px 14px;background:${selected === q.ans ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'};border:1px solid ${selected === q.ans ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};border-radius:8px;font-size:0.86rem;line-height:1.6;">
                <strong>${selected === q.ans ? (isEn ? '✅ Perfect!' : '✅ إجابة صحيحة! (+10 XP)') : (isEn ? '❌ Incorrect' : '❌ حاول مراجعة المفهوم')}</strong><br>
                <span>${isEn ? decorateHtmlWithGlossary(exp) : exp}</span>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      html += `
        <h4 style="color:var(--accent);margin-top:24px;margin-bottom:14px;font-size:1.05rem;">
          ${isEn ? '⚖️ Part 2: True or False Questions (10 Exercises)' : '⚖️ الجزء الثاني: أسئلة الصواب والخطأ (10 أسئلة)'}
        </h4>
      `;

      html += tfs.map((q, qIdx) => {
        const prompt = isEn ? q.qEn : q.qAr;
        const key = 'tf_' + qIdx;
        const selected = inPageQuestionState.lec4[key];
        const isAnswered = (selected !== undefined);
        const exp = isEn ? q.expEn : q.expAr;
        const correctOptIdx = q.ans ? 0 : 1;

        return `
          <div class="question-item-card" id="lec4_tfCard_${qIdx}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div style="font-weight:700;color:var(--text);font-size:0.95rem;">
                <span class="mono" style="color:var(--accent);margin-inline-end:6px;">T/F ${q.num}.</span>
                ${isEn ? decorateHtmlWithGlossary(prompt) : prompt}
              </div>
              <span class="tag easy" style="font-size:0.75rem;">True / False</span>
            </div>

            <div class="q-opt-grid" style="grid-template-columns:1fr 1fr;">
              <button type="button" class="q-opt-btn ${isAnswered ? (q.ans ? 'opt-correct' : (selected === 0 ? 'opt-wrong' : '')) : ''}" onclick="handleInPageAnswer('lec4', '${key}', 0, ${correctOptIdx})">
                <span class="choice-indicator">✓</span>
                <span>${isEn ? 'True' : 'صواب (True)'}</span>
              </button>
              <button type="button" class="q-opt-btn ${isAnswered ? (!q.ans ? 'opt-correct' : (selected === 1 ? 'opt-wrong' : '')) : ''}" onclick="handleInPageAnswer('lec4', '${key}', 1, ${correctOptIdx})">
                <span class="choice-indicator">✗</span>
                <span>${isEn ? 'False' : 'خطأ (False)'}</span>
              </button>
            </div>

            ${isAnswered ? `
              <div style="margin-top:12px;padding:10px 14px;background:${selected === correctOptIdx ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'};border:1px solid ${selected === correctOptIdx ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};border-radius:8px;font-size:0.86rem;line-height:1.6;">
                <strong>${selected === correctOptIdx ? (isEn ? '✅ Correct Answer!' : '✅ إجابة ممتازة! (+10 XP)') : (isEn ? '❌ Incorrect Answer' : '❌ إجابة غير صحيحة')}</strong><br>
                <span>${isEn ? decorateHtmlWithGlossary(exp) : exp}</span>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      container.innerHTML = html;
    }

    function renderLec4Flowcharts() {
      const isEn = (currentLang === 'en');
      const container = document.getElementById('lec4FlowchartsList');
      if (!container) return;
      const list = LEC4_DATA.LEC4_FLOWCHARTS;

      container.innerHTML = list.map((prob, pIdx) => {
        const title = isEn ? prob.titleEn : prob.titleAr;
        const prompt = isEn ? prob.qEn : prob.qAr;
        const exp = isEn ? prob.explanationEn : prob.explanationAr;
        const key = 'flow_' + pIdx;
        const selected = inPageQuestionState.lec4[key];
        const isAnswered = (selected !== undefined);
        const correctIdx = prob.choices.findIndex(c => c.correct);

        return `
          <div class="guide-card" style="margin-bottom:24px;">
            <div class="guide-card-header">
              <div class="guide-card-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">📊</div>
              <div>
                <h3 style="font-size:1.15rem;color:var(--text);font-weight:800;">${prob.num}. ${title}</h3>
                <div style="font-size:0.85rem;color:var(--primary);margin-top:2px;">${prompt}</div>
              </div>
            </div>

            <!-- Flowchart SVG Diagram -->
            <div class="flowchart-diagram-box">
              ${prob.svgDiagram}
            </div>

            <!-- Trace Table -->
            <h4 style="font-size:0.95rem;color:var(--accent);margin-top:14px;margin-bottom:6px;">
              ${isEn ? '📋 Step-by-Step Variable Trace Table:' : '📋 جدول تتبع قيم المتغيرات خطوة بخطوة:'}
            </h4>
            <div style="overflow-x:auto;">
              <table class="trace-table">
                <thead>
                  <tr>
                    ${Object.keys(prob.traceTable[0]).map(k => `<th>${k.toUpperCase()}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${prob.traceTable.map(row => `
                    <tr>
                      ${Object.values(row).map(val => `<td>${val}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <!-- Interactive Output Choice -->
            <h4 style="font-size:0.95rem;color:var(--warn);margin-top:18px;margin-bottom:8px;">
              ${isEn ? '🎯 Select the Final Printed Output:' : '🎯 اختر الناتج النهائي الصحيح المطبوع:'}
            </h4>
            <div class="q-opt-grid" style="grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));">
              ${prob.choices.map((c, cIdx) => {
                let cls = '';
                if (isAnswered) {
                  if (c.correct) cls = 'opt-correct';
                  else if (cIdx === selected) cls = 'opt-wrong';
                }
                const label = isEn ? c.labelEn : c.label;
                return `
                  <button type="button" class="q-opt-btn ${cls}" onclick="handleInPageAnswer('lec4', '${key}', ${cIdx}, ${correctIdx})">
                    <span class="choice-indicator">${String.fromCharCode(65 + cIdx)}</span>
                    <span style="font-weight:bold;">${label}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${isAnswered ? `
              <div style="margin-top:14px;padding:12px 16px;background:${selected === correctIdx ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'};border:1px solid ${selected === correctIdx ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};border-radius:8px;font-size:0.88rem;line-height:1.6;">
                <strong>${selected === correctIdx ? (isEn ? '✅ Excellent Tracing!' : '✅ تتبع مثالي صحيح! (+20 XP)') : (isEn ? '❌ Tracing Mismatch' : '❌ مراجعة خطوات التتبع')}</strong><br>
                <span>${isEn ? decorateHtmlWithGlossary(exp) : exp}</span>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function renderLec1Written() {
      const isEn = (currentLang === 'en');
      const container = document.getElementById('lec1WrittenList');
      if (!container) return;
      const list = LEC1_DATA.LEC1_WRITTEN;

      let html = list.map((w, idx) => {
        const qText = isEn ? w.qEn : w.qAr;
        const ans = isEn ? decorateHtmlWithGlossary(w.answerEn) : w.answerAr;
        return `
          <div class="guide-card" style="margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:10px;">
              <h3 style="font-size:1.1rem;color:var(--primary);font-weight:800;">
                <span class="mono">Question ${w.num}:</span> ${isEn ? decorateHtmlWithGlossary(qText) : qText}
              </h3>
              <span class="tag medium">Written</span>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:16px;font-size:0.9rem;line-height:1.7;">
              <div style="font-weight:bold;color:var(--accent);margin-bottom:6px;">${isEn ? 'Model Answer & Rubric:' : 'الإجابة النموذجية المعتمدة:'}</div>
              ${ans}
            </div>
          </div>
        `;
      }).join('');

      // Part C: AI-Based Student Task
      html += `
        <div class="section-divider compact" data-tone="purple">
          <span class="divider-line divider-line-start"></span>
          <span class="divider-pill">
            <span class="divider-dot"></span>
            <span class="divider-label">${isEn ? '🤖 Part C • AI Student Task' : '🤖 الجزء ج • مهمة الذكاء الاصطناعي'}</span>
            <span class="divider-dot"></span>
          </span>
          <span class="divider-line divider-line-end"></span>
        </div>
        <div class="guide-card" style="--card-accent:var(--purple);--card-soft:var(--purple-soft);--card-fg:var(--purple-fg);border-color:rgba(167,139,250,0.45);background:linear-gradient(135deg, var(--purple-soft) 0%, var(--orange-soft) 100%);">
          <div class="guide-card-header">
            <div class="guide-card-icon" style="background:var(--purple-soft);color:var(--purple-fg);border-color:var(--purple);">🤖</div>
            <div>
              <h3 style="font-size:1.2rem;color:var(--text) !important;font-weight:800;">
                ${isEn ? 'Part C: AI-Based Student Task – Using AI to Choose a Computer' : 'الجزء ج: المهمة التطبيقية بالذكاء الاصطناعي – استخدام AI لاختيار مواصفات الحاسوب'}
              </h3>
              <div style="font-size:0.85rem;color:var(--purple-fg);margin-top:2px;">
                ${isEn ? 'Scenario: First-Year IT Student Workload Requirements' : 'السيناريو الواقعي: متطلبات طالب السنة الأولى تكنولوجيا المعلومات'}
              </div>
            </div>
          </div>

          <div style="font-size:0.9rem;line-height:1.7;color:var(--text);">
            <p><strong>${isEn ? 'Target Student Workloads:' : 'المهام المستهدفة لاستخدام الطالب:'}</strong><br>
            Programming IDEs (VS Code / Java / Python), Web browsing, MS Office, Databases, Multitasking, and Running Virtual Machines (VMs).</p>

            <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px;margin:12px 0;">
              <strong style="color:var(--accent);">${isEn ? 'Standard AI Prompt for Evaluation:' : 'نص البرومبت المعتمد للذكاء الاصطناعي:'}</strong><br>
              <span class="mono" style="font-size:0.86rem;display:block;margin-top:4px;">“Recommend suitable computer specifications for a first-year IT student who will use programming IDEs, databases, Microsoft Office, web browsing, online classes, multitasking, and virtual machines. Explain your recommendations for the CPU, RAM, storage, and GPU.”</span>
            </div>

            <h4 style="color:var(--warn);margin-top:14px;margin-bottom:8px;">${isEn ? 'Grading Guide & Academic Evaluation Points:' : 'دليل التقييم وعناصر الإجابة النموذجية المعتمدة:'}</h4>
            <ul>
              <li><strong>CPU:</strong> ${isEn ? 'Modern multi-core CPU is essential for running compilers and VMs smoothly.' : 'يجب اختيار معالج حديث متعدد الأنوية لضمان سرعة تجميع الكود وتشغيل الآلات الافتراضية.'}</li>
              <li><strong>RAM:</strong> ${isEn ? 'Around 16 GB RAM is the practical sweet spot; running multiple VMs may benefit from 32 GB.' : 'سعة 16 جيجابايت رام هي الخيار العملي الأمثل؛ ومع تشغيل أكثر من آلة افتراضية متزامنة يُفضل الترقية لـ 32 جيجا.'}</li>
              <li><strong>Storage:</strong> ${isEn ? 'Approximately 512 GB – 1 TB fast NVMe SSD is strongly recommended.' : 'قرص سريع 512 GB إلى 1 TB NVMe SSD لسرعة الإقلاع وفتح المشاريع.'}</li>
              <li><strong>GPU:</strong> ${isEn ? 'Integrated graphics is completely sufficient for standard IT coursework; dedicated GPU needed for AI & 3D rendering.' : 'كارت الشاشة المدمج كافٍ لمعظم متطلبات المنهج، بينما المنفصل يلزم فقط لمشاريع الذكاء الاصطناعي والتصميم.'}</li>
            </ul>
          </div>
        </div>
      `;

      container.innerHTML = html;
    }

    function renderLec2Written() {
      const isEn = (currentLang === 'en');
      const container = document.getElementById('lec2WrittenList');
      if (!container) return;
      const list = LEC2_DATA.LEC2_WRITTEN;

      container.innerHTML = list.map((w, idx) => {
        const qText = isEn ? w.qEn : w.qAr;
        const ans = isEn ? decorateHtmlWithGlossary(w.answerEn) : w.answerAr;
        return `
          <div class="guide-card" style="margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:10px;">
              <h3 style="font-size:1.1rem;color:var(--primary);font-weight:800;">
                <span class="mono">Question ${w.num}:</span> ${isEn ? decorateHtmlWithGlossary(qText) : qText}
              </h3>
              <span class="tag medium">Written</span>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:16px;font-size:0.9rem;line-height:1.7;">
              <div style="font-weight:bold;color:var(--accent);margin-bottom:6px;">${isEn ? 'Model Answer & Rubric:' : 'الإجابة النموذجية المعتمدة:'}</div>
              ${ans}
            </div>
          </div>
        `;
      }).join('');
    }

    // Sound feedback placeholder (silent per user request): keeps answer handlers working without audio
    function playSound(kind) { /* intentionally silent */ }

    // Interactive In-Page Answer Handler
    function handleInPageAnswer(lec, qKey, selectedOptIdx, explicitCorrectIdx) {
      if (inPageQuestionState[lec][qKey] !== undefined) return;
      inPageQuestionState[lec][qKey] = selectedOptIdx;

      let isCorrect = false;
      if (lec === 'lec1') {
        isCorrect = (selectedOptIdx === LEC1_DATA.LEC1_MCQS[qKey].ans);
      } else if (lec === 'lec2') {
        isCorrect = (selectedOptIdx === LEC2_DATA.LEC2_MCQS[qKey].ans);
      } else if (lec === 'lec4') {
        isCorrect = (selectedOptIdx === explicitCorrectIdx);
      }

      if (isCorrect) {
        state.xp += 10;
        state.streak = (state.streak || 0) + 1;
        playSound('correct');
      } else {
        state.streak = 0;
        playSound('wrong');
        // Record mistake for review
        state.mistakes = state.mistakes || [];
        state.mistakes.push({
          id: lec + '_' + qKey + '_' + Date.now(),
          lec,
          qKey,
          ts: Date.now()
        });
      }
      saveState();
      renderHud();

      // Re-render corresponding list
      if (lec === 'lec1') renderLec1Questions();
      else if (lec === 'lec2') renderLec2Questions();
      else if (lec === 'lec4') {
        if (typeof qKey === 'string' && qKey.startsWith('flow_')) renderLec4Flowcharts();
        else renderLec4Questions();
      }
    }

    // Launch Arena Practice for any lecture
    function startLecPractice(lecId, mode) {
      const isEn = (currentLang === 'en');
      let queue = [];
      let titleAr = '';
      let titleEn = '';

      if (lecId === 'lec1') {
        titleAr = 'شيت المحاضرة 1 (مدخل IT ومكونات الحاسوب)';
        titleEn = 'Lecture 1 Sheet (IT & Computer Systems)';
        queue = LEC1_DATA.LEC1_MCQS.map(q => ({
          stageId: 'lec1',
          sheetSectionTitle: isEn ? 'Lecture 1: Hardware & Architecture' : 'المحاضرة 1: العتاد والأنظمة',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.15rem;font-weight:bold;color:var(--primary);text-align:center;padding:10px;">Q${q.num}. ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({
            label: opt,
            labelEn: q.optionsEn[idx],
            correct: (idx === q.ans)
          })),
          solutionHtml: `<strong>${isEn ? 'Model Explanation:' : 'الشرح والحل النموذجي:'}</strong><br>${isEn ? q.expEn : q.expAr}`,
          expected: String.fromCharCode(65 + q.ans)
        }));
      } else if (lecId === 'lec2') {
        titleAr = 'شيت المحاضرة 2 (أنظمة التشغيل والبرمجيات)';
        titleEn = 'Lecture 2 Sheet (Operating Systems & Software)';
        queue = LEC2_DATA.LEC2_MCQS.map(q => ({
          stageId: 'lec2',
          sheetSectionTitle: isEn ? 'Lecture 2: OS & Software Engineering' : 'المحاضرة 2: أنظمة التشغيل والبرمجيات',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.15rem;font-weight:bold;color:var(--accent);text-align:center;padding:10px;">Q${q.num}. ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({
            label: opt,
            labelEn: q.optionsEn[idx],
            correct: (idx === q.ans)
          })),
          solutionHtml: `<strong>${isEn ? 'Model Explanation:' : 'الشرح والحل النموذجي:'}</strong><br>${isEn ? q.expEn : q.expAr}`,
          expected: String.fromCharCode(65 + q.ans)
        }));
      } else if (lecId === 'lec4') {
        titleAr = 'شيت المحاضرة 4 (أساسيات البرمجة وخرائط التدفق)';
        titleEn = 'Lecture 4 Sheet (Programming & Flowcharts)';

        const cQueue = LEC4_DATA.LEC4_COMPLETE.map(q => ({
          stageId: 'lec4',
          sheetSectionTitle: isEn ? 'Lecture 4: Complete Questions' : 'المحاضرة 4: أسئلة الإكمال',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--warn);text-align:center;padding:10px;">Complete ${q.num}: ${isEn ? q.qEn : q.qAr}</div>`,
          choices: (isEn ? q.optionsEn : q.optionsAr).map((opt, idx) => ({
            label: opt,
            labelEn: q.optionsEn[idx],
            correct: (idx === q.ans)
          })),
          solutionHtml: `<strong>${isEn ? 'Model Explanation:' : 'الشرح النموذجي:'}</strong><br>${isEn ? q.expEn : q.expAr}`,
          expected: q.expected
        }));

        const tfQueue = LEC4_DATA.LEC4_TRUE_FALSE.map(q => ({
          stageId: 'lec4',
          sheetSectionTitle: isEn ? 'Lecture 4: True or False' : 'المحاضرة 4: صح أو خطأ',
          difficulty: 'sheet',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? q.qEn : q.qAr,
          displayHtml: `<div style="font-size:1.1rem;font-weight:bold;color:var(--accent);text-align:center;padding:10px;">T/F ${q.num}: ${isEn ? q.qEn : q.qAr}</div>`,
          choices: [
            { label: isEn ? 'True' : 'صواب (True)', labelEn: 'True', correct: q.ans === true },
            { label: isEn ? 'False' : 'خطأ (False)', labelEn: 'False', correct: q.ans === false }
          ],
          solutionHtml: `<strong>${isEn ? 'Model Explanation:' : 'الشرح العلمي:'}</strong><br>${isEn ? q.expEn : q.expAr}`,
          expected: q.ans ? 'True' : 'False'
        }));

        const flowQueue = LEC4_DATA.LEC4_FLOWCHARTS.map(prob => ({
          stageId: 'lec4',
          sheetSectionTitle: isEn ? 'Lecture 4: Flowchart Tracing' : 'المحاضرة 4: تتبع خرائط التدفق',
          difficulty: 'hard',
          fromSheet: true,
          type: 'choice',
          prompt: isEn ? prob.qEn : prob.qAr,
          displayHtml: `
            <div style="font-size:1.05rem;font-weight:bold;color:var(--primary);text-align:center;margin-bottom:8px;">${prob.num}. ${isEn ? prob.titleEn : prob.titleAr}</div>
            <div class="flowchart-diagram-box">${prob.svgDiagram}</div>
          `,
          choices: prob.choices.map(c => ({
            label: isEn ? c.labelEn : c.label,
            labelEn: c.labelEn,
            correct: c.correct
          })),
          solutionHtml: `<strong>${isEn ? 'Tracing Steps:' : 'خطوات التتبع والحل:'}</strong><br>${isEn ? prob.explanationEn : prob.explanationAr}`,
          expected: prob.expected
        }));

        if (mode === 'complete') queue = cQueue;
        else if (mode === 'tf') queue = tfQueue;
        else if (mode === 'flowcharts') queue = flowQueue;
        else queue = [...cQueue, ...tfQueue, ...flowQueue];
      }

      if (mode === 'random10') {
        queue = [...queue].sort(() => Math.random() - 0.5).slice(0, 10);
      }

      session = {
        mode: 'sheet',
        sheetSecNum: lecId,
        stageId: lecId,
        difficulty: 'sheet',
        title: titleAr,
        titleEn: titleEn,
        queue: queue,
        index: 0,
        correctFirstTry: 0,
        totalBase: queue.length,
        adaptiveAdded: 0,
        attemptsOnCurrent: 0,
        resolvedCurrent: false,
        perStageStats: {},
        currentSelection: null
      };

      showView('arena');
      renderCurrentQuestion();
    }

    // PC Builder & Spec Evaluator Tool Handler
    function updatePcEvaluator() {
      const isEn = (currentLang === 'en');
      const elCpu = document.getElementById('builderCpu');
      const elRam = document.getElementById('builderRam');
      const elStorage = document.getElementById('builderStorage');
      const elGpu = document.getElementById('builderGpu');
      const resultsBox = document.getElementById('builderResultsBox');
      if (!elCpu || !elRam || !elStorage || !elGpu || !resultsBox) return;

      const cpu = elCpu.value;
      const ram = parseInt(elRam.value, 10);
      const storage = elStorage.value;
      const gpu = elGpu.value;

      // Scoring
      let codingScore = 20;
      let vmScore = 15;
      let aiScore = 10;
      let speedScore = 20;

      if (cpu === 'quad_3ghz') { codingScore += 30; vmScore += 25; aiScore += 15; }
      else if (cpu === 'hexa_35ghz') { codingScore += 45; vmScore += 40; aiScore += 30; }
      else if (cpu === 'octa_45ghz') { codingScore += 50; vmScore += 50; aiScore += 40; }

      if (ram === 8) { codingScore += 20; vmScore += 15; }
      else if (ram === 16) { codingScore += 35; vmScore += 35; aiScore += 20; }
      else if (ram === 32) { codingScore += 35; vmScore += 50; aiScore += 30; }

      if (storage === 'ssd_256') speedScore += 40;
      else if (storage === 'ssd_512' || storage === 'hybrid') speedScore += 50;

      if (gpu === 'dedicated_4gb') aiScore += 30;
      else if (gpu === 'dedicated_8gb') aiScore += 50;

      codingScore = Math.min(100, codingScore);
      vmScore = Math.min(100, vmScore);
      aiScore = Math.min(100, aiScore);
      speedScore = Math.min(100, speedScore);

      resultsBox.innerHTML = `
        <h4 style="font-size:1.05rem;color:var(--primary);margin-bottom:12px;">
          ${isEn ? '📊 Live Workload Compatibility Scorecard:' : '📊 بطاقة تقييم الملاءمة لمهام طالب تكنولوجيا المعلومات:'}
        </h4>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:bold;">
            <span>${isEn ? '💻 Coding & Programming IDEs (VS Code, Python, Java):' : '💻 بيئات البرمجة والتطوير (IDEs & Compilers):'}</span>
            <span style="color:${codingScore >= 75 ? '#10b981' : (codingScore >= 50 ? '#f59e0b' : '#ef4444')};">${codingScore}%</span>
          </div>
          <div class="score-meter">
            <div class="score-meter-fill" style="width:${codingScore}%;background:${codingScore >= 75 ? '#10b981' : (codingScore >= 50 ? '#f59e0b' : '#ef4444')};"></div>
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:bold;">
            <span>${isEn ? '🖥️ Virtual Machines & Multitasking (VMware / Docker):' : '🖥️ الأنظمة الافتراضية والـ VMs وتعدد المهام:'}</span>
            <span style="color:${vmScore >= 75 ? '#10b981' : (vmScore >= 50 ? '#f59e0b' : '#ef4444')};">${vmScore}%</span>
          </div>
          <div class="score-meter">
            <div class="score-meter-fill" style="width:${vmScore}%;background:${vmScore >= 75 ? '#10b981' : (vmScore >= 50 ? '#f59e0b' : '#ef4444')};"></div>
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:bold;">
            <span>${isEn ? '⚡ System Boot & Project Loading Speed (SSD vs HDD):' : '⚡ سرعة إقلاع النظام واستجابة التطبيقات:'}</span>
            <span style="color:${speedScore >= 75 ? '#10b981' : '#f59e0b'};">${speedScore}%</span>
          </div>
          <div class="score-meter">
            <div class="score-meter-fill" style="width:${speedScore}%;background:${speedScore >= 75 ? '#10b981' : '#f59e0b'};"></div>
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:bold;">
            <span>${isEn ? '🧠 Artificial Intelligence, 3D Rendering & Gaming:' : '🧠 تدريب الذكاء الاصطناعي والريندر 3D:'}</span>
            <span style="color:${aiScore >= 75 ? '#10b981' : (aiScore >= 50 ? '#f59e0b' : '#ef4444')};">${aiScore}%</span>
          </div>
          <div class="score-meter">
            <div class="score-meter-fill" style="width:${aiScore}%;background:${aiScore >= 75 ? '#10b981' : (aiScore >= 50 ? '#f59e0b' : '#ef4444')};"></div>
          </div>
        </div>

        <div style="margin-top:14px;padding:10px 14px;background:var(--orange-soft);border:1px solid rgba(251,146,60,0.3);border-radius:8px;font-size:0.85rem;line-height:1.6;">
          <strong>${isEn ? '💡 Lecture 1 Recommendation Alignment:' : '💡 التوافق مع توصيات المحاضرة 1:'}</strong><br>
          ${ram < 16 
            ? (isEn ? '⚠️ RAM is below 16 GB. Lecture 1 emphasizes 16 GB as the practical starting point for IT students to prevent disk swapping.' : '⚠️ سعة الرام أقل من 16 GB. تؤكد المحاضرة 1 أن 16 GB هي الحد العملي الموصى به لطالب IT لمنع اللجوء للذاكرة الافتراضية البطيئة.') 
            : (isEn ? '✅ Excellent! 16 GB+ RAM perfectly satisfies the IT student profile for running IDEs and virtual machines.' : '✅ ممتاز! سعة 16 GB رام أو أكثر تلبي تماماً معايير المحاضرة لتشغيل أدوات التطوير والآلات الافتراضية.')}
          <br>
          ${storage.includes('hdd')
            ? (isEn ? '⚠️ Mechanical HDD causes high boot latency. SSD is essential as primary drive.' : '⚠️ القرص الميكانيكي يسبب بطئاً شديداً في فتح البرامج. قرص الـ SSD ضروري كنظام أساسي.')
            : (isEn ? '✅ NVMe SSD delivers near-instant response times and zero mechanical moving parts.' : '✅ قرص SSD السريع يضمن فتح البرامج والإقلاع في ثوانٍ معدودة دون أجزاء ميكانيكية.')}
        </div>
      `;
    }

    // Translators & OS Scheduler Simulator
    function runSimTranslator(type) {
      const isEn = (currentLang === 'en');
      const out = document.getElementById('translatorSimOutput');
      if (!out) return;

      if (type === 'compiler') {
        out.innerHTML = isEn ? `
          <span style="color:var(--primary-fg);">[1. COMPILER WORKFLOW - C++ / Java]</span><br>
          • Reading Source Code: <span style="color:var(--purple-fg);">main.cpp (100% of lines)</span><br>
          • Lexical, Syntax & Semantic Analysis... <span style="color:var(--accent-fg);">[PASSED]</span><br>
          • Generating Standalone Machine Executable: <span style="color:var(--warn-fg);">program.exe</span><br>
          • Execution Speed: <span style="color:var(--accent-fg);font-weight:bold;">Blazing Fast (Native Binary Code)</span><br>
          • Note: No translator required during runtime!
        ` : `
          <span style="color:var(--primary-fg);">[1. دورة عمل المترجم الشامل (Compiler)]</span><br>
          • قراءة كامل الكود المصدري: <span style="color:var(--purple-fg);">main.cpp (جميع الأسطر دفعة واحدة)</span><br>
          • الفحص اللغوي والنحوي والتحقق المنطقي... <span style="color:var(--accent-fg);">[تم بنجاح]</span><br>
          • إنشاء ملف تنفيذي مستقل للآلة: <span style="color:var(--warn-fg);">program.exe</span><br>
          • سرعة التنفيذ: <span style="color:var(--accent-fg);font-weight:bold;">فائقة السرعة ومباشرة على المعالج</span><br>
          • ملاحظة: لا يحتاج لوجود المترجم بعد ذلك لتشغيل البرنامج.
        `;
      } else if (type === 'interpreter') {
        out.innerHTML = isEn ? `
          <span style="color:var(--accent-fg);">[2. INTERPRETER WORKFLOW - Python / JS]</span><br>
          • Line 1: x = 10 &nbsp;→ Translating &amp; Executing... <span style="color:var(--accent-fg);">[OK]</span><br>
          • Line 2: y = 20 &nbsp;→ Translating &amp; Executing... <span style="color:var(--accent-fg);">[OK]</span><br>
          • Line 3: print(x + y) → Translating &amp; Executing... <span style="color:var(--accent-fg);">[30 Printed]</span><br>
          • Output File: <span style="color:var(--warn-fg);">None (Executed directly in-memory)</span><br>
          • Execution Speed: <span style="color:var(--warn-fg);">Slower (Translated on the fly line-by-line)</span><br>
          • Note: Halts immediately if any runtime error is encountered!
        ` : `
          <span style="color:var(--accent-fg);">[2. دورة عمل المفسر الفوري (Interpreter)]</span><br>
          • السطر 1: x = 10 &nbsp;← ترجمة وتنفيذ فوري... <span style="color:var(--accent-fg);">[تم]</span><br>
          • السطر 2: y = 20 &nbsp;← ترجمة وتنفيذ فوري... <span style="color:var(--accent-fg);">[تم]</span><br>
          • السطر 3: print(x + y) ← ترجمة وتنفيذ... <span style="color:var(--accent-fg);">[طباعة 30]</span><br>
          • الملف الناتج: <span style="color:var(--warn-fg);">لا يُنتج ملف تنفيذي مستقل</span><br>
          • سرعة التنفيذ: <span style="color:var(--warn-fg);">أبطأ (بسبب إعادة الترجمة المتكررة لكل سطر)</span><br>
          • ملاحظة: يتوقف البرنامج فوراً بمجرد مصادفة أول خطأ.
        `;
      } else if (type === 'assembler') {
        out.innerHTML = isEn ? `
          <span style="color:var(--warn-fg);">[3. ASSEMBLER WORKFLOW - Low-Level Assembly]</span><br>
          • Mnemonic Line: <span style="color:var(--purple-fg);">MOV EAX, 1</span> &nbsp;→ Binary: <span style="color:var(--primary-fg);">10111000 00000001</span><br>
          • Mnemonic Line: <span style="color:var(--purple-fg);">ADD EAX, 5</span> &nbsp;→ Binary: <span style="color:var(--primary-fg);">10000011 11000000 00000101</span><br>
          • Generating Machine Object: <span style="color:var(--accent-fg);">main.obj (Pure CPU Instructions)</span><br>
          • Execution Speed: <span style="color:var(--accent-fg);font-weight:bold;">Near Hardware Limits (Fastest)</span>
        ` : `
          <span style="color:var(--warn-fg);">[3. دورة عمل المجمع (Assembler)]</span><br>
          • الأمر الرمزي: <span style="color:var(--purple-fg);">MOV EAX, 1</span> &nbsp;← لغة الآلة: <span style="color:var(--primary-fg);">10111000 00000001</span><br>
          • الأمر الرمزي: <span style="color:var(--purple-fg);">ADD EAX, 5</span> &nbsp;← لغة الآلة: <span style="color:var(--primary-fg);">10000011 11000000 00000101</span><br>
          • الملف الناتج: <span style="color:var(--accent-fg);">main.obj (كود آلة ثنائي مباشر)</span><br>
          • سرعة التنفيذ: <span style="color:var(--accent-fg);font-weight:bold;">الأسرع والأقرب للعتاد المادي</span>
        `;
      }
    }

    let schedulerInterval = null;
    let schedulerStep = 0;
    function toggleSchedulerSim() {
      const btn = document.getElementById('btnStartScheduler');
      const log = document.getElementById('schedulerLog');
      const isEn = (currentLang === 'en');

      if (schedulerInterval) {
        clearInterval(schedulerInterval);
        schedulerInterval = null;
        if (btn) btn.textContent = isEn ? '▶️ Resume CPU Scheduling' : '▶️ تشغيل محاكاة الجدولة الزمنية';
        if (log) log.textContent = isEn ? 'Scheduler paused.' : 'تم إيقاف الجدولة مؤقتاً.';
        return;
      }

      if (btn) btn.textContent = isEn ? '⏸️ Pause Scheduling' : '⏸️ إيقاف مؤقت للجدولة';

      schedulerInterval = setInterval(() => {
        schedulerStep = (schedulerStep + 1) % 3;
        const p1 = document.getElementById('barProc1');
        const p2 = document.getElementById('barProc2');
        const p3 = document.getElementById('barProc3');
        const s1 = document.getElementById('stateProc1');
        const s2 = document.getElementById('stateProc2');
        const s3 = document.getElementById('stateProc3');

        if (schedulerStep === 0) {
          if (p1) p1.style.width = '85%';
          if (p2) p2.style.width = '20%';
          if (p3) p3.style.width = '40%';
          if (s1) { s1.className = 'tag hard'; s1.textContent = isEn ? 'Running (Active)' : 'يعمل الآن (Active)'; }
          if (s2) { s2.className = 'tag easy'; s2.textContent = isEn ? 'Waiting' : 'في الانتظار'; }
          if (s3) { s3.className = 'tag easy'; s3.textContent = isEn ? 'Waiting' : 'في الانتظار'; }
          if (log) log.textContent = isEn ? 'CPU Time Slice assigned to Process 1 (VS Code). Executing compiler logic...' : 'شريحة المعالج الزمنية مخصصة للعملية 1 (VS Code): تنفيذ وتحليل الكود...';
        } else if (schedulerStep === 1) {
          if (p1) p1.style.width = '30%';
          if (p2) p2.style.width = '90%';
          if (p3) p3.style.width = '25%';
          if (s1) { s1.className = 'tag easy'; s1.textContent = isEn ? 'Waiting' : 'في الانتظار'; }
          if (s2) { s2.className = 'tag hard'; s2.textContent = isEn ? 'Running (Active)' : 'يعمل الآن (Active)'; }
          if (s3) { s3.className = 'tag easy'; s3.textContent = isEn ? 'Waiting' : 'في الانتظار'; }
          if (log) log.textContent = isEn ? 'CPU Context Switch to Process 2 (Chrome). Rendering web page DOM...' : 'التبديل إلى العملية 2 (Chrome Browser): رسم عناصر صفحة الويب...';
        } else {
          if (p1) p1.style.width = '15%';
          if (p2) p2.style.width = '35%';
          if (p3) p3.style.width = '80%';
          if (s1) { s1.className = 'tag easy'; s1.textContent = isEn ? 'Waiting' : 'في الانتظار'; }
          if (s2) { s2.className = 'tag easy'; s2.textContent = isEn ? 'Waiting' : 'في الانتظار'; }
          if (s3) { s3.className = 'tag hard'; s3.textContent = isEn ? 'Running (Active)' : 'يعمل الآن (Active)'; }
          if (log) log.textContent = isEn ? 'CPU Context Switch to Process 3 (Media Player). Decoding audio stream...' : 'التبديل إلى العملية 3 (Media Player): فك تشفير وتدفق الصوت...';
        }
      }, 1200);
    }


    // 6. RENDERING VIEWS & INTERACTIVE QUESTION TYPES
    // =========================================================================
    const views = {
      lectures: document.getElementById('viewLectures'),
      lec1: document.getElementById('viewLec1'),
      lec2: document.getElementById('viewLec2'),
      lec4: document.getElementById('viewLec4'),
      stages: document.getElementById('viewStages'),
      sheet: document.getElementById('viewSheet'),
      calc: document.getElementById('viewCalc'),
      mistakes: document.getElementById('viewMistakes'),
      exam: document.getElementById('viewExam'),
      arena: document.getElementById('viewArena'),
      summary: document.getElementById('viewSummary')
    };

    function showView(name) {
      Object.keys(views).forEach(k => views[k].classList.toggle('hidden', k !== name));
      const inGame = (name === 'arena' || name === 'summary');
      document.getElementById('mainNav').classList.toggle('hidden', inGame);
      if (!inGame) {
        document.querySelectorAll('.nav-btn').forEach(b => {
          const v = (b.dataset && b.dataset.view) ? b.dataset.view : (b.getAttribute ? b.getAttribute('data-view') : '');
          b.classList.toggle('active', v === name);
        });
        if (['lec1', 'lec2', 'lec4'].includes(name)) {
          const lecTab = document.getElementById('navTabLectures');
          if (lecTab) lecTab.classList.add('active');
        }
      }
      if (name === 'lectures') renderLecturesDashboard();
      if (name === 'lec1') { renderLec1Guide(); renderLec1Questions(); renderLec1Written(); updatePcEvaluator(); }
      if (name === 'lec2') { renderLec2Guide(); renderLec2Questions(); renderLec2Written(); }
      if (name === 'stages') renderStagesDashboard();
      if (name === 'sheet') renderSheetDashboard();
      if (name === 'lec4') { renderLec4Guide(); renderLec4Questions(); renderLec4Flowcharts(); }
      if (name === 'mistakes') renderMistakesHub();
    }

    function renderHud() {
      const isEn = (currentLang === 'en');
      const elXp = document.getElementById('hudXp');
      if (elXp) elXp.textContent = state.xp;
      const elStreak = document.getElementById('hudStreak');
      if (elStreak) elStreak.textContent = state.streak;
      let rankName = isEn ? (RANKS[0].titleEn || RANKS[0].title) : RANKS[0].title;
      for (const r of RANKS) {
        if (state.xp >= r.minXp) rankName = isEn ? (r.titleEn || r.title) : r.title;
      }
      const elRank = document.getElementById('hudRank');
      if (elRank) elRank.textContent = rankName;
      const badge = document.getElementById('mistakeCountBadge');
      if (badge) badge.textContent = state.mistakes ? state.mistakes.length : 0;
    }

    function renderStagesDashboard() {
      const isEn = (currentLang === 'en');
      const totalLevels = STAGES.length * 3;
      const doneLevels = Object.keys(state.completed).length;
      const pct = Math.round((doneLevels / totalLevels) * 100);
      document.getElementById('masteryPercent').textContent = pct + '%';
      document.getElementById('masteryBar').style.width = pct + '%';
      document.getElementById('masterySubtitle').textContent = isEn
        ? `Completed ${doneLevels} of ${totalLevels} practice levels across all 12 stages.`
        : `أنجزت ${doneLevels} من أصل ${totalLevels} مستوى تدريبي عبر المراحل الـ 12.`;

      // Render Number Systems Architecture Diagram
      const mapBox = document.getElementById('systemsMapBox');
      if (mapBox) {
        mapBox.innerHTML = `
          <div class="systems-map-head">
            <strong style="font-size:0.96rem;color:var(--text);">
              🗺️ ${isEn ? 'Visual Map of Number Systems & Conversion Pathways' : 'الخريطة البصرية لعلاقات الأنظمة العددية ومسارات التحويل الـ 12'}
            </strong>
            <div class="systems-legend">
              <span class="legend-chip" style="border-color:var(--orange);color:var(--orange-fg);">🔟 ${isEn ? 'Decimal (10)' : 'عشري (10)'}</span>
              <span class="legend-chip" style="border-color:var(--accent);color:var(--accent-fg);">⚡ ${isEn ? 'Binary (2)' : 'ثنائي (2)'}</span>
              <span class="legend-chip" style="border-color:var(--warn);color:var(--warn-fg);">🔢 ${isEn ? 'Octal (8)' : 'ثماني (8)'}</span>
              <span class="legend-chip" style="border-color:var(--purple);color:var(--purple-fg);">🌉 ${isEn ? 'Hex / Bridge (16)' : 'سادس عشر / جسر (16)'}</span>
            </div>
          </div>
          ${getNumberSystemsMapSvg(isEn)}
        `;
      }

      // Badges
      const badgesRow = document.getElementById('badgesRow');
      badgesRow.innerHTML = ACHIEVEMENTS.map(a => {
        const on = state.badges.includes(a.id);
        const label = isEn ? (a.labelEn || a.label) : a.label;
        const desc = isEn ? (a.descEn || a.desc) : a.desc;
        return `<span class="ach-badge ${on ? 'unlocked' : ''}" title="${desc}">${label}</span>`;
      }).join('');

      // Helper to generate a single conversion card
      function renderCard(st) {
        const eDone = !!state.completed[`${st.id}_easy`];
        const mDone = !!state.completed[`${st.id}_medium`];
        const hDone = !!state.completed[`${st.id}_hard`];
        const stars = (eDone ? 1 : 0) + (mDone ? 1 : 0) + (hDone ? 1 : 0);
        const titleText = isEn ? st.en : st.title;
        const subTitleText = isEn ? `Stage ${st.num} • Standard Numeral Conversion` : `المرحلة ${st.num} • تحويل أنظمة معتمد`;
        const descHtml = isEn && st.shortDescEn ? decorateHtmlWithGlossary(st.shortDescEn) : st.shortDesc;
        return `
          <div class="stage-card" data-category="${st.category}" id="stageCard_${st.id}">
            <!-- Card Head -->
            <div>
              <div class="stage-head">
                <span class="stage-num">${isEn ? `Conversion ${st.num} • ${st.en}` : `التحويل ${st.num} • ${st.title}`}</span>
                <span class="stage-stars">
                  <span class="${stars >= 1 ? 'lit' : ''}">★</span>
                  <span class="${stars >= 2 ? 'lit' : ''}">★</span>
                  <span class="${stars >= 3 ? 'lit' : ''}">★</span>
                </span>
              </div>
              <div class="stage-title">${titleText}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">${subTitleText}</div>
              <p class="stage-desc">${descHtml}</p>
              <div class="stage-card-visual">${getStageCardDiagramSvg(st.id, isEn)}</div>
            </div>

            <!-- زر الشرح لوحده -->
            <button type="button" class="btn btn-warn btn-sm btn-full" onclick="openGuide('${st.id}')" style="font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;margin:4px 0 2px;">
              ${isEn ? '📖 Academic Method & Solved Example' : '📖 شرح طريقة الحل والمثال المحلول'}
            </button>

            <!-- صندوق حل التدريبات -->
            <div class="card-practice-box">
              <div class="card-practice-title" style="font-size:0.8rem;font-weight:700;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
                <span>${isEn ? '🎯 Interactive Practice:' : '🎯 حل تدريبات تفاعلية:'}</span>
                <span style="font-size:0.75rem;color:var(--text-muted);">${stars} ${isEn ? 'of 3 Stars' : 'من 3 نجوم'}</span>
              </div>
              <div class="diff-row">
                <button class="diff-btn ${eDone ? 'done' : ''}" onclick="startStageSession('${st.id}','easy')">${eDone ? '✓ ' : ''}${isEn ? 'Easy' : 'سهل'}</button>
                <button class="diff-btn ${mDone ? 'done' : ''}" onclick="startStageSession('${st.id}','medium')">${mDone ? '✓ ' : ''}${isEn ? 'Medium' : 'متوسط'}</button>
                <button class="diff-btn ${hDone ? 'done' : ''}" onclick="startStageSession('${st.id}','hard')">${hDone ? '✓ ' : ''}${isEn ? 'Hard' : 'صعب'}</button>
              </div>
              ${st.sheetSecNum ? `
                <button class="btn-sheet-drill" onclick="startSheetSectionSession(${st.sheetSecNum})" title="${isEn ? 'Solve sheet exercises for this conversion' : 'حل أسئلة هذا التحويل من شيت التحويلات المعتمد'}">
                  ${isEn ? `📝 Solve Sheet Exercises (Sec ${st.sheetSecNum})` : `📝 حل مسائل شيت الكلية لهذا التحويل (قسم ${st.sheetSecNum})`}
                </button>
              ` : ''}
            </div>
          </div>
        `;
      }

      function getStageCategory(st) {
        return st.category || (st.num <= 6 ? 'dec' : (st.num <= 10 ? 'bin' : 'bridge'));
      }
      const decStages = STAGES.filter(s => getStageCategory(s) === 'dec');
      const binStages = STAGES.filter(s => getStageCategory(s) === 'bin');
      const bridgeStages = STAGES.filter(s => getStageCategory(s) === 'bridge');

      const container = document.getElementById('stageGrid');
      container.innerHTML = `
        <div class="section-divider" data-tone="orange" data-divider-for="dec">
          <span class="divider-line divider-line-start"></span>
          <span class="divider-pill">
            <span class="divider-dot"></span>
            <span class="divider-label">${isEn ? '🔟 Part 1 • Decimal Conversions (Base 10)' : '🔟 القسم الأول • من وإلى النظام العشري'}</span>
            <span class="divider-dot"></span>
          </span>
          <span class="divider-line divider-line-end"></span>
        </div>

        <!-- القسم 1: من وإلى النظام العشري -->
        <div class="conversion-section" data-section="dec" id="sec_dec">
          <div class="conversion-section-header" style="border-inline-start:4px solid var(--orange);">
            <div style="display:flex;align-items:center;gap:12px;">
              <span class="conv-sec-icon" style="background:var(--orange-soft);color:var(--orange-fg);">🔟</span>
              <div>
                <h3 style="font-size:1.18rem;font-weight:800;color:var(--orange-fg);margin-bottom:2px;">${isEn ? 'Conversions To and From Decimal (Base 10)' : 'التحويلات من وإلى النظام العشري'}</h3>
                <p style="font-size:0.83rem;color:var(--text-muted);">${isEn ? 'Integer and fractional conversions between Decimal and (Binary, Octal, Hexadecimal) via weights, successive division, and multiplication.' : 'تحويل الأعداد الصحيحة والكسور بين العشري وكل من (الثنائي، الثماني، السادس عشر) بالأوزان والقسمة والضرب.'}</p>
              </div>
            </div>
            <span class="tag orange" style="font-size:0.82rem;">${isEn ? '6 Conversions' : '6 تحويلات'}</span>
          </div>
          <div class="stage-grid">
            ${decStages.map(renderCard).join('')}
          </div>
        </div>

        <div class="section-divider" data-tone="emerald" data-divider-for="bin">
          <span class="divider-line divider-line-start"></span>
          <span class="divider-pill">
            <span class="divider-dot"></span>
            <span class="divider-label">${isEn ? '⚡ Part 2 • Direct Binary Conversions (Base 2)' : '⚡ القسم الثاني • التحويلات المباشرة للثنائي'}</span>
            <span class="divider-dot"></span>
          </span>
          <span class="divider-line divider-line-end"></span>
        </div>

        <!-- القسم 2: من وإلى النظام الثنائي المباشر -->
        <div class="conversion-section" data-section="bin" id="sec_bin">
          <div class="conversion-section-header" style="border-inline-start:4px solid var(--accent);">
            <div style="display:flex;align-items:center;gap:12px;">
              <span class="conv-sec-icon" style="background:var(--accent-soft);color:var(--accent-fg);">⚡</span>
              <div>
                <h3 style="font-size:1.18rem;font-weight:800;color:var(--accent-fg);margin-bottom:2px;">${isEn ? 'Direct Conversions To and From Binary (Base 2)' : 'التحويلات المباشرة من وإلى النظام الثنائي'}</h3>
                <p style="font-size:0.83rem;color:var(--text-muted);">${isEn ? 'Bit grouping and expansion for Octal (3-bit chunks: 4-2-1) and Hexadecimal (4-bit chunks: 8-4-2-1).' : 'فك وتجميع خانات الثماني (3 بت بأوزان 4 2 1) وخانات السادس عشر (4 بت بأوزان 8 4 2 1).'}</p>
              </div>
            </div>
            <span class="tag easy" style="font-size:0.82rem;">${isEn ? '4 Conversions' : '4 تحويلات'}</span>
          </div>
          <div class="stage-grid">
            ${binStages.map(renderCard).join('')}
          </div>
        </div>

        <div class="section-divider" data-tone="purple" data-divider-for="bridge">
          <span class="divider-line divider-line-start"></span>
          <span class="divider-pill">
            <span class="divider-dot"></span>
            <span class="divider-label">${isEn ? '🌉 Part 3 • The Binary Bridge (Octal ↔ Hex)' : '🌉 القسم الثالث • الجسر الثنائي (ثماني ⟷ سادس عشر)'}</span>
            <span class="divider-dot"></span>
          </span>
          <span class="divider-line divider-line-end"></span>
        </div>

        <!-- القسم 3: الجسر الثنائي بين الثماني والسادس عشر -->
        <div class="conversion-section" data-section="bridge" id="sec_bridge">
          <div class="conversion-section-header" style="border-inline-start:4px solid var(--purple);">
            <div style="display:flex;align-items:center;gap:12px;">
              <span class="conv-sec-icon" style="background:var(--purple-soft);color:var(--purple-fg);">🌉</span>
              <div>
                <h3 style="font-size:1.18rem;font-weight:800;color:var(--purple-fg);margin-bottom:2px;">${isEn ? 'Octal ↔ Hexadecimal Conversions (The Binary Bridge)' : 'التحويلات بين الثماني والسادس عشر (الجسر الثنائي)'}</h3>
                <p style="font-size:0.83rem;color:var(--text-muted);">${isEn ? 'Two-step conversion using the Binary system as a mandatory interactive bridge (3 bits ⟷ 4 bits).' : 'التحويل بخطوتين متتاليتين عبر النظام الثنائي كمحطة وسيطة تفاعلية (3 بت ⟷ 4 بت).'}</p>
              </div>
            </div>
            <span class="tag adaptive" style="font-size:0.82rem;">${isEn ? '2 Conversions (Binary Bridge)' : 'تحويلان (الجسر الأكاديمي)'}</span>
          </div>
          <div class="stage-grid">
            ${bridgeStages.map(renderCard).join('')}
          </div>
        </div>
      `;

      if (typeof filterStageCards === 'function') {
        filterStageCards('current');
      }
    }


    function renderMistakesHub() {
      const box = document.getElementById('viewMistakes');
      const isEn = (currentLang === 'en');
      if (!state.mistakes.length) {
        box.innerHTML = `
          <div class="empty-state">
            <div style="font-size:2.5rem;margin-bottom:8px;">✨</div>
            <h2 style="margin-bottom:6px;">${isEn ? 'Your mistake log is completely clean!' : 'سجل أخطائك نظيف تمامًا!'}</h2>
            <p style="color:var(--text-muted);margin-bottom:16px;">${isEn ? 'When you make an error in any challenge, it will be automatically recorded here so you can practice targeted questions until mastered.' : 'عندما تخطئ في أي تحدٍ، سيُحفظ هنا تلقائيًا لنُعيد تدريبك عليه بأسئلة جديدة حتى تتقنه.'}</p>
            <button class="btn btn-primary" onclick="showView('stages')">${isEn ? 'Go to Practice Stages' : 'الانتقال للمراحل التدريبية'}</button>
          </div>
        `;
        return;
      }

      const itemsHtml = state.mistakes.map(m => {
        const st = STAGES.find(s => s.id === m.stageId);
        const lec = (typeof COURSE_LECTURES !== 'undefined') ? COURSE_LECTURES.find(l => l.id === m.stageId) : null;
        const stageName = st ? (isEn ? st.en : st.title) : (lec ? (isEn ? lec.en : lec.title) : m.stageId);
        const skillLabel = m.skillLabel || (isEn ? 'General practice' : 'تدريب عام');
        return `
          <div class="diag-item">
            <div>
              <strong>${stageName}</strong>
              <div style="font-size:0.84rem;color:var(--text-muted);">${skillLabel}</div>
            </div>
            <span class="tag hard">${isEn ? 'Mistake Count: ' + m.count : 'تكرر الخطأ: ' + m.count}</span>
          </div>
        `;
      }).join('');

      box.innerHTML = `
        <div class="arena" style="max-width:720px;margin:0 auto;">
          <h2 style="margin-bottom:6px;">${isEn ? '🎯 Review & Practice Targeted Mistakes' : '🎯 مراجعة الأجزاء التي أخطأت فيها'}</h2>
          <p style="color:var(--text-muted);margin-bottom:16px;">${isEn ? `Identified <strong>${state.mistakes.length}</strong> skills needing reinforcement. Start a targeted session with new challenges on these concepts.` : `تم رصد <strong>${state.mistakes.length}</strong> مهارة تحتاج لتدريب إضافي. ابدأ جلسة التصحيح لتدريبك بأسئلة جديدة على هذه النقاط بالتحديد.`}</p>
          <div class="diag-list" style="max-width:100%;margin-bottom:18px;">${itemsHtml}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-accent" onclick="startMistakeSession()">${isEn ? '🚀 Start Mistake Correction Session' : '🚀 ابدأ جلسة تصحيح الأخطاء'}</button>
            <button class="btn btn-outline" onclick="showView('stages')">${isEn ? 'Back to Stages' : 'العودة للمراحل'}</button>
          </div>
        </div>
      `;
    }


    function renderCurrentQuestion() {
      const q = session.queue[session.index];
      session.attemptsOnCurrent = 0;
      session.resolvedCurrent = false;
      session.currentSelection = null;
      session.stageId = q.stageId;
      const isEn = (currentLang === 'en');

      document.getElementById('arenaTitle').textContent = isEn ? (session.titleEn || session.title) : session.title;
      document.getElementById('qCounterText').textContent = isEn
        ? `Challenge ${session.index + 1} of ${session.queue.length}`
        : `التحدي ${session.index + 1} من ${session.queue.length}`;
      document.getElementById('sessionScoreText').textContent = isEn
        ? `Correct First Try: ${session.correctFirstTry}`
        : `الإجابات الصحيحة: ${session.correctFirstTry}`;
      document.getElementById('arenaProgressBar').style.width =
        Math.round((session.index / session.queue.length) * 100) + '%';

      // Tags
      const diffMap = isEn
        ? { easy: 'Easy Level', medium: 'Medium Level', hard: 'Hard Level', sheet: 'Tutorial Sheet' }
        : { easy: 'مستوى سهل', medium: 'مستوى متوسط', hard: 'مستوى صعب', sheet: 'شيت الكلية' };
      const st = STAGES.find(s => s.id === q.stageId);
      const stageTitle = st ? (isEn ? st.en : st.title) : (q.sheetSectionTitle || (isEn ? "Concepts & Systems" : "مفاهيم وأنظمة"));
      let metaHtml = `<span class="tag">${stageTitle}</span>`;
      if (q.fromSheet) metaHtml += `<span class="tag" style="background:var(--warn-soft);color:var(--warn-fg);border:1px solid var(--warn);">${isEn ? '🏫 Tutorial Sheet 3' : '🏫 شيت الكلية (توتوريال 3)'}</span>`;
      metaHtml += `<span class="tag ${q.difficulty}">${diffMap[q.difficulty] || (isEn ? 'Mixed' : 'مختلط')}</span>`;
      if (q.isVideoExample) metaHtml += `<span class="tag video-ex">${isEn ? '📌 Standard Example' : '📌 مثال نموذجي'}</span>`;
      if (q.isAdaptive) metaHtml += `<span class="tag adaptive">${isEn ? '🧠 Adaptive Practice' : '🧠 تدريب تكيّفي لتثبيت الفكرة'}</span>`;
      if (q.isTrap) metaHtml += `<span class="tag hard">${isEn ? '🛡️ Trap Detector' : '🛡️ تحدي كشف الخطأ'}</span>`;
      document.getElementById('qMetaRow').innerHTML = metaHtml;

      const promptHtml = isEn ? translatePromptToEn(q.prompt) : q.prompt;
      document.getElementById('qPrompt').innerHTML = isEn ? decorateHtmlWithGlossary(promptHtml) : promptHtml;
      document.getElementById('qDisplayArea').innerHTML = q.displayHtml || '';

      const area = document.getElementById('interactiveArea');
      area.innerHTML = '';
      document.getElementById('feedbackArea').classList.add('hidden');
      document.getElementById('feedbackArea').innerHTML = '';
      document.getElementById('submitBar').classList.remove('hidden');

      const checkBtn = document.getElementById('btnCheckAnswer');
      if (checkBtn) {
        checkBtn.disabled = false;
        checkBtn.textContent = isEn ? '✓ Check Answer' : '✓ تحقق من الإجابة';
      }
      const giveUpBtn = document.getElementById('btnGiveUpShowSol');
      if (giveUpBtn) {
        giveUpBtn.disabled = false;
        giveUpBtn.textContent = isEn ? '💡 Give Up / Show Steps' : '💡 استسلام / عرض طريقة الحل';
      }
      const hintBtn = document.getElementById('btnHint');
      if (hintBtn) {
        hintBtn.textContent = isEn ? '💡 Hint' : '💡 تلميح';
      }

      // Scratchpad content tailored to current stage
      const sp = document.getElementById('scratchpadBox');
      sp.classList.add('hidden');
      if (q.stageId === 'hex2bin' || q.stageId === 'bin2hex') {
        sp.innerHTML = isEn ? `
          <div><strong>Exam Scratchpad (Hexadecimal Symbols):</strong></div>
          <div class="hex-strip">
            <span class="hex-chip">A=10</span><span class="hex-chip">B=11</span>
            <span class="hex-chip">C=12</span><span class="hex-chip">D=13</span>
            <span class="hex-chip">E=14</span><span class="hex-chip">F=15</span>
          </div>
          <div style="text-align:center;margin-top:6px;">Group Bit Weights (4 bits): <span class="mono">8 &nbsp; 4 &nbsp; 2 &nbsp; 1</span></div>
        ` : `
          <div><strong>مسودة هامش الامتحان (حروف السادس عشر):</strong></div>
          <div class="hex-strip">
            <span class="hex-chip">A=10</span><span class="hex-chip">B=11</span>
            <span class="hex-chip">C=12</span><span class="hex-chip">D=13</span>
            <span class="hex-chip">E=14</span><span class="hex-chip">F=15</span>
          </div>
          <div style="text-align:center;margin-top:6px;">أوزان المجموعة (4 خانات): <span class="mono">8 &nbsp; 4 &nbsp; 2 &nbsp; 1</span></div>
        `;
      } else if (q.stageId === 'oct2bin' || q.stageId === 'bin2oct') {
        sp.innerHTML = isEn
          ? `<div style="text-align:center;"><strong>Octal Scratchpad:</strong> Each digit = 3 bits with weights <span class="mono">4 &nbsp; 2 &nbsp; 1</span> • Grouping is always right-to-left.</div>`
          : `<div style="text-align:center;"><strong>مسودة الثماني:</strong> كل رقم = 3 خانات بأوزان <span class="mono">4 &nbsp; 2 &nbsp; 1</span> • التجميع دائمًا من اليمين لليسار.</div>`;
      } else if (q.stageId === 'oct2hex' || q.stageId === 'hex2oct') {
        sp.innerHTML = isEn ? `
          <div><strong>Binary Bridge Scratchpad (Octal ↔ Hexadecimal):</strong></div>
          <div class="hex-strip">
            <span class="hex-chip">A=10</span><span class="hex-chip">B=11</span>
            <span class="hex-chip">C=12</span><span class="hex-chip">D=13</span>
            <span class="hex-chip">E=14</span><span class="hex-chip">F=15</span>
          </div>
          <div style="text-align:center;margin-top:6px;">
            Octal: 3 bits (<span class="mono">4 2 1</span>) &nbsp;⟷&nbsp; Hexadecimal: 4 bits (<span class="mono">8 4 2 1</span>)
          </div>
          <div style="text-align:center;font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
            Grouping always starts from the right; pad with leading zeros on the far left only.
          </div>
        ` : `
          <div><strong>مسودة الجسر الثنائي (الثماني ↔ السادس عشر):</strong></div>
          <div class="hex-strip">
            <span class="hex-chip">A=10</span><span class="hex-chip">B=11</span>
            <span class="hex-chip">C=12</span><span class="hex-chip">D=13</span>
            <span class="hex-chip">E=14</span><span class="hex-chip">F=15</span>
          </div>
          <div style="text-align:center;margin-top:6px;">
            الثماني: 3 خانات (<span class="mono">4 2 1</span>) &nbsp;⟷&nbsp; السادس عشر: 4 خانات (<span class="mono">8 4 2 1</span>)
          </div>
          <div style="text-align:center;font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
            التجميع دائمًا يبدأ من اليمين، وإكمال الأصفار يكون على أقصى اليسار فقط.
          </div>
        `;
      } else {
        sp.innerHTML = isEn
          ? `<div style="text-align:center;"><strong>Powers of 2:</strong> <span class="mono">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span> • Fractions: <span class="mono">0.5 | 0.25 | 0.125</span></div>`
          : `<div style="text-align:center;"><strong>أوزان قوى 2:</strong> <span class="mono">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span> • الكسور: <span class="mono">0.5 | 0.25 | 0.125</span></div>`;
      }

      // Render Interactive Widget by Question Type
      if (q.type === 'switchboard_dec') {
        renderSwitchboardDec(q, area);
      } else if (q.type === 'switchboard_grouped') {
        renderSwitchboardGrouped(q, area);
      } else if (q.type === 'bridge_interactive') {
        renderBridgeInteractive(q, area);
      } else if (q.type === 'bridge_two_inputs') {
        renderBridgeTwoInputs(q, area);
      } else if (q.type === 'highlight_sum') {
        renderHighlightSum(q, area);
      } else if (q.type === 'grouping') {
        renderGroupingWorkshop(q, area);
      } else if (q.type === 'typing') {
        renderTypingWidget(q, area);
      } else if (q.type === 'choice') {
        renderChoiceWidget(q, area);
      }
    }


    function renderSwitchboardDec(q, area) {
      const isEn = (currentLang === 'en');
      const weights = [];
      for (let i = q.bitCount - 1; i >= 0; i--) weights.push(Math.pow(2, i));
      const bits = new Array(q.bitCount).fill(0);
      session.currentSelection = bits;

      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="switch-groups">
          <div class="switch-group">
            <div class="bit-row" id="decBitRow">
              ${weights.map((w, idx) => `
                <div class="bit-cell">
                  <span class="bit-weight">${q.showWeights ? w : '2^' + (q.bitCount - 1 - idx)}</span>
                  <button type="button" class="bit-btn" data-idx="${idx}">0</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
        <div class="live-preview" id="decLivePreview">
          ${isEn ? 'Current Binary:' : 'الرقم الثنائي الحالي:'} <strong>${bits.join('')}</strong>
          ${q.showSumHint ? ` | ${isEn ? 'Decimal Sum:' : 'المجموع العشري:'} <strong>0</strong> (${isEn ? 'Target: ' + q.targetNum : 'المطلوب: ' + q.targetNum})` : ''}
        </div>
      `;

      const btns = wrap.querySelectorAll('.bit-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          bits[idx] = bits[idx] === 1 ? 0 : 1;
          btn.textContent = bits[idx];
          btn.classList.toggle('active', bits[idx] === 1);

          let sum = 0;
          bits.forEach((b, i) => { if (b) sum += weights[i]; });
          const binStr = bits.join('');
          const isMatch = sum === q.targetNum;

          const previewEl = wrap.querySelector('#decLivePreview');
          if (previewEl) {
            previewEl.innerHTML = `
              ${isEn ? 'Current Binary:' : 'الرقم الثنائي الحالي:'} <strong>${binStr}</strong>
              ${q.showSumHint ? ` | ${isEn ? 'Decimal Sum:' : 'المجموع العشري:'} <strong style="color:${isMatch ? 'var(--accent-fg)' : 'var(--warn)'}">${sum}</strong> (${isMatch ? (isEn ? '✅ Matches Target' : '✅ مطابق للمطلوب') : (isEn ? 'Target: ' + q.targetNum : 'المطلوب: ' + q.targetNum)})` : ''}
            `;
          }
        });
      });

      area.appendChild(wrap);
    }

    function renderSwitchboardGrouped(q, area) {
      const isEn = (currentLang === 'en');
      const groupsBits = q.symbols.map(() => new Array(q.groupSize).fill(0));
      session.currentSelection = groupsBits;

      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="switch-groups">
          ${q.symbols.map((sym, gIdx) => `
            <div class="switch-group">
              <div class="switch-group-label">${isEn ? `Symbol: ${sym}` : `الرمز: ${sym}`}</div>
              <div class="bit-row">
                ${q.weights.map((w, bIdx) => `
                  <div class="bit-cell">
                    <span class="bit-weight">${w}</span>
                    <button type="button" class="bit-btn" data-group="${gIdx}" data-idx="${bIdx}">0</button>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="live-preview" id="groupedLivePreview">
          ${isEn ? 'Assembled Binary:' : 'الناتج الثنائي المُجمّع:'} <strong>${groupsBits.map(g => g.join('')).join(' ')}</strong>
        </div>
      `;

      const btns = wrap.querySelectorAll('.bit-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const gIdx = Number(btn.dataset.group);
          const bIdx = Number(btn.dataset.idx);
          groupsBits[gIdx][bIdx] = groupsBits[gIdx][bIdx] === 1 ? 0 : 1;
          btn.textContent = groupsBits[gIdx][bIdx];
          btn.classList.toggle('active', groupsBits[gIdx][bIdx] === 1);

          const fullBin = groupsBits.map(g => g.join('')).join(' ');
          const previewEl = wrap.querySelector('#groupedLivePreview');
          if (previewEl) {
            previewEl.innerHTML = `${isEn ? 'Assembled Binary:' : 'الناتج الثنائي المُجمّع:'} <strong>${fullBin}</strong>`;
          }
        });
      });

      area.appendChild(wrap);
    }

    function renderBridgeInteractive(q, area) {
      const isEn = (currentLang === 'en');
      session.bridgeSrcBits = q.symbols.map(() => new Array(q.srcGroupSize).fill(0));
      session.currentSelection = session.bridgeSrcBits;

      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="bridge-steps-card" style="margin-top:10px;">
          <!-- Step 1: Bits expansion -->
          <div class="bridge-step-item">
            <div class="step-badge">${isEn ? `Step 1: Expand each symbol into ${q.srcGroupSize} binary bits:` : `الخطوة 1: فك كل رمز إلى ${q.srcGroupSize} خانات ثنائية:`}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">
              ${isEn ? 'Click bit buttons to light up weights matching each symbol exactly:' : 'اضغط على أزرار الخانات لتنوير الأوزان التي تعطي قيمة كل رمز بالضبط:'}
            </div>
            <div class="switch-groups" style="justify-content:center;">
              ${q.symbols.map((sym, gIdx) => `
                <div class="switch-group">
                  <div class="switch-group-label">${isEn ? `Symbol: ${sym}` : `الرمز: ${sym}`}</div>
                  <div class="bit-row">
                    ${q.srcWeights.map((w, bIdx) => `
                      <div class="bit-cell">
                        <span class="bit-weight">${w}</span>
                        <button type="button" class="bit-btn bridge-src-btn" data-group="${gIdx}" data-idx="${bIdx}">0</button>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="live-preview" id="bridgeSrcPreview" style="margin-top:10px;">
              ${isEn ? 'Resulting Binary Sequence from Expansion:' : 'السلسلة الثنائية الناتجة عن فكك:'} <strong id="bridgeBinSeqText">${session.bridgeSrcBits.map(g => g.join('')).join('')}</strong>
            </div>
          </div>

          <!-- Step 2: Target symbols regrouping -->
          <div class="bridge-step-item" style="border-top:1px dashed var(--border);padding-top:14px;margin-top:14px;">
            <div class="step-badge">${isEn ? `Step 2: Regroup bits from the right into (${q.targetGroupSize}-bit groups):` : `الخطوة 2: تجميع الخانات من اليمين لمجموعات (${q.targetGroupSize} خانات):`}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">
              ${isEn ? 'Group the bits from the right and enter the symbol for each group in its field:' : 'قسّم السلسلة التي كوّنتها من اليمين واكتب رمز كل مجموعة في المربع المخصص:'}
            </div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;direction:ltr;">
              ${new Array(q.targetGroupsCount).fill(0).map((_, gIdx) => `
                <div style="text-align:center;">
                  <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">${isEn ? 'Group ' + (q.targetGroupsCount - gIdx) : 'مجموعة ' + (q.targetGroupsCount - gIdx)}</div>
                  <input type="text" class="answer-input bridge-target-field" data-tidx="${gIdx}" maxlength="1" style="width:58px;height:52px;font-size:1.35rem;text-align:center;font-weight:900;text-transform:uppercase;" />
                </div>
              `).join('')}
            </div>
            ${q.targetBase === 16 ? `
              <div class="hex-strip" style="margin-top:12px;">
                <span style="font-size:0.8rem;color:var(--text-muted);margin-left:8px;">${isEn ? 'Hex Symbols:' : 'حروف السادس عشر:'}</span>
                <span class="hex-chip">A=10</span><span class="hex-chip">B=11</span><span class="hex-chip">C=12</span>
                <span class="hex-chip">D=13</span><span class="hex-chip">E=14</span><span class="hex-chip">F=15</span>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const srcBtns = wrap.querySelectorAll('.bridge-src-btn');
      srcBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const gIdx = Number(btn.dataset.group);
          const bIdx = Number(btn.dataset.idx);
          session.bridgeSrcBits[gIdx][bIdx] = session.bridgeSrcBits[gIdx][bIdx] === 1 ? 0 : 1;
          btn.textContent = session.bridgeSrcBits[gIdx][bIdx];
          btn.classList.toggle('active', session.bridgeSrcBits[gIdx][bIdx] === 1);

          const fullBin = session.bridgeSrcBits.map(g => g.join('')).join('');
          const seqEl = wrap.querySelector('#bridgeBinSeqText');
          if (seqEl) seqEl.textContent = fullBin;
        });
      });

      area.appendChild(wrap);
    }

    function renderBridgeTwoInputs(q, area) {
      const isEn = (currentLang === 'en');
      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="bridge-steps-card" style="margin-top:10px;">
          <div class="bridge-step-item">
            <div class="step-badge">${isEn ? 'Step 1: Enter resulting intermediate binary sequence (Binary Bridge):' : 'الخطوة 1: اكتب السلسلة الثنائية الناتجة (الجسر الثنائي)'}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px;">
              ${isEn ? 'Expand each symbol on your scratchpad, then type the binary sequence here:' : 'فك كل رمز على مسودة هامشك واكتب السلسلة الثنائية هنا:'}
            </div>
            <input type="text" id="bridgeBinInp" class="answer-input" placeholder="${isEn ? 'e.g. 111101100' : 'مثال: 1100001011'}" style="text-align:center;direction:ltr;font-family:Consolas,monospace;font-size:1.15rem;" autocomplete="off" />
          </div>

          <div class="bridge-step-item" style="border-top:1px dashed var(--border);padding-top:14px;margin-top:14px;">
            <div class="step-badge">${isEn ? 'Step 2: Enter final result in target base:' : 'الخطوة 2: اكتب الناتج النهائي في النظام الهدف'}</div>
            <input type="text" id="bridgeFinalInp" class="answer-input" placeholder="${isEn ? 'Type result here...' : 'اكتب الناتج هنا...'}" style="text-align:center;direction:ltr;font-family:Consolas,monospace;font-size:1.3rem;font-weight:900;text-transform:uppercase;" autocomplete="off" />
          </div>
        </div>

        <div class="keypad" id="virtualKeypad" style="margin-top:12px;">
          ${(q.keypad || ['0','1']).map(k => `<button type="button" class="key-btn" data-key="${k}">${k}</button>`).join('')}
          <button type="button" class="key-btn wide" data-key="SPACE">${isEn ? 'Space' : 'مسافة'}</button>
          <button type="button" class="key-btn wide" data-key="BACKSPACE">${isEn ? '⌫ Backspace' : '⌫ مسح'}</button>
        </div>
      `;

      const binInp = wrap.querySelector('#bridgeBinInp');
      const finInp = wrap.querySelector('#bridgeFinalInp');
      let activeInp = binInp;
      binInp.addEventListener('focus', () => { activeInp = binInp; });
      finInp.addEventListener('focus', () => { activeInp = finInp; });

      wrap.querySelectorAll('.key-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.key;
          if (k === 'BACKSPACE') {
            activeInp.value = activeInp.value.slice(0, -1);
          } else if (k === 'SPACE') {
            activeInp.value += ' ';
          } else {
            activeInp.value += k;
          }
          activeInp.focus();
        });
      });

      area.appendChild(wrap);
      setTimeout(() => binInp.focus(), 60);
    }

    function renderHighlightSum(q, area) {
      const isEn = (currentLang === 'en');
      const chars = q.binStr.split('');
      const selected = new Array(chars.length).fill(false);
      // Fallback: derive positional weights from the binary string when the
      // question does not provide them (fixes bin2dec easy + sheet section 2).
      const weights = (Array.isArray(q.weights) && q.weights.length === chars.length)
        ? q.weights
        : (() => {
            const dot = q.binStr.indexOf('.');
            const intLen = (dot === -1) ? chars.length : dot;
            return chars.map((c, idx) => {
              if (c === '.') return '.';
              const exp = (idx < intLen) ? (intLen - 1 - idx) : -(idx - intLen);
              const v = Math.pow(2, exp);
              return exp >= 0 ? String(v) : String(parseFloat(v.toFixed(6)));
            });
          })();

      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="switch-groups">
          <div class="switch-group">
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">${isEn ? 'Click 1-bits to highlight their weights, then compute the decimal sum:' : 'اضغط على خانات الـ 1 لتظليل أوزانها ثم اكتب المجموع:'}</div>
            <div class="bit-row" id="highlightBitRow">
              ${chars.map((ch, idx) => `
                <div class="bit-cell">
                  <span class="bit-weight">${weights[idx]}</span>
                  <button type="button" class="bit-btn hl-btn ${ch === '0' ? 'bit-zero' : ''}" data-idx="${idx}">${ch}</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div style="margin-top:16px;text-align:center;">
          <input type="text" class="answer-input" id="directAnswerInput" placeholder="${isEn ? 'Type decimal sum here...' : 'اكتب المجموع العشري هنا...'}" style="max-width:280px;margin:0 auto;text-align:center;font-size:1.3rem;font-weight:900;" autocomplete="off" />
        </div>
      `;

      const btns = wrap.querySelectorAll('.hl-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          selected[idx] = !selected[idx];
          btn.classList.toggle('active', selected[idx]);
        });
      });

      area.appendChild(wrap);
      setTimeout(() => {
        const inp = wrap.querySelector('#directAnswerInput');
        if (inp) inp.focus();
      }, 60);
    }

    function renderGroupingWorkshop(q, area) {
      const isEn = (currentLang === 'en');
      const { groups, padCount } = splitGroups(q.binStr, q.groupSize);
      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="group-inputs">
          ${groups.map((g, gIdx) => {
            let bitsHtml = '';
            for (let i = 0; i < g.length; i++) {
              const isPad = (gIdx === 0 && i < padCount);
              bitsHtml += `<span class="group-bit ${isPad ? 'group-bit-pad' : ''}" title="${isPad ? (isEn ? 'Leading zero pad' : 'صفر إكمال على اليسار') : ''}">${g[i]}</span>`;
            }
            return `
              <div class="group-box">
                <div class="group-bits">${bitsHtml}</div>
                <input type="text" class="group-field" data-gidx="${gIdx}" maxlength="1" autocomplete="off" />
              </div>
            `;
          }).join('')}
        </div>
        <div class="live-preview" style="text-align:center;margin-top:10px;">
          ${padCount > 0
            ? (isEn ? `Yellow-underlined zeros were padded on the left to complete the final group.` : `الأصفار المسطّرة باللون الأصفر أُضيفت على اليسار لإكمال المجموعة الأخيرة.`)
            : (isEn ? 'All groups have complete bit counts.' : 'كل المجموعات مكتملة الخانات.')
          }
        </div>
      `;

      const fields = wrap.querySelectorAll('.group-field');
      fields.forEach((f, idx) => {
        f.addEventListener('input', () => {
          f.value = f.value.toUpperCase();
          if (f.value && idx < fields.length - 1) {
            fields[idx + 1].focus();
          }
        });
      });

      area.appendChild(wrap);
      setTimeout(() => {
        if (fields.length) fields[0].focus();
      }, 60);
    }

    function renderTypingWidget(q, area) {
      const isEn = (currentLang === 'en');
      const wrap = document.createElement('div');
      wrap.className = 'input-wrap';
      const placeholder = isEn ? (q.placeholderEn || 'Type your answer here...') : (q.placeholder || 'اكتب إجابتك هنا...');
      wrap.innerHTML = `
        <input type="text" class="answer-input" id="directAnswerInput" placeholder="${placeholder}" autocomplete="off" />
        <div class="keypad" id="virtualKeypad">
          ${(q.keypad || ['0','1']).map(k => `<button type="button" class="key-btn" data-key="${k}">${k}</button>`).join('')}
          <button type="button" class="key-btn wide" data-key="BACKSPACE">${isEn ? '⌫ Backspace' : '⌫ مسح'}</button>
        </div>
      `;

      const input = wrap.querySelector('#directAnswerInput');
      wrap.querySelectorAll('.key-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.key;
          if (k === 'BACKSPACE') {
            input.value = input.value.slice(0, -1);
          } else {
            input.value += k;
          }
          input.focus();
        });
      });

      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') checkAnswer();
      });

      area.appendChild(wrap);
      setTimeout(() => input.focus(), 60);
    }

    function renderChoiceWidget(q, area) {
      const isEn = (currentLang === 'en');
      const shuffled = q.choices.map((c, idx) => ({ ...c, origIdx: idx }));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      q._renderedChoices = shuffled;

      const wrap = document.createElement('div');
      wrap.className = 'choice-list';
      wrap.innerHTML = shuffled.map((c, idx) => {
        const labelText = isEn && c.labelEn ? c.labelEn : c.label;
        return `
          <button type="button" class="choice-btn" data-cidx="${idx}">
            <span class="choice-indicator">${String.fromCharCode(65 + idx)}</span>
            <span>${labelText}</span>
          </button>
        `;
      }).join('');

      wrap.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          wrap.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          session.currentSelection = Number(btn.dataset.cidx);
        });
      });

      area.appendChild(wrap);
    }


    function checkAnswer() {
      if (!session || session.resolvedCurrent) return;
      const q = session.queue[session.index];
      let isCorrect = false;
      let userAnswerStr = '';
      let diagnosis = '';
      const isEn = (currentLang === 'en');

      if (q.type === 'switchboard_dec') {
        userAnswerStr = session.currentSelection.join('');
        isCorrect = (userAnswerStr === q.expected);
        if (!isCorrect) {
          const val = parseInt(userAnswerStr, 2);
          diagnosis = isEn
            ? `The active weights sum to <strong>${val}</strong>, but target is <strong>${q.targetNum}</strong> (${val < q.targetNum ? 'need +' : 'need -'}${Math.abs(q.targetNum - val)}).`
            : `الأوزان التي نوّرتها تعطي المجموع <strong>${val}</strong>، بينما المطلوب هو <strong>${q.targetNum}</strong> (${val < q.targetNum ? 'تحتاج زيادة' : 'تحتاج إنقاص'} بمقدار ${Math.abs(q.targetNum - val)}).`;
        }
      } else if (q.type === 'bridge_interactive') {
        const wrongSyms = [];
        q.symbols.forEach((sym, sIdx) => {
          const gotBin = session.bridgeSrcBits[sIdx].join('');
          const expBin = q.expectedSrcBins[sIdx];
          const grpEl = document.getElementById(`bridgeSrcGroup_${sIdx}`);
          if (gotBin !== expBin) {
            wrongSyms.push(sym);
            if (grpEl) grpEl.style.borderColor = 'var(--danger)';
          } else {
            if (grpEl) grpEl.style.borderColor = 'var(--accent)';
          }
        });

        const targetFields = Array.from(document.querySelectorAll('.bridge-target-field'));
        const targetVals = targetFields.map(f => normalizeArabicInput(f.value).toUpperCase());

        if (wrongSyms.length > 0) {
          isCorrect = false;
          diagnosis = isEn
            ? `Error expanding symbol(s): <strong class="mono">${wrongSyms.join(', ')}</strong> to binary! Verify bit weights (<span class="mono">${q.srcWeights.join(' ')}</span>) for each symbol before regrouping.`
            : `خطأ في فك الرمز/الرموز: <strong class="mono">${wrongSyms.join(' ، ')}</strong> إلى ثنائي! تأكد من مجموع الأوزان (<span class="mono">${q.srcWeights.join(' ')}</span>) لتطابق الرمز قبل الانتقال للتجميع.`;
        } else {
          // Step 1 is correct! Check Step 2
          if (targetVals.some(v => !v)) {
            const emptyF = targetFields.find(f => !normalizeArabicInput(f.value));
            emptyF && emptyF.focus();
            return;
          }
          const userTargetStr = targetVals.join('');
          const cleanUser = userTargetStr.replace(/^0+(?=[0-9A-F])/, '');
          const cleanExp = q.expected.toUpperCase().replace(/^0+(?=[0-9A-F])/, '');
          isCorrect = (cleanUser === cleanExp);
          userAnswerStr = session.bridgeSrcBits.map(a => a.join('')).join('') + ' → ' + userTargetStr;

          if (!isCorrect) {
            targetVals.forEach((val, i) => {
              const expChar = q.expected[i];
              if (val !== expChar) {
                targetFields[i].style.borderColor = 'var(--danger)';
              } else {
                targetFields[i].style.borderColor = 'var(--accent)';
              }
            });
            diagnosis = isEn
              ? `Expanding to binary (Step 1) is 100% correct! But regrouping (Step 2) has an error in highlighted boxes. Compute sum of weights (<span class="mono">${q.targetWeightsLabel}</span>) for each group.`
              : `فك الخانات للثنائي (الخطوة 1) ممتاز وصحيح 100%! لكن التجميع النهائي (الخطوة 2) به خطأ في المربعات الحمراء. احسب مجموع الأوزان (<span class="mono">${q.targetWeightsLabel}</span>) لكل مجموعة.`;
          }
        }
      } else if (q.type === 'bridge_two_inputs') {
        const binInp = document.getElementById('bridgeBinInp');
        const finalInp = document.getElementById('bridgeFinalInp');
        const userBin = normalizeArabicInput(binInp ? binInp.value : '').replace(/\s+/g, '');
        const userFinal = normalizeArabicInput(finalInp ? finalInp.value : '').trim().toUpperCase();

        if (!userBin) {
          binInp && binInp.focus();
          return;
        }
        if (!userFinal) {
          finalInp && finalInp.focus();
          return;
        }

        const cleanUserBin = userBin.replace(/^0+(?=[01])/, '');
        const cleanExpBin = q.expectedBin.replace(/^0+(?=[01])/, '');
        const binOk = (cleanUserBin === cleanExpBin);

        const cleanUserFinal = userFinal.replace(/^0+(?=[0-9A-F])/, '');
        const cleanExpFinal = q.expected.toUpperCase().replace(/^0+(?=[0-9A-F])/, '');
        const finalOk = (cleanUserFinal === cleanExpFinal);

        userAnswerStr = userBin + ' → ' + userFinal;

        if (!binOk) {
          isCorrect = false;
          if (binInp) binInp.style.borderColor = 'var(--danger)';
          diagnosis = isEn
            ? `Error in intermediate binary string (Step 1)! ${q.step1TipEn || 'Expand each symbol using active weights.'}`
            : `خطأ في السلسلة الثنائية للجسر (الخطوة 1)! ${q.step1Tip || 'فك كل رمز منفردًا بالأوزان المحددة.'}`;
        } else {
          if (binInp) binInp.style.borderColor = 'var(--accent)';
          if (!finalOk) {
            isCorrect = false;
            if (finalInp) finalInp.style.borderColor = 'var(--danger)';
            diagnosis = isEn
              ? `Binary bridge string (Step 1) is correct! But final target value (Step 2) has an error. ${q.step2TipEn || 'Regroup bits from right to left.'}`
              : `السلسلة الثنائية (الخطوة 1) صحيحة تمامًا! لكن الناتج النهائي (الخطوة 2) يحتاج تدقيق. ${q.step2Tip || 'أعد تجميع الخانات من اليمين.'}`;
          } else {
            if (finalInp) finalInp.style.borderColor = 'var(--accent)';
            isCorrect = true;
          }
        }
      } else if (q.type === 'switchboard_grouped') {
        userAnswerStr = session.currentSelection.map(g => g.join('')).join('');
        isCorrect = (userAnswerStr === q.expected);
        if (!isCorrect) {
          const wrongSyms = [];
          q.symbols.forEach((sym, i) => {
            const got = session.currentSelection[i].join('');
            const exp = q.expected.slice(i * q.groupSize, (i + 1) * q.groupSize);
            if (got !== exp) wrongSyms.push(sym);
          });
          diagnosis = isEn
            ? `Review binary representation for symbol(s): <strong class="mono">${wrongSyms.join(', ')}</strong> using weights (<span class="mono">${q.weights.join(' ')}</span>).`
            : `راجع تمثيل الرمز/الرموز التالية: <strong class="mono">${wrongSyms.join(' ، ')}</strong> باستخدام الأوزان (<span class="mono">${q.weights.join(' ')}</span>).`;
        }
      } else if (q.type === 'highlight_sum' || q.type === 'typing') {
        const inp = document.getElementById('directAnswerInput');
        userAnswerStr = normalizeArabicInput(inp ? inp.value : '');
        if (!userAnswerStr) {
          inp && inp.focus();
          return;
        }
        isCorrect = q.checkFn ? q.checkFn(userAnswerStr) : (userAnswerStr === q.expected);
        if (!isCorrect) {
          diagnosis = isEn
            ? (q.diagnoseEn || (q.diagnoseFn ? translatePromptToEn(q.diagnoseFn(userAnswerStr)) : 'Review conversion steps and try again.'))
            : (q.diagnoseFn ? q.diagnoseFn(userAnswerStr) : 'راجع خطوات التحويل وحاول مرة أخرى.');
        }
      } else if (q.type === 'grouping') {
        const fields = Array.from(document.querySelectorAll('.group-field'));
        const vals = fields.map(f => normalizeArabicInput(f.value));
        if (vals.some(v => !v)) {
          const empty = fields.find(f => !normalizeArabicInput(f.value));
          empty && empty.focus();
          return;
        }
        userAnswerStr = vals.join('');
        isCorrect = (userAnswerStr === q.expected);
        if (!isCorrect) {
          const wrongIdx = [];
          vals.forEach((v, i) => {
            if (v !== q.expected[i]) {
              fields[i].style.borderColor = 'var(--danger)';
              wrongIdx.push(i + 1);
            } else {
              fields[i].style.borderColor = 'var(--accent)';
            }
          });
          diagnosis = isEn
            ? `Red-highlighted groups require review! Sum active weights (${q.weightsLabel}) for 1-bits only${q.groupSize === 4 ? ' and map 10–15 to A–F' : ''}.`
            : `المجموعات المحددة بالأحمر تحتاج مراجعة! اجمع الأوزان (${q.weightsLabel}) فوق الوحايد فقط${q.groupSize === 4 ? ' وتذكر تحويل 10–15 إلى A–F' : ''}.`;
        }
      } else if (q.type === 'choice') {
        if (session.currentSelection === null) return;
        const picked = q._renderedChoices[session.currentSelection];
        isCorrect = !!picked.correct;
        const btns = document.querySelectorAll('.choice-btn');
        if (isCorrect) {
          btns[session.currentSelection].classList.add('correct');
        } else {
          btns[session.currentSelection].classList.add('wrong');
          diagnosis = isEn
            ? 'Review the academic rule, identify why this choice failed, and select the exact answer.'
            : 'فكّر في القاعدة الذهبية النموذجية؛ راجع سبب الخطأ وحاول اختيار الإجابة الأدق.';
        }
      }

      session.attemptsOnCurrent++;

      // Track per-stage stats for diagnostic report
      if (!session.perStageStats[q.stageId]) {
        session.perStageStats[q.stageId] = { ok: 0, err: 0 };
      }

      const fb = document.getElementById('feedbackArea');
      fb.classList.remove('hidden');

      if (isCorrect) {
        session.resolvedCurrent = true;
        document.getElementById('btnCheckAnswer').disabled = true;
        const giveUpBtn = document.getElementById('btnGiveUpShowSol');
        if (giveUpBtn) giveUpBtn.disabled = true;
        if (q.sheetId) {
          state.sheetSolved = state.sheetSolved || {};
          state.sheetSolved[q.sheetId] = true;
          if (Object.keys(state.sheetSolved).length >= 34) {
            unlockBadge('sheet_champ');
          }
          saveState();
        }

        const firstTry = (session.attemptsOnCurrent === 1);
        if (firstTry) {
          session.correctFirstTry++;
          session.perStageStats[q.stageId].ok++;
          state.streak++;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          const earned = (q.difficulty === 'hard' ? 25 : q.difficulty === 'medium' ? 20 : 15) + (state.streak >= 3 ? 5 : 0);
          state.xp += earned;

          unlockBadge('first_win');
          if (state.streak >= 5) unlockBadge('streak_5');
          if (q.isFraction) unlockBadge('frac_master');
          if (q.isTrap) unlockBadge('trap_hunter');
          if (q.stageId === 'oct2hex' || q.stageId === 'hex2oct') unlockBadge('bridge_master');
          if (q.fromMistakeId) clearMistake(q.fromMistakeId);
          saveState();
        } else {
          state.xp += 8;
          saveState();
        }

        document.getElementById('sessionScoreText').textContent = isEn ? `Correct First Try: ${session.correctFirstTry}` : `الإجابات الصحيحة: ${session.correctFirstTry}`;

        fb.innerHTML = `
          <div class="feedback-box ok">
            <div class="feedback-title">${isEn ? '✅ Excellent! Correct Answer! ' + (firstTry ? '(On first attempt!)' : '(Well corrected!)') : '✅ إجابة صحيحة ممتازة! ' + (firstTry ? '(من أول محاولة!)' : '(أحسنت في التصحيح!)')}</div>
            <div class="feedback-steps">${isEn ? decorateHtmlWithGlossary(getSolutionStepsHtml(q, 'en')) : q.solutionHtml}</div>
            <div class="feedback-actions">
              <button class="btn btn-accent" id="btnNextQ">${session.index + 1 < session.queue.length ? (isEn ? 'Next Challenge →' : 'التحدي التالي ←') : (isEn ? 'View Final Report 🏆' : 'عرض النتيجة النهائية 🏆')}</button>
            </div>
          </div>
        `;
        document.getElementById('btnNextQ').addEventListener('click', advanceQuestion);
      } else {
        // Wrong answer: DO NOT auto-advance! Explain error and guide student
        if (session.attemptsOnCurrent === 1) {
          state.streak = 0;
          session.perStageStats[q.stageId].err++;
          recordMistake(q);

          // Adaptive Engine: queue a fresh reinforcement question (max 2 extra per stage session)
          if (session.mode === 'stage' && session.adaptiveAdded < 2 && !q.isAdaptive) {
            session.adaptiveAdded++;
            const followUp = generateQuestionFor(q.stageId, q.difficulty, true);
            session.queue.push(followUp);
            document.getElementById('qCounterText').textContent = isEn
              ? `Challenge ${session.index + 1} of ${session.queue.length}`
              : `التحدي ${session.index + 1} من ${session.queue.length}`;
          }
          saveState();
        }

        fb.innerHTML = `
          <div class="feedback-box err">
            <div class="feedback-title">${isEn ? '❌ Not quite right yet — let\'s understand why!' : '❌ ليست صحيحة بعد — دعنا نفهم السبب معًا!'}</div>
            <p>${isEn ? (q.diagnoseEn || diagnosis) : diagnosis}</p>
            <div class="feedback-actions">
              <button class="btn btn-primary btn-sm" id="btnRetrySame">${isEn ? '🔁 Try Again' : '🔁 سأحاول مرة أخرى'}</button>
              <button class="btn btn-warn btn-sm" id="btnRevealSol">${isEn ? '💡 Show Full Steps & Proceed' : '💡 اعرض الحل الكامل وانتقل'}</button>
            </div>
          </div>
        `;

        document.getElementById('btnRetrySame').addEventListener('click', () => {
          fb.classList.add('hidden');
          const inp = document.getElementById('directAnswerInput') || document.getElementById('bridgeBinInp') || document.querySelector('.bridge-target-field') || document.querySelector('.group-field');
          if (inp) { inp.focus(); if (inp.select) inp.select(); }
        });

        document.getElementById('btnRevealSol').addEventListener('click', () => {
          session.resolvedCurrent = true;
          document.getElementById('btnCheckAnswer').disabled = true;
          fb.innerHTML = `
            <div class="feedback-box err">
              <div class="feedback-title">${isEn ? '💡 Full Step-by-Step Academic Solution' : '💡 الحل الكامل خطوة بخطوة'}</div>
              <div class="feedback-steps">
                ${isEn ? decorateHtmlWithGlossary(getSolutionStepsHtml(q, 'en')) : q.solutionHtml}
                ${session.mode === 'stage' ? (isEn ? '<br><em style="color:var(--purple-fg);">🧠 An adaptive reinforcement challenge on this concept has been queued!</em>' : '<br><em style="color:var(--purple-fg);">🧠 تمت إضافة تحدٍ تكيّفي مختلف على نفس الفكرة لاحقًا لتثبيتها!</em>') : ''}
              </div>
              <div class="feedback-actions">
                <button class="btn btn-primary" id="btnNextQ">${session.index + 1 < session.queue.length ? (isEn ? 'Next Challenge →' : 'التحدي التالي ←') : (isEn ? 'View Final Report 🏆' : 'عرض النتيجة النهائية 🏆')}</button>
              </div>
            </div>
          `;
          document.getElementById('btnNextQ').addEventListener('click', advanceQuestion);
        });
      }
    }

    function advanceQuestion() {
      session.index++;
      if (session.index < session.queue.length) {
        renderCurrentQuestion();
      } else {
        finishSession();
      }
    }

    function finishSession() {
      const isEn = (currentLang === 'en');
      const total = session.queue.length;
      const pct = Math.round((session.correctFirstTry / total) * 100);

      if (session.mode === 'stage' && pct >= 70) {
        state.completed[`${session.stageId}_${session.difficulty}`] = true;
        if (session.stageId === 'hex2bin' || session.stageId === 'bin2hex') {
          unlockBadge('hex_lord');
        }
        if (session.stageId === 'oct2hex' || session.stageId === 'hex2oct') {
          unlockBadge('bridge_master');
        }
        saveState();
      }

      let gradeInfo = null;
      if (session.mode === 'custom_exam' || session.mode === 'exam') {
        if (pct >= 90) gradeInfo = { letter: 'A+', text: isEn ? 'Excellent High (High Distinction)' : 'ممتاز مرتفع (امتياز مع مرتبة الشرف)', color: '#10b981' };
        else if (pct >= 85) gradeInfo = { letter: 'A', text: isEn ? 'Excellent (Exceptional Performance)' : 'ممتاز (أداء استثنائي)', color: '#10b981' };
        else if (pct >= 80) gradeInfo = { letter: 'B+', text: isEn ? 'Very Good High' : 'جيد جداً مرتفع', color: '#14b8a6' };
        else if (pct >= 75) gradeInfo = { letter: 'B', text: isEn ? 'Very Good' : 'جيد جداً', color: '#14b8a6' };
        else if (pct >= 70) gradeInfo = { letter: 'C+', text: isEn ? 'Good High' : 'جيد مرتفع', color: '#f59e0b' };
        else if (pct >= 65) gradeInfo = { letter: 'C', text: isEn ? 'Good' : 'جيد', color: '#f59e0b' };
        else if (pct >= 60) gradeInfo = { letter: 'D', text: isEn ? 'Pass (Needs Practice)' : 'مقبول (يحتاج لمزيد من التدريب)', color: '#f59e0b' };
        else gradeInfo = { letter: 'F', text: isEn ? 'Fail (Review academic guides and retry)' : 'ضعيف (يُرجى مراجعة خطوات الشرح الأكاديمي وإعادة حل الشيت)', color: '#f43f5e' };

        if (session.examType === 'sheet_full' && pct >= 75) unlockBadge('sheet_master');
        if (session.examType === 'midterm' && pct >= 85) unlockBadge('midterm_ace');
        if (session.mode === 'exam' && pct >= 80) unlockBadge('exam_champ');
        state.xp += Math.round(pct * 1.5);
        saveState();
      } else if (session.mode === 'sheet' && pct >= 75) {
        unlockBadge('sheet_champ');
        state.xp += 50;
        saveState();
      }

      const diagRows = Object.entries(session.perStageStats).map(([stId, stat]) => {
        const st = STAGES.find(s => s.id === stId);
        const name = st ? (isEn ? st.en : st.title) : stId;
        const tot = stat.ok + stat.err;
        const p = tot ? Math.round((stat.ok / tot) * 100) : 100;
        return `
          <div class="diag-item">
            <strong>${name}</strong>
            <span class="tag ${p >= 75 ? 'easy' : p >= 50 ? 'medium' : 'hard'}">${stat.ok} / ${tot} (${p}%)</span>
          </div>
        `;
      }).join('');

      let nextBtnHtml = '';
      if (session.mode === 'stage') {
        const nextDiff = session.difficulty === 'easy' ? 'medium' : (session.difficulty === 'medium' ? 'hard' : null);
        if (nextDiff && pct >= 70) {
          const nextName = isEn ? (nextDiff === 'medium' ? 'Medium' : 'Hard') : (nextDiff === 'medium' ? 'المتوسط' : 'الصعب');
          nextBtnHtml = `<button class="btn btn-accent" onclick="startStageSession('${session.stageId}','${nextDiff}')">${isEn ? '⬆️ Advance to ' + nextName + ' Level' : '⬆️ الانتقال للمستوى ' + nextName}</button>`;
        }
      }

      document.getElementById('summaryContent').innerHTML = `
        <div class="score-ring">${pct}%</div>
        ${gradeInfo ? `
          <div style="margin:12px auto;padding:10px 22px;background:rgba(255,255,255,0.04);border:1px solid ${gradeInfo.color};border-radius:14px;display:inline-flex;align-items:center;gap:14px;box-shadow:0 4px 14px rgba(0,0,0,0.25);">
            <span style="font-size:2.2rem;font-weight:900;color:${gradeInfo.color};font-family:Consolas,monospace;line-height:1;">${gradeInfo.letter}</span>
            <div style="text-align:right;">
              <div style="font-size:0.95rem;font-weight:700;color:${gradeInfo.color};">${gradeInfo.text}</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">${isEn ? 'Official Academic Assessment Standard' : 'التقييم الأكاديمي المعتمد'}</div>
            </div>
          </div>
        ` : ''}
        <h2 style="margin-bottom:8px;">${pct >= 70 ? (isEn ? '🎉 Excellent Achievement!' : '🎉 إنجاز ممتاز!') : (isEn ? '💪 Good Attempt — Keep Practicing!' : '💪 محاولة جيدة — استمر بالتدريب!')}</h2>
        <p style="color:var(--text-muted);margin-bottom:20px;">
          ${isEn ? `You answered <strong>${session.correctFirstTry}</strong> challenges correctly out of <strong>${total}</strong>.` : `أجبت بشكل صحيح من أول مرة على <strong>${session.correctFirstTry}</strong> تحدٍ من أصل <strong>${total}</strong>.`}
        </p>

        <h3 style="font-size:1.05rem;margin-bottom:10px;text-align:right;">${isEn ? 'Detailed Skill Diagnosis:' : 'تشخيص المهارات التفصيلي:'}</h3>
        <div class="diag-list" style="margin-bottom:22px;">${diagRows}</div>

        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${nextBtnHtml}
          <button class="btn btn-primary" onclick="showView('stages')">${isEn ? 'Return to Stages' : 'العودة لقائمة المراحل'}</button>
          <button class="btn btn-outline" onclick="showView('sheet')">${isEn ? 'Review Sheet Questions' : 'مراجعة أسئلة الشيت'}</button>
        </div>
      `;
      showView('summary');
    }


    function toggleCardGuide(stageId) {
      const el = document.getElementById('cardGuide_' + stageId);
      const btn = document.getElementById('btnToggleGuide_' + stageId);
      if (!el) return;
      const isEn = (currentLang === 'en');
      const isHidden = el.classList.contains('hidden');
      if (isHidden) {
        el.classList.remove('hidden');
        if (btn) btn.textContent = isEn ? '▲ Hide Guide & Solved Example' : '▲ إخفاء الشرح والمثال';
      } else {
        el.classList.add('hidden');
        if (btn) btn.textContent = isEn ? '📖 Show Guide & Solved Example' : '📖 إظهار الشرح والمثال المحلول';
      }
    }
    window.toggleCardGuide = toggleCardGuide;

    function filterStageCards(cat) {
      const sections = document.querySelectorAll('.conversion-section');
      const dividers = document.querySelectorAll('#stageGrid [data-divider-for]');
      const cards = document.querySelectorAll('.stage-card');
      const btns = document.querySelectorAll('.stage-filter-btn');
      
      let targetCat = cat;
      if (cat === 'current') {
        const activeBtn = document.querySelector('.stage-filter-btn.active');
        targetCat = activeBtn ? activeBtn.dataset.cat : 'all';
      } else {
        btns.forEach(b => b.classList.toggle('active', b.dataset.cat === targetCat));
      }

      const searchInp = document.getElementById('stageSearchInput');
      const query = (searchInp ? searchInp.value : '').trim().toLowerCase();

      // Show/hide sections & dividers based on category
      sections.forEach(sec => {
        const secCat = sec.dataset.section;
        const matchSec = (targetCat === 'all' || targetCat === secCat);
        sec.style.display = matchSec ? '' : 'none';
      });
      dividers.forEach(div => {
        const divCat = div.dataset.dividerFor;
        const matchDiv = (targetCat === 'all' || targetCat === divCat);
        div.style.display = matchDiv ? '' : 'none';
      });

      // Filter cards by search query
      cards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const matchQuery = (!query || cardText.includes(query));
        card.style.display = matchQuery ? '' : 'none';
      });
    }
    window.filterStageCards = filterStageCards;

    function openGuide(stageId) {
      currentGuideStageId = stageId;
      currentGuideLectureId = null;
      const modal = document.getElementById('guideModal');
      const title = document.getElementById('guideModalTitle');
      const body = document.getElementById('guideModalBody');

      const isEn = (currentLang === 'en');
      const tipBadge = `
        <div class="glossary-tip-badge" style="width:100%;justify-content:center;font-size:0.88rem;padding:10px 16px;margin-bottom:16px;">
          <span>${isEn ? '💡 Tip: Click on ANY word or full sentence (or highlight any text) to view its Arabic translation & pronunciation! 🔊' : '💡 تلميح: انقر على أي كلمة أو جملة كاملة (أو حدد النص بالماوس) لعرض ترجمتها الفورية بالعربية والاستماع لنطقها! 🔊'}</span>
        </div>
      `;

      if (stageId === 'all') {
        title.textContent = isEn ? '📖 Quick Reference: All 12 Conversions' : '📖 المرجع السريع لجميع التحويلات الـ 12';
        body.innerHTML = tipBadge + `
          <div style="background:var(--primary-soft);border:1px solid rgba(20,184,166,0.35);border-radius:12px;padding:14px;margin-bottom:18px;text-align:center;">
            <div style="font-size:1.05rem;font-weight:700;margin-bottom:4px;color:var(--primary-fg);">${isEn ? 'Official Academic Guide & Conversion Rules' : 'دليل الشرح الأكاديمي المعتمد'}</div>
            <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:0;">${isEn ? 'Comprehensive reference covering all 12 conversion rules, positional powers, successive division, and the binary bridge.' : 'يشمل هذا الدليل القواعد الأكاديمية الدقيقة لجميع التحويلات الـ 12 وقواعد الأوزان والجسر الثنائي خطوة بخطوة.'}</p>
          </div>
        ` + STAGES.map((s, idx) => {
          const guideContent = (isEn && s.guideHtmlEn) ? s.guideHtmlEn : s.guideHtml;
          const modalTone = s.category === 'bin' ? 'emerald' : (s.category === 'bridge' ? 'purple' : 'orange');
          const modalColor = s.category === 'bin' ? 'var(--accent-fg)' : (s.category === 'bridge' ? 'var(--purple-fg)' : 'var(--orange-fg)');
          const div = idx > 0 ? `
            <div class="section-divider compact" data-tone="${modalTone}">
              <span class="divider-line divider-line-start"></span>
              <span class="divider-pill"><span class="divider-dot"></span><span>${s.num}. ${isEn ? s.en : s.title}</span><span class="divider-dot"></span></span>
              <span class="divider-line divider-line-end"></span>
            </div>` : '';
          return `${div}
            <div style="padding-bottom:10px;margin-bottom:8px;">
              <h3 style="color:${modalColor};margin-bottom:8px;">${s.num}. ${isEn ? s.en : s.title}</h3>
              ${getStageModalDiagramSvg(s.id, isEn)}
              ${isEn ? decorateHtmlWithGlossary(guideContent) : guideContent}
            </div>
          `;
        }).join('');
      } else {
        const st = STAGES.find(s => s.id === stageId) || STAGES[0];
        title.textContent = isEn ? `📖 Academic Rules & Solved Examples: ${st.en}` : `📖 شرح الطريقة: ${st.title}`;
        const guideContent = (isEn && st.guideHtmlEn) ? st.guideHtmlEn : st.guideHtml;
        body.innerHTML = tipBadge + getStageModalDiagramSvg(st.id, isEn) + (isEn ? decorateHtmlWithGlossary(guideContent) : guideContent);
      }
      modal.classList.add('open');
    }


    document.getElementById('btnCloseGuide').addEventListener('click', () => {
      document.getElementById('guideModal').classList.remove('open');
    });
    document.getElementById('guideModal').addEventListener('click', e => {
      if (e.target.id === 'guideModal') e.target.classList.remove('open');
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => showView(btn.dataset.view));
    });
    document.getElementById('btnOpenQuickRef').addEventListener('click', () => openGuide('all'));
    document.getElementById('btnExitArena').addEventListener('click', () => {
      if (session && session.mode === 'sheet') showView('sheet');
      else if (session && (session.mode === 'exam' || session.mode === 'custom_exam')) showView('exam');
      else if (session && session.mode === 'mistakes') showView('mistakes');
      else showView('stages');
    });
    document.getElementById('btnArenaGuide').addEventListener('click', () => {
      const hasStage = session && STAGES.some(s => s.id === session.stageId);
      openGuide((!session || session.mode === 'exam' || session.mode === 'custom_exam' || !hasStage) ? 'all' : session.stageId);
    });
    document.getElementById('btnArenaRestart').addEventListener('click', () => {
      if (!session) return;
      if (session.mode === 'stage') startStageSession(session.stageId, session.difficulty);
      else if (session.mode === 'custom_exam' && session.examType) startCustomExam(session.examType);
      else if (session.mode === 'exam') startFinalExam();
      else if (session.mode === 'sheet') {
        if (session.sheetSecNum) startSheetSectionSession(session.sheetSecNum);
        else startFullSheetSession();
      }
      else startMistakeSession();
    });
    document.getElementById('btnCheckAnswer').addEventListener('click', checkAnswer);
    document.getElementById('btnStartFullSheet').addEventListener('click', startFullSheetSession);
    document.getElementById('btnStartRandomSheet').addEventListener('click', () => startRandomSheetSession(10));
    document.getElementById('btnGiveUpShowSol').addEventListener('click', () => {
      if (!session || session.resolvedCurrent) return;
      const q = session.queue[session.index];
      session.attemptsOnCurrent++;
      session.resolvedCurrent = true;
      document.getElementById('btnCheckAnswer').disabled = true;
      document.getElementById('btnGiveUpShowSol').disabled = true;

      if (session.attemptsOnCurrent === 1) {
        state.streak = 0;
        if (!session.perStageStats[q.stageId]) session.perStageStats[q.stageId] = { ok: 0, err: 0 };
        session.perStageStats[q.stageId].err++;
        recordMistake(q);
        saveState();
      }

      const fb = document.getElementById('feedbackArea');
      fb.classList.remove('hidden');
      fb.innerHTML = `
        <div class="feedback-box err">
          <div class="feedback-title">💡 طريقة الحل النموذجية خطوة بخطوة:</div>
          <div class="feedback-steps">
            ${q.solutionHtml}
          </div>
          <div class="feedback-actions">
            <button class="btn btn-primary" id="btnNextQ">${session.index + 1 < session.queue.length ? 'التحدي التالي ←' : 'عرض النتيجة النهائية 🏆'}</button>
          </div>
        </div>
      `;
      document.getElementById('btnNextQ').addEventListener('click', advanceQuestion);
    });
    document.getElementById('btnToggleScratch').addEventListener('click', () => {
      document.getElementById('scratchpadBox').classList.toggle('hidden');
    });
    document.getElementById('btnResetProgress').addEventListener('click', () => {
      if (confirm('هل تريد تصفير النقاط والتقدم وسجل الأخطاء للبدء من جديد؟')) {
        state = defaultState();
        saveState();
        renderStagesDashboard();
      }
    });


    // ==========================================================================
    // 1. COMPREHENSIVE TECHNICAL GLOSSARY (DICTIONARY)
    // ==========================================================================
    const TECH_GLOSSARY = {
  "hardware": {"ar":"العتاد المادي","ph":"/ˈhɑːdweə/","pos":"noun","def":"المكونات الفيزيائية الملموسة للحاسوب مثل المعالج والرام واللوحة الأم.","ex":"Hardware components include CPU, RAM, and Motherboard."},
  "software": {"ar":"البرمجيات","ph":"/ˈsɒftweə/","pos":"noun","def":"مجموعة التعليمات والبرامج التي تُشغل الحاسوب وتوجه العتاد.","ex":"Software directs hardware to perform specific tasks."},
  "motherboard": {"ar":"اللوحة الأم","ph":"/ˈmʌðəbɔːd/","pos":"noun","def":"اللوحة الإلكترونية الرئيسية التي تربط كافة أجزاء الحاسوب ببعضها.","ex":"The CPU and RAM are mounted on the motherboard."},
  "processor": {"ar":"المعالج","ph":"/ˈprəʊsesə/","pos":"noun","def":"وحدة المعالجة المركزية التي تنفذ تعليمات البرامج.","ex":"The processor executes instructions sequentially."},
  "cpu": {"ar":"وحدة المعالجة المركزية","ph":"/ˌsiː piː ˈjuː/","pos":"noun","def":"عقل الحاسوب الرئيسي المسؤول عن معالجة البيانات والتحكم.","ex":"The CPU is the central processing unit."},
  "gpu": {"ar":"معالج الرسوميات","ph":"/ˌdʒiː piː ˈjuː/","pos":"noun","def":"معالج مصمم للحوسبة المتوازية الضخمة للرسوميات والذكاء الاصطناعي.","ex":"The GPU excels at parallel computation."},
  "ram": {"ar":"ذاكرة الوصول العشوائي","ph":"/ræm/","pos":"noun","def":"ذاكرة عمل سريعة ومؤقتة تفقد بياناتها بانقطاع الكهرباء.","ex":"RAM provides temporary high-speed working storage."},
  "storage": {"ar":"التخزين الدائم","ph":"/ˈstɔːrɪdʒ/","pos":"noun","def":"وسائط الاحتفاظ بالبيانات والملفات على المدى الطويل كأقراص SSD و HDD.","ex":"Secondary storage keeps files permanently."},
  "ssd": {"ar":"قرص الحالة الصلبة","ph":"/ˌes es ˈdiː/","pos":"noun","def":"وحدة تخزين سريعة تعتمد على الذاكرة الوميضية بدون أجزاء متحركة.","ex":"SSDs use flash memory with zero moving parts."},
  "hdd": {"ar":"القرص الصلب الميكانيكي","ph":"/ˌeɪtʃ diː ˈdiː/","pos":"noun","def":"قرص تخزين يعتمد على أسطوانات ممغنطة دوارة ورؤوس ميكانيكية.","ex":"An HDD stores data on magnetic rotating disks."},
  "volatile": {"ar":"متطاير","ph":"/ˈvɒlətaɪl/","pos":"adjective","def":"خاصية تفقد بها الذاكرة محتوياتها عند انقطاع التيار الكهربائي.","ex":"RAM is volatile memory."},
  "non-volatile": {"ar":"غير متطاير (دائم)","ph":"/ˌnɒnˈvɒlətaɪl/","pos":"adjective","def":"يحتفظ بمحتوياته حتى عند فصل مصدر الطاقة كالـ SSD والـ ROM.","ex":"Flash storage is non-volatile."},
  "operating system": {"ar":"نظام التشغيل","ph":"/ˈɒpəreɪtɪŋ ˈsɪstəm/","pos":"noun","def":"البرنامج الرئيسي الذي يدير موارد الحاسوب ويعمل كوسيط بين العتاد والتطبيقات.","ex":"An operating system manages hardware and software resources."},
  "multitasking": {"ar":"تعدد المهام","ph":"/ˌmʌltiˈtɑːskɪŋ/","pos":"noun","def":"قدرة النظام على تشغيل عدة برامج في وقت واحد والانتقال بينها.","ex":"Multitasking allows several programs to run concurrently."},
  "scheduling": {"ar":"جدولة المعالج","ph":"/ˈʃedjuːlɪŋ/","pos":"noun","def":"آلية توزيع وقت المعالج على العمليات المختلفة.","ex":"CPU scheduling allocates processor time slices."},
  "process": {"ar":"عملية قيد التنفيذ","ph":"/ˈprəʊses/","pos":"noun","def":"برنامج محمل في الذاكرة وقيد التشغيل الفعلي.","ex":"A process is a program in execution."},
  "driver": {"ar":"برنامج تعريف الجهاز","ph":"/ˈdraɪvə/","pos":"noun","def":"برنامج نظام يتيح لنظام التشغيل التواصل مع قطعة عتاد محددة.","ex":"A printer driver enables printing communication."},
  "compiler": {"ar":"المترجم الشامل","ph":"/kəmˈpaɪlə/","pos":"noun","def":"يترجم كامل الكود عالي المستوى دفعة واحدة إلى ملف تنفيذي.","ex":"A compiler translates the entire program at once."},
  "interpreter": {"ar":"المفسر الفوري","ph":"/ɪnˈtɜːprɪtə/","pos":"noun","def":"يترجم وينفذ الكود سطراً بسطر في وقت التشغيل.","ex":"An interpreter evaluates code line by line."},
  "assembler": {"ar":"المجمع","ph":"/əˈsemblə/","pos":"noun","def":"يترجم لغة التجميع الرمزية إلى لغة الآلة الثنائية.","ex":"An assembler converts assembly language into machine code."},
  "algorithm": {"ar":"الخوارزمية","ph":"/ˈælɡərɪðəm/","pos":"noun","def":"قائمة من الخطوات المرتبة منطقياً لحل مشكلة محددة.","ex":"An algorithm is an ordered sequence of steps."},
  "flowchart": {"ar":"خريطة التدفق","ph":"/ˈfləʊtʃɑːt/","pos":"noun","def":"رسم بياني يوضح خطوات الخوارزمية باستخدام رموز وأسهم.","ex":"A flowchart visually represents algorithm logic."},
  "binary": {
    "ar": "النظام الثنائي",
    "type": "نظام عددي (Base 2)",
    "def": "نظام عددي يعتمد على رقمين فقط هما 0 و 1، وهو لغة الآلة الأساسية لجميع الحواسيب الرقمية.",
    "example": "(1010)₂ = (10)₁₀"
  },
  "decimal": {
    "ar": "النظام العشري",
    "type": "نظام عددي (Base 10)",
    "def": "النظام العددي البشري اليومي المكون من 10 رموز (0 إلى 9)، وأوزان خاناته هي قوى 10.",
    "example": "(255)₁₀"
  },
  "octal": {
    "ar": "النظام الثماني",
    "type": "نظام عددي (Base 8)",
    "def": "نظام عددي أساسه 8 يتكون من الأرقام (0 إلى 7). كل رقم ثماني يعادل 3 بت ثنائية بالضبط.",
    "example": "(754)₈ = (1EC)₁₆"
  },
  "hexadecimal": {
    "ar": "النظام السادس عشر",
    "type": "نظام عددي (Base 16)",
    "def": "نظام عددي أساسه 16 يتكون من 16 رمزاً (0-9 والحروف A=10 إلى F=15). كل رمز يعادل 4 بت ثنائية.",
    "example": "(2AB)₁₆ = (683)₁₀"
  },
  "hex": {
    "ar": "السادس عشر (اختصار)",
    "type": "اختصار Hexadecimal",
    "def": "الاسم الشائع والمختصر للنظام السادس عشر Base 16.",
    "example": "(1EC)₁₆"
  },
  "base": {
    "ar": "الأساس (الرادكس)",
    "type": "مفهوم رياضي",
    "def": "عدد الرموز أو الأرقام المختلفة المسموح بها في النظام العددي (مثل أساس الثنائي 2، أساس العشري 10).",
    "example": "Base 2, Base 8, Base 10, Base 16"
  },
  "radix": {
    "ar": "أساس النظام العددي",
    "type": "مفهوم رياضي",
    "def": "المرادف العلمي واللاتيني لمصطلح Base، وهو جذر النظام العددي.",
    "example": "Radix of Hexadecimal = 16"
  },
  "system": {
    "ar": "النظام العددي",
    "type": "مفهوم عام",
    "def": "طريقة رياضية لتمثيل الأعداد والكميات باستخدام مجموعة محددة من الرموز وقواعد الأوزان المكانية.",
    "example": "Number Systems"
  },
  "systems": {
    "ar": "الأنظمة العددية",
    "type": "مفهوم عام",
    "def": "مجموعة الأنظمة المستخدمة في الحواسيب: الثنائي، الثماني، العشري، والسادس عشر.",
    "example": "4 Standard Number Systems"
  },
  "number": {
    "ar": "العدد / الرقم",
    "type": "رياضيات",
    "def": "قيمة رياضية معبر عنها برموز معينة.",
    "example": "(150)₁₀"
  },
  "numbers": {
    "ar": "الأعداد / الأرقام",
    "type": "رياضيات",
    "def": "مجموعة من القيم والرموز.",
    "example": "Whole and Fractional Numbers"
  },
  "digit": {
    "ar": "خانة / رقم مفرد",
    "type": "خانة عددية",
    "def": "رمز مفرد واحد من رموز النظام (مثلاً أرقام الثماني من 0 إلى 7).",
    "example": "Octal digit (0-7)"
  },
  "digits": {
    "ar": "الخانات / الأرقام المفردة",
    "type": "خانات عددية",
    "def": "مجموعة الأرقام الفردية المكونة للعدد.",
    "example": "Binary digits (0, 1)"
  },
  "symbol": {
    "ar": "الرمز",
    "type": "تمثيل رمزي",
    "def": "حرف أو رقم يُستخدم لتمثيل قيمة (مثل الحروف A-F في السادس عشر).",
    "example": "Symbol A represents value 10"
  },
  "symbols": {
    "ar": "الرموز",
    "type": "تمثيل رمزي",
    "def": "مجموعة الرموز الـ 16 في النظام السادس عشر (0-9 و A-F).",
    "example": "16 Symbols of Base 16"
  },
  "notation": {
    "ar": "الترميز / صيغة الكتابة",
    "type": "طريقة كتابة",
    "def": "طريقة كتابة الأعداد مع تحديد الأساس كرمز سفلي (Subscript).",
    "example": "(101)₂ vs (101)₁₀"
  },
  "positional": {
    "ar": "نظام موضعي / مكاني",
    "type": "خاصية نظام",
    "def": "نظام تعتمد فيه قيمة الرمز على موقعه أو خانته داخل العدد.",
    "example": "Positional Number System"
  },
  "position": {
    "ar": "موضع / موقع الخانة",
    "type": "ترتيب مكاني",
    "def": "ترتيب الخانة بدءاً من 0 للآحاد (يسار الفاصلة) أو -1 (يمين الفاصلة).",
    "example": "Position 0, 1, 2..."
  },
  "positions": {
    "ar": "المواقع / مواضع الخانات",
    "type": "ترتيب مكاني",
    "def": "مواقع الخانات المختلفة التي تحدد أوزانها.",
    "example": "Bit positions"
  },
  "value": {
    "ar": "القيمة الحقيقية",
    "type": "رياضيات",
    "def": "المقدار العددي الفعلي الذي تمثله الخانة بعد ضربها في وزنها.",
    "example": "Face value × Weight"
  },
  "values": {
    "ar": "القيم العددية",
    "type": "رياضيات",
    "def": "مجموع القيم الناتجة عن ضرب الخانات في أوزانها.",
    "example": "Sum of place values"
  },
  "bit": {
    "ar": "بت (Binary Digit)",
    "type": "أصغر وحدة بيانات",
    "def": "أصغر وحدة لتخزين البيانات في الحاسوب، وتأخذ إما 0 أو 1.",
    "example": "1 bit"
  },
  "bits": {
    "ar": "بتات (جمع بت)",
    "type": "وحدات بيانات",
    "def": "سلسلة من الأصفار والوحايد لتمثيل البيانات الرقمية.",
    "example": "3 bits for octal, 4 bits for hex"
  },
  "byte": {
    "ar": "بايت (Byte)",
    "type": "وحدة قياس سعة",
    "def": "مجموعة من 8 بت ثنائية، تستطيع تمثيل 256 قيمة مختلفة (0 إلى 255).",
    "example": "1 Byte = 8 bits"
  },
  "bytes": {
    "ar": "بايتات",
    "type": "وحدات قياس",
    "def": "مجموعات البايت المستخدمة لقياس سعة الذاكرة والتخزين.",
    "example": "Kilobytes, Megabytes"
  },
  "nibble": {
    "ar": "نيبل (نصف بايت)",
    "type": "وحدة 4 بت",
    "def": "مجموعة مكونة من 4 بت ثنائية، وهي تعادل تماماً خانة سادس عشر واحدة.",
    "example": "1 Nibble = 4 bits = 1 Hex digit"
  },
  "nibbles": {
    "ar": "نيبلات (رباعيات بت)",
    "type": "وحدات 4 بت",
    "def": "مجموعات الـ 4 بت المستخدمة في النظام السادس عشر.",
    "example": "Two nibbles make a byte"
  },
  "word": {
    "ar": "كلمة المعالج (Word)",
    "type": "معمارية معالج",
    "def": "عدد البتات التي يستطيع المعالج معالجتها في دورة واحدة (غالباً 32 أو 64 بت).",
    "example": "32-bit / 64-bit Word"
  },
  "msb": {
    "ar": "البت الأكثر أهمية (Most Significant Bit)",
    "type": "موضع البت",
    "def": "البت الواقع في أقصى يسار العدد الثنائي، وله أكبر وزن (قوة).",
    "example": "Leftmost bit"
  },
  "lsb": {
    "ar": "البت الأقل أهمية (Least Significant Bit)",
    "type": "موضع البت",
    "def": "البت الواقع في أقصى يمين العدد الثنائي، وله أصغر وزن (غالباً 2⁰ = 1).",
    "example": "Rightmost bit"
  },
  "carry": {
    "ar": "المُرحّل (Carry Bit)",
    "type": "حساب ثنائي",
    "def": "الرقم المنقول إلى الخانة التالية عند تجاوز ناتج الجمع أساس النظام.",
    "example": "1 + 1 = 0 with Carry 1"
  },
  "borrow": {
    "ar": "المستلف (Borrow)",
    "type": "حساب ثنائي",
    "def": "القيمة المستلفة من الخانة المجاورة في عملية الطرح الثنائي.",
    "example": "Borrow 1 in subtraction"
  },
  "overflow": {
    "ar": "الطفحان العددي (Overflow)",
    "type": "خطأ حوسبي",
    "def": "حالة تحدث عندما يتجاوز ناتج العملية الحسابية الحد الأقصى المسموح به لعدد البتات.",
    "example": "Arithmetic Overflow"
  },
  "signed": {
    "ar": "عدد بإشارة (Signed)",
    "type": "نوع تمثيل",
    "def": "تمثيل عددي يستخدم البت الأيسر (MSB) للإشارة (0 للموجب و 1 للسالب).",
    "example": "Signed Binary Integer"
  },
  "unsigned": {
    "ar": "عدد بدون إشارة (موجب فقط)",
    "type": "نوع تمثيل",
    "def": "تمثيل عددي تكون فيه جميع البتات مخصصة للمقدار الموجب فقط بدءاً من الصفر.",
    "example": "0 to 255 in 8 bits"
  },
  "complement": {
    "ar": "المتمم",
    "type": "تمثيل الأعداد السالبة",
    "def": "طريقة رياضية لتمثيل الأعداد السالبة وتسهيل عمليات الطرح (مثل متمم 1 ومتمم 2).",
    "example": "Two's Complement"
  },
  "conversion": {
    "ar": "التحويل العددي",
    "type": "عملية رئيسية",
    "def": "نقل العدد من تمثيل نظام عددي إلى نظام عددي آخر مع الحفاظ على نفس الكمية الرياضية.",
    "example": "Decimal to Binary Conversion"
  },
  "conversions": {
    "ar": "التحويلات العددية",
    "type": "عمليات رئيسية",
    "def": "التحويلات الـ 12 المعتمدة بين الأنظمة الأربعة (عشري، ثنائي، ثماني، سادس عشر).",
    "example": "All 12 Conversions"
  },
  "convert": {
    "ar": "يحوّل / نقل القيمة",
    "type": "أمر إجرائي",
    "def": "تطبيق خوارزمية التحويل للوصول للناتج المطلوب.",
    "example": "Convert (91)₁₀ to Octal"
  },
  "bridge": {
    "ar": "الجسر الثنائي (Binary Bridge)",
    "type": "طريقة تحويل وسيطة",
    "def": "استخدام النظام الثنائي كمحطة وسيطة للتحويل بين الثماني والسادس عشر دون المرور بالعشري.",
    "example": "Octal ↔ Binary ↔ Hex"
  },
  "weights": {
    "ar": "أوزان الخانات",
    "type": "قاعدة مكانية",
    "def": "القيمة الموضعية الناتجة عن رفع الأساس لقوى الخانات (1، 2، 4، 8، 16، 32...).",
    "example": "Weights: 128 64 32 16 8 4 2 1"
  },
  "weight": {
    "ar": "وزن الخانة",
    "type": "قيمة موضعية",
    "def": "قيمة موضع الخانة المفردة (مثلاً وزن الخانة الرابعة في الثنائي هو 8).",
    "example": "Weight = Base^Position"
  },
  "weighted": {
    "ar": "موزون / ذو أوزان",
    "type": "خاصية نظام",
    "def": "نظام تعتمد فيه كل خانة على وزن محدد يتضاعف مع ترتيبها.",
    "example": "Weighted code"
  },
  "powers": {
    "ar": "القوى (الأسس)",
    "type": "عملية رياضية",
    "def": "رفع الأساس إلى أس موضع الخانة لتوليد جدول الأوزان (قوى 2، قوى 8، قوى 16).",
    "example": "Powers of 2: 2⁰=1, 2¹=2, 2²=4..."
  },
  "power": {
    "ar": "قوة / أس",
    "type": "عملية رياضية",
    "def": "حاصل ضرب الأساس في نفسه بعدد مرات الأس.",
    "example": "2³ = 8"
  },
  "exponent": {
    "ar": "الأس الرياضي",
    "type": "رياضيات",
    "def": "الرقم المكتوب بالأعلى الذي يحدد عدد مرات ضرب الأساس في نفسه.",
    "example": "In 2⁴, 4 is the exponent"
  },
  "exponents": {
    "ar": "الأسس الرياضية",
    "type": "رياضيات",
    "def": "مجموعة الأسس الموجبة والسالبة المستخدمة في أوزان الأعداد.",
    "example": "Negative exponents for fractions"
  },
  "integer": {
    "ar": "العدد الصحيح",
    "type": "نوع عدد",
    "def": "الجزء من العدد الواقع يسار الفاصلة، ويُحوّل بطريقة الأوزان أو القسمة المتتالية.",
    "example": "In 12.25, 12 is the integer"
  },
  "integers": {
    "ar": "الأعداد الصحيحة",
    "type": "نوع عدد",
    "def": "الأعداد التي لا تحتوي على كسور أو فواصل عشرية.",
    "example": "Whole integers"
  },
  "fraction": {
    "ar": "الكسر (الجزء الكسري)",
    "type": "نوع عدد",
    "def": "الأرقام الواقعة يمين الفاصلة، وتُحوّل بالضرب المتتالي في أساس النظام المطلوب.",
    "example": "0.25 × 2 = 0.5 (0)"
  },
  "fractions": {
    "ar": "الكسور والأجزاء الكسرية",
    "type": "نوع عدد",
    "def": "الأجزاء غير الصحيحة من الأعداد بعد الفاصلة.",
    "example": "Fractional conversions"
  },
  "fractional": {
    "ar": "كسري / ذو فواصل",
    "type": "صفة رياضية",
    "def": "أي عدد يحتوي على نقطة أو فاصلة وكسور.",
    "example": "(1100.01)₂"
  },
  "point": {
    "ar": "النقطة / الفاصلة الرادكسية",
    "type": "علامة فاصلة",
    "def": "الفاصلة التي تفصل بين الجزء الصحيح والجزء الكسري (Radix Point).",
    "example": "Radix point (.)"
  },
  "divide": {
    "ar": "يقسم / عملية القسمة",
    "type": "عملية حسابية",
    "def": "قسمة العدد الصحيح على أساس النظام المطلوب.",
    "example": "Divide by 8"
  },
  "division": {
    "ar": "القسمة المتتالية (Successive Division)",
    "type": "خوارزمية تحويل",
    "def": "القسمة المتكررة على الأساس وتسجيل البواقي حتى يصل ناتج القسمة إلى صفر.",
    "example": "Successive division by 2 or 16"
  },
  "multiply": {
    "ar": "يضرب / عملية الضرب",
    "type": "عملية حسابية",
    "def": "ضرب الجزء الكسري في أساس النظام المطلوب لاستخراج البتات.",
    "example": "Multiply fraction by 2"
  },
  "multiplication": {
    "ar": "الضرب المتتالي (Successive Multiplication)",
    "type": "خوارزمية تحويل",
    "def": "ضرب الكسر المتكرر في الأساس وسحب الجزء الصحيح من أعلى لأسفل.",
    "example": "Fractional conversion by multiplication"
  },
  "quotient": {
    "ar": "ناتج القسمة الصحيح",
    "type": "عملية حسابية",
    "def": "الناتج الصحيح بدون كسور الناتج عن قسمة عدد على الأساس.",
    "example": "150 ÷ 2 = 75"
  },
  "quotients": {
    "ar": "نواتج القسمة",
    "type": "عملية حسابية",
    "def": "سلسلة النواتج الناتجة عن القسمة المتتالية.",
    "example": "Quotients column"
  },
  "remainder": {
    "ar": "باقي القسمة",
    "type": "عملية حسابية",
    "def": "العدد المتبقي بعد القسمة الصحيحة، وهو الذي يشكل خانات العدد في النظام الجديد.",
    "example": "91 ÷ 8 = 11 (Remainder 3)"
  },
  "remainders": {
    "ar": "بواقي القسمة",
    "type": "عملية حسابية",
    "def": "سلسلة البواقي التي تُقرأ من أسفل إلى أعلى لتكوين الناتج النهائي.",
    "example": "Read remainders bottom-to-top"
  },
  "sum": {
    "ar": "المجموع / حاصل الجمع",
    "type": "عملية حسابية",
    "def": "جمع أوزان الخانات التي تقابل وحايد (1) للتحويل إلى النظام العشري.",
    "example": "Sum of active weights"
  },
  "add": {
    "ar": "يجمع / إضافة",
    "type": "عملية حسابية",
    "def": "إضافة قيم الأوزان إلى بعضها.",
    "example": "Add 128 + 16 + 4 + 2"
  },
  "subtract": {
    "ar": "يطرح / عملية الطرح",
    "type": "عملية حسابية",
    "def": "طرح قيمة الوزن الأكبر عند تطبيق طريقة تفكيك الأوزان.",
    "example": "Subtract largest power of 2"
  },
  "group": {
    "ar": "مجموعة / يُجمّع",
    "type": "طريقة حل",
    "def": "تجميع البتات الثنائية في كتل ثلاثية للثماني أو رباعية للسادس عشر.",
    "example": "Group into 3 or 4 bits"
  },
  "grouping": {
    "ar": "تجميع الخانات",
    "type": "طريقة حل",
    "def": "تقسيم السلسلة الثنائية بدءاً من اليمين نحو اليسار لتحويلها لثماني أو سادس عشر.",
    "example": "Grouping from right to left"
  },
  "groups": {
    "ar": "المجموعات الثنائية",
    "type": "طريقة حل",
    "def": "الحزم الناتجة عن تقسيم السلسلة الثنائية.",
    "example": "Groups of 3 or 4 bits"
  },
  "triplets": {
    "ar": "مجموعات ثلاثية (3 بت)",
    "type": "قاعدة الثماني",
    "def": "تقسيم الثنائي إلى مجموعات من 3 بت بأوزان (4 2 1) لتحويله إلى ثماني.",
    "example": "[111] = 7, [101] = 5"
  },
  "quadruplets": {
    "ar": "مجموعات رباعية (4 بت)",
    "type": "قاعدة السادس عشر",
    "def": "تقسيم الثنائي إلى مجموعات من 4 بت بأوزان (8 4 2 1) لتحويله إلى سادس عشر.",
    "example": "[1110] = E, [1100] = C"
  },
  "quads": {
    "ar": "رباعيات البت (4 بت)",
    "type": "قاعدة السادس عشر",
    "def": "اختصار المجموعات الرباعية في النظام السادس عشر.",
    "example": "Hex quads"
  },
  "pad": {
    "ar": "يكمل / يحشو بالأصفار",
    "type": "تنظيم خانات",
    "def": "إضافة أصفار جهة اليسار لإكمال المجموعة الناقصة إلى 3 أو 4 بت.",
    "example": "Pad with leading zeros"
  },
  "padding": {
    "ar": "إكمال الأصفار (Padding)",
    "type": "تنظيم خانات",
    "def": "عملية إضافة أصفار في الطرف غير المؤثر لضمان اكتمال مجموعات الـ 3 أو 4 بت.",
    "example": "Zero padding on the left"
  },
  "decompose": {
    "ar": "يفك / يفكك الرموز",
    "type": "طريقة حل",
    "def": "تحويل كل رمز مفرد إلى مكافئه المباشر من البتات الثنائية.",
    "example": "Decompose each octal digit into 3 bits"
  },
  "decomposition": {
    "ar": "التفكيك الثنائي",
    "type": "طريقة حل",
    "def": "فك رموز الثماني والسادس عشر إلى بتات ثنائية منفصلة.",
    "example": "Decomposition step"
  },
  "computer": {
    "ar": "الحاسوب / الحاسب الآلي",
    "type": "جهاز إلكتروني",
    "def": "جهاز رقمي يستقبل البيانات ويعالجها وفق تعليمات محددة ويخرج النتائج ويخزنها.",
    "example": "Digital Computer"
  },
  "computing": {
    "ar": "الحوسبة / المعالجة الرقمية",
    "type": "علوم حاسب",
    "def": "عملية المعالجة الآلية للبيانات باستخدام الحواسيب والخوارزميات.",
    "example": "Computer Science & Computing"
  },
  "hardware": {
    "ar": "العتاد الصلب (المكونات المادية)",
    "type": "مكونات الحاسب",
    "def": "الأجزاء الإلكترونية والميكانيكية الملموسة للحاسوب مثل المعالج والذاكرة واللوحة الأم.",
    "example": "CPU, RAM, Storage, Motherboard"
  },
  "software": {
    "ar": "البرمجيات والأنظمة",
    "type": "مكونات الحاسب",
    "def": "مجموعة الأوامر والبرامج التي توجه العتاد للقيام بالمهام المطلوبة (مثل نظام التشغيل).",
    "example": "Operating Systems & Applications"
  },
  "cpu": {
    "ar": "وحدة المعالجة المركزية (CPU)",
    "type": "قلب الحاسوب",
    "def": "المعالج الرئيسي المسؤول عن جلب التعليمات وفك تشفيرها وتنفيذ العمليات الحسابية والمنطقية.",
    "example": "Central Processing Unit"
  },
  "processor": {
    "ar": "المعالج الدقيق",
    "type": "عتاد حاسب",
    "def": "الشريحة الإلكترونية التي تنفذ العمليات البرمجية في الحاسوب.",
    "example": "Microprocessor"
  },
  "memory": {
    "ar": "ذاكرة الحاسوب",
    "type": "وحدة تخزين",
    "def": "الدوائر الإلكترونية المخصصة لحفظ البيانات والتعليمات أثناء المعالجة (مثل RAM و ROM).",
    "example": "Primary and Secondary Memory"
  },
  "ram": {
    "ar": "ذاكرة الوصول العشوائي (RAM)",
    "type": "ذاكرة رئيسية",
    "def": "ذاكرة مؤقتة وسريعة تحتفظ بالبيانات أثناء عمل البرامج وتفقد محتواها عند انقطاع التيار الكهربائي.",
    "example": "Random Access Memory (Volatile)"
  },
  "rom": {
    "ar": "ذاكرة القراءة فقط (ROM)",
    "type": "ذاكرة دائمة",
    "def": "ذاكرة غير متطايرة تحتفظ بتعليمات الإقلاع الأساسية للكمبيوتر ولا تفقد بياناتها.",
    "example": "Read-Only Memory (Non-Volatile)"
  },
  "bus": {
    "ar": "ناقل البيانات (Bus)",
    "type": "خطوط اتصال",
    "def": "مجموعة من المسارات الإلكترونية التي تنقل الإشارات والبيانات بين المعالج والذاكرة والمنافذ.",
    "example": "Data Bus, Address Bus, Control Bus"
  },
  "register": {
    "ar": "المسجل (Register)",
    "type": "وحدة تخزين داخلية",
    "def": "موقع تخزين فائق السرعة يقع مباشرة داخل المعالج لحفظ البيانات الفورية أثناء الحساب.",
    "example": "CPU Register (e.g. Accumulator)"
  },
  "registers": {
    "ar": "المسجلات الداخلية",
    "type": "عتاد معالج",
    "def": "مجموعة المسجلات داخل المعالج التي تخزن النتائج المرحلية وعناوين الذاكرة.",
    "example": "General Purpose Registers"
  },
  "alu": {
    "ar": "وحدة الحساب والمنطق (ALU)",
    "type": "جزء من المعالج",
    "def": "الجزء داخل المعالج المسؤول عن تنفيذ العمليات الحسابية (+, -) والعمليات المنطقية (AND, OR, NOT).",
    "example": "Arithmetic Logic Unit"
  },
  "arithmetic": {
    "ar": "العمليات الحسابية",
    "type": "رياضيات رقمية",
    "def": "العمليات الرياضية كالجمع والطرح والضرب والقسمة المنفذة بالثنائي.",
    "example": "Binary Arithmetic"
  },
  "logic": {
    "ar": "المنطق الرقمي (Digital Logic)",
    "type": "علوم حاسب",
    "def": "النظام المنطقي القائم على الصواب والخطأ (1 و 0) لتصميم الدوائر الإلكترونية.",
    "example": "Boolean Logic"
  },
  "gate": {
    "ar": "بوابة منطقية (Logic Gate)",
    "type": "دائرة رقمية",
    "def": "عنصر إلكتروني أساسي ينفذ عملية بوليانية على مدخل واحد أو أكثر ويخرج ناتجاً واحداً.",
    "example": "AND, OR, NOT, XOR Gates"
  },
  "gates": {
    "ar": "البوابات المنطقية",
    "type": "دوائر رقمية",
    "def": "اللبنات الأساسية لبناء جميع الدوائر الإلكترونية والمعالجات الرقمية.",
    "example": "Combinational Logic Gates"
  },
  "circuit": {
    "ar": "دائرة إلكترونية / رقمية",
    "type": "عتاد إلكتروني",
    "def": "مجموعة متصلة من البوابات والمكونات الإلكترونية لمعالجة الإشارات.",
    "example": "Integrated Circuit (IC)"
  },
  "circuits": {
    "ar": "الدوائر الإلكترونية",
    "type": "عتاد إلكتروني",
    "def": "مجموع الدوائر المنطقية التي يتكون منها الحاسوب.",
    "example": "Digital Logic Circuits"
  },
  "and": {
    "ar": "بوابة و (AND Gate)",
    "type": "بوابة منطقية",
    "def": "تخرج 1 فقط إذا كانت جميع المدخلات 1، وتعطي 0 في أي حالة أخرى.",
    "example": "1 AND 1 = 1, 1 AND 0 = 0"
  },
  "or": {
    "ar": "بوابة أو (OR Gate)",
    "type": "بوابة منطقية",
    "def": "تخرج 1 إذا كان أي مدخل 1، وتعطي 0 فقط إذا كانت جميع المدخلات 0.",
    "example": "0 OR 1 = 1, 0 OR 0 = 0"
  },
  "not": {
    "ar": "بوابة العاكس (NOT Gate)",
    "type": "بوابة منطقية",
    "def": "بوابة أحادية المدخل تعكس قيمة البت: الصفر يصبح واحداً والواحد يصبح صفراً.",
    "example": "NOT 1 = 0, NOT 0 = 1"
  },
  "xor": {
    "ar": "بوابة أو الحصرية (XOR Gate)",
    "type": "بوابة منطقية",
    "def": "تخرج 1 إذا كان المدخلان مختلفين، وتخرج 0 إذا كان المدخلان متطابقين.",
    "example": "1 XOR 0 = 1, 1 XOR 1 = 0"
  },
  "nand": {
    "ar": "بوابة نفي و (NAND Gate)",
    "type": "بوابة منطقية عامة",
    "def": "عكس بوابة AND تماماً: تعطي 0 فقط إذا كانت جميع المدخلات 1.",
    "example": "NOT AND"
  },
  "nor": {
    "ar": "بوابة نفي أو (NOR Gate)",
    "type": "بوابة منطقية عامة",
    "def": "عكس بوابة OR تماماً: تعطي 1 فقط إذا كانت جميع المدخلات 0.",
    "example": "NOT OR"
  },
  "inverter": {
    "ar": "العاكس المنطقي (Inverter)",
    "type": "اسم بديل لبوابة NOT",
    "def": "الدائرة التي تعكس قطبية الإشارة الرقمية.",
    "example": "Signal Inverter"
  },
  "boolean": {
    "ar": "جبري بولياني / منطقي",
    "type": "رياضيات المنطق",
    "def": "الجبر الرياضي الخاص بالمتغيرات الثنائية (True/False أو 1/0).",
    "example": "Boolean Algebra"
  },
  "instruction": {
    "ar": "تعليمة برمجية (Instruction)",
    "type": "أوامر المعالج",
    "def": "أمر أساسي يفهمه المعالج بلغة الآلة للقيام بعملية محددة.",
    "example": "Machine Instruction"
  },
  "instructions": {
    "ar": "التعليمات البرمجية",
    "type": "أوامر المعالج",
    "def": "تسلسل الأوامر التي تشكل البرنامج المنفذ على المعالج.",
    "example": "Instruction Set Architecture"
  },
  "architecture": {
    "ar": "معمارية الحاسوب",
    "type": "تصميم الحاسب",
    "def": "الهيكل التنظيمي لمكونات الحاسوب وطريقة تفاعلها وتواصلها الداخلي.",
    "example": "Computer Architecture"
  },
  "lecture": {
    "ar": "محاضرة دراسية",
    "type": "منهج تعليمي",
    "def": "وحدة أكاديمية في المقرر تغطي جانباً نظرياً وتطبيقياً من أساسيات تكنولوجيا المعلومات.",
    "example": "Lecture 3: Number Systems"
  },
  "lectures": {
    "ar": "المحاضرات الدراسية",
    "type": "منهج تعليمي",
    "def": "فهرس المحاضرات الست المكونة للمقرر الدراسي الكامل.",
    "example": "6 Course Lectures"
  },
  "tutorial": {
    "ar": "شيت تمارين / درس تطبيقي",
    "type": "تطبيق عملي",
    "def": "جلسة تدريبية عملية لحل المسائل والشيتات المرتبطة بالمحاضرة.",
    "example": "Tutorial 3 Sheet"
  },
  "tutorials": {
    "ar": "الدروس التطبيقية والتمارين",
    "type": "تطبيق عملي",
    "def": "مجموعة التمارين المعيارية للمقرر.",
    "example": "Weekly Tutorials"
  },
  "sheet": {
    "ar": "شيت المسائل والتمارين",
    "type": "تدريب رسمي",
    "def": "ورقة التمارين الرسمية المعتمدة التي تحتوي على أسئلة ومسائل المقرر.",
    "example": "Tutorial Sheet (90 Questions)"
  },
  "sheets": {
    "ar": "شيتات التمارين",
    "type": "تدريب رسمي",
    "def": "مجموعة أوراق التمارين والتدريبات الخاصة بالمقرر.",
    "example": "Practice Sheets"
  },
  "exercise": {
    "ar": "تمرين / مسألة",
    "type": "تدريب",
    "def": "مسألة تدريبية لقياس مهارة التحويل وسرعة الحل.",
    "example": "Practice Exercise"
  },
  "exercises": {
    "ar": "تمارين ومسائل",
    "type": "تدريب",
    "def": "مجموعة المسائل المتاحة للحل التفاعلي.",
    "example": "Sheet Exercises"
  },
  "practice": {
    "ar": "تدريب عملي تفاعلي",
    "type": "نشاط تعليمي",
    "def": "حل المسائل بالخطوات واكتساب النقاط والخبرة.",
    "example": "Interactive Practice Mode"
  },
  "quiz": {
    "ar": "اختبار قصير / كويز",
    "type": "تقييم سريع",
    "def": "مجموعة أسئلة سريعة لقياس الفهم الفوري لموضوع محدد.",
    "example": "Speed Quiz"
  },
  "exam": {
    "ar": "امتحان / اختبار رسمي",
    "type": "تقييم أكاديمي",
    "def": "اختبار معياري يحتوي على درجات وتقديرات جامعية رسمية (A+ إلى F).",
    "example": "Midterm Exam, Sheet Exam"
  },
  "exams": {
    "ar": "الامتحانات والاختبارات",
    "type": "تقييم أكاديمي",
    "def": "مركز الاختبارات المتنوعة المتاحة في المنصة.",
    "example": "4 Exam Modes"
  },
  "test": {
    "ar": "اختبار / تقييم",
    "type": "تقييم",
    "def": "قياس دقة الإجابات وصحتها.",
    "example": "Knowledge Test"
  },
  "tests": {
    "ar": "اختبارات",
    "type": "تقييم",
    "def": "مجموعة الاختبارات التجريبية والمعيارية.",
    "example": "Assessment Tests"
  },
  "midterm": {
    "ar": "امتحان نصف الفصل (الميدتيرم)",
    "type": "امتحان رئيسي",
    "def": "الامتحان الأكاديمي النصفي الذي يختبر استيعاب الطلاب لنصف المقرر.",
    "example": "Midterm Mock Exam"
  },
  "final": {
    "ar": "الامتحان النهائي (الفاينال)",
    "type": "امتحان رئيسي",
    "def": "الامتحان الشامل لكافة موضوعات وتحويلات المقرر في نهاية الفصل.",
    "example": "Final Comprehensive Exam"
  },
  "question": {
    "ar": "سؤال / مسألة",
    "type": "عنصر تدريب",
    "def": "مسألة تحويل مطلوب إيجاد ناتجها أو خطوات حلها.",
    "example": "Question 1: Convert to binary"
  },
  "questions": {
    "ar": "الأسئلة والمسائل",
    "type": "عناصر تدريب",
    "def": "بنك الأسئلة الشامل المكون من 90 مسألة تفاعلية.",
    "example": "90 Sheet Questions"
  },
  "solution": {
    "ar": "الحل والخطوات النموذجية",
    "type": "إرشاد تعليمي",
    "def": "خطوات الحل المفصلة المعتمدة للوصول للناتج الصحيح.",
    "example": "Step-by-step Solution"
  },
  "solutions": {
    "ar": "الحلول والخطوات",
    "type": "إرشاد تعليمي",
    "def": "شروحات الحلول النموذجية لجميع المسائل.",
    "example": "Verified Model Solutions"
  },
  "answer": {
    "ar": "الإجابة / الناتج",
    "type": "مدخل الطالب",
    "def": "القيمة التي يدخلها الطالب للتحقق من صحتها.",
    "example": "Your Answer"
  },
  "answers": {
    "ar": "الإجابات",
    "type": "مدخلات الطالب",
    "def": "مجموع الإجابات المقدمة في الاختبار.",
    "example": "Submitted Answers"
  },
  "step": {
    "ar": "خطوة من خطوات الحل",
    "type": "إرشاد",
    "def": "مرحلة واحدة من مراحل الوصول للحل الصحيح.",
    "example": "Step 1: Write powers of 2"
  },
  "steps": {
    "ar": "خطوات الحل الأكاديمية",
    "type": "إرشاد",
    "def": "التسلسل المنطقي الكامل لحل المسألة خطوة بخطوة.",
    "example": "Academic Solution Steps"
  },
  "method": {
    "ar": "طريقة الحل المعتمدة",
    "type": "أسلوب حل",
    "def": "القاعدة الرياضية المستخدمة (طريقة الأوزان، طريقة القسمة، الجسر الثنائي).",
    "example": "Weights Method, Bridge Method"
  },
  "methods": {
    "ar": "طرق وأساليب الحل",
    "type": "أساليب حل",
    "def": "الطرق المختلفة المتاحة لحل نفس التحويل بدقة وسرعة.",
    "example": "Alternative Conversion Methods"
  },
  "rule": {
    "ar": "القاعدة الرياضية الذهبية",
    "type": "قانون",
    "def": "القاعدة الأساسية للتحويل (مثلاً: 3 بت للثماني، 4 بت للسادس عشر).",
    "example": "Golden Rule"
  },
  "rules": {
    "ar": "القواعد الرياضية",
    "type": "قوانين",
    "def": "مجموعة القواعد التي تضمن الحل الدقيق وتجنب الأخطاء الشائعة.",
    "example": "Curriculum Rules"
  },
  "accuracy": {
    "ar": "دقة الإجابات (%)",
    "type": "مقياس إحصائي",
    "def": "النسبة المئوية للإجابات الصحيحة مقارنة بإجمالي المحاولات.",
    "example": "Accuracy: 95%"
  },
  "score": {
    "ar": "الدرجة / النقاط (XP)",
    "type": "مقياس تقدم",
    "def": "نقاط الخبرة المكتسبة من إنجاز المهام والتدريبات والامتحانات.",
    "example": "Total XP Score"
  },
  "points": {
    "ar": "النقاط المكتسبة",
    "type": "مقياس تقدم",
    "def": "النقاط المضافة لرصيدك عند الإجابة بشكل صحيح.",
    "example": "+25 Points"
  },
  "streak": {
    "ar": "سلسلة الإجابات الصحيحة المتتالية",
    "type": "مقياس تحفيزي",
    "def": "عدد الأسئلة التي تم حلها بنجاح وراء بعضها دون ارتكاب أي خطأ.",
    "example": "Streak: 7 Correct in a row"
  },
  "rank": {
    "ar": "الرتبة والمستوى الأكاديمي",
    "type": "مستوى الطالب",
    "def": "لقب الطالب التقديري بحسب مجموع نقاط خبرته وتفوقه.",
    "example": "Current Rank: Number Champion"
  },
  "grade": {
    "ar": "التقدير الجامعي الأكاديمي",
    "type": "تقييم رسمي",
    "def": "التقدير المعتمد للامتحان (A+, A, B+, B, C+, C, D, F) وفق المعايير الجامعية.",
    "example": "Grade: A+ (Excellent)"
  },
  "diagnosis": {
    "ar": "التشخيص التعليمي للخطأ",
    "type": "تغذية راجعة",
    "def": "تحليل ذكي لسبب الخطأ وإرشاد الطالب للقاعدة الصحيحة لتجنب تكراره.",
    "example": "Smart Error Diagnosis"
  },
  "mistake": {
    "ar": "خطأ / إجابة غير صحيحة",
    "type": "سجل تدريب",
    "def": "مسألة لم يوفق الطالب في حلها، يتم حفظها في مركز المراجعة لإعادة التدرب عليها.",
    "example": "Recorded Mistake"
  },
  "mistakes": {
    "ar": "سجل الأخطاء والمسائل للمراجعة",
    "type": "سجل تدريب",
    "def": "القسم المخصص لتثبيت المفاهيم وإعادة التدريب على ما تم ارتكاب خطأ فيه.",
    "example": "Mistakes Hub"
  },
  "sample": {
    "ar": "عينة / مثال نموذجي",
    "type": "نموذج سريع",
    "def": "مسألة جاهزة من الشيت يمكن تحميلها بضغطة زر في الحاسبة لتجربتها.",
    "example": "Quick Sheet Sample"
  },
  "samples": {
    "ar": "عينات وأمثلة سريعة",
    "type": "نماذج سريعة",
    "def": "مجموعة من المسائل النموذجية للشيت في الحاسبة الذكية.",
    "example": "Try Sheet Samples"
  },
  "calculator": {
    "ar": "حاسبة التحويلات الذكية",
    "type": "أداة تفاعلية",
    "def": "أداة لحساب أي تحويل بين الأنظمة الأربعة وعرض خطوات الحل الأكاديمية بالتفصيل.",
    "example": "Smart Step-by-Step Calculator"
  },
  "guide": {
    "ar": "دليل الشرح الأكاديمي",
    "type": "مرجع تعليمي",
    "def": "الملخص الشامل للقواعد والأمثلة المحلولة لكل مرحلة تحويل.",
    "example": "Curriculum Guide & Rules"
  },
  "result": {
    "ar": "النتيجة / الناتج النهائي",
    "type": "مخرج نهائي",
    "def": "القيمة النهائية المحسوبة للتحويل أو ناتج الاختبار.",
    "example": "Final Conversion Result"
  },
  "input": {
    "ar": "المدخل / القيمة المدخلة",
    "type": "بيانات مدخلة",
    "def": "العدد الذي يدخله المستخدم أو الذي يبدأ به السؤال.",
    "example": "Input Value"
  },
  "output": {
    "ar": "المخرج / القيمة الناتجة",
    "type": "بيانات ناتجة",
    "def": "الناتج بعد تطبيق عملية التحويل.",
    "example": "Output Value"
  },
  "verify": {
    "ar": "تحقق / تأكد من الإجابة",
    "type": "إجراء تصحيح",
    "def": "التأكد من صحة الناتج ومقارنته بالإجابة النموذجية.",
    "example": "Verify your steps"
  },
  "check": {
    "ar": "افحص / تحقق",
    "type": "زر إجراء",
    "def": "زر فحص الإجابة المقدمة في التدريب أو الامتحان.",
    "example": "Check Answer Button"
  },
  "correct": {
    "ar": "صحيح / إجابة ممتازة",
    "type": "حالة إجابة",
    "def": "الحالة الإيجابية التي تؤكد صحة إجابة الطالب وحصوله على النقاط الكاملة.",
    "example": "Correct Answer! +15 XP"
  },
  "wrong": {
    "ar": "غير صحيح / حاول مجدداً",
    "type": "حالة إجابة",
    "def": "حالة عدم مطابقة الإجابة للناتج الصحيح مع تقديم التوجيه والتشخيص.",
    "example": "Incorrect Answer"
  },
  "hint": {
    "ar": "تلميح / إرشاد مساعد",
    "type": "مساعدة تعليمية",
    "def": "مساعدة إرشادية مختصرة تذكر الطالب بالقاعدة دون إعطائه الحل كاملاً.",
    "example": "Helpful Hint"
  },
  "determine": {
    "ar": "حدّد / احسب بدقة",
    "type": "فعل أمر بالمسائل",
    "def": "المطلوب حسابه أو استنتاجه بدقة في المسألة.",
    "example": "Determine the number of bits"
  },
  "calculate": {
    "ar": "احسب / قم بالحساب",
    "type": "فعل أمر بالمسائل",
    "def": "تطبيق العمليات الحسابية للوصول للناتج.",
    "example": "Calculate the decimal equivalent"
  },
  "find": {
    "ar": "أوجد / احسب",
    "type": "فعل أمر بالمسائل",
    "def": "المطلوب الوصول إليه في السؤال.",
    "example": "Find the octal representation"
  },
  "show": {
    "ar": "بيّن / اعرض الخطوات",
    "type": "فعل أمر بالمسائل",
    "def": "توضيح خطوات الحل بالتفصيل.",
    "example": "Show full working steps"
  },
  "following": {
    "ar": "التالي / المسائل الآتية",
    "type": "كلمة إرشادية",
    "def": "المسائل أو الأرقام المذكورة في نص السؤال.",
    "example": "Convert the following numbers"
  },
  "given": {
    "ar": "المعطى / بالنظر إلى",
    "type": "بيانات المسألة",
    "def": "العدد أو الشرط المذكور مسبقاً في رأس المسألة.",
    "example": "Given the binary string"
  },
  "each": {
    "ar": "كل / كل رمز بمفرده",
    "type": "كلمة توجيهية",
    "def": "تطبيق القاعدة على كل خانة أو مجموعة على حدة.",
    "example": "Expand each hex digit into 4 bits"
  },
  "between": {
    "ar": "بين (النظامين)",
    "type": "حرف ربط",
    "def": "الربط بين نظامين مختلفين.",
    "example": "Convert between octal and hex"
  },
  "from": {
    "ar": "من (النظام الأصلي)",
    "type": "حرف ربط",
    "def": "النظام الأساسي الذي نبدأ منه التحويل.",
    "example": "From Base 10"
  },
  "to": {
    "ar": "إلى (النظام المستهدف)",
    "type": "حرف ربط",
    "def": "النظام المطلوب التحويل إليه.",
    "example": "To Base 2"
  },
  "both": {
    "ar": "كلاهما / معاً",
    "type": "كلمة ربط",
    "def": "تطبيق الإجراء على الشقين الصحيح والكسري معاً.",
    "example": "Convert both integer and fraction"
  },
  "table": {
    "ar": "الجدول / مصفوفة البيانات",
    "type": "تنظيم",
    "def": "جدول مقارنة الأوزان أو جدول الحقيقة.",
    "example": "Weights Reference Table"
  },
  "column": {
    "ar": "العمود",
    "type": "تنظيم",
    "def": "العمود الرأسي في جدول القسمة أو الأوزان.",
    "example": "Remainders Column"
  },
  "row": {
    "ar": "الصف الأفقي",
    "type": "تنظيم",
    "def": "الصف الأفقي في جدول التحويلات.",
    "example": "Weights Row"
  },
  "order": {
    "ar": "الترتيب / الاتجاه",
    "type": "تنظيم خطوات",
    "def": "اتجاه قراءة الخانات (من أسفل لأعلى أو من اليمين لليسار).",
    "example": "Read in reverse order"
  },
  "reverse": {
    "ar": "معاكس / قراءة بالعكس",
    "type": "تنظيم خطوات",
    "def": "قراءة بواقي القسمة من الأسفل للأعلى (عكس ترتيب الحساب).",
    "example": "Reverse order (bottom-up)"
  },
  "bottom": {
    "ar": "الأسفل / الخانة الأخيرة",
    "type": "موقع",
    "def": "أسفل عمود القسمة، وهو الخانة الأكثر أهمية (MSB).",
    "example": "Bottom of the column"
  },
  "top": {
    "ar": "الأعلى / البداية",
    "type": "موقع",
    "def": "أعلى العمود في القسمة أو ضرب الكسور.",
    "example": "Top-down reading for fractions"
  },
  "left": {
    "ar": "اليسار / جهة الشمال",
    "type": "اتجاه",
    "def": "الجهة التي نضيف بها أصفار الحشو في الجزء الصحيح.",
    "example": "Pad with zeros to the left"
  },
  "right": {
    "ar": "اليمين / جهة اليمين",
    "type": "اتجاه",
    "def": "الجهة التي نبدأ منها تجميع البتات في الجزء الصحيح.",
    "example": "Group bits starting from the right"
  },
  "least": {
    "ar": "الأقل (قيمة أو وزناً)",
    "type": "مقارنة",
    "def": "أقل خانة وزناً في العدد.",
    "example": "Least Significant"
  },
  "most": {
    "ar": "الأكثر (قيمة أو وزناً)",
    "type": "مقارنة",
    "def": "أكبر خانة وزناً في العدد.",
    "example": "Most Significant"
  },
  "greater": {
    "ar": "أكبر من",
    "type": "مقارنة",
    "def": "قيمة عددية تفوق قيمة أخرى.",
    "example": "Greater than or equal to"
  },
  "less": {
    "ar": "أقل من / أصغر من",
    "type": "مقارنة",
    "def": "قيمة عددية أصغر من قيمة أخرى.",
    "example": "Less than base"
  },
  "equal": {
    "ar": "يساوي / متطابق",
    "type": "مقارنة",
    "def": "تساوي الكميتين العدديتين في نظامين مختلفين.",
    "example": "(15)₁₀ is equal to (F)₁₆"
  },
  "equivalent": {
    "ar": "المكافئ الرياضي",
    "type": "مفهوم أساسي",
    "def": "القيمة المساوية تماماً للعدد ولكن في نظام عددي مختلف.",
    "example": "Binary equivalent"
  },
  "represent": {
    "ar": "يمثّل / التعبير عن",
    "type": "تمثيل",
    "def": "التعبير عن القيمة العددية باستخدام رموز النظام.",
    "example": "Represent in octal"
  },
  "representation": {
    "ar": "التمثيل الرقمي",
    "type": "تمثيل",
    "def": "الصيغة المكتوبة للعدد في نظام معين.",
    "example": "Two's complement representation"
  },
  "complete": {
    "ar": "مكتمل / يُكمل",
    "type": "حالة",
    "def": "إكمال مجموعات البتات أو إتمام جميع تمارين الشيت.",
    "example": "Complete all 12 stages"
  },
  "select": {
    "ar": "اختر / حدد",
    "type": "أمر واجهة",
    "def": "اختيار النظام المطلوب أو الخيار الصحيح.",
    "example": "Select Target Base"
  },
  "enter": {
    "ar": "أدخل / اكتب",
    "type": "أمر واجهة",
    "def": "كتابة العدد المطلوب تحويله في خانة الإدخال.",
    "example": "Enter any number"
  },
  "choose": {
    "ar": "اختر الإجابة",
    "type": "أمر واجهة",
    "def": "انتقاء الإجابة الصحيحة من بين الخيارات.",
    "example": "Choose correct option"
  },
  "cache": {"ar":"ذاكرة التخزين المؤقت السريعة","ph":"/kæʃ/","pos":"noun","def":"ذاكرة صغيرة وفائقة السرعة داخل المعالج أو قريبة منه تحتفظ بالبيانات الأكثر استخداماً لتسريع الوصول.","ex":"A processor's performance is determined by its architecture, core count, thread count, clock frequency (GHz), and cache size."},
  "kernel": {"ar":"نواة النظام","ph":"/ˈkɜːnl/","pos":"noun","def":"الجزء الأساسي في نظام التشغيل الذي يدير المعالج والذاكرة والأجهزة.","ex":"Android is a mobile operating system based on a modified version of the Linux kernel."},
  "core": {"ar":"نواة المعالج","ph":"/kɔː/","pos":"noun","def":"وحدة معالجة مستقلة داخل المعالج تنفذ التعليمات، وزيادة عدد الأنوية تسمح بتنفيذ مهام أكثر في نفس الوقت.","ex":"A processor's performance is determined by its architecture, core count, thread count, clock frequency (GHz), and cache size."},
  "clock": {"ar":"ساعة المعالج (التردد)","ph":"/klɒk/","pos":"noun","def":"نبضات منتظمة تحدد سرعة تنفيذ المعالج للعمليات، وتُقاس بالجيجاهرتز (GHz).","ex":"A processor's performance is determined by its architecture, core count, thread count, clock frequency (GHz), and cache size."},
  "vram": {"ar":"ذاكرة كرت الشاشة","ph":"/ˈviː ræm/","pos":"noun","def":"ذاكرة مخصصة لمعالج الرسوميات (GPU) تخزن الصور والنسيج أثناء المعالجة.","ex":"Which type of GPU has dedicated graphics memory (VRAM)?"},
  "nvme": {"ar":"قرص NVMe السريع","ph":"/ˌen viː em ˈiː/","pos":"noun","def":"نوع من أقراص SSD يتصل بسرعة عالية جداً ويتفوق في السرعة على أقراص SATA.","ex":"16 GB of RAM allows running modern IDEs, Docker, and Virtual Machines smoothly, paired with a fast 512GB-1TB NVMe SSD."},
  "ascii": {"ar":"كود أسكي","ph":"/ˈæski/","pos":"noun","def":"كود شائع لتمثيل الحروف والأرقام والرموز بأرقام ثنائية داخل الحاسوب.","ex":"ASCII (American Standard Code for Information Interchange) is the most widely used alphanumeric code."},
  "linux": {"ar":"لينكس","ph":"/ˈlɪnəks/","pos":"noun","def":"نظام تشغيل مفتوح المصدر يعتمد عليه أندرويد وكثير من الخوادم.","ex":"Linux is an operating system (software), while Motherboard, Keyboard, and SSD are physical hardware devices."},
  "windows": {"ar":"ويندوز","ph":"/ˈwɪndəʊz/","pos":"noun","def":"نظام تشغيل من مايكروسوفت للحواسيب الشخصية.","ex":"RAM is a physical memory module with silicone chips, whereas Windows, Word, and Chrome are software."},
  "android": {"ar":"أندرويد","ph":"/ˈændrɔɪd/","pos":"noun","def":"نظام تشغيل للهواتف المحمولة مبني على نواة لينكس.","ex":"Android is a mobile operating system based on a modified version of the Linux kernel."},
  "python": {"ar":"بايثون","ph":"/ˈpaɪθɒn/","pos":"noun","def":"لغة برمجة عالية المستوى تُنفذ بالمفسر سطراً بسطر.","ex":"An interpreter reads and executes source code line-by-line in real-time (e.g., Python, JavaScript)."},
  "java": {"ar":"جافا","ph":"/ˈdʒɑːvə/","pos":"noun","def":"لغة برمجة عالية المستوى مستخدمة في تطبيقات كثيرة.","ex":"Programming languages (Python, C++, Java) serve as the communication medium between humans and computers."},
  "gigo": {"ar":"القمامة داخل قمامة خارج","ph":"/ˈɡaɪɡəʊ/","pos":"noun","def":"مبدأ يعني أن المدخلات الخاطئة تعطي مخرجات خاطئة لأن الحاسوب ينفذ ما يُعطى له فقط.","ex":"GIGO (Garbage In, Garbage Out) emphasizes that computers compute strictly what is provided; incorrect inputs produce incorrect outputs."},
  "ipos": {"ar":"دورة الإدخال والمعالجة والتخزين والإخراج","ph":"/ˈaɪpɒs/","pos":"noun","def":"الدورة الأساسية لعمل الحاسوب: Input ثم Process ثم Storage ثم Output.","ex":"The IPOS cycle: Input (raw data) → Process (CPU computation) → Storage (saving data) → Output (presenting results)."},
  "utility": {"ar":"برامج الخدمات المساعدة","ph":"/juːˈtɪləti ˈsɒftweə/","pos":"noun","def":"برامج تساعد في إدارة موارد الحاسوب وصيانتها وحمايتها مثل مضاد الفيروسات وتنظيف القرص والضغط.","ex":"Utility software helps manage, maintain, tune, and protect computer resources (antivirus, disk cleanup, defragmenters, compression)."},
  "antivirus": {"ar":"مضاد الفيروسات","ph":"/ˌæntiˈvaɪrəs/","pos":"noun","def":"برنامج يكتشف البرمجيات الضارة ويحمي الحاسوب منها.","ex":"Utility software helps manage, maintain, tune, and protect computer resources (antivirus, disk cleanup, defragmenters, compression)."},
  "compression": {"ar":"الضغط","ph":"/kəmˈpreʃn/","pos":"noun","def":"تقليل حجم الملفات لتوفير مساحة التخزين أو تسريع النقل.","ex":"Utility software helps manage, maintain, tune, and protect computer resources (antivirus, disk cleanup, defragmenters, compression)."},
  "assembly": {"ar":"لغة التجميع","ph":"/əˈsembli ˈlæŋɡwɪdʒ/","pos":"noun","def":"لغة منخفضة المستوى تستخدم رموزاً مختصرة مثل MOV وADD يترجمها المجمّع (Assembler) إلى لغة الآلة.","ex":"An assembler translates mnemonic assembly language assembly instructions (e.g., MOV, ADD) into raw binary machine code."},
  "high-level": {"ar":"عالي المستوى","ph":"/ˌhaɪ ˈlevl/","pos":"adjective","def":"لغات أو برامج قريبة من لغة الإنسان وبعيدة عن تفاصيل العتاد.","ex":"The OS stands between human users, high-level application software, and low-level physical hardware."},
  "low-level": {"ar":"منخفض المستوى","ph":"/ˌləʊ ˈlevl/","pos":"adjective","def":"قريب من العتاد ولغة الآلة وبعيد عن لغة الإنسان.","ex":"The OS stands between human users, high-level application software, and low-level physical hardware."},
  "translator": {"ar":"المترجم (مترجم لغات البرمجة)","ph":"/trænzˈleɪtə/","pos":"noun","def":"برنامج يحوّل كود لغة البرمجة إلى لغة الآلة، ومنه Compiler وInterpreter وAssembler.","ex":"Why are programming language translators needed?"},
  "variable": {"ar":"متغير","ph":"/ˈveəriəbl/","pos":"noun","def":"اسم يحجز مكاناً في الذاكرة لتخزين قيمة يمكن أن تتغير أثناء تنفيذ البرنامج.","ex":"Variable Swapping & Arithmetic Trace What will be the output of the program (the printed values of A and B) after all the steps are executed?"},
  "loop": {"ar":"حلقة تكرارية","ph":"/luːp/","pos":"noun","def":"تركيب في الخوارزمية يكرر مجموعة خطوات حتى يتحقق شرط معين.","ex":"Taylor Series Approximation Loop If the input is N = 1, what will be the final output printed by the program?"},
  "sequence": {"ar":"التسلسل","ph":"/ˈsiːkwəns/","pos":"noun","def":"تنفيذ الخطوات واحدة بعد الأخرى بالترتيب.","ex":"Which sequence best represents how a computer works?"},
  "partition": {"ar":"تقسيم","ph":"/pɑːˈtɪʃn/","pos":"verb","def":"تقسيم السلسلة الثنائية إلى مجموعات متساوية، مثل 3 بتات للثماني أو 4 بتات للسادس عشر.","ex":"Triplet Grouping: Partition binary string into 3-bit groups from right to left."},
  "cloud": {"ar":"الحوسبة السحابية","ph":"/klaʊd kəmˈpjuːtɪŋ/","pos":"noun","def":"تقديم خدمات التخزين والمعالجة عبر الإنترنت بدلاً من الجهاز المحلي.","ex":"Civil Engineering is an engineering field focused on physical structures, whereas Cybersecurity, Cloud Computing, and Data Science are core areas of IT."},
  "database": {"ar":"قاعدة بيانات","ph":"/ˈdeɪtəbeɪs/","pos":"noun","def":"مجموعة منظمة من البيانات يمكن تخزينها والبحث فيها وتحديثها بسهولة.","ex":"Information Technology (IT) encompasses the complete ecosystem: computer systems, software, networking, databases, and digital tools."},
  "server": {"ar":"خادم","ph":"/ˈsɜːvə/","pos":"noun","def":"حاسوب يقدم خدمات أو بيانات لأجهزة أخرى عبر الشبكة.","ex":"The banking application that processes transactions and communicates with bank servers is Software."},
  "embedded": {"ar":"مدمج","ph":"/ɪmˈbedɪd/","pos":"adjective","def":"نظام أو برنامج مدمج داخل جهاز متخصص ليؤدي وظيفة محددة.","ex":"An embedded operating system is a dedicated, compact OS embedded into specialized hardware appliances and IoT devices."},
  "real-time": {"ar":"في الوقت الحقيقي","ph":"/ˌriːəl ˈtaɪm/","pos":"adjective","def":"يحدث أو يُنفَّذ فوراً أثناء التشغيل دون تأخير ملحوظ.","ex":"An interpreter reads and executes source code line-by-line in real-time (e.g., Python, JavaScript)."},
  "booting": {"ar":"إقلاع النظام","ph":"/ˈbuːtɪŋ/","pos":"noun","def":"عملية بدء تشغيل الحاسوب وتحميل نظام التشغيل في الذاكرة.","ex":"Solid State Drives deliver near-instant seek times, high IOPS, silent operation, and dramatic speedups in booting and app loading."},
  "permission": {"ar":"صلاحية","ph":"/pəˈmɪʃn/","pos":"noun","def":"إذن يحدد ما يمكن للمستخدم أو البرنامج فعله بملف أو مورد.","ex":"File management organizes data into structured hierarchies of directories, manages file names, paths, permissions, and metadata."},
  "platter": {"ar":"القرص المغناطيسي الدوار","ph":"/ˈplætə/","pos":"noun","def":"أسطوانة معدنية داخل HDD تُسجَّل عليها البيانات مغناطيسياً وتقرؤها رؤوس ميكانيكية.","ex":"HDDs record magnetic patterns onto spinning metal platters read by mechanical heads."},
  "throughput": {"ar":"الإنتاجية الفعلية","ph":"/ˈθruːpʊt/","pos":"noun","def":"كمية العمل أو البيانات التي ينجزها النظام فعلياً في وحدة زمن.","ex":"Instructions Per Cycle (IPC), microarchitecture efficiency, cache memory, core counts, and thermal envelopes heavily alter actual throughput beyond raw GHz."},
  "rendering": {"ar":"التصيير (رسم المشاهد)","ph":"/ˈrendərɪŋ/","pos":"noun","def":"توليد الصور أو المشاهد ثلاثية الأبعاد بالحاسوب، وهو عمل يناسب معالج الرسوميات.","ex":"The Graphics Processing Unit (GPU) features thousands of cores optimized for parallel computation (3D rendering, video encoding, AI/ML models)."},
  "parallel": {"ar":"متوازٍ","ph":"/ˈpærəlel/","pos":"adjective","def":"تنفيذ عدة عمليات في نفس الوقت، وهو ما تتميز به أنوية GPU.","ex":"Which component is designed especially for graphics and parallel workloads?"}
};

    // ==========================================================================
    // 2. I18N LOCALIZATION DICTIONARY (ENGLISH & ARABIC)
    // ==========================================================================
    const I18N = {
      en: {
        brandTitle: 'IT Essentials Course Platform (Number Systems & Architecture)',
        brandSubtitle: 'Academic Computing & Digital Fundamentals (Level 1)',
        themeLight: '☀️ Light Mode',
        themeDark: '🌙 Dark Mode',
        langBtn: '🌐 عربي',
        xpUnit: 'XP',
        streakLabel: 'Streak:',
        navLectures: '📚 Lectures Syllabus',
        navStages: '🎯 12 Conversions',
        navSheet: '📝 Tutorial 3 Sheet',
        navCalc: '🧮 Smart Solver',
        navMistakes: '🎯 Mistakes Review',
        navExam: '🏆 Exam Center',
        
        // Lectures View
        lecBannerTitle: 'Academic IT Essentials Platform',
        lecBannerSubtitle: 'Course: IT Essentials - Level 1 (Computer Fundamentals)',
        lecBannerDesc: 'Welcome to the comprehensive academic platform for IT Essentials. The course is structured into standardized lectures, with Lecture 3 (Number Systems & Tutorial 3 Sheet) serving as the active interactive core featuring all 12 conversions, step solvers, and exam suites.',
        lecBtnLec3: '🚀 Go to Lecture 3 Lab (Conversions)',
        lecBtnSheet: '📝 Tutorial 3 Sheet',
        lecBtnCalc: '🧮 Converter & Step Solver',
        lecGridHeader: '📚 Course Lectures Syllabus (IT Essentials):',
        lecTopicsHeader: 'Key Topics & Learning Outcomes:',
        lecBtnReview: '📖 Review Lecture Summary & Questions',
        
        // Stages View
        stagesBannerTitle: 'Lecture 3: Number Systems & All 12 Conversions Lab',
        stagesBannerDesc: 'Master all 12 conversion routes between Decimal, Binary, Octal, and Hexadecimal, featuring step-by-step rules and Tutorial 3 college exercises.',
        masteryLabel: 'Overall Conversions Mastery:',
        catAll: 'All 12 Conversions',
        catDec: '1. To/From Decimal (Base 10)',
        catBin: '2. Binary Direct (Octal & Hex)',
        catBridge: '3. Binary Bridge (Octal ↔ Hex)',
        btnGuide: '📖 Explanation & Solved Example',
        btnSheetSec: '📝 Sheet Questions',
        btnStartPractice: '🚀 Start Practice',
        
        // Sheet View
        sheetBannerTitle: 'Tutorial 3: Official College Practice Sheet (90 Interactive Questions)',
        sheetBannerDesc: 'The complete set of 90 questions organized by section, matching the official curriculum with instant step-by-step feedback.',
        btnFullSheetExam: '🏆 Full Sheet Exam (30 Questions)',
        btnRandomSheet: '🎲 Quick Practice (10 Questions)',
        
        // Calc View
        calcBannerTitle: 'Smart Number Systems Calculator (Step-by-Step Solver)',
        calcBannerDesc: 'Enter any integer or fractional number in any base, and select the target base to view comprehensive academic steps.',
        calcSamplesLabel: 'Quick Sheet Samples:',
        calcInputLabel: 'Enter Number (Integer or Fractional):',
        calcFromLabel: 'From Base:',
        calcToLabel: 'To Base:',
        calcBtnSolve: '⚡ Calculate & Show Academic Steps',
        calcStepsHeader: '🎬 Academic Step-by-Step Solution:',
        
        // Mistakes View
        mistakesBannerTitle: 'My Mistakes Diagnostic Center',
        mistakesBannerDesc: 'All questions where an error occurred are automatically saved here so you can review the diagnostic feedback and retrain.',
        mistakesBtnClear: '🗑️ Clear Mistakes History',
        mistakesEmpty: '🎉 Excellent! Your mistakes log is completely empty.',
        
        // Exam View
        examBannerTitle: 'Standardized Academic Exam & Assessment Center',
        examBannerDesc: 'Rigorous academic testing suites with instant grading and official university evaluations (A+ to F).',
        exam1Title: 'Exam 1: Comprehensive Sheet Exam',
        exam1Desc: '30 questions covering all 12 sheet sections, testing speed, accuracy, and mastery.',
        exam2Title: 'Exam 2: Official Midterm Mock Exam',
        exam2Desc: '20 standardized midterm questions including integers, fractions, and error diagnosis.',
        exam3Title: 'Exam 3: Speed & Accuracy Sprint',
        exam3Desc: '10 rapid questions with a 60-second timer to test rapid mental conversion reflexes.',
        exam4Title: 'Exam 4: Comprehensive Master Exam',
        exam4Desc: '40 challenging questions across all 12 conversions, fractions, and theoretical concepts.',
        examBtnStart: '🚀 Start Exam Now',
        
        // Arena / Controls
        btnCheckAns: '✓ Check Answer',
        btnHint: '💡 Hint',
        btnGiveUp: '💡 Give Up / Show Steps',
        btnNextQ: 'Next Question →',
        btnFinishExam: 'View Final Report 🏆',
        glossaryTip: '💡 Tip: Click on ANY word in the explanation to instantly view its Arabic meaning and technical definition!'
      },
      ar: {
        brandTitle: 'منصة مقرر أساسيات تكنولوجيا المعلومات',
        brandSubtitle: 'المنصة الأكاديمية الشاملة • تكنولوجيا المعلومات والحاسب (المستوى الأول)',
        themeLight: '☀️ الوضع الفاتح',
        themeDark: '🌙 الوضع الداكن',
        langBtn: '🌐 English',
        xpUnit: 'نقطة',
        streakLabel: 'سلسلة:',
        navLectures: '📚 دليل المحاضرات الأكاديمية',
        navStages: '🗺️ المحاضرة 3: التحويلات الـ 12',
        navSheet: '📝 شيت المحاضرة 3 (التمارين)',
        navCalc: '🧮 حاسبة التحويلات بالخطوات',
        navMistakes: '🎯 مراجعة أخطائي',
        navExam: '🏆 مركز الاختبارات والتقييم',
        
        // Lectures View
        lecBannerTitle: 'المنصة الأكاديمية لمقرر تكنولوجيا المعلومات',
        lecBannerSubtitle: 'مقرر: أساسيات تكنولوجيا المعلومات (المستوى الأول)',
        lecBannerDesc: 'أهلاً بك في المنصة الأكاديمية الشاملة لمقرر تكنولوجيا المعلومات. تم تقسيم المنصة إلى محاضرات دراسية معيارية، وتُعد المحاضرة الثالثة (الأنظمة العددية وشيت توتوريال 3) هي النواة النشطة التفاعلية بالكامل المزودة بجميع التحويلات الـ 12 وحلول الشيت النموذجية والاختبارات التفاعلية.',
        lecBtnLec3: '🚀 الانتقال لمختبر المحاضرة 3 (الأنظمة العددية)',
        lecBtnSheet: '📝 شيت المحاضرة 3',
        lecBtnCalc: '🧮 حاسبة التحويلات وخطوات الحل',
        lecGridHeader: '📚 فهرس المحاضرات الأكاديمية للمقرر:',
        lecTopicsHeader: 'أبرز محاور ومخرجات المحاضرة:',
        lecBtnReview: '📖 استعراض ملخص وأسئلة المحاضرة',
        
        // Stages View
        stagesBannerTitle: 'المحاضرة 3: مختبر الأنظمة العددية والتحويلات الـ 12',
        stagesBannerDesc: 'تدرب على مسارات التحويل الـ 12 كاملةً بين الأنظمة الأربعة (العشري، الثنائي، الثماني، والسادس عشر)، مع توثيق خطوات الحل وقواعد الشيت الأكاديمي.',
        masteryLabel: 'إجمالي نسبة إتقان التحويلات:',
        catAll: 'جميع التحويلات الـ 12',
        catDec: '1. تحويلات النظام العشري (من وإلى الأساس 10)',
        catBin: '2. تحويلات الثنائي المباشرة (مع الثماني والسادس عشر)',
        catBridge: '3. محطة الجسر الثنائي (بين الثماني والسادس عشر)',
        btnGuide: '📖 شرح طريقة الحل والمثال المحلول',
        btnSheetSec: '📝 حل أسئلة الشيت',
        btnStartPractice: '🚀 بدء التدريب',
        
        // Sheet View
        sheetBannerTitle: 'شيت المحاضرة 3: التدريب الشامل لجميع أقسام الشيت الـ 12 (90 سؤالاً)',
        sheetBannerDesc: 'جميع مسائل شيت الكلية الـ 90 مقسمة بدقة حسب الأقسام الـ 12 مع التصحيح الفوري والشرح الأكاديمي لكل سؤال.',
        btnFullSheetExam: '🏆 امتحان الشيت الشامل (30 سؤالاً عشوائياً من الشيت)',
        btnRandomSheet: '🎲 تدريب سريع عشوائي (10 أسئلة)',
        
        // Calc View
        calcBannerTitle: 'حاسبة التحويلات الذكية (مع خطوات الحل النموذجية)',
        calcBannerDesc: 'أدخل أي عدد صحيح أو كسري في أي نظام عددي، واختر النظام المطلوب لتحصل على الناتج النهائي + خطوات الحل النموذجية المفصلة خطوة بخطوة.',
        calcSamplesLabel: 'أمثلة سريعة من الشيت:',
        calcInputLabel: 'أدخل العدد (صحيح أو كسري):',
        calcFromLabel: 'من النظام (الأصل):',
        calcToLabel: 'إلى النظام (المستهدف):',
        calcBtnSolve: '⚡ احسب واعرض خطوات الحل النموذجية',
        calcStepsHeader: '🎬 خطوات الحل النموذجية خطوة بخطوة:',
        
        // Mistakes View
        mistakesBannerTitle: 'مركز تشخيص ومراجعة أخطائي الشخصية',
        mistakesBannerDesc: 'يتم حفظ جميع الأسئلة التي تعثرت بها هنا تلقائياً لتقوم بمراجعة التشخيص وإعادة التدرب عليها حتى تتقنها تماماً.',
        mistakesBtnClear: '🗑️ مسح سجل الأخطاء',
        mistakesEmpty: '🎉 رائع! لا توجد أخطاء مسجلة حالياً، استمر في تفوقك!',
        
        // Exam View
        examBannerTitle: 'مركز الاختبارات والتقييم الأكاديمي المعتمد',
        examBannerDesc: 'مجموعة اختبارات معيارية مصممة خصيصاً وفق شيت التحويلات الأكاديمي الشامل مع التصحيح الفوري وإصدار التقديرات الأكاديمية المعتمدة.',
        exam1Title: 'الاختبار 1: امتحان شيت الكلية الشامل',
        exam1Desc: '30 سؤالاً شاملاً تغطي كافة أسئلة شيت الكلية الـ 12 بالتساوي لقياس مدى جاهزيتك.',
        exam2Title: 'الاختبار 2: محاكاة امتحان الميدتيرم الأكاديمي',
        exam2Desc: '20 سؤالاً معيارياً يماثل أسئلة امتحان منتصف الفصل بالضبط (أعداد صحيحة، كسور، واكتشاف أخطاء).',
        exam3Title: 'الاختبار 3: تحدي السرعة والدقة',
        exam3Desc: '10 أسئلة سريعة لقياس سرعة البديهة والحل الذهني المباشر.',
        exam4Title: 'الاختبار 4: الاختبار التراكمي الشامل',
        exam4Desc: 'اختبار شامل عالي المستوى يختبر جميع التحويلات الـ 12 مع المسائل الكسرية والمفاهيم النظرية للمقرر بالكامل.',
        examBtnStart: '🚀 ابدأ الاختبار الآن',
        
        // Arena / Controls
        btnCheckAns: '✓ تحقق من الإجابة',
        btnHint: '💡 تلميح',
        btnGiveUp: '💡 استسلمت / اعرض طريقة الحل النموذجية',
        btnNextQ: 'التحدي التالي ←',
        btnFinishExam: 'عرض النتيجة النهائية 🏆',
        glossaryTip: '💡 تلميح: اضغط على أي كلمة في الشرح لمعرفة معناها بالعربية وشرحها الأكاديمي فوراً!'
      }
    };

    // Global Language & Theme State
    let currentLang = 'ar'; // Arabic is the default UI language
    try {
      const savedLang = localStorage.getItem('app_lang');
      if (savedLang === 'ar' || savedLang === 'en') currentLang = savedLang;
    } catch (e) {}

    let currentTheme = 'dark';
    try {
      const savedTheme = localStorage.getItem('app_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') currentTheme = savedTheme;
    } catch (e) {}

    // ==========================================================================
    // 3. THEME TOGGLING FUNCTIONALITY
    // ==========================================================================
    function setTheme(theme) {
      currentTheme = theme;
      if (theme === 'light') {
        document.body.classList.add('light-theme');
      } else {
        document.body.classList.remove('light-theme');
      }
      try { localStorage.setItem('app_theme', theme); } catch (e) {}
      updateThemeButton();
    }

    function toggleTheme() {
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    }

    function updateThemeButton() {
      const btn = document.getElementById('themeToggleText');
      if (!btn) return;
      const t = I18N[currentLang];
      btn.textContent = currentTheme === 'dark' ? (currentLang === 'en' ? '☀️ Light' : '☀️ الفاتح') : (currentLang === 'en' ? '🌙 Dark' : '🌙 الداكن');
    }

    // ==========================================================================
    // 4. LANGUAGE SWITCHING FUNCTIONALITY
    // ==========================================================================

    function updateAllViewBilingualTexts() {
      const isEn = (currentLang === 'en');
      const t = I18N[currentLang];

      // Generic bilingual swap for tagged static strings (lecture pages etc.)
      document.querySelectorAll('[data-i18n-en]').forEach(el => {
        if (!el.hasAttribute('data-i18n-ar')) el.setAttribute('data-i18n-ar', el.innerHTML.trim());
        el.innerHTML = isEn ? el.getAttribute('data-i18n-en') : el.getAttribute('data-i18n-ar');
      });

      // Document Title
      document.title = isEn ? 'Number Systems Lab — Interactive Academic Platform' : 'مختبر الأنظمة العددية — المنصة التعليمية التفاعلية';

      // Topbar Brand & Navigation
      const brandTitle = document.getElementById('brandTitle');
      if (brandTitle) brandTitle.textContent = isEn ? 'Number Systems Lab' : 'المنصة الأكاديمية لمقرر تكنولوجيا المعلومات';
      const brandSub = document.getElementById('brandSubtitle');
      if (brandSub) brandSub.textContent = isEn ? 'IT Essentials • Digital Logic & Architecture (Level 1)' : 'مقرر: أساسيات تكنولوجيا المعلومات (المستوى الأول)';
      const xpUnit = document.getElementById('hudXpUnit');
      if (xpUnit) xpUnit.textContent = isEn ? 'XP' : 'نقطة';
      const streakLabel = document.getElementById('hudStreakLabel');
      if (streakLabel) streakLabel.textContent = isEn ? 'Streak:' : 'حماسة:';

      const navStages = document.getElementById('navTabStages');
      if (navStages) navStages.textContent = isEn ? '🗺️ Conversions Lab' : '🗺️ مختبر التحويلات الـ 12';
      const navSheet = document.getElementById('navTabSheet');
      if (navSheet) navSheet.textContent = isEn ? '📝 Conversions Sheet' : '📝 شيت التحويلات (توتوريال 3)';
      const navLec = document.getElementById('navTabLectures');
      if (navLec) navLec.textContent = isEn ? '📚 Lectures Hub' : '📚 دليل المحاضرات';
      const navCalc = document.getElementById('navTabCalc');
      if (navCalc) navCalc.textContent = isEn ? '🧮 Smart Calculator' : '🧮 حاسبة التحويلات';
      const navMistakes = document.getElementById('navTabMistakes');
      if (navMistakes) navMistakes.innerHTML = (isEn ? '🎯 Mistakes Review' : '🎯 مراجعة الأخطاء') + ' <span class="badge-count" id="mistakeCountBadge">' + (state.mistakes ? state.mistakes.length : 0) + '</span>';
      const navExam = document.getElementById('navTabExam');
      if (navExam) navExam.textContent = isEn ? '🏆 Exam Center' : '🏆 مركز الامتحانات';

      const navLec1 = document.getElementById('navTabLec1');
      if (navLec1) navLec1.textContent = isEn ? '💻 Lecture 1: Hardware & Systems' : '💻 المحاضرة 1: العتاد ونظم الحاسوب';
      const navLec2 = document.getElementById('navTabLec2');
      if (navLec2) navLec2.textContent = isEn ? '🖥️ Lecture 2: OS & Software' : '🖥️ المحاضرة 2: أنظمة التشغيل';
      const navLec4 = document.getElementById('navTabLec4');
      if (navLec4) navLec4.textContent = isEn ? '⚙️ Lecture 4: Programming & Flowcharts' : '⚙️ المحاضرة 4: البرمجة والتدفق';

      // Update Lecture 1 View Headers & Subnav
      const l1Badge = document.getElementById('lec1BadgeTag');
      if (l1Badge) l1Badge.textContent = isEn ? '💻 Module 1 • IT Fundamentals & Hardware Architecture' : '💻 المحاضرة 1 • أساسيات تكنولوجيا المعلومات وعمارة الحاسوب';
      const l1Title = document.getElementById('lec1TitleHead');
      if (l1Title) l1Title.textContent = isEn ? 'Lecture 1: Introduction to IT & Computer Systems' : 'المحاضرة 1: مدخل تكنولوجيا المعلومات ومكونات الحاسوب';
      const l1Sub = document.getElementById('lec1SubTitleHead');
      if (l1Sub) l1Sub.textContent = isEn ? 'Hardware Components, CPU Clock Math, GPU & Memory Sizing (Tutorial 1)' : 'مكونات العتاد، حسابات تردد المعالج، كروت الشاشة والذاكرة (توتوريال 1)';
      const s1G = document.getElementById('subnavLec1Guide');
      if (s1G) s1G.textContent = isEn ? '📖 Theory Guide & Concepts' : '📖 الشرح والمفاهيم الأساسية';
      const s1S = document.getElementById('subnavLec1Sheet');
      if (s1S) s1S.textContent = isEn ? '📝 Tutorial 1 Sheet (50 MCQs)' : '📝 شيت التوتوريال والأسئلة (50 سؤالاً)';
      const s1W = document.getElementById('subnavLec1Written');
      if (s1W) s1W.textContent = isEn ? '✍️ Written Questions & AI Task' : '✍️ الأسئلة المقالية ومهمة الذكاء الاصطناعي';
      const s1B = document.getElementById('subnavLec1Builder');
      if (s1B) s1B.textContent = isEn ? '🛠️ PC Builder & Spec Evaluator' : '🛠️ محاكي مواصفات الحاسوب الذكي';

      // Update Lecture 2 View Headers & Subnav
      const l2Badge = document.getElementById('lec2BadgeTag');
      if (l2Badge) l2Badge.textContent = isEn ? '🖥️ Module 2 • Operating Systems & Software Engineering' : '🖥️ المحاضرة 2 • أنظمة التشغيل وهندسة البرمجيات';
      const l2Title = document.getElementById('lec2TitleHead');
      if (l2Title) l2Title.textContent = isEn ? 'Lecture 2: Operating Systems & Software' : 'المحاضرة 2: أنظمة التشغيل والبرمجيات';
      const l2Sub = document.getElementById('lec2SubTitleHead');
      if (l2Sub) l2Sub.textContent = isEn ? 'The 7 Major OS Functions, Multitasking & Translators (Tutorial 2)' : 'الوظائف السبع الكبرى لنظام التشغيل، وتعدد المهام، والمترجمات (توتوريال 2)';
      const s2G = document.getElementById('subnavLec2Guide');
      if (s2G) s2G.textContent = isEn ? '📖 Theory Guide & Concepts' : '📖 الشرح والمفاهيم الأساسية';
      const s2S = document.getElementById('subnavLec2Sheet');
      if (s2S) s2S.textContent = isEn ? '📝 Tutorial 2 Sheet (50 MCQs)' : '📝 شيت التوتوريال والأسئلة (50 سؤالاً)';
      const s2W = document.getElementById('subnavLec2Written');
      if (s2W) s2W.textContent = isEn ? '✍️ Model Written Answers' : '✍️ الأسئلة المقالية النموذجية';
      const s2Sim = document.getElementById('subnavLec2Sim');
      if (s2Sim) s2Sim.textContent = isEn ? '⚙️ Translators & CPU Scheduler Simulator' : '⚙️ محاكي المترجمات وجدولة المعالج';

      // Update Lecture 4 View Headers & Subnav
      const l4Badge = document.getElementById('lec4BadgeTag');
      if (l4Badge) l4Badge.textContent = isEn ? '⚙️ Module 4 • Programming, Translators & Flowcharts' : '⚙️ المحاضرة 4 • أساسيات البرمجة والمترجمات وخرائط التدفق';
      const l4Title = document.getElementById('lec4TitleHead');
      if (l4Title) l4Title.textContent = isEn ? 'Lecture 4: Programming & Flowchart Logic' : 'المحاضرة 4: البرمجة والمترجمات والتدفق المنطقي';
      const l4Sub = document.getElementById('lec4SubTitleHead');
      if (l4Sub) l4Sub.textContent = isEn ? 'Algorithms, Flowchart Symbols & Variable Tracing (Tutorial 5)' : 'الخوارزميات، الرموز القياسية، وتتبع جداول المتغيرات (توتوريال 5)';
      const s4G = document.getElementById('subnavLec4Guide');
      if (s4G) s4G.textContent = isEn ? '📖 Theory Guide & Concepts' : '📖 الشرح والمفاهيم الأساسية';
      const s4S = document.getElementById('subnavLec4Sheet');
      if (s4S) s4S.textContent = isEn ? '📝 Tutorial 5: Complete & T/F (20 Questions)' : '📝 أسئلة الإكمال والصواب والخطأ (20 سؤالاً)';
      const s4F = document.getElementById('subnavLec4Flow');
      if (s4F) s4F.textContent = isEn ? '📊 Flowchart Tracing & Output (5 Problems)' : '📊 مسائل خرائط التدفق وحساب المخرجات (5 مسائل)';

      // Re-render open lectures if rendered
      if (document.getElementById('lec1GuideContent')) renderLec1Guide();
      if (document.getElementById('lec1QuestionsList')) renderLec1Questions();
      if (document.getElementById('lec1WrittenList')) renderLec1Written();
      if (document.getElementById('builderResultsBox')) updatePcEvaluator();

      if (document.getElementById('lec2GuideContent')) renderLec2Guide();
      if (document.getElementById('lec2QuestionsList')) renderLec2Questions();
      if (document.getElementById('lec2WrittenList')) renderLec2Written();

      if (document.getElementById('lec4GuideContent')) renderLec4Guide();
      if (document.getElementById('lec4QuestionsList')) renderLec4Questions();
      if (document.getElementById('lec4FlowchartsList')) renderLec4Flowcharts();

      // View: Lectures Banner
      const lecBanner = document.querySelector('#viewLectures .sheet-banner');
      if (lecBanner) {
        const uniTag = lecBanner.querySelector('.sheet-uni-tag');
        if (uniTag) uniTag.textContent = isEn ? 'IT Essentials Course (Level 1)' : 'مقرر: أساسيات تكنولوجيا المعلومات (المستوى الأول)';
        const h2 = lecBanner.querySelector('h2');
        if (h2) h2.textContent = isEn ? 'Academic Platform for Information Technology' : 'المنصة الأكاديمية لمقرر تكنولوجيا المعلومات';
        const h3 = lecBanner.querySelector('h3');
        if (h3) h3.textContent = isEn ? 'IT Essentials - Level 1 (Computer Fundamentals)' : 'مقرر: أساسيات تكنولوجيا المعلومات (المستوى الأول)';
        const p = lecBanner.querySelector('p');
        if (p) p.textContent = isEn
          ? 'Welcome to the comprehensive academic platform for IT Essentials. The course is structured into standardized lecture modules. Lecture 3 (Number Systems & Tutorial 3) is the fully interactive core containing all 12 conversions, solved sheet exercises, and exams.'
          : 'أهلاً بك في المنصة الأكاديمية الشاملة لمقرر تكنولوجيا المعلومات. تم تقسيم المنصة إلى محاضرات دراسية معيارية، وتُعد المحاضرة الثالثة (الأنظمة العددية وشيت توتوريال 3) هي النواة النشطة التفاعلية بالكامل المزودة بجميع التحويلات الـ 12 وحلول الشيت النموذجية والاختبارات التفاعلية.';
        const lecBtns = lecBanner.querySelectorAll('button');
        if (lecBtns.length >= 3) {
          lecBtns[0].textContent = isEn ? '📚 Browse Course Lectures (1 to 4)' : '📚 استعراض محاضرات المقرر (1 إلى 4)';
          lecBtns[1].textContent = isEn ? '🧮 Smart Conversion Calculator' : '🧮 حاسبة التحويلات الذكية';
          lecBtns[2].textContent = isEn ? '🏆 Academic Exam Center' : '🏆 مركز الامتحانات الأكاديمي';
        }
      }
      const lecHeader = document.querySelector('#viewLectures h3 span');
      if (lecHeader) lecHeader.textContent = isEn ? '📚 Academic Lectures Directory for IT Essentials:' : '📚 فهرس المحاضرات الأكاديمية لمقرر تكنولوجيا المعلومات:';

      // View: Stages Filter Bar & Quick Guide
      const masteryTopTitle = document.querySelector('.mastery-top strong');
      if (masteryTopTitle) masteryTopTitle.textContent = isEn ? 'Overall Mastery in Number Systems Conversions' : 'تقدمك العام في إتقان الأنظمة العددية';
      const btnReset = document.getElementById('btnResetProgress');
      if (btnReset) btnReset.textContent = isEn ? '🗑️ Reset' : '🗑️ تصفير';
      const badgesTitle = document.getElementById('badgesTitle');
      if (badgesTitle) badgesTitle.textContent = isEn ? 'Achievements & Badges:' : 'الأوسمة والإنجازات:';
      const btnQuickGuide = document.getElementById('btnQuickGuideAll');
      if (btnQuickGuide) btnQuickGuide.textContent = isEn ? '📖 Quick Reference: All 12 Conversions' : '📖 المرجع السريع لجميع التحويلات الـ 12';

      const filterLabel = document.getElementById('filterLabel');
      if (filterLabel) filterLabel.textContent = isEn ? 'Conversion Sections:' : 'أقسام التحويلات:';
      const btnFilterAll = document.getElementById('btnFilterAll');
      if (btnFilterAll) btnFilterAll.textContent = isEn ? '📌 All Conversions (12)' : '📌 كل التحويلات (12)';
      const btnFilterDec = document.getElementById('btnFilterDec');
      if (btnFilterDec) btnFilterDec.textContent = isEn ? '🔟 Dec Conversions (6)' : '🔟 من وإلى العشري (6)';
      const btnFilterBin = document.getElementById('btnFilterBin');
      if (btnFilterBin) btnFilterBin.textContent = isEn ? '⚡ Direct Binary (4)' : '⚡ من وإلى الثنائي (4)';
      const btnFilterBridge = document.getElementById('btnFilterBridge');
      if (btnFilterBridge) btnFilterBridge.textContent = isEn ? '🌉 Binary Bridge (2)' : '🌉 الجسر الثنائي (2)';

      // View: Sheet Banner & Headers
      const fullSheetCount = TUTORIAL_SHEET_QUESTIONS.filter(q => q.secNum <= 12).length;
      const sheetBanner = document.querySelector('#viewSheet .sheet-banner');
      if (sheetBanner) {
        const uniTag = sheetBanner.querySelector('.sheet-uni-tag');
        if (uniTag) uniTag.textContent = isEn ? '🏛️ Official Academic Platform • Comprehensive Sheet' : '🏛️ المنصة الأكاديمية التكنولوجية • شيت التحويلات الشامل';
        const h2 = sheetBanner.querySelector('h2');
        if (h2) h2.textContent = isEn ? 'Tutorial 3 Sheet (IT Essentials - Number Systems)' : 'شيت الكلية: توتوريال 3';
        const p = sheetBanner.querySelector('p');
        if (p) p.textContent = isEn
          ? `Complete college tutorial sheet (${fullSheetCount} conversion problems + concept & range questions). Practice every problem independently or reveal detailed academic steps (weights, division, multiplication, and the binary bridge).`
          : `بنك أسئلة شيت الكلية الكامل (${fullSheetCount} مسألة تحويل رقمي + مسائل المفاهيم ومجالات القيم). تدرّب على حل كل مسألة بنفسك، وإذا لم تعرف الحل أو استسلمت، اضغط على زر كشف الحل لمشاهدة خطوات الحل خطوة بخطوة (التنوير، الضرب المتتالي، والجسر الثنائي).`;
      }
      const btnStartFull = document.getElementById('btnStartFullSheet');
      if (btnStartFull) btnStartFull.textContent = isEn ? `🚀 Start Full Sheet Practice (${fullSheetCount} Problems)` : `🚀 بدء حل الشيت كاملاً (${fullSheetCount} مسألة)`;
      const btnStartRand = document.getElementById('btnStartRandomSheet');
      if (btnStartRand) btnStartRand.textContent = isEn ? '🎲 Quick Random Practice (10 Problems)' : '🎲 اختبار سريع (10 مسائل عشوائية)';
      const sheetGridHeader = document.getElementById('sheetGridHeader');
      if (sheetGridHeader) sheetGridHeader.textContent = isEn ? '📑 Sheet Sections (12 Conversion Topics + Theory Concepts)' : '📑 أقسام الشيت (12 سؤال تحويل + المفاهيم)';
      const sheetGridSub = document.getElementById('sheetGridSubtitle');
      if (sheetGridSub) sheetGridSub.textContent = isEn ? 'Select any section to drill independently:' : 'اختر أي سؤال للتدريب عليه منفرداً:';

      // View: Calculator Banner & Controls
      const calcBanner = document.querySelector('#viewCalc .sheet-banner');
      if (calcBanner) {
        const h2 = calcBanner.querySelector('h2');
        if (h2) h2.textContent = isEn ? 'Smart Conversion Calculator (With Academic Steps)' : 'حاسبة التحويلات الذكية (مع خطوات الحل النموذجية)';
        const p = calcBanner.querySelector('p');
        if (p) p.textContent = isEn
          ? 'Enter any integer or fractional number in any numeral system, choose target system, and receive the final result with detailed academic step-by-step model solution.'
          : 'أدخل أي عدد صحيح أو كسري في أي نظام عددي، واختر النظام المطلوب لتحصل على الناتج النهائي + خطوات الحل النموذجية المفصلة خطوة بخطوة وفق خطوات الشيت المعتمد خطوة بخطوة.';
      }
      const calcSamplesLabel = document.getElementById('calcSamplesLabel');
      if (calcSamplesLabel) calcSamplesLabel.textContent = isEn ? 'Quick Sheet Samples:' : 'أمثلة سريعة من الشيت:';
      
      const calcSampleBtns = document.querySelectorAll('#viewCalc .sheet-banner button');
      if (calcSampleBtns.length >= 7) {
        calcSampleBtns[0].textContent = isEn ? '150₁₀ → Binary' : '150₁₀ → ثنائي';
        calcSampleBtns[1].textContent = isEn ? '12.25₁₀ → Binary (Fraction)' : '12.25₁₀ → ثنائي (كسر)';
        calcSampleBtns[2].textContent = isEn ? '234₈ → Decimal' : '234₈ → عشري';
        calcSampleBtns[3].textContent = isEn ? '91₁₀ → Octal' : '91₁₀ → ثماني';
        calcSampleBtns[4].textContent = isEn ? '2AB₁₆ → Decimal' : '2AB₁₆ → عشري';
        calcSampleBtns[5].textContent = isEn ? '754₈ → Hexadecimal (Bridge)' : '754₈ → سادس عشر (جسر)';
        calcSampleBtns[6].textContent = isEn ? 'E16₁₆ → Octal (Bridge)' : 'E16₁₆ → ثماني (جسر)';
      }

      const calcFromLabel = document.getElementById('calcFromLabel');
      if (calcFromLabel) calcFromLabel.textContent = isEn ? 'Convert from (Source Base):' : 'التحويل من (النظام المصدر):';
      const calcToLabel = document.getElementById('calcToLabel');
      if (calcToLabel) calcToLabel.textContent = isEn ? 'Convert to (Target Base):' : 'التحويل إلى (النظام الهدف):';
      const calcInputLabel = document.getElementById('calcInputLabelText');
      if (calcInputLabel) calcInputLabel.textContent = isEn ? 'Enter Number to Convert:' : 'أدخل العدد المطلوب تحويله:';
      const calcInput = document.getElementById('calcInputVal');
      if (calcInput) calcInput.placeholder = isEn ? 'e.g. 150, 12.25, 2AB...' : 'اكتب العدد هنا (مثال: 150 أو 12.25 أو 2AB)...';
      const calcKeypadLabel = document.getElementById('calcKeypadLabel');
      if (calcKeypadLabel) calcKeypadLabel.textContent = isEn ? 'Quick Keypad:' : 'أزرار سريعة:';
      const calcKeyPoint = document.getElementById('calcKeyPoint');
      if (calcKeyPoint) calcKeyPoint.textContent = isEn ? '. (Point)' : '. (فاصلة)';
      const calcKeyClear = document.getElementById('calcKeyClear');
      if (calcKeyClear) calcKeyClear.textContent = isEn ? 'Clear' : 'مسح';
      const calcBtnRun = document.getElementById('btnRunCalc');
      if (calcBtnRun) calcBtnRun.textContent = isEn ? '⚡ Calculate & Show Model Steps' : '⚡ احسب واعرض خطوات الحل النموذجية';
      const calcFinalLabel = document.getElementById('calcFinalOutputLabel');
      if (calcFinalLabel) calcFinalLabel.textContent = isEn ? 'Final Result:' : 'الناتج النهائي:';
      const calcStepsSpan = document.getElementById('calcStepsHeaderSpan');
      if (calcStepsSpan) calcStepsSpan.textContent = isEn ? '🎬 Academic Step-by-Step Model Steps:' : '🎬 خطوات الحل النموذجية خطوة بخطوة:';

      const updateSelectOptions = (selId) => {
        const sel = document.getElementById(selId);
        if (!sel || !sel.options) return;
        const optMap = isEn ? {
          '10': 'Decimal (Base 10)',
          '2': 'Binary (Base 2)',
          '8': 'Octal (Base 8)',
          '16': 'Hexadecimal (Base 16)'
        } : {
          '10': 'النظام العشري (الأساس 10)',
          '2': 'النظام الثنائي (الأساس 2)',
          '8': 'النظام الثماني (الأساس 8)',
          '16': 'النظام السادس عشر (الأساس 16)'
        };
        Array.from(sel.options).forEach(opt => {
          if (optMap[opt.value]) opt.textContent = optMap[opt.value];
        });
      };
      updateSelectOptions('calcFromBase');
      updateSelectOptions('calcToBase');

      // View: Exam Banner & Cards
      const examBanner = document.querySelector('#viewExam .sheet-banner');
      if (examBanner) {
        const h2 = examBanner.querySelector('h2');
        if (h2) h2.textContent = isEn ? 'Standardized Academic Exams (IT Essentials)' : 'مركز الاختبارات والتقييم الأكاديمي';
        const p = examBanner.querySelector('p');
        if (p) p.textContent = isEn
          ? 'Standardized examinations based on IT Essentials curriculum, measuring your mastery of conversions, fractions, and the binary bridge with university grading.'
          : 'مجموعة اختبارات معيارية مصممة خصيصاً وفق منهج شيت مقرر تكنولوجيا المعلومات والحاسب (المنصة الأكاديمية المعتمدة)، لقياس استيعابك لكافة أنواع التحويلات والكسور والجسر الثنائي مع التقييم بالتقدير الجامعي.';
      }
      const btnExamQuickRef = document.getElementById('btnOpenQuickRef');
      if (btnExamQuickRef) btnExamQuickRef.textContent = isEn ? '📖 Review Rules & Weights Tables' : '📖 مراجعة القواعد وجداول الأوزان';

      const examCardCopy = {
        lec1_exam: {
          badgeEn: '💻 Lecture 1', badgeAr: '💻 المحاضرة 1',
          titleEn: 'Lecture 1 Exam: Intro to IT & Computer Hardware', titleAr: 'امتحان المحاضرة 1: مدخل IT ومكونات الحاسوب',
          descEn: '25 questions selected from Lecture 1 sheet covering: IPOS cycle, CPU architecture (CPU & GHz), GPUs & AI, RAM & storage calculations, and SSD vs HDD.',
          descAr: '25 سؤالاً مختارة من شيت المحاضرة 1 تغطي: دورة IPOS، معمارية المعالج (CPU & GHz)، كروت الشاشة والذكاء الاصطناعي (GPU)، ذاكرة الرام وحسابات السعات، ومقارنة SSD و HDD.',
          tagsEn: ['📝 25 MCQs', '⚡ University Grading'], tagsAr: ['📝 25 سؤالاً MCQ', '⚡ تقييم بالتقدير الجامعي'],
          btnEn: '🚀 Start Lecture 1 Exam', btnAr: '🚀 ابدأ امتحان المحاضرة 1'
        },
        lec2_exam: {
          badgeEn: '🖥️ Lecture 2', badgeAr: '🖥️ المحاضرة 2',
          titleEn: 'Lecture 2 Exam: Operating Systems & Software', titleAr: 'امتحان المحاضرة 2: أنظمة التشغيل والبرمجيات',
          descEn: '25 questions covering the 7 OS functions, CPU scheduling & multitasking, virtual memory, device drivers, booting, and the 3 translators (Compiler, Interpreter, Assembler).',
          descAr: '25 سؤالاً تغطي وظائف نظام التشغيل السبع، جدولة المعالج وتعدد المهام، الذاكرة الافتراضية، التعريفات، الإقلاع، والمترجمات الثلاثة (Compiler, Interpreter, Assembler).',
          tagsEn: ['📝 25 MCQs', '⚡ Instant Full Evaluation'], tagsAr: ['📝 25 سؤالاً MCQ', '⚡ تقييم فوري شامل'],
          btnEn: '🚀 Start Lecture 2 Exam', btnAr: '🚀 ابدأ امتحان المحاضرة 2'
        },
        lec4_exam: {
          badgeEn: '⚙️ Lecture 4', badgeAr: '⚙️ المحاضرة 4',
          titleEn: 'Lecture 4 Exam: Programming & Flowcharts', titleAr: 'امتحان المحاضرة 4: البرمجة وخرائط التدفق',
          descEn: '25 questions covering programming fundamentals, high-level vs low-level languages, Completion & True/False items, and tracing flowchart outputs & variables.',
          descAr: '25 سؤالاً تغطي مفاهيم البرمجة، اللغات عالية ومنخفضة المستوى، أسئلة الإكمال والصواب والخطأ، وتتبع مخرجات خرائط التدفق وحساب قيم المتغيرات.',
          tagsEn: ['📊 Flowchart Tracing', '📝 Completion & Concepts'], tagsAr: ['📊 تتبع خرائط تدفق', '📝 أسئلة إكمال ومفاهيم'],
          btnEn: '🚀 Start Lecture 4 Exam', btnAr: '🚀 ابدأ امتحان المحاضرة 4'
        },
        grand_final: {
          badgeEn: '🎓 Full Course Comprehensive', badgeAr: '🎓 الاختبار الشامل للمقرر كاملاً',
          titleEn: 'Unified Grand Final Exam', titleAr: 'الامتحان الجامعي النهائي الموحد',
          descEn: 'Comprehensive 50-question final simulation combining all curriculum topics: Hardware (Lecture 1), Operating Systems (Lecture 2), Number Systems & 12 Conversions (Lecture 3), and Programming & Flowcharts (Lecture 4) with official university grade (A+ to F).',
          descAr: 'اختبار محاكاة نهائي شامل مكوّن من 50 سؤالاً يجمع بين كافة موضوعات المنهج: عتاد الحاسوب (المحاضرة 1)، أنظمة التشغيل (المحاضرة 2)، الأنظمة العددية والتحويلات الـ 12 (المحاضرة 3)، والبرمجة وخرائط التدفق (المحاضرة 4) مع شهادة تقدير نهائية وتقدير جامعي رسمي (A+ إلى F).',
          tagsEn: [], tagsAr: [],
          btnEn: '🏆 Start Grand Final Exam (50 Questions)', btnAr: '🏆 ابدأ الاختبار النهائي الشامل (50 سؤالاً)'
        },
        sheet_full: {
          badgeEn: '🏛️ College Sheet Standard', badgeAr: '🏛️ معتمد من شيت الكلية',
          titleEn: 'Comprehensive Sheet Exam (Tutorial 3)', titleAr: 'امتحان شيت الكلية الشامل (توتوريال 3)',
          descEn: 'Comprehensive examination with 25 carefully selected questions covering all 12 sheet sections (integers, fractions, successive division, binary bridge, and concepts).',
          descAr: 'امتحان شامل يتكون من 25 سؤالاً مختارة بعناية تغطي الـ 12 قسماً من شيت الكلية (الأعداد الصحيحة، الكسور، القسمة المتتالية، والجسر الثنائي، والمفاهيم).',
          tagsEn: ['📝 25 Questions', '🎓 University Grade (A+ to F)', '🏆 Sheet Master Badge'],
          tagsAr: ['📝 25 سؤالاً', '🎓 تقدير جامعي (A+ إلى F)', '🏆 وسام خبير الشيت'],
          btnEn: '🚀 Start Full Sheet Exam', btnAr: '🚀 ابدأ امتحان الشيت الشامل'
        },
        midterm: {
          badgeEn: '🎯 Midterm Simulation', badgeAr: '🎯 محاكاة الميدتيرم',
          titleEn: 'Simulated Midterm Exam', titleAr: 'اختبار الميدتيرم التجريبي (Midterm Exam)',
          descEn: '15 model questions focusing on high-frequency midterm items: binary & decimal fractions, hexadecimal conversions, and bit range sizing.',
          descAr: '15 سؤالاً نموذجياً يركز على الأسئلة الأكثر وروداً في الامتحانات الفصلية: الكسور الثنائية والعشرية، وتحويلات السداسي عشر، وحساب عدد البتات.',
          tagsEn: ['📝 15 Questions', '⚡ High Focus', '🎯 Midterm Ace Badge'],
          tagsAr: ['📝 15 سؤالاً', '⚡ تركيز عالي', '🎯 وسام متفوق الميدتيرم'],
          btnEn: '🎯 Start Midterm Exam', btnAr: '🎯 ابدأ اختبار الميدتيرم'
        },
        speed: {
          badgeEn: '⚡ Speed Challenge', badgeAr: '⚡ تحدي السرعة',
          titleEn: 'Speed Conversion Blitz (Speed Quiz)', titleAr: 'كويز السرعة للتحويلات (Speed Quiz)',
          descEn: '10 fast-paced questions focusing on mental speed and mastery of bit weights (8 4 2 1 and 4 2 1) with instant conversion.',
          descAr: '10 أسئلة سريعة تركز على سرعة البديهة وإتقان أوزان الخانات (8 4 2 1 و 4 2 1) والتحويل الفوري بين الأنظمة.',
          tagsEn: ['📝 10 Questions', '⏱️ Fast Response', '🔥 Mental Training'],
          tagsAr: ['📝 10 أسئلة', '⏱️ إجابة سريعة', '🔥 تدريب ذهني'],
          btnEn: '⚡ Start Speed Quiz', btnAr: '⚡ ابدأ كويز السرعة'
        },
        final: {
          badgeEn: '🏆 Master Cumulative Exam', badgeAr: '🏆 الاختبار الماستر التراكمي',
          titleEn: 'Comprehensive Master Exam', titleAr: 'الاختبار التراكمي الشامل (Master Exam)',
          descEn: '18 progressive challenges covering all stages from easiest to hardest, with a full diagnostic performance report per stage and weakness detection.',
          descAr: '18 تحدياً متدرجاً يغطي جميع المراحل من الأسهل للأصعب، مع تقرير تشخيصي متكامل للأداء في كل مرحلة بمفردها وتحديد نقاط الضعف.',
          tagsEn: ['📝 18 Challenges', '📊 Detailed Diagnostic Report', '🧠 Adaptive'],
          tagsAr: ['📝 18 تحدياً', '📊 تقرير تشخيصي شامل', '🧠 تكيّفي'],
          btnEn: '🏆 Start Cumulative Exam', btnAr: '🏆 ابدأ الاختبار التراكمي'
        }
      };

      document.querySelectorAll('.exam-card').forEach(card => {
        const btn = card.querySelector('button');
        const onclickAttr = btn ? (btn.getAttribute('onclick') || '') : '';
        const match = onclickAttr.match(/startCustomExam\('([^']+)'\)/);
        const copy = match ? examCardCopy[match[1]] : null;
        if (!copy) return;
        const badge = card.querySelector('.exam-card-badge');
        const h3 = card.querySelector('h3');
        const p = card.querySelector('p');
        if (badge) badge.textContent = isEn ? copy.badgeEn : copy.badgeAr;
        if (h3) h3.textContent = isEn ? copy.titleEn : copy.titleAr;
        if (p) {
          const dtxt = isEn ? copy.descEn : copy.descAr;
          const esc = dtxt.replace(/&/g, '&amp;').replace(/</g, '&lt;');
          p.innerHTML = esc.replace(/^(\d+\s+(?:progressive challenges|fast-paced questions|model questions|questions|سؤالاً|أسئلة سريعة|تحدياً متدرجاً))/, '<strong>$1</strong>');
        }
        if (btn) btn.textContent = isEn ? copy.btnEn : copy.btnAr;
        const tagEls = card.querySelectorAll('.tag');
        const tagList = isEn ? copy.tagsEn : copy.tagsAr;
        tagEls.forEach((tagEl, idx) => {
          if (tagList[idx]) tagEl.textContent = tagList[idx];
        });
      });

      // View: Arena Buttons
      const btnExitArena = document.getElementById('btnExitArena');
      if (btnExitArena) btnExitArena.textContent = isEn ? '← Exit' : '← خروج';
      const btnArenaGuide = document.getElementById('btnArenaGuide');
      if (btnArenaGuide) btnArenaGuide.textContent = isEn ? '📖 Method Guide' : '📖 شرح الطريقة';
      const btnArenaRestart = document.getElementById('btnArenaRestart');
      if (btnArenaRestart) btnArenaRestart.textContent = isEn ? '🔄 Restart' : '🔄 إعادة التدريب';
      const btnToggleScratch = document.getElementById('btnToggleScratch');
      if (btnToggleScratch) btnToggleScratch.textContent = isEn ? '📝 Scratchpad' : '📝 مسودة مساعدة';
      const btnCheckAnswer = document.getElementById('btnCheckAnswer');
      if (btnCheckAnswer) btnCheckAnswer.textContent = isEn ? '✓ Check Answer' : '✓ تحقق من إجابتي';
      const btnGiveUp = document.getElementById('btnGiveUpShowSol');
      if (btnGiveUp) btnGiveUp.textContent = isEn ? '💡 Give Up / Show Steps' : '💡 استسلمت / اعرض طريقة الحل';

      // Modal: Close button
      const btnCloseGuide = document.getElementById('btnCloseGuide');
      if (btnCloseGuide) btnCloseGuide.textContent = isEn ? '✕ Close' : '✕ إغلاق';

      // Popover Search Input
      const popoverSearch = document.getElementById('glossarySearchInput');
      if (popoverSearch) popoverSearch.placeholder = isEn ? 'Search another technical term...' : 'ابحث عن مصطلح آخر...';

      // Stage Quick Search Input
      const stageSearch = document.getElementById('stageSearchInput');
      if (stageSearch) stageSearch.placeholder = isEn ? '🔍 Quick search conversion names & methods...' : '🔍 بحث سريع في أسماء وطرق التحويل...';
    }


    function setLanguage(lang) {
      currentLang = lang;
      try { localStorage.setItem('app_lang', lang); } catch (e) {}
      
      const doc = document.documentElement;
      doc.setAttribute('lang', lang);
      doc.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

      // Update HUD elements
      const t = I18N[lang];
      document.getElementById('brandTitle').textContent = t.brandTitle;
      document.getElementById('brandSubtitle').textContent = t.brandSubtitle;
      document.getElementById('btnLangToggle').querySelector('#langToggleText').textContent = t.langBtn;
      document.getElementById('hudXpUnit').textContent = t.xpUnit;
      document.getElementById('hudStreakLabel').textContent = t.streakLabel;

      // Update Navigation
      document.getElementById('navTabLectures').textContent = t.navLectures;
      document.getElementById('navTabStages').textContent = t.navStages;
      document.getElementById('navTabSheet').textContent = t.navSheet;
      document.getElementById('navTabCalc').textContent = t.navCalc;
      document.getElementById('navTabMistakes').innerHTML = t.navMistakes + ' <span class="badge-count" id="mistakeCountBadge">' + (state.mistakes ? state.mistakes.length : 0) + '</span>';
      document.getElementById('navTabExam').textContent = t.navExam;

      // Language-aware static lecture-hub back buttons + logo title
      document.querySelectorAll('.js-back-lectures').forEach(b => {
        b.textContent = (lang === 'en') ? '⬅️ Back to Lectures Hub' : '⬅️ العودة لفهرس المحاضرات (Lectures Hub)';
      });
      const brandLogoEl = document.getElementById('btnHomeLogo');
      if (brandLogoEl) brandLogoEl.title = (lang === 'en') ? 'Back to Lectures Hub' : 'العودة لفهرس المحاضرات';

      updateThemeButton();
      updateAllViewBilingualTexts();
      renderHud();
      renderLecturesDashboard();
      renderStagesDashboard();
      renderSheetDashboard();
      renderMistakesHub();

      // If arena is active, re-render question in new language
      const arenaView = document.getElementById('viewArena');
      if (arenaView && arenaView.classList.contains('active') && session.queue && session.queue.length) {
        renderCurrentQuestion();
      }

      // If modal is open, re-render in new language
      const modal = document.getElementById('guideModal');
      if (modal && modal.classList.contains('open')) {
        if (currentGuideStageId) openGuide(currentGuideStageId);
        else if (currentGuideLectureId) openLectureModal(currentGuideLectureId);
      }
    }


    function toggleLanguage() {
      setLanguage(currentLang === 'ar' ? 'en' : 'ar');
    }

    // ==========================================================================
    // 5. INTERACTIVE GLOSSARY & WORD CLICK-TO-TRANSLATE
    // ==========================================================================
    let currentPopoverTerm = null;

    function lookupGlossary(rawWord) {
      if (!rawWord) return null;
      let clean = rawWord.toLowerCase().replace(/[^a-z0-9_-]/g, '');
      if (!clean) return null;

      if (TECH_GLOSSARY[clean]) return { term: rawWord, key: clean, ...TECH_GLOSSARY[clean] };

      // Stemming attempts
      if (clean.endsWith('s') && TECH_GLOSSARY[clean.slice(0, -1)]) {
        const k = clean.slice(0, -1);
        return { term: rawWord, key: k, ...TECH_GLOSSARY[k] };
      }
      if (clean.endsWith('es') && TECH_GLOSSARY[clean.slice(0, -2)]) {
        const k = clean.slice(0, -2);
        return { term: rawWord, key: k, ...TECH_GLOSSARY[k] };
      }
      if (clean.endsWith('ed') && TECH_GLOSSARY[clean.slice(0, -2)]) {
        const k = clean.slice(0, -2);
        return { term: rawWord, key: k, ...TECH_GLOSSARY[k] };
      }
      if (clean.endsWith('ing') && TECH_GLOSSARY[clean.slice(0, -3)]) {
        const k = clean.slice(0, -3);
        return { term: rawWord, key: k, ...TECH_GLOSSARY[k] };
      }

      // Full-vocabulary lookup (with morphology fallback) before substring matching,
      // so inflected words like "databases" are not stolen by the substring "base".
      if (typeof lookupVocabStem === 'function') {
        const vocabHit = lookupVocabStem(clean);
        if (vocabHit) return { term: rawWord, key: clean, ar: vocabHit };
      }

      // Check substring matches in keys
      for (const k in TECH_GLOSSARY) {
        if (clean.includes(k) && k.length >= 4) {
          return { term: rawWord, key: k, ...TECH_GLOSSARY[k] };
        }
      }

      return null;
    }

    // Sentence and phrase translation rules for IT Essentials & Number Systems
    const TRANSLATION_PHRASES = [
      { en: /Converting Integer Part \(Two Standard Methods\)/gi, ar: 'تحويل الجزء الصحيح (طريقتان نموذجيتان معتمدتان)' },
      { en: /Converting Integer Part/gi, ar: 'تحويل الجزء الصحيح' },
      { en: /Method 1: Powers of 2 Weights \(Fastest\):?/gi, ar: 'الطريقة الأولى: أوزان قوى العدد 2 (الأسرع ذهنيًا):' },
      { en: /Method 2: Successive Division by 2 \(Standard Formal Method\):?/gi, ar: 'الطريقة الثانية: القسمة المتتالية على 2 (الطريقة النموذجية الرسمية):' },
      { en: /Converting Fractional Part:?/gi, ar: 'تحويل الجزء الكسري:' },
      { en: /Important Exam Tips & Traps:?/gi, ar: 'نصائح وفخاخ هامة للامتحان:' },
      { en: /Solved College Exercise:?/gi, ar: 'تمرين محلول من شيت الكلية:' },
      { en: /Standard Academic Solution Steps:?/gi, ar: 'خطوات الحل النموذجية المعتمدة:' },
      { en: /Key Topics & Learning Outcomes:?/gi, ar: 'أبرز المحاور والمخرجات التعليمية للمحاضرة:' },
      { en: /Binary bridge route/gi, ar: 'مسار محطة الجسر الثنائي' },
      { en: /Official Academic Guide & Conversion Rules/gi, ar: 'دليل الشرح الأكاديمي وقواعد التحويل المعتمدة' },
      { en: /Powers of 2 Bit-Lighting Method/gi, ar: 'طريقة تنوير أوزان قوى العدد 2' },
      { en: /Powers of 8 Method/gi, ar: 'طريقة قوى العدد 8' },
      { en: /Powers of 16 Method/gi, ar: 'طريقة قوى العدد 16' },
      { en: /write powers of 2 from right to left/gi, ar: 'اكتب قوى العدد 2 من اليمين إلى اليسار' },
      { en: /from right to left/gi, ar: 'من اليمين إلى اليسار' },
      { en: /from left to right/gi, ar: 'من اليسار إلى اليمين' },
      { en: /from bottom to top/gi, ar: 'من أسفل إلى أعلى' },
      { en: /from top to bottom/gi, ar: 'من أعلى إلى أسفل' },
      { en: /bottom-up/gi, ar: 'من أسفل إلى أعلى' },
      { en: /top-down/gi, ar: 'من أعلى إلى أسفل' },
      { en: /divide the integer by 2 repeatedly/gi, ar: 'اقسم العدد الصحيح على 2 بشكل متكرر' },
      { en: /divide the integer by 8 repeatedly/gi, ar: 'اقسم العدد الصحيح على 8 بشكل متكرر' },
      { en: /divide the integer by 16 repeatedly/gi, ar: 'اقسم العدد الصحيح على 16 بشكل متكرر' },
      { en: /divide by 2 successively/gi, ar: 'اقسم على 2 بالتتالي' },
      { en: /divide by 8 successively/gi, ar: 'اقسم على 8 بالتتالي' },
      { en: /divide by 16 successively/gi, ar: 'اقسم على 16 بالتتالي' },
      { en: /by successive division by 2/gi, ar: 'بالقسمة المتتالية على 2' },
      { en: /by successive division by 8/gi, ar: 'بالقسمة المتتالية على 8' },
      { en: /by successive division by 16/gi, ar: 'بالقسمة المتتالية على 16' },
      { en: /successive division by 2/gi, ar: 'القسمة المتتالية على 2' },
      { en: /successive division by 8/gi, ar: 'القسمة المتتالية على 8' },
      { en: /successive division by 16/gi, ar: 'القسمة المتتالية على 16' },
      { en: /successive division/gi, ar: 'القسمة المتتالية' },
      { en: /multiply the fractional part repeatedly by 2/gi, ar: 'اضرب الجزء الكسري في 2 بشكل متكرر' },
      { en: /multiply the fractional part repeatedly by 8/gi, ar: 'اضرب الجزء الكسري في 8 بشكل متكرر' },
      { en: /multiply the fractional part repeatedly by 16/gi, ar: 'اضرب الجزء الكسري في 16 بشكل متكرر' },
      { en: /multiply the fraction by 2/gi, ar: 'اضرب الكسر في 2' },
      { en: /multiply the fraction by 8/gi, ar: 'اضرب الكسر في 8' },
      { en: /multiply the fraction by 16/gi, ar: 'اضرب الكسر في 16' },
      { en: /extract the integer part/gi, ar: 'اسحب الجزء الصحيح' },
      { en: /integer part/gi, ar: 'الجزء الصحيح' },
      { en: /integer parts/gi, ar: 'الأجزاء الصحيحة' },
      { en: /fractional part/gi, ar: 'الجزء الكسري' },
      { en: /fractional parts/gi, ar: 'الأجزاء الكسرية' },
      { en: /record the remainder \(0 or 1\) at each step/gi, ar: 'سجّل الباقي (0 أو 1) في كل خطوة' },
      { en: /record the remainder at each step/gi, ar: 'سجّل الباقي في كل خطوة' },
      { en: /continue multiplying only the remaining fraction/gi, ar: 'استمر في ضرب الكسر المتبقي فقط' },
      { en: /remaining fraction/gi, ar: 'الكسر المتبقي' },
      { en: /until reaching 0 or required precision/gi, ar: 'حتى تصل إلى 0 أو دقة الخانات المطلوبة' },
      { en: /required precision/gi, ar: 'دقة الخانات المطلوبة' },
      { en: /continue until the quotient reaches 0/gi, ar: 'استمر حتى يصبح خارج القسمة 0' },
      { en: /until the quotient reaches 0/gi, ar: 'حتى يصبح خارج القسمة مساوياً 0' },
      { en: /quotient is 0/gi, ar: 'خارج القسمة يساوي 0' },
      { en: /at each step/gi, ar: 'في كل خطوة' },
      { en: /expand each octal digit into 3 binary bits/gi, ar: 'فك كل رقم ثماني إلى 3 خانات ثنائية' },
      { en: /expand each hexadecimal digit into 4 binary bits/gi, ar: 'فك كل رمز سادس عشر إلى 4 خانات ثنائية' },
      { en: /expand each symbol into 4 bits/gi, ar: 'فك كل رمز إلى 4 خانات' },
      { en: /expand each digit into 3 bits/gi, ar: 'فك كل رقم إلى 3 خانات' },
      { en: /group bits from right to left into 3-bit chunks/gi, ar: 'جمّع الخانات من اليمين لليسار إلى مجموعات ثلاثية (3 بت)' },
      { en: /group bits from right to left into 4-bit nibbles/gi, ar: 'جمّع الخانات من اليمين لليسار إلى مجموعات رباعية (4 بت)' },
      { en: /group bits from right to left/gi, ar: 'جمّع الخانات من اليمين إلى اليسار' },
      { en: /regroup bits from right to left/gi, ar: 'أعد تجميع الخانات من اليمين إلى اليسار' },
      { en: /into 3-bit chunks/gi, ar: 'إلى مجموعات من 3 بتات' },
      { en: /into 4-bit nibbles/gi, ar: 'إلى مجموعات من 4 بتات (نيبل)' },
      { en: /into 3-bit groups/gi, ar: 'إلى مجموعات من 3 بتات' },
      { en: /into 4-bit groups/gi, ar: 'إلى مجموعات من 4 بتات' },
      { en: /pad with leading zeros on the far left to complete the group/gi, ar: 'أكمل بأصفار على أقصى اليسار لإتمام المجموعة' },
      { en: /pad with leading zeros on the far left/gi, ar: 'أكمل بأصفار على أقصى اليسار' },
      { en: /pad with leading zeros/gi, ar: 'أكمل بأصفار على اليسار' },
      { en: /to complete the group/gi, ar: 'لإتمام المجموعة' },
      { en: /leading zeros/gi, ar: 'أصفار جهة اليسار' },
      { en: /inner zeros/gi, ar: 'الأصفار الداخلية' },
      { en: /place a 1 under the weights that sum up exactly to the number/gi, ar: 'ضع 1 تحت الأوزان التي تساوي في مجموعها العدد تماماً' },
      { en: /place a 0 under the rest/gi, ar: 'وضع 0 تحت باقي الخانات' },
      { en: /sum up exactly to the number/gi, ar: 'تساوي في مجموعها العدد تماماً' },
      { en: /the decimal number/gi, ar: 'العدد العشري' },
      { en: /the binary number/gi, ar: 'العدد الثنائي' },
      { en: /the octal number/gi, ar: 'العدد الثماني' },
      { en: /the hexadecimal number/gi, ar: 'العدد السادس عشر' },
      { en: /the remainders/gi, ar: 'البواقي' },
      { en: /the quotient/gi, ar: 'خارج القسمة' },
      { en: /the integer/gi, ar: 'العدد الصحيح' },
      { en: /the fraction/gi, ar: 'الكسر' },
      { en: /the weights/gi, ar: 'الأوزان' },
      { en: /the result/gi, ar: 'الناتج النهائي' },
      { en: /the symbols/gi, ar: 'الرموز' },
      { en: /powers of 2 weights/gi, ar: 'أوزان قوى العدد 2' },
      { en: /powers of 8 weights/gi, ar: 'أوزان قوى العدد 8' },
      { en: /powers of 16 weights/gi, ar: 'أوزان قوى العدد 16' },
      { en: /powers of 2/gi, ar: 'قوى العدد 2' },
      { en: /powers of 8/gi, ar: 'قوى العدد 8' },
      { en: /powers of 16/gi, ar: 'قوى العدد 16' },
      { en: /bit weights/gi, ar: 'أوزان الخانات الثنائية' },
      { en: /radix weights/gi, ar: 'أوزان أساس النظام' },
      { en: /radix point/gi, ar: 'العلامة العشرية (الفاصلة)' },
      { en: /fractional powers/gi, ar: 'قوى الكسور' },
      { en: /remember: a=10, b=11, c=12, d=13, e=14, f=15/gi, ar: 'تذكّر: A=10, B=11, C=12, D=13, E=14, F=15' },
      { en: /converting remainders 10–15 to letters/gi, ar: 'تحويل البواقي من 10 إلى 15 إلى حروف' },
      { en: /convert values 10 to 15 to letters \(a–f\)/gi, ar: 'تحويل القيم من 10 إلى 15 إلى حروف (A–F)' },
      { en: /most significant bit/gi, ar: 'الخانة الأكثر أهمية (MSB)' },
      { en: /least significant bit/gi, ar: 'الخانة الأقل أهمية (LSB)' },
      { en: /msb to lsb/gi, ar: 'من الأكثر أهمية (MSB) إلى الأقل أهمية (LSB)' },
      { en: /lsb to msb/gi, ar: 'من الأقل أهمية (LSB) إلى الأكثر أهمية (MSB)' }
    ];

    const TRANSLATION_VOCAB = {
      "convert": "حوّل", "converting": "تحويل", "conversion": "تحويل", "conversions": "تحويلات",
      "decimal": "عشري", "binary": "ثنائي", "octal": "ثماني", "hexadecimal": "سادس عشر", "hex": "سادس عشر",
      "number": "عدد", "numbers": "أعداد", "system": "نظام", "systems": "أنظمة",
      "radix": "أساس", "base": "أساس", "integer": "صحيح", "integers": "أعداد صحيحة",
      "fraction": "كسر", "fractions": "كسور", "fractional": "كسري",
      "quotient": "خارج القسمة", "remainder": "الباقي", "remainders": "البواقي",
      "weight": "وزن", "weights": "أوزان", "power": "قوة", "powers": "قوى",
      "bit": "بت", "bits": "بتات", "nibble": "نيبل (4 بت)", "nibbles": "رباعيات (4 بت)",
      "byte": "بايت", "bytes": "بايتات", "digit": "رقم", "digits": "أرقام",
      "symbol": "رمز", "symbols": "رموز", "bridge": "جسر",
      "method": "طريقة", "methods": "طرق", "step": "خطوة", "steps": "خطوات",
      "rule": "قاعدة", "rules": "قواعد", "group": "مجموعة", "groups": "مجموعات", "grouping": "تجميع",
      "divide": "اقسم", "dividing": "قسمة", "division": "قسمة",
      "multiply": "اضرب", "multiplying": "ضرب", "multiplication": "ضرب",
      "sum": "مجموع", "summing": "جمع", "summed": "مجموع", "add": "اجمع", "adding": "جمع",
      "place": "ضع", "write": "اكتب", "read": "اقرأ", "record": "سجّل", "extract": "اسحب / استخرج",
      "continue": "استمر", "until": "حتى", "reaches": "يصل إلى", "reach": "تصل إلى", "reaching": "الوصول إلى",
      "exactly": "تماماً", "rest": "الباقي", "each": "كل", "every": "كل", "all": "جميع / كل",
      "first": "أولاً / الأول", "second": "ثانياً / الثاني", "third": "ثالثاً / الثالث",
      "repeatedly": "بشكل متكرر", "successively": "بالتتالي", "standard": "معياري / نموذجي",
      "formal": "رسمي", "fastest": "الأسرع", "direct": "مباشر", "directly": "مباشرة",
      "part": "جزء", "parts": "أجزاء", "point": "علامة / فاصلة", "value": "قيمة", "values": "قيم",
      "result": "الناتج", "results": "النتائج", "final": "النهائي",
      "example": "مثال", "examples": "أمثلة", "exercise": "تمرين", "exercises": "تمارين",
      "solution": "حل", "solutions": "حلول", "solved": "محلول",
      "exam": "امتحان", "exams": "امتحانات", "quiz": "اختبار قصير", "test": "اختبار",
      "practice": "تدريب", "challenge": "تحدٍ", "challenges": "تحديات",
      "question": "سؤال", "questions": "أسئلة", "notice": "ملاحظة / انتبه", "important": "هام",
      "tip": "نصيحة", "tips": "نصائح", "trap": "فخ", "traps": "فخاخ",
      "left": "يسار", "right": "يمين", "top": "أعلى", "bottom": "أسفل",
      "range": "مدى", "required": "مطلوب", "precision": "دقة", "active": "نشط / منوّر",
      "light": "نوّر", "lighting": "تنوير", "check": "تحقق", "verify": "تأكد",
      "correct": "صحيح", "wrong": "خطأ", "error": "خطأ", "mistake": "خطأ",
      "and": "و", "or": "أو", "in": "في", "to": "إلى", "from": "من", "by": "بـ / على",
      "with": "باستخدام / مع", "without": "بدون", "at": "عند", "under": "تحت", "above": "فوق", "between": "بين",
      "the": "الـ", "is": "هو", "are": "هي / هما", "for": "لـ", "of": "من", "as": "مثل / كما",
      "so": "لذلك", "then": "ثم", "after": "بعد", "before": "قبل", "using": "باستخدام",
      "shows": "يعرض", "represents": "يمثل", "only": "فقط",
    
      // Extended dictionary: full coverage of every English word in the site content (added per user request).
      "a-b": "من A إلى B",
      "demand": "الطلب",
      "a-f": "من A إلى F",
      "ability": "قدرة",
      "about": "حول / عن",
      "abs": "القيمة المطلقة",
      "abstract": "مجرد / تجريدي",
      "academic": "أكاديمي",
      "accelerating": "تسريع",
      "accepts": "يقبل",
      "access": "وصول",
      "accessed": "تم الوصول إليه",
      "accessible": "متاح الوصول",
      "accidental": "عرضي / غير مقصود",
      "accomplish": "ينجز",
      "according": "وفقًا",
      "account": "حساب",
      "accounts": "حسابات",
      "accumulates": "يراكم",
      "accumulator": "المراكم (Accumulator)",
      "accuracy": "دقة",
      "accurate": "دقيق",
      "ace": "يتفوق",
      "achieve": "يحقق",
      "across": "عبر",
      "actionable": "قابل للتنفيذ",
      "actions": "إجراءات",
      "actively": "بنشاط",
      "activities": "أنشطة",
      "activity": "نشاط",
      "acts": "يعمل / يتصرف",
      "actual": "فعلي",
      "actuator": "مشغّل ميكانيكي",
      "addition": "جمع / إضافة",
      "additional": "إضافي",
      "address": "عنوان",
      "addresses": "عناوين",
      "addressing": "العنونة",
      "adds": "يضيف",
      "adjective": "صفة",
      "adobe": "أدوبي",
      "advantage": "ميزة",
      "advantages": "مزايا",
      "again": "مرة أخرى",
      "against": "ضد",
      "agent": "وكيل",
      "algebra": "الجبر",
      "algorithms": "الخوارزميات",
      "aligned": "محاذى",
      "allocated": "مخصص",
      "allocates": "يخصص",
      "allocating": "تخصيص",
      "allocation": "التخصيص",
      "allow": "يسمح",
      "allowing": "السماح",
      "allows": "يسمح",
      "alone": "وحده",
      "alphanumeric": "أبجدي رقمي",
      "also": "أيضًا",
      "alter": "يغيّر",
      "alternative": "بديل",
      "alu": "وحدة الحساب والمنطق (ALU)",
      "always": "دائمًا",
      "american": "أمريكي",
      "amount": "كمية",
      "analog": "تناظري",
      "analysis": "تحليل",
      "analyze": "يحلل",
      "anatomy": "بنية / تشريح",
      "android": "أندرويد",
      "another": "آخر",
      "answer": "إجابة",
      "answers": "إجابات",
      "anti-malware": "مضاد البرمجيات الخبيثة",
      "antivirus": "مضاد الفيروسات",
      "any": "أي",
      "apfs": "نظام ملفات آبل (APFS)",
      "api": "واجهة برمجة التطبيقات (API)",
      "app": "تطبيق",
      "appear": "يظهر",
      "appears": "يظهر",
      "appliances": "أجهزة منزلية",
      "application": "تطبيق",
      "applications": "تطبيقات",
      "applies": "يطبق",
      "appropriate": "مناسب",
      "approximately": "تقريبًا",
      "approximation": "تقريب",
      "apps": "تطبيقات",
      "arbitrating": "التحكيم",
      "archetypes": "نماذج أولية",
      "architecture": "معمارية",
      "architectures": "معماريات",
      "archives": "أرشيف",
      "archiving": "أرشفة",
      "area": "منطقة",
      "areas": "مناطق",
      "arithmetic": "حسابي",
      "arms": "أذرع",
      "arrowed": "مُسهم",
      "arrows": "أسهم",
      "artificial": "اصطناعي",
      "ascii": "أسكي (ASCII)",
      "assemblers": "المجمّعات (Assemblers)",
      "assembly": "الأسمبلي / لغة التجميع",
      "assesses": "يقيّم",
      "assessing": "تقييم",
      "assessment": "تقييم",
      "asset": "أصل / مورد",
      "assigned": "معيّن",
      "assignment": "تكليف / إسناد",
      "assisting": "مساعدة",
      "associations": "ارتباطات",
      "assumptions": "افتراضات",
      "atm": "صراف آلي (ATM)",
      "attention": "انتباه",
      "attributes": "خصائص / سمات",
      "authentication": "المصادقة",
      "author": "مؤلف",
      "authorization": "تخويل / صلاحية",
      "authorizes": "يخوّل",
      "automated": "مؤتمت",
      "automatically": "تلقائيًا",
      "automation": "الأتمتة",
      "automotive": "السيارات",
      "autonomous": "ذاتي القيادة",
      "average": "متوسط",
      "avg": "متوسط",
      "aviation": "الطيران",
      "background": "الخلفية",
      "backup": "نسخة احتياطية",
      "backups": "نسخ احتياطية",
      "balance": "توازن",
      "bandwidth": "عرض النطاق",
      "bank": "بنك",
      "banking": "المعاملات البنكية",
      "banks": "بنوك",
      "based": "مبني على",
      "baseline": "خط أساس",
      "bash": "باش (Bash)",
      "battery": "البطارية",
      "bcd": "الترميز العشري الثنائي (BCD)",
      "bdf": "BDF (عدد ست عشري)",
      "because": "لأن",
      "becomes": "يصبح",
      "begins": "يبدأ",
      "behind": "خلف",
      "being": "كونه",
      "benefit": "فائدة",
      "benefits": "فوائد",
      "bespoke": "مفصل خصيصًا",
      "best": "أفضل",
      "beyond": "ما وراء",
      "bifurcates": "يتشعب",
      "billion": "مليار",
      "billions": "مليارات",
      "bin": "ثنائي",
      "binaries": "الملفات الثنائية",
      "biometrics": "القياسات الحيوية",
      "bios": "البيوس (BIOS)",
      "bitstream": "تدفق البتات",
      "blanks": "فراغات",
      "blazing": "سريع جدًا",
      "blindly": "بشكل أعمى",
      "blocks": "كتل",
      "boolean": "منطقي (بولياني)",
      "boot": "الإقلاع",
      "booting": "الإقلاع",
      "bootstrap": "محمّل الإقلاع",
      "bootstrapping": "تحميل الإقلاع",
      "borrow": "استلاف",
      "both": "كلاهما",
      "bottom-to-top": "من الأسفل إلى الأعلى",
      "bottom-up": "من الأسفل للأعلى",
      "bounded": "محدود",
      "bounds": "حدود",
      "brain": "العقل",
      "braking": "الكبح",
      "branch": "فرع",
      "branching": "التفريع",
      "bridges": "الجسور",
      "broad": "واسع",
      "browse": "يتصفح",
      "browser": "المتصفح",
      "browsers": "المتصفحات",
      "browsing": "التصفح",
      "budget": "الميزانية",
      "buffer": "المخزن المؤقت",
      "built": "مبني",
      "bulk": "بالجملة",
      "bus": "الناقل (Bus)",
      "buses": "النواقل",
      "business": "الأعمال",
      "but": "لكن",
      "button": "زر",
      "buttons": "أزرار",
      "buy": "يشتري",
      "bypassing": "تجاوز",
      "cables": "الكابلات",
      "cache": "الذاكرة المخبئية (Cache)",
      "calculate": "يحسب",
      "calculated": "محسوب",
      "calculates": "يحسب",
      "calculating": "حساب",
      "calculation": "عملية حسابية",
      "calculations": "عمليات حسابية",
      "calculator": "آلة حاسبة",
      "called": "يسمى",
      "calls": "يستدعي / مكالمات",
      "can": "يستطيع",
      "cannot": "لا يستطيع",
      "capabilities": "قدرات",
      "capability": "قدرة",
      "capable": "قادر",
      "capacities": "سعات",
      "capacity": "سعة",
      "capsule": "كبسولة",
      "card": "بطاقة",
      "cards": "بطاقات",
      "carry": "الحمل (Carry)",
      "cars": "سيارات",
      "case": "حالة",
      "cases": "حالات",
      "cash": "نقد",
      "categories": "فئات",
      "cater": "يلبي",
      "caution": "تحذير / احترس",
      "cef": "CEF (عدد ست عشري)",
      "cellular": "خلوي",
      "central": "مركزي",
      "champ": "بطل",
      "champion": "البطل",
      "character": "حرف",
      "characteristics": "خصائص",
      "characters": "حروف",
      "cheaper": "أرخص",
      "chip": "شريحة",
      "chips": "شرائح",
      "chipset": "طقم الشرائح",
      "choice": "اختيار",
      "choose": "اختر",
      "choosing": "اختيار",
      "chrome": "كروم",
      "cidr": "التوجيه بين النطاقات (CIDR)",
      "circuit": "دائرة كهربية",
      "circuitry": "دوائر كهربية",
      "circuits": "دوائر",
      "civil": "مدني",
      "clarity": "وضوح",
      "cleanly": "بنظافة",
      "cleans": "ينظف",
      "cleanup": "تنظيف",
      "clear": "مسح / واضح",
      "cli": "واجهة سطر الأوامر (CLI)",
      "click": "اضغط",
      "client": "العميل",
      "clock": "الساعة / التردد",
      "close": "إغلاق / قريب",
      "closely": "عن قرب",
      "closer": "أقرب",
      "cloud": "السحابة",
      "cloud-hosted": "مستضاف سحابيًا",
      "code": "شفرة / كود",
      "coded": "مرمّز",
      "codes": "رموز",
      "coding": "البرمجة / الترميز",
      "cold": "بارد",
      "collection": "مجموعة",
      "college": "كلية",
      "color": "اللون",
      "column": "عمود",
      "combinational": "توافقي",
      "combined": "مدمج",
      "command": "أمر",
      "command-line": "سطر الأوامر",
      "commands": "أوامر",
      "commerce": "التجارة",
      "common": "شائع",
      "commonly": "شائعًا",
      "communicate": "يتواصل",
      "communicates": "يتواصل",
      "communication": "التواصل",
      "communications": "الاتصالات",
      "comp": "حاسوب",
      "compact": "مضغوط",
      "comparative": "مقارن",
      "compare": "يقارن",
      "compared": "مقارنة",
      "comparison": "مقارنة",
      "compatibility": "التوافق",
      "competing": "متنافس",
      "compilers": "المترجمات (Compilers)",
      "compiling": "الترجمة البرمجية",
      "complement": "المتمم",
      "complete": "أكمل / كامل",
      "completely": "تمامًا",
      "complex": "معقد",
      "compliance": "الامتثال",
      "component": "مكوّن",
      "components": "مكوّنات",
      "comprehend": "يفهم",
      "comprehensive": "شامل",
      "compress": "يضغط",
      "compressing": "ضغط",
      "compression": "الضغط",
      "comprises": "يضم",
      "computation": "عملية حسابية",
      "computational": "حسابي",
      "computations": "حسابات",
      "compute": "يحسب",
      "computer": "الحاسوب",
      "computers": "الحواسيب",
      "computes": "يحسب",
      "computing": "الحوسبة",
      "concatenated": "مدمج / مربوط",
      "concept": "مفهوم",
      "concepts": "مفاهيم",
      "concurrent": "متزامن",
      "concurrently": "بالتزامن",
      "condition": "شرط",
      "conditional": "شرطي",
      "confidential": "سري",
      "configuration": "التهيئة / الإعدادات",
      "configure": "يضبط",
      "confirming": "تأكيد",
      "connect": "يتصل",
      "connected": "متصل",
      "connecting": "توصيل",
      "connection": "اتصال",
      "connections": "اتصالات",
      "connectivity": "الاتصالية",
      "connectors": "الموصلات",
      "connects": "يتصل",
      "consecutive": "متتالي",
      "conserve": "يحافظ على",
      "consider": "ضع في اعتبارك",
      "considered": "يعتبر",
      "consistency": "الاتساق",
      "consisting": "مكون من",
      "consists": "يتكون",
      "constant": "ثابت",
      "construction": "بناء",
      "consumes": "يستهلك",
      "contain": "يحتوي",
      "content": "محتوى",
      "contents": "محتويات",
      "continuous": "مستمر",
      "control": "التحكم",
      "controlling": "التحكم",
      "controls": "يتحكم",
      "conventions": "اصطلاحات",
      "converts": "يحوّل",
      "cooking": "الطبخ",
      "coordinates": "إحداثيات",
      "copies": "نسخ",
      "core": "النواة",
      "cores": "أنوية",
      "correctly": "بشكل صحيح",
      "corrects": "يصحح",
      "corresponding": "المقابل",
      "cost": "التكلفة",
      "cost-effective": "فعال من حيث التكلفة",
      "could": "يمكن",
      "count": "عدد / يعد",
      "countdown": "العد التنازلي",
      "counts": "عدّ / يحصي",
      "course": "المقرر",
      "coursework": "المقرر الدراسي",
      "covering": "تغطية",
      "covers": "يغطي",
      "cpus": "المعالجات (CPUs)",
      "create": "ينشئ",
      "creates": "ينشئ",
      "creating": "إنشاء",
      "creative": "إبداعي",
      "criteria": "معايير",
      "critical": "حرج",
      "cross": "عبر / تقاطع",
      "crucial": "حاسم",
      "cuda": "كودا (CUDA)",
      "current": "الحالي / التيار",
      "currently": "حاليًا",
      "curriculum": "المنهج",
      "curve": "منحنى",
      "custom": "مخصص",
      "customer": "العميل",
      "cut": "قص",
      "cyber": "سيبراني",
      "cybersecurity": "الأمن السيبراني",
      "cycle": "دورة",
      "cycles": "دورات",
      "data": "البيانات",
      "database": "قاعدة البيانات",
      "databases": "قواعد البيانات",
      "datasets": "مجموعات البيانات",
      "debug": "تصحيح الأخطاء",
      "debugging": "تصحيح الأخطاء",
      "dec": "عشري",
      "decides": "يقرر",
      "deciding": "اتخاذ قرار",
      "decision": "قرار",
      "decisions": "قرارات",
      "decodes": "يفك الترميز",
      "decompose": "تفكيك",
      "decomposition": "التفكيك",
      "decreasing": "تناقصي",
      "decrementing": "الإنقاص",
      "dedicated": "مخصص",
      "deduce": "يستنتج",
      "deep": "عميق",
      "defined": "مُعرّف",
      "defines": "يعرّف",
      "definition": "تعريف",
      "defrag": "إلغاء التجزئة",
      "defragmenters": "أدوات إلغاء التجزئة",
      "deletes": "يحذف",
      "deliver": "يسلّم",
      "delivered": "تم تسليمه",
      "delivers": "يسلّم",
      "delivery": "التسليم / التوصيل",
      "demonstrates": "يوضح",
      "depth": "العمق",
      "derived": "مشتق",
      "described": "موصوف",
      "describes": "يصف",
      "design": "تصميم",
      "designed": "مصمم",
      "desired": "مطلوب",
      "desk": "مكتب",
      "desktop": "سطح المكتب",
      "detect": "يكتشف",
      "determine": "يحدد",
      "determined": "محدد",
      "determines": "يحدد",
      "deterministic": "حتمي",
      "deterministically": "بشكل حتمي",
      "develop": "يطوّر",
      "developed": "طُوّر",
      "developers": "المطورون",
      "development": "التطوير",
      "device": "جهاز",
      "devices": "أجهزة",
      "diagnosis": "تشخيص",
      "diagram": "مخطط",
      "diamond": "معيّن (شكل)",
      "dictate": "يملي",
      "dictates": "يملي",
      "die": "القالب (Die)",
      "different": "مختلف",
      "differentiate": "يميّز",
      "digital": "رقمي",
      "digitized": "رقميّ الشكل",
      "diligence": "الاجتهاد",
      "direction": "الاتجاه",
      "directional": "اتجاهي",
      "directions": "الاتجاهات",
      "directories": "الأدلة / المجلدات",
      "directory": "دليل / مجلد",
      "directs": "يوجه",
      "disaster": "كارثة",
      "discernment": "التمييز",
      "discharge": "التفريغ",
      "discrete": "متقطع / منفصل",
      "disk": "القرص",
      "disks": "الأقراص",
      "dispenser": "موزّع",
      "display": "العرض / الشاشة",
      "displaying": "عرض",
      "distinct": "مميز / منفصل",
      "distinction": "تمييز",
      "diverse": "متنوع",
      "divided": "مقسوم",
      "division-by-zero": "القسمة على صفر",
      "dlls": "مكتبات الربط الديناميكي (DLLs)",
      "docker": "دوكر",
      "docs": "مستندات",
      "document": "مستند",
      "documentation": "التوثيق",
      "documents": "مستندات",
      "does": "يفعل",
      "dollar": "دولار",
      "domain": "النطاق",
      "domains": "النطاقات",
      "dotted": "منقّط",
      "downward": "لأسفل",
      "dra": "DRAM",
      "dramatic": "كبير / درامي",
      "drawbacks": "عيوب",
      "dreams": "أحلام",
      "drive": "محرك الأقراص / يقود",
      "drivers": "برامج التشغيل (Drivers)",
      "drives": "محركات الأقراص",
      "drop": "يسقط / يحذف",
      "drops": "إسقاطات",
      "due": "بسبب",
      "duplicates": "تكرارات",
      "durable": "متين",
      "duration": "المدة",
      "during": "أثناء",
      "dynamic": "ديناميكي",
      "easier": "أسهل",
      "ebcdic": "إبسيديك (EBCDIC)",
      "economical": "اقتصادي",
      "ecosystem": "النظام البيئي التقني",
      "edge": "الحافة",
      "edit": "تحرير",
      "editing": "تحرير",
      "editors": "المحررات",
      "edju": "جزء من كلمة",
      "education": "التعليم",
      "educational": "تعليمي",
      "efficiency": "الكفاءة",
      "efficiently": "بكفاءة",
      "eights": "الثمانيات",
      "electrical": "كهربي",
      "electricity": "الكهرباء",
      "electronic": "إلكتروني",
      "electrostatic": "الشحنات الساكنة",
      "else": "وإلا",
      "elsewhere": "في مكان آخر",
      "embedded": "مدمج",
      "emojis": "رموز تعبيرية",
      "emotions": "مشاعر",
      "emphasizes": "يؤكد",
      "employs": "يوظف",
      "empower": "يمكّن",
      "enables": "يمكّن",
      "encode": "يرمّز",
      "encoded": "مرمّز",
      "encoding": "الترميز",
      "encompasses": "يشمل",
      "encryption": "التشفير",
      "end": "النهاية",
      "end-user": "المستخدم النهائي",
      "end-users": "المستخدمون النهائيون",
      "enforcing": "فرض",
      "engine": "المحرك",
      "engineer": "مهندس",
      "engineered": "مهندَس",
      "engineering": "الهندسة",
      "english": "الإنجليزية",
      "enrollment": "التسجيل",
      "ensures": "يضمن",
      "ensuring": "ضمان",
      "enter": "أدخل",
      "entered": "مُدخل",
      "entering": "إدخال",
      "enters": "يدخل",
      "entertainment": "الترفيه",
      "entire": "كامل",
      "entirely": "كليًا",
      "envelopes": "أظرف",
      "equal": "يساوي",
      "equals": "يساوي",
      "equipment": "المعدات",
      "equivalent": "المكافئ",
      "erases": "يمسح",
      "ergonomics": "بيئة العمل",
      "erroneous": "خاطئ",
      "errors": "أخطاء",
      "esd": "التفريغ الكهروستاتيكي (ESD)",
      "especially": "خاصة",
      "essential": "أساسي",
      "essentials": "الأساسيات",
      "evaluates": "يقيّم",
      "evaluation": "التقييم",
      "even": "حتى",
      "everyday": "يومي",
      "everything": "كل شيء",
      "excel": "يتفوق / إكسل",
      "excellent": "ممتاز",
      "excels": "يتفوق",
      "exceptionally": "بشكل استثنائي",
      "exchange": "تبادل",
      "exclusive-or": "أو الحصرية (XOR)",
      "exe": "ملف تنفيذي (EXE)",
      "executable": "تنفيذي",
      "execute": "ينفذ",
      "executed": "منفذ",
      "executes": "ينفذ",
      "executing": "تنفيذ",
      "execution": "التنفيذ",
      "exhausted": "مستنفد",
      "exists": "موجود",
      "exit": "خروج",
      "expand": "توسيع / فك",
      "expanding": "توسيع",
      "expands": "يفك / يوسع",
      "expansion": "التوسعة",
      "explain": "اشرح",
      "explicit": "صريح",
      "exploration": "استكشاف",
      "explorer": "المستكشف",
      "explores": "يستكشف",
      "exponent": "الأس",
      "exponents": "الأسس",
      "expressive": "معبّر",
      "ext": "امتداد",
      "extended": "ممتد",
      "extension": "امتداد",
      "extensions": "امتدادات",
      "external": "خارجي",
      "extracted": "مستخرج",
      "extracting": "استخراج",
      "extremely": "للغاية",
      "face": "وجه",
      "facilitating": "تسهيل",
      "factors": "عوامل",
      "facts": "حقائق",
      "faithfully": "بأمانة",
      "false": "خطأ (False)",
      "far": "بعيد",
      "fast": "سريع",
      "faster": "أسرع",
      "fat": "نظام الملفات (FAT)",
      "fatal": "قاتل / فادح",
      "feature": "ميزة",
      "features": "ميزات",
      "feelings": "مشاعر",
      "fetches": "يجلب",
      "fewer": "أقل عددًا",
      "field": "مجال / حقل",
      "figures": "أرقام / أشكال",
      "file": "ملف",
      "files": "ملفات",
      "filter": "مرشح / يصفّي",
      "financial": "مالي",
      "find": "ابحث / تجد",
      "finite": "محدود",
      "fire": "حريق",
      "firefox": "فايرفوكس",
      "firmware": "البرمجيات الثابتة (Firmware)",
      "first-year": "السنة الأولى",
      "fit": "يناسب",
      "flash": "فلاش",
      "flawed": "معيب",
      "flight": "الطيران",
      "flowlines": "خطوط التدفق",
      "focused": "مركّز",
      "focuses": "يركز",
      "folder": "مجلد",
      "folders": "مجلدات",
      "follow": "اتبع",
      "following": "التالي",
      "follows": "يتبع",
      "footprints": "بصمات",
      "form": "نموذج / شكل",
      "format": "تنسيق / صيغة",
      "forms": "نماذج",
      "foundational": "تأسيسي",
      "foundations": "الأساسيات",
      "four": "أربعة",
      "frac": "الكسر",
      "frames": "إطارات",
      "framework": "إطار العمل",
      "frequency": "التردد",
      "front-end": "الواجهة الأمامية",
      "fulfills": "يحقق",
      "full": "كامل",
      "function": "دالة / وظيفة",
      "functional": "وظيفي",
      "functions": "دوال / وظائف",
      "fundamental": "أساسي",
      "game": "لعبة",
      "games": "ألعاب",
      "gaming": "الألعاب",
      "garbage": "البيانات المهملة",
      "gate": "البوابة",
      "gates": "البوابات",
      "general": "عام",
      "general-purpose": "عام الأغراض",
      "generally": "عمومًا",
      "generated": "مُولّد",
      "generates": "يولّد",
      "generation": "الجيل / التوليد",
      "generic": "عام",
      "geometric": "هندسي",
      "geometry": "الهندسة",
      "gestures": "الإيماءات",
      "get": "يحصل على",
      "gets": "يحصل على",
      "ghz": "جيجاهرتز (GHz)",
      "giga": "جيجا",
      "gigabyte": "جيجابايت",
      "gigabytes": "جيجابايت",
      "gigahertz": "جيجاهرتز",
      "gigo": "مدخلات فاسدة تعني مخرجات فاسدة (GIGO)",
      "give": "يعطي",
      "given": "معطى",
      "gives": "يعطي",
      "giving": "إعطاء",
      "global": "عالمي",
      "globe": "الكرة الأرضية",
      "goal": "الهدف",
      "golden": "ذهبي",
      "google": "جوجل",
      "gpus": "كروت الشاشة (GPUs)",
      "grade": "الدرجة",
      "graphic": "رسومي",
      "graphical": "رسومي",
      "graphics": "الرسوميات",
      "gray": "جراي (Gray Code)",
      "greater": "أكبر",
      "grouped": "مجمّع",
      "groupings": "تجميعات",
      "guarantee": "ضمان",
      "guess": "تخمين",
      "guesses": "تخمينات",
      "gui": "الواجهة الرسومية (GUI)",
      "guide": "الدليل",
      "guidelines": "إرشادات",
      "half": "نصف",
      "halts": "يتوقف",
      "hand": "يد",
      "handheld": "محمول باليد",
      "handle": "يعالج",
      "handles": "يعالج",
      "handling": "معالجة",
      "hard": "صعب / صلب",
      "hardware-software": "العتاد والبرمجيات",
      "hardware-specific": "خاص بالعتاد",
      "harmful": "ضار",
      "has": "لديه",
      "have": "لديك / يملك",
      "hdds": "الأقراص الصلبة (HDDs)",
      "heads": "رؤوس القراءة",
      "health": "الصحة",
      "heavily": "بكثافة",
      "heavy": "ثقيل",
      "help": "مساعدة",
      "helpful": "مفيد",
      "helps": "يساعد",
      "here": "هنا",
      "hertz": "هرتز (Hz)",
      "hexe": "HEXE (عدد ست عشري)",
      "hierarchical": "هرمي",
      "hierarchies": "تسلسلات هرمية",
      "high": "عالٍ",
      "high-bandwidth": "عالي النطاق",
      "high-capacity": "عالي السعة",
      "high-level": "عالي المستوى",
      "high-speed": "عالي السرعة",
      "higher": "أعلى",
      "highlight": "تظليل",
      "hint": "تلميح",
      "holding": "يحمل",
      "holds": "يحمل",
      "home": "الرئيسية",
      "homes": "منازل",
      "host": "المضيف",
      "houses": "يضم",
      "how": "كيف",
      "hub": "الموزّع / المركز",
      "human": "بشري",
      "human-readable": "مقروء للبشر",
      "humans": "البشر",
      "hunter": "صياد",
      "hybrid": "هجين",
      "icons": "أيقونات",
      "idea": "فكرة",
      "ideal": "مثالي",
      "ideas": "أفكار",
      "identical": "متطابق",
      "identify": "حدد / يتعرف على",
      "ides": "بيئات التطوير (IDEs)",
      "ignore": "تجاهل",
      "ignores": "يتجاهل",
      "ignoring": "تجاهل",
      "illusion": "وهم",
      "image": "صورة",
      "images": "صور",
      "immediate": "فوري",
      "immediately": "فورًا",
      "in-place": "في المكان نفسه",
      "include": "تشمل",
      "included": "مضمّن",
      "incomplete": "غير مكتمل",
      "incorrect": "غير صحيح",
      "increase": "زيادة",
      "increasing": "تزايدي",
      "independent": "مستقل",
      "independently": "بشكل مستقل",
      "indexed": "مفهرس",
      "indicating": "يشير",
      "individual": "فردي",
      "industry": "الصناعة",
      "inevitably": "حتمًا",
      "inexpensive": "غير مكلف",
      "information": "المعلومات",
      "infrastructure": "البنية التحتية",
      "init": "التهيئة",
      "initial": "أولي",
      "initialization": "التهيئة",
      "initialized": "مهيأ",
      "initializes": "يهيئ",
      "inner": "داخلي",
      "input": "الإدخال",
      "inputs": "المدخلات",
      "inside": "داخل",
      "insights": "رؤى",
      "installation": "التثبيت",
      "installed": "مثبت",
      "installing": "تثبيت",
      "instance": "نسخة / مثيل",
      "instruct": "يوجه",
      "instruction": "تعليمة",
      "instructions": "تعليمات",
      "insufficient": "غير كافٍ",
      "intangible": "غير ملموس",
      "integrated": "مدمج",
      "intelligence": "الذكاء",
      "intent": "القصد",
      "interact": "يتفاعل",
      "interacting": "تفاعل",
      "interaction": "التفاعل",
      "interactions": "التفاعلات",
      "interactive": "تفاعلي",
      "interacts": "يتفاعل",
      "interchange": "التبادل",
      "interdependence": "الاعتماد المتبادل",
      "interface": "الواجهة",
      "interfaces": "الواجهات",
      "interleave": "يتشابك",
      "intermediate": "وسيط",
      "internal": "داخلي",
      "internet": "الإنترنت",
      "interoperability": "قابلية التشغيل البيني",
      "intervention": "تدخل",
      "into": "إلى",
      "intricate": "معقد",
      "intuition": "الحدس",
      "intuitive": "بديهي",
      "invalid": "غير صالح",
      "invert": "يعكس",
      "inverter": "العاكس (NOT)",
      "iops": "عمليات الإدخال/الإخراج في الثانية (IOPS)",
      "ios": "آي أو إس (iOS)",
      "iot": "إنترنت الأشياء (IoT)",
      "ipc": "التواصل بين العمليات (IPC)",
      "ipos": "الطروحات العامة (IPOs)",
      "ipv": "بروتوكول الإنترنت (IP)",
      "isolation": "العزل",
      "item": "عنصر",
      "iter": "تكرار",
      "iteration": "التكرار",
      "its": "خاصته",
      "itself": "نفسه",
      "java": "جافا",
      "javascript": "جافاسكريبت",
      "keep": "احتفظ",
      "keeping": "الاحتفاظ",
      "keeps": "يحتفظ",
      "kernel": "النواة (Kernel)",
      "key": "مفتاح",
      "keyboard": "لوحة المفاتيح",
      "keyboards": "لوحات المفاتيح",
      "keypad": "لوحة الأرقام",
      "kilobytes": "كيلوبايت",
      "knowledge": "المعرفة",
      "lab": "معمل",
      "lack": "نقص",
      "lan": "الشبكة المحلية (LAN)",
      "lanes": "مسارات",
      "language": "اللغة",
      "languages": "اللغات",
      "laptop": "لابتوب",
      "large": "كبير",
      "large-capacity": "كبير السعة",
      "largest": "الأكبر",
      "last": "الأخير",
      "latency": "زمن الاستجابة",
      "layer": "الطبقة",
      "lead": "يقود",
      "leading": "البادئة / الرائدة",
      "leads": "يؤدي",
      "learning": "التعلم",
      "least": "الأقل",
      "lec": "محاضرة",
      "lecture": "المحاضرة",
      "lectures": "المحاضرات",
      "leftmost": "الأيسر",
      "less": "أقل",
      "lets": "يتيح",
      "letter": "الحرف",
      "letters": "الحروف",
      "level": "المستوى",
      "libraries": "المكتبات",
      "license": "الترخيص",
      "licensing": "الترخيص",
      "lies": "يكمن",
      "life": "الحياة",
      "lifecycle": "دورة الحياة",
      "like": "مثل",
      "limited": "محدود",
      "limits": "حدود",
      "line": "سطر",
      "line-by-line": "سطرًا بسطر",
      "lines": "سطور",
      "link": "رابط",
      "linux": "لينكس",
      "listed": "مدرج",
      "literally": "حرفيًا",
      "loaded": "محمّل",
      "loading": "تحميل",
      "loads": "يحمّل",
      "local": "محلي",
      "location": "الموقع",
      "locations": "المواقع",
      "logic": "المنطق",
      "logical": "منطقي",
      "long": "طويل",
      "long-term": "طويل المدى",
      "loop": "حلقة تكرار",
      "loops": "حلقات",
      "lord": "الرب",
      "losing": "فقدان",
      "lossless": "بدون فقدان",
      "lost": "مفقود",
      "low": "منخفض",
      "low-level": "منخفض المستوى",
      "lower": "أدنى / أقل",
      "lower-level": "أدنى مستوى",
      "lsb": "البت الأدنى (LSB)",
      "lti": "جزء من كلمة",
      "luck": "حظ",
      "machine": "الآلة",
      "machinery": "الآلات",
      "machines": "آلات",
      "macos": "ماك أو إس (macOS)",
      "magic": "سحر",
      "magnetic": "مغناطيسي",
      "magnitude": "القيمة / المقدار",
      "main": "رئيسي",
      "mainly": "أساسًا",
      "maintain": "يصون",
      "maintenance": "الصيانة",
      "major": "رئيسي / كبير",
      "make": "يصنع",
      "makes": "يصنع",
      "making": "صنع",
      "malicious": "خبيث",
      "man": "الشبكة الإقليمية (MAN)",
      "manage": "يدير",
      "managed": "مُدار",
      "management": "الإدارة",
      "manages": "يدير",
      "managing": "إدارة",
      "manipulated": "مُعالَج",
      "manually": "يدويًا",
      "manufacture": "تصنيع",
      "manufacturing": "التصنيع",
      "many": "كثير",
      "map": "ربط / خريطة",
      "mapping": "الربط",
      "maps": "يربط",
      "mask": "القناع",
      "masks": "الأقنعة",
      "mass": "ضخم / كتلة",
      "mass-market": "واسع الانتشار",
      "massive": "ضخم",
      "massively": "بشكل ضخم",
      "master": "إتقان / خبير",
      "mastery": "الإتقان",
      "math": "الرياضيات",
      "mathematical": "رياضي",
      "matrix": "مصفوفة",
      "matter": "مسألة",
      "maximize": "زيادة إلى أقصى حد",
      "maximizing": "تعظيم",
      "maximum": "الأقصى",
      "may": "قد",
      "mean": "يعني",
      "meaning": "المعنى",
      "meaningful": "ذو معنى",
      "means": "وسيلة / يعني",
      "measured": "مقاس",
      "measures": "مقاييس",
      "mechanical": "ميكانيكي",
      "mechanics": "الميكانيكا",
      "mechanism": "آلية",
      "media": "الوسائط",
      "mediates": "يتوسط",
      "mediator": "الوسيط",
      "medical": "طبي",
      "medicine": "الطب",
      "medium": "متوسط",
      "meets": "يلبي",
      "megabytes": "ميجابايت",
      "memory": "الذاكرة",
      "menus": "القوائم",
      "metadata": "البيانات الوصفية",
      "metal": "معدن",
      "methodologies": "المنهجيات",
      "mhz": "ميجاهرتز (MHz)",
      "mib": "ميبي بايت (MiB)",
      "microarchitecture": "المعمارية الدقيقة",
      "microprocessor": "المعالج الدقيق",
      "microprocessors": "المعالجات الدقيقة",
      "microsoft": "مايكروسوفت",
      "midterm": "منتصف الفصل",
      "might": "قد",
      "million": "مليون",
      "millions": "ملايين",
      "mind": "العقل",
      "minimizing": "تصغير",
      "minimum": "الحد الأدنى",
      "mistakes": "الأخطاء",
      "mnemonic": "مساعد تذكّر",
      "mnemonics": "مساعدات التذكر",
      "mobile": "الهاتف المحمول",
      "mock": "تجريبي",
      "mode": "الوضع",
      "model": "النموذج",
      "models": "نماذج",
      "modern": "حديث",
      "modes": "أوضاع",
      "modified": "معدّل",
      "module": "الوحدة",
      "modules": "وحدات",
      "monitor": "الشاشة / يراقب",
      "more": "المزيد",
      "most": "معظم / الأكثر",
      "motherboards": "اللوحات الأم",
      "motion": "الحركة",
      "mounted": "مركّب",
      "mov": "نقل (MOV)",
      "moving": "متحرك",
      "msb": "البت الأعلى (MSB)",
      "multi-core": "متعدد الأنوية",
      "multimedia": "الوسائط المتعددة",
      "multiple": "متعدد",
      "must": "يجب",
      "names": "أسماء",
      "naming": "التسمية",
      "nand": "ناند (NAND)",
      "native": "أصلي",
      "natural": "طبيعي",
      "near-instant": "شبه فوري",
      "necessary": "ضروري",
      "needed": "مطلوب",
      "needs": "يحتاج",
      "neg": "سالب",
      "negative": "سالب",
      "neither": "ولا",
      "nesting": "التداخل",
      "network": "الشبكة",
      "networking": "الشبكات",
      "networks": "الشبكات",
      "neumann": "فون نويمان",
      "never": "أبدًا",
      "new": "جديد",
      "next": "التالي",
      "nic": "بطاقة الشبكة (NIC)",
      "nlp": "معالجة اللغة الطبيعية (NLP)",
      "noise": "الضوضاء",
      "nor": "نور (NOR)",
      "normally": "عادة",
      "not": "ليس / لا",
      "notation": "الترميز / الصيغة",
      "noun": "اسم",
      "ntfs": "نظام ملفات ويندوز (NTFS)",
      "numeric": "رقمي",
      "nvme": "إن في إم إي (NVMe)",
      "obj": "كائن",
      "object": "الكائن",
      "objectives": "الأهداف",
      "obtain": "يحصل على",
      "occur": "يحدث",
      "occurs": "يحدث",
      "oct": "ثماني",
      "octets": "البايتات الثمانية",
      "off": "مغلق / إيقاف",
      "offer": "يعرض",
      "offering": "تقديم",
      "offers": "يقدم",
      "office": "أوفيس / المكتب",
      "official": "رسمي",
      "often": "غالبًا",
      "older": "أقدم",
      "on-demand": "عند الطلب",
      "once": "مرة واحدة",
      "one": "واحد",
      "one's": "المتمم الأحادي",
      "ones": "الواحدات",
      "online": "عبر الإنترنت",
      "onto": "على",
      "open": "مفتوح / افتح",
      "operate": "يشغّل",
      "operates": "يعمل",
      "operating": "التشغيل",
      "operation": "العملية",
      "operational": "تشغيلي",
      "operations": "العمليات",
      "operator": "المعامل / المشغّل",
      "opposite": "العكس",
      "optimal": "أمثل",
      "optimize": "يحسّن",
      "optimized": "محسّن",
      "option": "الخيار",
      "optional": "اختياري",
      "orchestrating": "تنسيق",
      "orchestration": "التنسيق",
      "order": "الترتيب",
      "ordered": "مرتب",
      "orders": "أوامر / طلبات",
      "organization": "المؤسسة",
      "organization's": "الخاص بالمؤسسة",
      "organizations": "المؤسسات",
      "organized": "منظم",
      "organizes": "ينظم",
      "organizing": "تنظيم",
      "other": "آخر",
      "our": "لنا",
      "out": "خارج",
      "outcome": "النتيجة",
      "output": "الإخراج",
      "outputs": "المخرجات",
      "outputting": "إخراج",
      "oval": "بيضاوي",
      "over": "فوق / خلال / عبر",
      "overflow": "الطفح (Overflow)",
      "own": "خاص / يملك",
      "ownership": "الملكية",
      "packages": "الحزم",
      "pad": "الحشو",
      "padded": "محشو",
      "padding": "الحشو",
      "paging": "الترقيم",
      "pair": "زوج",
      "paired": "مزدوج",
      "paper": "ورقة",
      "parallel": "متوازٍ",
      "parallelism": "التوازي",
      "parallelogram": "متوازي الأضلاع",
      "parses": "يحلل",
      "particularly": "خاصةً",
      "partition": "تقسيم",
      "pass": "اجتياز / تمرير",
      "passwords": "كلمات المرور",
      "patches": "التحديثات",
      "path": "المسار",
      "paths": "المسارات",
      "pathways": "المسارات",
      "patterns": "الأنماط",
      "pay": "انتبه / يدفع",
      "pcie": "بي سي آي إكسبريس (PCIe)",
      "per": "لكل",
      "perform": "يؤدي",
      "performance": "الأداء",
      "performing": "أداء",
      "performs": "يؤدي",
      "peripheral": "طرفي",
      "peripherals": "الأجهزة الطرفية",
      "permanent": "دائم",
      "permanently": "بشكل دائم",
      "permissions": "الأذونات",
      "perpetual": "دائم",
      "persistence": "الاستمرارية",
      "person": "شخص",
      "phone": "الهاتف",
      "phones": "الهواتف",
      "photo": "صورة",
      "photos": "صور",
      "photoshop": "فوتوشوب",
      "physical": "مادي / فيزيائي",
      "physically": "فيزيائيًا",
      "physics": "الفيزياء",
      "pin": "الطرف (Pin)",
      "pipeline": "خط المعالجة",
      "pixel": "البكسل",
      "pixels": "البكسلات",
      "placed": "موضوع",
      "planning": "التخطيط",
      "platform": "المنصة",
      "platforms": "المنصات",
      "platters": "الأطباق المغناطيسية",
      "player": "المشغّل",
      "players": "المشغّلات",
      "pointer": "المؤشر",
      "points": "النقاط",
      "portal": "البوابة",
      "pos": "موجب",
      "position": "الموضع",
      "positional": "موضعي",
      "positions": "المواضع",
      "positive": "موجب",
      "possess": "يمتلك",
      "possessing": "امتلاك",
      "posture": "الوضعية",
      "powerful": "قوي",
      "powershell": "باورشيل",
      "practical": "عملي",
      "pre-compiled": "مترجم مسبقًا",
      "precautions": "الاحتياطات",
      "precise": "دقيق",
      "precisely": "بدقة",
      "predictable": "متوقع",
      "prefixes": "البادئات",
      "presentation": "العرض التقديمي",
      "presentations": "العروض التقديمية",
      "presenting": "عرض",
      "preventive": "وقائي",
      "prevents": "يمنع",
      "price": "السعر",
      "primarily": "أساسًا",
      "primary": "أساسي / أولي",
      "principle": "المبدأ",
      "print": "طباعة",
      "printed": "مطبوع",
      "printer": "الطابعة",
      "printers": "الطابعات",
      "printing": "الطباعة",
      "prints": "يطبع",
      "priority": "الأولوية",
      "privacy": "الخصوصية",
      "problem": "المشكلة",
      "problem-solving": "حل المشكلات",
      "problems": "المشكلات",
      "procedures": "الإجراءات",
      "processed": "معالَج",
      "processes": "العمليات",
      "processing": "المعالجة",
      "processor's": "الخاص بالمعالج",
      "processors": "المعالجات",
      "produce": "ينتج",
      "produced": "مُنتج",
      "produces": "ينتج",
      "producing": "إنتاج",
      "productive": "منتج",
      "productivity": "الإنتاجية",
      "professional": "احترافي",
      "program": "البرنامج",
      "programmatic": "برمجي",
      "programmers": "المبرمجون",
      "programming": "البرمجة",
      "programs": "البرامج",
      "protect": "يحمي",
      "protecting": "حماية",
      "protection": "الحماية",
      "protects": "يحمي",
      "protocols": "البروتوكولات",
      "provide": "يوفر",
      "provided": "متوفر",
      "provides": "يوفر",
      "providing": "توفير",
      "purpose": "الغرض",
      "python": "بايثون",
      "quad": "رباعي",
      "quads": "رباعيات",
      "quarantines": "يحجر",
      "quick": "سريع",
      "quotients": "نواتج القسمة",
      "random": "عشوائي",
      "ranges": "نطاقات",
      "rank": "الرتبة",
      "rapid": "سريع",
      "rapidly": "بسرعة",
      "rar": "رار (RAR)",
      "rasterized": "مُحوّل لبكسلات",
      "rates": "معدلات",
      "raw": "خام",
      "read-only": "للقراءة فقط",
      "reader": "القارئ",
      "reading": "القراءة",
      "reads": "يقرأ",
      "real-time": "الزمن الحقيقي",
      "real-world": "العالم الحقيقي",
      "receives": "يستقبل",
      "recipe": "وصفة",
      "reclaims": "يسترد",
      "reclamation": "الاسترداد",
      "recommended": "موصى به",
      "recorded": "مسجل",
      "recording": "تسجيل",
      "records": "سجلات",
      "recovery": "الاستعادة",
      "rectangle": "مستطيل",
      "reduce": "يقلل",
      "reduces": "يقلل",
      "reducing": "تقليل",
      "reference": "المرجع",
      "refers": "يشير",
      "register": "المسجل (Register)",
      "registers": "المسجلات",
      "registration": "التسجيل",
      "regroup": "إعادة التجميع",
      "regulate": "ينظم",
      "related": "مرتبط",
      "relationship": "العلاقة",
      "releases": "إصدارات / يطلق",
      "releasing": "إطلاق",
      "reliable": "موثوق",
      "rely": "يعتمد",
      "rem": "الباقي",
      "remain": "تبقى",
      "remember": "تذكر",
      "remote": "عن بُعد",
      "rendering": "العرض / التصيير",
      "renders": "يعرض",
      "repeat": "كرر",
      "repetitive": "متكرر",
      "replace": "استبدال",
      "replaced": "مستبدل",
      "replacement": "الاستبدال",
      "replaces": "يستبدل",
      "replacing": "استبدال",
      "repository": "المستودع",
      "represent": "يمثل",
      "representation": "التمثيل",
      "represented": "ممثَّل",
      "requesting": "طلب",
      "requirements": "المتطلبات",
      "requires": "يتطلب",
      "requiring": "يتطلب",
      "research": "البحث",
      "reside": "تقيم",
      "resistance": "المقاومة",
      "resistant": "مقاوم",
      "resolution": "الدقة",
      "resource": "المورد",
      "resource-intensive": "كثيف الموارد",
      "resources": "الموارد",
      "respond": "يستجيب",
      "response": "الاستجابة",
      "responsible": "مسؤول",
      "responsive": "متجاوب",
      "responsiveness": "الاستجابة",
      "resulting": "الناتج",
      "retaining": "الاحتفاظ",
      "retains": "يحتفظ",
      "retention": "الاحتفاظ",
      "retrieved": "مسترجع",
      "rev": "مراجعة",
      "reverse": "عكسي",
      "rightmost": "الأيمن",
      "robotic": "روبوتي",
      "robotics": "الروبوتات",
      "robots": "الروبوتات",
      "robust": "قوي / متين",
      "role": "الدور",
      "roles": "الأدوار",
      "rom": "ذاكرة القراءة فقط (ROM)",
      "rookie": "مبتدئ",
      "rotating": "دوّار",
      "routers": "الموجهات",
      "routes": "المسارات",
      "row": "الصف",
      "rpm": "لفة في الدقيقة (RPM)",
      "rtos": "نظام التشغيل الفوري (RTOS)",
      "run": "تشغيل",
      "running": "تشغيل",
      "runs": "يشغّل",
      "runtime": "وقت التشغيل",
      "safari": "سفاري",
      "safeguard": "حماية",
      "safeguarding": "حماية",
      "safety": "السلامة",
      "same": "نفس",
      "sample": "نموذج",
      "samples": "نماذج",
      "saves": "يحفظ",
      "saving": "حفظ",
      "say": "قل",
      "scans": "يفحص",
      "scene": "المشهد",
      "science": "العلوم",
      "scope": "النطاق",
      "score": "النتيجة",
      "screen": "الشاشة",
      "scripts": "النصوص البرمجية",
      "seamless": "سلس",
      "sec": "القسم / ثانية",
      "secondary": "ثانوي",
      "sections": "الأقسام",
      "secure": "آمن",
      "securing": "تأمين",
      "security": "الأمان",
      "seek": "البحث",
      "select": "اختر",
      "selection": "الاختيار",
      "sembl": "جزء من كلمة",
      "send": "إرسال",
      "sense": "حاسة / منطق",
      "sensitive": "حساس",
      "sensors": "المستشعرات",
      "separate": "افصل",
      "sequence": "التسلسل",
      "sequences": "تسلسلات",
      "sequential": "تسلسلي",
      "series": "سلسلة",
      "serve": "يخدم",
      "server": "الخادم",
      "servers": "الخوادم",
      "services": "الخدمات",
      "ses": "جزء من كلمة",
      "set": "مجموعة / ضبط",
      "sets": "مجموعات",
      "settings": "الإعدادات",
      "setup": "الإعداد",
      "several": "عدة",
      "shaders": "المُظلِّلات",
      "shapes": "الأشكال",
      "shared": "مشترك",
      "shares": "مشاركات",
      "sharing": "المشاركة",
      "sheet": "الشيت",
      "sheets": "الشيتات",
      "shell": "الصدفة (Shell)",
      "shock": "صدمة",
      "should": "ينبغي",
      "show": "عرض",
      "showing": "عرض",
      "shrink": "تقلص",
      "shut": "إغلاق",
      "shutting": "إغلاق",
      "side": "الجانب",
      "sign-magnitude": "الإشارة والقيمة",
      "signal": "الإشارة",
      "signals": "الإشارات",
      "signed": "بإشارة",
      "significant": "ذو دلالة",
      "significantly": "بشكل كبير",
      "signifies": "يدل على",
      "silent": "صامت",
      "silicone": "السيليكون",
      "simd": "تعليمة واحدة لبيانات متعددة (SIMD)",
      "similar": "مشابه",
      "simple": "بسيط",
      "simply": "ببساطة",
      "simulate": "يحاكي",
      "simulated": "محاكى",
      "simulator": "المحاكي",
      "simultaneous": "متزامن",
      "simultaneously": "بالتزامن",
      "single": "واحد / مفرد",
      "sixty-fours": "الأربعة والستينات",
      "size": "الحجم",
      "sizes": "الأحجام",
      "sku": "رمز المخزون (SKU)",
      "slice": "شريحة",
      "slices": "شرائح",
      "slicing": "تقطيع",
      "slots": "الفتحات",
      "slow": "بطيء",
      "slower": "أبطأ",
      "smaller": "أصغر",
      "smart": "ذكي",
      "smartphones": "الهواتف الذكية",
      "smooth": "سلس",
      "smoothly": "بسلاسة",
      "social": "اجتماعي",
      "socket": "المقبس",
      "solid": "صلب",
      "solve": "حل",
      "solves": "يحل",
      "solving": "حل",
      "source": "المصدر",
      "space": "المساحة",
      "special": "خاص",
      "specialist": "متخصص",
      "specializations": "التخصصات",
      "specialized": "متخصص",
      "specializes": "يتخصص",
      "specific": "محدد",
      "specifically": "تحديدًا",
      "specification": "المواصفة",
      "specifications": "المواصفات",
      "specs": "المواصفات",
      "speech": "الكلام",
      "speed": "السرعة",
      "speeds": "السرعات",
      "speedups": "تسريعات",
      "spinning": "دوران",
      "split": "تقسيم",
      "splits": "تقسيمات",
      "spreadsheets": "جداول البيانات",
      "ssds": "أقراص الحالة الصلبة (SSDs)",
      "stability": "الاستقرار",
      "stages": "المراحل",
      "stand": "يقف",
      "standalone": "مستقل",
      "standardized": "موحّد",
      "standards": "المعايير",
      "stands": "يرمز",
      "start": "البدء",
      "starting": "البدء",
      "starts": "يبدأ",
      "startup": "بدء التشغيل",
      "state": "الحالة",
      "statement": "العبارة",
      "states": "الحالات",
      "station": "المحطة",
      "steeper": "أكثر انحدارًا",
      "stem": "الجذع",
      "step-by-step": "خطوة بخطوة",
      "step-decrement": "إنقاص تدريجي",
      "still": "لا يزال",
      "stock": "المخزون",
      "stop": "إيقاف",
      "stops": "يتوقف",
      "store": "تخزين / متجر",
      "stored": "مخزّن",
      "stores": "مخازن / يخزن",
      "storing": "تخزين",
      "strata": "طبقات",
      "strategies": "الاستراتيجيات",
      "streak": "السلسلة",
      "stream": "التدفق",
      "streams": "التدفقات",
      "strict": "صارم",
      "strictly": "بصرامة",
      "string": "السلسلة النصية",
      "structural": "هيكلي",
      "structured": "منظم",
      "structures": "الهياكل",
      "student": "الطالب",
      "students": "الطلاب",
      "study": "الدراسة",
      "stutter": "تقطع",
      "stuttering": "التقطع",
      "submitted": "مُرسل",
      "subnet": "الشبكة الفرعية",
      "subnetting": "تقسيم الشبكات",
      "subscript": "المنخفض (أسفل الرقم)",
      "subscription": "الاشتراك",
      "substitute": "التعويض",
      "substituting": "التعويض",
      "substitutions": "التعويضات",
      "subsystems": "الأنظمة الفرعية",
      "subtract": "اطرح",
      "subtraction": "الطرح",
      "successive": "المتتالية",
      "such": "مثل",
      "suffice": "يكفي",
      "suitable": "مناسب",
      "suites": "الحزم",
      "summary": "الملخص",
      "summation": "المجموع",
      "sums": "المجاميع",
      "support": "الدعم",
      "swap": "التبديل",
      "swapping": "التبديل",
      "switch": "المبدّل / التبديل",
      "switchboard": "لوحة التبديل",
      "switches": "المبدلات",
      "symbiotic": "تكافلي",
      "symbolic": "رمزي",
      "syntax": "الصياغة النحوية",
      "syntaxes": "الصياغات",
      "system's": "الخاص بالنظام",
      "table": "الجدول",
      "tables": "الجداول",
      "tablets": "الأجهزة اللوحية",
      "tabs": "التبويبات",
      "tailor-made": "مصمم خصيصًا",
      "tailored": "مصمم",
      "takes": "يأخذ",
      "talking": "يتحدث",
      "tangible": "ملموس",
      "target": "الهدف",
      "targets": "الأهداف",
      "task": "المهمة",
      "tasks": "المهام",
      "taxonomy": "التصنيف",
      "taylor": "تايلور",
      "technician": "الفني",
      "technologies": "التقنيات",
      "technology": "التكنولوجيا",
      "tell": "يخبر",
      "teller": "الصراف",
      "tells": "يخبر",
      "temporarily": "مؤقتًا",
      "temporary": "مؤقت",
      "tensor": "الموتر",
      "terabyte": "تيرابايت",
      "terminal": "الطرفية",
      "terminates": "ينتهي",
      "terminating": "إنهاء",
      "termination": "الإنهاء",
      "terminator": "المنهي",
      "terms": "المصطلحات",
      "tests": "الاختبارات",
      "text": "النص",
      "text-driven": "موجه بالنص",
      "textual": "نصي",
      "textures": "القوام",
      "than": "من",
      "that": "ذلك / أن",
      "their": "الخاص بهم",
      "them": "إياهم",
      "theoretical": "نظري",
      "theoretically": "نظريًا",
      "there": "هناك",
      "thermal": "حراري",
      "they": "هم",
      "thing": "شيء",
      "think": "يفكر",
      "this": "هذا",
      "thorough": "شامل",
      "thousand": "ألف",
      "thousands": "آلاف",
      "thread": "خيط التنفيذ",
      "threads": "خيوط التنفيذ",
      "threats": "التهديدات",
      "three": "ثلاثة",
      "threshold": "العتبة",
      "through": "من خلال",
      "throughput": "الإنتاجية",
      "time": "الوقت",
      "timely": "في الوقت المناسب",
      "times": "مرات",
      "timing": "التوقيت",
      "together": "معًا",
      "too": "أيضًا / جدًا",
      "tools": "الأدوات",
      "top-down": "من الأعلى للأسفل",
      "top-to-bottom": "من الأعلى إلى الأسفل",
      "topologies": "الطوبولوجيات",
      "total": "الإجمالي",
      "touch": "اللمس",
      "touchscreens": "شاشات اللمس",
      "trace": "تتبع",
      "tracing": "التتبع",
      "tracking": "التتبع",
      "tracks": "المسارات",
      "transaction": "المعاملة",
      "transactions": "المعاملات",
      "transfer": "النقل",
      "translated": "مترجم",
      "translates": "يترجم",
      "translation": "الترجمة",
      "translator": "المترجم",
      "translators": "المترجمون",
      "transmitting": "نقل / إرسال",
      "transport": "النقل",
      "trees": "الأشجار",
      "tricky": "صعب",
      "triggers": "المحفزات",
      "trillion": "تريليون",
      "triplet": "ثلاثي",
      "triplets": "الثلاثيات",
      "troubleshooting": "استكشاف الأخطاء",
      "true": "صحيح (True)",
      "truth": "الصدق / الحقيقة",
      "try": "جرب",
      "tune": "ضبط",
      "turn": "دور / يحوّل",
      "turned": "تحوّل",
      "tutorial": "توتوريال",
      "tutorials": "التوتوريالات",
      "tvs": "أجهزة التلفاز",
      "two": "اثنان",
      "two's": "المتمم الثنائي",
      "type": "النوع / اكتب",
      "types": "الأنواع",
      "typing": "الكتابة",
      "uefi": "يو إي إف آي (UEFI)",
      "ultra-fast": "فائق السرعة",
      "unambiguous": "غير غامض",
      "unauthorized": "غير مصرح",
      "unchanged": "دون تغيير",
      "unconditionally": "بدون شروط",
      "underline": "تسطير",
      "underpins": "يدعم",
      "understand": "يفهم",
      "understanding": "الفهم",
      "understands": "يفهم",
      "unicode": "اليونيكود",
      "unique": "فريد",
      "unit": "الوحدة",
      "units": "الوحدات",
      "universal": "عالمي",
      "universally": "عالميًا",
      "university": "الجامعة",
      "unnecessary": "غير ضروري",
      "unorganized": "غير منظم",
      "unprocessed": "غير معالج",
      "unspoken": "غير منطوق",
      "usability": "قابلية الاستخدام",
      "usage": "الاستخدام",
      "usb": "يو إس بي (USB)",
      "use": "استخدام",
      "used": "مستخدم",
      "useful": "مفيد",
      "user": "المستخدم",
      "users": "المستخدمون",
      "uses": "يستخدم",
      "usually": "عادة",
      "utf": "الترميز الموحد (UTF)",
      "utilities": "الأدوات المساعدة",
      "utility": "الأداة المساعدة",
      "utilization": "الاستغلال",
      "utilize": "يستغل",
      "utilized": "مستغل",
      "utilizes": "يستغل",
      "vals": "القيم",
      "variable": "المتغير",
      "variables": "المتغيرات",
      "vehicle": "المركبة",
      "vendor": "المورّد",
      "verified": "موثق",
      "verifying": "التحقق",
      "versatility": "تعدد الاستخدامات",
      "version": "الإصدار",
      "very": "جدًا",
      "via": "عبر",
      "vibration": "الاهتزاز",
      "video": "الفيديو",
      "videos": "فيديوهات",
      "virtual": "افتراضي",
      "virtualized": "افتراضي",
      "viruses": "الفيروسات",
      "visual": "بصري",
      "visualizes": "يصوّر",
      "visually": "بصريًا",
      "voice": "الصوت",
      "volatility": "التطايرية",
      "voltage": "الجهد الكهربي",
      "von": "فون",
      "vram": "ذاكرة الفيديو (VRAM)",
      "waiting": "انتظار",
      "wan": "الشبكة الواسعة (WAN)",
      "want": "يريد",
      "watt": "الواط",
      "web": "الويب",
      "weekly": "أسبوعي",
      "weighted": "موزون",
      "what": "ماذا",
      "when": "عندما",
      "where": "أين",
      "whereas": "بينما",
      "which": "التي / أي",
      "while": "بينما",
      "whispers": "همسات",
      "who": "من",
      "whole": "كامل",
      "why": "لماذا",
      "widely": "على نطاق واسع",
      "wildly": "بشكل جامح",
      "will": "سوف",
      "wimp": "نموذج النوافذ والأيقونات (WIMP)",
      "win": "فوز",
      "windows": "ويندوز",
      "wiped": "مُمسح",
      "wishes": "أمنيات",
      "withdrawal": "السحب",
      "within": "داخل",
      "wlan": "الشبكة اللاسلكية المحلية (WLAN)",
      "word": "الكلمة",
      "work": "العمل",
      "workflow": "سير العمل",
      "workflows": "سير العمل",
      "working": "العمل",
      "workload": "عبء العمل",
      "workloads": "أعباء العمل",
      "works": "يعمل",
      "workstation": "محطة العمل",
      "world": "العالم",
      "worldwide": "عالمي",
      "would": "كان سي",
      "written": "مكتوب",
      "xor": "إكس أور (XOR)",
      "yes": "نعم",
      "yielding": "إنتاج",
      "yields": "ينتج",
      "you": "أنت",
      "your": "الخاص بك",
      "zero": "صفر",
      "zero-tolerance": "عدم التسامح",
      "zeros": "الأصفار",
      "zip": "زيب (ZIP)"
    };

    // Morphology fallback: resolve inflected English forms (plurals, verb
    // endings) to their base form before giving up on a vocab lookup.
    function lookupVocabStem(lower) {
      if (!lower) return null;
      if (TRANSLATION_VOCAB[lower]) return TRANSLATION_VOCAB[lower];
      const tries = [];
      if (lower.endsWith("'s")) tries.push(lower.slice(0, -2));
      if (lower.endsWith('s') && !lower.endsWith('ss') && !lower.endsWith('us') && !lower.endsWith('is')) tries.push(lower.slice(0, -1));
      if (lower.endsWith('es')) tries.push(lower.slice(0, -2));
      if (lower.endsWith('ies')) tries.push(lower.slice(0, -3) + 'y');
      if (lower.endsWith('ied')) tries.push(lower.slice(0, -3) + 'y');
      if (lower.endsWith('ed')) { tries.push(lower.slice(0, -2)); tries.push(lower.slice(0, -1)); }
      if (lower.endsWith('ing')) {
        const b = lower.slice(0, -3);
        tries.push(b); tries.push(b + 'e');
        if (b.length >= 2 && b[b.length - 1] === b[b.length - 2]) tries.push(b.slice(0, -1));
      }
      for (const t of tries) { if (t && TRANSLATION_VOCAB[t]) return TRANSLATION_VOCAB[t]; }
      return null;
    }

    function translateTextToAr(text) {
      if (!text || typeof text !== 'string') return '';
      let clean = text.trim();

      // Check if text exists in paired stages guide sentences
      const cleanLower = clean.toLowerCase();
      if (typeof STAGES !== 'undefined') {
        for (const st of STAGES) {
          if (st.guideHtmlEn && st.guideHtml && st.guideHtmlEn.toLowerCase().includes(cleanLower)) {
            const regex = new RegExp('<(?:li|h4|h3|p)[^>]*>([\\s\\S]*?)<\\/(?:li|h4|h3|p)>', 'gi');
            const enMatches = [...st.guideHtmlEn.matchAll(regex)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
            const arMatches = [...st.guideHtml.matchAll(regex)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
            for (let i = 0; i < Math.min(enMatches.length, arMatches.length); i++) {
              if (enMatches[i].toLowerCase() === cleanLower || enMatches[i].toLowerCase().includes(cleanLower)) {
                return arMatches[i];
              }
            }
          }
        }
      }

      // Try direct phrase matches
      for (const p of TRANSLATION_PHRASES) {
        clean = clean.replace(p.en, p.ar);
      }

      // Word tokenization
      const tokens = clean.split(/(\s+|[.,;!?()[\]{}":_+\-*\/=<>])/);
      const translated = tokens.map(t => {
        const lower = t.toLowerCase();
        const stemmed = lookupVocabStem(lower);
        if (stemmed) return stemmed;
        if (typeof TECH_GLOSSARY !== 'undefined' && TECH_GLOSSARY[lower]) return TECH_GLOSSARY[lower].ar;
        return t;
      });

      return translated.join('');
    }

    function showGlossaryPopover(input, clientX, clientY, enclosingSentence) {
      const popover = document.getElementById('glossaryPopover');
      if (!popover) return;
      if (!input || typeof input !== 'string') return;

      const raw = input.trim();
      if (!raw) return;

      const isMultiWord = raw.includes(' ') || raw.length > 25;
      
      const termEl = document.getElementById('popoverEn');
      const arEl = document.getElementById('popoverAr');
      const typeEl = document.getElementById('popoverType');
      const defEl = document.getElementById('popoverDef');
      const exEl = document.getElementById('popoverExample');
      const sentBox = document.getElementById('popoverSentenceBox');
      const sentEn = document.getElementById('popoverSentenceEn');
      const sentAr = document.getElementById('popoverSentenceAr');
      const keyTermsBox = document.getElementById('popoverKeyTermsBox');
      const keyTermsChips = document.getElementById('popoverKeyTermsChips');

      currentPopoverTerm = raw;
      currentPopoverSentence = enclosingSentence || (isMultiWord ? raw : '');

      if (isMultiWord) {
        // Translation for full sentence / phrase
        termEl.textContent = raw.length > 50 ? raw.slice(0, 47) + '...' : raw;
        termEl.title = raw;
        const translated = translateTextToAr(raw);
        arEl.textContent = translated;
        typeEl.textContent = '📝 ترجمة جملة / عبارة كاملة';
        defEl.textContent = raw;
        if (exEl) exEl.style.display = 'none';
        if (sentBox) sentBox.style.display = 'none';

        // Extract key technical terms from this sentence
        const foundTerms = [];
        const words = raw.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
        words.forEach(w => {
          if (typeof TECH_GLOSSARY !== 'undefined' && TECH_GLOSSARY[w] && !foundTerms.find(t => t.key === w)) {
            foundTerms.push({ key: w, ...TECH_GLOSSARY[w] });
          }
        });

        if (keyTermsBox && keyTermsChips) {
          if (foundTerms.length > 0) {
            keyTermsBox.style.display = 'block';
            keyTermsChips.innerHTML = foundTerms.map(t => `
              <button type="button" class="btn btn-outline btn-xs" style="padding:2px 8px;font-size:0.75rem;" onclick="showGlossaryPopover('${t.key}', ${clientX}, ${clientY})">
                ${t.term || t.key}: ${t.ar}
              </button>
            `).join('');
          } else {
            keyTermsBox.style.display = 'none';
          }
        }
      } else {
        // Single word lookup
        const data = lookupGlossary(raw);
        const termName = data ? (data.term || raw) : raw;
        termEl.textContent = termName;
        termEl.title = termName;
        const wordTr = data ? data.ar : translateTextToAr(raw);
        const isMiss = !data && (!wordTr || wordTr.trim().toLowerCase() === raw.trim().toLowerCase());
        arEl.textContent = isMiss ? 'لا توجد ترجمة محفوظة لهذه الكلمة' : wordTr;
        typeEl.textContent = (data && data.type) ? data.type : (isMiss ? '❌ كلمة غير موجودة في القاموس' : 'مصطلح / كلمة');
        defEl.textContent = (data && data.def) ? data.def : (isMiss ? 'جرّب تحديد جملة كاملة لترجمتها، أو اضغط على كلمة أخرى.' : (translateTextToAr(raw) || 'انقر على الجملة أو حدد النص بالكامل لترجمته فوراً.'));
        
        if (exEl) {
          if (data && data.example) {
            exEl.style.display = 'block';
            exEl.textContent = '💡 ' + data.example;
          } else {
            exEl.style.display = 'none';
          }
        }

        if (keyTermsBox) keyTermsBox.style.display = 'none';

        // If an enclosing sentence is available, show the sentence translation box!
        if (sentBox && sentEn && sentAr && enclosingSentence && enclosingSentence.trim() && enclosingSentence.trim().toLowerCase() !== raw.toLowerCase()) {
          sentBox.style.display = 'block';
          sentEn.textContent = enclosingSentence.trim();
          sentAr.textContent = translateTextToAr(enclosingSentence.trim());
        } else if (sentBox) {
          sentBox.style.display = 'none';
        }
      }

      // Position popover safely within viewport
      popover.classList.add('visible');
      const width = popover.offsetWidth || 340;
      const height = popover.offsetHeight || 220;
      
      let left = clientX - width / 2;
      let top = clientY + 16;

      if (left < 10) left = 10;
      if (left + width > window.innerWidth - 10) left = window.innerWidth - width - 10;
      if (top + height > window.innerHeight - 10) top = clientY - height - 16;
      if (top < 10) top = 10;

      popover.style.left = left + 'px';
      popover.style.top = top + 'px';
    }

    function hideGlossaryPopover() {
      const popover = document.getElementById('glossaryPopover');
      if (popover) popover.classList.remove('visible');
    }

    function speakGlossaryTerm() {
      if (!currentPopoverTerm || !window.speechSynthesis) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(currentPopoverTerm);
        utter.lang = 'en-US';
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        console.warn('Speech synthesis error:', e);
      }
    }

    function speakGlossarySentence() {
      if (!currentPopoverSentence || !window.speechSynthesis) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(currentPopoverSentence);
        utter.lang = 'en-US';
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        console.warn('Speech synthesis error:', e);
      }
    }

    function searchGlossaryFromInput() {
      const input = document.getElementById('glossarySearchInput');
      if (!input || !input.value.trim()) return;
      const text = input.value.trim();
      const rect = input.getBoundingClientRect();
      showGlossaryPopover(text, rect.left + rect.width / 2, rect.top - 50);
      input.value = '';
    }

    function decorateHtmlWithGlossary(html) {
      if (!html || typeof html !== 'string') return '';
      return html.replace(/(<[^>]+>)|(\b[a-zA-Z]{3,}\b)/g, (match, tag, word) => {
        if (tag) return tag;
        const clean = word.toLowerCase();
        if (TECH_GLOSSARY[clean] || lookupGlossary(clean)) {
          return '<span class="glossary-word" data-term="' + clean + '">' + word + '</span>';
        }
        return word;
      });
    }

    function extractSentenceAndWord(e) {
      let word = '';
      let sentence = '';

      // 1. Check selection first
      const sel = window.getSelection ? window.getSelection().toString().trim() : '';
      if (sel.length >= 2) {
        return { word: sel.includes(' ') ? '' : sel, sentence: sel };
      }

      // 2. Try caret range from point
      let textNode = null;
      let offset = 0;
      if (document.caretRangeFromPoint) {
        const range = document.caretRangeFromPoint(e.clientX, e.clientY);
        if (range) { textNode = range.startContainer; offset = range.startOffset; }
      } else if (document.caretPositionFromPoint) {
        const pos = document.caretPositionFromPoint(e.clientX, e.clientY);
        if (pos) { textNode = pos.offsetNode; offset = pos.offset; }
      }

      const target = e.target;
      let fullText = (textNode && textNode.nodeType === 3) ? textNode.textContent : (target ? (target.innerText || target.textContent || '') : '');
      if (!fullText) return { word: '', sentence: '' };

      // Extract clicked word
      if (textNode && textNode.nodeType === 3) {
        const isChar = ch => /[a-zA-Z0-9_\-\u0600-\u06FF]/.test(ch);
        if (offset < fullText.length && isChar(fullText[offset])) {
          let wStart = offset, wEnd = offset;
          while (wStart > 0 && isChar(fullText[wStart - 1])) wStart--;
          while (wEnd < fullText.length && isChar(fullText[wEnd])) wEnd++;
          word = fullText.slice(wStart, wEnd).trim();
        }
      }

      // Extract enclosing sentence from container
      const containerEl = target.closest('li, p, h4, h3, .diag-item, div') || target;
      const containerText = (containerEl ? (containerEl.innerText || containerEl.textContent || '') : fullText).trim();
      const sentences = containerText.split(/(?<=[.!?؟\n])\s+/);
      if (word && sentences.length > 1) {
        sentence = sentences.find(s => s.toLowerCase().includes(word.toLowerCase())) || containerText;
      } else {
        sentence = containerText;
      }

      return { word, sentence: sentence.trim() };
    }

    // Global Click Handler for Clickable Words & Sentences
    document.addEventListener('click', function(e) {
      const popover = document.getElementById('glossaryPopover');
      if (popover && popover.contains(e.target)) {
        return; // Click inside popover
      }

      // Don't intercept UI controls
      if (e.target.closest('button, input, select, textarea, .nav-btn, .btn, .stage-filter-btn, .choice-btn, .switch-box, .switch-key, .hex-key, .diff-btn, #btnThemeToggle, #btnLangToggle')) {
        return;
      }

      // 1. Check if user selected text
      const sel = window.getSelection ? window.getSelection().toString().trim() : '';
      if (sel.length >= 2) {
        showGlossaryPopover(sel, e.clientX, e.clientY);
        return;
      }

      // 2. Check if clicked element has data-term or .glossary-word
      const targetTermEl = e.target.closest('[data-term], .glossary-word, .vocab-term');
      const clickedWord = targetTermEl ? (targetTermEl.getAttribute('data-term') || targetTermEl.textContent.trim()) : '';

      // 3. Extract word and enclosing sentence
      const extracted = extractSentenceAndWord(e);
      const wordToUse = clickedWord || extracted.word;
      const sentenceToUse = extracted.sentence;

      // Check if clicked in any readable text element
      const isReadableArea = e.target.closest(
        '#guideModalBody, .guide-section, .guide-card, .feedback-steps, #calcResultContainer, .solution-steps, .lecture-card, .stage-card, .sheet-card, #qPrompt, .q-prompt, .feedback-box, #arenaContainer, #feedbackArea, .arena, p, li, h3, h4, .diag-item'
      );

      if (isReadableArea && (wordToUse || sentenceToUse)) {
        e.preventDefault();
        const mainInput = wordToUse || sentenceToUse;
        showGlossaryPopover(mainInput, e.clientX, e.clientY, sentenceToUse);
        return;
      }

      // Clicking outside closes popover
      hideGlossaryPopover();
    });

    // Text selection listener (drag-to-highlight any word, phrase, or sentence)
    document.addEventListener('mouseup', function(e) {
      const popover = document.getElementById('glossaryPopover');
      if (popover && popover.contains(e.target)) return;
      if (e.target.closest('button, input, select, textarea, .btn')) return;

      const sel = window.getSelection ? window.getSelection().toString().trim() : '';
      if (sel.length >= 3 && currentLang === 'en') {
        showGlossaryPopover(sel, e.clientX, e.clientY);
      }
    });

    // Expose helpers safely
    window.toggleTheme = toggleTheme;
    window.setTheme = setTheme;
    window.toggleLanguage = toggleLanguage;
    window.setLanguage = setLanguage;
    window.showGlossaryPopover = showGlossaryPopover;
    window.hideGlossaryPopover = hideGlossaryPopover;
    window.speakGlossaryTerm = speakGlossaryTerm;
    window.speakGlossarySentence = speakGlossarySentence;
    window.searchGlossaryFromInput = searchGlossaryFromInput;
    window.translateTextToAr = translateTextToAr;

    // Expose inline onclick handlers safely
    window.startStageSession = startStageSession;
    window.startMistakeSession = startMistakeSession;
    window.startSheetSectionSession = startSheetSectionSession;
    window.startFullSheetSession = startFullSheetSession;
    window.startRandomSheetSession = startRandomSheetSession;
    window.openGuide = openGuide;
    window.showView = showView;

    // Init with Language and Theme Preferences
    setTheme(currentTheme);
    setLanguage(currentLang);
    showView('stages');
