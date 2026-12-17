// TOEIC READING PART 06 - Knowledge Topics & ETS 2024 Practice Data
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
    }
  ]
};
