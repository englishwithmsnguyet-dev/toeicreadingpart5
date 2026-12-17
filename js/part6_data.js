// TOEIC READING PART 06 - Knowledge Topics & ETS 2024 Practice Data (Tests 01-10)
const toeicPart6Data = {
  "overview": {
    "sub": "PART 06 • TEXT COMPLETION",
    "title": "TỔNG QUAN TOEIC PART 06",
    "html": "\n      <div class=\"slide-callout\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-circle-info\"></i> Cấu trúc chuẩn IIG Việt Nam / ETS (Format hiện hành)</span>\n        <div style=\"margin-top: 8px; font-size: 1.05rem; line-height: 1.8;\">\n          <strong>Part 6 (Text Completion – Hoàn thành đoạn văn)</strong> gồm <strong>16 câu hỏi</strong> (từ câu <strong>131 đến 146</strong>), chia thành <strong>4 đoạn văn ngắn</strong> (mỗi đoạn có 4 chỗ trống). Đây là cầu nối giữa câu đơn (Part 5) và bài đọc dài (Part 7): ngoài ngữ pháp – từ vựng, thí sinh phải bám <strong>ngữ cảnh xuyên câu</strong> và xử lý <strong>4 câu điền nguyên câu hoàn chỉnh</strong>.\n        </div>\n      </div>\n\n      <div class=\"welcome-stats\" style=\"margin: 22px 0;\">\n        <div class=\"stat-card\"><div class=\"stat-value\">16</div><div class=\"stat-label\">Câu hỏi (131–146)</div></div>\n        <div class=\"stat-card\"><div class=\"stat-value\">4 × 4</div><div class=\"stat-label\">4 đoạn × 4 chỗ trống</div></div>\n        <div class=\"stat-card\"><div class=\"stat-value\">7–8'</div><div class=\"stat-label\">Thời gian mục tiêu</div></div>\n      </div>\n\n      <div class=\"slide-callout callout-purple\" style=\"margin-top: 16px;\">\n        <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-layer-group\"></i> 4 Dạng câu hỏi cốt lõi trong 16 câu Part 6</span>\n        <div class=\"verb-pattern-grid\" style=\"margin-top: 12px;\">\n          <div class=\"verb-pattern-item\">\n            <div class=\"verb-phrase\"><span class=\"hl-core\">1. Ngữ pháp & Từ loại (~4–5 câu)</span></div>\n            <div class=\"verb-meaning\">Xử lý nhanh 10–15s giống Part 5</div>\n          </div>\n          <div class=\"verb-pattern-item theme-purple\">\n            <div class=\"verb-phrase\"><span class=\"hl-core-purple\">2. Thì & Mốc thời gian chéo (~2–3 câu)</span></div>\n            <div class=\"verb-meaning\">Soi mốc thời gian ở câu trước / sau</div>\n          </div>\n          <div class=\"verb-pattern-item theme-orange\">\n            <div class=\"verb-phrase\"><span class=\"hl-vocab\">3. Từ vựng, Collocations & Từ nối (~5–6 câu)</span></div>\n            <div class=\"verb-meaning\">Dựa ngữ cảnh, sắc thái & logic đoạn</div>\n          </div>\n          <div class=\"verb-pattern-item theme-pink\">\n            <div class=\"verb-phrase\"><span class=\"hl-core-pink\">4. Điền câu hoàn chỉnh (Đúng 4 câu)</span></div>\n            <div class=\"verb-meaning\">1 câu/đoạn • Bắt mạch liên kết câu</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"slide-callout callout-gold\" style=\"margin-top: 16px;\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-file-lines\"></i> 7 Dạng văn bản công sở hay gặp nhất</span>\n        <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-envelope-open-text\"></i> Letters (Thư tín)</span>\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-at\"></i> E-mails (Thư điện tử)</span>\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-note-sticky\"></i> Memos (Thông báo nội bộ)</span>\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-bullhorn\"></i> Notices / Announcements</span>\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-rectangle-ad\"></i> Ads (Quảng cáo)</span>\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-list-check\"></i> Instructions (Hướng dẫn)</span>\n          <span class=\"pos-tag\"><i class=\"fa-solid fa-newspaper\"></i> Articles (Bài báo)</span>\n        </div>\n      </div>\n\n      <div class=\"slide-callout callout-green\" style=\"margin-top: 16px;\">\n        <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-bolt\"></i> Quy trình 3 bước làm Part 6 chuẩn phòng thi</span>\n        <div style=\"margin-top: 8px; line-height: 1.85;\">\n          <strong>Bước 1 (5 giây):</strong> Đọc tiêu đề / dòng <code>To – From – Subject</code> để biết ngay loại văn bản & chủ đề chính.<br>\n          <strong>Bước 2 (Câu dễ làm trước):</strong> Xử lý nhanh 3 câu điền từ (Từ loại, Ngữ pháp, Thì, Từ vựng/Từ nối) của đoạn trước.<br>\n          <strong>Bước 3 (Chốt câu điền cả câu):</strong> Khi đã hiểu sơ ý cả đoạn từ Bước 2, đọc kỹ <strong>câu liền trước & liền sau</strong> chỗ trống, bắt đại từ (<code>it, they, this, these</code>) và mạch logic để chọn đáp án đúng trong 20–30 giây.\n        </div>\n      </div>\n\n      <div style=\"margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap;\">\n        <button class=\"btn btn-primary\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;1&quot;]').click()\"><i class=\"fa-solid fa-book-open\"></i> HỌC CHUYÊN ĐỀ 01</button>\n        <button class=\"btn btn-secondary\" onclick=\"document.querySelector('.part6-test-item[data-p6-test=&quot;1&quot;]').click()\"><i class=\"fa-solid fa-file-signature\"></i> LÀM ĐỀ MẪU ETS 2024 – TEST 01</button>\n      </div>\n    "
  },
  "topics": [
    {
      "id": 1,
      "title": "7 DẠNG VĂN BẢN & KỸ NĂNG ĐỌC LƯỚT (SKIMMING)",
      "slides": [
        {
          "slide_index": 1,
          "title": "CHUYÊN ĐỀ 01: DẠNG VĂN BẢN & KỸ NĂNG SKIMMING",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 12px; padding: 20px 16px;\">\n            <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 16px;\">\n              <i class=\"fa-solid fa-magnifying-glass-chart\"></i>\n            </div>\n            <h2 class=\"hl-cyan\" style=\"font-size: 2rem; font-family: var(--font-heading); margin-bottom: 12px;\">7 DẠNG VĂN BẢN & ĐỌC LƯỚT</h2>\n            <p style=\"font-size: 1.08rem; color: var(--text-secondary); max-width: 640px; margin: 0 auto 20px auto; line-height: 1.75; text-align: center !important;\">\n              Trong Part 6, nhận diện nhanh loại văn bản và đọc lướt (Skimming) trong 5 giây đầu giúp bạn nắm ngay ngữ cảnh, văn phong (trang trọng hay nội bộ) và tránh dịch lan man tốn thời gian.\n            </p>\n            <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n              <span class=\"pos-tag\"><i class=\"fa-solid fa-folder-open\"></i> 7 Dạng bài chuẩn ETS</span>\n              <span class=\"pos-tag tag-gold\"><i class=\"fa-solid fa-stopwatch\"></i> Kỹ thuật đọc lướt 5 giây</span>\n              <span class=\"pos-tag\"><i class=\"fa-solid fa-bullseye\"></i> Định vị từ khóa ngữ cảnh</span>\n            </div>\n          </div>"
        },
        {
          "slide_index": 2,
          "title": "I. 7 DẠNG VĂN BẢN THƯỜNG GẶP TRONG PART 6",
          "is_html": true,
          "html_content": "<div class=\"suffix-header-badge\"><i class=\"fa-solid fa-file-lines\" style=\"margin-right: 6px;\"></i> Phân loại văn bản & Văn phong đặc trưng (Collins & ETS)</div>\n          <div class=\"suffix-grid\">\n            <div class=\"suffix-card\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">1. Letters (Thư tín)</span><span class=\"suffix-ipa\">Trang trọng</span></div>\n              <div class=\"suffix-meaning\">Giao dịch chính thức bên ngoài công ty: gửi khách hàng, đối tác, nhà cung cấp (thường có ngày tháng, địa chỉ, Dear..., Sincerely).</div>\n            </div>\n            <div class=\"suffix-card\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">2. E-mails (Thư điện tử)</span><span class=\"suffix-ipa\">Nhanh / Linh hoạt</span></div>\n              <div class=\"suffix-meaning\">Trao đổi giữa nhân viên hoặc với khách hàng; luôn đọc dòng <code>To / From / Subject / Date</code> đầu tiên để bắt chủ đề.</div>\n            </div>\n            <div class=\"suffix-card\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">3. Memos (Nội bộ)</span><span class=\"suffix-ipa\">Gửi tập thể</span></div>\n              <div class=\"suffix-meaning\">Thông báo chính sách mới, thay đổi lịch trình, đóng cửa văn phòng gửi toàn bộ nhân viên trong công ty.</div>\n            </div>\n            <div class=\"suffix-card card-gold\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">4. Ads (Quảng cáo)</span><span class=\"suffix-ipa\">Thuyết phục</span></div>\n              <div class=\"suffix-meaning\">Giới thiệu sản phẩm, ưu đãi, tính năng nổi bật; thường kết thúc bằng lời kêu gọi hành động (Call to Action).</div>\n            </div>\n            <div class=\"suffix-card card-gold\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">5. Instructions (Hướng dẫn)</span><span class=\"suffix-ipa\">Trình tự bước</span></div>\n              <div class=\"suffix-meaning\">Chỉ dẫn cách dùng sản phẩm, quy trình đổi trả hàng, đăng ký tài khoản; hay dùng câu mệnh lệnh (<code>V0</code>) và từ nối trình tự.</div>\n            </div>\n            <div class=\"suffix-card card-green\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">6. Articles & 7. Notices</span><span class=\"suffix-ipa\">Tin tức / Sự kiện</span></div>\n              <div class=\"suffix-meaning\"><strong>Articles:</strong> tin kinh doanh, nghiên cứu. <strong>Notices / Announcements:</strong> thông báo sự kiện, hội thảo sắp diễn ra.</div>\n            </div>\n          </div>"
        },
        {
          "slide_index": 3,
          "title": "II. KỸ THUẬT ĐỌC LƯỚT (SKIMMING) TRONG 5 GIÂY",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-eye\"></i> NÊN NHÌN GÌ KHI ĐỌC LƯỚT?</span>\n            <ul style=\"margin-top: 10px;\">\n              <li><strong>Tiêu đề & Thông tin đầu thư</strong> (<code>Subject</code>, <code>Date</code>, tên công ty, chức danh người gửi) ➔ xác định ngay mục đích & người nhận.</li>\n              <li><strong>Tên riêng, con số & ngày tháng</strong> (ví dụ: <em>June 7, last Tuesday, July 4</em>) ➔ xác định mốc thời gian để chia thì chính xác.</li>\n              <li><strong>Từ nối chuyển ý</strong> (<code>However, Therefore, As, Instead...</code>) ➔ thấy ngay cấu trúc logic của đoạn văn.</li>\n            </ul>\n          </div>\n          <div class=\"slide-callout callout-red\" style=\"margin-top: 14px;\">\n            <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-ban\"></i> KHÔNG NÊN LÀM GÌ?</span>\n            <div style=\"margin-top: 8px; line-height: 1.75;\">\n              • <strong>Không dịch từng chữ</strong> các mạo từ (<code>a, an, the</code>) hay tính từ mô tả phụ khi mới lướt.<br>\n              • <strong>Không dừng lại quá lâu ở từ lạ chuyên ngành</strong> (ví dụ: <em>Phillips-head screwdrivers, QC</em>) — hãy đoán nghĩa qua ngữ cảnh xung quanh (<em>returning damaged tools, improving shipping department</em>).\n            </div>\n          </div>"
        },
        {
          "slide_index": 4,
          "title": "VÍ DỤ THỰC HÀNH (TRÍCH COLLINS TR. 139)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <div style=\"margin-bottom: 8px;\"><span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-envelope-open-text\"></i> Ngữ cảnh thư khiếu nại gửi nhà cung cấp (Tool Right Products)</span></div>\n            <div style=\"font-size: 0.98rem; color: var(--text-secondary); line-height: 1.65;\">\n              <em>\"I am writing to ask that you send replacement products as soon as possible for the 22 missing hammers and 17 damaged screwdrivers...\"</em><br>\n              <strong>Câu cần điền:</strong>\n            </div>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              I trust that you will send the replacements before Friday of this week, as we need to <span class=\"blank-space\">_ _ _ _</span> merchandise for an upcoming sales event scheduled for the July 4 holiday week.\n            </div>\n          </div>",
          "options": {
            "A": "refuse",
            "B": "restock",
            "C": "record",
            "D": "reward"
          },
          "correct_answer": "B",
          "explanation_html": "Đọc lướt ngữ cảnh: cửa hàng (<em>Hill Brothers Hardware</em>) đang bị thiếu hàng do lô hàng lỗi và chuẩn bị có đợt khuyến mãi lớn (<em>upcoming sales event</em>) ➔ họ cần <strong>bổ sung lại hàng hóa vào kho</strong> ➔ chọn <strong class=\"hl-green\">B. restock</strong> (nhập thêm hàng).<br>• Loại A (từ chối), C (ghi chép), D (thưởng)."
        }
      ],
      "questions": [
        {
          "question": "In a company memo announcing a new parking policy, which sentence is MOST likely to appear as the opening line?",
          "options": {
            "A": "Please remember to bring your personal passport to the airport.",
            "B": "Starting Monday, all staff vehicles must display an updated parking permit.",
            "C": "Our retail store is offering a 50% discount on summer apparel.",
            "D": "Thank you for dining with us at Lakeside Bistro last evening."
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Loại văn bản là <strong>Memo nội bộ về chính sách đỗ xe (parking policy)</strong> → câu mở đầu phải thông báo quy định đỗ xe mới cho nhân viên (<code>staff vehicles</code>, <code>parking permit</code>).<br>- Các đáp án A (hộ chiếu/sân bay), C (quảng cáo giảm giá), D (nhà hàng) đều lệch hẳn loại văn bản."
        },
        {
          "question": "When skimming a Part 6 email before answering questions, which element gives you the fastest clue about the main topic?",
          "options": {
            "A": "The Subject line and opening sentence",
            "B": "Every adjective in the second paragraph",
            "C": "The sender's street postal code",
            "D": "All prepositions in the closing line"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Với <strong>E-mail</strong>, dòng tiêu đề (<code>Subject line</code>) và câu mở đầu luôn tóm tắt ngay mục đích chính của bức thư chỉ trong 3–5 giây đọc lướt."
        },
        {
          "question": "Read the excerpt from a product instruction guide: 'First, remove the protective film. Next, ______ the battery pack until it clicks securely into place.'",
          "options": {
            "A": "inserted",
            "B": "inserting",
            "C": "insertion",
            "D": "insert"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. insert</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Dạng văn bản là <strong>Instructions (Hướng dẫn các bước)</strong> với dấu hiệu <code>First, remove... Next, ______</code> → sử dụng <strong>câu mệnh lệnh động từ nguyên mẫu (V0)</strong> song hành với <code>remove</code> → chọn <strong class=\"hl-vocab\">insert</strong> (lắp vào)."
        },
        {
          "question": "Read the excerpt from a notice: 'The downtown library will close early at 4:00 P.M. this Thursday for scheduled system ______. Regular hours will resume on Friday.'",
          "options": {
            "A": "vacation",
            "B": "applause",
            "C": "maintenance",
            "D": "souvenirs"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. maintenance</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Văn bản là <strong>Notice (Thông báo đóng cửa sớm)</strong> kết hợp cụm từ quen thuộc <code>scheduled system maintenance</code> (bảo trì hệ thống theo lịch trình) → chọn <strong class=\"hl-vocab\">maintenance</strong>."
        }
      ]
    },
    {
      "id": 2,
      "title": "CHIA THÌ & DẤU HIỆU THỜI GIAN XUYÊN CÂU",
      "slides": [
        {
          "slide_index": 1,
          "title": "CHUYÊN ĐỀ 02: BẪY MỐC THỜI GIAN XUYÊN CÂU",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 12px; padding: 20px 16px;\">\n            <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 16px;\">\n              <i class=\"fa-solid fa-clock-rotate-left\"></i>\n            </div>\n            <h2 class=\"hl-cyan\" style=\"font-size: 2rem; font-family: var(--font-heading); margin-bottom: 12px;\">DẤU HIỆU THỜI GIAN XUYÊN CÂU</h2>\n            <p style=\"font-size: 1.08rem; color: var(--text-secondary); max-width: 640px; margin: 0 auto 20px auto; line-height: 1.75; text-align: center !important;\">\n              Khác với Part 5 (dấu hiệu thì nằm ngay trong câu), ở <strong>Part 6 ETS 2024–2026</strong>, dấu hiệu thời gian thường nằm ở <strong>câu liền trước, câu liền sau</strong> hoặc <strong>dòng ngày gửi (Date)</strong> của email/thư!\n            </p>\n            <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n              <span class=\"pos-tag\">Quá khứ (Past)</span>\n              <span class=\"pos-tag tag-gold\">Hiện tại / Quy định (Present)</span>\n              <span class=\"pos-tag\">Tương lai / Lịch trình (Future)</span>\n            </div>\n          </div>"
        },
        {
          "slide_index": 2,
          "title": "I. 3 NHÓM DẤU HIỆU THỜI GIAN CỐT LÕI (COLLINS TR. 143)",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-3\">\n            <div class=\"tense-card\">\n              <div class=\"tense-header\"><span class=\"tense-name\"><i class=\"fa-solid fa-backward\" style=\"color: var(--color-cyan);\"></i> QUÁ KHỨ (Past)</span></div>\n              <div class=\"tense-formula\">V-ed / V2 • was / were</div>\n              <div style=\"font-size: 0.94rem; line-height: 1.7; margin-top: 4px;\">\n                • <code>yesterday</code>, <code>before</code><br>\n                • <code>last week / month / year</code><br>\n                • <code>... days / months ago</code><br>\n                • Động từ câu trước đang chia <strong>V-ed</strong>\n              </div>\n            </div>\n            <div class=\"tense-card tense-gold\">\n              <div class=\"tense-header\"><span class=\"tense-name\"><i class=\"fa-solid fa-repeat\" style=\"color: var(--color-gold);\"></i> HIỆN TẠI / QUY ĐỊNH</span></div>\n              <div class=\"tense-formula\">V0 / V-s(es) • is / are</div>\n              <div style=\"font-size: 0.94rem; line-height: 1.7; margin-top: 4px;\">\n                • <code>currently</code>, <code>always</code><br>\n                • <code>every day / month</code><br>\n                • <code>all of the time</code><br>\n                • Mô tả chính sách, sự thật, dịch vụ tiêu chuẩn (<em>come standard...</em>)\n              </div>\n            </div>\n            <div class=\"tense-card tense-green\">\n              <div class=\"tense-header\"><span class=\"tense-name\"><i class=\"fa-solid fa-forward\" style=\"color: var(--color-success);\"></i> TƯƠNG LAI (Future)</span></div>\n              <div class=\"tense-formula\">will + V0 • be going to V0</div>\n              <div style=\"font-size: 0.94rem; line-height: 1.7; margin-top: 4px;\">\n                • <code>tomorrow</code>, <code>tonight</code><br>\n                • <code>next week / pay period</code><br>\n                • <code>upcoming</code>, <code>soon</code><br>\n                • So sánh <strong>ngày gửi thư (Date)</strong> với ngày diễn ra sự kiện!\n              </div>\n            </div>\n          </div>"
        },
        {
          "slide_index": 3,
          "title": "II. BẪY ĐẶC SẢN ETS: SOI NGÀY GỬI & THÌ CÂU LÂN CẬN",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-calendar-check\"></i> Mẹo 1: Đối chiếu ngày gửi (Date) với ngày trong bài</span>\n            <div style=\"margin-top: 8px; line-height: 1.8;\">\n              Ví dụ: Email đề <code>Date: May 10</code>.<br>\n              • Sự kiện diễn ra vào <code>May 2</code> ➔ đã xảy ra ➔ chia <strong>Quá khứ đơn (V-ed)</strong>.<br>\n              • Sự kiện diễn ra vào <code>May 25</code> ➔ chưa xảy ra ➔ chia <strong>Tương lai (will V0 / is scheduled to)</strong>.\n            </div>\n          </div>\n          <div class=\"slide-callout callout-gold\" style=\"margin-top: 14px;\">\n            <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-link\"></i> Mẹo 2: Phối hợp thì với động từ câu liền kề</span>\n            <div style=\"margin-top: 8px; line-height: 1.8;\">\n              • Trong <strong>đề ETS 2024 Test 1 (Câu 146)</strong>: Câu sau viết <em>\"All these services <strong>come</strong> standard in every package\"</em> (hiện tại đơn chỉ dịch vụ tiêu chuẩn) ➔ câu trước <em>\"once the photo shoot is over, every image <strong>receives</strong> expert editing\"</em> cũng chia <strong>Hiện tại đơn</strong>!\n            </div>\n          </div>"
        },
        {
          "slide_index": 4,
          "title": "VÍ DỤ THỰC HÀNH (TRÍCH COLLINS TR. 142)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <div style=\"margin-bottom: 6px;\"><span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-clock\"></i> Nhận diện mốc thời gian tương lai</span></div>\n            <div style=\"font-size: 0.98rem; color: var(--text-secondary);\">\n              Đọc kỹ cụm chỉ thời gian ở cuối câu: <code>for the next pay period</code> (kỳ trả lương tiếp theo).\n            </div>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              I am happy to announce a department-wide bonus for all front desk employees. The extra amount <span class=\"blank-space\">_ _ _ _</span> on the paycheck for the <span class=\"hl-cyan\">next pay period</span>.\n            </div>\n          </div>",
          "options": {
            "A": "to appear",
            "B": "appeared",
            "C": "will appear",
            "D": "will have appeared"
          },
          "correct_answer": "C",
          "explanation_html": "• Câu cần động từ chính (loại A).<br>• Dấu hiệu <code>for the next pay period</code> (kỳ lương sắp tới) chỉ hành động sẽ xảy ra trong tương lai (không có mốc 'by + thời điểm tương lai' nên loại D).<br>➔ Chọn thì tương lai đơn: <strong class=\"hl-green\">C. will appear</strong>."
        }
      ],
      "questions": [
        {
          "question": "Date: April 4. We are excited to confirm that the renovation of our lobby ______ on April 18, allowing us to reopen the main entrance.",
          "options": {
            "A": "completed",
            "B": "will conclude",
            "C": "has concluded",
            "D": "was concluding"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. will conclude</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Ngày gửi thông báo là <code>April 4</code>, ngày hoàn tất là <code>April 18</code> (trong tương lai) → bắt buộc chia thì tương lai đơn <strong class=\"hl-vocab\">will conclude</strong>."
        },
        {
          "question": "Last month, our engineering division launched a redesigned mobile app. Within just two weeks, over 50,000 customers ______ the new version.",
          "options": {
            "A": "download",
            "B": "will download",
            "C": "downloaded",
            "D": "are downloading"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. downloaded</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Câu liền trước có mốc <code>Last month</code> và động từ quá khứ <code>launched</code> → sự việc trong vòng 2 tuần sau đó đã xảy ra trong quá khứ → chọn <strong class=\"hl-vocab\">downloaded</strong>."
        },
        {
          "question": "Once a customer submits an online return request, our warehouse team immediately ______ a prepaid shipping label. All return shipments are processed within 24 hours.",
          "options": {
            "A": "issues",
            "B": "issued",
            "C": "had issued",
            "D": "was issuing"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. issues</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Hai câu cùng mô tả quy trình vận hành tiêu chuẩn hiện hành (<code>submits</code>, <code>are processed</code>) → chia Hiện tại đơn với chủ ngữ số ít <code>our warehouse team</code> → chọn <strong class=\"hl-vocab\">issues</strong>."
        },
        {
          "question": "Ms. Rivera joined Apex Consulting in 2021 as a junior analyst. Since then, she ______ three major international accounts.",
          "options": {
            "A": "manages",
            "B": "managed",
            "C": "will manage",
            "D": "has managed"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has managed</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cụm dấu hiệu <code>Since then</code> (kể từ thời điểm năm 2021 được nhắc ở câu trước cho đến hiện tại) → dấu hiệu kinh điển của thì <strong>Hiện tại hoàn thành</strong> → chọn <strong class=\"hl-vocab\">has managed</strong>."
        }
      ]
    },
    {
      "id": 3,
      "title": "TỪ NỐI CHUYỂN Ý & LIÊN KẾT MẠCH VĂN (TRANSITIONS)",
      "slides": [
        {
          "slide_index": 1,
          "title": "CHUYÊN ĐỀ 03: TỪ NỐI CHUYỂN Ý (TRANSITIONS)",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 12px; padding: 20px 16px;\">\n            <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 16px;\">\n              <i class=\"fa-solid fa-diagram-project\"></i>\n            </div>\n            <h2 class=\"hl-cyan\" style=\"font-size: 2rem; font-family: var(--font-heading); margin-bottom: 12px;\">TỪ NỐI CHUYỂN Ý PART 6</h2>\n            <p style=\"font-size: 1.08rem; color: var(--text-secondary); max-width: 640px; margin: 0 auto 20px auto; line-height: 1.75; text-align: center !important;\">\n              Trong Part 6, chỗ trống đứng <strong>đầu câu ngay trước dấu phẩy</strong> (<code>______, S + V</code>) gần như chắc chắn kiểm tra <strong>Trạng từ liên kết (Transition Adverbs)</strong> nối logic giữa câu trước và câu sau.\n            </p>\n            <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n              <span class=\"pos-tag\">Nguyên nhân – Kết quả</span>\n              <span class=\"pos-tag\">Trình tự thời gian</span>\n              <span class=\"pos-tag tag-gold\">Bổ sung / Nhấn mạnh</span>\n              <span class=\"pos-tag tag-pink\">Tương phản / Điều kiện ngược</span>\n            </div>\n          </div>"
        },
        {
          "slide_index": 2,
          "title": "I. NHÓM 1 & 2: NGUYÊN NHÂN – KẾT QUẢ & TRÌNH TỰ",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-arrow-right-long\"></i> 1. Nguyên nhân – Kết quả (Cause & Effect)</span>\n            <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n              <span class=\"pos-tag\">Therefore</span>\n              <span class=\"pos-tag\">Consequently</span>\n              <span class=\"pos-tag\">Accordingly</span>\n              <span class=\"pos-tag\">Thus</span>\n              <span class=\"pos-tag\">As a result</span>\n              <span class=\"pos-tag\">For this reason</span>\n              <span class=\"pos-tag tag-gold\">Due to / Because of (+ N)</span>\n            </div>\n            <div style=\"margin-top: 10px; font-style: italic; color: var(--text-secondary);\">\n              <strong>Ví dụ:</strong> <strong>Due to</strong> the change in management, we will be closing two offices. <strong>Consequently</strong>, sales have fallen.\n            </div>\n          </div>\n          <div class=\"slide-callout callout-gold\" style=\"margin-top: 14px;\">\n            <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-list-ol\"></i> 2. Trình tự thời gian (Sequence)</span>\n            <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n              <span class=\"pos-tag\">First / Second / Next</span>\n              <span class=\"pos-tag\">Then / Afterward</span>\n              <span class=\"pos-tag\">Eventually</span>\n              <span class=\"pos-tag\">Meanwhile</span>\n              <span class=\"pos-tag tag-gold\">Prior to (+ N/V-ing)</span>\n            </div>\n            <div style=\"margin-top: 10px; font-style: italic; color: var(--text-secondary);\">\n              <strong>Ví dụ:</strong> <strong>First</strong>, be sure to turn off all the lights. <strong>Eventually</strong>, we plan to open a second office.\n            </div>\n          </div>"
        },
        {
          "slide_index": 3,
          "title": "II. NHÓM 3 & 4: BỔ SUNG / NHẤN MẠNH & TƯƠNG PHẢN",
          "is_html": true,
          "html_content": "<div class=\"slide-callout callout-green\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-plus\"></i> 3. Bổ sung / Tương đồng / Nhấn mạnh (Same Line of Thinking)</span>\n            <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n              <span class=\"pos-tag\">Additionally / In addition</span>\n              <span class=\"pos-tag\">Furthermore / Moreover</span>\n              <span class=\"pos-tag\">Similarly / Likewise</span>\n              <span class=\"pos-tag\">Indeed (Quả thực là)</span>\n              <span class=\"pos-tag\">Best of all (Tuyệt vời nhất là)</span>\n            </div>\n            <div style=\"margin-top: 10px; font-style: italic; color: var(--text-secondary);\">\n              <strong>Ví dụ:</strong> Always greet customers politely. <strong>Likewise</strong>, we expect employees to be cordial with co-workers.\n            </div>\n          </div>\n          <div class=\"slide-callout callout-red\" style=\"margin-top: 14px;\">\n            <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-arrows-left-right\"></i> 4. Tương phản / Chuyển hướng / Nếu không (Shifts the Focus)</span>\n            <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n              <span class=\"pos-tag\">However / Nevertheless</span>\n              <span class=\"pos-tag\">Even so (Dù vậy)</span>\n              <span class=\"pos-tag\">Instead (Thay vào đó)</span>\n              <span class=\"pos-tag\">Otherwise (Nếu không thì)</span>\n              <span class=\"pos-tag\">Regardless (Bất kể điều đó)</span>\n            </div>\n            <div style=\"margin-top: 10px; font-style: italic; color: var(--text-secondary);\">\n              <strong>Lưu ý bẫy ngữ pháp:</strong> <code>Although</code> là <strong>liên từ</strong> (không đứng trước dấu phẩy mở đầu 1 mệnh đề độc lập), còn <code>However / Nevertheless / Accordingly</code> là <strong>trạng từ liên kết</strong> (đứng trước dấu phẩy)!\n            </div>\n          </div>"
        },
        {
          "slide_index": 4,
          "title": "VÍ DỤ THỰC HÀNH 01 (TRÍCH COLLINS TR. 142)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <div style=\"margin-bottom: 6px;\"><span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-diagram-project\"></i> Quan hệ Nguyên nhân ➔ Kết quả</span></div>\n            <div style=\"font-size: 0.98rem; color: var(--text-secondary);\">\n              Câu trước: Tạp chí khen ngợi đội ngũ lễ tân chuyên nghiệp, lịch sự (Nguyên nhân).<br>\n              Câu sau: Khoản thưởng là lời cảm ơn của khách sạn (Kết quả).\n            </div>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              In particular, the magazine praised our front desk staff, which the writers described as \"a winning combination of helpful, professional, and courteous.\" <span class=\"blank-space\">_ _ _ _</span>, the bonus is the hotel's way of saying thank you for a job well done.\n            </div>\n          </div>",
          "options": {
            "A": "However",
            "B": "Although",
            "C": "Accordingly",
            "D": "Similarly"
          },
          "correct_answer": "C",
          "explanation_html": "• Loại B (<code>Although</code>) ngay vì không đứng một mình trước dấu phẩy.<br>• Quan hệ giữa 2 câu là <strong>Nguyên nhân (được khen ngợi) ➔ Kết quả (thưởng cảm ơn)</strong> ➔ chọn <strong class=\"hl-green\">C. Accordingly</strong> (Theo đó / Do vậy)."
        },
        {
          "slide_index": 5,
          "title": "VÍ DỤ THỰC HÀNH 02 (TRÍCH COLLINS TR. 141)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <div style=\"margin-bottom: 6px;\"><span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-arrows-left-right\"></i> Chuyển hướng tương phản giữa 2 câu</span></div>\n            <div style=\"font-size: 0.98rem; color: var(--text-secondary);\">\n              Câu trước: Nhiều khách hàng không hài lòng vì tăng giá (ý tiêu cực).<br>\n              Câu sau: Công ty vẫn là nhà sản xuất được ưa chuộng nhất khu vực (ý tích cực).\n            </div>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              Due to rising production costs, the company was forced to raise its prices. Consequently, many customers were unhappy. <span class=\"blank-space\">_ _ _ _</span>, the company remained the most popular producer of consumer appliances in the region.\n            </div>\n          </div>",
          "options": {
            "A": "Therefore",
            "B": "Equally",
            "C": "Regardless",
            "D": "For example"
          },
          "correct_answer": "C",
          "explanation_html": "Hai vế mang sắc thái đối lập (khách hàng không hài lòng ↔ công ty vẫn phổ biến nhất) ➔ chọn trạng từ chuyển hướng <strong class=\"hl-green\">C. Regardless</strong> (Dẫu vậy / Bất chấp điều đó)."
        }
      ],
      "questions": [
        {
          "question": "The bridge will be closed for structural repairs throughout July. ______, commuters are advised to use the northern bypass route.",
          "options": {
            "A": "Therefore",
            "B": "Instead",
            "C": "Although",
            "D": "Likewise"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Therefore</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Quan hệ Nguyên nhân (cầu đóng cửa sửa chữa) → Kết quả (người đi làm được khuyên đi đường vòng phía bắc) → chọn <strong class=\"hl-vocab\">Therefore</strong> (Do đó)."
        },
        {
          "question": "All participants must confirm their registration by Friday afternoon. ______, their reserved seats will be released to applicants on the waiting list.",
          "options": {
            "A": "Moreover",
            "B": "Otherwise",
            "C": "Similarly",
            "D": "Indeed"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Otherwise</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Mệnh đề trước đưa ra điều kiện bắt buộc (phải xác nhận trước chiều thứ Sáu), mệnh đề sau nêu hệ quả ngược lại nếu không làm (mất chỗ) → chọn <strong class=\"hl-vocab\">Otherwise</strong> (Nếu không thì)."
        },
        {
          "question": "Our downtown office has expanded its customer service hours. ______, the suburban branch will now remain open until 7:00 P.M. on weekdays.",
          "options": {
            "A": "However",
            "B": "Consequently",
            "C": "Similarly",
            "D": "Despite"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Similarly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Hai câu nêu hành động tương đồng nhau ở hai chi nhánh (trụ sở trung tâm mở rộng giờ làm việc; chi nhánh ngoại ô cũng mở muộn hơn) → chọn <strong class=\"hl-vocab\">Similarly</strong> (Tương tự)."
        },
        {
          "question": "The new printing machine costs slightly more than our previous model. ______, its low ink consumption will save the company thousands of dollars annually.",
          "options": {
            "A": "Next",
            "B": "Thus",
            "C": "Because of",
            "D": "Even so"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Even so</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Vế 1 nêu nhược điểm (giá cao hơn một chút), vế 2 lật ngược ưu điểm (tiết kiệm hàng nghìn đô mỗi năm) → chọn <strong class=\"hl-vocab\">Even so</strong> (Dù vậy / Tuy nhiên)."
        }
      ]
    },
    {
      "id": 4,
      "title": "BUSINESS PHRASAL VERBS & COLLOCATIONS TRỌNG TÂM",
      "slides": [
        {
          "slide_index": 1,
          "title": "CHUYÊN ĐỀ 04: PHRASAL VERBS & COLLOCATIONS CÔNG SỞ",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 12px; padding: 20px 16px;\">\n            <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 16px;\">\n              <i class=\"fa-solid fa-briefcase\"></i>\n            </div>\n            <h2 class=\"hl-cyan\" style=\"font-size: 2rem; font-family: var(--font-heading); margin-bottom: 12px;\">PHRASAL VERBS & COLLOCATIONS</h2>\n            <p style=\"font-size: 1.08rem; color: var(--text-secondary); max-width: 640px; margin: 0 auto 20px auto; line-height: 1.75; text-align: center !important;\">\n              ETS rất thích gài 4 động từ hoặc 4 cụm động từ gần nghĩa nhau — chỉ có <strong>1 cụm cố định chuẩn tiếng Anh thương mại</strong> mới đi khớp với danh từ đằng sau. Nắm bộ từ này giúp chọn đúng trong 5 giây!\n            </p>\n          </div>"
        },
        {
          "slide_index": 2,
          "title": "I. 12 CỤM ĐỘNG TỪ CÔNG SỞ HAY RA THI (COLLINS TR. 140)",
          "is_html": true,
          "html_content": "<div class=\"suffix-header-badge\"><i class=\"fa-solid fa-bolt\" style=\"margin-right: 6px;\"></i> Common Business Phrasal Verbs</div>\n          <div class=\"suffix-grid\">\n            <div class=\"suffix-card\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">apply for</span><span class=\"suffix-ipa\">(a job)</span></div><div class=\"suffix-meaning\">ứng tuyển (vào vị trí)</div></div>\n            <div class=\"suffix-card\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">bank on</span><span class=\"suffix-ipa\">(sth happening)</span></div><div class=\"suffix-meaning\">trông cậy, kỳ vọng vào</div></div>\n            <div class=\"suffix-card\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">call in sick</span><span class=\"suffix-ipa\">(v)</span></div><div class=\"suffix-meaning\">gọi điện xin nghỉ ốm</div></div>\n            <div class=\"suffix-card card-gold\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">close on</span><span class=\"suffix-ipa\">(a deal)</span></div><div class=\"suffix-meaning\">chốt, ký kết (thương vụ)</div></div>\n            <div class=\"suffix-card card-gold\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">draw on</span><span class=\"suffix-ipa\">(experience)</span></div><div class=\"suffix-meaning\">vận dụng (kinh nghiệm)</div></div>\n            <div class=\"suffix-card card-gold\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">draw up</span><span class=\"suffix-ipa\">(a contract)</span></div><div class=\"suffix-meaning\">soạn thảo (hợp đồng)</div></div>\n            <div class=\"suffix-card card-green\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">finish up</span><span class=\"suffix-ipa\">(the report)</span></div><div class=\"suffix-meaning\">hoàn tất nốt (báo cáo)</div></div>\n            <div class=\"suffix-card card-green\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">go over</span><span class=\"suffix-ipa\">(sales figures)</span></div><div class=\"suffix-meaning\">xem xét kỹ (số liệu)</div></div>\n            <div class=\"suffix-card card-green\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">look into</span><span class=\"suffix-ipa\">(a problem)</span></div><div class=\"suffix-meaning\">điều tra, xem xét (vấn đề)</div></div>\n            <div class=\"suffix-card\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">report to</span><span class=\"suffix-ipa\">(work / boss)</span></div><div class=\"suffix-meaning\">trình diện đi làm / báo cáo cấp trên</div></div>\n            <div class=\"suffix-card\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">send out</span><span class=\"suffix-ipa\">(a package)</span></div><div class=\"suffix-meaning\">gửi đi (bưu kiện / thư mời)</div></div>\n            <div class=\"suffix-card\"><div class=\"suffix-word-row\"><span class=\"suffix-word\">turn in</span><span class=\"suffix-ipa\">(the report)</span></div><div class=\"suffix-meaning\">nộp (báo cáo / hồ sơ)</div></div>\n          </div>"
        },
        {
          "slide_index": 3,
          "title": "II. 10 COLLOCATIONS THƯƠNG MẠI KINH ĐIỂN (COLLINS TR. 140)",
          "is_html": true,
          "html_content": "<div class=\"verb-pattern-grid\">\n            <div class=\"verb-pattern-item\"><div class=\"verb-phrase\"><span class=\"hl-core\">brief absence</span></div><div class=\"verb-meaning\">vắng mặt ngắn ngày</div></div>\n            <div class=\"verb-pattern-item\"><div class=\"verb-phrase\"><span class=\"hl-core\">flexible schedule</span></div><div class=\"verb-meaning\">lịch làm việc linh hoạt</div></div>\n            <div class=\"verb-pattern-item theme-orange\"><div class=\"verb-phrase\"><span class=\"hl-vocab\">glowing recommendation</span></div><div class=\"verb-meaning\">thư giới thiệu khen ngợi hết lời</div></div>\n            <div class=\"verb-pattern-item theme-orange\"><div class=\"verb-phrase\"><span class=\"hl-vocab\">grounds for termination</span></div><div class=\"verb-meaning\">căn cứ để sa thải</div></div>\n            <div class=\"verb-pattern-item\"><div class=\"verb-phrase\"><span class=\"hl-core\">heavy workload</span></div><div class=\"verb-meaning\">khối lượng công việc nặng</div></div>\n            <div class=\"verb-pattern-item\"><div class=\"verb-phrase\"><span class=\"hl-core\">leading competitor</span></div><div class=\"verb-meaning\">đối thủ cạnh tranh hàng đầu</div></div>\n            <div class=\"verb-pattern-item theme-purple\"><div class=\"verb-phrase\"><span class=\"hl-core-purple\">on-the-job training</span></div><div class=\"verb-meaning\">đào tạo thực tế tại nơi làm việc</div></div>\n            <div class=\"verb-pattern-item theme-purple\"><div class=\"verb-phrase\"><span class=\"hl-core-purple\">sales figures</span></div><div class=\"verb-meaning\">số liệu doanh thu / bán hàng</div></div>\n            <div class=\"verb-pattern-item theme-orange\"><div class=\"verb-phrase\"><span class=\"hl-vocab\">take-home pay</span></div><div class=\"verb-meaning\">lương thực nhận (sau thuế)</div></div>\n            <div class=\"verb-pattern-item theme-orange\"><div class=\"verb-phrase\"><span class=\"hl-vocab\">up for promotion</span></div><div class=\"verb-meaning\">được đề cử thăng chức</div></div>\n          </div>"
        },
        {
          "slide_index": 4,
          "title": "VÍ DỤ THỰC HÀNH 01 (TRÍCH COLLINS TR. 142)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-handshake\"></i> Cụm động từ cố định cuối Email khen thưởng</span>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              Again, thank you very much for your excellent performance, and <span class=\"blank-space\">_ _ _ _</span> the good work!\n            </div>\n          </div>",
          "options": {
            "A": "keep up",
            "B": "add up",
            "C": "catch up",
            "D": "end up"
          },
          "correct_answer": "A",
          "explanation_html": "Cụm thành ngữ công sở cố định: <code>keep up the good work!</code> (hãy tiếp tục phát huy phong độ làm việc xuất sắc này!) ➔ chọn <strong class=\"hl-green\">A. keep up</strong>."
        },
        {
          "slide_index": 5,
          "title": "VÍ DỤ THỰC HÀNH 02 (TRÍCH COLLINS TR. 140)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-briefcase\"></i> Nhận diện Business Phrasal Verb</span>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              Greg will receive a commission once we <span class=\"blank-space\">_ _ _ _</span> the deal with Weber Electronics.\n            </div>\n          </div>",
          "options": {
            "A": "look for",
            "B": "close on",
            "C": "call in",
            "D": "report to"
          },
          "correct_answer": "B",
          "explanation_html": "Cụm động từ cố định <code>close on a deal</code> = chốt/ký kết thành công thương vụ (khi chốt xong giao dịch thì Greg sẽ nhận hoa hồng) ➔ chọn <strong class=\"hl-green\">B. close on</strong>."
        }
      ],
      "questions": [
        {
          "question": "The legal department has been asked to ______ a revised partnership contract before next Wednesday's meeting.",
          "options": {
            "A": "bank on",
            "B": "call in",
            "C": "draw up",
            "D": "end up"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. draw up</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cụm động từ công sở: <code>draw up a contract</code> (soạn thảo hợp đồng) → chọn <strong class=\"hl-vocab\">draw up</strong>."
        },
        {
          "question": "After returning from a ______ due to a minor surgery, Mr. Sato resumed his duties as operations director.",
          "options": {
            "A": "sales figure",
            "B": "brief absence",
            "C": "take-home pay",
            "D": "leading competitor"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. brief absence</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Collocation chuẩn ngữ cảnh: <code>return from a brief absence</code> (trở lại sau một kỳ vắng mặt ngắn ngày) → chọn <strong class=\"hl-vocab\">brief absence</strong>."
        },
        {
          "question": "Our technical support team will immediately ______ the billing discrepancy you reported in your email.",
          "options": {
            "A": "send out",
            "B": "turn in",
            "C": "apply for",
            "D": "look into"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. look into</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cụm động từ <code>look into a problem / discrepancy</code> = điều tra, kiểm tra kỹ một sự cố/sai lệch → chọn <strong class=\"hl-vocab\">look into</strong>."
        },
        {
          "question": "Thanks to her strong leadership and consistent results, Ms. Lin is currently ______ for promotion to regional manager.",
          "options": {
            "A": "up",
            "B": "down",
            "C": "out",
            "D": "off"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. up</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Collocation cố định: <code>be up for promotion</code> (đang nằm trong danh sách xét thăng chức) → chọn <strong class=\"hl-vocab\">up</strong>."
        }
      ]
    },
    {
      "id": 5,
      "title": "TỪ VỰNG NGỮ CẢNH & SẮC THÁI TÍCH CỰC / TIÊU CỰC",
      "slides": [
        {
          "slide_index": 1,
          "title": "CHUYÊN ĐỀ 05: NGỮ CẢNH & SẮC THÁI NGHĨA",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 12px; padding: 20px 16px;\">\n            <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 16px;\">\n              <i class=\"fa-solid fa-scale-balanced\"></i>\n            </div>\n            <h2 class=\"hl-cyan\" style=\"font-size: 2rem; font-family: var(--font-heading); margin-bottom: 12px;\">TỪ VỰNG NGỮ CẢNH & SẮC THÁI</h2>\n            <p style=\"font-size: 1.08rem; color: var(--text-secondary); max-width: 640px; margin: 0 auto 20px auto; line-height: 1.75; text-align: center !important;\">\n              Khi gặp câu hỏi từ vựng mà cả 4 đáp án đều cùng từ loại (đều là Danh từ hoặc Động từ), hai kỹ thuật của <strong>Collins</strong> giúp bạn loại nhanh 2–3 đáp án sai ngay cả khi chưa dịch hết đoạn!\n            </p>\n          </div>"
        },
        {
          "slide_index": 2,
          "title": "I. KỸ THUẬT 1: TRƯỜNG TỪ VỰNG CHỦ ĐỀ (KEY CONCEPTS – TR. 142)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px;\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-tags\"></i> Xác định chủ đề bài đọc để khoanh vùng từ vựng</span>\n            <div style=\"margin-top: 6px;\">Nếu đoạn văn nói về ngành Ngân hàng, đáp án đúng thường thuộc nhóm từ vựng Ngân hàng — manh mối chủ đề đôi khi nằm ở <strong>đoạn văn khác</strong>, không chỉ trong câu chứa chỗ trống!</div>\n          </div>\n          <div class=\"suffix-grid\">\n            <div class=\"suffix-card\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">Banking (Ngân hàng)</span></div>\n              <div class=\"suffix-meaning\"><code>loan</code>, <code>checkbook</code>, <code>withdraw</code>, <code>deposit</code>, <code>balance</code>, <code>checking account</code></div>\n            </div>\n            <div class=\"suffix-card card-gold\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">Employment (Tuyển dụng)</span></div>\n              <div class=\"suffix-meaning\"><code>hiring manager</code>, <code>recruit</code>, <code>résumé</code>, <code>applicant</code>, <code>promotion</code></div>\n            </div>\n            <div class=\"suffix-card card-green\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">Marketing (Tiếp thị)</span></div>\n              <div class=\"suffix-meaning\"><code>ad campaign</code>, <code>billboard</code>, <code>target customer</code>, <code>brand awareness</code></div>\n            </div>\n            <div class=\"suffix-card\">\n              <div class=\"suffix-word-row\"><span class=\"suffix-word\">Accounting (Kế toán)</span></div>\n              <div class=\"suffix-meaning\"><code>expense</code>, <code>receipt</code>, <code>balance sheet</code>, <code>invoice</code>, <code>reimbursement</code></div>\n            </div>\n          </div>"
        },
        {
          "slide_index": 3,
          "title": "II. KỸ THUẬT 2: SẮC THÁI TÍCH CỰC (+) VS. TIÊU CỰC (–) (TR. 143)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-face-smile\"></i> Mẹo loại đáp án theo sắc thái cảm xúc</span>\n            <div style=\"margin-top: 8px; line-height: 1.8;\">\n              Nhìn các từ chỉ thái độ quanh chỗ trống (<code>pleased, proud, honored, beneficial</code> = Tích cực <strong>(+)</strong>; <code>unfortunately, regret, apologize, delay, shortage</code> = Tiêu cực <strong>(–)</strong>) để loại ngay các đáp án ngược chiều!\n            </div>\n          </div>\n          <div class=\"slide-grid-2\" style=\"margin-top: 14px;\">\n            <div class=\"slide-callout callout-green\" style=\"margin: 0;\">\n              <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-check\"></i> Sắc thái Tích cực (+)</span>\n              <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n                <span class=\"pos-tag\">preferable</span>\n                <span class=\"pos-tag\">luxurious</span>\n                <span class=\"pos-tag\">award recipient</span>\n                <span class=\"pos-tag\">earn a raise</span>\n                <span class=\"pos-tag\">on vacation</span>\n              </div>\n            </div>\n            <div class=\"slide-callout callout-red\" style=\"margin: 0;\">\n              <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-xmark\"></i> Sắc thái Tiêu cực (–)</span>\n              <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n                <span class=\"pos-tag\">too expensive</span>\n                <span class=\"pos-tag\">stuck in traffic</span>\n                <span class=\"pos-tag\">overworked</span>\n                <span class=\"pos-tag\">drowsy</span>\n                <span class=\"pos-tag\">misfortune / dispute</span>\n              </div>\n            </div>\n          </div>"
        },
        {
          "slide_index": 4,
          "title": "VÍ DỤ THỰC HÀNH 01 (TRÍCH COLLINS TR. 143)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-scale-balanced\"></i> Loại nhanh 3 đáp án tiêu cực bằng từ khóa \"pleased\" (+)</span>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              Lisa was <span class=\"hl-green\">pleased</span> about her recent <span class=\"blank-space\">_ _ _ _</span>.\n            </div>\n          </div>",
          "options": {
            "A": "misfortune",
            "B": "dispute",
            "C": "promotion",
            "D": "confusion"
          },
          "correct_answer": "C",
          "explanation_html": "Từ khóa <code>pleased</code> (hài lòng/vui mừng) mang sắc thái <strong>Tích cực (+)</strong>. Ba phương án A (vận rủi), B (tranh chấp), D (sự nhầm lẫn) đều mang nghĩa <strong>Tiêu cực (–)</strong> ➔ loại ngay ➔ chọn <strong class=\"hl-green\">C. promotion</strong> (sự thăng chức)."
        },
        {
          "slide_index": 5,
          "title": "VÍ DỤ THỰC HÀNH 02 (TRÍCH COLLINS TR. 143)",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-link\"></i> Bắt từ khóa đồng nghĩa trong câu liền trước (\"often\")</span>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.15rem; font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n              Place signs around the office reminding employees to wash their hands <span class=\"hl-cyan\">often</span>. <span class=\"blank-space\">_ _ _ _</span> hand washing prevents the spread of harmful, illness-causing germs.\n            </div>\n          </div>",
          "options": {
            "A": "Expected",
            "B": "Standard",
            "C": "Careless",
            "D": "Frequent"
          },
          "correct_answer": "D",
          "explanation_html": "Câu trước nhắc nhở nhân viên rửa tay <strong>often</strong> (thường xuyên) ➔ câu sau paraphrase trực tiếp bằng tính từ <strong class=\"hl-green\">D. Frequent</strong> (thường xuyên)!"
        }
      ],
      "questions": [
        {
          "question": "We are thrilled to report that customer feedback regarding our newly renovated flagship store has been overwhelmingly ______.",
          "options": {
            "A": "ambiguous",
            "B": "defective",
            "C": "reluctant",
            "D": "favorable"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. favorable</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Từ khóa <code>thrilled</code> (vui mừng/phấn khởi) báo hiệu sắc thái <strong>Tích cực (+)</strong> → loại các từ mang nghĩa tiêu cực (defective, reluctant, ambiguous) → chọn <strong class=\"hl-vocab\">favorable</strong> (tích cực, thuận lợi)."
        },
        {
          "question": "To ensure accurate quarterly financial reporting, all staff must attach original itemized ______ to their travel expense forms.",
          "options": {
            "A": "billboards",
            "B": "receipts",
            "C": "resumes",
            "D": "exhibits"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. receipts</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chủ đề đoạn văn là <strong>Accounting / Finance</strong> (<code>financial reporting</code>, <code>travel expense forms</code>) → chọn <strong class=\"hl-vocab\">receipts</strong> (hóa đơn/biên lai)."
        },
        {
          "question": "Regrettably, due to an unexpected supplier ______, the shipment of winter coats will be delayed by five business days.",
          "options": {
            "A": "shortage",
            "B": "celebration",
            "C": "achievement",
            "D": "convenience"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. shortage</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Từ khóa <code>Regrettably</code> (đáng tiếc) và <code>delayed</code> (trì hoãn) mang sắc thái <strong>Tiêu cực (–)</strong> → loại 3 từ tích cực B, C, D → chọn <strong class=\"hl-vocab\">shortage</strong> (sự thiếu hụt)."
        },
        {
          "question": "Preventative care involves taking proactive steps to avoid ______ before they occur in the workplace.",
          "options": {
            "A": "promotions",
            "B": "competitions",
            "C": "illnesses",
            "D": "interviews"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. illnesses</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chủ đề bài viết là <code>Preventative care</code> (chăm sóc sức khỏe phòng ngừa) → hành động phòng ngừa để tránh <strong class=\"hl-vocab\">illnesses</strong> (bệnh tật)."
        }
      ]
    },
    {
      "id": 6,
      "title": "TUYỆT CHIÊU ĐIỀN CÂU HOÀN CHỈNH (SENTENCE INSERTION)",
      "slides": [
        {
          "slide_index": 1,
          "title": "CHUYÊN ĐỀ 06: ĐIỀN CÂU HOÀN CHỈNH (SENTENCE INSERTION)",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 12px; padding: 20px 16px;\">\n            <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 16px;\">\n              <i class=\"fa-solid fa-puzzle-piece\"></i>\n            </div>\n            <h2 class=\"hl-cyan\" style=\"font-size: 2rem; font-family: var(--font-heading); margin-bottom: 12px;\">SENTENCE INSERTION</h2>\n            <p style=\"font-size: 1.08rem; color: var(--text-secondary); max-width: 650px; margin: 0 auto 20px auto; line-height: 1.75; text-align: center !important;\">\n              Mỗi đoạn Part 6 chuẩn ETS có <strong>đúng 1 câu điền cả câu hoàn chỉnh</strong> (tổng 4 câu/đề). Hãy coi đây như trò chơi <strong>xếp hình</strong>: mảnh ghép đúng phải khớp cả <strong>Keo dán ngôn ngữ</strong> lẫn <strong>Mạch logic</strong> với câu đứng ngay trước và ngay sau!\n            </p>\n            <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n              <span class=\"pos-tag\">3 Vị trí vàng</span>\n              <span class=\"pos-tag tag-gold\">4 Dấu hiệu keo dán</span>\n              <span class=\"pos-tag tag-pink\">3 Cái bẫy ETS hay cài</span>\n            </div>\n          </div>"
        },
        {
          "slide_index": 2,
          "title": "I. CHIẾN THUẬT THEO 3 VỊ TRÍ CHỖ TRỐNG (HACKERS & ETS)",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-3\">\n            <div class=\"tense-card\">\n              <div class=\"tense-header\"><span class=\"tense-name\"><i class=\"fa-solid fa-play\" style=\"color: var(--color-cyan);\"></i> 1. ĐẦU ĐOẠN</span></div>\n              <div class=\"tense-formula\">Topic / Opening Sentence</div>\n              <div style=\"font-size: 0.94rem; line-height: 1.7; margin-top: 4px;\">\n                • Giới thiệu chủ đề mới cho các câu chi tiết phía sau.<br>\n                • Hoặc chuyển tiếp tự nhiên từ câu cuối của đoạn trước.<br>\n                • <em>Hỏi:</em> \"Câu nào bao quát ý cho các câu phía sau?\"\n              </div>\n            </div>\n            <div class=\"tense-card tense-gold\">\n              <div class=\"tense-header\"><span class=\"tense-name\"><i class=\"fa-solid fa-bridge\" style=\"color: var(--color-gold);\"></i> 2. GIỮA ĐOẠN</span></div>\n              <div class=\"tense-formula\">Cầu nối logic (N-1 ↔ N+1)</div>\n              <div style=\"font-size: 0.94rem; line-height: 1.7; margin-top: 4px;\">\n                • Bắt buộc đọc kỹ cả <strong>câu liền trước</strong> và <strong>câu liền sau</strong>.<br>\n                • Thường bổ sung chi tiết (thời gian, địa điểm, lý do) hoặc bẻ hướng tương phản.\n              </div>\n            </div>\n            <div class=\"tense-card tense-green\">\n              <div class=\"tense-header\"><span class=\"tense-name\"><i class=\"fa-solid fa-flag-checkered\" style=\"color: var(--color-success);\"></i> 3. CUỐI ĐOẠN / THƯ</span></div>\n              <div class=\"tense-formula\">Kết luận / Call to Action</div>\n              <div style=\"font-size: 0.94rem; line-height: 1.7; margin-top: 4px;\">\n                • Đưa ra kết quả, tóm tắt hoặc bước hành động tiếp theo.<br>\n                • Trong Email/Quảng cáo: hay là lời mời gọi (<em>Please contact us..., Register today...</em>).\n              </div>\n            </div>\n          </div>"
        },
        {
          "slide_index": 3,
          "title": "II. 4 DẤU HIỆU \"KEO DÁN CÂU\" (COHESION CUES)",
          "is_html": true,
          "html_content": "<div class=\"verb-pattern-grid\">\n            <div class=\"verb-pattern-item\">\n              <div class=\"verb-phrase\"><span class=\"hl-core\">1. Đại từ & Từ chỉ định</span></div>\n              <div class=\"verb-meaning\"><code>this / these / it / they / such</code></div>\n            </div>\n            <div class=\"verb-pattern-item theme-orange\">\n              <div class=\"verb-phrase\"><span class=\"hl-vocab\">2. Chuỗi mạo từ a/an ➔ the</span></div>\n              <div class=\"verb-meaning\">Nhắc lần 1: <code>a workshop</code> ➔ Lần 2: <code>the workshop</code></div>\n            </div>\n            <div class=\"verb-pattern-item theme-purple\">\n              <div class=\"verb-phrase\"><span class=\"hl-core-purple\">3. Từ nối logic câu sau</span></div>\n              <div class=\"verb-meaning\">Câu sau có <code>However</code> ➔ câu điền phải ngược chiều</div>\n            </div>\n            <div class=\"verb-pattern-item\">\n              <div class=\"verb-phrase\"><span class=\"hl-core\">4. Mạch thời gian & Chủ ngữ</span></div>\n              <div class=\"verb-meaning\">Khớp thì động từ & đúng đối tượng đang nói</div>\n            </div>\n          </div>\n          <div class=\"slide-callout callout-gold\" style=\"margin-top: 14px;\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-lightbulb\"></i> Ví dụ cực sắc từ ETS 2024 Test 01 (Câu 140)</span>\n            <div style=\"margin-top: 6px; line-height: 1.75;\">\n              Câu sau chỗ trống viết: <em>\"<strong>This</strong> can be done at the information desk at any branch location.\"</em><br>\n              ➔ Đại từ <code>This</code> phải thay cho một <strong>hành động cần thực hiện</strong> trong câu điền vào ➔ khớp ngay đáp án: <em>\"<strong>Renewal must be completed</strong> at least one week before your card expires.\"</em>\n            </div>\n          </div>"
        },
        {
          "slide_index": 4,
          "title": "III. 3 CÁI BẪY KINH ĐIỂN CỦA ETS & QUY TRÌNH 4 BƯỚC",
          "is_html": true,
          "html_content": "<div class=\"slide-callout callout-red\">\n            <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-triangle-exclamation\"></i> 3 Bẫy thí sinh hay dính nhất</span>\n            <ul style=\"margin-top: 8px;\">\n              <li><strong>Bẫy 1 – Lặp từ khóa nhưng lạc mạch:</strong> Đáp án có chứa từ giống bài đọc (vd: <em>Tokyo, garden, card</em>) nhưng nói chuyện hoàn toàn khác chủ đề đang bàn.</li>\n              <li><strong>Bẫy 2 – Đại từ mồ côi:</strong> Đáp án có <code>He / She / They / This program</code> nhưng câu trước hề không nhắc tới đối tượng đó.</li>\n              <li><strong>Bẫy 3 – Đọc dịch cả đoạn ngay từ đầu:</strong> Làm chậm giờ Part 7! Luôn giải 3 câu ngắn trước, câu điền câu làm sau cùng.</li>\n            </ul>\n          </div>\n          <div class=\"slide-callout callout-green\" style=\"margin-top: 14px;\">\n            <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-list-check\"></i> Quy trình 4 bước giải nhanh (20–30 giây)</span>\n            <div style=\"margin-top: 6px; line-height: 1.8;\">\n              <strong>B1:</strong> Xác định vị trí chỗ trống (đầu / giữa / cuối đoạn).<br>\n              <strong>B2:</strong> Đọc kỹ <strong>câu liền trước (N-1)</strong> và <strong>câu liền sau (N+1)</strong>, gạch chân từ nối & đại từ.<br>\n              <strong>B3:</strong> Quét 4 đáp án, loại ngay câu lạc đề hoặc sai đại từ/thời gian.<br>\n              <strong>B4:</strong> Ghép đáp án vào đọc lướt lại 3 câu liên tiếp để kiểm tra độ mượt.\n            </div>\n          </div>"
        },
        {
          "slide_index": 5,
          "title": "VÍ DỤ THỰC HÀNH 01: BẮT MẠCH ĐOẠN GIỮA",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-puzzle-piece\"></i> Bám câu trước (\"annual company trip\") & câu sau (\"outdoor activities\")</span>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.12rem; font-weight: 700; color: var(--text-primary); line-height: 1.7;\">\n              We are pleased to announce that our <span class=\"hl-cyan\">annual company trip</span> will take place next month. <span class=\"blank-space\">_ _ _ _</span> All employees are encouraged to participate in the <span class=\"hl-cyan\">outdoor team-building activities</span>.\n            </div>\n          </div>",
          "options": {
            "A": "The accounting department is currently auditing the financial reports.",
            "B": "This year, we will be staying at a beachfront resort in Da Nang.",
            "C": "Please submit your revised budget proposal before Friday.",
            "D": "The third-floor conference room has been booked for the meeting."
          },
          "correct_answer": "B",
          "explanation_html": "Câu trước báo lịch <em>chuyến du lịch công ty hàng năm</em>, câu sau khuyến khích tham gia <em>hoạt động ngoài trời</em> ➔ <strong class=\"hl-green\">B</strong> bổ sung địa điểm khu nghỉ dưỡng ven biển, nối liền mạch cả hai câu. A, C, D đều lạc đề."
        },
        {
          "slide_index": 6,
          "title": "VÍ DỤ THỰC HÀNH 02: BẮT ĐẠI TỪ CHỈ ĐỊNH \"THESE\"",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 14px 18px;\">\n            <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-link\"></i> Soi từ khóa \"These adjustments\" ở câu liền sau</span>\n          </div>\n          <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n            <div style=\"font-size: 1.12rem; font-weight: 700; color: var(--text-primary); line-height: 1.7;\">\n              Our downtown café has recently updated its weekday operating schedule. <span class=\"blank-space\">_ _ _ _</span> <span class=\"hl-cyan\">These adjustments</span> will allow morning commuters to pick up coffee earlier on their way to work.\n            </div>\n          </div>",
          "options": {
            "A": "We will now open at 6:00 A.M. instead of 7:30 A.M. from Monday to Friday.",
            "B": "Our pastry chef won a national baking competition two years ago.",
            "C": "Customers may request a refund if an online order arrives late.",
            "D": "The café was originally established in a historic building downtown."
          },
          "correct_answer": "A",
          "explanation_html": "Câu liền sau dùng cụm <code>These adjustments</code> (những điều chỉnh này) và nhắc <code>pick up coffee earlier</code> (mua cà phê sớm hơn) ➔ câu điền vào bắt buộc phải nêu chi tiết thay đổi giờ mở cửa sớm hơn ➔ chọn <strong class=\"hl-green\">A</strong>."
        }
      ],
      "questions": [
        {
          "question": "Read the context: 'Thank you for subscribing to TechWeekly Magazine. ______ If you ever wish to update your delivery address, simply log in to your online account.'",
          "options": {
            "A": "Advertising rates will increase slightly starting next quarter.",
            "B": "Our editorial office recently hired three new graphic designers.",
            "C": "Your first print issue will arrive within ten business days.",
            "D": "The annual journalism award ceremony was held last Thursday."
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Câu trước cảm ơn khách đăng ký tạp chí; câu sau hướng dẫn cập nhật <code>delivery address</code> (địa chỉ giao hàng) → câu ở giữa nối trực tiếp việc giao số báo đầu tiên → chọn <strong>C</strong>."
        },
        {
          "question": "Read the context: 'The main elevator in Building B will undergo safety inspections this Saturday morning. ______ We apologize for any inconvenience this may cause.'",
          "options": {
            "A": "During this time, please use the east-wing stairs or the service elevator.",
            "B": "All visitors should park their vehicles in the underground garage.",
            "C": "The building won an architectural sustainability award in 2022.",
            "D": "Office supplies can be requested through the internal portal."
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Câu trước báo thang máy chính sẽ bảo trì sáng thứ Bảy; câu sau xin lỗi vì sự bất tiện → câu ở giữa đưa ra phương án thay thế (<code>During this time</code> = trong khoảng thời gian bảo trì đó) → chọn <strong>A</strong>."
        },
        {
          "question": "Read the context: 'GreenLeaf Organics is proud to introduce a new line of recyclable packaging for all its herbal teas. ______ However, retail prices for consumers will remain unchanged.'",
          "options": {
            "A": "Please store loose-leaf tea in a cool, dry cabinet.",
            "B": "Our tea farms are located in three mountainous provinces.",
            "C": "Customers can sample five new flavors at our weekend fair.",
            "D": "The transition to eco-friendly materials required significant investment."
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Câu sau bắt đầu bằng <code>However, retail prices will remain unchanged</code> (Tuy nhiên, giá bán lẻ vẫn không đổi) → câu điền trước đó phải nêu yếu tố lẽ ra có thể làm tăng giá (đầu tư chi phí lớn cho vật liệu thân thiện môi trường) → chọn <strong>D</strong>."
        },
        {
          "question": "Read the context (End of an event invitation): 'Light refreshments will be served following the keynote presentation. ______'",
          "options": {
            "A": "The keynote speaker earned his doctorate degree in 2010.",
            "B": "To reserve your seat, please reply to this email by May 12.",
            "C": "Last year's seminar focused primarily on manufacturing software.",
            "D": "Several local restaurants have recently updated their lunch menus."
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Vị trí chỗ trống là <strong>câu kết của thư mời sự kiện</strong> → cần lời kêu gọi hành động (Call to Action: đăng ký giữ chỗ trước hạn) → chọn <strong>B</strong>."
        }
      ]
    }
  ],
  "tests": [
    {
      "id": 1,
      "title": "ETS 2024 – TEST 01 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "Announcement",
          "header": "Maxley Heights Center for Horticulture",
          "bodyHtml": "\n            <p>Come to the Maxley Heights Center for Horticulture and learn how to create a beautiful, eco-friendly garden for your home or business. <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span>. We will teach you how to plant a rain garden, which is simply a shallow sunken garden <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> a special soil mix to filter pollutants from rainwater flowing from nearby roads and rooftops. These gardens can be landscaped with native plants and flowers. <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span>, rain gardens are always beneficial to the local environment. Among other things, <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span> improve drainage and protect rivers and streams.</p>\n            <p style=\"margin-top: 12px;\">To register, visit www.maxley-horticulture.org.</p>\n          ",
          "translation": "Hãy đến Trung tâm Làm vườn Maxley Heights và học cách tạo ra một khu vườn xinh đẹp, thân thiện với môi trường cho ngôi nhà hoặc doanh nghiệp của bạn. <strong>[131] Vào thứ Bảy tới lúc 4 giờ chiều, chúng tôi sẽ tổ chức một buổi hội thảo miễn phí cho công chúng.</strong> Chúng tôi sẽ hướng dẫn bạn cách trồng một khu vườn mưa, đơn giản là một khu vườn trũng nông <strong>[132] sử dụng</strong> hỗn hợp đất đặc biệt để lọc các chất ô nhiễm từ nước mưa chảy xuống từ các con đường và mái nhà gần đó. Những khu vườn này có thể được thiết kế cảnh quan bằng các loài cây và hoa bản địa. <strong>[133] Tuyệt vời nhất là</strong>, vườn mưa luôn mang lại lợi ích cho môi trường địa phương. Ngoài những lợi ích khác, <strong>[134] chúng</strong> giúp cải thiện hệ thống thoát nước và bảo vệ sông suối.<br>Để đăng ký, hãy truy cập www.maxley-horticulture.org.",
          "questions": [
            {
              "num": 131,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Children of all ages will enjoy the new exhibits.",
                "B": "Learn about rainfall patterns across the region.",
                "C": "Build a set of simple patio furniture with easy-to-acquire materials.",
                "D": "Next Saturday at 4 P.M., we are hosting a free workshop for the public."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Câu trước mời gọi đến Trung tâm học cách làm vườn; câu sau giải thích <em>'We will teach you how to plant a rain garden...'</em> và câu cuối hướng dẫn đăng ký (<code>To register</code>).<br>• Đáp án <strong>D</strong> giới thiệu buổi hội thảo miễn phí vào thứ Bảy tới lúc 4 giờ chiều — khớp hoàn hảo mạch logic thông báo sự kiện."
            },
            {
              "num": 132,
              "type": "Ngữ pháp (Mệnh đề quan hệ)",
              "options": {
                "A": "to use",
                "B": "used to",
                "C": "by using",
                "D": "that uses"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. that uses</span></strong><br>• Cần một mệnh đề quan hệ bổ nghĩa cho danh từ số ít <code>a shallow sunken garden</code> (một khu vườn trũng nông <em>mà sử dụng</em> hỗn hợp đất đặc biệt...) → chọn <strong>that uses</strong>."
            },
            {
              "num": 133,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "Best of all",
                "B": "For example",
                "C": "In any event",
                "D": "As a matter of fact"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Best of all</span></strong><br>• Câu trước nêu điểm đẹp về thẩm mỹ (trồng cây và hoa bản địa), câu này nhấn mạnh lợi ích tuyệt vời nhất (luôn có lợi cho môi trường địa phương) → chọn <strong>Best of all</strong> (Tuyệt vời nhất là)."
            },
            {
              "num": 134,
              "type": "Đại từ quy chiếu",
              "options": {
                "A": "we",
                "B": "they",
                "C": "both",
                "D": "yours"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. they</span></strong><br>• Cần đại từ chủ ngữ số nhiều thay thế cho danh từ <code>rain gardens</code> ở câu liền trước và hòa hợp với động từ số nhiều <code>improve</code> → chọn <strong>they</strong>."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Letter",
          "header": "31 July • To: Akwasi Dombo (Accra, Ghana)",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Mr. Dombo,</p>\n            <p>Thank you for your <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> support in helping me to plan the opening gala for Tokyo's fashion week. The event was a huge success, and I was honored to work with you. I know that our attendees follow your work closely, and they loved the designs you contributed for this event. Your designs received a lot of <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span> on social media. Shows like this will keep Tokyo on the map as a premier fashion centre. <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>. I realize that the multiple delays made the planning no easy task. The auction <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> our Young Designers Award program is coming up soon and I look forward to working with you on that as well.</p>\n            <p style=\"margin-top: 12px;\">Sincerely,<br>Asahi Ishioka<br>Director, Japanese Guild of Fashion Designers</p>\n          ",
          "translation": "Kính gửi ông Dombo,<br>Cảm ơn sự hỗ trợ <strong>[135] tuyệt vời</strong> của ông trong việc giúp tôi lên kế hoạch cho đêm tiệc khai mạc tuần lễ thời trang Tokyo. Sự kiện đã thành công rực rỡ và tôi rất vinh dự được làm việc cùng ông. Tôi biết những người tham dự theo dõi sát sao các tác phẩm của ông và họ rất yêu thích các thiết kế ông đóng góp cho sự kiện này. Các thiết kế của ông đã nhận được rất nhiều <strong>[136] sự chú ý</strong> trên mạng xã hội. Những buổi trình diễn như thế này sẽ tiếp tục khẳng định vị thế của Tokyo như một trung tâm thời trang hàng đầu. <strong>[137] Cũng xin cảm ơn sự linh hoạt của ông trong quá trình lên kế hoạch cho sự kiện.</strong> Tôi hiểu rằng nhiều lần trì hoãn đã khiến việc lập kế hoạch không hề dễ dàng. Buổi đấu giá <strong>[138] nhằm hỗ trợ</strong> chương trình Giải thưởng Nhà thiết kế Trẻ của chúng tôi sắp diễn ra và tôi rất mong tiếp tục được hợp tác với ông trong sự kiện đó.<br>Trân trọng, Asahi Ishioka",
          "questions": [
            {
              "num": 135,
              "type": "Từ loại (Tính từ -ing/-ed)",
              "options": {
                "A": "amazed",
                "B": "amazement",
                "C": "amazing",
                "D": "amazingly"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. amazing</span></strong><br>• Đứng sau tính từ sở hữu <code>your</code> và trước danh từ <code>support</code> → cần tính từ mô tả tính chất sự hỗ trợ (tuyệt vời) → chọn tính từ đuôi -ing <strong>amazing</strong> (loại A vì <code>amazed</code> chỉ cảm xúc người)."
            },
            {
              "num": 136,
              "type": "Từ vựng & Sắc thái",
              "options": {
                "A": "attention",
                "B": "proposals",
                "C": "innovation",
                "D": "criticism"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. attention</span></strong><br>• Collocation quen thuộc: <code>receive a lot of attention on social media</code> (nhận được rất nhiều sự chú ý trên mạng xã hội), khớp sắc thái tích cực của câu trước (<em>loved the designs</em>)."
            },
            {
              "num": 137,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Several other events have gone surprisingly well.",
                "B": "Thank you also for your flexibility in planning the event.",
                "C": "Please stop by our office the next time you are in the city.",
                "D": "Tokyo is a top tourism destination for many reasons."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Soi câu liền sau: <em>'I realize that the multiple delays made the planning no easy task'</em> (Tôi biết nhiều lần trì hoãn khiến việc lên kế hoạch không hề dễ dàng).<br>• Do có nhiều trì hoãn nên người viết cảm ơn <strong>sự linh hoạt (flexibility) trong việc lên kế hoạch</strong> → khớp tuyệt đối với <strong>B</strong>."
            },
            {
              "num": 138,
              "type": "Ngữ pháp (To-V chỉ mục đích)",
              "options": {
                "A": "will benefit",
                "B": "to benefit",
                "C": "has benefited",
                "D": "benefits"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. to benefit</span></strong><br>• Động từ chính của câu đã có sẵn là <code>is coming up</code> → loại ngay 3 động từ chia thì A, C, D.<br>• Cần cụm nguyên mẫu <code>to benefit</code> bổ nghĩa cho danh từ <code>The auction</code> (buổi đấu giá <em>nhằm gây quỹ/hỗ trợ</em> cho chương trình)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "E-mail",
          "header": "From: Patron Services (Mena Chin Library) • Subject: Card expiration date approaching • Date: December 3",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Mr. Hughes,</p>\n            <p>Please be advised that your Mena Chin Library card will expire one month from today. <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span> must be renewed if you intend to keep your membership for the coming year. <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span>. This can be done at the information desk at any branch location.</p>\n            <p style=\"margin-top: 10px;\"><span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span> you decide to close your account, no action is necessary. Failure to complete your renewal by the <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> date will result in the expiration of your library privileges.</p>\n            <p style=\"margin-top: 10px;\">If you have any questions about this notice, or about general library services, you may reply directly to this e-mail.</p>\n            <p style=\"margin-top: 10px;\">Sincerely,<br>Patron Services</p>\n          ",
          "translation": "Kính gửi ông Hughes,<br>Xin lưu ý rằng thẻ Thư viện Mena Chin của ông sẽ hết hạn sau một tháng kể từ hôm nay. <strong>[139] Nó (tấm thẻ)</strong> phải được gia hạn nếu ông dự định duy trì tư cách thành viên trong năm tới. <strong>[140] Việc gia hạn phải được hoàn tất ít nhất một tuần trước khi thẻ hết hạn.</strong> Việc này có thể thực hiện tại quầy thông tin ở bất kỳ chi nhánh nào.<br><strong>[141] Nếu</strong> ông quyết định đóng tài khoản, ông không cần thực hiện hành động nào. Việc không hoàn tất gia hạn trước ngày <strong>[142] đã quy định</strong> sẽ dẫn đến việc chấm dứt các đặc quyền thư viện của ông.<br>Nếu ông có bất kỳ câu hỏi nào về thông báo này hoặc các dịch vụ thư viện nói chung, ông có thể trả lời trực tiếp email này.<br>Trân trọng, Bộ phận Dịch vụ Độc giả",
          "questions": [
            {
              "num": 139,
              "type": "Đại từ quy chiếu",
              "options": {
                "A": "It",
                "B": "You",
                "C": "Our",
                "D": "Each"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. It</span></strong><br>• Chỗ trống làm chủ ngữ cho động từ bị động <code>must be renewed</code> (phải được gia hạn) → đại từ thay cho danh từ số ít <code>your Mena Chin Library card</code> ở câu trước → chọn <strong>It</strong>."
            },
            {
              "num": 140,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "To sign up for a card, visit your local library branch.",
                "B": "For questions about library membership, please visit our Web site.",
                "C": "Renewal must be completed at least one week before your card expires.",
                "D": "You may opt out of this program at any time."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Soi keo dán câu liền sau: <em>'<strong>This</strong> can be done at the information desk...'</em> (Việc này có thể làm tại quầy thông tin) và câu ở đoạn 2 nhắc <code>by the specified date</code> (trước ngày quy định).<br>• Chỉ có <strong>C</strong> vừa nhắc đến việc hoàn tất gia hạn (<code>Renewal must be completed</code> = <em>This</em>) vừa đưa ra mốc thời gian quy định (<em>ít nhất 1 tuần trước khi hết hạn</em>)!"
            },
            {
              "num": 141,
              "type": "Ngữ pháp (Đảo ngữ Câu điều kiện)",
              "options": {
                "A": "Also",
                "B": "Should",
                "C": "Because",
                "D": "Although"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Should</span></strong><br>• Cấu trúc đảo ngữ Câu điều kiện loại 1 kinh điển của ETS: <code>Should + S + V0, ...</code> (= <em>If you decide to close your account...</em>).<br>• Nghĩa: Nếu ông quyết định đóng tài khoản, không cần làm gì cả → chọn <strong>Should</strong>."
            },
            {
              "num": 142,
              "type": "Từ loại (Phân từ làm tính từ)",
              "options": {
                "A": "specifically",
                "B": "specifics",
                "C": "specified",
                "D": "specificity"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. specified</span></strong><br>• Chỗ trống đứng giữa mạo từ <code>the</code> và danh từ <code>date</code> → cần tính từ.<br>• Chọn quá khứ phân từ dùng như tính từ <strong>specified</strong> (đã được quy định/chỉ định: <code>by the specified date</code>)."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Letter",
          "header": "April 7 • To: Naomi Burwell (South Portland, ME)",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Ms. Burwell,</p>\n            <p>I am Omar Ridha, the manager of Droplight Studio. <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span>. We offer a full range of photography services for real estate professionals like you. We take pride in composing interior and exterior shots that make a property look its best. Droplight Studio spares no effort in <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span> superior digital images. <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span>, our professional-grade equipment, lighting, and staging techniques allow us to highlight the best features of a property. And once the photo shoot is over, every image <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> expert editing. All these services come standard in every package.</p>\n            <p style=\"margin-top: 10px;\">Please visit our Web site to view our work as well as our pricing and scheduling information. We are happy to work with you to customize orders.</p>\n            <p style=\"margin-top: 10px;\">Sincerely,<br>Omar Ridha, Droplight Studio</p>\n          ",
          "translation": "Kính gửi cô Burwell,<br>Tôi là Omar Ridha, quản lý của Droplight Studio. <strong>[143] Tôi muốn giới thiệu doanh nghiệp của chúng tôi tới cô.</strong> Chúng tôi cung cấp đầy đủ các dịch vụ nhiếp ảnh dành cho các chuyên gia bất động sản như cô. Chúng tôi tự hào khi tạo ra những góc chụp nội thất và ngoại thất giúp bất động sản trông đẹp nhất. Droplight Studio không tiếc công sức trong việc <strong>[144] tạo ra</strong> những hình ảnh kỹ thuật số vượt trội. <strong>[145] Quả thực</strong>, thiết bị chuyên nghiệp, ánh sáng và kỹ thuật dàn dựng của chúng tôi giúp làm nổi bật những điểm tuyệt vời nhất của bất động sản. Và ngay khi buổi chụp kết thúc, mọi bức ảnh đều <strong>[146] được</strong> chỉnh sửa chuyên sâu. Tất cả dịch vụ này đều đi kèm tiêu chuẩn trong mọi gói dịch vụ.<br>Vui lòng truy cập trang web của chúng tôi để xem sản phẩm cũng như thông tin giá cả và đặt lịch.<br>Trân trọng, Omar Ridha",
          "questions": [
            {
              "num": 143,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "I would like to introduce you to our business.",
                "B": "Great photographs can make your property stand out.",
                "C": "We are looking forward to your visit.",
                "D": "It was the first studio of its kind to open in this area."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Đây là thư chào hàng/giới thiệu dịch vụ: Câu 1 giới thiệu bản thân (<em>I am Omar Ridha...</em>) → Câu 2 nêu mục đích viết thư (<strong>Tôi muốn giới thiệu doanh nghiệp của chúng tôi với cô</strong>) → Câu 3 liệt kê dịch vụ (<em>We offer a full range of...</em>). Mạch văn tự nhiên nhất là <strong>A</strong>."
            },
            {
              "num": 144,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "researching",
                "B": "creating",
                "C": "purchasing",
                "D": "displaying"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. creating</span></strong><br>• Chủ thể là studio nhiếp ảnh (<code>Droplight Studio</code>) kết hợp với <code>superior digital images</code> → không tiếc công sức trong việc <strong>tạo ra</strong> hình ảnh chất lượng cao → chọn <strong>creating</strong>."
            },
            {
              "num": 145,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "If not",
                "B": "By comparison",
                "C": "Otherwise",
                "D": "Indeed"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Indeed</span></strong><br>• Câu trước khẳng định 'không tiếc công sức tạo ảnh vượt trội'; câu sau củng cố thêm bằng chứng (thiết bị chuyên nghiệp, ánh sáng, kỹ thuật dàn dựng) → chọn trạng từ nhấn mạnh <strong>Indeed</strong> (Quả thực / Thật vậy)."
            },
            {
              "num": 146,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "receives",
                "B": "is receiving",
                "C": "had received",
                "D": "had to receive"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. receives</span></strong><br>• Toàn đoạn mô tả quy trình dịch vụ tiêu chuẩn (<code>once the photo shoot is over</code>, câu sau <code>All these services come standard</code>) → chia <strong>Hiện tại đơn</strong>; chủ ngữ <code>every image</code> số ít → chọn <strong>receives</strong>."
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "title": "ETS 2024 – TEST 02 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "E-mail",
          "header": "To: Myung-Hee Hahn • From: Dellwyn Home Store • Date: January 15 • Subject: Order update",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Ms. Hahn,</p>\n            <p>Your <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span> order of a red oak dining table and six matching chairs arrived at our store this morning. We would now like to arrange for the delivery of the <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span>. Please call us at 517-555-0188 and ask <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span> to Coleman Cobb, our delivery manager. <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>.</p>\n            <p style=\"margin-top: 12px;\">Customer Service, Dellwyn Home Store</p>\n          ",
          "translation": "Kính gửi cô Hahn,<br>Đơn đặt hàng <strong>[131] đặc biệt</strong> của cô gồm một bàn ăn gỗ sồi đỏ và sáu chiếc ghế đồng bộ đã về tới cửa hàng chúng tôi sáng nay. Hiện tại chúng tôi muốn sắp xếp việc giao <strong>[132] đồ nội thất</strong> này. Vui lòng gọi cho chúng tôi theo số 517-555-0188 và đề nghị <strong>[133] nói chuyện</strong> với Coleman Cobb, quản lý giao hàng của chúng tôi. <strong>[134] Anh ấy có thể lên lịch vào một thời điểm thuận tiện.</strong><br>Bộ phận Chăm sóc Khách hàng, Dellwyn Home Store",
          "questions": [
            {
              "num": 131,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "specially",
                "B": "specialize",
                "C": "special",
                "D": "specializing"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. special</span></strong><br>• Chỗ trống đứng giữa tính từ sở hữu <code>Your</code> và danh từ <code>order</code> → cần một tính từ bổ nghĩa cho <code>order</code>.<br>• Cụm từ quen thuộc: <code>special order</code> (đơn đặt hàng riêng/đặc biệt) → chọn <strong>special</strong>."
            },
            {
              "num": 132,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "furniture",
                "B": "appliances",
                "C": "refund",
                "D": "tools"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. furniture</span></strong><br>• Câu trước nhắc đến <em>a red oak dining table and six matching chairs</em> (một bàn ăn gỗ sồi đỏ và 6 ghế đồng bộ) → đây đều là <strong>đồ nội thất (furniture)</strong>.<br>• Loại B (thiết bị gia dụng), C (tiền hoàn lại), D (dụng cụ)."
            },
            {
              "num": 133,
              "type": "Ngữ pháp (Động từ nguyên mẫu to-V)",
              "options": {
                "A": "speak",
                "B": "spoken",
                "C": "is speaking",
                "D": "to speak"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. to speak</span></strong><br>• Cấu trúc chuẩn với động từ <code>ask</code>: <code>ask to V</code> (yêu cầu/đề nghị làm gì) → <code>ask to speak to someone</code> (đề nghị gặp/nói chuyện với ai qua điện thoại) → chọn <strong>to speak</strong>."
            },
            {
              "num": 134,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "He can schedule a convenient time.",
                "B": "He began working here yesterday.",
                "C": "He can meet you at 11:00 A.M.",
                "D": "He recently moved to Dellwyn."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu liền trước yêu cầu khách hàng gọi điện gặp <em>Coleman Cobb, our delivery manager</em> để <em>arrange for the delivery</em> (sắp xếp việc giao hàng).<br>• Đáp án <strong>A</strong> (<em>Anh ấy có thể lên lịch một thời điểm thuận tiện</em>) giải thích rõ lý do cần gọi cho người quản lý giao hàng này."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Advertisement",
          "header": "Keep Cool Service Contractors • 67 Main Road, Edinburgh Village, Chaguanas, Trinidad and Tobago",
          "bodyHtml": "\n            <p>Keep Cool Service Contractors can bring you peace of mind. As part of an annual contract, we will service your air-conditioning system, ensuring your <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> and comfort. This includes inspecting the system, making repairs as needed, and professionally cleaning your air ducts. <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span>, if necessary, we can replace your old air-conditioning system with a new, cost-efficient one.</p>\n            <p style=\"margin-top: 10px;\">Our workers are highly qualified licensed technicians who stay up-to-date with ongoing training. <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>. We promise you fair prices and professional work, <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> by our Keep Cool guarantee.</p>\n            <p style=\"margin-top: 10px;\">Call 1-868-555-0129 for a free quote today.</p>\n          ",
          "translation": "Keep Cool Service Contractors có thể mang lại cho bạn sự an tâm. Trong khuôn khổ hợp đồng hằng năm, chúng tôi sẽ bảo dưỡng hệ thống điều hòa không khí của bạn, đảm bảo <strong>[135] sự an toàn</strong> và thoải mái cho bạn. Dịch vụ này bao gồm kiểm tra hệ thống, sửa chữa khi cần và vệ sinh ống dẫn khí chuyên nghiệp. <strong>[136] Hơn nữa</strong>, nếu cần thiết, chúng tôi có thể thay thế hệ thống điều hòa cũ của bạn bằng một hệ thống mới tiết kiệm chi phí.<br>Nhân viên của chúng tôi là những kỹ thuật viên có giấy phép trình độ cao, luôn cập nhật kiến thức qua các khóa đào tạo liên tục. <strong>[137] Thêm vào đó, họ rất thân thiện, gọn gàng và am hiểu chuyên môn.</strong> Chúng tôi cam kết mức giá hợp lý và tay nghề chuyên nghiệp, <strong>[138] được bảo đảm</strong> bởi chính sách bảo hành Keep Cool của chúng tôi.<br>Hãy gọi 1-868-555-0129 để nhận báo giá miễn phí ngay hôm nay.",
          "questions": [
            {
              "num": 135,
              "type": "Từ loại (Danh từ song hành)",
              "options": {
                "A": "safe",
                "B": "safely",
                "C": "safest",
                "D": "safety"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. safety</span></strong><br>• Chỗ trống đứng sau tính từ sở hữu <code>your</code> và nối song hành với danh từ <code>comfort</code> qua liên từ <code>and</code> → cần một danh từ.<br>• Chọn <strong>safety</strong> (sự an toàn): <code>ensuring your safety and comfort</code>."
            },
            {
              "num": 136,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "On one hand",
                "B": "Nonetheless",
                "C": "Furthermore",
                "D": "And yet"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Furthermore</span></strong><br>• Câu trước liệt kê các dịch vụ bảo dưỡng (kiểm tra, sửa chữa, vệ sinh ống khí); câu này bổ sung thêm dịch vụ thay thế hệ thống cũ bằng hệ thống mới → cần trạng từ liên kết mang nghĩa bổ sung.<br>• Chọn <strong>Furthermore</strong> (Hơn nữa). Loại B, D (tương phản) và A (một mặt)."
            },
            {
              "num": 137,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Take advantage of dozens of useful online tools.",
                "B": "Moreover, the air conditioner you chose is very popular.",
                "C": "Plus, they are friendly, clean, and knowledgeable.",
                "D": "Thank you for visiting our contractor showroom."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu liền trước khen ngợi đội ngũ nhân viên (<em>Our workers are highly qualified licensed technicians...</em>).<br>• Đáp án <strong>C</strong> có đại từ <code>they</code> thay thế trực tiếp cho <code>Our workers</code> và bổ sung thêm phẩm chất tích cực (<em>thân thiện, sạch sẽ, am hiểu</em>)."
            },
            {
              "num": 138,
              "type": "Ngữ pháp (Rút gọn mệnh đề quan hệ bị động)",
              "options": {
                "A": "backed",
                "B": "backs",
                "C": "backing",
                "D": "back"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. backed</span></strong><br>• Câu đã có động từ chính là <code>promise</code>; phía sau chỗ trống có giới từ <code>by our Keep Cool guarantee</code> (bởi cam kết bảo hành).<br>• Rút gọn mệnh đề quan hệ bị động (<em>which is backed by...</em>) → dùng quá khứ phân từ <strong>backed</strong> (được bảo đảm/hậu thuẫn)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "E-mail",
          "header": "To: All Customers • From: asquires@lightidea.com • Date: March 6 • Subject: Information",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Light Idea Customers,</p>\n            <p>Light Idea is enacting a price increase on select energy-efficient products, effective April 17. Specific product pricing will <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span>. Please contact your sales representative for details and questions.</p>\n            <p style=\"margin-top: 10px;\">The last date for ordering at current prices is April 16. All orders <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span> after this date will follow the new price list. <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span>. Customers will be able to find this on our Web site.</p>\n            <p style=\"margin-top: 10px;\">We will continue to provide quality products and <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> service to our valued customers. Thank you for your business.</p>\n            <p style=\"margin-top: 10px;\">Sincerely,<br>Arvin Squires<br>Head of Sales, Light Idea</p>\n          ",
          "translation": "Kính gửi Quý khách hàng của Light Idea,<br>Light Idea sẽ áp dụng đợt tăng giá đối với một số sản phẩm tiết kiệm năng lượng chọn lọc, có hiệu lực từ ngày 17 tháng 4. Giá cụ thể của từng sản phẩm sẽ <strong>[139] khác nhau</strong>. Vui lòng liên hệ đại diện kinh doanh của quý vị để biết thêm chi tiết và giải đáp thắc mắc.<br>Ngày cuối cùng để đặt hàng theo mức giá hiện tại là ngày 16 tháng 4. Tất cả các đơn hàng <strong>[140] được tiếp nhận</strong> sau ngày này sẽ áp dụng bảng giá mới. <strong>[141] Bảng giá cập nhật sẽ có sẵn vào ngày 20 tháng 3.</strong> Khách hàng sẽ có thể tìm thấy bảng giá này trên trang web của chúng tôi.<br>Chúng tôi sẽ tiếp tục cung cấp các sản phẩm chất lượng và dịch vụ <strong>[142] xuất sắc</strong> tới quý khách hàng thân thiết. Cảm ơn sự hợp tác của quý vị.<br>Trân trọng,<br>Arvin Squires – Giám đốc Kinh doanh, Light Idea",
          "questions": [
            {
              "num": 139,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "agree",
                "B": "vary",
                "C": "wait",
                "D": "decline"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. vary</span></strong><br>• Câu trước nói công ty tăng giá trên một số sản phẩm chọn lọc, câu sau dặn liên hệ nhân viên kinh doanh để biết chi tiết → giá cụ thể của từng sản phẩm sẽ <strong>khác nhau / thay đổi tùy loại (vary)</strong>.<br>• Loại A (đồng ý), C (chờ đợi), D (giảm — trái ngược với <em>price increase</em>)."
            },
            {
              "num": 140,
              "type": "Ngữ pháp (Rút gọn mệnh đề quan hệ bị động)",
              "options": {
                "A": "receiving",
                "B": "having received",
                "C": "received",
                "D": "will be received"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. received</span></strong><br>• Động từ chính của câu đã có là <code>will follow</code> → loại D.<br>• Danh từ <code>All orders</code> (tất cả đơn hàng) mang nghĩa bị động (<em>được tiếp nhận</em> sau ngày này, rút gọn của <em>that are received</em>) → chọn quá khứ phân từ <strong>received</strong>."
            },
            {
              "num": 141,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "The updated price list will be available on March 20.",
                "B": "We apologize for this inconvenience.",
                "C": "Your orders will be shipped after April 17.",
                "D": "We are increasing prices because of rising costs."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Soi đại từ quy chiếu ở câu liền sau: <em>'Customers will be able to find <strong>this</strong> on our Web site.'</em> (Khách hàng có thể tìm thấy <strong>thứ này</strong> trên trang web).<br>• Chỉ có đáp án <strong>A</strong> nhắc đến <code>The updated price list</code> (bảng giá cập nhật — ngày gửi thư là March 6 nên March 20 chia tương lai <em>will be available</em>) làm đối tượng mà <code>this</code> quy chiếu tới."
            },
            {
              "num": 142,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "exceptionally",
                "B": "exception",
                "C": "exceptional",
                "D": "exceptionalism"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. exceptional</span></strong><br>• Chỗ trống đứng ngay trước danh từ <code>service</code> → cần tính từ bổ nghĩa cho danh từ.<br>• Chọn <strong>exceptional</strong> (xuất sắc, vượt trội): <code>quality products and exceptional service</code>."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "E-mail",
          "header": "To: Jang-Ho Kwon (jkwon@newart.nz) • From: Kenneth Okim (k.okim@okimjewelry.nz) • Subject: Good news • Date: 30 August",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Jang-Ho,</p>\n            <p>Thank you for the shipment last month of 80 units of your jewelry pieces. I am happy to report that they have been selling very well in my shop. My <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> love the colourful designs as well as the quality of your workmanship. <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span>.</p>\n            <p style=\"margin-top: 10px;\">I would like to increase the number of units I order from you. Would you be able to <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span> my order for the September shipment?</p>\n            <p style=\"margin-top: 10px;\">Finally, I would like to discuss the possibility of featuring your work exclusively in my store. I believe that I could reach your target audience best and that the agreement would serve <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> both very well. I look forward to hearing from you.</p>\n            <p style=\"margin-top: 10px;\">Best regards,<br>Kenneth Okim<br>Okim Jewelry</p>\n          ",
          "translation": "Jang-Ho thân mến,<br>Cảm ơn bạn vì lô hàng 80 sản phẩm trang sức vào tháng trước. Tôi rất vui báo tin rằng chúng bán rất chạy tại cửa hàng của tôi. Các <strong>[143] khách hàng</strong> của tôi rất thích những thiết kế đầy màu sắc cũng như chất lượng tay nghề của bạn. <strong>[144] Mức giá hợp lý cũng khiến các sản phẩm của bạn có giá trị tuyệt vời.</strong><br>Tôi muốn tăng số lượng đặt hàng từ bạn. Bạn có thể <strong>[145] tăng gấp đôi</strong> đơn hàng của tôi cho chuyến giao hàng tháng 9 không?<br>Cuối cùng, tôi muốn thảo luận về khả năng trưng bày độc quyền các tác phẩm của bạn tại cửa hàng tôi. Tôi tin rằng tôi có thể tiếp cận tệp khách hàng mục tiêu của bạn tốt nhất và thỏa thuận này sẽ mang lại lợi ích rất tốt cho cả hai <strong>[146] chúng ta</strong>. Tôi rất mong nhận được phản hồi từ bạn.<br>Trân trọng,<br>Kenneth Okim – Okim Jewelry",
          "questions": [
            {
              "num": 143,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "patients",
                "B": "students",
                "C": "customers",
                "D": "teammates"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. customers</span></strong><br>• Ngữ cảnh là chủ cửa hàng trang sức (<em>selling very well in my shop</em>) báo cáo phản hồi của người mua → chọn <strong>customers</strong> (khách hàng).<br>• Loại A (bệnh nhân), B (học sinh), D (đồng đội)."
            },
            {
              "num": 144,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "If you need more time, please let me know.",
                "B": "Unfortunately, I do not have adequate shelf space at this time.",
                "C": "I would like to show you some of my own designs.",
                "D": "The reasonable prices also make your pieces a great value."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Câu trước nêu lý do hàng bán chạy (<em>khách hàng thích thiết kế màu sắc và chất lượng tay nghề</em>) → đáp án <strong>D</strong> dùng trạng từ <code>also</code> bổ sung thêm một điểm cộng nữa (<em>Mức giá hợp lý cũng khiến sản phẩm của bạn rất đáng tiền</em>), giữ nguyên mạch văn tích cực của đoạn."
            },
            {
              "num": 145,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "include",
                "B": "double",
                "C": "repeat",
                "D": "insure"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. double</span></strong><br>• Câu liền trước nêu rõ ý định: <em>'I would like to <strong>increase</strong> the number of units I order from you'</em> (tăng số lượng đặt hàng) → câu hỏi tiếp theo đề nghị <strong>tăng gấp đôi (double)</strong> đơn hàng cho tháng 9.<br>• Loại A (bao gồm), C (lặp lại — không tăng số lượng), D (bảo hiểm)."
            },
            {
              "num": 146,
              "type": "Đại từ quy chiếu",
              "options": {
                "A": "us",
                "B": "you",
                "C": "we",
                "D": "these"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. us</span></strong><br>• Chỗ trống đứng sau ngoại động từ <code>serve</code> nên cần <strong>đại từ tân ngữ</strong> (loại C. <code>we</code> là đại từ chủ ngữ).<br>• Nghĩa: thỏa thuận hợp tác độc quyền sẽ mang lại lợi ích cho <strong>cả hai chúng ta</strong> (người gửi và người nhận) → chọn <strong>us</strong> (<code>serve us both very well</code>)."
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "title": "ETS 2024 – TEST 03 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "E-mail",
          "header": "To: All Staff • From: Yoreli Costa • Date: February 15 • Subject: Florence Shawn",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Hi Everyone,</p>\n            <p>I have news to share about a <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span> in the human resources department. After nearly twenty years with Cometti Creative, Florence Shawn has decided to retire from the position of director of human resources.</p>\n            <p style=\"margin-top: 10px;\">Our current senior manager of human resources, Makoto Ichise, will replace Ms. Shawn when she retires. Ms. Shawn <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> Mr. Ichise since he joined the company five years ago.</p>\n            <p style=\"margin-top: 10px;\">Ms. Shawn's <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span> day will be February 22. A retirement party will be held for her on that day at 4:00 P.M. in the Terey Lobby. <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>.</p>\n            <p style=\"margin-top: 10px;\">Best,<br>Yoreli Costa<br>Director of Operations, Cometti Creative</p>\n          ",
          "translation": "Chào mọi người,<br>Tôi có tin muốn chia sẻ về một <strong>[131] sự thay đổi</strong> tại phòng nhân sự. Sau gần hai mươi năm gắn bó với Cometti Creative, Florence Shawn đã quyết định nghỉ hưu khỏi vị trí giám đốc nhân sự.<br>Quản lý nhân sự cấp cao hiện tại của chúng ta, Makoto Ichise, sẽ thay thế cô Shawn khi cô ấy nghỉ hưu. Cô Shawn <strong>[132] đã và đang hướng dẫn</strong> anh Ichise kể từ khi anh ấy gia nhập công ty cách đây năm năm.<br>Ngày làm việc <strong>[133] cuối cùng</strong> của cô Shawn sẽ là ngày 22 tháng 2. Một bữa tiệc chia tay nghỉ hưu sẽ được tổ chức cho cô ấy vào ngày hôm đó lúc 4 giờ chiều tại Sảnh Terey. <strong>[134] Chúng tôi hy vọng tất cả mọi người có thể tham dự để gửi lời chúc tốt đẹp đến cô ấy.</strong><br>Thân mến,<br>Yoreli Costa – Giám đốc Vận hành, Cometti Creative",
          "questions": [
            {
              "num": 131,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "difference",
                "B": "strategy",
                "C": "change",
                "D": "practice"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. change</span></strong><br>• Câu sau thông báo giám đốc nhân sự sắp nghỉ hưu và có người mới thay thế → đây là một <strong>sự thay đổi (change)</strong> nhân sự trong phòng ban.<br>• Loại A (sự khác biệt), B (chiến lược), D (thông lệ)."
            },
            {
              "num": 132,
              "type": "Chia thì (Hiện tại hoàn thành tiếp diễn)",
              "options": {
                "A": "mentors",
                "B": "is mentoring",
                "C": "will mentor",
                "D": "has been mentoring"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has been mentoring</span></strong><br>• Dấu hiệu thời gian kinh điển: <code>since he joined the company five years ago</code> (kể từ khi anh ấy gia nhập công ty 5 năm trước cho tới nay) → chia thì hoàn thành.<br>• Chọn <strong>has been mentoring</strong> (đã và đang hướng dẫn liên tục suốt 5 năm qua)."
            },
            {
              "num": 133,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "last",
                "B": "original",
                "C": "flexible",
                "D": "alternate"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. last</span></strong><br>• Ngữ cảnh cô Shawn chuẩn bị nghỉ hưu và câu sau nói <em>A retirement party will be held for her on that day</em> (tiệc nghỉ hưu tổ chức vào ngày đó) → ngày 22 tháng 2 là <strong>ngày làm việc cuối cùng (last day)</strong> của cô ấy."
            },
            {
              "num": 134,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Cometti Creative will hire a replacement soon.",
                "B": "We hope that you can all attend to wish her well.",
                "C": "Ms. Shawn was the first director of human resources at Cometti Creative.",
                "D": "The first project will be the creation of a talent development program."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu liền trước thông báo lịch tổ chức tiệc nghỉ hưu lúc 4:00 P.M. tại Terey Lobby → câu kết thúc email gửi toàn thể nhân viên (<code>All Staff</code>) tự nhiên nhất là lời mời tham dự tiệc: <strong>B</strong> (<em>Chúng tôi hy vọng tất cả mọi người có thể tham dự để chúc cô ấy những điều tốt đẹp</em>).<br>• Loại A vì đã có người thay thế là Makoto Ichise."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Advertisement",
          "header": "Lovitt Real Estate • Helping Manitoba Families Find their Dream Homes",
          "bodyHtml": "\n            <p>Manuel Lovitt, <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> of Lovitt Real Estate, has been selling real estate for over 17 years. Mr. Lovitt and his award-winning team <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span> in homes for families in the Winnipeg, Brandon, and Dauphin areas. They know about the schools, parks, services, transportation, and activities that enhance family life in the area where you want to reside. <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>.</p>\n            <p style=\"margin-top: 10px;\">Contact Lovitt Real Estate today and let the team guide you <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> the home of your dreams. They will listen to your needs, negotiate on your behalf, and get you the best home for your hard-earned money.</p>\n            <p style=\"margin-top: 10px;\">Call 431-555-0168 to speak to an agent or visit www.lovittrealestate.ca for more information.</p>\n          ",
          "translation": "Manuel Lovitt, <strong>[135] chủ sở hữu</strong> của Lovitt Real Estate, đã kinh doanh bất động sản hơn 17 năm. Ông Lovitt cùng đội ngũ từng đoạt giải thưởng của mình <strong>[136] chuyên</strong> về nhà ở cho các gia đình tại khu vực Winnipeg, Brandon và Dauphin. Họ am hiểu về trường học, công viên, dịch vụ, giao thông và các hoạt động nâng cao đời sống gia đình tại khu vực bạn muốn sinh sống. <strong>[137] Đó là bởi vì họ sinh sống ngay tại các cộng đồng mà họ phục vụ.</strong><br>Hãy liên hệ Lovitt Real Estate ngay hôm nay và để đội ngũ dẫn lối bạn <strong>[138] tới</strong> ngôi nhà mơ ước. Họ sẽ lắng nghe nhu cầu của bạn, thương lượng thay mặt bạn và tìm cho bạn ngôi nhà tốt nhất xứng đáng với số tiền vất vả kiếm được.<br>Gọi 431-555-0168 để trao đổi với nhân viên môi giới hoặc truy cập www.lovittrealestate.ca để biết thêm thông tin.",
          "questions": [
            {
              "num": 135,
              "type": "Từ loại (Danh từ đồng vị ngữ)",
              "options": {
                "A": "own",
                "B": "owned",
                "C": "owner",
                "D": "owning"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. owner</span></strong><br>• Chỗ trống nằm trong cụm đồng vị ngữ đặt giữa hai dấu phẩy giải thích chức danh cho <code>Manuel Lovitt</code>, đứng trước giới từ <code>of</code> → cần danh từ chỉ người.<br>• Chọn <strong>owner</strong> (chủ sở hữu)."
            },
            {
              "num": 136,
              "type": "Từ vựng & Cụm động từ",
              "options": {
                "A": "practice",
                "B": "specialize",
                "C": "report",
                "D": "purchase"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. specialize</span></strong><br>• Cụm động từ cố định: <code>specialize in + N</code> (chuyên về lĩnh vực gì).<br>• Nghĩa: Ông Lovitt và đội ngũ chuyên về nhà ở cho các gia đình → chọn <strong>specialize</strong>."
            },
            {
              "num": 137,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "They can arrange transportation for your local elementary school.",
                "B": "That is because they live in the communities they serve.",
                "C": "They will be closed for the summer but will be back soon.",
                "D": "Therefore, they can help you with all your banking needs."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu liền trước khẳng định đội ngũ môi giới rất am hiểu về trường học, công viên, dịch vụ, giao thông tại khu vực khách muốn sống.<br>• Đáp án <strong>B</strong> (<em>Đó là bởi vì họ sinh sống ngay tại những cộng đồng mà họ phục vụ</em>) đưa ra lý do trực tiếp giải thích cho sự am hiểu đó (<code>That is because...</code>)."
            },
            {
              "num": 138,
              "type": "Ngữ pháp (Giới từ)",
              "options": {
                "A": "toward",
                "B": "fixing",
                "C": "because",
                "D": "along"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. toward</span></strong><br>• Cụm động từ kết hợp giới từ: <code>guide someone toward something</code> (dẫn dắt/hướng ai tới điều gì).<br>• Nghĩa: để đội ngũ dẫn lối bạn tới ngôi nhà trong mơ → chọn <strong>toward</strong> (loại D. <code>along</code> mang nghĩa dọc theo)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "Introduction",
          "header": "Swainson-Gray Investments • “Distributing Your Savings”",
          "bodyHtml": "\n            <p>Welcome to “Distributing Your Savings.” This slide <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span> is the third of a twelve-segment educational series called “Preparing for Retirement.” <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span>.</p>\n            <p style=\"margin-top: 10px;\">This series provides only <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span> advice. It should not replace the guidance of your investment planner. The series has been developed as background material to help you ask key questions when <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> with your investment planner. We hope you find this information helpful.</p>\n            <p style=\"margin-top: 10px;\">Swainson-Gray Investments</p>\n          ",
          "translation": "Chào mừng bạn đến với “Phân bổ Khoản tiết kiệm của bạn”. Bài <strong>[139] thuyết trình</strong> dạng slide này là phần thứ ba trong chuỗi tài liệu giáo dục gồm mười hai phần mang tên “Chuẩn bị cho Nghỉ hưu”. <strong>[140] Chuỗi tài liệu này được thiết kế để giúp bạn đưa ra các quyết định tài chính sáng suốt.</strong><br>Chuỗi tài liệu này chỉ cung cấp lời khuyên <strong>[141] mang tính bổ trợ</strong>. Nó không nên thay thế sự hướng dẫn của chuyên viên hoạch định đầu tư của bạn. Chuỗi tài liệu được phát triển làm kiến thức nền nhằm giúp bạn đặt những câu hỏi trọng tâm khi <strong>[142] tham vấn</strong> với chuyên viên hoạch định đầu tư. Chúng tôi hy vọng bạn thấy thông tin này hữu ích.<br>Swainson-Gray Investments",
          "questions": [
            {
              "num": 139,
              "type": "Từ loại (Danh từ ghép)",
              "options": {
                "A": "presenting",
                "B": "presents",
                "C": "presentation",
                "D": "presented"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. presentation</span></strong><br>• Chỗ trống đứng sau <code>This slide</code> và trước động từ <code>is</code> → cần một danh từ chính làm chủ ngữ.<br>• Cụm danh từ ghép quen thuộc: <code>slide presentation</code> (bài thuyết trình bằng slide) → chọn <strong>presentation</strong>."
            },
            {
              "num": 140,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "You are encouraged to visit our office for a free portfolio review.",
                "B": "The series is designed to help you make informed financial decisions.",
                "C": "Please fill out the paperwork before your appointment.",
                "D": "Your responses will help us serve you better in the future."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu liền trước giới thiệu chuỗi tài liệu giáo dục <em>a twelve-segment educational series called 'Preparing for Retirement'</em>.<br>• Đáp án <strong>B</strong> bắt nối chính xác bằng cụm <code>The series</code> để nêu mục đích của chuỗi tài liệu này (<em>giúp bạn đưa ra các quyết định tài chính sáng suốt</em>), khớp mượt với đoạn 2 (<em>This series provides...</em>)."
            },
            {
              "num": 141,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "regional",
                "B": "expensive",
                "C": "supplemental",
                "D": "playful"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. supplemental</span></strong><br>• Câu liền sau làm rõ ý: <em>'It should not replace the guidance of your investment planner. The series has been developed as background material...'</em> (không thay thế chuyên viên đầu tư, chỉ làm tài liệu nền).<br>• Do đó chuỗi bài chỉ cung cấp lời khuyên <strong>bổ sung / bổ trợ (supplemental)</strong> → chọn <strong>C</strong>."
            },
            {
              "num": 142,
              "type": "Từ vựng & Ngữ pháp (Rút gọn when + V-ing)",
              "options": {
                "A": "consulting",
                "B": "prescribing",
                "C": "listing",
                "D": "following"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. consulting</span></strong><br>• Cấu trúc <code>consult with someone</code> (tham vấn / trao đổi ý kiến với chuyên gia).<br>• Nghĩa: giúp bạn đặt các câu hỏi trọng tâm khi <strong>tham vấn</strong> với chuyên viên hoạch định đầu tư → chọn <strong>consulting</strong>."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "E-mail",
          "header": "To: Dana Paulwell • From: Silas Laveau • Date: August 22 • Subject: My input • Attachment: Article",
          "bodyHtml": "\n            <p style=\"margin-bottom: 10px;\">Dear Dr. Paulwell,</p>\n            <p>This message is in response to yesterday's staff meeting, particularly the discussion on how certain aspects of the clinic may affect our work and mission. <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span>.</p>\n            <p style=\"margin-top: 10px;\">Currently, the vending machines in the hall outside our waiting room are stocked with sugary and salty products such as soft drinks and chips. As a health care provider, we <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span> beverages and snacks that show our commitment to wellness. <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span>, our mission is focused on good health.</p>\n            <p style=\"margin-top: 10px;\">I have attached an article about actions that medical centers like ours are taking to improve their hospitality stations. I hope you find it <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span>. It details some easy and cost-effective changes we could consider.</p>\n            <p style=\"margin-top: 10px;\">Kind regards,<br>Silas Laveau</p>\n          ",
          "translation": "Kính gửi Bác sĩ Paulwell,<br>Thư này nhằm phản hồi cuộc họp nhân viên hôm qua, đặc biệt là phần thảo luận về cách một số khía cạnh của phòng khám có thể ảnh hưởng đến công việc và sứ mệnh của chúng ta. <strong>[143] Tôi muốn đưa ra một đề xuất về chủ đề này.</strong><br>Hiện tại, các máy bán hàng tự động ở hành lang bên ngoài phòng chờ đang chứa đầy các sản phẩm nhiều đường và muối như nước ngọt và khoai tây chiên. Là một đơn vị chăm sóc sức khỏe, chúng ta <strong>[144] nên cung cấp</strong> các loại đồ uống và đồ ăn nhẹ thể hiện cam kết vì sức khỏe. <strong>[145] Xét cho cùng</strong>, sứ mệnh của chúng ta tập trung vào sức khỏe tốt.<br>Tôi đã đính kèm một bài báo về các biện pháp mà những trung tâm y tế như chúng ta đang áp dụng để cải thiện khu vực phục vụ khách. Tôi hy vọng bác sĩ sẽ thấy nó <strong>[146] hữu ích</strong>. Bài báo trình bày chi tiết một số thay đổi đơn giản và tiết kiệm chi phí mà chúng ta có thể cân nhắc.<br>Trân trọng,<br>Silas Laveau",
          "questions": [
            {
              "num": 143,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "I thought it went on longer than was necessary.",
                "B": "I wish we had been informed about it sooner.",
                "C": "I would like to make a suggestion on this topic.",
                "D": "I would be honored to lead a follow-up session."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Dòng tiêu đề là <code>Subject: My input</code> (Ý kiến đóng góp của tôi) và ngay đoạn 2 tác giả đề xuất thay đổi đồ ăn/thức uống trong máy bán hàng tự động cho lành mạnh hơn.<br>• Đáp án <strong>C</strong> (<em>Tôi muốn đưa ra một đề xuất về chủ đề này</em>) mở đường hoàn hảo cho đoạn tiếp theo."
            },
            {
              "num": 144,
              "type": "Ngữ pháp (Động từ khuyết thiếu theo ngữ cảnh)",
              "options": {
                "A": "will offer",
                "B": "have offered",
                "C": "were offering",
                "D": "should be offering"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. should be offering</span></strong><br>• Câu trước nêu thực trạng hiện tại (<em>Currently, the vending machines... are stocked with sugary and salty products</em>), nên tác giả đang đề xuất điều mà phòng khám <strong>nên làm</strong> với tư cách một đơn vị y tế.<br>• Chọn <strong>should be offering</strong> (nên cung cấp); loại A (chưa có quyết định chắc chắn), B và C (sai sự thật hiện tại)."
            },
            {
              "num": 145,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "After all",
                "B": "By the way",
                "C": "In the meantime",
                "D": "On the other hand"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. After all</span></strong><br>• Câu này đưa ra lý lẽ hiển nhiên củng cố cho đề xuất ở câu trước (<em>chúng ta nên bán đồ lành mạnh — xét cho cùng thì sứ mệnh của chúng ta hướng tới sức khỏe tốt</em>).<br>• Chọn <strong>After all</strong> (Xét cho cùng / Sau tất cả). Loại B (tiện thể), C (trong lúc đó), D (mặt khác)."
            },
            {
              "num": 146,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "useful",
                "B": "eventful",
                "C": "profitable",
                "D": "comfortable"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. useful</span></strong><br>• Cụm từ quen thuộc khi đính kèm tài liệu/bài báo: <code>I hope you find it useful</code> (Tôi hy vọng bạn thấy tài liệu này hữu ích).<br>• Loại B (nhiều sự kiện), C (sinh lời), D (thoải mái)."
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "title": "ETS 2024 – TEST 04 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "Notice",
          "header": "D-Zine Pop",
          "bodyHtml": "\n            <p>D-Zine Pop is your source for information about the latest <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span> in the world of fashion. What started as a social media experiment <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> into a content platform with subscribers in seventeen countries worldwide. We are constantly adding features to improve our user experience and share what apparel and clothing accessories are popular right now. We also make periodic updates to our terms of service. Subscribers' <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span> access to content is contingent upon consenting to these terms; therefore, we encourage you to review and accept them at dzinepop.com/privacy. Contact our customer service team at support@dzinepop.com if you have any questions. <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>.</p>\n          ",
          "translation": "D-Zine Pop là nguồn thông tin của bạn về những <strong>[131] xu hướng</strong> mới nhất trong thế giới thời trang. Thứ khởi đầu là một thử nghiệm trên mạng xã hội <strong>[132] đã phát triển</strong> thành một nền tảng nội dung với người đăng ký tại mười bảy quốc gia trên toàn thế giới. Chúng tôi không ngừng bổ sung các tính năng nhằm cải thiện trải nghiệm người dùng và chia sẻ những trang phục cùng phụ kiện thời trang đang thịnh hành hiện nay. Chúng tôi cũng định kỳ cập nhật các điều khoản dịch vụ. Quyền truy cập nội dung <strong>[133] liên tục</strong> của người đăng ký phụ thuộc vào việc đồng ý với các điều khoản này; do đó, chúng tôi khuyến khích bạn xem xét và chấp thuận chúng tại dzinepop.com/privacy. Hãy liên hệ đội ngũ chăm sóc khách hàng của chúng tôi tại support@dzinepop.com nếu bạn có bất kỳ câu hỏi nào. <strong>[134] Các nhân viên đại diện luôn sẵn sàng 24 giờ mỗi ngày để hỗ trợ bạn.</strong>",
          "questions": [
            {
              "num": 131,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "controversies",
                "B": "consumers",
                "C": "trends",
                "D": "versions"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. trends</span></strong><br>• Collocation kinh điển trong ngành thời trang: <code>the latest trends in the world of fashion</code> (những xu hướng mới nhất trong giới thời trang), khớp với câu sau <em>what apparel and clothing accessories are popular right now</em>."
            },
            {
              "num": 132,
              "type": "Chia thì (Hiện tại hoàn thành)",
              "options": {
                "A": "evolving",
                "B": "evolution",
                "C": "will be evolving",
                "D": "has evolved"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has evolved</span></strong><br>• Chủ ngữ là mệnh đề danh ngữ <code>What started as a social media experiment</code> (số ít) → cần động từ chính chia thì (loại A, B).<br>• Quá trình phát triển từ khởi điểm trong quá khứ (<em>started</em>) đến kết quả hiện tại (<em>a content platform with subscribers in 17 countries</em>) → chia thì Hiện tại hoàn thành <strong>has evolved</strong>."
            },
            {
              "num": 133,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "continue",
                "B": "continued",
                "C": "continuation",
                "D": "continues"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. continued</span></strong><br>• Chỗ trống đứng giữa sở hữu cách <code>Subscribers'</code> và danh từ <code>access</code> → cần tính từ bổ nghĩa cho <code>access</code>.<br>• Chọn tính từ <strong>continued</strong> (tiếp tục, không gián đoạn): <code>continued access to content</code>."
            },
            {
              "num": 134,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Representatives are available 24 hours a day to assist you.",
                "B": "The changes made to our user privacy policy are no longer effective.",
                "C": "Fresh content is accessible through phone and desktop apps.",
                "D": "We are no longer offering a discounted rate if you renew your subscription."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu liền trước hướng dẫn người dùng: <em>'Contact our customer service team at support@dzinepop.com if you have any questions.'</em><br>• Đáp án <strong>A</strong> (<em>Các nhân viên đại diện sẵn sàng 24/24 để hỗ trợ bạn</em>) nối tiếp trực tiếp thông tin về bộ phận chăm sóc khách hàng."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Advertisement",
          "header": "Rescue your device with Phone Tune-Up",
          "bodyHtml": "\n            <p>Is your smartphone screen scratched or cracked? <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span>? Do your apps freeze or crash? The experts at Phone Tune-Up can help! We use nothing but the best quality parts to <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span> your mobile phone. Let our certified technicians save you the time and expense involved in replacing your phone with a new one. When we are <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>, you will think your old phone is brand new. To make an appointment, call 604-555-0198 or visit www.phonetuneup.com. Same-day service is often available <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> needed parts are in stock.</p>\n          ",
          "translation": "Màn hình điện thoại thông minh của bạn bị trầy xước hay nứt vỡ? <strong>[135] Pin của bạn có mất cả ngày mới sạc đầy không?</strong> Các ứng dụng của bạn có bị đơ hay sập nguồn không? Các chuyên gia tại Phone Tune-Up có thể giúp bạn! Chúng tôi chỉ sử dụng những linh kiện chất lượng tốt nhất để <strong>[136] sửa chữa</strong> điện thoại di động của bạn. Hãy để các kỹ thuật viên có chứng chỉ của chúng tôi giúp bạn tiết kiệm thời gian và chi phí thay điện thoại mới. Khi chúng tôi <strong>[137] hoàn tất</strong>, bạn sẽ tưởng như chiếc điện thoại cũ của mình mới tinh vậy. Để đặt lịch hẹn, hãy gọi 604-555-0198 hoặc truy cập www.phonetuneup.com. Dịch vụ lấy ngay trong ngày thường sẵn có <strong>[138] nếu</strong> linh kiện cần thiết còn trong kho.",
          "questions": [
            {
              "num": 135,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Does your printer need frequent ink refills?",
                "B": "Does it take all day for your battery to recharge?",
                "C": "Do you want to complete a short survey?",
                "D": "Do you pay too much for your data plan?"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Chỗ trống nằm giữa hai câu hỏi nêu sự cố phần cứng/phần mềm của điện thoại (<em>screen scratched or cracked?</em> ... <em>apps freeze or crash?</em>) trong quảng cáo sửa điện thoại.<br>• Chỉ có <strong>B</strong> (<em>Pin của bạn có mất cả ngày để sạc lại không?</em>) là lỗi kỹ thuật điện thoại khớp ngữ cảnh."
            },
            {
              "num": 136,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "remove",
                "B": "borrow",
                "C": "examine",
                "D": "repair"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. repair</span></strong><br>• Dựa vào cụm <em>use nothing but the best quality parts to ___ your mobile phone</em> (dùng linh kiện chất lượng tốt nhất để ... điện thoại) → chọn <strong>repair</strong> (sửa chữa)."
            },
            {
              "num": 137,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "trained",
                "B": "available",
                "C": "done",
                "D": "dismissed"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. done</span></strong><br>• Cụm từ thông dụng: <code>be done</code> (hoàn tất, làm xong việc).<br>• Nghĩa: Khi chúng tôi <strong>sửa xong (are done)</strong>, bạn sẽ ngỡ chiếc điện thoại cũ của mình như mới tinh → chọn <strong>done</strong>."
            },
            {
              "num": 138,
              "type": "Ngữ pháp (Liên từ điều kiện)",
              "options": {
                "A": "whose",
                "B": "must",
                "C": "if",
                "D": "of"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. if</span></strong><br>• Nối hai mệnh đề đầy đủ (<code>Same-day service is often available</code> và <code>needed parts are in stock</code>) theo quan hệ điều kiện → cần liên từ điều kiện <strong>if</strong> (nếu)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "Press Release",
          "header": "FOR IMMEDIATE RELEASE • SACRAMENTO (July 28) — Hsing Market",
          "bodyHtml": "\n            <p>SACRAMENTO (July 28)—The Sacramento-based supermarket chain Hsing Market announced today that it is opening a branch <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span> in San Jose in October. It will occupy the building that once housed the Watson Office Superstore located at 1539 West Oak Street, which closed last year.</p>\n            <p style=\"margin-top: 10px;\">Hsing Market CEO Alice Tran said, “We are very excited to <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span> open a store in San Jose. <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span>. When the Watson building became available, we jumped on the opportunity to move in.”</p>\n            <p style=\"margin-top: 10px;\">As a neighborhood grocery store, Hsing Market prides itself on hiring applicants from the local community. Approximately 75 percent of all employees live within two miles of the store where they <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span>.</p>\n          ",
          "translation": "SACRAMENTO (28 tháng 7)—Chuỗi siêu thị có trụ sở tại Sacramento, Hsing Market, hôm nay thông báo sẽ khai trương một <strong>[139] địa điểm</strong> chi nhánh tại San Jose vào tháng 10. Chi nhánh sẽ đặt tại tòa nhà từng là trụ sở của Watson Office Superstore ở số 1539 đường West Oak, nơi đã đóng cửa vào năm ngoái.<br>Giám đốc điều hành Hsing Market, bà Alice Tran, cho biết: “Chúng tôi rất hào hứng khi <strong>[140] cuối cùng cũng</strong> mở được một cửa hàng tại San Jose. <strong>[141] Chúng tôi đã để mắt tới thành phố này suốt một thời gian khá dài.</strong> Khi tòa nhà Watson còn trống, chúng tôi đã nắm bắt ngay cơ hội để chuyển vào.”<br>Là một cửa hàng tạp hóa khu dân cư, Hsing Market tự hào tuyển dụng các ứng viên từ cộng đồng địa phương. Khoảng 75 phần trăm tổng số nhân viên sống trong phạm vi hai dặm tính từ cửa hàng nơi họ <strong>[142] làm việc</strong>.",
          "questions": [
            {
              "num": 139,
              "type": "Từ loại (Danh từ ghép)",
              "options": {
                "A": "location",
                "B": "locate",
                "C": "to locate",
                "D": "locating"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. location</span></strong><br>• Chỗ trống đứng sau mạo từ <code>a</code> và danh từ bổ nghĩa <code>branch</code> → cần danh từ chính tạo thành cụm danh từ ghép <code>a branch location</code> (một địa điểm/cơ sở chi nhánh) → chọn <strong>location</strong>."
            },
            {
              "num": 140,
              "type": "Từ vựng ngữ cảnh (Trạng từ)",
              "options": {
                "A": "finally",
                "B": "instead",
                "C": "likewise",
                "D": "suddenly"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. finally</span></strong><br>• Đọc kết hợp câu 141 tiếp theo (<em>chúng tôi đã để mắt đến thành phố này từ lâu, khi có mặt bằng liền chớp lấy cơ hội</em>) → công ty rất hào hứng vì <strong>cuối cùng cũng (finally)</strong> mở được cửa hàng tại San Jose."
            },
            {
              "num": 141,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "The store features a variety of fresh and prepared foods.",
                "B": "We hope that you will be able to join us at our grand-opening celebration.",
                "C": "We have had our eyes on the city for quite some time.",
                "D": "Our corporate headquarters will be renovated soon."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu trước thể hiện sự hào hứng khi cuối cùng mở cửa hàng tại San Jose; câu sau nói <em>'When the Watson building became available, we jumped on the opportunity to move in'</em> (vừa thấy tòa nhà trống là chớp cơ hội ngay).<br>• Đáp án <strong>C</strong> (<em>Chúng tôi đã để mắt tới thành phố này suốt một thời gian dài</em>) lý giải hoàn hảo vì sao họ lập tức chớp lấy mặt bằng đó."
            },
            {
              "num": 142,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "save",
                "B": "work",
                "C": "shop",
                "D": "register"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. work</span></strong><br>• Đoạn văn nói về chính sách tuyển dụng nhân viên địa phương (<em>hiring applicants from the local community</em>): khoảng 75% nhân viên sống trong bán kính 2 dặm quanh cửa hàng nơi họ <strong>làm việc (work)</strong>."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Web Page Information",
          "header": "About Leafi Cloth",
          "bodyHtml": "\n            <p>Tropick Textiles recently expanded the <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> of fabrics available on the market. In its quest to introduce environmentally friendly alternatives to cotton and other traditional fibers, the company <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span> a new fiber made from materials that are typically discarded. Tropick Textiles takes banana and pineapple leaves and combines them with bamboo fibers to create Leafi Cloth. The plants’ leaves are ordinarily disposed of <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span> the fruit is harvested. Tropick Textiles’ process prevents many leaves from entering a landfill, converting them instead into usable material. <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span>.</p>\n          ",
          "translation": "Tropick Textiles gần đây đã mở rộng <strong>[143] chủng loại</strong> vải hiện có trên thị trường. Trong nỗ lực giới thiệu các lựa chọn thay thế thân thiện với môi trường cho bông và các loại sợi truyền thống khác, công ty <strong>[144] đã phát triển</strong> một loại sợi mới làm từ các nguyên liệu thường bị bỏ đi. Tropick Textiles lấy lá chuối và lá dứa kết hợp với sợi tre để tạo ra vải Leafi Cloth. Lá của các loại cây này thường bị vứt bỏ <strong>[145] ngay sau khi</strong> trái cây được thu hoạch. Quy trình của Tropick Textiles giúp ngăn nhiều lá cây rơi vào bãi rác, thay vào đó biến chúng thành vật liệu hữu ích. <strong>[146] Loại vải bền chắc thu được là vật liệu thay thế phù hợp cho vải bông.</strong>",
          "questions": [
            {
              "num": 143,
              "type": "Từ vựng & Collocation",
              "options": {
                "A": "range",
                "B": "expense",
                "C": "strength",
                "D": "appearance"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. range</span></strong><br>• Collocation quen thuộc: <code>expand the range of + N</code> (mở rộng phạm vi / chủng loại sản phẩm).<br>• Nghĩa: Tropick Textiles gần đây đã mở rộng chủng loại vải trên thị trường → chọn <strong>range</strong>."
            },
            {
              "num": 144,
              "type": "Chia thì & Hòa hợp chủ – vị",
              "options": {
                "A": "are developed",
                "B": "has developed",
                "C": "will develop",
                "D": "to develop"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. has developed</span></strong><br>• Chủ ngữ <code>the company</code> là danh từ số ít và hành động mang nghĩa chủ động (công ty phát triển loại sợi mới, phía sau có tân ngữ <code>a new fiber</code>) → loại A (bị động, số nhiều) và D (thiếu động từ chính).<br>• Câu trước nói <em>recently expanded</em> và câu sau mô tả sản phẩm Leafi Cloth đã hoàn thiện → chia Hiện tại hoàn thành <strong>has developed</strong> (loại C. tương lai)."
            },
            {
              "num": 145,
              "type": "Ngữ pháp (Liên từ thời gian)",
              "options": {
                "A": "now",
                "B": "thus",
                "C": "even",
                "D": "once"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. once</span></strong><br>• Chỗ trống nối hai mệnh đề hoàn chỉnh (<code>The plants' leaves are ordinarily disposed of</code> và <code>the fruit is harvested</code>) → cần một liên từ.<br>• Chỉ có <strong>once</strong> (= <em>as soon as / after</em>: một khi / ngay sau khi) là liên từ phụ thuộc; A, B, C đều là trạng từ không nối được 2 mệnh đề."
            },
            {
              "num": 146,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "The resulting durable fabric is a suitable substitute for cotton cloth.",
                "B": "Inquiries regarding Leafi Cloth were directed to the sales department.",
                "C": "Tropick Textiles will celebrate its one-hundredth anniversary this year.",
                "D": "Manufacturing costs have been increasing for Tropick Textiles lately."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu liền trước nói quy trình biến lá cây thành <em>usable material</em> (vật liệu hữu ích), và đầu bài nêu mục tiêu tìm <em>alternatives to cotton</em> (vật liệu thay thế bông).<br>• Đáp án <strong>A</strong> (<em>Loại vải bền chắc thu được là vật liệu thay thế phù hợp cho vải bông</em>) bắt nối mượt cụm <code>The resulting durable fabric</code> và khép lại trọn vẹn mạch ý của bài."
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "title": "ETS 2024 – TEST 05 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "Article",
          "header": "Grocery Chain to Host Event • LEIGHTON (October 8)",
          "bodyHtml": "<p><strong>Grocery Chain to Host Event</strong></p><p style=\"margin-top: 10px;\">LEIGHTON (October 8)—Ohale Foods, one of the region's largest supermarket chains, is seeking to fill almost 100 open positions. For that reason, the company is holding a <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span> event on October 20. Job opportunities exist at all fourteen of Ohale's current stores. <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span>, Ohale is seeking employees for its new Westside location, which is still under construction. <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span>.</p><p style=\"margin-top: 10px;\">Those who <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span> the event should bring copies of their résumé to the Grand Ballroom of the Palace Suites Hotel between 10 A.M. and 7 P.M. No appointment is required.</p>",
          "translation": "<strong>Chuỗi siêu thị tổ chức sự kiện</strong><br>LEIGHTON (Ngày 8 tháng 10)—Ohale Foods, một trong những chuỗi siêu thị lớn nhất khu vực, đang tìm kiếm nhân sự cho gần 100 vị trí trống. Vì lý do đó, công ty sẽ tổ chức một sự kiện <strong>[131] tuyển dụng</strong> vào ngày 20 tháng 10. Các cơ hội việc làm có sẵn tại tất cả 14 cửa hàng hiện tại của Ohale. <strong>[132] Ngoài ra</strong>, Ohale cũng đang tìm kiếm nhân viên cho cơ sở Westside mới, hiện vẫn đang được xây dựng. <strong>[133] Lễ khai trương của cơ sở này dự kiến diễn ra vào giữa tháng 11.</strong><br>Những người <strong>[134] sẽ tham dự</strong> sự kiện nên mang theo bản sao sơ yếu lý lịch tới phòng Grand Ballroom thuộc Khách sạn Palace Suites từ 10 giờ sáng đến 7 giờ tối. Không cần đặt lịch hẹn trước.",
          "questions": [
            {
              "num": 131,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "manufacturing",
                "B": "hiring",
                "C": "political",
                "D": "sporting"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. hiring</span></strong><br>• Câu trước nêu công ty đang tìm cách lấp đầy gần 100 vị trí trống (<code>fill almost 100 open positions</code>) → cụm danh từ <code>hiring event</code> (sự kiện tuyển dụng) khớp hoàn toàn ngữ cảnh.<br>• Loại A (sản xuất), C (chính trị), D (thể thao)."
            },
            {
              "num": 132,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "If not",
                "B": "After all",
                "C": "Additionally",
                "D": "For example"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Additionally</span></strong><br>• Câu trước nói cơ hội việc làm có ở 14 cửa hàng hiện tại; câu này bổ sung thêm việc tuyển nhân viên cho chi nhánh Westside mới → cần trạng từ bổ sung ý <strong>Additionally</strong> (Ngoài ra / Thêm vào đó)."
            },
            {
              "num": 133,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Its grand opening is scheduled for mid-November.",
                "B": "Most applicants had prior experience.",
                "C": "Its appointment of Linda Okumu as its CEO has surprised analysts.",
                "D": "Local competitors cannot match its prices."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu liền trước nhắc tới cơ sở Westside mới đang được xây dựng (<code>its new Westside location, which is still under construction</code>).<br>• Câu <strong>A</strong> nối mạch trực tiếp bằng đại từ <code>Its</code> (= cơ sở mới đó): lễ khai trương dự kiến vào giữa tháng 11."
            },
            {
              "num": 134,
              "type": "Chia thì & Động từ chính",
              "options": {
                "A": "attending",
                "B": "to attend",
                "C": "attended",
                "D": "are attending"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. are attending</span></strong><br>• Mệnh đề quan hệ <code>Those who ______ the event</code> thiếu động từ chia thì → loại A (V-ing) và B (to-V).<br>• Bài báo viết ngày 8/10 nói về sự kiện diễn ra ngày 20/10 (tương lai gần) → loại C (quá khứ), chọn hiện tại tiếp diễn chỉ kế hoạch sắp tới <strong>are attending</strong>."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Instructions",
          "header": "Ajaz Water Filter Pitcher • Usage Instructions",
          "bodyHtml": "<p>Thank you for your purchase of an Ajaz Water Filter Pitcher. It is a wonderful solution for water that tastes great! To improve the effectiveness of the Ajaz Water Filter Pitcher, we <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> priming the filter before the first use. <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span>. Then screw the filter clockwise into the lid of the pitcher until it fits <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>. As you use the pitcher, remember that <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> water flow is a signal that the filter is becoming clogged and will need to be replaced soon.</p>",
          "translation": "Cảm ơn bạn đã mua Bình Lọc Nước Ajaz. Đây là giải pháp tuyệt vời cho nguồn nước có hương vị thơm ngon! Để cải thiện hiệu quả của Bình Lọc Nước Ajaz, chúng tôi <strong>[135] khuyên</strong> bạn nên tráng/mồi lõi lọc trước lần sử dụng đầu tiên. <strong>[136] Để làm điều này, hãy xả nước máy mát chảy qua lõi lọc trong ba phút.</strong> Sau đó vặn lõi lọc theo chiều kim đồng hồ vào nắp bình cho đến khi khớp <strong>[137] chặt</strong>. Trong quá trình sử dụng bình, hãy nhớ rằng dòng nước <strong>[138] chảy yếu đi</strong> là dấu hiệu cho thấy lõi lọc đang bị tắc và sẽ sớm cần thay thế.",
          "questions": [
            {
              "num": 135,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "tried",
                "B": "recommend",
                "C": "consider",
                "D": "started"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. recommend</span></strong><br>• Văn bản là hướng dẫn sử dụng sản phẩm, cấu trúc <code>recommend + V-ing</code> (khuyên / đề xuất làm gì) khớp cả ngữ pháp lẫn ý nghĩa: chúng tôi khuyên bạn tráng mồi lõi lọc trước khi dùng lần đầu."
            },
            {
              "num": 136,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Our filtration system will be redesigned within the next year.",
                "B": "Water use may be reduced by running your dishwasher less frequently.",
                "C": "To do this, run cool tap water through the filter for three minutes.",
                "D": "There are 150 liters of water in the main storage tank at all times."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu trước đề cập việc tráng mồi lõi lọc (<code>priming the filter</code>), câu sau bắt đầu bằng <code>Then screw the filter...</code> (Sau đó vặn lõi lọc...).<br>• Đáp án <strong>C</strong> bắt đầu bằng cụm nối <code>To do this</code> (= để tráng mồi lõi lọc), hướng dẫn bước thực hiện cụ thể giữa hai câu."
            },
            {
              "num": 137,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "extremely",
                "B": "highly",
                "C": "tightly",
                "D": "steadily"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. tightly</span></strong><br>• Cụm động từ tự nhiên khi lắp/vặn bộ phận: <code>fit tightly</code> (vừa khít, chắc chắn).<br>• Loại A (cực kỳ), B (rất cao), D (đều đặn)."
            },
            {
              "num": 138,
              "type": "Từ loại (Phân từ làm tính từ)",
              "options": {
                "A": "diminished",
                "B": "diminishes",
                "C": "diminish",
                "D": "diminishable"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. diminished</span></strong><br>• Mệnh đề sau <code>that</code> đã có động từ chính là <code>is</code>, nên cần tính từ bổ nghĩa cho cụm danh từ <code>water flow</code>.<br>• Chọn quá khứ phân từ dùng như tính từ <strong>diminished</strong> (<code>diminished water flow</code> = dòng nước bị giảm/chảy yếu đi)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "Policy",
          "header": "Returning merchandise • Abney Home Products",
          "bodyHtml": "<p><strong>Returning merchandise</strong></p><p style=\"margin-top: 10px;\">Abney Home Products is committed to providing outstanding service, and we guarantee the <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span> of all the products in our catalog. If you are not satisfied with a purchase, call our customer service line at 339-555-0177 to request a return authorization code. The service agent <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span> you for the invoice number from the package insert. <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span>. Please be aware that Abney Home Products is not <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> for postage on merchandise returns.</p>",
          "translation": "<strong>Trả lại hàng hóa</strong><br>Abney Home Products cam kết cung cấp dịch vụ xuất sắc và chúng tôi đảm bảo <strong>[139] tình trạng</strong> của tất cả sản phẩm trong danh mục của mình. Nếu quý khách không hài lòng với đơn hàng, hãy gọi đường dây chăm sóc khách hàng theo số 339-555-0177 để yêu cầu mã ủy quyền trả hàng. Nhân viên hỗ trợ <strong>[140] sẽ hỏi</strong> quý khách số hóa đơn trên tờ phiếu kèm trong kiện hàng. <strong>[141] Khi gửi trả sản phẩm, hãy nhớ đính kèm mã ủy quyền.</strong> Xin lưu ý rằng Abney Home Products không <strong>[142] chịu trách nhiệm</strong> về cước phí bưu điện cho hàng hóa gửi trả.",
          "questions": [
            {
              "num": 139,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "condition",
                "B": "object",
                "C": "explanation",
                "D": "preview"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. condition</span></strong><br>• Nghĩa câu: chúng tôi đảm bảo <strong>tình trạng</strong> (<code>condition</code>) của mọi sản phẩm trong danh mục.<br>• Loại B (vật thể), C (lời giải thích), D (bản xem trước)."
            },
            {
              "num": 140,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "asked",
                "B": "is asking",
                "C": "has asked",
                "D": "will ask"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. will ask</span></strong><br>• Câu trước đặt giả định điều kiện: <em>If you are not satisfied..., call our customer service line...</em> → kết quả sẽ xảy ra khi khách gọi là nhân viên <strong>sẽ hỏi</strong> số hóa đơn → chọn thì tương lai đơn <strong>will ask</strong>."
            },
            {
              "num": 141,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Our employees have software training and are skilled at resolving problems.",
                "B": "To cancel a furniture delivery, please call within 24 hours of ordering.",
                "C": "When you send back the product, be sure to include the authorization code.",
                "D": "The catalog has sections for kitchen goods, lighting, appliances, and more."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu trước nhắc việc xin mã ủy quyền trả hàng (<code>return authorization code</code>); câu sau lưu ý về phí bưu điện khi gửi trả hàng (<code>postage on merchandise returns</code>).<br>• Câu <strong>C</strong> nối liền hai ý: khi gửi trả sản phẩm (<code>send back the product</code>), nhớ kèm theo mã ủy quyền (<code>the authorization code</code>)."
            },
            {
              "num": 142,
              "type": "Từ loại",
              "options": {
                "A": "responsibly",
                "B": "responsible",
                "C": "responsibility",
                "D": "responsibleness"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. responsible</span></strong><br>• Sau động từ to-be <code>is not</code> và trước giới từ <code>for</code> → dùng cấu trúc quen thuộc <code>be responsible for</code> (chịu trách nhiệm về) → chọn tính từ <strong>responsible</strong>."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Memo",
          "header": "To: All Employees • From: Marina Papantonio, Safety Liaison • Date: November 12 • Subject: Safety Training",
          "bodyHtml": "<p>It is time once again for our annual safety training workshop. This year, training will focus on digital safety measures, like avoiding scams and protecting against cyberattacks. Our technology experts already have installed new programs throughout our company's information system to reduce risk. <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span>, we all need to understand how the programs work and what to do when a problem arises.</p><p style=\"margin-top: 10px;\">To accommodate <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span>, several workshops will be conducted throughout the upcoming week. You can register for any one of these <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span> on our company's intranet page. Just click on the link for \"Safety Training.\"</p><p style=\"margin-top: 10px;\"><span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span>. If you are unable to take part in any of the scheduled workshops for any reason, you must inform your supervisor.</p>",
          "translation": "Lại đến thời điểm tổ chức hội thảo đào tạo an toàn thường niên của chúng ta. Năm nay, chương trình đào tạo sẽ tập trung vào các biện pháp an toàn kỹ thuật số, như tránh lừa đảo và bảo vệ khỏi các cuộc tấn công mạng. Các chuyên gia công nghệ của chúng ta đã cài đặt các chương trình mới trên toàn bộ hệ thống thông tin công ty để giảm thiểu rủi ro. <strong>[143] Tuy nhiên</strong>, tất cả chúng ta vẫn cần hiểu cách các chương trình đó hoạt động và phải làm gì khi sự cố phát sinh.<br>Để đáp ứng lịch trình của <strong>[144] tất cả mọi người</strong>, nhiều buổi hội thảo sẽ được tổ chức trong suốt tuần tới. Bạn có thể đăng ký bất kỳ <strong>[145] buổi tập huấn</strong> nào trong số này trên trang mạng nội bộ của công ty. Chỉ cần nhấp vào đường dẫn \"Safety Training\".<br><strong>[146] Vui lòng cố gắng hết sức để đăng ký tham gia.</strong> Nếu vì bất kỳ lý do gì bạn không thể tham dự bất kỳ buổi hội thảo nào đã lên lịch, bạn phải thông báo cho người giám sát của mình.",
          "questions": [
            {
              "num": 143,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "If so",
                "B": "However",
                "C": "Otherwise",
                "D": "In that case"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. However</span></strong><br>• Hai câu mang quan hệ tương phản: chuyên gia công nghệ <em>đã</em> cài đặt phần mềm giảm rủi ro rồi, <strong>tuy nhiên</strong> tất cả nhân viên vẫn cần hiểu cách dùng và xử lý khi có sự cố → chọn <strong>However</strong>."
            },
            {
              "num": 144,
              "type": "Đại từ quy chiếu",
              "options": {
                "A": "itself",
                "B": "his",
                "C": "whose",
                "D": "everyone"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. everyone</span></strong><br>• Chỗ trống làm tân ngữ cho ngoại động từ <code>accommodate</code> (đáp ứng nhu cầu/lịch trình của ai). Thông báo gửi tới toàn bộ nhân viên (<code>To: All Employees</code>) nên tổ chức nhiều buổi để đáp ứng <strong>everyone</strong> (tất cả mọi người)."
            },
            {
              "num": 145,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "sessions",
                "B": "positions",
                "C": "conferences",
                "D": "competitions"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. sessions</span></strong><br>• Cụm <code>these ______</code> quy chiếu về <code>several workshops</code> ở câu liền trước → dùng danh từ đồng nghĩa trong ngữ cảnh đào tạo là <strong>sessions</strong> (các buổi học/buổi tập huấn)."
            },
            {
              "num": 146,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Cyberattacks are on the rise.",
                "B": "The training is held each summer.",
                "C": "Please make every effort to sign up.",
                "D": "Last year's program was canceled."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Đoạn 2 hướng dẫn cách đăng ký, câu sau chỗ trống nói: <em>Nếu bạn không thể tham gia vì bất kỳ lý do gì, bạn phải báo với cấp trên</em>.<br>• Câu <strong>C</strong> (Hãy cố gắng hết sức để đăng ký) mở đoạn kết cực kỳ logic trước câu ngoại lệ. (Loại B vì ngày gửi thư là November 12, không phải mùa hè)."
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "title": "ETS 2024 – TEST 06 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "Advertisement",
          "header": "Estella Guitar Lessons: Play with the Best",
          "bodyHtml": "<p><strong>Estella Guitar Lessons: Play with the Best</strong></p><p style=\"margin-top: 10px;\">Whether you play acoustic guitar <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span> electric, taking lessons with an Estella Guitar teacher is the best way to improve your ability. With years of experience crafting playing techniques, <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> qualified instructors can tailor lessons to focus on the skills you want to fine-tune. Receive a customized learning plan to set goals and overcome the challenges that cause many players to get discouraged. <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span>. An Estella Guitar teacher will help boost your confidence.</p><p style=\"margin-top: 10px;\">At Estella Guitar, we believe that playing music is a way of expressing yourself. <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>, we will help you go beyond the familiar chords and riffs to develop your own identity as a musician. Ready to get started? Visit www.estellaguitar.com/lessons to get matched with the right instructor for you!</p>",
          "translation": "<strong>Khóa Học Guitar Estella: Chơi Cùng Những Người Giỏi Nhất</strong><br>Dù bạn chơi guitar thùng <strong>[131] hay</strong> guitar điện, việc học cùng giáo viên của Estella Guitar là cách tốt nhất để nâng cao năng lực của bạn. Với nhiều năm kinh nghiệm rèn giũa kỹ thuật chơi đàn, các giảng viên giàu chuyên môn <strong>[132] của chúng tôi</strong> có thể thiết kế bài học riêng nhằm tập trung vào những kỹ năng bạn muốn trau chuốt. Hãy nhận một lộ trình học tập cá nhân hóa để đặt mục tiêu và vượt qua những thử thách khiến nhiều người chơi nản lòng. <strong>[133] Nguồn hỗ trợ tốt nhất dành cho bạn với tư cách người học là một chuyên gia hướng dẫn quá trình tiến bộ của bạn.</strong> Một giáo viên của Estella Guitar sẽ giúp nâng cao sự tự tin cho bạn.<br>Tại Estella Guitar, chúng tôi tin rằng chơi nhạc là một cách thể hiện bản thân. <strong>[134] Với tinh thần đó</strong>, chúng tôi sẽ giúp bạn vượt ra khỏi những hợp âm và đoạn riff quen thuộc để xây dựng bản sắc âm nhạc riêng. Sẵn sàng bắt đầu chưa? Hãy truy cập www.estellaguitar.com/lessons để được kết nối với giảng viên phù hợp nhất cho bạn!",
          "questions": [
            {
              "num": 131,
              "type": "Ngữ pháp (Liên từ tương quan)",
              "options": {
                "A": "is",
                "B": "or",
                "C": "likely",
                "D": "from"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. or</span></strong><br>• Cấu trúc liên từ tương quan cố định: <code>Whether A or B</code> (Dù là A hay B: dù bạn chơi guitar acoustic <strong>hay</strong> guitar điện) → chọn <strong>or</strong>."
            },
            {
              "num": 132,
              "type": "Đại từ & Tính từ sở hữu",
              "options": {
                "A": "our",
                "B": "ourselves",
                "C": "ours",
                "D": "us"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. our</span></strong><br>• Đứng trước cụm danh từ <code>qualified instructors</code> (các giảng viên có chuyên môn) → cần tính từ sở hữu <strong>our</strong> (của chúng tôi)."
            },
            {
              "num": 133,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Contact a technician for questions about repairs.",
                "B": "A high-quality instrument will help you to perform at your best.",
                "C": "The best resource for you as a learner is an expert to guide your progress.",
                "D": "It took them several years to master their instruments."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu trước nói về việc vượt qua thử thách khiến người học dễ nản lòng; câu sau nói <em>Một giáo viên của Estella Guitar sẽ giúp tăng sự tự tin của bạn</em>.<br>• Câu <strong>C</strong> bắc cầu hoàn hảo: nguồn hỗ trợ tốt nhất cho người học chính là một chuyên gia dẫn dắt quá trình tiến bộ (<code>an expert</code> nối trực tiếp với <code>An Estella Guitar teacher</code>)."
            },
            {
              "num": 134,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "So far",
                "B": "With that in mind",
                "C": "On a different note",
                "D": "At that point"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. With that in mind</span></strong><br>• Câu trước nêu triết lý của trung tâm (<em>chơi nhạc là cách thể hiện bản thân</em>); câu sau nêu hành động dựa trên triết lý đó (<em>giúp bạn xây dựng bản sắc âm nhạc riêng</em>) → chọn <strong>With that in mind</strong> (Với suy nghĩ/tinh thần đó)."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Policy",
          "header": "Vernico Furniture • In-home Delivery Policy",
          "bodyHtml": "<p>In-home delivery takes approximately one week after an order is shipped from our warehouse. The actual time may vary based on the location of your <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> and your availability for accepting the item. Vernico Furniture will work with a carrier <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span> an appointment that is convenient for you. Typical hours are Monday through Friday between 8 A.M. and 5 P.M., <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span> evening appointments can often be arranged. Upon arrival at your home, the item will be placed in the location you desire. <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span>. Assembly is included as well.</p>",
          "translation": "Dịch vụ giao hàng tận nhà mất khoảng một tuần sau khi đơn hàng được xuất khỏi kho của chúng tôi. Thời gian thực tế có thể thay đổi tùy thuộc vào vị trí <strong>[135] nơi cư trú</strong> của quý khách và thời gian thuận tiện để nhận hàng. Vernico Furniture sẽ phối hợp với đơn vị vận chuyển <strong>[136] để sắp xếp</strong> một lịch hẹn phù hợp với quý khách. Khung giờ thông thường là từ thứ Hai đến thứ Sáu, giữa 8 giờ sáng và 5 giờ chiều, <strong>[137] mặc dù</strong> các lịch hẹn buổi tối thường vẫn có thể được thu xếp. Khi đến nhà quý khách, sản phẩm sẽ được đặt vào vị trí quý khách mong muốn. <strong>[138] Toàn bộ vật liệu đóng gói sẽ được thu dọn sạch sẽ.</strong> Dịch vụ lắp ráp cũng đã được bao gồm.",
          "questions": [
            {
              "num": 135,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "garden",
                "B": "records",
                "C": "residence",
                "D": "organization"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. residence</span></strong><br>• Chủ đề là chính sách giao hàng tận nhà (<code>In-home delivery</code>, <code>Upon arrival at your home</code>) → thời gian phụ thuộc vào vị trí <strong>nơi ở / nhà riêng</strong> của khách hàng → chọn <strong>residence</strong>."
            },
            {
              "num": 136,
              "type": "Ngữ pháp (To-V chỉ mục đích)",
              "options": {
                "A": "to schedule",
                "B": "is scheduling",
                "C": "as a schedule",
                "D": "that scheduled"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to schedule</span></strong><br>• Câu đã có động từ chính là <code>will work</code> (loại B). Cần cụm động từ nguyên mẫu chỉ mục đích <code>to schedule an appointment</code> (để sắp xếp một lịch hẹn)."
            },
            {
              "num": 137,
              "type": "Ngữ pháp (Liên từ)",
              "options": {
                "A": "if so",
                "B": "when",
                "C": "though",
                "D": "in the meantime"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. though</span></strong><br>• Nối hai mệnh đề mang nghĩa tương phản (giờ thông thường là 8h–17h thứ Hai–Sáu, <em>mặc dù/nhưng</em> vẫn có thể hẹn buổi tối) → cần liên từ <strong>though</strong>. (Loại A, D vì là trạng từ, không nối trực tiếp hai mệnh đề sau dấu phẩy; loại B vì sai nghĩa)."
            },
            {
              "num": 138,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "When buying a home, location is extremely important.",
                "B": "Refinishing furniture is a form of art.",
                "C": "Furnished apartments can be found online.",
                "D": "All packing materials will be removed."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Các câu cuối liệt kê trọn gói quyền lợi khi giao hàng tới nhà: đặt sản phẩm đúng vị trí mong muốn → <strong>thu dọn toàn bộ vật liệu đóng gói (D)</strong> → bao gồm cả lắp ráp (<code>Assembly is included as well</code>). Các đáp án A, B, C đều lạc đề."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "E-mail",
          "header": "To: Thao Pham • From: Leena Montoya (Academe Media) • Date: April 17 • Subject: Subscription",
          "bodyHtml": "<p style=\"margin-bottom: 10px;\">Dear Mr. Pham,</p><p><span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span>. Your subscription to <em>Medical Innovations Quarterly</em> has been canceled. <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span> May 1, you will no longer receive the print edition.</p><p style=\"margin-top: 10px;\">We hope that you will consider once again becoming a <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span> of our publications. Academe Media publishes many high-quality scientific journals in addition to <em>Medical Innovations Quarterly</em>. Should you wish to subscribe to one by May 31, we can offer you a two-year subscription at the annual rate. Visit www.academemedia.com/shop and enter the code DOUBLE <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> checkout.</p><p style=\"margin-top: 10px;\">If you have any feedback that could help us improve our products or services, please call me directly at 212-555-0122.</p><p style=\"margin-top: 10px;\">Sincerely,<br>Leena Montoya<br>Customer Service Manager, Academe Media</p>",
          "translation": "Kính gửi ông Pham,<br><strong>[139] Chúng tôi đã xử lý yêu cầu của ông.</strong> Gói đăng ký tạp chí <em>Medical Innovations Quarterly</em> của ông đã được hủy. <strong>[140] Bắt đầu từ</strong> ngày 1 tháng 5, ông sẽ không còn nhận bản in nữa.<br>Chúng tôi hy vọng ông sẽ cân nhắc một lần nữa trở thành <strong>[141] độc giả</strong> các ấn phẩm của chúng tôi. Academe Media xuất bản nhiều tạp chí khoa học chất lượng cao bên cạnh <em>Medical Innovations Quarterly</em>. Nếu ông muốn đăng ký một ấn phẩm trước ngày 31 tháng 5, chúng tôi có thể ưu đãi cho ông gói đăng ký hai năm với mức giá của một năm. Hãy truy cập www.academemedia.com/shop và nhập mã DOUBLE <strong>[142] khi</strong> thanh toán.<br>Nếu ông có bất kỳ góp ý nào giúp chúng tôi cải thiện sản phẩm hoặc dịch vụ, vui lòng gọi trực tiếp cho tôi theo số 212-555-0122.<br>Trân trọng, Leena Montoya",
          "questions": [
            {
              "num": 139,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Thank you for your timely order.",
                "B": "We have processed your request.",
                "C": "This is a payment reminder.",
                "D": "Please contact us to update your information."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu liền sau thông báo: <em>Gói đăng ký tạp chí của ông đã được hủy</em> (<code>has been canceled</code>) → câu mở đầu hợp lý nhất là xác nhận <strong>Chúng tôi đã xử lý yêu cầu của ông (B)</strong>."
            },
            {
              "num": 140,
              "type": "Ngữ pháp (Giới từ / Phân từ)",
              "options": {
                "A": "Starts",
                "B": "Started",
                "C": "Starter",
                "D": "Starting"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Starting</span></strong><br>• Cụm chỉ mốc thời gian chuẩn trong tiếng Anh thương mại: <code>Starting + [mốc thời gian]</code> = Bắt đầu từ ngày 1 tháng 5."
            },
            {
              "num": 141,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "distributor",
                "B": "producer",
                "C": "reader",
                "D": "teacher"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. reader</span></strong><br>• Người nhận là khách hàng từng đăng ký tạp chí (<code>publications</code>, <code>scientific journals</code>) → công ty hy vọng ông sẽ lại trở thành <strong>độc giả</strong> (<code>reader</code>) các ấn phẩm của họ."
            },
            {
              "num": 142,
              "type": "Ngữ pháp (Giới từ)",
              "options": {
                "A": "until",
                "B": "upon",
                "C": "without",
                "D": "next"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. upon</span></strong><br>• Cụm cố định trong mua sắm trực tuyến: <code>upon checkout</code> (khi thanh toán / lúc hoàn tất đơn hàng)."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Information",
          "header": "Commercial Kitchen Refrigerator Guidelines",
          "bodyHtml": "<p>In a commercial kitchen, all refrigerators are required to have a thermometer that <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> from 0°F (-18°C) to 220°F (104°C). To prevent the growth of bacteria, refrigerated foods must be stored at 41°F (5°C) or below. The head chef is responsible for checking these thermometers throughout the day to ensure that the kitchen is in compliance at all times.</p><p style=\"margin-top: 10px;\">Also important to consider is <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span>. Thermometers should always be located in the warmest spot in the refrigerator. <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span>. This location is also appropriate because it allows the thermometer to be easily <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> as soon as the door is opened.</p>",
          "translation": "Trong bếp ăn thương mại, tất cả các tủ lạnh đều bắt buộc phải có một nhiệt kế có dải đo <strong>[143] dao động</strong> từ 0°F (-18°C) đến 220°F (104°C). Để ngăn ngừa sự phát triển của vi khuẩn, thực phẩm làm lạnh phải được bảo quản ở mức 41°F (5°C) trở xuống. Bếp trưởng chịu trách nhiệm kiểm tra các nhiệt kế này trong suốt cả ngày để đảm bảo nhà bếp luôn tuân thủ quy định.<br>Một yếu tố quan trọng khác cần cân nhắc là <strong>[144] vị trí đặt</strong>. Nhiệt kế nên luôn được đặt ở điểm ấm nhất trong tủ lạnh. <strong>[145] Vị trí này thường nằm ở mặt trong của cánh cửa.</strong> Vị trí này cũng rất thích hợp vì nó giúp nhiệt kế dễ dàng <strong>[146] được nhìn thấy</strong> ngay khi cửa tủ được mở ra.",
          "questions": [
            {
              "num": 143,
              "type": "Chia thì & Hòa hợp chủ vị",
              "options": {
                "A": "ranges",
                "B": "ranger",
                "C": "ranged",
                "D": "ranging"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. ranges</span></strong><br>• Mệnh đề quan hệ <code>that ______ from 0°F to 220°F</code> mô tả tiêu chuẩn/quy định chung hiện tại và bổ nghĩa cho danh từ số ít <code>a thermometer</code> → chia hiện tại đơn số ít <strong>ranges</strong> (dao động trong khoảng)."
            },
            {
              "num": 144,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "size",
                "B": "safety",
                "C": "reliability",
                "D": "placement"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. placement</span></strong><br>• Câu liền sau giải thích ngay: <em>Nhiệt kế luôn phải được đặt ở điểm ấm nhất trong tủ lạnh</em> (<code>located in the warmest spot</code>) → yếu tố quan trọng cần cân nhắc chính là <strong>vị trí đặt</strong> (<code>placement</code>)."
            },
            {
              "num": 145,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Remove them carefully.",
                "B": "This is typically inside the door.",
                "C": "It should be kept cool at all times.",
                "D": "They can also be purchased in bulk."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu trước nói về điểm ấm nhất trong tủ lạnh (<code>the warmest spot</code>); câu sau nhắc <code>This location</code> và <code>as soon as the door is opened</code> (ngay khi mở cửa tủ).<br>• Đáp án <strong>B</strong> (Vị trí này thường là ở mặt trong cánh cửa) giải thích chính xác <code>the warmest spot</code> và tạo mắt xích trực tiếp với chi tiết mở cửa tủ ở câu sau."
            },
            {
              "num": 146,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "sold",
                "B": "seen",
                "C": "repaired",
                "D": "removed"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. seen</span></strong><br>• Đoạn 1 nêu bếp trưởng phải kiểm tra nhiệt kế suốt cả ngày → đặt nhiệt kế ở mặt trong cánh cửa giúp nó dễ dàng <strong>được nhìn thấy</strong> (<code>be easily seen</code>) ngay khi mở cửa tủ."
            }
          ]
        }
      ]
    },
    {
      "id": 7,
      "title": "ETS 2024 – TEST 07 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "E-mail",
          "header": "To: Naomi Richter • From: Watanu Sakamoto (RHN Imports) • Date: 23 November • Subject: Follow-up • Attachment: Logistics coordinator description",
          "bodyHtml": "<p style=\"margin-bottom: 10px;\">Dear Ms. Richter,</p><p>Thank you for coming to our office to interview for the assistant import manager position last week. We were impressed with your credentials and enthusiasm. <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span> we are moving ahead with another candidate, we would like to offer you a different position that just became available: logistics coordinator.</p><p style=\"margin-top: 10px;\"><span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span>. The attached document contains the detailed job description and pay rate. This <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span> has not yet been posted publicly. If you are <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>, please let me know by the end of this week.</p><p style=\"margin-top: 10px;\">Sincerely,<br>Watanu Sakamoto<br>Human Resource Manager, RHN Imports</p>",
          "translation": "Kính gửi cô Richter,<br>Cảm ơn cô đã đến văn phòng chúng tôi phỏng vấn cho vị trí trợ lý quản lý nhập khẩu vào tuần trước. Chúng tôi rất ấn tượng với năng lực và sự nhiệt huyết của cô. <strong>[131] Mặc dù</strong> chúng tôi đang tiến hành với một ứng viên khác, chúng tôi muốn đề nghị cô một vị trí khác vừa mới mở: điều phối viên hậu cần.<br><strong>[132] Kinh nghiệm và bộ kỹ năng của cô khiến cô trở thành ứng viên rất phù hợp.</strong> Tài liệu đính kèm chứa mô tả công việc chi tiết và mức lương. <strong>[133] Cơ hội</strong> này vẫn chưa được đăng tuyển công khai. Nếu cô <strong>[134] quan tâm</strong>, vui lòng cho tôi biết trước cuối tuần này.<br>Trân trọng, Watanu Sakamoto",
          "questions": [
            {
              "num": 131,
              "type": "Ngữ pháp (Liên từ)",
              "options": {
                "A": "Rather",
                "B": "Although",
                "C": "Similarly",
                "D": "Consequently"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Although</span></strong><br>• Câu có hai mệnh đề đầy đủ ngăn cách bởi dấu phẩy (<code>we are moving ahead..., we would like to offer...</code>) nên cần một <strong>liên từ</strong> đứng đầu (loại các trạng từ A, C, D).<br>• Hai mệnh đề tương phản ý nghĩa → chọn <strong>Although</strong> (Mặc dù)."
            },
            {
              "num": 132,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "There are several other internal applicants.",
                "B": "Unfortunately, the position is no longer available.",
                "C": "My assistant will schedule your second interview.",
                "D": "Your experience and skill set make you a great fit."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Cuối đoạn 1 đề nghị cô Richter vị trí điều phối viên hậu cần; đoạn 2 gửi kèm mô tả công việc và mức lương.<br>• Câu <strong>D</strong> (Kinh nghiệm và kỹ năng của cô rất phù hợp) giải thích lý do đề xuất vị trí này. Loại B (mâu thuẫn), loại C (vì cuối thư mới hỏi xem cô có quan tâm không), loại A (lệch mạch vì công việc còn chưa đăng tuyển)."
            },
            {
              "num": 133,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "opportunity",
                "B": "authorization",
                "C": "application",
                "D": "capacity"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. opportunity</span></strong><br>• Cụm <code>This ______ has not yet been posted publicly</code> nói về vị trí tuyển dụng vừa mở → chọn <strong>opportunity</strong> (cơ hội việc làm)."
            },
            {
              "num": 134,
              "type": "Từ loại (Tính từ -ing/-ed)",
              "options": {
                "A": "interest",
                "B": "interests",
                "C": "interested",
                "D": "interesting"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. interested</span></strong><br>• Sau <code>If you are</code>, mô tả cảm xúc/sự quan tâm của người (<code>you</code>) → dùng tính từ đuôi -ed <strong>interested</strong> (quan tâm / hứng thú)."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Notice",
          "header": "The Oakville Horticulture Club • Plant Sale",
          "bodyHtml": "<p>The Oakville Horticulture Club <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> a plant sale on Saturday, 9 September. The sale will be held from 9:00 A.M. to 4:00 P.M. at the Oakville Community Centre at 478 Hill Avenue. There will be great deals on hanging baskets, grasses, and herbs. <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span>. We <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span> have a delicious selection of fruits and vegetables available for purchase. Enjoy live talks and demonstrations <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> the day. For more information, visit the Oakville Horticulture Web site: www.oakvillehorticultureclub.co.uk/events.</p>",
          "translation": "Câu lạc bộ Làm vườn Oakville <strong>[135] sẽ tổ chức</strong> một buổi bán cây cảnh vào thứ Bảy, ngày 9 tháng 9. Buổi bán hàng sẽ diễn ra từ 9 giờ sáng đến 4 giờ chiều tại Trung tâm Cộng đồng Oakville ở số 478 Đại lộ Hill. Sẽ có nhiều ưu đãi tuyệt vời cho các giỏ hoa treo, cỏ cảnh và thảo mộc. <strong>[136] Hãy đến sớm để có được lựa chọn tốt nhất.</strong> Chúng tôi <strong>[137] cũng</strong> có nhiều loại trái cây và rau củ tươi ngon được bày bán. Hãy thưởng thức các buổi trò chuyện và trình diễn trực tiếp <strong>[138] trong suốt</strong> cả ngày. Để biết thêm thông tin, hãy truy cập trang web của Oakville Horticulture: www.oakvillehorticultureclub.co.uk/events.",
          "questions": [
            {
              "num": 135,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "host",
                "B": "hosted",
                "C": "is hosting",
                "D": "has hosted"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. is hosting</span></strong><br>• Câu sau chia tương lai (<code>The sale will be held</code>) chứng tỏ sự kiện chưa diễn ra (loại B, D); chủ ngữ <code>The Oakville Horticulture Club</code> là số ít (loại A).<br>• Chọn thì hiện tại tiếp diễn chỉ lịch trình sắp tới: <strong>is hosting</strong>."
            },
            {
              "num": 136,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Come early to get the best selection.",
                "B": "Plants help make your home beautiful.",
                "C": "Join the club for a discount on local garden tours.",
                "D": "The community center was just renovated."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu trước quảng bá các mặt hàng giảm giá hấp dẫn (<code>great deals on hanging baskets, grasses, and herbs</code>) → câu <strong>A</strong> kêu gọi khách hàng <em>Hãy đến sớm để chọn được những sản phẩm đẹp nhất</em>, nối mạch tự nhiên với câu sau (<code>We also have a delicious selection...</code>)."
            },
            {
              "num": 137,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "later",
                "B": "also",
                "C": "nearly",
                "D": "merely"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. also</span></strong><br>• Ngoài cây cảnh và thảo mộc ở câu trước, sự kiện <strong>cũng</strong> (<code>also</code>) bán thêm trái cây và rau củ tươi ngon."
            },
            {
              "num": 138,
              "type": "Ngữ pháp (Giới từ)",
              "options": {
                "A": "within",
                "B": "forward",
                "C": "following",
                "D": "throughout"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. throughout</span></strong><br>• Cụm giới từ chỉ thời gian quen thuộc: <code>throughout the day</code> (trong suốt cả ngày)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "Letter",
          "header": "July 2 • To: Mr. Arakaki • From: Amalia Villalobos, Director of Transportation",
          "bodyHtml": "<p style=\"margin-bottom: 10px;\">Dear Mr. Arakaki:</p><p>I am writing to inform you of scheduled road maintenance on Briggs Avenue. Beginning on July 15, Briggs Avenue <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span> reduced to one lane from Elm Street to Bay Road. <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span>. Although your <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span> is not located in this section of Briggs Avenue, traffic on most of the street will move more slowly than usual while work is being performed. You may <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> consider advising your employees to take alternate routes to work during this time. The project is expected to be completed on or before October 22. Thank you for your cooperation and assistance.</p><p style=\"margin-top: 10px;\">Sincerely,<br>Amalia Villalobos<br>Director of Transportation<br>Enclosure</p>",
          "translation": "Kính gửi ông Arakaki,<br>Tôi viết thư này để thông báo với ông về kế hoạch bảo trì đường bộ trên Đại lộ Briggs. Bắt đầu từ ngày 15 tháng 7, Đại lộ Briggs <strong>[139] sẽ bị</strong> thu hẹp còn một làn đường từ Phố Elm đến Đường Bay. <strong>[140] Vui lòng xem bản đồ đính kèm về khu vực bị ảnh hưởng.</strong> Mặc dù <strong>[141] doanh nghiệp</strong> của ông không nằm trong đoạn đường này của Đại lộ Briggs, giao thông trên phần lớn tuyến đường sẽ di chuyển chậm hơn bình thường trong lúc thi công. <strong>[142] Do đó</strong>, ông có thể cân nhắc khuyên nhân viên của mình đi theo các tuyến đường thay thế khi đi làm trong thời gian này. Dự án dự kiến hoàn thành vào hoặc trước ngày 22 tháng 10. Cảm ơn sự hợp tác và hỗ trợ của ông.<br>Trân trọng, Amalia Villalobos (Giám đốc Sở Giao thông) • Đính kèm",
          "questions": [
            {
              "num": 139,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "was",
                "B": "will be",
                "C": "can be",
                "D": "has been"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. will be</span></strong><br>• Ngày gửi thư là <code>July 2</code>, trong khi thời điểm bắt đầu thu hẹp làn đường là <code>Beginning on July 15</code> (tương lai) → chia bị động thì tương lai đơn <strong>will be</strong> (<code>will be reduced</code>)."
            },
            {
              "num": 140,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Briggs Avenue is only two miles away.",
                "B": "The event will take place on Elm Street.",
                "C": "Please refer to the enclosed map of the affected area.",
                "D": "However, all city services will close during this time."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Chú ý manh mối cực đắt ở cuối thư có dòng <code>Enclosure</code> (Tài liệu đính kèm) và câu trước vừa nêu đoạn đường bị thu hẹp → câu <strong>C</strong> (Vui lòng tham khảo bản đồ đính kèm về khu vực bị ảnh hưởng) khớp hoàn toàn."
            },
            {
              "num": 141,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "mailbox",
                "B": "school",
                "C": "signage",
                "D": "business"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. business</span></strong><br>• Câu liền sau nhắc đến việc khuyên nhân viên của ông đi đường khác (<code>advising your employees to take alternate routes to work</code>) → ông Arakaki điều hành một <strong>doanh nghiệp / cơ sở kinh doanh</strong> (<code>business</code>)."
            },
            {
              "num": 142,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "fortunately",
                "B": "instead",
                "C": "likewise",
                "D": "therefore"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. therefore</span></strong><br>• Câu trước nêu nguyên nhân (giao thông sẽ chậm hơn bình thường khi thi công); câu này nêu hệ quả/gợi ý hợp lý (khuyên nhân viên đi tuyến đường khác) → chọn trạng từ chỉ kết quả <strong>therefore</strong> (do đó / vì vậy)."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Article",
          "header": "Franklin Planetarium to Move Downtown • June 3",
          "bodyHtml": "<p><strong>Franklin Planetarium to Move Downtown</strong></p><p style=\"margin-top: 10px;\">(June 3)—After 48 years in its present location on Mayfield's south side, the Franklin Planetarium is moving to a new home. Construction is underway on the downtown facility, part of a complex that includes the new Natural History Museum. Both <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> are expected to open to the public next September.</p><p style=\"margin-top: 10px;\">The current planetarium's main attraction is a 300-seat theater, where visitors can view projections of stars and planets on the dome above. <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span> a larger theater, the new planetarium will feature an upgraded digital projection system. <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span>. Visitors will be able <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> the night sky more clearly and explore other planets and galaxies through new, interactive displays.</p>",
          "translation": "<strong>Cung Thiên Văn Franklin Chuyển Về Khu Trung Tâm</strong><br>(Ngày 3 tháng 6)—Sau 48 năm ở vị trí hiện tại phía nam Mayfield, Cung Thiên văn Franklin sắp chuyển sang ngôi nhà mới. Công tác xây dựng đang được tiến hành tại cơ sở ở khu trung tâm, thuộc một tổ hợp bao gồm cả Bảo tàng Lịch sử Tự nhiên mới. Cả hai <strong>[143] tòa nhà</strong> dự kiến sẽ mở cửa đón công chúng vào tháng 9 năm tới.<br>Điểm thu hút chính của cung thiên văn hiện tại là nhà hát 300 chỗ ngồi, nơi du khách có thể xem hình ảnh chiếu các vì sao và hành tinh trên mái vòm phía trên. <strong>[144] Bên cạnh</strong> một nhà hát lớn hơn, cung thiên văn mới sẽ trang bị hệ thống trình chiếu kỹ thuật số nâng cấp. <strong>[145] Cũng sẽ có không gian cho ba triển lãm ngắn hạn nữa.</strong> Du khách sẽ có thể <strong>[146] ngắm nhìn</strong> bầu trời đêm rõ nét hơn và khám phá các hành tinh, thiên hà khác thông qua các màn hình tương tác mới.",
          "questions": [
            {
              "num": 143,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "trails",
                "B": "buildings",
                "C": "campuses",
                "D": "performances"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. buildings</span></strong><br>• Cụm <code>Both ______</code> thay thế cho 2 công trình vừa nhắc ở câu trước: cơ sở cung thiên văn mới và Bảo tàng Lịch sử Tự nhiên mới → chọn <strong>buildings</strong> (cả hai tòa nhà)."
            },
            {
              "num": 144,
              "type": "Ngữ pháp (Cụm giới từ)",
              "options": {
                "A": "In addition to",
                "B": "In particular",
                "C": "In agreement with",
                "D": "For instance"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. In addition to</span></strong><br>• Phía sau chỗ trống là cụm danh từ <code>a larger theater</code>, câu mang nghĩa bổ sung tính năng mới (<em>Ngoài nhà hát lớn hơn ra, cung thiên văn mới còn có hệ thống chiếu kỹ thuật số nâng cấp</em>) → chọn cụm giới từ <strong>In addition to</strong>."
            },
            {
              "num": 145,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "There are currently three other museums in the Mayfield area.",
                "B": "Attendance at the planetarium has been up in recent years.",
                "C": "Planning for the new planetarium began five years ago.",
                "D": "There will be room for three short-term exhibits as well."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Toàn bộ phần này đang liệt kê các hạng mục tương lai của cung thiên văn mới (<code>will feature...</code>, <code>Visitors will be able...</code>).<br>• Chỉ có <strong>D</strong> tiếp tục mạch giới thiệu cơ sở vật chất mới với thì tương lai và cụm bổ sung <code>as well</code> (Cũng sẽ có không gian cho ba triển lãm ngắn hạn nữa)."
            },
            {
              "num": 146,
              "type": "Ngữ pháp (Cấu trúc be able to)",
              "options": {
                "A": "to see",
                "B": "will see",
                "C": "who saw",
                "D": "by seeing"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to see</span></strong><br>• Cấu trúc cố định: <code>be able to + V0</code> (có thể làm gì) → chọn <strong>to see</strong>."
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "title": "ETS 2024 – TEST 08 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "E-mail",
          "header": "To: mnandy@gmantcs.com • From: jblaire@blaireaccounting.ca • Re: AUTOMATIC REPLY • Date: 9 January, 10:34 AM",
          "bodyHtml": "<p>Hello, and thank you for contacting Blaire Accounting. I will be out of the office until 31 January. I will respond to your message when I <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span>. If you need <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> assistance, please contact Susan Lewis, my administrative assistant, at slewis@blaireaccounting.ca. You can <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span> call her directly at 416-555-0193. <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>.</p><p style=\"margin-top: 12px;\">Jean Blaire, President</p>",
          "translation": "Xin chào và cảm ơn bạn đã liên hệ với Blaire Accounting. Tôi sẽ vắng mặt tại văn phòng cho đến ngày 31 tháng 1. Tôi sẽ phản hồi tin nhắn của bạn khi tôi <strong>[131] quay trở lại</strong>. Nếu bạn cần sự hỗ trợ <strong>[132] ngay lập tức</strong>, vui lòng liên hệ với Susan Lewis, trợ lý hành chính của tôi, qua địa chỉ slewis@blaireaccounting.ca. Bạn <strong>[133] cũng</strong> có thể gọi trực tiếp cho cô ấy theo số 416-555-0193. <strong>[134] Cô Lewis làm việc tại văn phòng vào các ngày trong tuần từ 9 giờ sáng đến 5 giờ chiều.</strong><br>Jean Blaire, Chủ tịch",
          "questions": [
            {
              "num": 131,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "recover",
                "B": "return",
                "C": "begin",
                "D": "finish"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. return</span></strong><br>• Câu trước báo người gửi sẽ vắng mặt ở văn phòng đến 31/1 (<code>out of the office until 31 January</code>) → sẽ trả lời tin nhắn khi <strong>quay trở lại</strong> → chọn <strong>return</strong>.<br>• Loại A (hồi phục), C (bắt đầu), D (hoàn thành)."
            },
            {
              "num": 132,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "immediate",
                "B": "immediately",
                "C": "immediacy",
                "D": "immediacies"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. immediate</span></strong><br>• Chỗ trống đứng trước danh từ <code>assistance</code> (sự hỗ trợ) → cần tính từ bổ nghĩa: <code>immediate assistance</code> (sự hỗ trợ ngay lập tức / khẩn cấp) → chọn <strong>immediate</strong>."
            },
            {
              "num": 133,
              "type": "Từ vựng / Trạng từ",
              "options": {
                "A": "also",
                "B": "lightly",
                "C": "similarly",
                "D": "again"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. also</span></strong><br>• Câu trước hướng dẫn liên hệ Susan Lewis qua email; câu này bổ sung thêm một cách liên hệ nữa là gọi điện trực tiếp → chọn trạng từ <strong>also</strong> (cũng)."
            },
            {
              "num": 134,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Ms. Blaire will be back in the office earlier than expected.",
                "B": "Please come and see us if you ever find yourself in Toronto.",
                "C": "It is essential to hire a competent payroll and tax accountant.",
                "D": "Ms. Lewis is in the office on weekdays from 9 A.M. to 5 P.M."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Câu liền trước hướng dẫn gọi trực tiếp cho trợ lý hành chính Susan Lewis → câu tiếp theo cung cấp khung giờ làm việc tại văn phòng của cô Lewis (<code>Ms. Lewis is in the office on weekdays from 9 A.M. to 5 P.M.</code>) để người nhận tiện liên hệ → khớp hoàn hảo với <strong>D</strong>."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Notice",
          "header": "Attention customers of Metro Coffee",
          "bodyHtml": "<p>We are excited to announce that we <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> a second Metro Coffee store! As you know, we recently expanded our offerings to include baked goods as well as coffee. As a result, our <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span> has increased significantly. To keep up with demand, we decided that a second store was necessary. <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>. Our new space is substantially <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> but offers the same wide selection of items. Make sure to stop by and check out our new location today!</p>",
          "translation": "Chúng tôi rất vui mừng thông báo rằng chúng tôi <strong>[135] đã khai trương</strong> cửa hàng Metro Coffee thứ hai! Như quý khách đã biết, gần đây chúng tôi đã mở rộng thực đơn với các loại bánh nướng bên cạnh cà phê. Nhờ đó, <strong>[136] hoạt động kinh doanh</strong> của chúng tôi đã tăng trưởng đáng kể. Để đáp ứng nhu cầu, chúng tôi đã quyết định cần mở thêm một cửa hàng thứ hai. <strong>[137] Cửa hàng tọa lạc cách đây hai dặm tại khu phố cổ.</strong> Không gian mới của chúng tôi <strong>[138] rộng lớn hơn</strong> đáng kể nhưng vẫn phục vụ đầy đủ các mặt hàng phong phú như cũ. Hãy nhớ ghé qua và khám phá địa điểm mới của chúng tôi ngay hôm nay nhé!",
          "questions": [
            {
              "num": 135,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "will open",
                "B": "can open",
                "C": "are opening",
                "D": "have opened"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. have opened</span></strong><br>• Bẫy chia thì xuyên câu kinh điển của ETS: soi câu cuối <em>'Make sure to stop by and check out our new location <strong>today</strong>!'</em> (Hãy ghé thăm địa điểm mới ngay hôm nay) → chứng tỏ cửa hàng thứ hai <strong>đã mở cửa rồi</strong>.<br>• Chọn thì hiện tại hoàn thành <strong>have opened</strong> để thông báo tin mới vừa hoàn tất."
            },
            {
              "num": 136,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "debt",
                "B": "payroll",
                "C": "business",
                "D": "investment"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. business</span></strong><br>• Nhờ mở rộng thực đơn thêm bánh nướng (<code>baked goods</code>), lượng khách/doanh thu (<code>business</code>) tăng mạnh đến mức phải mở thêm cửa hàng thứ hai để đáp ứng nhu cầu (<code>keep up with demand</code>) → chọn <strong>business</strong>.<br>• Loại A (nợ nần), B (bảng lương), D (khoản đầu tư)."
            },
            {
              "num": 137,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Metro Coffee has been a part of the community for nine years.",
                "B": "We roast our coffee beans right here on-site.",
                "C": "Many people enjoy eating a pastry while drinking a cup of coffee.",
                "D": "It is located two miles away in the historic district."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Câu trước nhắc đến <code>a second store</code> (cửa hàng thứ hai); câu sau mô tả không gian mới (<code>Our new space</code>) và mời khách ghé thăm <code>our new location</code>.<br>• Đáp án <strong>D</strong> dùng đại từ <code>It</code> quy chiếu về cửa hàng thứ hai và cho biết vị trí cụ thể (cách hai dặm tại khu phố cổ) — nối mạch tuyệt đối."
            },
            {
              "num": 138,
              "type": "Ngữ pháp (So sánh hơn)",
              "options": {
                "A": "large",
                "B": "larger",
                "C": "largely",
                "D": "largest"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. larger</span></strong><br>• Đứng sau động từ liên kết <code>is</code> và trạng từ nhấn mạnh mức độ so sánh <code>substantially</code> (đáng kể) để so sánh không gian mới với cửa hàng cũ → cần tính từ dạng so sánh hơn <strong>larger</strong> (<code>substantially larger</code> = rộng hơn đáng kể)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "Memo",
          "header": "To: All Ferrese Hotel Employees • From: Sergio Prieto, Hotel Manager • Date: Monday, July 4 • Subject: Global Shipping Partners Conference",
          "bodyHtml": "<p>The Ferrese Hotel will be hosting the Global Shipping Partners Conference next week, from Tuesday to Sunday. <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span>, management expects to see many more customers in the hotel's restaurants and gift shops. <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span>. I will be hiring temporary staff to ensure that <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span> can meet these increased demands. Please take the time to help them learn our <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> when they are here. Doing so will ensure that all operations run smoothly while the conference is taking place.</p>",
          "translation": "Khách sạn Ferrese sẽ đăng cai Hội nghị Global Shipping Partners vào tuần tới, từ thứ Ba đến Chủ Nhật. <strong>[139] Do đó</strong>, ban quản lý dự kiến sẽ đón tiếp lượng khách đông hơn nhiều tại các nhà hàng và cửa hàng quà tặng của khách sạn. <strong>[140] Trung tâm dịch vụ doanh nhân cũng sẽ bận rộn hơn thường lệ.</strong> Tôi sẽ thuê nhân viên thời vụ để đảm bảo rằng <strong>[141] chúng ta</strong> có thể đáp ứng những nhu cầu gia tăng này. Vui lòng dành thời gian hướng dẫn họ làm quen với các <strong>[142] quy trình công việc thường ngày</strong> của chúng ta khi họ đến làm việc. Làm như vậy sẽ đảm bảo mọi hoạt động diễn ra suôn sẻ trong suốt thời gian hội nghị diễn ra.",
          "questions": [
            {
              "num": 139,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "If not",
                "B": "After all",
                "C": "Therefore",
                "D": "In the meantime"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Therefore</span></strong><br>• Quan hệ nguyên nhân – kết quả: Khách sạn đăng cai hội nghị tuần tới → <strong>Do đó</strong>, ban quản lý dự kiến lượng khách ở nhà hàng và cửa hàng quà tặng sẽ tăng mạnh → chọn <strong>Therefore</strong>."
            },
            {
              "num": 140,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Restaurant renovations are almost completed.",
                "B": "Conference registration forms have been posted online.",
                "C": "Applications will be reviewed later this week.",
                "D": "The business center will also be busier than usual."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Câu liền trước nêu các khu vực dự kiến đông khách hơn (nhà hàng và cửa hàng quà tặng); câu liền sau nhắc tới <code>these increased demands</code> (những nhu cầu gia tăng này).<br>• Đáp án <strong>D</strong> dùng <code>also</code> để bổ sung thêm một khu vực khác cũng bận rộn hơn thường lệ (trung tâm dịch vụ doanh nhân) — liên kết chặt chẽ cả trước và sau."
            },
            {
              "num": 141,
              "type": "Đại từ quy chiếu",
              "options": {
                "A": "it",
                "B": "we",
                "C": "both",
                "D": "something"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. we</span></strong><br>• Quản lý khách sạn gửi memo nội bộ cho toàn thể nhân viên (<code>To: All Ferrese Hotel Employees</code>) và câu sau dùng <code>our</code> → chủ ngữ chỉ tập thể nhân viên và ban quản lý khách sạn là <strong>we</strong> (chúng ta)."
            },
            {
              "num": 142,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "lines",
                "B": "steps",
                "C": "names",
                "D": "routines"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. routines</span></strong><br>• Nhân viên chính thức giúp nhân viên thời vụ học <code>our routines</code> (quy trình / nề nếp làm việc thường nhật) để mọi hoạt động vận hành trơn tru (<code>all operations run smoothly</code>) → chọn <strong>routines</strong>."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Article",
          "header": "DALLAS (July 28) • Zura Technology Solutions (ZTS)",
          "bodyHtml": "<p>DALLAS (July 28)—Zura Technology Solutions (ZTS) announced today that it has completed the <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> of an office building located at 425 Van Kirk Street here in Dallas. The building, most recently the headquarters of Brickhall Insurance, will serve as ZTS's <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span> base of operations. The company's relocation from Fort Worth is expected to be complete by the end of the calendar year. <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span>. \"Our decision to acquire the building reflects ZTS's ongoing commitment to the Dallas area and will enable us to better serve our customers, business partners, and stakeholders,\" said Gloria Rubirosa, ZTS's CEO. \"From our new home in Dallas, we <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> to work hard to meet the needs of each and every one of our customers around the world.\"</p>",
          "translation": "DALLAS (28 tháng 7)—Zura Technology Solutions (ZTS) hôm nay thông báo rằng công ty đã hoàn tất việc <strong>[143] mua lại</strong> một tòa nhà văn phòng tọa lạc tại số 425 đường Van Kirk ở Dallas. Tòa nhà này, nơi gần đây nhất từng là trụ sở chính của Brickhall Insurance, sẽ đóng vai trò là cơ sở hoạt động <strong>[144] chính</strong> của ZTS. Việc chuyển địa điểm của công ty từ Fort Worth dự kiến sẽ hoàn tất vào cuối năm dương lịch. <strong>[145] Đội ngũ lãnh đạo của ZTS xem bước chuyển dời này mang tính chiến lược.</strong> \"Quyết định mua lại tòa nhà thể hiện cam kết lâu dài của ZTS đối với khu vực Dallas và sẽ giúp chúng tôi phục vụ tốt hơn các khách hàng, đối tác kinh doanh và các bên liên quan,\" bà Gloria Rubirosa, Giám đốc điều hành của ZTS cho biết. \"Từ ngôi nhà mới tại Dallas, chúng tôi <strong>[146] sẽ tiếp tục</strong> làm việc chăm chỉ để đáp ứng nhu cầu của từng khách hàng trên khắp thế giới.\"",
          "questions": [
            {
              "num": 143,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "construction",
                "B": "cleaning",
                "C": "inspection",
                "D": "purchase"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. purchase</span></strong><br>• Soi manh mối ở câu sau: tòa nhà này gần đây từng là trụ sở của Brickhall Insurance (nên không phải mới xây) và lời CEO nhắc rõ <em>'Our decision to <strong>acquire</strong> the building'</em> (quyết định mua lại tòa nhà) → <code>acquire</code> đồng nghĩa với <strong>purchase</strong> (mua lại)."
            },
            {
              "num": 144,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "voluntary",
                "B": "primary",
                "C": "short-term",
                "D": "occasional"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. primary</span></strong><br>• Công ty chuyển trụ sở từ Fort Worth sang Dallas và gọi đây là <em>'our new home in Dallas'</em> với <em>'ongoing commitment'</em> → tòa nhà sẽ là cơ sở hoạt động <strong>chính</strong> (<code>primary base of operations</code>) → chọn <strong>primary</strong>."
            },
            {
              "num": 145,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "ZTS's leadership team sees the move as strategic.",
                "B": "For example, it provides a range of services to small businesses.",
                "C": "There are only a few available sites in the Main Street District.",
                "D": "Over 15,000 people are employed by ZTS worldwide."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu trước nói về việc chuyển dời (<code>relocation</code> = <code>the move</code>); câu sau trích dẫn lời CEO (<code>leadership team</code>) giải thích ý nghĩa chiến lược của quyết định mua tòa nhà (thể hiện cam kết lâu dài và phục vụ khách hàng, đối tác tốt hơn) → chọn <strong>A</strong>."
            },
            {
              "num": 146,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "continued",
                "B": "continuing",
                "C": "would have continued",
                "D": "will continue"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. will continue</span></strong><br>• Việc chuyển đến trụ sở mới dự kiến hoàn tất vào cuối năm (tương lai: <code>will serve</code>, <code>will enable</code>) → câu khẳng định kế hoạch khi chuyển sang ngôi nhà mới cũng chia <strong>Tương lai đơn</strong> → chọn <strong>will continue</strong>."
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "title": "ETS 2024 – TEST 09 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "Notice",
          "header": "Sky Air First Pass",
          "bodyHtml": "<p>Thank you for flying Sky Air First with <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span>. We hope you enjoy your flight.</p><p style=\"margin-top: 12px;\">You can take advantage of our best prices on future flights <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> purchasing a Sky Air First Pass. For a <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span> annual fee, you will get special discounts, seat upgrades, and the use of our exclusive travelers' lounge. <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span>. Ask your flight attendant for more information and an application.</p>",
          "translation": "Cảm ơn quý khách đã bay cùng hạng Sky Air First với <strong>[131] chúng tôi</strong>. Chúng tôi chúc quý khách có một chuyến bay vui vẻ.<br>Quý khách có thể tận hưởng mức giá tốt nhất cho các chuyến bay trong tương lai <strong>[132] bằng cách</strong> mua thẻ Sky Air First Pass. Chỉ với một mức phí thường niên <strong>[133] thấp</strong>, quý khách sẽ nhận được các ưu đãi giảm giá đặc biệt, nâng hạng ghế và quyền sử dụng phòng chờ riêng biệt dành cho hành khách của chúng tôi. <strong>[134] Quý khách cũng sẽ được ưu tiên lên máy bay.</strong> Hãy hỏi tiếp viên hàng không để biết thêm thông tin và nhận mẫu đơn đăng ký.",
          "questions": [
            {
              "num": 131,
              "type": "Đại từ quy chiếu",
              "options": {
                "A": "them",
                "B": "theirs",
                "C": "us",
                "D": "ours"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. us</span></strong><br>• Đứng sau giới từ <code>with</code> cần đại từ tân ngữ; câu sau dùng ngôi thứ nhất số nhiều <code>We hope...</code> (hãng hàng không nói với hành khách) → chọn <strong>us</strong>."
            },
            {
              "num": 132,
              "type": "Ngữ pháp (Giới từ)",
              "options": {
                "A": "at",
                "B": "on",
                "C": "by",
                "D": "to"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. by</span></strong><br>• Cấu trúc <code>by + V-ing</code> chỉ phương thức/cách thức (tận hưởng mức giá tốt nhất <strong>bằng cách</strong> mua thẻ Sky Air First Pass) → chọn <strong>by</strong>."
            },
            {
              "num": 133,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "lowers",
                "B": "low",
                "C": "lowly",
                "D": "lowest"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. low</span></strong><br>• Đứng sau mạo từ bất định <code>a</code> và trước cụm danh từ <code>annual fee</code> → cần tính từ nguyên dạng: <code>a low annual fee</code> (một mức phí thường niên thấp). Loại D vì so sánh nhất cần đi với <code>the</code>; loại C (<code>lowly</code> = thấp hèn)."
            },
            {
              "num": 134,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "We hope you will fly Sky Air First again.",
                "B": "You will also get priority boarding.",
                "C": "Please find your seat immediately.",
                "D": "The flight delay will be minimal."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu liền trước đang liệt kê quyền lợi của thẻ Sky Air First Pass (<em>'you will get special discounts, seat upgrades, and the use of our exclusive travelers' lounge'</em>).<br>• Đáp án <strong>B</strong> (<em>'You will also get priority boarding'</em>) bổ sung thêm một quyền lợi nữa với từ nối <code>also</code> — khớp hoàn hảo mạch quảng bá thẻ."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "Article",
          "header": "CJOK Radio Show Welcomes New Staff",
          "bodyHtml": "<p>QUEENSVILLE (7 July)—Local radio station CJOK announced Katherine Dees as the new producer of the popular show <em>Out and About in Queensville</em>. Ms. Dees is now <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> for coordinating schedules, booking guests for the show, and managing media relations.</p><p style=\"margin-top: 12px;\"><span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span>, the station hired sound editor Virginia Thacker and production assistant Reggie Dietrich to support Ms. Dees in her new role. <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>.</p><p style=\"margin-top: 12px;\"><em>Out and About in Queensville</em>, which has been airing for 30 years, is performed live weekly from September to May in the Orpheum Theater in downtown Queensville. The show <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span> musical guests, writers, and storytellers for an hour of weekly programming.</p>",
          "translation": "QUEENSVILLE (7 tháng 7)—Đài phát thanh địa phương CJOK đã công bố bà Katherine Dees là nhà sản xuất mới của chương trình ăn khách <em>Out and About in Queensville</em>. Bà Dees hiện <strong>[135] chịu trách nhiệm</strong> điều phối lịch trình, mời khách cho chương trình và quản lý quan hệ truyền thông.<br><strong>[136] Ngoài ra</strong>, đài còn tuyển dụng biên tập viên âm thanh Virginia Thacker và trợ lý sản xuất Reggie Dietrich để hỗ trợ bà Dees trong vai trò mới. <strong>[137] Các đợt tuyển dụng gần đây này diễn ra sau khi nhà sản xuất Ed Evans nghỉ hưu.</strong><br>Chương trình <em>Out and About in Queensville</em>, đã phát sóng được 30 năm, được biểu diễn trực tiếp hàng tuần từ tháng 9 đến tháng 5 tại Nhà hát Orpheum ở trung tâm Queensville. Chương trình <strong>[138] có sự góp mặt của</strong> các khách mời âm nhạc, nhà văn và người kể chuyện trong một giờ phát sóng mỗi tuần.",
          "questions": [
            {
              "num": 135,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "responsive",
                "B": "responsibly",
                "C": "responding",
                "D": "responsible"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. responsible</span></strong><br>• Cụm từ cố định quen thuộc: <code>be responsible for + V-ing/N</code> (chịu trách nhiệm làm gì) → chọn <strong>responsible</strong> (loại A vì <code>responsive</code> = phản hồi nhanh, không đi với <code>for</code>)."
            },
            {
              "num": 136,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "Even so",
                "B": "In fact",
                "C": "For example",
                "D": "In addition"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. In addition</span></strong><br>• Đoạn 1 thông báo bổ nhiệm nhà sản xuất mới Katherine Dees; đoạn 2 bổ sung thêm thông tin đài tuyển thêm 2 nhân sự mới hỗ trợ bà → chọn từ nối bổ sung <strong>In addition</strong> (Ngoài ra)."
            },
            {
              "num": 137,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "CJOK was founded 60 years ago.",
                "B": "These recent hires follow the retirement of producer Ed Evans.",
                "C": "Ms. Dees was born and raised in Cedarburg.",
                "D": "CJOK has more than one popular show in its lineup."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Hai đoạn đầu đều xoay quanh việc đài CJOK tuyển dụng các nhân sự mới (Katherine Dees, Virginia Thacker, Reggie Dietrich).<br>• Cụm <code>These recent hires</code> (những đợt tuyển dụng gần đây này) trong đáp án <strong>B</strong> quy chiếu trực tiếp về các nhân sự vừa nêu và giải thích nguyên nhân (do nhà sản xuất Ed Evans nghỉ hưu)."
            },
            {
              "num": 138,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "gives",
                "B": "marks",
                "C": "features",
                "D": "holds"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. features</span></strong><br>• Trong ngữ cảnh chương trình phát thanh/sự kiện, động từ <strong>feature</strong> mang nghĩa 'có sự góp mặt của / giới thiệu nổi bật' (khách mời âm nhạc, nhà văn, người kể chuyện) → chọn <strong>features</strong>."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "E-mail",
          "header": "To: Sandra Barga (sbarga97@hjmail.ca) • From: Artie Romanche (service@northwestbags.ca) • Date: 12 July • Subject: Order number 71280",
          "bodyHtml": "<p style=\"margin-bottom: 10px;\">Dear Ms. Barga:</p><p>We received your recent order asking for your name to be stitched on a Klamath Kool handbag. We are, <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span>, eager to complete your order. Unfortunately, our seamstress who fulfills personalisation requirements will be on leave for the next three days. We wanted to let you know that her <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span> will cause a delay in shipping your bag.</p><p style=\"margin-top: 10px;\"><span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span> for the wait, we would like to offer you a 10 percent discount on your current order. Or, if you prefer, you can opt for free personalisation on your next order. <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span>. At Northwest Bags, we strive for 100 percent customer satisfaction!</p><p style=\"margin-top: 10px;\">Sincerely,<br>Artie Romanche<br>Customer Service Representative, Northwest Bags</p>",
          "translation": "Kính gửi cô Barga:<br>Chúng tôi đã nhận được đơn hàng gần đây của cô yêu cầu thêu tên lên chiếc túi xách Klamath Kool. <strong>[139] Tất nhiên</strong>, chúng tôi rất mong muốn hoàn thành đơn hàng cho cô. Rất tiếc, thợ may phụ trách yêu cầu cá nhân hóa của chúng tôi sẽ nghỉ phép trong ba ngày tới. Chúng tôi muốn thông báo với cô rằng sự <strong>[140] vắng mặt</strong> của cô ấy sẽ khiến việc giao túi bị chậm trễ.<br><strong>[141] Để bù đắp</strong> cho thời gian chờ đợi, chúng tôi muốn tặng cô mức giảm giá 10% cho đơn hàng hiện tại. Hoặc nếu thích, cô có thể chọn miễn phí dịch vụ cá nhân hóa cho đơn hàng tiếp theo. <strong>[142] Quyền lựa chọn thuộc về cô.</strong> Tại Northwest Bags, chúng tôi luôn nỗ lực vì 100% sự hài lòng của khách hàng!<br>Trân trọng,<br>Artie Romanche<br>Đại diện Dịch vụ Khách hàng, Northwest Bags",
          "questions": [
            {
              "num": 139,
              "type": "Từ nối / Trạng từ chêm xen",
              "options": {
                "A": "still",
                "B": "besides",
                "C": "of course",
                "D": "nevertheless"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. of course</span></strong><br>• Chỗ trống nằm giữa hai dấu phẩy làm thành phần chêm xen mang sắc thái hiển nhiên, nhượng bộ trước khi nêu tin không vui (<code>Unfortunately...</code>): <em>'We are, <strong>of course</strong>, eager to complete your order'</em> (Tất nhiên, chúng tôi rất nóng lòng hoàn thành đơn hàng của cô) → chọn <strong>of course</strong>."
            },
            {
              "num": 140,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "absence",
                "B": "arrival",
                "C": "request",
                "D": "investigation"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. absence</span></strong><br>• Câu trước nói người thợ may sẽ nghỉ phép 3 ngày tới (<code>will be on leave for the next three days</code>) → sự <strong>vắng mặt</strong> (<code>absence</code>) của cô ấy sẽ gây chậm trễ giao hàng → chọn <strong>absence</strong>."
            },
            {
              "num": 141,
              "type": "Ngữ pháp (To-V chỉ mục đích)",
              "options": {
                "A": "Compensated",
                "B": "To compensate",
                "C": "For compensating",
                "D": "It is compensation"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. To compensate</span></strong><br>• Đứng đầu câu trước mệnh đề chính để chỉ mục đích (<strong>Để bù đắp</strong> cho việc phải chờ đợi, chúng tôi muốn giảm giá 10%...) → dùng cấu trúc nguyên mẫu chỉ mục đích <code>To + V0</code> → chọn <strong>To compensate</strong>."
            },
            {
              "num": 142,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "The choice is yours.",
                "B": "We appreciate your review.",
                "C": "The bag will look great with your initials on it.",
                "D": "We are the only local retailer offering custom services."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Hai câu liền trước đưa ra đúng 2 phương án đền bù để khách hàng chọn (giảm 10% đơn hiện tại HOẶC miễn phí thêu tên cho đơn tiếp theo: <code>Or, if you prefer, you can opt for...</code>).<br>• Câu chốt ngắn gọn <strong>The choice is yours.</strong> (Quyền lựa chọn thuộc về cô) nối mạch tự nhiên nhất."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "Article",
          "header": "Sehelec Announces Wind-Solar Hybrid Project",
          "bodyHtml": "<p>MUMBAI (15 March)—Sehelec Ltd. announced it will begin construction on a 500-megawatt wind-solar hybrid power <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> outside of Bangalore, India. <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span>. Sehelec expects to begin operations within 24 months, and it will sell the power to Indian energy giant Novaseon Industries.</p><p style=\"margin-top: 12px;\">\"Our contract with Novaseon to provide <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span> power moves us closer to our long-term corporate goal,\" said Sumit Varma, CEO of Sehelec. \"Our objective is to achieve a capacity of 20 gigawatts within five years. Doing so will make us one of India's largest green power companies. And that, in turn, will help the country <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> its carbon-reduction target.\"</p>",
          "translation": "MUMBAI (15 tháng 3)—Công ty Sehelec Ltd. thông báo sẽ khởi công xây dựng một <strong>[143] nhà máy</strong> điện lai gió – mặt trời công suất 500 megawatt ở ngoại ô Bangalore, Ấn Độ. <strong>[144] Cơ sở này sẽ bao gồm sự kết hợp giữa các tấm pin mặt trời và tua-bin gió.</strong> Sehelec dự kiến sẽ đi vào hoạt động trong vòng 24 tháng và bán điện cho tập đoàn năng lượng khổng lồ của Ấn Độ là Novaseon Industries.<br>\"Hợp đồng cung cấp năng lượng <strong>[145] tái tạo</strong> với Novaseon đưa chúng tôi tiến gần hơn tới mục tiêu dài hạn của công ty,\" ông Sumit Varma, Giám đốc điều hành của Sehelec cho biết. \"Mục tiêu của chúng tôi là đạt công suất 20 gigawatt trong vòng năm năm. Điều đó sẽ giúp chúng tôi trở thành một trong những công ty năng lượng xanh lớn nhất Ấn Độ. Và đổi lại, điều đó sẽ giúp đất nước <strong>[146] đạt được</strong> mục tiêu cắt giảm khí thải carbon.\"",
          "questions": [
            {
              "num": 143,
              "type": "Từ loại / Danh từ ghép",
              "options": {
                "A": "plant",
                "B": "planter",
                "C": "planting",
                "D": "planted"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. plant</span></strong><br>• Cụm danh từ ghép quen thuộc: <code>power plant</code> (nhà máy điện) → <code>a 500-megawatt wind-solar hybrid power plant</code> (một nhà máy điện lai gió – mặt trời công suất 500 megawatt) → chọn <strong>plant</strong>."
            },
            {
              "num": 144,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Windy conditions can cause damage to tall buildings.",
                "B": "The facility will consist of a mix of solar panels and wind turbines.",
                "C": "Electric vehicles have fewer emissions than other vehicles have.",
                "D": "The pace of upgrades to India's power grid slowed slightly this year."
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br>• Câu trước giới thiệu dự án <code>wind-solar hybrid power plant</code> (nhà máy điện lai gió – mặt trời).<br>• Đáp án <strong>B</strong> dùng <code>The facility</code> quy chiếu về nhà máy điện đó và giải thích chi tiết cấu tạo lai (kết hợp các tấm pin mặt trời và tua-bin gió) → chọn <strong>B</strong>."
            },
            {
              "num": 145,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "renew",
                "B": "renewers",
                "C": "renewable",
                "D": "to renew"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. renewable</span></strong><br>• Chỗ trống đứng trước danh từ <code>power</code> → cần tính từ tạo thành cụm cố định <code>renewable power</code> (năng lượng tái tạo) → chọn <strong>renewable</strong>."
            },
            {
              "num": 146,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "understand",
                "B": "explain",
                "C": "block",
                "D": "reach"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. reach</span></strong><br>• Collocation kinh điển trong TOEIC: <code>reach a target / goal</code> (đạt được mục tiêu) → <code>help the country reach its carbon-reduction target</code> (giúp đất nước đạt mục tiêu giảm phát thải carbon) → chọn <strong>reach</strong>."
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "title": "ETS 2024 – TEST 10 (CÂU 131–146)",
      "subtitle": "Đề thi chuẩn ETS 2024 • 4 đoạn văn • 16 câu hỏi",
      "passages": [
        {
          "id": 1,
          "range": "Questions 131–134",
          "docType": "Article",
          "header": "Kray Villa Museum To Celebrate Grand Opening",
          "bodyHtml": "<p>DEERFIELD (May 2)—The official opening of the Kray Villa Museum will take place on May 29 at 10 A.M. To mark the occasion, various festivities will be held throughout the day. <span class=\"p6-blank\" data-q=\"131\">[ 131 ]</span>. Visit www.krayvillamuseum.org for details.</p><p style=\"margin-top: 12px;\">The museum is housed in the imposing structure <span class=\"p6-blank\" data-q=\"132\">[ 132 ]</span> was home to the once-influential Kray family beginning in the late 1800s. Having laid abandoned for the last 30 years, the property was purchased 2 years ago by the Deerfield Historical Society. Subsequently, the gardens were restored to appear as they did when the first generation of Krays moved into the villa. <span class=\"p6-blank\" data-q=\"133\">[ 133 ]</span>, furnishings of the kind most likely used by the family are on display.</p><p style=\"margin-top: 12px;\">During the museum's opening festivities, a live band <span class=\"p6-blank\" data-q=\"134\">[ 134 ]</span> music that was popular in the late nineteenth century.</p>",
          "translation": "DEERFIELD (2 tháng 5)—Lễ khai trương chính thức của Bảo tàng Kray Villa sẽ diễn ra vào ngày 29 tháng 5 lúc 10 giờ sáng. Để kỷ niệm dịp này, nhiều hoạt động lễ hội sẽ được tổ chức suốt cả ngày. <strong>[131] Vé vào cửa miễn phí, nhưng khuyến khích đóng góp tự nguyện.</strong> Truy cập www.krayvillamuseum.org để biết thêm chi tiết.<br>Bảo tàng nằm trong công trình bề thế <strong>[132] vốn từng</strong> là nơi ở của gia tộc Kray danh giá một thời bắt đầu từ cuối những năm 1800. Sau 30 năm bị bỏ hoang, bất động sản này đã được Hiệp hội Lịch sử Deerfield mua lại cách đây 2 năm. Sau đó, các khu vườn đã được phục dựng lại đúng như diện mạo khi thế hệ đầu tiên của nhà Kray chuyển đến biệt thự. <strong>[133] Ngoài ra</strong>, các đồ nội thất thuộc loại nhiều khả năng từng được gia đình sử dụng cũng đang được trưng bày.<br>Trong các hoạt động lễ hội khai trương của bảo tàng, một ban nhạc sống <strong>[134] sẽ biểu diễn</strong> các bản nhạc từng thịnh hành vào cuối thế kỷ 19.",
          "questions": [
            {
              "num": 131,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "This year's celebrations are part of a weeklong national campaign.",
                "B": "Results of the survey will be presented at 6:00 P.M.",
                "C": "Programs will be distributed at the next meeting.",
                "D": "Admission is free, but a donation is suggested."
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br>• Đoạn 1 thông báo thông tin thiết thực cho khách tham dự lễ khai trương bảo tàng (ngày giờ, các hoạt động lễ hội trong ngày và trang web xem chi tiết) → câu thông báo về vé vào cửa (<code>Admission is free, but a donation is suggested</code>) khớp ngữ cảnh nhất.<br>• Loại A (đây là lễ khai trương lần đầu trong một ngày, không phải sự kiện thường niên <code>This year's celebrations</code> hay kéo dài cả tuần), B (khảo sát), C (cuộc họp tiếp theo)."
            },
            {
              "num": 132,
              "type": "Ngữ pháp (Đại từ quan hệ)",
              "options": {
                "A": "such",
                "B": "that",
                "C": "what",
                "D": "all"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. that</span></strong><br>• Cần đại từ quan hệ làm chủ ngữ cho động từ <code>was home to...</code> và bổ nghĩa cho danh từ chỉ vật <code>the imposing structure</code> (công trình bề thế <em>mà</em> từng là nhà của gia tộc Kray) → chọn <strong>that</strong>."
            },
            {
              "num": 133,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "Conversely",
                "B": "Additionally",
                "C": "In the meantime",
                "D": "To this end"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Additionally</span></strong><br>• Câu trước nói các khu vườn đã được phục dựng; câu này bổ sung thêm một điểm tham quan nữa (đồ nội thất xưa cũng được trưng bày) → chọn trạng từ bổ sung ý <strong>Additionally</strong> (Ngoài ra / Thêm vào đó)."
            },
            {
              "num": 134,
              "type": "Chia thì xuyên câu",
              "options": {
                "A": "will perform",
                "B": "had to perform",
                "C": "was performing",
                "D": "could have performed"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. will perform</span></strong><br>• Soi mốc thời gian ở đoạn 1: bài báo đề ngày <code>May 2</code>, lễ khai trương <em>sẽ diễn ra</em> vào ngày <code>May 29</code> (<code>will take place</code>, <code>will be held</code>) → sự việc trong lễ khai trương phải chia <strong>Tương lai đơn</strong> → chọn <strong>will perform</strong>."
            }
          ]
        },
        {
          "id": 2,
          "range": "Questions 135–138",
          "docType": "E-mail",
          "header": "To: All employees • From: Cecil Radu, Information Technology Manager • Date: April 8 • Re: Network alert",
          "bodyHtml": "<p>We are experiencing some problems with our local network. Some of the affected services include the <span class=\"p6-blank\" data-q=\"135\">[ 135 ]</span> company Web site and the payroll database. We have also received information <span class=\"p6-blank\" data-q=\"136\">[ 136 ]</span> network data becoming corrupted and files not saving properly. Therefore, to ensure that you do not lose any work, please avoid using the network this morning while my team addresses these <span class=\"p6-blank\" data-q=\"137\">[ 137 ]</span>. We anticipate that the systems will be fully functional by this afternoon. <span class=\"p6-blank\" data-q=\"138\">[ 138 ]</span>.</p>",
          "translation": "Chúng tôi đang gặp một số sự cố với mạng nội bộ. Một số dịch vụ bị ảnh hưởng bao gồm trang web <strong>[135] nội bộ</strong> của công ty và cơ sở dữ liệu bảng lương. Chúng tôi cũng đã nhận được thông tin <strong>[136] về</strong> việc dữ liệu mạng bị lỗi và các tệp không thể lưu đúng cách. Do đó, để đảm bảo các bạn không bị mất bất kỳ dữ liệu công việc nào, vui lòng tránh sử dụng mạng trong sáng nay trong khi đội ngũ của tôi xử lý những <strong>[137] sự cố</strong> này. Chúng tôi dự kiến hệ thống sẽ hoạt động trở lại bình thường vào chiều nay. <strong>[138] Cảm ơn sự kiên nhẫn của các bạn.</strong>",
          "questions": [
            {
              "num": 135,
              "type": "Từ loại (Tính từ)",
              "options": {
                "A": "internalizing",
                "B": "internalize",
                "C": "internally",
                "D": "internal"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. internal</span></strong><br>• Chỗ trống đứng sau mạo từ <code>the</code> và trước cụm danh từ <code>company Web site</code> → cần tính từ bổ nghĩa: <code>the internal company Web site</code> (trang web nội bộ của công ty) → chọn <strong>internal</strong>."
            },
            {
              "num": 136,
              "type": "Ngữ pháp (Giới từ)",
              "options": {
                "A": "as",
                "B": "in",
                "C": "about",
                "D": "with"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. about</span></strong><br>• Danh từ <code>information</code> kết hợp với giới từ <code>about</code> (thông tin <strong>về</strong> việc gì: <code>information about network data becoming corrupted...</code>) → chọn <strong>about</strong>."
            },
            {
              "num": 137,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "issues",
                "B": "clients",
                "C": "articles",
                "D": "proposals"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. issues</span></strong><br>• Cụm từ quen thuộc <code>address issues</code> (giải quyết/xử lý các sự cố, vấn đề), quy chiếu lại <code>some problems</code>, dữ liệu bị lỗi và tệp không lưu được ở các câu trước → chọn <strong>issues</strong>."
            },
            {
              "num": 138,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "The network server will be expensive.",
                "B": "Your computer may be corrupted.",
                "C": "Thank you for your patience.",
                "D": "Contact the IT help desk."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu trước yêu cầu nhân viên tạm ngưng dùng mạng buổi sáng và hẹn hệ thống sẽ hoạt động lại vào buổi chiều → vị trí cuối email thông báo sự cố phù hợp nhất là lời cảm ơn lịch sự <strong>Thank you for your patience.</strong> (Cảm ơn sự kiên nhẫn của các bạn)."
            }
          ]
        },
        {
          "id": 3,
          "range": "Questions 139–142",
          "docType": "Notice",
          "header": "April 2 • Takoradi Power & Gas (TP&G)",
          "bodyHtml": "<p style=\"margin-bottom: 10px;\">Dear TP&G Customer,</p><p>Takoradi Power & Gas (TP&G) is committed to providing every customer with dependable electricity service. To this end, we need to make some improvements to our <span class=\"p6-blank\" data-q=\"139\">[ 139 ]</span>. A maintenance crew will be upgrading transformers in your neighbourhood on or about 22 April, beginning at 10 A.M. <span class=\"p6-blank\" data-q=\"140\">[ 140 ]</span>, we will need to shut off the electricity to residences in your area from approximately 10 A.M. to 1 P.M. on that day. <span class=\"p6-blank\" data-q=\"141\">[ 141 ]</span>. We hope that by <span class=\"p6-blank\" data-q=\"142\">[ 142 ]</span> this notice, any disruptions caused by the planned outage will be minimized.</p>",
          "translation": "Kính gửi Quý khách hàng của TP&G,<br>Takoradi Power & Gas (TP&G) cam kết mang đến cho mọi khách hàng dịch vụ điện năng đáng tin cậy. Để đạt được mục tiêu này, chúng tôi cần thực hiện một số nâng cấp đối với <strong>[139] hệ thống</strong> của mình. Đội ngũ bảo trì sẽ tiến hành nâng cấp các máy biến áp tại khu phố của quý khách vào khoảng ngày 22 tháng 4, bắt đầu lúc 10 giờ sáng. <strong>[140] Rất tiếc</strong>, chúng tôi sẽ phải cắt điện đối với các hộ gia đình trong khu vực của quý khách từ khoảng 10 giờ sáng đến 1 giờ chiều ngày hôm đó. <strong>[141] Chúng tôi thành thật xin lỗi vì sự bất tiện tạm thời này.</strong> Chúng tôi hy vọng rằng bằng việc <strong>[142] gửi</strong> thông báo này, mọi gián đoạn do đợt cắt điện theo kế hoạch gây ra sẽ được giảm thiểu tối đa.",
          "questions": [
            {
              "num": 139,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "office",
                "B": "system",
                "C": "vehicles",
                "D": "records"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. system</span></strong><br>• Câu trước nói về dịch vụ điện đáng tin cậy, câu sau nói đội bảo trì sẽ nâng cấp máy biến áp (<code>upgrading transformers</code>) → công ty cần cải thiện <strong>hệ thống</strong> (điện) của mình → chọn <strong>system</strong>."
            },
            {
              "num": 140,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "If not",
                "B": "Nonetheless",
                "C": "Unfortunately",
                "D": "On the other hand"
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Unfortunately</span></strong><br>• Vế sau thông báo một tin bất tiện cho khách hàng (sẽ phải cắt điện từ 10 giờ sáng đến 1 giờ chiều) → mở đầu bằng trạng từ bày tỏ sự tiếc nuối <strong>Unfortunately</strong> (Rất tiếc / Không may là)."
            },
            {
              "num": 141,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "We apologize for the temporary inconvenience.",
                "B": "We respond to most service requests within 24 hours.",
                "C": "Other companies specialize in lighting installations.",
                "D": "Here are some tips for reducing your energy bill."
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br>• Câu liền trước vừa thông báo sẽ cắt điện tạm thời 3 tiếng (10 A.M. – 1 P.M.) → theo đúng văn phong thông báo dịch vụ, câu tiếp theo là lời xin lỗi khách hàng (<code>We apologize for the temporary inconvenience</code>) trước khi nói mong giảm thiểu gián đoạn ở câu cuối → chọn <strong>A</strong>."
            },
            {
              "num": 142,
              "type": "Ngữ pháp (Danh động từ sau giới từ)",
              "options": {
                "A": "sent",
                "B": "to send",
                "C": "will send",
                "D": "sending"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. sending</span></strong><br>• Sau giới từ <code>by</code> + động từ phải chia ở dạng danh động từ <code>V-ing</code> (<code>by sending this notice</code> = bằng việc gửi thông báo này) → chọn <strong>sending</strong>."
            }
          ]
        },
        {
          "id": 4,
          "range": "Questions 143–146",
          "docType": "E-mail",
          "header": "To: hanna.kalita@netmail.co.uk • From: patientoutreach@ebmp.co.uk • Date: 12 June • Subject: Invitation to patient portal",
          "bodyHtml": "<p style=\"margin-bottom: 10px;\">Dear Ms. Kalita,</p><p>East Burberry Medical Practice has recently rolled out its patient portal, Burmed Connect. This service <span class=\"p6-blank\" data-q=\"143\">[ 143 ]</span> to help you manage your healthcare at your convenience. You are invited to create an account to access the portal. Once enrolled, you will be able to book appointments with our doctors as well as view your medical records and request prescriptions. <span class=\"p6-blank\" data-q=\"144\">[ 144 ]</span>, you can use Burmed Connect to send messages to your doctor. Only you and your doctor will be able to see any messages exchanged between the two of you. <span class=\"p6-blank\" data-q=\"145\">[ 145 ]</span>.</p><p style=\"margin-top: 10px;\">To create an account, start by going to www.eastburberrymedicalpractice/patient-portal.co.uk. If you experience any difficulties with the <span class=\"p6-blank\" data-q=\"146\">[ 146 ]</span> process, please call 20 5550 0169.</p><p style=\"margin-top: 10px;\">Sincerely,<br>Emma Richardson, Patient Outreach Coordinator</p>",
          "translation": "Kính gửi cô Kalita,<br>Phòng khám East Burberry Medical Practice gần đây đã ra mắt cổng thông tin bệnh nhân mang tên Burmed Connect. Dịch vụ này <strong>[143] được thiết kế nhằm</strong> giúp cô quản lý việc chăm sóc sức khỏe một cách thuận tiện. Trân trọng mời cô tạo tài khoản để truy cập vào cổng thông tin này. Sau khi đăng ký, cô sẽ có thể đặt lịch hẹn với các bác sĩ của chúng tôi cũng như xem hồ sơ bệnh án và yêu cầu kê đơn thuốc. <strong>[144] Hơn nữa</strong>, cô còn có thể sử dụng Burmed Connect để nhắn tin cho bác sĩ của mình. Chỉ có cô và bác sĩ mới có thể xem các tin nhắn trao đổi giữa hai người. <strong>[145] Bảo vệ quyền riêng tư của cô là trách nhiệm mà chúng tôi luôn đặt lên hàng đầu.</strong><br>Để tạo tài khoản, hãy bắt đầu bằng cách truy cập www.eastburberrymedicalpractice/patient-portal.co.uk. Nếu cô gặp bất kỳ khó khăn nào trong quy trình <strong>[146] đăng ký</strong>, vui lòng gọi số 20 5550 0169.<br>Trân trọng,<br>Emma Richardson, Điều phối viên Chăm sóc Bệnh nhân",
          "questions": [
            {
              "num": 143,
              "type": "Chia thì (Hiện tại đơn bị động)",
              "options": {
                "A": "has been intended",
                "B": "will be intended",
                "C": "was intended",
                "D": "is intended"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. is intended</span></strong><br>• Mô tả chức năng, mục đích hiện hành của cổng thông tin vừa ra mắt → chia thì <strong>Hiện tại đơn</strong> thể bị động với cấu trúc quen thuộc <code>be intended to V0</code> (nhằm mục đích làm gì) → chọn <strong>is intended</strong>."
            },
            {
              "num": 144,
              "type": "Từ nối chuyển ý",
              "options": {
                "A": "Furthermore",
                "B": "Instead",
                "C": "However",
                "D": "Otherwise"
              },
              "answer": "A",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Furthermore</span></strong><br>• Câu trước liệt kê các tính năng của cổng thông tin (đặt lịch hẹn, xem hồ sơ y tế, yêu cầu đơn thuốc); câu này bổ sung thêm tính năng nhắn tin trực tiếp cho bác sĩ → chọn từ nối bổ sung <strong>Furthermore</strong> (Hơn nữa / Thêm vào đó)."
            },
            {
              "num": 145,
              "type": "Điền câu hoàn chỉnh",
              "options": {
                "A": "Our previous portal will no longer be updated.",
                "B": "The health app can be downloaded from our Web site.",
                "C": "Protecting your privacy is a responsibility we take seriously.",
                "D": "You will be locked out of your account after a third failed attempt."
              },
              "answer": "C",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br>• Câu liền trước nhấn mạnh tính bảo mật: <em>'Only you and your doctor will be able to see any messages exchanged between the two of you'</em> (Chỉ cô và bác sĩ mới xem được tin nhắn trao đổi).<br>• Câu chốt đoạn <strong>C</strong> (<em>'Protecting your privacy is a responsibility we take seriously'</em>) khẳng định cam kết bảo vệ quyền riêng tư — nối ý tuyệt đối."
            },
            {
              "num": 146,
              "type": "Từ vựng ngữ cảnh",
              "options": {
                "A": "selection",
                "B": "registration",
                "C": "invention",
                "D": "deletion"
              },
              "answer": "B",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. registration</span></strong><br>• Câu liền trước hướng dẫn cách tạo tài khoản (<code>To create an account, start by going to...</code>) → nếu gặp khó khăn trong quy trình <strong>đăng ký</strong> (<code>the registration process</code>), hãy gọi số hỗ trợ → chọn <strong>registration</strong>."
            }
          ]
        }
      ]
    }
  ]
};
