// TOEIC READING PART 06 - Logical 7-Module Curriculum & ETS 2024 Practice Data (Tests 01-10)
const toeicPart6Data = {
  "overview": {
    "sub": "PART 06 • TEXT COMPLETION",
    "title": "TỔNG QUAN TOEIC PART 06",
    "html": "\n      <div class=\"slide-callout\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-circle-info\"></i> Cấu trúc chuẩn IIG Việt Nam / ETS (Format hiện hành)</span>\n        <div style=\"margin-top: 8px; font-size: var(--fs-body); line-height: 1.8;\">\n          <strong>Part 6 (Text Completion – Hoàn thành đoạn văn)</strong> gồm <strong>16 câu hỏi</strong> (từ câu <strong>131 đến 146</strong>), chia thành <strong>4 đoạn văn ngắn</strong> (mỗi đoạn có 4 chỗ trống). Đây là cầu nối giữa câu đơn (Part 5) và bài đọc dài (Part 7): ngoài ngữ pháp – từ vựng, thí sinh phải bám <strong>ngữ cảnh xuyên câu</strong> và xử lý <strong>4 câu điền nguyên câu hoàn chỉnh</strong>.\n        </div>\n      </div>\n\n      <div class=\"welcome-stats\" style=\"margin: 22px 0;\">\n        <div class=\"stat-card\"><div class=\"stat-value\">16</div><div class=\"stat-label\">Câu hỏi (131–146)</div></div>\n        <div class=\"stat-card\"><div class=\"stat-value\">4 × 4</div><div class=\"stat-label\">4 đoạn × 4 chỗ trống</div></div>\n        <div class=\"stat-card\"><div class=\"stat-value\">7–8'</div><div class=\"stat-label\">Thời gian mục tiêu</div></div>\n      </div>\n\n      <div class=\"slide-callout callout-purple\" style=\"margin-top: 16px;\">\n        <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-layer-group\"></i> 4 Dạng câu hỏi cốt lõi trong 16 câu Part 6</span>\n        <div class=\"verb-pattern-grid\" style=\"margin-top: 12px;\">\n          <div class=\"verb-pattern-item\">\n            <div class=\"verb-phrase\"><span class=\"hl-core\">1. Ngữ pháp & Từ loại (~4–5 câu)</span></div>\n            <div class=\"verb-meaning\">Xử lý nhanh 10–15s giống Part 5</div>\n          </div>\n          <div class=\"verb-pattern-item theme-purple\">\n            <div class=\"verb-phrase\"><span class=\"hl-core-purple\">2. Thì & Mốc thời gian chéo (~2–3 câu)</span></div>\n            <div class=\"verb-meaning\">Soi mốc thời gian ở câu trước / sau</div>\n          </div>\n          <div class=\"verb-pattern-item theme-orange\">\n            <div class=\"verb-phrase\"><span class=\"hl-vocab\">3. Từ vựng, Collocations & Từ nối (~5–6 câu)</span></div>\n            <div class=\"verb-meaning\">Dựa ngữ cảnh, sắc thái & logic đoạn</div>\n          </div>\n          <div class=\"verb-pattern-item theme-pink\">\n            <div class=\"verb-phrase\"><span class=\"hl-core-pink\">4. Điền câu hoàn chỉnh (Đúng 4 câu)</span></div>\n            <div class=\"verb-meaning\">1 câu/đoạn • Bắt mạch liên kết câu</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"slide-callout callout-gold\" style=\"margin-top: 16px;\">\n        <div style=\"display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;\">\n          <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-file-lines\"></i> 10 Dạng văn bản công sở hay gặp nhất</span>\n          <span style=\"font-size: var(--fs-badge); color: var(--text-muted); font-style: italic;\"><i class=\"fa-solid fa-hand-pointer\"></i> Bấm từng thẻ để xem mẫu</span>\n        </div>\n        <div class=\"pos-tag-group p6-doctype-tabs\" style=\"margin-top: 12px;\">\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab active\" data-doc-tab=\"email\"><i class=\"fa-solid fa-at\"></i> 1. E-mail</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"article\"><i class=\"fa-solid fa-newspaper\"></i> 2. Article</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"webpage\"><i class=\"fa-solid fa-globe\"></i> 3. Web Page / Info</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"notice\"><i class=\"fa-solid fa-bullhorn\"></i> 4. Notice / Announcement</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"letter\"><i class=\"fa-solid fa-envelope-open-text\"></i> 5. Letter</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"memo\"><i class=\"fa-solid fa-note-sticky\"></i> 6. Memo</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"ad\"><i class=\"fa-solid fa-rectangle-ad\"></i> 7. Advertisement</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"brochure\"><i class=\"fa-solid fa-book-open\"></i> 8. Brochure / Flyer</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"instruction\"><i class=\"fa-solid fa-list-check\"></i> 9. Instructions / Policy</button>\n          <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"press\"><i class=\"fa-solid fa-bullhorn\"></i> 10. Press Release / Review</button>\n        </div>\n        <div class=\"p6-doctype-preview\">\n          <div class=\"p6-doctype-pane active\" data-doc-pane=\"email\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Trao đổi công việc nhanh; luôn có dòng <code>From / To / Subject / Date</code> — đọc dòng <code>Subject</code> đầu tiên để bắt ngay chủ đề!</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/email.png\" alt=\"Minh họa dạng văn bản E-mail\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"article\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Tin tức báo chí / kinh doanh viết ở ngôi thứ 3 khách quan (thường có tiêu đề đậm &amp; địa danh – ngày tháng mở bài).</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/article.png\" alt=\"Minh họa dạng văn bản Article\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"webpage\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Trang web giới thiệu công ty, sản phẩm, chương trình đào tạo hoặc hướng dẫn dịch vụ (thường có đường dẫn <code>www.</code> và nút <code>Click here</code>).</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/webpage.png\" alt=\"Minh họa dạng văn bản Web Page / Information\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"notice\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Thông báo công khai cho khách hàng / công chúng về sự kiện, hội thảo sắp tới, thay đổi giờ mở cửa hoặc lịch bảo trì.</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/notice.png\" alt=\"Minh họa dạng văn bản Notice / Announcement\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"letter\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Thư chính thức gửi khách hàng / đối tác bên ngoài; có ngày tháng, địa chỉ người nhận, lời chào (<code>Dear Mr./Ms.</code>) và lời kết trang trọng (<code>Sincerely</code>).</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/letter.png\" alt=\"Minh họa dạng văn bản Letter\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"memo\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Bản ghi nhớ nội bộ gửi tập thể nhân viên về chính sách mới, lịch tập huấn hoặc quy định công ty (<code>To: All Employees / From / Date / Re:</code>).</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/memo.png\" alt=\"Minh họa dạng văn bản Memo\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"ad\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Văn phong thuyết phục, nhiều tính từ tích cực và thường kết thúc bằng lời kêu gọi hành động (<em>Call..., Visit... today</em>).</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/ad.png\" alt=\"Minh họa dạng văn bản Advertisement\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"brochure\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Tờ rơi / ấn phẩm quảng bá tiện ích, địa điểm du lịch, khóa học hoặc dịch vụ nâng cấp; giọng thân thiện, nhiều thông tin ưu điểm.</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/brochure.png\" alt=\"Minh họa dạng văn bản Brochure / Flyer\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"instruction\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Hướng dẫn từng bước lắp đặt / sử dụng sản phẩm hoặc chính sách đổi trả; hay dùng <strong>câu mệnh lệnh (<code>V0</code>)</strong> và từ nối trình tự.</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/instruction.png\" alt=\"Minh họa dạng văn bản Instructions / Policy\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n          <div class=\"p6-doctype-pane\" data-doc-pane=\"press\">\n            <div class=\"p6-doctype-meta\"><strong>Đặc trưng:</strong> Thông cáo báo chí công bố hợp tác / ra mắt sản phẩm (<code>FOR IMMEDIATE RELEASE</code>) hoặc bài đánh giá trải nghiệm sản phẩm.</div>\n            <figure class=\"p6-doctype-figure\"><img src=\"images/part6/press_release.png\" alt=\"Minh họa dạng văn bản Press Release / Review\" class=\"p6-doctype-img\" loading=\"lazy\"></figure>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"slide-callout\" style=\"margin-top: 16px;\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-map-location-dot\"></i> Lộ trình học PART 06 chuẩn logic (7 Module — mỗi Module 1 kỹ năng)</span>\n        <div class=\"p6-table-wrap\" style=\"margin-top: 12px;\">\n          <table class=\"p6-table\">\n            <thead><tr><th style=\"width:32%;\">Module</th><th style=\"width:68%;\">Trọng tâm học viên sẽ nắm vững</th></tr></thead>\n            <tbody>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;1&quot;]').click()\"><td><strong>Module 01:</strong> Dạng Văn Bản &amp; Đọc Lướt</td><td>Nhận diện 10 dạng văn bản, mục đích, bố cục 3 phần và kỹ năng Skimming / Scanning</td></tr>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;2&quot;]').click()\"><td><strong>Module 02:</strong> Ngữ Pháp Đặc Thù Đoạn Văn</td><td>Chia thì xuyên câu, Bị động &amp; Động từ khiếm khuyết, Đảo ngữ loại 1, Cấu trúc đề nghị – yêu cầu, Rút gọn mệnh đề &amp; <em>what</em></td></tr>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;3&quot;]').click()\"><td><strong>Module 03:</strong> Từ Vựng &amp; Cụm Từ Thương Mại</td><td>Bẫy Word Forms, 10 cặp dễ nhầm, 8 chủ đề từ vựng, Gần nghĩa, Collocations, Phrasal Verbs (có đọc mẫu)</td></tr>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;4&quot;]').click()\"><td><strong>Module 04:</strong> Ngữ Cảnh &amp; Sắc Thái Nghĩa</td><td>5 manh mối ngữ cảnh, Từ đa nghĩa, Paraphrasing, Sắc thái Tích cực (+) / Tiêu cực (–)</td></tr>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;5&quot;]').click()\"><td><strong>Module 05:</strong> Từ Nối &amp; Đại Từ Thay Thế</td><td>7 nhóm Từ nối chuyển ý, bẫy dấu phẩy, Đại từ thay thế &amp; Cụm từ nhắc lại ý trước</td></tr>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;6&quot;]').click()\"><td><strong>Module 06:</strong> Điền Câu Hoàn Chỉnh</td><td>3 dấu hiệu keo dán trực quan, chọn câu theo 3 vị trí đoạn, quy trình 4 bước &amp; 3 bẫy cần tránh</td></tr>\n              <tr style=\"cursor:pointer;\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;7&quot;]').click()\"><td><strong>Module 07:</strong> Chiến Thuật &amp; Thực Chiến</td><td>Thứ tự giải 4 câu/đoạn, Loại trừ 3 tầng, Quản lý 7–8 phút, Mổ xẻ đoạn mẫu &amp; 10 đề ETS 2024</td></tr>\n            </tbody>\n          </table>\n        </div>\n      </div>\n\n      <div class=\"slide-callout\" style=\"margin-top: 16px;\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-rotate-left\"></i> Lưu ý tự ôn lại nền tảng từ PART 05</span>\n        <div style=\"margin-top: 8px; font-size: var(--fs-body); line-height: 1.75;\">\n          Các chủ điểm ngữ pháp nền tảng dưới đây vẫn thường xuyên xuất hiện trong Part 6. Học viên đã học chi tiết ở <strong>PART 05</strong> — bấm vào từng thẻ để ôn lại nhanh trước khi làm đề:\n        </div>\n        <div class=\"pos-tag-group\" style=\"margin-top: 10px;\">\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;1&quot;]').click()\">Chủ điểm 01: Danh từ</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;2&quot;]').click()\">Chủ điểm 02: Động từ &amp; Các thì</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;3&quot;]').click()\">Chủ điểm 03–04: Tính từ &amp; Trạng từ</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;5&quot;]').click()\">Chủ điểm 05: Câu bị động</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;6&quot;]').click()\">Chủ điểm 06: Mệnh đề quan hệ</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;7&quot;]').click()\">Chủ điểm 07: Hòa hợp Chủ – Vị</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;8&quot;]').click()\">Chủ điểm 08: V-ing &amp; To V</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;9&quot;]').click()\">Chủ điểm 09: Liên từ</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;10&quot;]').click()\">Chủ điểm 10: Giới từ</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;11&quot;]').click()\">Chủ điểm 11: Mạo từ &amp; Từ hạn định</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;12&quot;]').click()\">Chủ điểm 12: So sánh</span>\n          <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;13&quot;]').click()\">Chủ điểm 13: Lựa chọn từ vựng</span>\n        </div>\n      </div>\n\n      \n      <div class=\"slide-callout\" style=\"margin-top: 20px;\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-regular fa-image\"></i> Đề thi thật minh họa — Part 6 (Câu 131–134)</span>\n        <figure class=\"p6-doctype-figure\" style=\"max-width: 860px;\">\n          <img src=\"images/overview/part6_sample.jpg\" alt=\"Đề thi thật minh họa Part 6 (ETS 2024 - Test 01, câu 131–134)\" class=\"p6-doctype-img\" loading=\"lazy\">\n          <figcaption>Mẫu đề thi thật Part 6: 1 đoạn văn với 4 chỗ trống — gồm cả câu điền từ và câu điền cả câu hoàn chỉnh (trích ETS 2024 – Test 01, câu 131–134).</figcaption>\n        </figure>\n      </div>\n\n      <div style=\"margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap;\">\n        <button class=\"btn btn-primary\" onclick=\"document.querySelector('.part6-topic-item[data-p6-topic=&quot;1&quot;]').click()\"><i class=\"fa-solid fa-book-open\"></i> HỌC MODULE 01</button>\n        <button class=\"btn btn-secondary\" onclick=\"document.querySelector('.part6-test-item[data-p6-test=&quot;1&quot;]').click()\"><i class=\"fa-solid fa-file-signature\"></i> LÀM ĐỀ MẪU ETS 2024 – TEST 01</button>\n      </div>\n    "
  },
  "topics": [
    {
      "id": 1,
      "title": "MODULE 01: DẠNG VĂN BẢN & KỸ NĂNG ĐỌC LƯỚT (TEXT TYPES & READING SKILLS)",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 01: DẠNG VĂN BẢN & KỸ NĂNG ĐỌC LƯỚT",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n          <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n            <i class=\"fa-solid fa-magnifying-glass-chart\"></i>\n          </div>\n          <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">TEXT TYPES &amp; READING STRATEGIES</h2>\n          <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 700px; margin: 0 auto 18px auto; line-height: 1.75; text-align: center !important;\">\n            Trong đề thi TOEIC Part 6 thực tế, các đoạn văn phổ biến nhất là <strong>E-mail (~30%)</strong>, <strong>Article (15%)</strong>, <strong>Web Page / Information (11%)</strong>, <strong>Notice / Announcement (12%)</strong>, <strong>Letter &amp; Memo (15%)</strong>, cùng <strong>Advertisement, Brochure / Flyer, Instructions và Press Release</strong>. Đọc đúng loại văn bản và bố cục trong 5 giây đầu giúp tránh dịch lan man và chọn đúng ngữ cảnh ngay lập tức.\n          </p>\n          <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n            <span class=\"pos-tag\"><i class=\"fa-solid fa-file-lines\"></i> 10 Dạng văn bản &amp; Mục đích</span>\n            <span class=\"pos-tag tag-gold\"><i class=\"fa-solid fa-sitemap\"></i> Bố cục văn bản 3 phần</span>\n            <span class=\"pos-tag\"><i class=\"fa-solid fa-bolt\"></i> Skimming &amp; Scanning</span>\n          </div>\n        </div>"
        },
        {
          "slide_index": 2,
          "title": "I. 10 DẠNG VĂN BẢN THƯỜNG GẶP TRONG PART 6",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\">\n          <table class=\"p6-table\">\n            <thead>\n              <tr><th>Dạng văn bản</th><th>Dấu hiệu nhận diện nhanh</th><th>Nội dung &amp; Văn phong đặc trưng</th></tr>\n            </thead>\n            <tbody>\n              <tr><td><strong>1. E-mail</strong></td><td><code>From, To, Date, Subject, Dear...</code></td><td>Trao đổi công việc, xác nhận đơn hàng, phản hồi — phổ biến nhất (~30%)</td></tr>\n              <tr><td><strong>2. Article</strong></td><td>Tiêu đề đậm, địa danh–ngày (<code>LONDON</code>)</td><td>Tin tức kinh doanh, khai trương, mở rộng — giọng khách quan ngôi 3</td></tr>\n              <tr><td><strong>3. Web Page / Information</strong></td><td>Đường dẫn web, <code>About us, Visitor Info</code></td><td>Giới thiệu công ty, sản phẩm, chương trình đào tạo hoặc hướng dẫn dịch vụ</td></tr>\n              <tr><td><strong>4. Notice / Announcement</strong></td><td><code>Attention, Please note, We are pleased...</code></td><td>Thông báo đổi giờ mở cửa, bảo trì, quy định mới hoặc công bố sự kiện</td></tr>\n              <tr><td><strong>5. Letter</strong></td><td>Ngày tháng, địa chỉ, <code>Dear Mr./Ms., Sincerely</code></td><td>Thư chính thức gửi khách hàng / đối tác bên ngoài — văn phong trang trọng</td></tr>\n              <tr><td><strong>6. Memo</strong></td><td><code>To: All Employees, From, Date, Re:</code></td><td>Ghi nhớ nội bộ thông báo lịch họp, quy định nhân sự, nâng cấp hệ thống</td></tr>\n              <tr><td><strong>7. Advertisement</strong></td><td><code>Special offer, Discount, Visit today</code></td><td>Quảng cáo thuyết phục, nhiều tính từ tích cực &amp; lời kêu gọi hành động</td></tr>\n              <tr><td><strong>8. Brochure / Flyer</strong></td><td>Tiêu đề ngắn, giới thiệu tiện ích / địa điểm</td><td>Tờ rơi &amp; ấn phẩm giới thiệu dịch vụ, sự kiện, du lịch, khóa học</td></tr>\n              <tr><td><strong>9. Instructions / Policy</strong></td><td><code>First / Next / Then</code>, câu mệnh lệnh (<code>V0</code>)</td><td>Hướng dẫn từng bước sử dụng sản phẩm hoặc chính sách đổi trả / giao hàng</td></tr>\n              <tr><td><strong>10. Press Release / Review</strong></td><td><code>FOR IMMEDIATE RELEASE</code>, <code>candid opinion</code></td><td>Thông cáo báo chí ra mắt sản phẩm / bổ nhiệm, hoặc bài đánh giá sản phẩm</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <div class=\"slide-callout\" style=\"margin-top: 12px; padding: 12px 16px;\">\n          <div style=\"display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;\">\n            <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-regular fa-image\"></i> Ảnh minh họa 10 dạng văn bản thường gặp</span>\n            <span style=\"font-size: var(--fs-badge); color: var(--text-muted); font-style: italic;\">Bấm từng thẻ để xem mẫu</span>\n          </div>\n          <div class=\"pos-tag-group p6-doctype-tabs\" style=\"margin-top: 10px;\">\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab active\" data-doc-tab=\"m1-email\">1. E-mail</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-article\">2. Article</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-webpage\">3. Web Page / Info</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-notice\">4. Notice / Announcement</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-letter\">5. Letter</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-memo\">6. Memo</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-ad\">7. Advertisement</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-brochure\">8. Brochure / Flyer</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-instruction\">9. Instructions / Policy</button>\n            <button type=\"button\" class=\"pos-tag p6-doctype-tab\" data-doc-tab=\"m1-press\">10. Press Release / Review</button>\n          </div>\n          <div class=\"p6-doctype-preview\">\n            <div class=\"p6-doctype-pane active\" data-doc-pane=\"m1-email\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/email.png\" alt=\"Minh họa dạng văn bản E-mail\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-article\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/article.png\" alt=\"Minh họa dạng văn bản Article\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-webpage\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/webpage.png\" alt=\"Minh họa dạng văn bản Web Page / Information\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-notice\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/notice.png\" alt=\"Minh họa dạng văn bản Notice / Announcement\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-letter\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/letter.png\" alt=\"Minh họa dạng văn bản Letter\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-memo\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/memo.png\" alt=\"Minh họa dạng văn bản Memo\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-ad\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/ad.png\" alt=\"Minh họa dạng văn bản Advertisement\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-brochure\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/brochure.png\" alt=\"Minh họa dạng văn bản Brochure / Flyer\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-instruction\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/instruction.png\" alt=\"Minh họa dạng văn bản Instructions / Policy\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n            <div class=\"p6-doctype-pane\" data-doc-pane=\"m1-press\"><figure class=\"p6-doctype-figure\" style=\"margin-top:0;\"><img src=\"images/part6/press_release.png\" alt=\"Minh họa dạng văn bản Press Release / Review\" class=\"p6-doctype-img\" loading=\"lazy\"></figure></div>\n          </div>\n        </div>"
        },
        {
          "slide_index": 3,
          "title": "II. NGƯỜI NHẬN & 10 MỤC ĐÍCH GIAO TIẾP CÔNG SỞ",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\">\n  <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-compass\"></i> 4 Câu hỏi định vị ngữ cảnh giao tiếp ngay khi mở bài</span>\n  <div class=\"slide-grid-2\" style=\"margin-top: 10px;\">\n    <div class=\"verb-pattern-item\"><div class=\"verb-phrase\"><span class=\"hl-core\">1. Who is the writer?</span></div><div class=\"verb-meaning\">Ai viết? (Quản lý, CSKH, nhà cung cấp, phóng viên...)</div></div>\n    <div class=\"verb-pattern-item\"><div class=\"verb-phrase\"><span class=\"hl-core\">2. Who is the intended audience?</span></div><div class=\"verb-meaning\">Gửi cho ai? (Toàn nhân viên, khách hàng, ứng viên...)</div></div>\n    <div class=\"verb-pattern-item theme-orange\"><div class=\"verb-phrase\"><span class=\"hl-vocab\">3. What is the purpose?</span></div><div class=\"verb-meaning\">Mục đích chính của văn bản là gì?</div></div>\n    <div class=\"verb-pattern-item theme-purple\"><div class=\"verb-phrase\"><span class=\"hl-core-purple\">4. What is the main topic?</span></div><div class=\"verb-meaning\">Vấn đề / sự kiện trung tâm đang bàn tới là gì?</div></div>\n  </div>\n</div>\n<div class=\"slide-callout callout-gold\" style=\"margin-top: 14px;\">\n  <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-bullseye\"></i> 10 Mục đích giao tiếp công sở phổ biến nhất trong TOEIC (Bấm vào từ để nghe phát âm)</span>\n  <div class=\"p6-table-wrap\" style=\"margin-top: 10px;\">\n    <table class=\"p6-table p6-table-paired\">\n      <thead><tr><th>Mục đích</th><th>Ý nghĩa</th><th>Mục đích</th><th>Ý nghĩa</th></tr></thead>\n      <tbody>\n        <tr><td><span class=\"p6-speak\" data-speak=\"to inform\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to inform<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>cung cấp thông tin / cập nhật</td><td><span class=\"p6-speak\" data-speak=\"to confirm\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to confirm<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>xác nhận (đơn hàng, lịch hẹn)</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"to announce\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to announce<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thông báo (sự kiện, chính sách)</td><td><span class=\"p6-speak\" data-speak=\"to complain\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to complain<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>phàn nàn, khiếu nại sự cố</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"to request\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to request<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>yêu cầu, đề nghị thực hiện</td><td><span class=\"p6-speak\" data-speak=\"to persuade\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to persuade<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thuyết phục sử dụng / đăng ký</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"to invite\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to invite<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>mời tham dự sự kiện / hội thảo</td><td><span class=\"p6-speak\" data-speak=\"to promote\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to promote<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>quảng bá sản phẩm / ưu đãi</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"to apologize\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to apologize<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>xin lỗi (vì lỗi hàng, chậm trễ)</td><td><span class=\"p6-speak\" data-speak=\"to remind\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to remind<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>nhắc nhở (hạn chót, gia hạn)</td></tr>\n      </tbody>\n    </table>\n  </div>\n</div>"
        },
        {
          "slide_index": 4,
          "title": "III. BỐ CỤC 3 PHẦN CHUẨN CỦA MỘT ĐOẠN VĂN PART 6",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 12px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-sitemap\"></i> Nắm rõ bố cục giúp bạn đoán đúng vai trò của chỗ trống (đặc biệt khi Điền câu hoàn chỉnh!)</span>\n        </div>\n        <div class=\"slide-grid-3\">\n          <div class=\"tense-card\">\n            <div class=\"tense-header\"><span class=\"tense-name\">1. OPENING (Mở đầu)</span></div>\n            <div class=\"tense-formula\">Nêu mục đích / Tin chính</div>\n            <div style=\"font-size: var(--fs-body); line-height: 1.7; margin-top: 6px;\">\n              • Giới thiệu lý do viết thư (<em>I am writing to..., Please be advised that...</em>).<br>\n              • Trong <strong>Article</strong>: câu đầu tóm tắt ngay <em>Ai – Làm gì – Khi nào – Ở đâu</em>.\n            </div>\n          </div>\n          <div class=\"tense-card tense-gold\">\n            <div class=\"tense-header\"><span class=\"tense-name\">2. BODY (Thân bài)</span></div>\n            <div class=\"tense-formula\">Chi tiết / Lý do / Điều kiện</div>\n            <div style=\"font-size: var(--fs-body); line-height: 1.7; margin-top: 6px;\">\n              • Triển khai thời gian, địa điểm, nguyên nhân, quyền lợi hoặc hướng dẫn từng bước.<br>\n              • Chứa nhiều <strong>từ nối chuyển ý</strong> &amp; <strong>đại từ thay thế</strong>.\n            </div>\n          </div>\n          <div class=\"tense-card tense-green\">\n            <div class=\"tense-header\"><span class=\"tense-name\">3. CLOSING (Kết thúc)</span></div>\n            <div class=\"tense-formula\">Call to Action / Liên hệ</div>\n            <div style=\"font-size: var(--fs-body); line-height: 1.7; margin-top: 6px;\">\n              • Lời kêu gọi hành động (<em>Register today, Reply by Friday, Call...</em>).<br>\n              • Hoặc lời cảm ơn, xin lỗi &amp; hướng dẫn liên hệ khi cần hỗ trợ.\n            </div>\n          </div>\n        </div>\n        <div class=\"slide-callout callout-gold\" style=\"margin-top: 14px; padding: 12px 16px;\">\n          <i class=\"fa-solid fa-lightbulb\" style=\"color: var(--color-gold);\"></i> <strong>Điểm nhấn thực chiến:</strong> Khi chỗ trống nằm ở <strong>cuối Email / Quảng cáo</strong>, đáp án điền câu hoàn chỉnh có xác suất rất cao là <strong>lời kêu gọi hành động (Call to Action)</strong> hoặc <strong>thông tin liên hệ</strong>.\n        </div>"
        },
        {
          "slide_index": 5,
          "title": "IV. KỸ NĂNG ĐỌC LƯỚT (SKIMMING) & QUÉT THÔNG TIN (SCANNING)",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\" style=\"margin-bottom: 12px;\">\n          <table class=\"p6-table\">\n            <thead>\n              <tr><th>Tiêu chí</th><th>Skimming (Đọc lướt lấy ý chính)</th><th>Scanning (Quét tìm chi tiết cụ thể)</th></tr>\n            </thead>\n            <tbody>\n              <tr><td><strong>Mục tiêu</strong></td><td>Nắm nhanh <strong>Main Idea, Topic, Purpose</strong> &amp; giọng văn</td><td>Tìm chính xác <strong>ngày tháng (Date), tên riêng, con số, từ khóa</strong></td></tr>\n              <tr><td><strong>5 Vị trí ưu tiên</strong></td><td><strong>1.</strong> Tiêu đề / Subject • <strong>2.</strong> Câu mở đầu • <strong>3.</strong> Câu chủ đề đoạn • <strong>4.</strong> Câu kết • <strong>5.</strong> Từ khóa mục đích</td><td>Dòng <code>Date</code> đầu thư, danh từ gốc câu trước, dấu hiệu thời gian quanh chỗ trống</td></tr>\n              <tr><td><strong>Tác dụng Part 6</strong></td><td>Chọn đúng văn phong, sắc thái nghĩa và câu chèn mạch lạc</td><td>Chốt chuẩn thì động từ xuyên câu và tìm đúng đại từ thay thế số ít / số nhiều</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <div class=\"slide-callout callout-green\" style=\"padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-envelope-open-text\"></i> Minh họa Skimming 5 giây trên Email công sở</span>\n          <div style=\"margin-top: 8px; padding: 10px 14px; border-radius: 10px; background: rgba(87, 144, 171, 0.12); border-left: 3.5px solid #5790AB; font-size: var(--fs-body); line-height: 1.65;\">\n            <strong>Subject:</strong> Changes to the Employee Training Schedule — <em>Dear Employees, Please be informed that the training session originally scheduled for Monday has been postponed until Wednesday due to the instructor's unexpected absence.</em>\n          </div>\n          <div style=\"margin-top: 8px; font-size: var(--fs-body);\">\n            ➔ Chỉ cần đọc <strong>Subject + câu đầu</strong>, ta chốt ngay: <strong>Loại:</strong> E-mail nội bộ • <strong>Chủ đề:</strong> Đổi lịch đào tạo • <strong>Mục đích:</strong> <code>To inform</code> • <strong>Ý chính:</strong> Dời buổi học từ Thứ Hai sang Thứ Tư.\n          </div>\n        </div>"
        },
        {
          "slide_index": 6,
          "title": "VÍ DỤ THỰC HÀNH 01",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <div style=\"margin-bottom: 6px;\"><span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-envelope-open-text\"></i> Đọc lướt ngữ cảnh đoạn thư gửi nhà cung cấp để chọn động từ phù hợp</span></div>\n          <div style=\"font-size: var(--fs-body); color: var(--text-secondary); line-height: 1.65;\">\n            <em>\"I am writing to ask that you send replacement products as soon as possible for the 22 missing hammers and 17 damaged screwdrivers that we are returning in a separate package.\"</em>\n          </div>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            I trust that you will send the replacements before Friday of this week, as we need to <span class=\"blank-space\">_ _ _ _</span> merchandise for an upcoming sales event scheduled for the July 4 holiday week.\n          </div>\n        </div>",
          "options": {
            "A": "refuse",
            "B": "restock",
            "C": "record",
            "D": "reward"
          },
          "correct_answer": "B",
          "explanation_html": "• Skimming ngữ cảnh: cửa hàng bị thiếu hàng do lô hàng lỗi (<em>missing hammers, damaged screwdrivers</em>) và sắp có đợt khuyến mãi lớn (<em>upcoming sales event</em>) ➔ cần <strong>bổ sung lại hàng hóa vào kho</strong>.<br>➔ Chọn <strong class=\"hl-green\">B. restock</strong> (nhập bổ sung hàng).<br>• Loại A (<em>refuse</em>: từ chối), C (<em>record</em>: ghi chép), D (<em>reward</em>: thưởng)."
        },
        {
          "slide_index": 7,
          "title": "VÍ DỤ THỰC HÀNH 02",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-list-check\"></i> Nhận diện văn phong của đoạn hướng dẫn sử dụng để chọn dạng từ chính xác</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            First, remove the protective film from the display screen. Next, <span class=\"blank-space\">_ _ _ _</span> the battery pack firmly into the rear compartment until it clicks into place.\n          </div>\n        </div>",
          "options": {
            "A": "inserted",
            "B": "inserting",
            "C": "insertion",
            "D": "insert"
          },
          "correct_answer": "D",
          "explanation_html": "• Loại văn bản là <strong>Instructions (Hướng dẫn các bước)</strong> với chuỗi mệnh lệnh song hành <code>First, remove... Next, ______</code> ➔ cần động từ nguyên mẫu mệnh lệnh (<code>V0</code>).<br>➔ Chọn <strong class=\"hl-green\">D. insert</strong> (lắp vào). Loại A (<code>V2/ed</code>), B (<code>V-ing</code>), C (danh từ)."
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
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Văn bản là <strong>Memo nội bộ về chính sách đỗ xe (parking policy)</strong> → câu mở đầu phải thông báo quy định đỗ xe cho nhân viên (<code>staff vehicles</code>, <code>parking permit</code>).<br>• Loại A (hộ chiếu/sân bay), C (quảng cáo bán lẻ), D (nhà hàng)."
        },
        {
          "question": "Read the opening of an e-mail: 'Subject: Invoice #4082 Overdue — Dear Ms. Park, This is a friendly note that payment for your March order was due last Friday.' What is the main purpose of this e-mail?",
          "options": {
            "A": "To promote a new product line",
            "B": "To remind a client about an overdue payment",
            "C": "To apologize for a shipping delay",
            "D": "To invite staff to a conference"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Dòng <code>Subject: Invoice #4082 Overdue</code> và cụm <code>payment ... was due last Friday</code> cho thấy mục đích là <strong>To remind</strong> (nhắc nhở khách thanh toán hóa đơn quá hạn).<br>• Loại A (quảng bá), C (xin lỗi), D (mời hội nghị)."
        },
        {
          "question": "Read the closing line of an advertisement: 'Enjoy 30% off all ergonomic office chairs through Sunday. ______'",
          "options": {
            "A": "Visit our downtown showroom or order online at www.comfortdesk.com today!",
            "B": "The warehouse was inspected for fire safety three years ago.",
            "C": "Please attach your résumé and two letters of reference.",
            "D": "The quarterly tax report has been approved by the auditor."
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Theo bố cục chuẩn của <strong>Advertisement (Quảng cáo)</strong>, câu kết thúc thường là <strong>Call to Action (lời kêu gọi mua hàng / truy cập ngay)</strong> → chọn <strong>A</strong>.<br>• Loại B (kiểm tra kho), C (tuyển dụng), D (báo cáo thuế)."
        },
        {
          "question": "Read the excerpt from a public notice: 'The downtown library will close early at 4:00 P.M. this Thursday for scheduled system ______. Regular hours will resume on Friday.'",
          "options": {
            "A": "vacation",
            "B": "applause",
            "C": "maintenance",
            "D": "souvenirs"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. maintenance</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Dạng <strong>Notice (Thông báo đóng cửa sớm)</strong> kết hợp cụm công sở quen thuộc <code>scheduled system maintenance</code> (bảo trì hệ thống theo lịch trình) → chọn <strong class=\"hl-vocab\">maintenance</strong>."
        },
        {
          "question": "When you quickly look at the top of a Part 6 e-mail solely to check 'Date: May 10' so you can determine the verb tense of an event on May 25, which reading skill are you applying?",
          "options": {
            "A": "Scanning",
            "B": "Word-by-word translation",
            "C": "Paraphrasing",
            "D": "Brainstorming"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Scanning</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Scanning</strong> là kỹ thuật quét nhanh để tìm một chi tiết cụ thể (ngày tháng, con số, tên riêng) thay vì đọc hết văn bản → chọn <strong class=\"hl-vocab\">Scanning</strong>."
        },
        {
          "question": "Read the excerpt from a business article: 'SEATTLE (May 4) — Apex Robotics ______ plans yesterday to open a new research center employing 200 engineers.'",
          "options": {
            "A": "announces",
            "B": "announced",
            "C": "will announce",
            "D": "is announcing"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. announced</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Văn bản là <strong>Article (Bài báo tin tức)</strong> kèm trạng từ quá khứ <code>yesterday</code> → chia Quá khứ đơn (<code>V2/ed</code>) → chọn <strong class=\"hl-vocab\">announced</strong>."
        }
      ]
    },
    {
      "id": 2,
      "title": "MODULE 02: NGỮ PHÁP ĐẶC THÙ ĐOẠN VĂN (GRAMMAR IN CONTEXT)",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 02: NGỮ PHÁP ĐẶC THÙ ĐOẠN VĂN PART 6",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n        <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n          <i class=\"fa-solid fa-code-branch\"></i>\n        </div>\n        <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">NGỮ PHÁP ĐẶC THÙ ĐOẠN VĂN</h2>\n        <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 720px; margin: 0 auto 18px auto; line-height: 1.85; text-align: center !important;\">\n          Nối tiếp trực tiếp từ <strong>13 Chủ điểm ngữ pháp PART 05</strong>, Module này tách rõ từng chuyên đề ngữ pháp đặc trưng xuất hiện thường xuyên trong các đoạn văn công sở Part 6.\n        </p>\n        <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n          <span class=\"pos-tag\">1. Chia thì xuyên câu</span>\n          <span class=\"pos-tag tag-gold\">2. Động từ khiếm khuyết</span>\n          <span class=\"pos-tag\">3. Câu bị động</span>\n          <span class=\"pos-tag tag-gold\">4. Điều kiện &amp; Đảo ngữ</span>\n          <span class=\"pos-tag\">5. Câu đề nghị – yêu cầu</span>\n          <span class=\"pos-tag tag-gold\">6. Rút gọn Mệnh đề quan hệ</span>\n          <span class=\"pos-tag\">7. Rút gọn Mệnh đề trạng ngữ</span>\n          <span class=\"pos-tag tag-gold\">8. Phân biệt what vs. that / which</span>\n        </div>\n      </div>"
        },
        {
          "slide_index": 2,
          "title": "I. CHIA THÌ XUYÊN CÂU & ĐỐI CHIẾU NGÀY GỬI (DATE)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n    <i class=\"fa-solid fa-rotate-left\" style=\"color: var(--color-cyan);\"></i> <strong>Ôn lại công thức các thì cơ bản tại</strong>\n    <span class=\"pos-tag\" style=\"cursor:pointer; margin: 0 4px;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;2&quot;]').click()\">PART 05 – Chủ điểm 02</span>.\n    Khác với Part 5 (dấu hiệu thời gian nằm ngay trong 1 câu), ở Part 6 cần bám <strong>trục thời gian xuyên câu</strong> và đối chiếu với <strong>dòng ngày gửi (Date)</strong>:\n  </div>\n  <div class=\"p6-table-wrap\" style=\"margin-bottom: 14px;\">\n    <table class=\"p6-table\">\n      <thead><tr><th style=\"width:22%;\">Mốc thời gian trong đoạn</th><th style=\"width:31%;\">Thì &amp; Công thức chính xác</th><th style=\"width:47%;\">Ví dụ thực tế &amp; Cách nhận diện</th></tr></thead>\n      <tbody>\n        <tr>\n          <td><strong>1. Quá khứ đã chấm dứt</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Xảy ra trước ngày gửi (Date)</span></td>\n          <td><strong>Quá khứ đơn:</strong><br><code>S + V2/ed</code></td>\n          <td><em>When Ms. Ellison <u>opened</u> the bistro, she <strong>offered</strong> a unique menu.</em><br>(Sự kiện đã hoàn tất ở mốc thời gian quá khứ.)</td>\n        </tr>\n        <tr>\n          <td><strong>2. Quá khứ ➔ Hiện tại</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Kéo dài từ mốc cũ đến nay</span></td>\n          <td><strong>Hiện tại hoàn thành:</strong><br><code>S + has / have + V3/ed</code><br><strong>Hiện tại hoàn thành tiếp diễn:</strong><br><code>S + has / have + been + V-ing</code></td>\n          <td><em>The firm <u>was founded</u> in 2010. <strong>Since then</strong>, it <strong>has grown</strong> rapidly.</em><br><em>She <strong>has been mentoring</strong> new staff for five years.</em><br>(Nhấn mạnh quá trình liên tục ➔ dùng Hiện tại hoàn thành tiếp diễn.)</td>\n        </tr>\n        <tr>\n          <td><strong>3. Hiện tại &amp; Lịch đang chạy</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Quy định, thực trạng hiện nay</span></td>\n          <td><strong>Hiện tại đơn:</strong><br><code>S + V0 / V(s/es)</code><br><strong>Hiện tại tiếp diễn:</strong><br><code>S + am / is / are + V-ing</code></td>\n          <td><em>Prices <strong>range</strong> from $20 to $50.</em> (thực trạng chung)<br><em>Our club <strong>is hosting</strong> its annual plant sale this weekend.</em> (kế hoạch đã chốt)</td>\n        </tr>\n        <tr>\n          <td><strong>4. Kế hoạch / Lịch sắp tới</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Diễn ra sau ngày gửi (Date)</span></td>\n          <td><strong>Tương lai đơn:</strong> <code>S + will + V0</code><br><strong>Tương lai tiếp diễn:</strong> <code>S + will + be + V-ing</code><br><strong>Kế hoạch trang trọng:</strong> <code>S + am / is / are + to + V0</code></td>\n          <td><em><strong>Date: April 4.</strong> The renovation <strong>will conclude</strong> on April 18.</em><br><em>The opening event <strong>is to feature</strong> a ribbon-cutting ceremony.</em></td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n  <div class=\"slide-callout callout-gold\" style=\"padding: 12px 16px;\">\n    <i class=\"fa-solid fa-lightbulb\" style=\"color: var(--color-gold);\"></i> <strong>Nguyên tắc quan trọng:</strong> Trong một đoạn văn Part 6, <strong>không phải mọi câu đều chia cùng một thì</strong>. Một Email hoàn toàn có thể mở đầu bằng Quá khứ (kể sự cố tuần trước), giữa đoạn dùng Hiện tại (nêu quy định đang áp dụng) và cuối thư dùng Tương lai (hẹn ngày giải quyết).\n  </div>"
        },
        {
          "slide_index": 3,
          "title": "II. ĐỘNG TỪ KHIẾM KHUYẾT THEO NGỮ CẢNH ĐOẠN VĂN",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n    <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-sliders\"></i> Cấu trúc chuẩn của Động từ khiếm khuyết (Modal Verbs)</span>\n    <div style=\"margin-top: 8px; line-height: 1.8;\">\n      Động từ khiếm khuyết diễn tả <strong>khả năng, sự cho phép, nghĩa vụ, lời khuyên hoặc dự đoán</strong> theo ngữ cảnh văn bản. Sau động từ khiếm khuyết, động từ <strong>LUÔN ở dạng nguyên mẫu <code>V0</code></strong> (không chia <code>s/es</code>):<br>\n      <span class=\"hl-box\" style=\"margin-top:6px;\">Chủ động: S + Modal + V0</span>\n      <span class=\"hl-box\" style=\"margin-top:6px; margin-left:6px;\">Bị động: S + Modal + be + V3/ed</span>\n      <span class=\"hl-box\" style=\"margin-top:6px; margin-left:6px;\">Tiếp diễn: S + Modal + be + V-ing</span>\n    </div>\n  </div>\n  <div class=\"p6-table-wrap\">\n    <table class=\"p6-table\">\n      <thead><tr><th style=\"width:22%;\">Động từ khiếm khuyết</th><th style=\"width:28%;\">Sắc thái &amp; Ngữ cảnh dùng</th><th style=\"width:50%;\">Ví dụ công sở trong Part 6</th></tr></thead>\n      <tbody>\n        <tr>\n          <td><strong><code>can / may</code></strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\"><code>S + be able to + V0</code></span></td>\n          <td>Khả năng, quyền lợi hoặc sự cho phép (trang trọng dùng <code>may</code>)</td>\n          <td><em>Clients <strong>may purchase</strong> this item in bulk at discounted prices.</em><br><em>Great bicycle trails <strong>can be accessed</strong> from our bus routes.</em></td>\n        </tr>\n        <tr>\n          <td><strong><code>must / have to</code></strong></td>\n          <td>Yêu cầu bắt buộc trong quy định, chính sách, điều khoản</td>\n          <td><em>Requests for refunds <strong>must be received</strong> within 60 days.</em><br><em>Employees <strong>must wear</strong> protective gear on the production floor.</em></td>\n        </tr>\n        <tr>\n          <td><strong><code>should</code></strong></td>\n          <td>Khuyến nghị, đề xuất, hướng dẫn công việc</td>\n          <td><em>Each department <strong>should designate</strong> one employee to handle mail.</em><br><em>Our company <strong>should be offering</strong> more flexible plans.</em></td>\n        </tr>\n        <tr>\n          <td><strong><code>will / would</code></strong></td>\n          <td><code>will</code>: kế hoạch chắc chắn<br><code>would</code>: nhận xét / đề xuất lịch sự</td>\n          <td><em>Once all parties sign, you <strong>will be notified</strong> by e-mail.</em><br><em>In my opinion, he <strong>would be</strong> an excellent project team leader.</em></td>\n        </tr>\n      </tbody>\n    </table>\n  </div>"
        },
        {
          "slide_index": 4,
          "title": "III. CÂU BỊ ĐỘNG THƯỜNG GẶP TRONG ĐOẠN VĂN PART 6",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n    <i class=\"fa-solid fa-rotate-left\" style=\"color: var(--color-cyan);\"></i> <strong>Ôn lại công thức Câu bị động cơ bản tại</strong>\n    <span class=\"pos-tag\" style=\"cursor:pointer; margin: 0 4px;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;5&quot;]').click()\">PART 05 – Chủ điểm 05</span>.\n    Trong Thông báo, Bài báo và Email công sở Part 6, câu bị động thường xuất hiện ở <strong>3 dạng trọng tâm</strong> sau:\n  </div>\n  <div class=\"p6-table-wrap\" style=\"margin-bottom: 14px;\">\n    <table class=\"p6-table\">\n      <thead><tr><th style=\"width:23%;\">Dạng câu bị động</th><th style=\"width:31%;\">Cấu trúc đầy đủ</th><th style=\"width:46%;\">Ví dụ công sở trong Part 6</th></tr></thead>\n      <tbody>\n        <tr>\n          <td><strong>1. Bị động Hiện tại đơn</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Quy trình, sự thật, đặc tính cố định</span></td>\n          <td><code>S + am / is / are + V3/ed</code><br><code>S + am / is / are + based on / intended for + N</code></td>\n          <td><em>The virtual tours <strong>are created</strong> using a 3D camera.</em><br><em>This political thriller <strong>is based</strong> on a bestselling book.</em></td>\n        </tr>\n        <tr>\n          <td><strong>2. Bị động Quá khứ đơn</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Sự việc, sự cố đã xảy ra</span></td>\n          <td><code>S + was / were + V3/ed</code></td>\n          <td><em>We are sorry that your order <strong>was delayed</strong> last week.</em><br><em>The first annual science festival <strong>was held</strong> in Oglesby.</em></td>\n        </tr>\n        <tr>\n          <td><strong>3. Bị động Tương lai &amp; Lịch trình</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Thông báo kế hoạch sắp tới</span></td>\n          <td><code>S + will + be + V3/ed</code><br><code>S + am / is / are + scheduled + to + V0</code></td>\n          <td><em>The official launch <strong>will be announced</strong> on September 25.</em><br><em>Your free trial <strong>is scheduled</strong> to end on February 10.</em></td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n  <div class=\"slide-callout callout-green\" style=\"padding: 12px 16px;\">\n    <i class=\"fa-solid fa-check-double\" style=\"color: var(--color-cyan);\"></i> <strong>Mẹo chốt nhanh Chủ động vs. Bị động trong 3 giây:</strong> (1) Xét <strong>chủ ngữ là người hay vật</strong> (vật không tự thực hiện hành động ➔ Bị động); (2) Soi <strong>phía sau chỗ trống</strong>: có danh từ tân ngữ trực tiếp ➔ ưu tiên Chủ động; gặp giới từ (<code>by, from, on, within, to</code>) hoặc dấu chấm câu ➔ ưu tiên Bị động!\n  </div>"
        },
        {
          "slide_index": 5,
          "title": "IV. CÂU ĐIỀU KIỆN LOẠI 1 & ĐẢO NGỮ TRONG EMAIL CÔNG SỞ",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n      <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-code-branch\"></i> Đi từ câu điều kiện gốc ➔ cách chuyển sang dạng đảo ngữ trang trọng</span>\n      <div style=\"margin-top: 6px; line-height: 1.75;\">\n        Trong Email và Thông báo Part 6, câu điều kiện phổ biến nhất là <strong>Câu điều kiện loại 1</strong> (tình huống có thể xảy ra ở hiện tại / tương lai) và dạng <strong>đảo ngữ bỏ <code>If</code></strong> của nó:\n      </div>\n    </div>\n    <div class=\"p6-table-wrap\" style=\"margin-bottom: 14px;\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:24%;\">Dạng câu điều kiện</th><th style=\"width:34%;\">Cấu trúc đầy đủ</th><th style=\"width:42%;\">Ví dụ công sở &amp; Cách chuyển đổi</th></tr></thead>\n        <tbody>\n          <tr>\n            <td><strong>1. Câu điều kiện loại 1 (Gốc)</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Điều kiện có thể xảy ra ở hiện tại / tương lai</span></td>\n            <td><code>If + S + V0 / V(s/es), S + will / can / may + V0</code><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Hoặc vế sau là câu mệnh lệnh: <code>please + V0</code></span></td>\n            <td><em><strong>If</strong> you <strong>need</strong> help, please <strong>contact</strong> us.</em><br><em><strong>If</strong> you <strong>fail</strong> to collect the item, it <strong>will be returned</strong>.</em></td>\n          </tr>\n          <tr>\n            <td><strong>2. Đảo ngữ Điều kiện loại 1</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Trang trọng hơn: bỏ <em>If</em>, đưa <em>Should</em> lên đầu</span></td>\n            <td><code>Should + S + V0, S + will / can / may + V0</code><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Động từ sau <code>Should + S</code> luôn giữ <code>V0</code> (kể cả S số ít)</span></td>\n            <td><em><s>If</s> you need help ➔ <strong>Should</strong> you <strong>need</strong> help, please contact us.</em><br><em><strong>Should</strong> the client <strong>decide</strong> to cancel, notify us immediately.</em></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"slide-callout callout-gold\" style=\"padding: 12px 16px;\">\n      <strong>3 từ nối điều kiện thay thế <code>If</code> hay ra thi nhất:</strong><br>\n      • <span class=\"p6-speak\" data-speak=\"unless\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">unless<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (= <em>if... not</em>: trừ khi) — <code>S + V + unless + S + V</code>: <em>You will not receive paper statements <strong>unless</strong> you inform us.</em><br>\n      • <span class=\"p6-speak\" data-speak=\"provided that\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">provided that<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> / <span class=\"p6-speak\" data-speak=\"as long as\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">as long as<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (với điều kiện là, miễn là) — <code>S + V + provided that + S + V</code>: <em>Staff may work remotely <strong>provided that</strong> they meet deadlines.</em><br>\n      • <span class=\"p6-speak\" data-speak=\"in case\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in case<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (phòng khi — chuẩn bị trước) — <code>S + V + in case + S + V</code>: <em>Keep a printed copy <strong>in case</strong> the system goes down.</em>\n    </div>"
        },
        {
          "slide_index": 6,
          "title": "V. CÂU ĐỀ NGHỊ – YÊU CẦU VỚI ĐỘNG TỪ NGUYÊN MẪU (V0)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 14px 18px;\">\n      <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-gavel\"></i> Quy tắc vàng: Tại sao chủ ngữ số ít (he / she / every employee) mà động từ KHÔNG thêm s/es?</span>\n      <div style=\"margin-top: 8px;\">\n        Khi câu có <strong>động từ hoặc tính từ mang ý yêu cầu, đề nghị, bắt buộc</strong> đi với <code>that</code>, động từ phía sau <strong>LUÔN giữ nguyên mẫu <code>V0</code></strong> (hoặc <code>be + V3/ed</code> nếu bị động) — <strong>KHÔNG</strong> chia <code>s/es</code>, <strong>KHÔNG</strong> chia quá khứ, và <strong>KHÔNG</strong> dùng <code>don't / doesn't</code>!\n      </div>\n      <div style=\"margin-top: 10px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start;\">\n        <span class=\"hl-box\">1. S1 + V (đề nghị / yêu cầu) + that + S2 + (not) + V0 / be + V3/ed</span>\n        <span class=\"hl-box\">2. It is + Adj (cần thiết / bắt buộc) + that + S + (not) + V0 / be + V3/ed</span>\n      </div>\n    </div>\n    <div class=\"slide-grid-2\" style=\"margin-bottom: 14px;\">\n      <div class=\"p6-vocab-card\">\n        <div class=\"p6-vocab-head\"><span>Động từ dấu hiệu hay gặp</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">S1 + V + that + S2 + V0</span></div>\n        <div class=\"p6-vocab-list\">\n          <div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\">recommend / suggest</span><span class=\"p6-vocab-def\">khuyến nghị / đề xuất</span></div>\n          <div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\">require / demand</span><span class=\"p6-vocab-def\">yêu cầu bắt buộc / đòi hỏi</span></div>\n          <div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\">request / ask / insist</span><span class=\"p6-vocab-def\">đề nghị / khăng khăng</span></div>\n        </div>\n      </div>\n      <div class=\"p6-vocab-card\">\n        <div class=\"p6-vocab-head\"><span>Tính từ dấu hiệu hay gặp</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">It is + Adj + that + S + V0</span></div>\n        <div class=\"p6-vocab-list\">\n          <div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\">essential / vital</span><span class=\"p6-vocab-def\">thiết yếu / cực kỳ quan trọng</span></div>\n          <div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\">important / necessary</span><span class=\"p6-vocab-def\">quan trọng / cần thiết</span></div>\n          <div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\">imperative / advisable</span><span class=\"p6-vocab-def\">bắt buộc cấp thiết / nên làm</span></div>\n        </div>\n      </div>\n    </div>\n    <div class=\"p6-table-wrap\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:18%;\">Dạng câu</th><th style=\"width:46%;\">Ví dụ chuẩn TOEIC</th><th style=\"width:36%;\">Giải thích dễ nhớ</th></tr></thead>\n        <tbody>\n          <tr><td><strong>Chủ động</strong></td><td><em>The manager recommends that every staff member <strong>attend</strong>.</em></td><td>Chủ ngữ số ít nhưng vẫn dùng <code>attend</code> (không thêm <em>s</em>)</td></tr>\n          <tr><td><strong>Phủ định</strong></td><td><em>Policy requires that employees <strong>not share</strong> passwords.</em></td><td>Đặt thẳng <code>not</code> trước <code>V0</code> (không dùng <em>do not</em>)</td></tr>\n          <tr><td><strong>Bị động</strong></td><td><em>It is essential that the contract <strong>be signed</strong> by Friday.</em></td><td>Dùng <code>be + V3/ed</code> (không chia <em>is signed</em>)</td></tr>\n        </tbody>\n      </table>\n    </div>"
        },
        {
          "slide_index": 7,
          "title": "VI. RÚT GỌN MỆNH ĐỀ QUAN HỆ (QUY TẮC & CÁC BƯỚC)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n      <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-scissors\"></i> Điều kiện &amp; 2 Bước rút gọn Mệnh đề quan hệ</span>\n      <div style=\"margin-top: 8px; line-height: 1.8;\">\n        • <strong>Điều kiện:</strong> Chỉ rút gọn khi đại từ quan hệ (<code>who / which / that</code>) làm <strong>CHỦ NGỮ</strong> (đứng ngay trước động từ).<br>\n        • <strong>Bước 1:</strong> Bỏ đại từ quan hệ <code>who / which / that</code> <em>(bỏ thêm <code>be</code> nếu là câu bị động)</em>.<br>\n        • <strong>Bước 2:</strong> Chuyển động từ về 1 trong <strong>3 dạng rút gọn chuẩn</strong> dưới đây:\n      </div>\n    </div>\n    <div class=\"p6-table-wrap\" style=\"margin-bottom: 14px;\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:24%;\">Trường hợp &amp; Dạng rút gọn</th><th style=\"width:38%;\">Câu đầy đủ (Trước rút gọn)</th><th style=\"width:38%;\">Câu sau khi rút gọn</th></tr></thead>\n        <tbody>\n          <tr>\n            <td><strong>1. Nghĩa Chủ động</strong><br><code>N + V-ing</code></td>\n            <td><em>Books <s>which cater</s> to craft lovers are popular.</em><br><em>Clients <s>who seek</s> assistance may call us.</em></td>\n            <td><em>Books <strong>catering</strong> to craft lovers are popular.</em><br><em>Clients <strong>seeking</strong> assistance may call us.</em></td>\n          </tr>\n          <tr>\n            <td><strong>2. Nghĩa Bị động</strong><br><code>N + V3/ed</code></td>\n            <td><em>Workshops <s>that are designed</s> to teach music...</em><br><em>Terminals <s>which are installed</s> in the library...</em></td>\n            <td><em>Workshops <strong>designed</strong> to teach music...</em><br><em>Terminals <strong>installed</strong> in the library...</em></td>\n          </tr>\n          <tr>\n            <td><strong>3. Sau số thứ tự / mục đích</strong><br><code>N + to + V0</code> / <code>to be + V3/ed</code></td>\n            <td><em>The auction <s>which will benefit</s> our program is soon.</em><br><em>She was the first person <s>who arrived</s>.</em></td>\n            <td><em>The auction <strong>to benefit</strong> our program is soon.</em><br><em>She was the first person <strong>to arrive</strong>.</em></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"slide-callout callout-gold\" style=\"padding: 12px 16px;\">\n      <i class=\"fa-solid fa-lightbulb\" style=\"color: var(--color-gold);\"></i> <strong>Mẹo nhận diện trong 2 giây:</strong> Thấy câu <strong>đã có sẵn 1 động từ chính chia thì</strong> và chỗ trống đứng ngay sau danh từ (không có <code>who / which / that</code>) ➔ <strong>loại ngay động từ chia thì</strong>, chỉ chọn <code>V-ing</code> (chủ động) hoặc <code>V3/ed</code> (bị động)!\n    </div>"
        },
        {
          "slide_index": 8,
          "title": "VII. RÚT GỌN MỆNH ĐỀ TRẠNG NGỮ (QUY TẮC & CÁC BƯỚC)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n      <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-scissors\"></i> Điều kiện &amp; 2 Bước rút gọn Mệnh đề trạng ngữ</span>\n      <div style=\"margin-top: 8px; line-height: 1.8;\">\n        • <strong>Điều kiện bắt buộc:</strong> Hai mệnh đề trong câu phải có <strong>CÙNG CHỦ NGỮ (<code>S1 = S2</code>)</strong>.<br>\n        • <strong>Bước 1:</strong> Giữ nguyên liên từ (<code>when, while, before, after, as, if, once...</code>) và <strong>bỏ chủ ngữ <code>S1</code></strong> <em>(bỏ thêm <code>be</code> nếu là bị động)</em>.<br>\n        • <strong>Bước 2:</strong> Chuyển động từ của mệnh đề phụ theo <strong>3 trường hợp chuẩn</strong> sau:\n      </div>\n    </div>\n    <div class=\"p6-table-wrap\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:24%;\">Trường hợp &amp; Công thức</th><th style=\"width:38%;\">Câu đầy đủ (Trước rút gọn)</th><th style=\"width:38%;\">Câu sau khi rút gọn</th></tr></thead>\n        <tbody>\n          <tr>\n            <td><strong>1. Nghĩa Chủ động</strong><br><code>Liên từ + V-ing, S + V</code></td>\n            <td><em>Read the handbook before <s>you enter</s> the lab.</em><br><em>When <s>you consult</s> an advisor, check fees.</em></td>\n            <td><em>Read the handbook before <strong>entering</strong> the lab.</em><br><em>When <strong>consulting</strong> an advisor, check fees.</em></td>\n          </tr>\n          <tr>\n            <td><strong>2. Nghĩa Bị động</strong><br><code>Liên từ + V3/ed, S + V</code></td>\n            <td><em>As <s>it is described</s> in detail, the train runs express.</em><br><em>Once <s>it is approved</s>, the request is processed.</em></td>\n            <td><em>As <strong>described</strong> in detail, the train runs express.</em><br><em>Once <strong>approved</strong>, the request is processed.</em></td>\n          </tr>\n          <tr>\n            <td><strong>3. Mệnh đề chỉ Mục đích</strong><br><code>To + V0, S + V</code> (chủ động)<br><code>To be + V3/ed, S + V</code> (bị động)</td>\n            <td><em><s>In order that you ensure</s> timely delivery, order online.</em><br><em><s>In order that you are considered</s> for admission, submit forms.</em></td>\n            <td><em><strong>To ensure</strong> timely delivery, order online.</em><br><em><strong>To be considered</strong> for admission, submit forms.</em></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>"
        },
        {
          "slide_index": 9,
          "title": "VIII. PHÂN BIỆT WHAT VS. THAT / WHICH / WHERE",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n      <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-circle-question\"></i> Nguyên tắc phân biệt nhanh dựa vào từ đứng ngay phía trước chỗ trống</span>\n      <div style=\"margin-top: 6px; line-height: 1.75;\">\n        Trong Part 6, học viên rất hay nhầm <strong><code>what</code></strong> (mệnh đề danh từ) với <strong><code>who / which / that / where</code></strong> (mệnh đề quan hệ). Chỉ cần nhìn xem <strong>phía trước chỗ trống có Danh từ hay không</strong>:\n      </div>\n    </div>\n    <div class=\"p6-table-wrap\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:24%;\">Loại mệnh đề</th><th style=\"width:32%;\">Dấu hiệu &amp; Cấu trúc đầy đủ</th><th style=\"width:44%;\">Ví dụ thực tế trong Part 6</th></tr></thead>\n        <tbody>\n          <tr>\n            <td><strong>1. Mệnh đề danh từ với <code>what</code></strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\"><code>what</code> = <em>cái mà / điều mà</em> (= <em>the thing that</em>)</span></td>\n            <td><strong>KHÔNG có danh từ</strong> phía trước:<br><code>S + V / giới từ + what + S + V</code><br><code>What + V / S + V + V (số ít)</code></td>\n            <td><em>They couldn't understand <strong>what</strong> was being said.</em><br><em>If <strong>what</strong> sets your company apart is its vision, highlight it early.</em></td>\n          </tr>\n          <tr>\n            <td><strong>2. Mệnh đề quan hệ</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\"><code>who / which / that / where</code></span></td>\n            <td><strong>CÓ danh từ</strong> ngay phía trước:<br><code>N (người/vật) + who / which / that + V</code><br><code>N (nơi chốn) + where + S + V</code></td>\n            <td><em>It took over the space of Plantains, <strong>which</strong> closed last year.</em><br><em>The address of the company <strong>where</strong> the goods were purchased.</em></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>"
        },
        {
          "slide_index": 10,
          "title": "VÍ DỤ THỰC HÀNH 01: CHIA THÌ XUYÊN CÂU",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n    <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-clock\"></i> Đọc kỹ hai câu liên tiếp để xác định mốc thời gian và chọn thì chính xác</span>\n  </div>\n  <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n    <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n      The company was established in 2010. Since then, it <span class=\"blank-space\">_ _ _ _</span> rapidly in the international market.\n    </div>\n  </div>",
          "options": {
            "A": "grew",
            "B": "has grown",
            "C": "will grow",
            "D": "is growing"
          },
          "correct_answer": "B",
          "explanation_html": "• Câu 1 nêu mốc thành lập trong quá khứ (<code>was established in 2010</code>).<br>• Câu 2 bắt đầu bằng cụm <code>Since then</code> (kể từ thời điểm năm 2010 kéo dài đến hiện tại) ➔ chia thì <strong>Hiện tại hoàn thành</strong>.<br>➔ Chọn <strong class=\"hl-green\">B. has grown</strong>. Loại A (mốc quá khứ đã chấm dứt), C (tương lai), D (đang diễn ra nhất thời)."
        },
        {
          "slide_index": 11,
          "title": "VÍ DỤ THỰC HÀNH 02: CẤU TRÚC ĐIỀU KIỆN TRANG TRỌNG",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-code-branch\"></i> Phân tích cấu trúc mệnh đề để chọn từ mở đầu chính xác</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            <span class=\"blank-space\">_ _ _ _</span> you decide to close your account, no action is necessary.\n          </div>\n        </div>",
          "options": {
            "A": "Also",
            "B": "Should",
            "C": "Because",
            "D": "Although"
          },
          "correct_answer": "B",
          "explanation_html": "• Cấu trúc đảo ngữ Câu điều kiện loại 1 trang trọng: <code>Should + S + V0, mệnh đề chính</code> (= <em>If you decide to close your account...</em>).<br>• Loại A (trạng từ không nối 2 mệnh đề), C & D (sai logic vì thư viện chưa biết chắc khách có đóng tài khoản hay không).<br>➔ Chọn <strong class=\"hl-green\">B. Should</strong>."
        }
      ],
      "questions": [
        {
          "question": "Ms. Rivera joined Apex Consulting in 2021 as a junior analyst. Since then, she ______ three major international accounts.",
          "options": {
            "A": "manages",
            "B": "managed",
            "C": "will manage",
            "D": "has managed"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has managed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Trục thời gian <em>Quá khứ (in 2021) ➔ Hiện tại (Since then)</em> → chia Hiện tại hoàn thành <strong class=\"hl-vocab\">has managed</strong>."
        },
        {
          "question": "Date: April 4. We are excited to confirm that the renovation of our lobby ______ on April 18, allowing us to reopen the main entrance.",
          "options": {
            "A": "completed",
            "B": "will conclude",
            "C": "has concluded",
            "D": "was concluding"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. will conclude</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Đối chiếu dòng ngày gửi (<code>April 4</code>) với ngày hoàn tất sự kiện (<code>April 18</code>) → sự việc ở tương lai → chọn <strong class=\"hl-vocab\">will conclude</strong>."
        },
        {
          "question": "______ the shipment arrived on schedule yesterday, the assembly line would not have experienced a four-hour delay.",
          "options": {
            "A": "Should",
            "B": "Had",
            "C": "Were",
            "D": "If"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Had</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Đảo ngữ Câu điều kiện loại 3: <code>Had + S + V3/ed, S + would have V3/ed</code> → chọn <strong class=\"hl-vocab\">Had</strong>."
        },
        {
          "question": "Employees may receive additional benefits ______ they complete the required training program.",
          "options": {
            "A": "unless",
            "B": "provided that",
            "C": "otherwise",
            "D": "despite"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. provided that</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cần liên từ điều kiện thuận (= <em>với điều kiện là / miễn là</em>) nối hai mệnh đề → chọn <strong class=\"hl-vocab\">provided that</strong>. Loại A (trừ khi — ngược nghĩa), C (trạng từ liên kết), D (giới từ + N)."
        },
        {
          "question": "The safety committee strongly recommends that every technician ______ protective eyewear while operating the laser cutter.",
          "options": {
            "A": "wears",
            "B": "wore",
            "C": "wear",
            "D": "wearing"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. wear</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cấu trúc đề nghị – yêu cầu: <code>recommend + that + S + V0</code>. Dù chủ ngữ <code>every technician</code> là số ít, động từ vẫn giữ nguyên mẫu không chia <code>s/es</code> → chọn <strong class=\"hl-vocab\">wear</strong>."
        },
        {
          "question": "It is essential that the revised contract ______ by both parties prior to Friday afternoon.",
          "options": {
            "A": "is signed",
            "B": "signed",
            "C": "signs",
            "D": "be signed"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. be signed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cấu trúc yêu cầu thể bị động: <code>It is essential that + S + be + V3/ed</code> → chọn <strong class=\"hl-vocab\">be signed</strong> (không dùng <code>is signed</code>)."
        },
        {
          "question": "The annual charity auction ______ our Young Designers Award program will take place next Friday evening at the grand ballroom.",
          "options": {
            "A": "will benefit",
            "B": "to benefit",
            "C": "benefits",
            "D": "has benefited"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. to benefit</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu đã có sẵn động từ chính chia thì là <code>will take place</code> → loại ngay các động từ chia thì A, C, D.<br>• Cần cụm nguyên mẫu có to chỉ mục đích (<em>buổi đấu giá nhằm hỗ trợ chương trình</em>) → chọn <strong class=\"hl-vocab\">to benefit</strong>."
        },
        {
          "question": "We guarantee fair pricing and dependable maintenance work, ______ by our comprehensive five-year service warranty.",
          "options": {
            "A": "backed",
            "B": "backing",
            "C": "backs",
            "D": "back"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. backed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Mệnh đề chính đã có động từ <code>guarantee</code>; sau dấu phẩy cần dạng động từ rút gọn (V-ing / V3/ed) bổ nghĩa cho <code>work</code> với dấu hiệu bị động <code>by our warranty</code> (<em>được bảo chứng bởi</em>) → chọn quá khứ phân từ <strong class=\"hl-vocab\">backed</strong>."
        }
      ]
    },
    {
      "id": 3,
      "title": "MODULE 03: TỪ VỰNG & CỤM TỪ THƯƠNG MẠI (VOCABULARY & COLLOCATIONS)",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 03: TỪ VỰNG & CỤM TỪ THƯƠNG MẠI",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n          <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n            <i class=\"fa-solid fa-briefcase\"></i>\n          </div>\n          <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">VOCABULARY, COLLOCATIONS &amp; WORD FORMS</h2>\n          <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 700px; margin: 0 auto 18px auto; line-height: 1.75; text-align: center !important;\">\n            Học viên TOEIC thường không yếu ngữ pháp cơ bản mà mất điểm vì <strong>thiếu cụm từ thương mại chuẩn</strong> và dính <strong>bẫy từ cùng gốc / từ gần nghĩa</strong>. <strong>Nguyên tắc vàng:</strong> luôn học theo <strong>cụm từ gắn tình huống công sở</strong> thay vì học từ rời rạc!\n          </p>\n          <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n            <span class=\"pos-tag\">Bẫy Word Forms nâng cao</span>\n            <span class=\"pos-tag tag-gold\">Từ gần nghĩa &amp; 10 Cặp dễ nhầm</span>\n            <span class=\"pos-tag\">Collocations • Phrasal Verbs • Prepositional Phrases</span>\n          </div>\n        </div>"
        },
        {
          "slide_index": 2,
          "title": "I. WORD FORMS NÂNG CAO — BẪY TỪ LOẠI ĐẶC TRƯNG PART 6",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\"><i class=\"fa-solid fa-rotate-left\" style=\"color: var(--color-cyan);\"></i> <strong>Ôn lại dấu hiệu nhận biết Danh từ, Động từ, Tính từ, Trạng từ</strong> tại <span class=\"pos-tag\" style=\"cursor:pointer; margin: 0 4px;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;1&quot;]').click()\">PART 05 – Chủ điểm 01–04</span>. Khi làm bài Part 6, cần chú ý thêm <strong>2 dạng từ loại dễ gây nhầm lẫn</strong> dưới đây:</div><div class=\"slide-grid-2\"><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>Bẫy 1: Đuôi -ing vs. -ed làm Tính từ</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Rất hay ra thi</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"amazing support\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">amazing support<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">sự hỗ trợ tuyệt vời (bản chất -ing)</div></div><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"outstanding results\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">outstanding results<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">kết quả xuất sắc (bản chất -ing)</div></div><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"specified date\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">specified date<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">ngày đã quy định (bị động -ed)</div></div><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"qualified candidate\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">qualified candidate<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">ứng viên đủ năng lực (trạng thái -ed)</div></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>Bẫy 2: Danh từ ghép công sở (Noun + Noun)</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Cụm cố định</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"quality control\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">quality control<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">kiểm soát chất lượng</div></div><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"delivery schedule\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">delivery schedule<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">lịch giao hàng</div></div><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"customer satisfaction\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">customer satisfaction<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">sự hài lòng của khách hàng</div></div><div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"product launch\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">product launch<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">sự ra mắt sản phẩm</div></div></div></div></div>"
        },
        {
          "slide_index": 3,
          "title": "II. 10 CẶP TỪ DỄ NHẦM KINH ĐIỂN TRONG TOEIC",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-2\"><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"economic\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">economic<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">thuộc về kinh tế</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"economical\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">economical<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">tiết kiệm chi phí</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"complimentary\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">complimentary<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">miễn phí (quà tặng kèm)</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"complementary\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">complementary<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">bổ sung, bổ trợ nhau</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"effective\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">effective<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">đạt kết quả / hiệu quả</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"efficient\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">efficient<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">hiệu suất cao (ít tốn kém)</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"personal\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">personal<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">thuộc cá nhân (tính từ)</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"personnel\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">personnel<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">đội ngũ nhân sự (danh từ)</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"successful\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">successful<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">thành công (tính từ)</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"succeed\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">succeed<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">thành công (động từ)</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"customer\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">customer<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">khách mua hàng hóa</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"client\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">client<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">khách dùng dịch vụ chuyên môn</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"responsible\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">responsible<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">có trách nhiệm</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"reliable\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">reliable<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">đáng tin cậy</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"raise\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">raise<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">làm tăng (+ tân ngữ O)</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"rise\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">rise<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">tự tăng lên (không + O)</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"available\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">available<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">có sẵn, rảnh rỗi</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"accessible\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">accessible<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">có thể tiếp cận, vào được</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-pair-group\"><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"assure\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">assure<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">trấn an ai (+ O)</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"ensure\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">ensure<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">đảm bảo điều gì (+ that)</span></div><div class=\"p6-pair-line\"><span class=\"p6-speak\" data-speak=\"insure\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">insure<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-pair-meaning\">mua bảo hiểm</span></div></div></div></div>"
        },
        {
          "slide_index": 4,
          "title": "III. TOEIC BUSINESS VOCABULARY — 8 CHỦ ĐỀ CÔNG SỞ CỐT LÕI",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-2\"><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>1. Recruitment</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Tuyển dụng</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"recruit\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">recruit<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">tuyển dụng</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"applicant\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">applicant<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">ứng viên</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"résumé\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">résumé<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">hồ sơ xin việc (CV)</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"vacancy\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">vacancy<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">vị trí tuyển dụng trống</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"shortlist\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">shortlist<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">danh sách rút gọn</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>2. Finance &amp; Accounting</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Tài chính – Kế toán</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"budget\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">budget<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">ngân sách</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"expense\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">expense<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">chi phí</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"invoice\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">invoice<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">hóa đơn thanh toán</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"revenue\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">revenue<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">doanh thu</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"reimburse\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">reimburse<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">hoàn trả chi phí</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>3. Marketing &amp; Sales</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Tiếp thị – Kinh doanh</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"campaign\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">campaign<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">chiến dịch</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"promotion\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">promotion<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">chương trình khuyến mãi</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"launch\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">launch<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">ra mắt sản phẩm</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"target audience\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">target audience<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">khách hàng mục tiêu</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"brand awareness\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">brand awareness<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">nhận diện thương hiệu</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>4. Logistics &amp; Shipping</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Vận chuyển – Kho vận</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"shipment\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">shipment<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">lô hàng gửi đi</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"warehouse\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">warehouse<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">nhà kho</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"inventory\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">inventory<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">hàng tồn kho</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"courier\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">courier<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">đơn vị chuyển phát</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"dispatch\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">dispatch<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">xuất hàng / gửi đi</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>5. Customer Service</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Chăm sóc khách hàng</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"inquiry\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">inquiry<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">thắc mắc / yêu cầu</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"complaint\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">complaint<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">khiếu nại</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"refund\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">refund<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">hoàn tiền</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"warranty\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">warranty<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">bảo hành</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"replacement\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">replacement<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">sản phẩm thay thế</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>6. HR &amp; Management</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Nhân sự – Quản trị</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"personnel\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">personnel<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">đội ngũ nhân sự</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"supervisor\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">supervisor<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">người giám sát</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"benefits\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">benefits<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">chế độ phúc lợi</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"appraisal\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">appraisal<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">đánh giá năng lực</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"relocate\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">relocate<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">chuyển địa điểm làm việc</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>7. Contracts &amp; Legal</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Hợp đồng – Pháp lý</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"agreement\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">agreement<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">thỏa thuận / hợp đồng</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"negotiate\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">negotiate<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">đàm phán</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"obligation\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">obligation<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">nghĩa vụ pháp lý</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"clause\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">clause<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">điều khoản</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"renewal\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">renewal<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">gia hạn hợp đồng</span></div></div></div><div class=\"p6-vocab-card\"><div class=\"p6-vocab-head\"><span>8. Office &amp; Facilities</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Văn phòng – Cơ sở vật chất</span></div><div class=\"p6-vocab-list\"><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"equipment\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">equipment<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">trang thiết bị</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"supplies\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">supplies<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">văn phòng phẩm / vật tư</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"maintenance\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">maintenance<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">bảo trì hệ thống</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"renovation\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">renovation<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">tu sửa / cải tạo</span></div><div class=\"p6-vocab-row\"><span class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"venue\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">venue<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></span><span class=\"p6-vocab-def\">địa điểm tổ chức</span></div></div></div></div>"
        },
        {
          "slide_index": 5,
          "title": "IV. SYNONYMS & NEAR SYNONYMS — PHÂN BIỆT 3 NHÓM TỪ GẦN NGHĨA",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\">\n  <table class=\"p6-table\">\n    <thead><tr><th>Nhóm nghĩa</th><th>Từ vựng</th><th>Nghĩa tiếng Việt</th><th>Điểm khác biệt bắt buộc nhớ khi làm Part 6</th></tr></thead>\n    <tbody>\n      <tr><td rowspan=\"4\"><strong>Mua / Nhận</strong></td><td><span class=\"p6-speak\" data-speak=\"purchase\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">purchase<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>mua</td><td>trang trọng hơn <em>buy</em> (hợp đồng, hóa đơn, chính sách công ty)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"acquire\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">acquire<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>mua lại / đạt được</td><td>dùng trong kinh doanh (<em>acquire a company / new skills</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"obtain\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">obtain<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>xin cấp / đạt được</td><td>qua thủ tục hoặc nỗ lực (<em>obtain a permit / approval / license</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"receive\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">receive<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>nhận</td><td>nhấn mạnh phía người nhận (<em>receive a package / confirmation</em>)</td></tr>\n      <tr><td rowspan=\"3\"><strong>Cung cấp</strong></td><td><span class=\"p6-speak\" data-speak=\"provide\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">provide<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>cung cấp</td><td>cung cấp dịch vụ / thông tin / hỗ trợ (<code>provide sb with sth</code>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"supply\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">supply<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>cung ứng</td><td>gắn với hàng hóa, vật tư, nguyên liệu theo nguồn cung</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"offer\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">offer<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đề nghị / đưa ra</td><td>đưa ra ưu đãi, cơ hội để bên kia chọn (<em>offer a discount / job</em>)</td></tr>\n      <tr><td rowspan=\"3\"><strong>Yêu cầu</strong></td><td><span class=\"p6-speak\" data-speak=\"require\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">require<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>yêu cầu (bắt buộc)</td><td>điều kiện bắt buộc theo quy định / tiêu chuẩn</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"request\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">request<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đề nghị lịch sự</td><td>đề nghị hỗ trợ hoặc cung cấp (<em>request a refund / quote</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"demand\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">demand<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đòi hỏi / nhu cầu</td><td>sắc thái mạnh, quyết liệt; hoặc danh từ <em>nhu cầu thị trường</em></td></tr>\n    </tbody>\n  </table>\n</div>"
        },
        {
          "slide_index": 6,
          "title": "V. COLLOCATIONS: VERB + NOUN (12 CỤM THƯƠNG MẠI TRỌNG TÂM)",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\"><table class=\"p6-table\"><thead><tr><th style=\"width:30%;\">Cụm Verb + Noun</th><th style=\"width:26%;\">Nghĩa thương mại</th><th style=\"width:44%;\">Ví dụ ngữ cảnh TOEIC</th></tr></thead><tbody><tr><td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"meet a deadline\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">meet a deadline<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"meet requirements\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">meet requirements<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td><td><div class=\"p6-stack\"><span>đáp ứng hạn chót</span><span>đáp ứng yêu cầu</span></div></td><td><em>The team worked overtime to <strong>meet the deadline</strong>.</em></td></tr><tr><td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"make a reservation\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">make a reservation<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"make a decision\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">make a decision<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td><td><div class=\"p6-stack\"><span>đặt chỗ trước</span><span>đưa ra quyết định</span></div></td><td><em>Guests should <strong>make a reservation</strong> in advance.</em></td></tr><tr><td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"conduct a survey\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">conduct a survey<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"conduct research\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">conduct research<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td><td><div class=\"p6-stack\"><span>tiến hành khảo sát</span><span>tiến hành nghiên cứu</span></div></td><td><em>We will <strong>conduct a survey</strong> on customer satisfaction.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"reach an agreement\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">reach an agreement<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đạt được thỏa thuận</td><td><em>Both firms finally <strong>reached an agreement</strong> on pricing.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"place an order\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">place an order<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đặt hàng</td><td><em>Clients may <strong>place an order</strong> directly on our website.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"submit an application\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">submit an application<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>nộp đơn ứng tuyển</td><td><em>Candidates must <strong>submit an application</strong> by Friday.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"provide assistance\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">provide assistance<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>cung cấp sự hỗ trợ</td><td><em>Our staff will gladly <strong>provide assistance</strong> at the desk.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"issue a refund\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">issue a refund<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>hoàn tiền cho khách</td><td><em>We will <strong>issue a full refund</strong> within five business days.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"launch a campaign\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">launch a campaign<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>phát động chiến dịch</td><td><em>Marketing plans to <strong>launch a campaign</strong> next spring.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"take responsibility\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">take responsibility<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>chịu trách nhiệm</td><td><em>Managers <strong>take responsibility</strong> for project outcomes.</em></td></tr><tr><td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"address a problem\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">address a problem<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"address a concern\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">address a concern<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td><td><div class=\"p6-stack\"><span>giải quyết vấn đề</span><span>giải quyết lo ngại</span></div></td><td><em>Support quickly <strong>addressed the billing problem</strong>.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"spare no effort\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">spare no effort<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>không tiếc công sức</td><td><em>Our studio <strong>spares no effort</strong> in creating crisp photos.</em></td></tr></tbody></table></div>"
        },
        {
          "slide_index": 7,
          "title": "VI. COLLOCATIONS: ADJECTIVE + NOUN (12 CỤM THƯƠNG MẠI TRỌNG TÂM)",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\"><table class=\"p6-table\"><thead><tr><th style=\"width:28%;\">Cụm Adjective + Noun</th><th style=\"width:26%;\">Nghĩa thương mại</th><th style=\"width:46%;\">Ví dụ ngữ cảnh TOEIC</th></tr></thead><tbody><tr><td><span class=\"p6-speak\" data-speak=\"heavy traffic\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">heavy traffic<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>giao thông đông đúc</td><td><em>Several commuters arrived late due to <strong>heavy traffic</strong>.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"strict regulations\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">strict regulations<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>quy định nghiêm ngặt</td><td><em>Food producers must follow <strong>strict regulations</strong>.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"annual report\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">annual report<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>báo cáo thường niên</td><td><em>The <strong>annual report</strong> will be published in March.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"financial statement\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">financial statement<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>báo cáo tài chính</td><td><em>Auditors reviewed the quarterly <strong>financial statement</strong>.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"qualified candidate\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">qualified candidate<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>ứng viên đủ năng lực</td><td><em>HR is interviewing each <strong>qualified candidate</strong> today.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"valuable experience\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">valuable experience<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>kinh nghiệm quý báu</td><td><em>The internship offers <strong>valuable experience</strong> in logistics.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"extensive experience\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">extensive experience<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>kinh nghiệm sâu rộng</td><td><em>She brings <strong>extensive experience</strong> in global sales.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"additional information\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">additional information<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thông tin bổ sung</td><td><em>Please contact us for any <strong>additional information</strong>.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"mutual agreement\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">mutual agreement<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thỏa thuận chung</td><td><em>The contract was ended by <strong>mutual agreement</strong>.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"competitive salary\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">competitive salary<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>mức lương cạnh tranh</td><td><em>The position offers a <strong>competitive salary</strong> and bonus.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"prompt response\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">prompt response<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>phản hồi nhanh chóng</td><td><em>Thank you for your <strong>prompt response</strong> to my inquiry.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"mandatory training\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">mandatory training<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đào tạo bắt buộc</td><td><em>All staff must attend the <strong>mandatory training</strong> session.</em></td></tr></tbody></table></div>"
        },
        {
          "slide_index": 8,
          "title": "VII. PHRASAL VERBS — 18 CỤM ĐỘNG TỪ THƯƠNG MẠI HAY RA THI",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\">\n  <table class=\"p6-table p6-table-paired\">\n    <thead><tr><th style=\"width:18%;\">Nhóm Xử lý</th><th style=\"width:32%;\">Nghĩa &amp; Cụm mẫu</th><th style=\"width:18%;\">Nhóm Công sở</th><th style=\"width:32%;\">Nghĩa &amp; Cụm mẫu</th></tr></thead>\n    <tbody>\n      <tr><td><span class=\"p6-speak\" data-speak=\"carry out\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">carry out<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tiến hành (<em>carry out repairs / a survey</em>)</td><td><span class=\"p6-speak\" data-speak=\"take over\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">take over<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tiếp quản (<em>take over a role</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"look into\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">look into<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>điều tra, xem xét (<em>look into an issue</em>)</td><td><span class=\"p6-speak\" data-speak=\"take on\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">take on<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đảm nhận / tuyển (<em>take on staff</em>)</td></tr>\n      <tr><td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"go over\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">go over<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"look over\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">look over<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td><td>xem xét kỹ / đọc lướt (<em>look over a file</em>)</td><td><span class=\"p6-speak\" data-speak=\"put off\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">put off<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>trì hoãn (<em>put off a meeting</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"find out\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">find out<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tìm ra, phát hiện (<em>find out the cause</em>)</td><td><span class=\"p6-speak\" data-speak=\"call off\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">call off<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>hủy bỏ (<em>call off an event</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"set up\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">set up<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thiết lập, thành lập (<em>set up an account</em>)</td><td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"hand in\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">hand in<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"turn in\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">turn in<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td><td>nộp (<em>hand in a report</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"follow up\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">follow up<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>theo dõi tiếp (<em>follow up with a client</em>)</td><td><span class=\"p6-speak\" data-speak=\"turn down\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">turn down<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>từ chối (<em>turn down an offer</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"fill out\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">fill out<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>điền biểu mẫu (<em>fill out a form</em>)</td><td><span class=\"p6-speak\" data-speak=\"bring up\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">bring up<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>đề cập (<em>bring up a concern</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"count on\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">count on<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tin cậy, trông cậy vào (<em>count on our team</em>)</td><td><span class=\"p6-speak\" data-speak=\"concentrate on\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">concentrate on<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tập trung vào (<em>concentrate on attracting clients</em>)</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"result from\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">result from<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>bắt nguồn từ (<em>issues that resulted from an error</em>)</td><td><span class=\"p6-speak\" data-speak=\"run out of\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">run out of<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>cạn kiệt (<em>run out of supplies</em>)</td></tr>\n    </tbody>\n  </table>\n</div>"
        },
        {
          "slide_index": 9,
          "title": "VIII. GIỚI TỪ & CỤM GIỚI TỪ CỐ ĐỊNH HAY RA TRONG PART 6",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\"><table class=\"p6-table\"><thead><tr><th style=\"width:30%;\">Giới từ / Cụm giới từ</th><th style=\"width:26%;\">Nghĩa thương mại</th><th style=\"width:44%;\">Ví dụ ngữ cảnh TOEIC</th></tr></thead><tbody>\n<tr><td><span class=\"p6-speak\" data-speak=\"regarding\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">regarding<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> <span style=\"color:var(--text-muted);\">(+ N)</span></td><td>về việc, liên quan đến</td><td><em>Contact us with any questions <strong>regarding</strong> the program.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"prior to\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">prior to<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> <span style=\"color:var(--text-muted);\">(+ N / V-ing)</span></td><td>trước khi (trang trọng)</td><td><em><strong>Prior to</strong> running his own restaurant, he worked as head chef.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"due to\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">due to<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> <span style=\"color:var(--text-muted);\">(+ N)</span></td><td>do, bởi vì (nguyên nhân)</td><td><em>The flight was delayed <strong>due to</strong> severe weather conditions.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"as well as\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">as well as<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> <span style=\"color:var(--text-muted);\">(+ N)</span></td><td>cũng như, và cả</td><td><em>Enjoy freshly brewed coffee <strong>as well as</strong> our pastries.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"in accordance with\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in accordance with<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tuân theo quy định</td><td><em>All work is done <strong>in accordance with</strong> safety laws.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"on behalf of\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">on behalf of<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thay mặt cho</td><td><em>I am writing <strong>on behalf of</strong> the management team.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"in response to\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in response to<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>nhằm phản hồi lại</td><td><em>We updated the hours <strong>in response to</strong> feedback.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"ahead of schedule\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">ahead of schedule<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>sớm hơn tiến độ</td><td><em>The lobby renovation finished <strong>ahead of schedule</strong>.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"at no additional cost\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">at no additional cost<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>miễn phí phụ thu</td><td><em>Gift wrapping is included <strong>at no additional cost</strong>.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"subject to\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">subject to<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> <span style=\"color:var(--text-muted);\">(+ N)</span></td><td>tùy thuộc / có thể đổi</td><td><em>Prices are <strong>subject to</strong> change without notice.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"in charge of\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in charge of<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>phụ trách, quản lý</td><td><em>Ms. Chen is <strong>in charge of</strong> regional operations.</em></td></tr>\n<tr><td><span class=\"p6-speak\" data-speak=\"regardless of\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">regardless of<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>bất kể, bất chấp</td><td><em>The fair will proceed <strong>regardless of</strong> the weather.</em></td></tr>\n</tbody></table></div>"
        },
        {
          "slide_index": 10,
          "title": "IX. 10 CẶP TRẠNG TỪ + TÍNH TỪ / V3/ed HAY ĐI CÙNG NHAU",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\"><table class=\"p6-table\"><thead><tr><th style=\"width:28%;\">Cụm từ hay đi cùng nhau</th><th style=\"width:26%;\">Nghĩa thương mại</th><th style=\"width:46%;\">Ví dụ ngữ cảnh TOEIC</th></tr></thead><tbody><tr><td><span class=\"p6-speak\" data-speak=\"highly recommended\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">highly recommended<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>rất được khuyến nghị</td><td><em>Early registration is <strong>highly recommended</strong> for all guests.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"widely available\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">widely available<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>có sẵn rộng rãi</td><td><em>Replacement filters are <strong>widely available</strong> at local stores.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"strongly encouraged\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">strongly encouraged<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>được khuyến khích mạnh</td><td><em>Employees are <strong>strongly encouraged</strong> to attend the workshop.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"fully equipped\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">fully equipped<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> <span style=\"color:var(--text-muted);\">(with)</span></td><td>trang bị đầy đủ tiện nghi</td><td><em>Every studio is <strong>fully equipped</strong> with modern lighting.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"closely monitored\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">closely monitored<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>được giám sát chặt chẽ</td><td><em>Shipping temperatures are <strong>closely monitored</strong> at all times.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"recently renovated\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">recently renovated<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>mới tu sửa gần đây</td><td><em>The hotel opened its <strong>recently renovated</strong> conference hall.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"newly appointed\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">newly appointed<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>mới được bổ nhiệm</td><td><em>Please welcome our <strong>newly appointed</strong> sales director.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"well established\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">well established<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>uy tín lâu đời, vững mạnh</td><td><em>We partnered with a <strong>well established</strong> courier firm.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"strictly prohibited\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">strictly prohibited<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>bị nghiêm cấm tuyệt đối</td><td><em>Photography is <strong>strictly prohibited</strong> inside the lab.</em></td></tr><tr><td><span class=\"p6-speak\" data-speak=\"readily available\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">readily available<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>luôn sẵn có để dùng ngay</td><td><em>Technical support is <strong>readily available</strong> by live chat.</em></td></tr></tbody></table></div>"
        },
        {
          "slide_index": 11,
          "title": "VÍ DỤ THỰC HÀNH 01",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-briefcase\"></i> Chọn cụm động từ phù hợp nhất với ngữ cảnh thông báo</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            Due to severe weather warnings across the region, event organizers had to <span class=\"blank-space\">_ _ _ _</span> the outdoor charity concert until next month.\n          </div>\n        </div>",
          "options": {
            "A": "put off",
            "B": "turn down",
            "C": "carry out",
            "D": "run out of"
          },
          "correct_answer": "A",
          "explanation_html": "• Có cụm <code>until next month</code> (sang tháng sau) ➔ sự kiện không bị hủy hẳn mà bị <strong>trì hoãn / dời lịch</strong>.<br>➔ Chọn <strong class=\"hl-green\">A. put off</strong> (trì hoãn). Loại B (từ chối), C (tiến hành), D (cạn kiệt)."
        },
        {
          "slide_index": 12,
          "title": "VÍ DỤ THỰC HÀNH 02",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-scale-balanced\"></i> Phân biệt cặp từ dễ nhầm dựa trên ngữ cảnh dịch vụ khách sạn</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            All hotel guests staying on the executive floor are entitled to a <span class=\"blank-space\">_ _ _ _</span> breakfast buffet each morning.\n          </div>\n        </div>",
          "options": {
            "A": "complementary",
            "B": "complimentary",
            "C": "competitive",
            "D": "comparable"
          },
          "correct_answer": "B",
          "explanation_html": "• Phân biệt cặp từ kinh điển: <code>complimentary</code> (chữ <strong>i</strong>) = <strong>miễn phí</strong> (quà tặng kèm của khách sạn/hãng bay); còn <code>complementary</code> (chữ <strong>e</strong>) = bổ sung, bổ trợ nhau.<br>➔ Chọn <strong class=\"hl-green\">B. complimentary</strong>."
        }
      ],
      "questions": [
        {
          "question": "The quality assurance team will ______ a thorough inspection of the manufacturing line before resuming full production.",
          "options": {
            "A": "carry out",
            "B": "turn down",
            "C": "call off",
            "D": "run out of"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. carry out</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cụm chuẩn: <code>carry out an inspection / survey / plan</code> (tiến hành kiểm tra) → chọn <strong class=\"hl-vocab\">carry out</strong>. Loại B (từ chối), C (hủy bỏ), D (cạn kiệt)."
        },
        {
          "question": "Before beginning construction on the new warehouse, contractors must ______ an official building permit from the city council.",
          "options": {
            "A": "obtain",
            "B": "supply",
            "C": "offer",
            "D": "demand"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. obtain</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cụm chuẩn thủ tục: <code>obtain a permit / license / approval</code> (xin cấp / đạt được giấy phép qua thủ tục) → chọn <strong class=\"hl-vocab\">obtain</strong>."
        },
        {
          "question": "If a purchased appliance arrives damaged, Abney Home Products will gladly ______ a full refund within five business days.",
          "options": {
            "A": "issue",
            "B": "reach",
            "C": "take",
            "D": "conduct"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. issue</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Collocation thương mại chuẩn: <code>issue a refund</code> (hoàn tiền) → chọn <strong class=\"hl-vocab\">issue</strong>. Loại B (<code>reach an agreement</code>), C (<code>take responsibility</code>), D (<code>conduct research</code>)."
        },
        {
          "question": "Only authorized ______ with valid security badges are permitted to enter the server room on the fourth floor.",
          "options": {
            "A": "personal",
            "B": "personality",
            "C": "personnel",
            "D": "personally"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. personnel</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cụm công sở cố định: <code>authorized personnel</code> (nhân sự được ủy quyền). Loại A (<code>personal</code>: tính từ — thuộc cá nhân), B (tính cách), D (trạng từ)."
        },
        {
          "question": "Switching to LED lighting throughout our three warehouses proved to be a far more ______ solution, cutting electricity bills by 35%.",
          "options": {
            "A": "economic",
            "B": "economical",
            "C": "economy",
            "D": "economist"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. economical</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Manh mối <code>cutting electricity bills by 35%</code> → cần tính từ mang nghĩa <strong>tiết kiệm chi phí</strong> = <strong class=\"hl-vocab\">economical</strong>. Loại A (<code>economic</code>: thuộc nền kinh tế), C & D (danh từ)."
        },
        {
          "question": "The new conference center is ______ equipped with high-speed Wi-Fi, acoustic panels, and interactive projection screens.",
          "options": {
            "A": "widely",
            "B": "fully",
            "C": "newly",
            "D": "closely"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. fully</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Word Partnership cố định: <code>fully equipped (with)</code> (được trang bị đầy đủ) → chọn <strong class=\"hl-vocab\">fully</strong>. Loại A (<code>widely available</code>), C (<code>newly appointed</code>), D (<code>closely monitored</code>)."
        },
        {
          "question": "All promotional discounts are ______ to change without prior written notice from headquarters.",
          "options": {
            "A": "behalf",
            "B": "accordance",
            "C": "subject",
            "D": "charge"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. subject</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Prepositional Phrase kinh điển trong điều khoản TOEIC: <code>be subject to change</code> (có thể thay đổi / tùy thuộc vào) → chọn <strong class=\"hl-vocab\">subject</strong>."
        },
        {
          "question": "Because raw material costs have continued to ______ steadily over the past two quarters, the manufacturer revised its wholesale catalog.",
          "options": {
            "A": "raise",
            "B": "rise",
            "C": "arouse",
            "D": "lift"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. rise</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Sau chỗ trống là trạng từ <code>steadily</code> (không có tân ngữ trực tiếp) → cần nội động từ <strong>tự tăng lên</strong> = <strong class=\"hl-vocab\">rise</strong>. Loại A (<code>raise + O</code> cần tân ngữ)."
        }
      ]
    },
    {
      "id": 4,
      "title": "MODULE 04: NGỮ CẢNH & SẮC THÁI NGHĨA (CONTEXTUAL MEANING & CONNOTATIONS)",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 04: NGỮ CẢNH & SẮC THÁI NGHĨA",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n          <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n            <i class=\"fa-solid fa-scale-balanced\"></i>\n          </div>\n          <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">CONTEXTUAL VOCABULARY &amp; MEANING</h2>\n          <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 700px; margin: 0 auto 18px auto; line-height: 1.75; text-align: center !important;\">\n            Khác với <strong>PART 05 – Chủ điểm 13</strong> (chọn từ trong 1 câu đơn), câu từ vựng ở Part 6 yêu cầu thí sinh khai thác <strong>manh mối ngữ cảnh (Context Clues)</strong>, bắt <strong>Paraphrasing xuyên câu</strong>, phân biệt <strong>sắc thái (+) / (–)</strong> và phân định rõ <strong>ngữ cảnh trong 1 câu vs. cấp đoạn</strong>.\n          </p>\n          <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n            <span class=\"pos-tag\">5 Loại Context Clues</span>\n            <span class=\"pos-tag tag-gold\">Đa nghĩa &amp; Paraphrasing</span>\n            <span class=\"pos-tag\">Sắc thái (+) / (–) &amp; Ngữ cảnh đoạn</span>\n          </div>\n        </div>"
        },
        {
          "slide_index": 2,
          "title": "I. 5 MANH MỐI NGỮ CẢNH GIÚP ĐOÁN NHANH ĐÁP ÁN",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Loại manh mối</th><th>Dấu hiệu nhận diện</th><th>Ví dụ suy luận trực tiếp</th></tr></thead>\n            <tbody>\n              <tr><td><strong>1. Definition (Định nghĩa)</strong></td><td><code>is / means / refers to</code>, dấu phẩy giải thích</td><td><em>A rain garden, which is a shallow sunken garden using a special soil mix...</em></td></tr>\n              <tr><td><strong>2. Example (Ví dụ)</strong></td><td><code>such as, for example, including, like</code></td><td><em>...digital safety measures, <strong>like</strong> avoiding scams and cyberattacks.</em></td></tr>\n              <tr><td><strong>3. Synonym (Đồng nghĩa)</strong></td><td>Câu trước nhắc cùng ý bằng từ khác</td><td><em>wash hands <strong>often</strong> ➔ <strong>Frequent</strong> hand washing prevents germs.</em></td></tr>\n              <tr><td><strong>4. Antonym (Trái nghĩa)</strong></td><td><code>however, unlike, whereas, instead, although</code></td><td><em><strong>Unlike</strong> our costly old model, the new printer is <strong>economical</strong>.</em></td></tr>\n              <tr><td><strong>5. Cause &amp; Effect (Nhân – Quả)</strong></td><td><code>due to, because, therefore, as a result</code></td><td><em><strong>Due to unusually high demand</strong> ➔ decided to <strong>increase</strong> production.</em></td></tr>\n            </tbody>\n          </table>\n        </div>"
        },
        {
          "slide_index": 3,
          "title": "II. TỪ ĐA NGHĨA & CÁCH CHỌN TỪ ĐÚNG TÌNH HUỐNG",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 12px; padding: 12px 16px;\">\n  <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-arrows-split-up-and-left\"></i> 1. Meaning in Context — Đừng dịch cứng 1 từ theo 1 nghĩa cố định!</span>\n  <div class=\"p6-table-wrap\" style=\"margin-top: 8px;\">\n    <table class=\"p6-table\">\n      <thead><tr><th>Từ gốc</th><th>Ngữ cảnh A</th><th>Ngữ cảnh B</th></tr></thead>\n      <tbody>\n        <tr><td><span class=\"p6-speak\" data-speak=\"launch\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">launch<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td><span class=\"p6-speak\" data-speak=\"launch a new product\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">launch a new product<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — ra mắt sản phẩm</td><td><span class=\"p6-speak\" data-speak=\"launch an investigation\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">launch an investigation<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — tiến hành điều tra</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"address\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">address<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td><span class=\"p6-speak\" data-speak=\"address an envelope\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">address an envelope<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — ghi địa chỉ phong bì</td><td><span class=\"p6-speak\" data-speak=\"address a complaint\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">address a complaint<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — giải quyết khiếu nại</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"cover\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">cover<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td><span class=\"p6-speak\" data-speak=\"cover travel expenses\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">cover travel expenses<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — chi trả chi phí</td><td><span class=\"p6-speak\" data-speak=\"cover safety topics\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">cover safety topics<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — bao gồm nội dung</td></tr>\n        <tr><td><span class=\"p6-speak\" data-speak=\"charge\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">charge<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td><span class=\"p6-speak\" data-speak=\"charge a late fee\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">charge a late fee<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — thu phí trễ hạn</td><td><span class=\"p6-speak\" data-speak=\"charge the battery\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">charge the battery<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> — sạc pin thiết bị</td></tr>\n      </tbody>\n    </table>\n  </div>\n</div>\n<div class=\"slide-callout callout-gold\" style=\"padding: 12px 16px;\">\n  <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-sliders\"></i> 2. Chọn từ đúng độ trang trọng &amp; mức độ mạnh – nhẹ</span>\n  <div style=\"margin-top: 6px; line-height: 1.7;\">\n    • <strong>Độ trang trọng:</strong> <span class=\"p6-speak\" data-speak=\"notify\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">notify<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> / <span class=\"p6-speak\" data-speak=\"inform\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">inform<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (trang trọng) ≠ <code>tell</code> • <span class=\"p6-speak\" data-speak=\"purchase\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">purchase<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> ≠ <code>buy</code> • <span class=\"p6-speak\" data-speak=\"assist\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">assist<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> ≠ <code>help</code>.<br>\n    • <strong>Mức độ mạnh – nhẹ:</strong> <span class=\"p6-speak\" data-speak=\"require\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">require<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> / <span class=\"p6-speak\" data-speak=\"mandate\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">mandate<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (bắt buộc) ≠ <span class=\"p6-speak\" data-speak=\"recommend\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">recommend<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> / <span class=\"p6-speak\" data-speak=\"encourage\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">encourage<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (khuyến nghị) • <span class=\"p6-speak\" data-speak=\"substantial\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">substantial<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (đáng kể) ≠ <span class=\"p6-speak\" data-speak=\"slight\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">slight<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (nhẹ).\n  </div>\n</div>"
        },
        {
          "slide_index": 4,
          "title": "III. DIỄN ĐẠT LẠI Ý BẰNG TỪ KHÁC (PARAPHRASING)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 12px; padding: 10px 16px;\"><i class=\"fa-solid fa-repeat\" style=\"color: var(--color-cyan);\"></i> <strong>Nguyên tắc Paraphrasing:</strong> Trong Part 6, ý ở câu trước thường được lặp lại ở câu sau bằng <strong>từ khác hoặc cấu trúc khác</strong> theo 3 kỹ thuật cốt lõi dưới đây:</div><div class=\"p6-table-wrap\"><table class=\"p6-table\"><thead><tr><th>Kỹ thuật Paraphrasing</th><th>Cách diễn đạt ở câu trước</th><th>Diễn đạt lại (Paraphrase)</th></tr></thead><tbody><tr><td rowspan=\"3\"><strong>1. Đổi từ đồng nghĩa</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Word A ➔ Synonym B</span></td><td>wash hands <strong>often</strong></td><td><strong>frequent</strong> hand washing</td></tr><tr><td>provided <strong>free of charge</strong></td><td><strong>complimentary</strong> materials</td></tr><tr><td><strong>change</strong> opening hours</td><td>these <strong>adjustments</strong></td></tr><tr><td rowspan=\"3\"><strong>2. Đổi từ loại</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Verb / Adj ➔ Noun</span></td><td>must be <strong>renewed</strong></td><td><strong>renewal</strong> must be completed</td></tr><tr><td><strong>expand</strong> operations</td><td>this <strong>expansion</strong></td></tr><tr><td><strong>delayed</strong> several times</td><td>multiple <strong>delays</strong></td></tr><tr><td rowspan=\"3\"><strong>3. Gọi tên chung (Nhóm chung)</strong><br><span style=\"font-size:var(--fs-small);color:var(--text-secondary);\">Liệt kê chi tiết ➔ Từ gọi chung</span></td><td>dining table and six chairs</td><td><strong>furniture</strong></td></tr><tr><td>hammers and screwdrivers</td><td><strong>tools / merchandise</strong></td></tr><tr><td>laptops, monitors, and printers</td><td><strong>office equipment</strong></td></tr></tbody></table></div>"
        },
        {
          "slide_index": 5,
          "title": "IV. TỪ MANG NGHĨA TÍCH CỰC (+) VS. TIÊU CỰC (–)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 14px 18px;\"><span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-lightbulb\"></i> Quy trình 2 bước loại nhanh 2–3 đáp án sai bằng sắc thái cảm xúc</span><div style=\"margin-top: 8px;\"><strong>Bước 1:</strong> Soi từ chỉ thái độ quanh chỗ trống (<code>pleased, thrilled, proud, honored</code> = <strong>(+)</strong>; <code>regret, unfortunately, apologize, complaint</code> = <strong>(–)</strong>).<br><strong>Bước 2:</strong> Chấm dấu <strong>(+) / (–)</strong> cho 4 phương án A, B, C, D ➔ loại ngay đáp án ngược chiều. <em>(Lưu ý: nếu có <code>however / although / despite</code> thì sắc thái 2 vế đảo ngược nhau!).</em></div></div><div class=\"p6-table-wrap\"><table class=\"p6-table p6-table-paired\"><thead><tr><th style=\"width:25%;\">Sắc thái Tích cực (+)</th><th style=\"width:25%;\">Sắc thái Tiêu cực (–)</th><th style=\"width:25%;\">Sắc thái Tích cực (+)</th><th style=\"width:25%;\">Sắc thái Tiêu cực (–)</th></tr></thead><tbody><tr><td><span class=\"p6-speak\" data-speak=\"outstanding\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">outstanding<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (xuất sắc)</td><td><span class=\"p6-speak\" data-speak=\"poor\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">poor<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (kém)</td><td><span class=\"p6-speak\" data-speak=\"satisfactory\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">satisfactory<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (đạt yêu cầu)</td><td><span class=\"p6-speak\" data-speak=\"unsatisfactory\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">unsatisfactory<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (không đạt)</td></tr><tr><td><span class=\"p6-speak\" data-speak=\"beneficial\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">beneficial<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (có lợi)</td><td><span class=\"p6-speak\" data-speak=\"harmful\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">harmful<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (có hại)</td><td><span class=\"p6-speak\" data-speak=\"affordable\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">affordable<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (phải chăng)</td><td><span class=\"p6-speak\" data-speak=\"expensive\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">expensive<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (đắt đỏ)</td></tr><tr><td><span class=\"p6-speak\" data-speak=\"reliable\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">reliable<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (đáng tin cậy)</td><td><span class=\"p6-speak\" data-speak=\"unreliable\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">unreliable<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (không đáng tin)</td><td><span class=\"p6-speak\" data-speak=\"convenient\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">convenient<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (thuận tiện)</td><td><span class=\"p6-speak\" data-speak=\"inconvenient\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">inconvenient<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (bất tiện)</td></tr><tr><td><span class=\"p6-speak\" data-speak=\"efficient\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">efficient<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (hiệu suất cao)</td><td><span class=\"p6-speak\" data-speak=\"inefficient\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">inefficient<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (kém hiệu suất)</td><td><span class=\"p6-speak\" data-speak=\"successful\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">successful<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (thành công)</td><td><span class=\"p6-speak\" data-speak=\"unsuccessful\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">unsuccessful<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (thất bại)</td></tr><tr><td><span class=\"p6-speak\" data-speak=\"favorable\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">favorable<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (thuận lợi)</td><td><span class=\"p6-speak\" data-speak=\"defective\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">defective<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (bị lỗi)</td><td><span class=\"p6-speak\" data-speak=\"preferable\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">preferable<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (ưu tiên hơn)</td><td><span class=\"p6-speak\" data-speak=\"overworked\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">overworked<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (quá tải)</td></tr><tr><td><span class=\"p6-speak\" data-speak=\"promotion\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">promotion<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (thăng chức)</td><td><span class=\"p6-speak\" data-speak=\"shortage\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">shortage<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (thiếu hụt)</td><td><span class=\"p6-speak\" data-speak=\"luxurious\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">luxurious<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (sang trọng)</td><td><span class=\"p6-speak\" data-speak=\"delay\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">delay<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (trì hoãn)</td></tr><tr><td><span class=\"p6-speak\" data-speak=\"earn a raise\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">earn a raise<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (tăng lương)</td><td><span class=\"p6-speak\" data-speak=\"dispute\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">dispute<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (tranh chấp)</td><td><span class=\"p6-speak\" data-speak=\"award recipient\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">award recipient<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (nhận giải)</td><td><span class=\"p6-speak\" data-speak=\"misfortune\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">misfortune<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span> (vận rủi)</td></tr></tbody></table></div>"
        },
        {
          "slide_index": 6,
          "title": "V. NGỮ CẢNH TRONG 1 CÂU VS. NGỮ CẢNH CẢ ĐOẠN VĂN",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\" style=\"margin-bottom: 12px;\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Cấp độ ngữ cảnh</th><th>Khi nào đủ để chốt đáp án?</th><th>Ví dụ minh họa</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Ngữ cảnh trong 1 câu</strong><br><em>(Đọc riêng 1 câu là đủ)</em></td><td>Câu chứa sẵn collocation cố định, cặp giới từ hoặc manh mối nhân–quả rõ ràng ngay trong chính câu đó.</td><td><em>Droplight Studio spares no effort in <strong>creating</strong> superior digital images.</em></td></tr>\n              <tr><td><strong>Ngữ cảnh cả đoạn văn</strong><br><em>(Phải đọc câu trước / câu sau)</em></td><td>Cả 4 đáp án đều đúng ngữ pháp &amp; ghép nghĩa riêng nghe có vẻ ổn — <strong>bắt buộc đọc câu trước / câu sau</strong> để khớp chủ đề, sắc thái &amp; đối tượng.</td><td><em>Your designs received a lot of <strong>attention</strong> on social media.</em> (Phải đọc câu trước <em>\"they loved the designs\"</em> để loại <code>criticism</code>)</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <div class=\"slide-callout callout-red\" style=\"padding: 12px 16px;\">\n          <i class=\"fa-solid fa-triangle-exclamation\" style=\"color: #ef4444;\"></i> <strong>Bẫy hay gặp nhất:</strong> Thấy đáp án ghép vào câu đơn nghe <em>\"có vẻ xuôi tai\"</em> rồi chọn vội mà quên kiểm tra câu liền trước — dẫn đến chọn sai hoàn toàn sắc thái hoặc đối tượng của cả đoạn!\n        </div>"
        },
        {
          "slide_index": 7,
          "title": "VÍ DỤ THỰC HÀNH 01",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-magnifying-glass\"></i> Tìm manh mối ngữ cảnh trong câu để chọn động từ phù hợp nhất</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            Due to the unusually high demand, the company has decided to <span class=\"blank-space\">_ _ _ _</span> production.\n          </div>\n        </div>",
          "options": {
            "A": "reduce",
            "B": "increase",
            "C": "cancel",
            "D": "postpone"
          },
          "correct_answer": "B",
          "explanation_html": "• Manh mối ngữ cảnh Nguyên nhân – Kết quả: <code>Due to the unusually high demand</code> (do nhu cầu tăng cao bất thường) ➔ công ty phải <strong>tăng sản lượng</strong>.<br>➔ Chọn <strong class=\"hl-green\">B. increase</strong>. Loại A (giảm), C (hủy), D (hoãn)."
        },
        {
          "slide_index": 8,
          "title": "VÍ DỤ THỰC HÀNH 02",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-link\"></i> Đọc kỹ hai câu liên tiếp để tìm manh mối ngữ cảnh chọn tính từ đúng</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            Place signs around the office reminding employees to wash their hands often. <span class=\"blank-space\">_ _ _ _</span> hand washing prevents the spread of harmful, illness-causing germs.\n          </div>\n        </div>",
          "options": {
            "A": "Expected",
            "B": "Standard",
            "C": "Careless",
            "D": "Frequent"
          },
          "correct_answer": "D",
          "explanation_html": "• Kỹ thuật Paraphrasing xuyên câu: câu trước dùng trạng từ <code>often</code> (thường xuyên) ➔ câu sau diễn đạt lại bằng tính từ đồng nghĩa <strong class=\"hl-green\">D. Frequent</strong> (thường xuyên).<br>• Loại A (dự kiến), B (tiêu chuẩn), C (bất cẩn — sai sắc thái)."
        }
      ],
      "questions": [
        {
          "question": "We are thrilled to report that customer feedback regarding our newly renovated flagship store has been overwhelmingly ______.",
          "options": {
            "A": "unsatisfactory",
            "B": "unreliable",
            "C": "inconvenient",
            "D": "favorable"
          },
          "answer": "D",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. favorable</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Từ khóa thái độ <code>thrilled</code> (phấn khởi) báo hiệu sắc thái <strong>Tích cực (+)</strong> → loại ngay 3 tính từ tiêu cực (A, B, C) → chọn <strong class=\"hl-vocab\">favorable</strong> (tích cực, thuận lợi)."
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
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. shortage</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Dấu hiệu <code>Regrettably</code> và <code>delayed</code> mang sắc thái <strong>Tiêu cực (–)</strong> → loại 3 từ tích cực B, C, D → chọn <strong class=\"hl-vocab\">shortage</strong> (sự thiếu hụt)."
        },
        {
          "question": "Following several customer complaints regarding slow checkout speeds, management decided to ______ a formal review of the payment system.",
          "options": {
            "A": "launch",
            "B": "purchase",
            "C": "receive",
            "D": "rent"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. launch</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Từ đa nghĩa theo ngữ cảnh: <code>launch a review / an investigation</code> = tiến hành một cuộc rà soát / điều tra chính thức → chọn <strong class=\"hl-vocab\">launch</strong>."
        },
        {
          "question": "Your order of a red oak dining table and six matching chairs arrived at our store this morning. We would now like to arrange for the delivery of the ______.",
          "options": {
            "A": "furniture",
            "B": "appliances",
            "C": "refund",
            "D": "tools"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. furniture</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Gọi tên chung (Paraphrasing): câu trước liệt kê <code>dining table and six matching chairs</code> (bàn ăn và 6 ghế) → câu sau thay bằng danh từ gọi tên chung <strong class=\"hl-vocab\">furniture</strong> (đồ nội thất)."
        },
        {
          "question": "Unlike our previous copier, which broke down almost every week, the new heavy-duty machine has proven remarkably ______.",
          "options": {
            "A": "unreliable",
            "B": "reliable",
            "C": "expensive",
            "D": "harmful"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. reliable</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Manh mối trái nghĩa (Antonym Clue) <code>Unlike</code> + <code>broke down almost every week</code> (hỏng suốt — tiêu cực) → vế sau đảo sang sắc thái tích cực = <strong class=\"hl-vocab\">reliable</strong> (đáng tin cậy, bền bỉ)."
        },
        {
          "question": "The conference registration fee will ______ all workshop sessions, printed handbooks, and daily luncheons.",
          "options": {
            "A": "cover",
            "B": "complain",
            "C": "notify",
            "D": "postpone"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. cover</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Từ đa nghĩa công sở: <code>a fee covers ...</code> = khoản phí đã <strong>bao gồm / chi trả cho</strong> toàn bộ các hạng mục liệt kê phía sau → chọn <strong class=\"hl-vocab\">cover</strong>."
        },
        {
          "question": "To ______ that every fragile parcel arrives intact, our warehouse uses double-layered protective packaging.",
          "options": {
            "A": "assure",
            "B": "insure",
            "C": "ensure",
            "D": "tell"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. ensure</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cấu trúc <code>ensure + that + S + V</code> = đảm bảo rằng điều gì đó xảy ra → chọn <strong class=\"hl-vocab\">ensure</strong>. Loại A (<code>assure sb that</code> cần tân ngữ người), B (mua bảo hiểm), D (kể/nói)."
        },
        {
          "question": "Our client praised the accounting firm for its prompt communication. In particular, she was pleased with how quickly the team ______ her tax concerns.",
          "options": {
            "A": "addressed",
            "B": "delayed",
            "C": "ignored",
            "D": "cancelled"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. addressed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Kết hợp sắc thái tích cực (<code>praised</code>, <code>pleased</code>) + từ đa nghĩa <code>address concerns / issues</code> (giải quyết thỏa đáng các thắc mắc/lo ngại) → chọn <strong class=\"hl-vocab\">addressed</strong>."
        }
      ]
    },
    {
      "id": 5,
      "title": "MODULE 05: TỪ NỐI CHUYỂN Ý & ĐẠI TỪ THAY THẾ",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 05: TỪ NỐI CHUYỂN Ý & ĐẠI TỪ THAY THẾ",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n  <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n    <i class=\"fa-solid fa-diagram-project\"></i>\n  </div>\n  <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">TỪ NỐI CHUYỂN Ý &amp; ĐẠI TỪ THAY THẾ</h2>\n  <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 700px; margin: 0 auto 18px auto; line-height: 1.85; text-align: center !important;\">\n    Module này cung cấp \"bộ keo dán\" gắn các câu rời rạc thành đoạn văn mạch lạc — là nền tảng trực tiếp để làm tốt dạng <strong>Điền câu hoàn chỉnh</strong> ở Module 06. Tập trung vào 2 mảng cốt lõi: <strong>Từ nối chuyển ý (Transitions)</strong> và <strong>Đại từ thay thế &amp; Cụm từ nhắc lại ý trước</strong>.\n  </p>\n  <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n    <span class=\"pos-tag\">7 Nhóm Từ nối chuyển ý</span>\n    <span class=\"pos-tag tag-gold\">8 Từ nối dễ nhầm &amp; Bẫy dấu phẩy</span>\n    <span class=\"pos-tag\">Đại từ &amp; Cụm từ nhắc lại ý trước</span>\n  </div>\n</div>"
        },
        {
          "slide_index": 2,
          "title": "I. 3 NHÓM TỪ NỐI RA THI NHIỀU NHẤT (BỔ SUNG • TƯƠNG PHẢN • KẾT QUẢ)",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-3\" style=\"margin-bottom: 12px;\">\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>1. Addition</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Bổ sung</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"moreover\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">moreover<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">hơn nữa</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"furthermore\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">furthermore<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">hơn nữa</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"in addition\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in addition<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">ngoài ra</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"additionally\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">additionally<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">thêm vào đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"besides\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">besides<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">bên cạnh đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"similarly\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">similarly<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"likewise\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">likewise<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\">tương tự</div></div>\n    </div>\n  </div>\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>2. Contrast &amp; Option</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Tương phản &amp; Lựa chọn</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"however\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">however<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">tuy nhiên</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"alternatively\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">alternatively<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">hoặc cách khác</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"instead\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">instead<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">thay vào đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"in contrast\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in contrast<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">ngược lại</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"on the other hand\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">on the other hand<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">mặt khác</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"on the contrary\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">on the contrary<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">trái lại</div></div>\n    </div>\n  </div>\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>3. Cause &amp; Effect</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Kết quả</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"therefore\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">therefore<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">vì vậy</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"consequently\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">consequently<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">do đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"as a result\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">as a result<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">kết quả là</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"for that reason\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">for that reason<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">vì lý do đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"accordingly\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">accordingly<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">theo đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"thus\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">thus<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"thereby\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">thereby<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>do đó</span><span>qua đó (+ V-ing)</span></div></div></div>\n    </div>\n  </div>\n</div>\n<div class=\"slide-callout callout-red\" style=\"padding: 10px 16px;\"><i class=\"fa-solid fa-ban\" style=\"color: #ef4444;\"></i> <strong>Bẫy dấu phẩy (Ôn nền tảng tại <span class=\"pos-tag\" style=\"cursor:pointer;\" onclick=\"document.querySelector('.submenu-item[data-id=&quot;9&quot;]').click()\">PART 05 – Chủ điểm 09 &amp; 10</span>):</strong> Trước dấu phẩy đầu câu (<code>______, S + V</code>) bắt buộc dùng <strong>Trạng từ liên kết</strong> — <strong>LOẠI NGAY</strong> Liên từ (<code>although, because, while</code>) và Giới từ (<code>despite, due to, during</code>)!</div>"
        },
        {
          "slide_index": 3,
          "title": "II. 4 NHÓM TỪ NỐI MỞ RỘNG (MỤC ĐÍCH • BẤT CHẤP • TRÌNH TỰ • NHẤN MẠNH)",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-2\">\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>4. Purpose &amp; Condition</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Mục đích &amp; Điều kiện</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"for this purpose\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">for this purpose<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"to that end\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">to that end<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\">nhằm mục đích đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"with that in mind\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">with that in mind<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">với lưu ý đó</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"otherwise\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">otherwise<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">nếu không thì</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"if so\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">if so<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"in that case\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in that case<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>nếu vậy</span><span>trong trường hợp đó</span></div></div></div>\n    </div>\n  </div>\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>5. Dẫu vậy / Bất chấp</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Vẫn xảy ra bất chấp vế trước</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"nevertheless\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">nevertheless<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">tuy vậy</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"nonetheless\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">nonetheless<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">tuy nhiên / dẫu sao</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"even so\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">even so<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">dẫu vậy</div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><span class=\"p6-speak\" data-speak=\"regardless\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">regardless<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div><div class=\"p6-vocab-def\">bất kể điều đó</div></div>\n    </div>\n  </div>\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>6. Sequence &amp; Time</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Trình tự thời gian</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"first\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">first<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"initially\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">initially<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>đầu tiên</span><span>ban đầu</span></div></div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"afterward\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">afterward<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"before long\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">before long<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>sau đó</span><span>chẳng bao lâu sau</span></div></div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"meanwhile\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">meanwhile<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"at the same time\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">at the same time<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>trong khi đó</span><span>đồng thời</span></div></div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"finally\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">finally<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"eventually\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">eventually<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\">cuối cùng thì</div></div>\n    </div>\n  </div>\n  <div class=\"p6-vocab-card\">\n    <div class=\"p6-vocab-head\"><span>7. Emphasis &amp; Attitude</span><span style=\"font-size:var(--fs-badge);font-weight:600;opacity:0.85;\">Nhấn mạnh &amp; Thái độ</span></div>\n    <div class=\"p6-vocab-list\">\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"indeed\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">indeed<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"in fact\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">in fact<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>quả thực</span><span>thực tế là</span></div></div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"best of all\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">best of all<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"most significantly\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">most significantly<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>tuyệt vời nhất là</span><span>đáng chú ý nhất là</span></div></div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"unfortunately\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">unfortunately<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"of course\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">of course<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>thật không may</span><span>tất nhiên</span></div></div></div>\n      <div class=\"p6-vocab-row\"><div class=\"p6-vocab-term\"><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"for instance\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">for instance<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"after all\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">after all<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></div><div class=\"p6-vocab-def\"><div class=\"p6-stack-right\"><span>ví dụ như</span><span>xét cho cùng</span></div></div></div>\n    </div>\n  </div>\n</div>"
        },
        {
          "slide_index": 4,
          "title": "III. PHÂN BIỆT 8 TỪ NỐI DỄ NHẦM & QUY TRÌNH 4 BƯỚC GIẢI NHANH",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\" style=\"margin-bottom: 12px;\">\n  <table class=\"p6-table p6-table-paired\">\n    <thead><tr><th>Từ nối</th><th>Chức năng chính xác</th><th>Từ nối</th><th>Chức năng chính xác</th></tr></thead>\n    <tbody>\n      <tr><td><span class=\"p6-speak\" data-speak=\"however\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">however<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tuy nhiên — lật ngược ý vế trước</td><td><span class=\"p6-speak\" data-speak=\"instead\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">instead<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>thay vào đó — thay thế phương án cũ</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"therefore\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">therefore<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>vì vậy — rút ra kết luận / hành động</td><td><span class=\"p6-speak\" data-speak=\"meanwhile\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">meanwhile<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>trong khi đó — 2 việc diễn ra song song</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"moreover\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">moreover<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>hơn nữa — bổ sung thêm ý cùng chiều</td><td><span class=\"p6-speak\" data-speak=\"nevertheless\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">nevertheless<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>tuy vậy — vẫn xảy ra bất chấp vế 1</td></tr>\n      <tr><td><span class=\"p6-speak\" data-speak=\"otherwise\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">otherwise<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>nếu không thì — hệ quả ngược điều kiện</td><td><span class=\"p6-speak\" data-speak=\"alternatively\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">alternatively<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></td><td>hoặc cách khác — thêm 1 phương án song song (khác <em>instead</em> là bỏ cách cũ)</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"slide-grid-2\">\n  <div class=\"slide-callout callout-green\" style=\"margin: 0; padding: 12px 16px;\">\n    <span class=\"slide-badge-cyan\">Quy trình 4 bước xử lý câu Từ nối</span>\n    <div style=\"margin-top: 6px; font-size: var(--fs-body); line-height: 1.7;\">\n      <strong>B1:</strong> Đọc câu trước ➔ <strong>B2:</strong> Đọc câu sau ➔ <strong>B3:</strong> Chốt quan hệ logic ➔ <strong>B4:</strong> Soi dấu phẩy &amp; chọn từ nối khớp nhất.\n    </div>\n  </div>\n  <div class=\"slide-callout callout-red\" style=\"margin: 0; padding: 12px 16px;\">\n    <span class=\"slide-badge-purple\">3 Lỗi sai thí sinh hay mắc nhất</span>\n    <div style=\"margin-top: 6px; font-size: var(--fs-body); line-height: 1.7;\">\n      • Chọn bừa <code>however</code> khi 2 câu chỉ khác ý chứ không đối lập.<br>\n      • Nhầm <code>moreover</code> (bổ sung) với <code>therefore</code> (kết quả).<br>\n      • Chỉ đọc câu trước mà bỏ qua câu sau chỗ trống.\n    </div>\n  </div>\n</div>"
        },
        {
          "slide_index": 5,
          "title": "IV. ĐẠI TỪ THAY THẾ XUYÊN CÂU (PRONOUNS)",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\" style=\"margin-bottom: 12px;\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Chủ ngữ (S)</th><th>Tân ngữ (O)</th><th>Tính từ sở hữu (+ N)</th><th>Đại từ sở hữu (độc lập)</th><th>Phản thân (by + ...)</th></tr></thead>\n            <tbody>\n              <tr><td><code>I / We</code></td><td><code>me / us</code></td><td><code>my / our</code></td><td><code>mine / ours</code></td><td><code>myself / ourselves</code></td></tr>\n              <tr><td><code>You</code></td><td><code>you</code></td><td><code>your</code></td><td><code>yours</code></td><td><code>yourself / yourselves</code></td></tr>\n              <tr><td><code>He / She / It</code></td><td><code>him / her / it</code></td><td><code>his / her / its</code></td><td><code>his / hers / —</code></td><td><code>himself / herself / itself</code></td></tr>\n              <tr><td><code>They</code></td><td><code>them</code></td><td><code>their</code></td><td><code>theirs</code></td><td><code>themselves</code></td></tr>\n            </tbody>\n          </table>\n        </div>\n        <div class=\"slide-grid-2\">\n          <div class=\"slide-callout callout-gold\" style=\"margin: 0; padding: 12px 16px;\">\n            <span class=\"slide-badge-cyan\">Thay cho ý, địa điểm &amp; thời gian câu trước</span>\n            <div style=\"margin-top: 6px; font-size: var(--fs-body); line-height: 1.7;\">\n              • <code>This / That</code> thay cho <strong>cả sự việc câu trước</strong>; <code>Those who + V (số nhiều)</code> = <em>Những người mà...</em><br>\n              • <code>There</code> (thay cho địa điểm: <em>in Paris ➔ <strong>There</strong>, she will...</em>) &amp; <code>by then</code> (thay cho mốc thời gian đã nêu).\n            </div>\n          </div>\n          <div class=\"slide-callout\" style=\"margin: 0; padding: 12px 16px;\">\n            <span class=\"slide-badge-purple\">Từ chỉ số lượng thay thế (Ra rất nhiều!)</span>\n            <div style=\"margin-top: 6px; font-size: var(--fs-body); line-height: 1.7;\">\n              • <strong>Số ít:</strong> <code>each</code> (mỗi cái), <code>neither</code> (không cái nào trong 2), <code>everyone / anyone</code> ➔ <strong>+ V số ít</strong>.<br>\n              • <strong>Số nhiều / chung:</strong> <code>any of these</code>, <code>several</code>, <code>most</code>, <code>others</code> (<em>VD: Four rooms, <strong>each</strong> of which is... • Please let <strong>others</strong> know!</em>).\n            </div>\n          </div>\n        </div>"
        },
        {
          "slide_index": 6,
          "title": "V. CỤM TỪ NHẮC LẠI Ý TRƯỚC & TỪ THAY THẾ TRÁNH LẶP TỪ",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\" style=\"margin-bottom: 12px;\">\n  <table class=\"p6-table\">\n    <thead><tr><th>Cơ chế liên kết</th><th>Cụm từ đặc trưng Part 6</th><th>Ý nghĩa &amp; Vai trò trong đoạn</th></tr></thead>\n    <tbody>\n      <tr>\n        <td><strong>Cụm từ nhắc lại ý trước</strong><br><em>(Nối với câu liền trước)</em></td>\n        <td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"this decision\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">this decision<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"this policy\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">this policy<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"the above-mentioned\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">the above-mentioned<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"the former\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">the former<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"the latter\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">the latter<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td>\n        <td><div class=\"p6-stack\"><span>quyết định này</span><span>chính sách này</span><span>được đề cập ở trên</span><span>đối tượng nhắc trước</span><span>đối tượng nhắc sau</span></div></td>\n      </tr>\n      <tr>\n        <td><strong>Từ thay thế</strong><br><em>(Tránh lặp lại danh từ/động từ)</em></td>\n        <td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"one\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">one<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"ones\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">ones<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"the same\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">the same<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"do so\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">do so<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td>\n        <td><div class=\"p6-stack\"><span>thay danh từ đếm được số ít</span><span>thay danh từ đếm được số nhiều</span><span>điều tương tự</span><span>thay cụm động từ đã nhắc trước</span></div></td>\n      </tr>\n      <tr>\n        <td><strong>Danh từ gọi tên chung</strong><br><em>(Gom lại ý đã nói ở câu trước)</em></td>\n        <td><div class=\"p6-stack\"><span class=\"p6-speak\" data-speak=\"such a measure\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">such a measure<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span><span class=\"p6-speak\" data-speak=\"these adjustments\" role=\"button\" tabindex=\"0\" title=\"Nghe phát âm chuẩn\">these adjustments<i class=\"fa-solid fa-volume-high p6-speak-ico\"></i></span></div></td>\n        <td><div class=\"p6-stack\"><span>biện pháp như vậy</span><span>những điều chỉnh này (gắn chuỗi a/an ➔ the)</span></div></td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"slide-callout callout-green\" style=\"padding: 12px 16px;\">\n  <i class=\"fa-solid fa-triangle-exclamation\" style=\"color: var(--color-gold);\"></i> <strong>Cảnh báo vàng khi tìm danh từ mà đại từ thay thế:</strong> Không phải đại từ nào cũng thay cho danh từ đứng gần nhất! <em>VD: \"The firm renovated its office. <strong>The project</strong> took three months. <strong>It</strong> has greatly improved productivity.\"</em> ➔ <code>It</code> = <strong>The project</strong> (không phải <em>three months</em>). Luôn kiểm tra <strong>số ít/nhiều + logic cả câu</strong>!\n</div>"
        },
        {
          "slide_index": 7,
          "title": "VÍ DỤ THỰC HÀNH 01",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-diagram-project\"></i> Đọc kỹ câu trước và câu sau chỗ trống để chọn từ nối đúng quan hệ logic</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            The company has received numerous complaints about its delivery service. <span class=\"blank-space\">_ _ _ _</span>, management has decided to hire additional delivery staff.\n          </div>\n        </div>",
          "options": {
            "A": "Nevertheless",
            "B": "Consequently",
            "C": "Meanwhile",
            "D": "Similarly"
          },
          "correct_answer": "B",
          "explanation_html": "• Câu 1 nêu nguyên nhân (nhận nhiều phàn nàn về giao hàng); câu 2 nêu kết quả/biện pháp xử lý (quyết định tuyển thêm nhân viên giao hàng).<br>➔ Chọn <strong class=\"hl-green\">B. Consequently</strong> (Do đó / Vì vậy). Loại A (trái ngược / dẫu vậy), C (song song), D (tương đồng)."
        },
        {
          "slide_index": 8,
          "title": "VÍ DỤ THỰC HÀNH 02",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-people-arrows\"></i> Tìm xem đại từ đang thay thế cho danh từ nào ở câu trước</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            Best of all, rain gardens are always beneficial to the local environment. Among other things, <span class=\"blank-space\">_ _ _ _</span> improve drainage and protect rivers and streams.\n          </div>\n        </div>",
          "options": {
            "A": "we",
            "B": "they",
            "C": "both",
            "D": "yours"
          },
          "correct_answer": "B",
          "explanation_html": "• Chỗ trống làm chủ ngữ cho động từ số nhiều <code>improve</code> và <code>protect</code>.<br>• Danh từ chủ thể ở câu trước là danh từ số nhiều <code>rain gardens</code> ➔ quy chiếu bằng đại từ ngôi 3 số nhiều <strong class=\"hl-green\">B. they</strong>."
        }
      ],
      "questions": [
        {
          "question": "All participants must confirm their registration by Friday afternoon. ______, their reserved seats will be released to applicants on the waiting list.",
          "options": {
            "A": "Moreover",
            "B": "Otherwise",
            "C": "Similarly",
            "D": "Indeed"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Otherwise</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu 1 nêu điều kiện bắt buộc (xác nhận trước chiều thứ Sáu); câu 2 nêu hệ quả bất lợi nếu không làm (mất chỗ) → chọn <strong class=\"hl-vocab\">Otherwise</strong> (Nếu không thì)."
        },
        {
          "question": "The downtown office has decided not to renew its lease on the third floor. ______, the company will relocate its sales team to the newly built annex.",
          "options": {
            "A": "Instead",
            "B": "Although",
            "C": "Despite",
            "D": "For example"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Instead</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu 1 phủ định phương án cũ; câu 2 đưa phương án thay thế → chọn <strong class=\"hl-vocab\">Instead</strong> (Thay vào đó). Loại B (liên từ), C (giới từ) vì sai cấu trúc trước dấu phẩy."
        },
        {
          "question": "The engineering team is currently testing the updated firmware in Berlin. ______, the marketing division is preparing promotional brochures in London.",
          "options": {
            "A": "Consequently",
            "B": "In other words",
            "C": "Meanwhile",
            "D": "Otherwise"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Meanwhile</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Hai hoạt động diễn ra đồng thời song song tại hai bộ phận → chọn <strong class=\"hl-vocab\">Meanwhile</strong> (Trong khi đó)."
        },
        {
          "question": "Please be advised that your library card will expire next month. ______ must be renewed before the deadline to keep your privileges active.",
          "options": {
            "A": "They",
            "B": "It",
            "C": "Our",
            "D": "Itself"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. It</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Thay thế cho danh từ chỉ vật số ít <code>your library card</code> ở câu liền trước làm chủ ngữ → chọn <strong class=\"hl-vocab\">It</strong>."
        },
        {
          "question": "If the printer on the second floor is out of service, staff members may use the ______ located in the east wing.",
          "options": {
            "A": "ones",
            "B": "it",
            "C": "one",
            "D": "them"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. one</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Từ thay thế (tránh lặp từ) sau mạo từ <code>the</code> cho danh từ đếm được số ít <code>the printer</code> → chọn <strong class=\"hl-vocab\">one</strong>."
        },
        {
          "question": "The board reviewed two proposals: relocating to a suburban park or renovating our current headquarters. After analyzing costs, management approved ______.",
          "options": {
            "A": "the latter",
            "B": "themselves",
            "C": "whose",
            "D": "each other"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. the latter</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cụm tham chiếu <code>the latter</code> chỉ phương án được nhắc sau trong 2 phương án câu trước (cải tạo trụ sở hiện tại) → chọn <strong class=\"hl-vocab\">the latter</strong>."
        },
        {
          "question": "Our annual membership includes unlimited access to all gym facilities. ______, members receive two complimentary sessions with a personal trainer each quarter.",
          "options": {
            "A": "However",
            "B": "In addition",
            "C": "As a result",
            "D": "In contrast"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. In addition</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Hai câu bổ sung thêm quyền lợi cùng chiều cho hội viên (dùng phòng tập không giới hạn + tặng thêm 2 buổi tập với huấn luyện viên) → chọn trạng từ bổ sung <strong class=\"hl-vocab\">In addition</strong> (Ngoài ra)."
        },
        {
          "question": "______ who wish to attend the afternoon safety workshop should sign up at the reception desk before noon.",
          "options": {
            "A": "Those",
            "B": "That",
            "C": "They",
            "D": "Them"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Those</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Cấu trúc hay gặp trong thông báo TOEIC: <code>Those who + V (số nhiều)</code> = <em>Những người mà...</em> → chọn <strong class=\"hl-vocab\">Those</strong>. Không dùng <code>They who</code> hay <code>Them who</code>."
        }
      ]
    },
    {
      "id": 6,
      "title": "MODULE 06: ĐIỀN CÂU HOÀN CHỈNH (SENTENCE INSERTION)",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 06: ĐIỀN CÂU HOÀN CHỈNH (SENTENCE INSERTION)",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n        <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n          <i class=\"fa-solid fa-puzzle-piece\"></i>\n        </div>\n        <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">ĐIỀN CÂU HOÀN CHỈNH (SENTENCE INSERTION)</h2>\n        <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 700px; margin: 0 auto 18px auto; line-height: 1.85; text-align: center !important;\">\n          Mỗi đề thi Part 6 có đúng <strong>4 câu điền cả câu hoàn chỉnh</strong> (1 câu mỗi đoạn). Khi đã nắm vững Từ vựng, Ngữ cảnh và Từ nối – Đại từ từ các Module trước, đây sẽ là phần giúp bạn bứt tốc điểm số rõ rệt nhất!\n        </p>\n        <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n          <span class=\"pos-tag\">3 Dấu hiệu keo dán trực quan</span>\n          <span class=\"pos-tag tag-gold\">3 Vị trí chỗ trống &amp; Câu mẫu</span>\n          <span class=\"pos-tag\">Quy trình 4 bước &amp; 3 Bẫy cần tránh</span>\n        </div>\n      </div>"
        },
        {
          "slide_index": 2,
          "title": "I. 3 DẤU HIỆU \"KEO DÁN\" NHÌN THẤY TRỰC TIẾP QUANH CHỖ TRỐNG",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 14px; padding: 12px 16px;\">\n      <i class=\"fa-solid fa-puzzle-piece\" style=\"color: var(--color-cyan);\"></i> <strong>Điền câu hoàn chỉnh (Sentence Insertion)</strong> chiếm đúng <strong>4 câu/đề</strong> (1 câu mỗi đoạn). Để không phải đoán mò, hãy soi ngay <strong>3 dấu hiệu keo dán cụ thể</strong> ở câu liền trước và câu liền sau chỗ trống:\n    </div>\n    <div class=\"p6-table-wrap\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:22%;\">Dấu hiệu keo dán</th><th style=\"width:42%;\">Đọc thấy gì quanh chỗ trống?</th><th style=\"width:36%;\">Suy ra ngay câu cần điền</th></tr></thead>\n        <tbody>\n          <tr>\n            <td><strong>1. Đại từ chỉ lại ý trước</strong><br><code>this / these / it / they</code></td>\n            <td><code>[Chỗ trống]</code>. <em>\"<strong>This</strong> can be done at the information desk at any branch.\"</em><br>(<em>Việc này</em> có thể làm tại quầy thông tin.)</td>\n            <td>Câu chèn bắt buộc phải nêu <strong>một hành động cần thực hiện</strong>:<br>➔ <em>\"<strong>Renewal must be completed</strong> at least one week before expiration.\"</em></td>\n          </tr>\n          <tr>\n            <td><strong>2. Từ nối ở câu sau</strong><br><code>however / therefore</code></td>\n            <td><code>[Chỗ trống]</code>. <em>\"<strong>However</strong>, retail prices for consumers will remain unchanged.\"</em><br>(<em>Tuy nhiên</em>, giá bán lẻ vẫn giữ nguyên.)</td>\n            <td>Câu chèn bắt buộc nêu <strong>ý trái chiều</strong> (lý do lẽ ra làm tăng giá):<br>➔ <em>\"Eco-friendly packaging <strong>required significant investment</strong>.\"</em></td>\n          </tr>\n          <tr>\n            <td><strong>3. Chuỗi từ khóa &amp; Mạo từ</strong><br><code>a/an ➔ the</code></td>\n            <td>Câu trước: <em>\"updated its weekday <strong>schedule</strong>.\"</em><br><code>[Chỗ trống]</code>.<br>Câu sau: <em>\"<strong>These adjustments</strong> allow commuters to buy coffee <strong>earlier</strong>.\"</em></td>\n            <td>Câu chèn phải nêu <strong>chi tiết đổi giờ mở cửa sớm hơn</strong>:<br>➔ <em>\"We will now <strong>open at 6:00 A.M. instead of 7:30 A.M.</strong>\"</em></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>"
        },
        {
          "slide_index": 3,
          "title": "II. CÁCH CHỌN CÂU THEO 3 VỊ TRÍ CHỖ TRỐNG (ĐẦU • GIỮA • CUỐI ĐOẠN)",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\">\n      <table class=\"p6-table\">\n        <thead><tr><th style=\"width:18%;\">Vị trí chỗ trống</th><th style=\"width:34%;\">Nhiệm vụ của câu cần điền</th><th style=\"width:48%;\">Mẫu câu điển hình hay là đáp án đúng</th></tr></thead>\n        <tbody>\n          <tr>\n            <td><strong>1. Đầu đoạn văn</strong></td>\n            <td>• Nêu <strong>mục đích viết thư</strong> (nếu ở đầu bài).<br>• Hoặc <strong>giới thiệu chủ đề mới</strong> bao quát toàn bộ các câu chi tiết phía sau.</td>\n            <td><em>• \"I would like to introduce you to our business.\"</em> (Mở thư chào hàng)<br><em>• \"We understand that migrating to a new billing portal may raise questions.\"</em> (Mở đoạn giải đáp hỗ trợ)</td>\n          </tr>\n          <tr>\n            <td><strong>2. Giữa đoạn văn</strong></td>\n            <td>• Làm <strong>cầu nối 2 chiều</strong> giữa câu trước và câu sau.<br>• Thường là: <strong>bổ sung chi tiết</strong> (giờ giấc, chi phí, quyền lợi), <strong>giải thích lý do</strong>, hoặc <strong>đưa giải pháp thay thế</strong>.</td>\n            <td><em>• \"All training materials will be provided free of charge.\"</em> (Bổ sung quyền lợi trước lời mời đăng ký)<br><em>• \"During this time, please use the east-wing stairs.\"</em> (Giải pháp thay thế khi thang máy bảo trì)</td>\n          </tr>\n          <tr>\n            <td><strong>3. Cuối đoạn / Cuối thư</strong></td>\n            <td>• Đưa ra <strong>kết luận / tóm tắt</strong>.<br>• Hoặc <strong>lời kêu gọi hành động (Call to Action)</strong>, thông tin liên hệ, hẹn lịch bước tiếp theo.</td>\n            <td><em>• \"To reserve your seat, please reply to this e-mail by May 12.\"</em> (Kêu gọi đăng ký cuối thư mời)<br><em>• \"Please contact the HR department if you have any questions.\"</em> (Hướng dẫn liên hệ cuối thông báo)</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>"
        },
        {
          "slide_index": 4,
          "title": "III. QUY TRÌNH 4 BƯỚC LÀM BÀI & 3 BẪY CẦN TRÁNH",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-2\">\n      <div class=\"slide-callout callout-green\" style=\"margin: 0;\">\n        <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-list-check\"></i> Quy trình 4 bước giải nhanh (25–30 giây)</span>\n        <ul class=\"p6-compact-list\">\n          <li><strong>Bước 1:</strong> Giải <strong>3 câu điền từ ngắn trước</strong> để tự động hiểu trọn chủ đề của đoạn văn.</li>\n          <li><strong>Bước 2:</strong> Xác định vị trí chỗ trống (Đầu / Giữa / Cuối) rồi đọc kỹ <strong>câu liền trước</strong> và <strong>câu liền sau</strong>.</li>\n          <li><strong>Bước 3:</strong> Khoanh ngay 3 dấu hiệu keo dán (đại từ <code>this / they</code>, từ nối <code>however</code>, từ khóa lặp).</li>\n          <li><strong>Bước 4:</strong> Loại các câu sai mạch rồi ghép đáp án chọn đọc lướt lại 3 câu liên tiếp để kiểm tra độ trôi chảy.</li>\n        </ul>\n      </div>\n      <div class=\"slide-callout callout-red\" style=\"margin: 0;\">\n        <span class=\"slide-badge-purple\"><i class=\"fa-solid fa-triangle-exclamation\"></i> 3 Cái bẫy khiến học viên mất điểm oan</span>\n        <ul class=\"p6-compact-list\">\n          <li><strong>Bẫy 1 — Lặp từ khóa nhưng lạc đề:</strong> Đoạn đang nói về <em>đào tạo nhân viên công ty</em>, đáp án bẫy lại viết <em>\"The company was founded 20 years ago\"</em> (có chữ <em>company</em> nhưng chẳng liên quan!).</li>\n          <li><strong>Bẫy 2 — Đại từ \"mồ côi\":</strong> Đáp án mở đầu bằng <em>\"He will arrive...\"</em> hoặc <em>\"This discount...\"</em> nhưng câu trước không hề nhắc tới người đàn ông hay mức giảm giá nào.</li>\n          <li><strong>Bẫy 3 — Chỉ đọc câu trước, quên câu sau:</strong> Câu chèn khớp với câu trước nhưng lại mâu thuẫn với <code>However</code> hay <code>This</code> ở câu ngay phía sau!</li>\n        </ul>\n      </div>\n    </div>"
        },
        {
          "slide_index": 5,
          "title": "VÍ DỤ THỰC HÀNH 01: ĐIỀN CÂU BỔ SUNG QUYỀN LỢI",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-puzzle-piece\"></i> Phân tích câu liền trước và câu liền sau để chọn câu chèn mượt mạch nhất</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.7;\">\n            The company will introduce a new employee training program next month. The program is designed to improve communication and leadership skills. <span class=\"blank-space\">_ _ _ _</span> Employees are encouraged to register before the end of this week.\n          </div>\n        </div>",
          "options": {
            "A": "The company was established more than twenty years ago.",
            "B": "All training materials will be provided free of charge.",
            "C": "The company's products are sold in many countries.",
            "D": "The manager recently attended an international conference."
          },
          "correct_answer": "B",
          "explanation_html": "• Câu 1 giới thiệu chương trình đào tạo; câu 2 nêu mục tiêu; câu cuối mời đăng ký trước cuối tuần.<br>• Câu <strong class=\"hl-green\">B</strong> giữ chức năng <em>Additional info</em> (bổ sung quyền lợi tài liệu miễn phí), tạo cầu nối tự nhiên sang lời khuyến khích đăng ký. Loại A, C, D vì lạc chủ đề."
        },
        {
          "slide_index": 6,
          "title": "VÍ DỤ THỰC HÀNH 02: ĐIỀN CÂU BẮT ĐẠI TỪ THAY THẾ",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n    <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-link\"></i> Đọc kỹ câu liền trước và câu liền sau chỗ trống để chọn câu nối mạch mượt nhất</span>\n  </div>\n  <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n    <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.7;\">\n      Please be advised that your library card will expire next month. It must be renewed if you intend to keep your membership for the coming year. <span class=\"blank-space\">_ _ _ _</span> This can be done at the information desk at any branch location.\n    </div>\n  </div>",
          "options": {
            "A": "To sign up for a new card, visit your local library branch.",
            "B": "For questions about membership, please visit our website.",
            "C": "Renewal must be completed at least one week before your card expires.",
            "D": "You may opt out of this newsletter at any time."
          },
          "correct_answer": "C",
          "explanation_html": "• Câu liền sau mở đầu bằng đại từ <code>This</code> (<em>This can be done at the information desk</em> = Việc này có thể thực hiện tại quầy thông tin).<br>• Do đó câu điền vào phải nhắc đến <strong>hành động hoàn tất gia hạn</strong> để khớp với <code>This</code> ➔ chọn <strong class=\"hl-green\">C</strong>.<br>• Loại A (đăng ký thẻ mới — khách đã là thành viên cũ), B & D (không khớp hành động tại quầy thông tin)."
        }
      ],
      "questions": [
        {
          "question": "Read the context: 'Our downtown café has recently updated its weekday operating schedule. ______ These adjustments will allow morning commuters to pick up coffee earlier on their way to work.'",
          "options": {
            "A": "We will now open at 6:00 A.M. instead of 7:30 A.M. from Monday to Friday.",
            "B": "Our pastry chef won a national baking competition two years ago.",
            "C": "Customers may request a refund if an online order arrives late.",
            "D": "The café was originally established in a historic building downtown."
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu sau có cụm tham chiếu <code>These adjustments</code> và ý <code>pick up coffee earlier</code> → câu điền phải nêu rõ thay đổi giờ mở cửa sớm hơn → chọn <strong>A</strong>."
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
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu trước báo bảo trì thang máy; câu sau xin lỗi bất tiện → câu chèn giữ chức năng <em>Recommendation</em> (đưa lối đi thay thế với cụm neo <code>During this time</code>) → chọn <strong>A</strong>."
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
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu sau mở đầu bằng <code>However, retail prices will remain unchanged</code> → câu chèn phải tạo vế đối lập (đầu tư chi phí lớn cho bao bì mới) → chọn <strong>D</strong>."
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
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Vị trí câu kết thư mời sự kiện cần lời kêu gọi hành động (<em>Call to Action</em>: đăng ký giữ chỗ trước hạn) → chọn <strong>B</strong>."
        },
        {
          "question": "Read the context: 'Thank you for subscribing to TechWeekly Magazine. ______ If you ever wish to update your delivery address, simply log in to your online account.'",
          "options": {
            "A": "Advertising rates will increase slightly starting next quarter.",
            "B": "Our editorial office recently hired three new graphic designers.",
            "C": "Your first print issue will arrive within ten business days.",
            "D": "The annual journalism award ceremony was held last Thursday."
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu trước cảm ơn khách đăng ký tạp chí; câu sau hướng dẫn đổi <code>delivery address</code> (địa chỉ giao hàng) → câu ở giữa nối trực tiếp việc giao số báo đầu tiên → chọn <strong>C</strong>."
        },
        {
          "question": "Read the context (Opening of paragraph 2 in a customer notice): '______ To help minimize disruption, our support team will extend live chat hours until 10:00 P.M. all week.'",
          "options": {
            "A": "Our company was founded in Chicago over thirty years ago.",
            "B": "We understand that migrating to a new billing portal may raise questions.",
            "C": "The annual picnic for employees will take place in July.",
            "D": "Several new retail stores opened downtown earlier this spring."
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu sau đưa biện pháp tăng giờ hỗ trợ trực tuyến nhằm giảm gián đoạn (<code>minimize disruption</code>) → câu mở đoạn phải nêu lý do phát sinh thắc mắc (chuyển sang cổng thanh toán mới) → chọn <strong>B</strong>."
        },
        {
          "question": "Read the context: 'Ms. Morales will step down as Chief Financial Officer at the end of June. ______ During her tenure, the company doubled its annual revenue and expanded into four new markets.'",
          "options": {
            "A": "We are deeply grateful for her twelve years of dedicated leadership.",
            "B": "Please submit your travel reimbursement forms to accounting.",
            "C": "The office kitchen will be repainted over the weekend.",
            "D": "Parking fees in the central district have risen slightly."
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu 1 báo bà Morales rời chức vụ CFO; câu 3 ca ngợi thành tựu trong nhiệm kỳ (<code>During her tenure</code>) → câu ở giữa gửi lời tri ân 12 năm lãnh đạo tận tâm, nối mượt hai vế → chọn <strong>A</strong>."
        },
        {
          "question": "Read the context: 'All guests attending Friday's outdoor reception should note that light rain is forecast in the evening. ______ Complimentary umbrellas will also be available at the entrance.'",
          "options": {
            "A": "Large waterproof tents will be set up across the garden lawn.",
            "B": "The keynote speaker published his latest book last autumn.",
            "C": "Employees must renew their parking badges before December.",
            "D": "Our catering kitchen recently purchased two new ovens."
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu 1 dự báo có mưa nhẹ cho tiệc ngoài trời; câu 3 có từ khóa <code>also</code> (<em>ô miễn phí <strong>cũng</strong> có sẵn ở lối vào</em>) → câu chèn ở giữa phải nêu phương án che mưa đầu tiên (dựng lều chống nước) → chọn <strong>A</strong>."
        }
      ]
    },
    {
      "id": 7,
      "title": "MODULE 07: CHIẾN THUẬT PHÒNG THI & THỰC CHIẾN (TEST STRATEGIES & PRACTICE)",
      "slides": [
        {
          "slide_index": 1,
          "title": "MODULE 07: CHIẾN THUẬT PHÒNG THI & THỰC CHIẾN",
          "is_html": true,
          "html_content": "<div style=\"text-align: center; margin-top: 8px; padding: 16px 14px;\">\n          <div style=\"width: 64px; height: 64px; border-radius: 18px; background: rgba(87, 144, 171, 0.16); border: 1px solid rgba(156, 205, 219, 0.35); display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; color: var(--color-cyan); margin-bottom: 14px;\">\n            <i class=\"fa-solid fa-trophy\"></i>\n          </div>\n          <h2 class=\"hl-cyan\" style=\"font-size: var(--fs-title); font-family: var(--font-heading); margin-bottom: 10px;\">TEST STRATEGIES &amp; PRACTICE</h2>\n          <p style=\"font-size: var(--fs-body); color: var(--text-secondary); max-width: 700px; margin: 0 auto 18px auto; line-height: 1.75; text-align: center !important;\">\n            Kiến thức vững chỉ phát huy tối đa khi đi kèm <strong>chiến thuật làm bài chuẩn phòng thi</strong>: phân loại nhanh 4 câu trong 1 đoạn, loại trừ 3 tầng, quản lý chuẩn <strong>7–8 phút / 16 câu</strong> và chẩn đoán đúng lỗ hổng sau mỗi đề ETS 2024.\n          </p>\n          <div style=\"display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;\">\n            <span class=\"pos-tag\">Question Classification</span>\n            <span class=\"pos-tag tag-gold\">Loại trừ 3 tầng &amp; Time Management</span>\n            <span class=\"pos-tag\">Full Walkthrough &amp; Error Analysis</span>\n          </div>\n        </div>"
        },
        {
          "slide_index": 2,
          "title": "I. PHÂN LOẠI & THỨ TỰ GIẢI 4 CÂU HỎI TRONG 1 ĐOẠN",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 12px; padding: 10px 16px;\">\n          <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-bolt\"></i> Quy tắc vàng: Nhìn 4 đáp án TRƯỚC khi đọc đoạn văn để biết ngay mình phải đọc bao nhiêu!</span>\n        </div>\n        <div class=\"p6-table-wrap\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Thứ tự làm</th><th>Dạng câu hỏi (Nhìn 4 đáp án)</th><th>Phạm vi cần đọc</th><th>Thời gian mục tiêu</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Ưu tiên 1</strong></td><td><strong>Từ loại &amp; Ngữ pháp câu đơn</strong><br>(<em>amazed / amazement / amazing / amazingly</em>)</td><td>Chỉ nhìn ngay trước &amp; sau chỗ trống (không cần dịch đoạn)</td><td><strong>10–15 giây</strong></td></tr>\n              <tr><td><strong>Ưu tiên 2</strong></td><td><strong>Chia thì &amp; Đại từ quy chiếu</strong><br>(<em>receives / received • it / they / us</em>)</td><td>Câu chứa chỗ trống + câu liền trước + dòng <code>Date</code></td><td><strong>15–20 giây</strong></td></tr>\n              <tr><td><strong>Ưu tiên 3</strong></td><td><strong>Từ vựng ngữ cảnh &amp; Từ nối</strong><br>(<em>attention / criticism • However / Therefore</em>)</td><td>Câu liền trước + câu chứa chỗ trống + sắc thái đoạn</td><td><strong>20–25 giây</strong></td></tr>\n              <tr><td><strong>Làm sau cùng</strong></td><td><strong>Điền câu hoàn chỉnh (Sentence Insertion)</strong><br>(<em>4 câu dài A, B, C, D</em>)</td><td>Lúc này đã nắm gọn ý đoạn từ 3 câu trên ➔ soi kỹ <code>N-1</code> &amp; <code>N+1</code></td><td><strong>25–35 giây</strong></td></tr>\n            </tbody>\n          </table>\n        </div>"
        },
        {
          "slide_index": 3,
          "title": "II. PHƯƠNG PHÁP LOẠI TRỪ 3 TẦNG & QUẢN LÝ THỜI GIAN (7–8 PHÚT)",
          "is_html": true,
          "html_content": "<div class=\"slide-grid-3\" style=\"margin-bottom: 12px;\">\n          <div class=\"tense-card\">\n            <div class=\"tense-header\"><span class=\"tense-name\">Tầng 1: Ngữ pháp (3s)</span></div>\n            <div style=\"font-size: var(--fs-body); line-height: 1.65; margin-top: 4px;\">\n              Loại ngay đáp án sai <strong>từ loại</strong>, thiếu/thừa động từ chính, sai cấu trúc dấu phẩy (<code>Although/Despite,</code>).\n            </div>\n          </div>\n          <div class=\"tense-card tense-gold\">\n            <div class=\"tense-header\"><span class=\"tense-name\">Tầng 2: Mạch đoạn (5s)</span></div>\n            <div style=\"font-size: var(--fs-body); line-height: 1.65; margin-top: 4px;\">\n              Loại đáp án lệch <strong>mốc thời gian</strong> (so với <code>Date</code>), lệch <strong>số ít / số nhiều</strong> hoặc sai <strong>đối tượng quy chiếu</strong>.\n            </div>\n          </div>\n          <div class=\"tense-card tense-green\">\n            <div class=\"tense-header\"><span class=\"tense-name\">Tầng 3: Sắc thái (10s)</span></div>\n            <div style=\"font-size: var(--fs-body); line-height: 1.65; margin-top: 4px;\">\n              Loại đáp án ngược sắc thái <strong>(+) / (–)</strong>, lệch <strong>collocation</strong> hoặc lặp từ khóa nhưng lạc chủ đề đoạn.\n            </div>\n          </div>\n        </div>\n        <div class=\"p6-table-wrap\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Phần thi Reading (75 phút)</th><th>Số câu</th><th>Thời gian mục tiêu</th><th>Kỷ luật phòng thi</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Part 5</strong> (Incomplete Sentences)</td><td>30 câu</td><td><strong>10–12 phút</strong> (~20s/câu)</td><td>Chốt nhanh ngữ pháp, không dịch thừa</td></tr>\n              <tr><td><strong>Part 6</strong> (Text Completion)</td><td>16 câu (4 đoạn)</td><td><strong>7–8 phút</strong> (~2 phút/đoạn)</td><td><strong>Quy tắc 30 giây:</strong> quá 30s chưa ra ➔ loại trừ, khoanh tạm, đi tiếp!</td></tr>\n              <tr><td><strong>Part 7</strong> (Reading Comprehension)</td><td>54 câu</td><td><strong>50–55 phút</strong></td><td>Dành tối đa thời gian &amp; năng lượng cho đoạn kép / đoạn ba</td></tr>\n            </tbody>\n          </table>\n        </div>"
        },
        {
          "slide_index": 4,
          "title": "III. MỔ XẺ TRỌN 1 ĐOẠN VĂN MẪU (4 CÂU)",
          "is_html": true,
          "html_content": "<div class=\"slide-callout\" style=\"margin-bottom: 12px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\"><i class=\"fa-solid fa-file-lines\"></i> Đoạn thông báo mẫu (Announcement • Questions 131–134)</span>\n          <div style=\"margin-top: 8px; font-size: var(--fs-body); line-height: 1.7;\">\n            <em>Come to the Maxley Heights Center for Horticulture and learn how to create a beautiful, eco-friendly garden... <strong>[131]</strong>. We will teach you how to plant a rain garden, which is simply a shallow sunken garden <strong>[132]</strong> a special soil mix... These gardens can be landscaped with native plants and flowers. <strong>[133]</strong>, rain gardens are always beneficial to the local environment. Among other things, <strong>[134]</strong> improve drainage and protect rivers and streams. To register, visit www.maxley-horticulture.org.</em>\n          </div>\n        </div>\n        <div class=\"p6-table-wrap\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Thứ tự giải</th><th>Câu</th><th>Dạng &amp; Tư duy chốt đáp án nhanh</th></tr></thead>\n            <tbody>\n              <tr><td><strong>1 (10s)</strong></td><td><strong>Q132</strong></td><td><strong>Ngữ pháp (Mệnh đề quan hệ):</strong> Sau danh từ số ít <code>a shallow sunken garden</code> + tân ngữ <code>a special soil mix</code> ➔ chọn <strong>D. that uses</strong>.</td></tr>\n              <tr><td><strong>2 (10s)</strong></td><td><strong>Q134</strong></td><td><strong>Đại từ thay thế:</strong> Chủ ngữ số nhiều trước <code>improve</code>, thay cho <code>rain gardens</code> ➔ chọn <strong>B. they</strong>.</td></tr>\n              <tr><td><strong>3 (15s)</strong></td><td><strong>Q133</strong></td><td><strong>Từ nối nhấn mạnh:</strong> Câu trước khen thẩm mỹ, câu sau chốt lợi ích môi trường lớn nhất ➔ chọn <strong>A. Best of all</strong>.</td></tr>\n              <tr><td><strong>4 (25s)</strong></td><td><strong>Q131</strong></td><td><strong>Điền câu hoàn chỉnh:</strong> Nối lời mời <em>Come to...</em> với <em>We will teach you...</em> và <em>To register...</em> ➔ chọn <strong>D. Next Saturday at 4 P.M., we are hosting a free workshop for the public.</strong></td></tr>\n            </tbody>\n          </table>\n        </div>"
        },
        {
          "slide_index": 5,
          "title": "IV. TỰ CHẨN ĐOÁN LỖI SAI & LỘ TRÌNH LUYỆN 10 ĐỀ ETS 2024",
          "is_html": true,
          "html_content": "<div class=\"p6-table-wrap\" style=\"margin-bottom: 14px;\">\n          <table class=\"p6-table\">\n            <thead><tr><th>Nếu bạn hay sai dạng...</th><th>Nguyên nhân gốc rễ</th><th>Hành động khắc phục ngay</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Từ vựng / Collocations</strong></td><td>Dịch từng từ lẻ, chưa thuộc cụm thương mại chuẩn</td><td>Ôn lại <strong>Module 03 &amp; 04</strong>, lập sổ tay cụm từ sai sau mỗi đề</td></tr>\n              <tr><td><strong>Chia thì / Điều kiện / Giả định</strong></td><td>Chỉ nhìn trong 1 câu, quên đối chiếu ngày gửi <code>Date</code> hoặc công thức nâng cao</td><td>Ôn lại <strong>Module 02</strong> (Ngữ pháp đặc thù đoạn văn)</td></tr><tr><td><strong>Từ nối / Đại từ tham chiếu</strong></td><td>Chỉ dịch từ lẻ, quên đọc câu liền trước &amp; kiểm tra dấu phẩy</td><td>Ôn lại <strong>Module 05</strong> (Từ nối &amp; Đại từ tham chiếu)</td></tr>\n              <tr><td><strong>Điền câu hoàn chỉnh</strong></td><td>Làm câu chèn trước 3 câu ngắn, dính bẫy lặp từ khóa</td><td>Ôn lại <strong>Module 06</strong> (Điền câu hoàn chỉnh), luôn giải câu chèn sau cùng mỗi đoạn</td></tr>\n              <tr><td><strong>Hết giờ ở Part 6</strong></td><td>Dịch toàn bộ đoạn văn ngay từ đầu, sa lầy câu khó &gt; 45s</td><td>Bấm đồng hồ đúng <strong>8 phút / 1 đề ETS 2024</strong>, áp dụng quy tắc 30s</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <div class=\"slide-callout callout-green\" style=\"padding: 12px 16px;\">\n          <div style=\"display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;\">\n            <div>\n              <strong><i class=\"fa-solid fa-fire\" style=\"color: var(--color-gold);\"></i> Sẵn sàng thực chiến Full Part 6 Tests?</strong><br>\n              <span style=\"font-size: var(--fs-small); color: var(--text-secondary);\">Hệ thống đã tích hợp trọn bộ <strong>10 đề ETS 2024 (40 đoạn – 160 câu)</strong> kèm dịch đoạn và giải thích chi tiết từng phương án.</span>\n            </div>\n            <button type=\"button\" class=\"btn btn-primary\" onclick=\"document.querySelector('.part6-test-item[data-p6-test=&quot;1&quot;]').click()\"><i class=\"fa-solid fa-file-signature\"></i> LÀM ETS 2024 – TEST 01</button>\n          </div>\n        </div>"
        },
        {
          "slide_index": 6,
          "title": "VÍ DỤ THỰC HÀNH 01: TỔNG HỢP CHIẾN THUẬT LOẠI TRỪ",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-cyan\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-filter\"></i> Áp dụng phương pháp loại trừ 3 tầng để chốt đáp án trong 15 giây</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            Date: September 12. Last week, our customer service team launched an online chat platform. <span class=\"blank-space\">_ _ _ _</span>, average response times have already dropped by nearly forty percent.\n          </div>\n        </div>",
          "options": {
            "A": "Although",
            "B": "Because of",
            "C": "As a result",
            "D": "Otherwise"
          },
          "correct_answer": "C",
          "explanation_html": "• <strong>Tầng 1 (Ngữ pháp dấu phẩy):</strong> Loại ngay A (<code>Although</code> — liên từ) và B (<code>Because of</code> — giới từ) vì không đứng độc lập trước dấu phẩy.<br>• <strong>Tầng 2 &amp; 3 (Quan hệ logic):</strong> Ra mắt chat trực tuyến (Nguyên nhân) ➔ thời gian phản hồi giảm 40% (Kết quả).<br>➔ Chọn <strong class=\"hl-green\">C. As a result</strong> (Kết quả là). Loại D (<em>Otherwise</em>: nếu không thì)."
        },
        {
          "slide_index": 7,
          "title": "VÍ DỤ THỰC HÀNH 02: CHỐT NHANH CÂU NGỮ PHÁP TRONG ĐOẠN",
          "is_example": true,
          "is_multi": false,
          "question_html": "<div class=\"slide-callout\" style=\"margin-top: 0; margin-bottom: 14px; padding: 12px 16px;\">\n          <span class=\"slide-badge-purple\" style=\"margin-bottom: 0;\"><i class=\"fa-solid fa-stopwatch\"></i> Xử lý nhanh trong 10 giây bằng cách nhận diện cấu trúc quanh chỗ trống</span>\n        </div>\n        <div style=\"padding: 16px 20px; background: rgba(87, 144, 171, 0.08); border: 1px solid var(--border-color); border-left: 4px solid var(--color-cyan); border-radius: 14px;\">\n          <div style=\"font-size: var(--fs-lead); font-weight: 700; color: var(--text-primary); line-height: 1.65;\">\n            All receipts for business travel must be submitted to the accounting office no later than five business days after your <span class=\"blank-space\">_ _ _ _</span>.\n          </div>\n        </div>",
          "options": {
            "A": "returned",
            "B": "returning",
            "C": "return",
            "D": "returns"
          },
          "correct_answer": "C",
          "explanation_html": "• Đây là câu từ loại (Ưu tiên 1 — chỉ cần nhìn ngay trước chỗ trống): sau tính từ sở hữu <code>your</code> ở cuối câu cần một danh từ chỉ sự trở về từ chuyến công tác (số ít không đếm được trong ngữ cảnh <em>sau khi bạn trở về</em>).<br>➔ Chọn <strong class=\"hl-green\">C. return</strong> (<code>after your return</code>). Loại A (động từ quá khứ), B (V-ing), D (số nhiều sai ngữ cảnh)."
        }
      ],
      "questions": [
        {
          "question": "In a 4-question Part 6 passage, which question should generally be answered LAST to maximize accuracy and save time?",
          "options": {
            "A": "The word-form question (noun / verb / adjective / adverb)",
            "B": "The sentence-insertion question (choosing a complete sentence)",
            "C": "The basic preposition question",
            "D": "The subject-verb agreement question"
          },
          "answer": "B",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Làm 3 câu điền từ ngắn trước giúp bạn nắm trọn chủ đề và mạch logic của đoạn văn, từ đó giải <strong>câu điền cả câu hoàn chỉnh (Sentence Insertion)</strong> chính xác và nhanh hơn rất nhiều → chọn <strong>B</strong>."
        },
        {
          "question": "What is the recommended target time for completing all 16 questions of TOEIC Reading Part 6 in a 75-minute Reading test?",
          "options": {
            "A": "7–8 minutes (about 2 minutes per passage)",
            "B": "20–25 minutes",
            "C": "30 minutes",
            "D": "2 minutes total"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Chuẩn phân bổ thời gian vàng cho 75 phút Reading: Part 5 (10–12'), <strong>Part 6 (7–8' ≈ 2'/đoạn)</strong>, Part 7 (50–55') để đủ thời gian xử lý các đoạn kép/ba → chọn <strong>A</strong>."
        },
        {
          "question": "Apply 3-tier elimination: 'Our new courier partner guarantees overnight delivery across all northern provinces. ______, shipping fees remain ten percent lower than our previous rate.'",
          "options": {
            "A": "Despite",
            "B": "Although",
            "C": "Furthermore",
            "D": "Because"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Furthermore</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Tầng 1 (Dấu phẩy):</strong> Loại ngay A (giới từ), B & D (liên từ) vì không đứng độc lập trước dấu phẩy.<br>• <strong>Tầng 2 &amp; 3:</strong> Hai ưu điểm cộng dồn (giao qua đêm + phí thấp hơn 10%) → chọn trạng từ bổ sung <strong class=\"hl-vocab\">Furthermore</strong>."
        },
        {
          "question": "Apply context scanning: 'Date: October 3. Notice: The pedestrian walkway between Buildings A and C ______ for repaving from October 10 to October 14.'",
          "options": {
            "A": "closed",
            "B": "has closed",
            "C": "will be closed",
            "D": "was closing"
          },
          "answer": "C",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. will be closed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Quét nhanh ngày gửi (<code>October 3</code>) so với lịch đóng lối đi (<code>October 10–14</code>) → tương lai + thể bị động (lối đi <em>được đóng</em>) → chọn <strong class=\"hl-vocab\">will be closed</strong>."
        },
        {
          "question": "Read the excerpt: 'At Harborview Clinic, patient confidentiality is our highest priority. ______ All electronic medical records are encrypted and restricted to authorized medical staff.'",
          "options": {
            "A": "For this reason, we strictly comply with national data-protection standards.",
            "B": "Our parking garage will open thirty minutes earlier next Monday.",
            "C": "Several doctors attended an annual medical conference in Boston.",
            "D": "Free flu vaccinations are offered every autumn."
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Câu 1 nêu ưu tiên bảo mật thông tin bệnh nhân; câu 3 nêu biện pháp mã hóa hồ sơ bệnh án → câu <strong>A</strong> nối trực tiếp bằng <code>For this reason</code> + <code>data-protection standards</code>, đúng mạch 100%."
        },
        {
          "question": "During Error Analysis after completing ETS 2024 Test 01, you notice you missed 3 questions because you chose words that sounded okay in one sentence but contradicted the previous sentence's positive tone. Which module should you review first?",
          "options": {
            "A": "Module 04: Ngữ Cảnh & Sắc Thái Nghĩa (Sắc thái +/– & Ngữ cảnh đoạn)",
            "B": "Part 5 Chapter 12: Comparisons",
            "C": "Part 5 Chapter 01: Noun Suffixes",
            "D": "Module 01: Skimming dates only"
          },
          "answer": "A",
          "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• Sai do không đối chiếu sắc thái <strong>(+) / (–)</strong> và <strong>ngữ cảnh cả đoạn văn</strong> ở câu liền trước là lỗ hổng trực tiếp thuộc <strong>Module 04: Ngữ Cảnh &amp; Sắc Thái Nghĩa</strong> → chọn <strong>A</strong>."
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước mời gọi người đọc đến trung tâm (<em>Come to the Maxley Heights Center for Horticulture and learn how to create...</em>); câu liền sau nêu nội dung giảng dạy (<em>We will teach you how to plant a rain garden...</em>) và câu cuối yêu cầu đăng ký (<code>To register, visit...</code>).<br>• <strong>Lý do chọn:</strong> Cần một câu giới thiệu sự kiện/buổi hướng dẫn cụ thể có thời gian rõ ràng để nối mạch từ lời mời đến nội dung học và hướng dẫn đăng ký. Câu <strong>D</strong> giới thiệu buổi hội thảo miễn phí vào thứ Bảy tới lúc 4 giờ chiều, khớp trọn vẹn mạch thông báo sự kiện.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>trẻ em sẽ thích các triển lãm mới</em> — lạc đề, đoạn không nói về triển lãm)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>tìm hiểu về mô hình lượng mưa trong khu vực</em> — sai trọng tâm, bài dạy cách trồng vườn mưa chứ không nghiên cứu khí tượng)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>đóng bộ bàn ghế sân vườn đơn giản</em> — không liên quan đến làm vườn).<br><strong>Dịch câu:</strong> <em>Vào thứ Bảy tới lúc 4 giờ chiều, chúng tôi sẽ tổ chức một buổi hội thảo miễn phí cho công chúng.</em>",
              "clues": [
                "Come to the Maxley Heights Center for Horticulture and learn how to create",
                "We will teach you how to plant a rain garden",
                "To register, visit"
              ],
              "optionMeanings": {
                "A": "Trẻ em ở mọi lứa tuổi sẽ thích thú với các khu trưng bày mới.",
                "B": "Tìm hiểu về mô hình lượng mưa trên khắp khu vực.",
                "C": "Tự đóng một bộ bàn ghế sân vườn đơn giản bằng những vật liệu dễ tìm.",
                "D": "Thứ Bảy tới lúc 4 giờ chiều, chúng tôi sẽ tổ chức một buổi hội thảo miễn phí cho công chúng."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. that uses</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là cụm danh từ số ít <code>a shallow sunken garden</code> (một khu vườn trũng nông); ngay sau chỗ trống là tân ngữ <code>a special soil mix</code> (một hỗn hợp đất đặc biệt).<br>• <strong>Lý do chọn:</strong> Cần một mệnh đề quan hệ xác định bổ nghĩa cho danh từ chỉ vật số ít <code>garden</code> với động từ chủ động chia số ít (<code>that + V(s/es)</code>) → chọn <strong>that uses</strong> (mà sử dụng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. to use</strong> (động từ nguyên mẫu chỉ mục đích, không tự nhiên khi bổ nghĩa chủ động cho danh từ <code>garden</code> mang tân ngữ trực tiếp trong câu định nghĩa này)<br>&nbsp;&nbsp;– <strong>B. used to</strong> (cấu trúc <code>used to + V0</code> chỉ thói quen quá khứ hoặc <code>be used to + V0</code> bị động chỉ mục đích, đều không đi thẳng với cụm danh từ <code>a special soil mix</code>)<br>&nbsp;&nbsp;– <strong>C. by using</strong> (cụm giới từ chỉ phương thức, cần bổ nghĩa cho một động từ hành động chứ không bổ nghĩa trực tiếp cho danh từ <code>garden</code>).<br><strong>Dịch câu:</strong> <em>Chúng tôi sẽ hướng dẫn bạn cách trồng một khu vườn mưa, đơn giản là một khu vườn trũng nông sử dụng hỗn hợp đất đặc biệt để lọc các chất ô nhiễm từ nước mưa chảy xuống từ các con đường và mái nhà gần đó.</em>",
              "clues": [
                "a shallow sunken garden",
                "a special soil mix"
              ],
              "optionMeanings": {
                "A": "(to-V) để sử dụng",
                "B": "(cấu trúc quá khứ/bị động) từng / được dùng để",
                "C": "(giới từ + V-ing) bằng cách sử dụng",
                "D": "(mệnh đề quan hệ) mà sử dụng"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Best of all</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, trước dấu phẩy. Câu liền trước nêu ưu điểm về thẩm mỹ (<em>có thể thiết kế cảnh quan bằng cây và hoa bản địa</em>); câu chứa chỗ trống nêu ưu điểm quan trọng và nổi bật nhất (<em>vườn mưa luôn mang lại lợi ích cho môi trường địa phương</em>).<br>• <strong>Lý do chọn:</strong> Cần cụm từ nối mang sắc thái nhấn mạnh điểm cộng tuyệt vời nhất khi liệt kê lợi ích → chọn <strong>Best of all</strong> (Tuyệt vời nhất là).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. For example</strong> (Ví dụ như — sai vì câu sau nêu lợi ích chung cho môi trường chứ không lấy ví dụ cho cây và hoa bản địa)<br>&nbsp;&nbsp;– <strong>C. In any event</strong> (Dù trong bất kỳ trường hợp nào / Dù sao đi nữa — không phù hợp mạch liệt kê ưu điểm tăng tiến)<br>&nbsp;&nbsp;– <strong>D. As a matter of fact</strong> (Trên thực tế — thường dùng để đính chính hoặc nhấn mạnh sự thật bất ngờ, không ăn khớp bằng sắc thái khen ngợi điểm tốt nhất).<br><strong>Dịch câu:</strong> <em>Tuyệt vời nhất là, các khu vườn mưa luôn mang lại lợi ích cho môi trường địa phương.</em>",
              "clues": [
                "These gardens can be landscaped with native plants and flowers.",
                "rain gardens are always beneficial to the local environment."
              ],
              "optionMeanings": {
                "A": "Tuyệt vời nhất là",
                "B": "Ví dụ như",
                "C": "Dù trong trường hợp nào / Dù sao đi nữa",
                "D": "Trên thực tế / Thật ra thì"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. they</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau cụm trạng ngữ <code>Among other things,</code> và đứng ngay trước động từ chia số nhiều <code>improve</code> và <code>protect</code>. Câu liền trước có danh từ chủ đề số nhiều là <code>rain gardens</code>.<br>• <strong>Lý do chọn:</strong> Cần một đại từ nhân xưng làm chủ ngữ số nhiều quy chiếu về <code>rain gardens</code> để hòa hợp với động từ <code>improve</code> → chọn <strong>they</strong> (chúng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. we</strong> (chúng tôi — sai đối tượng quy chiếu vì chính các khu vườn mưa mới giúp thoát nước và bảo vệ sông suối, không phải nhân viên trung tâm)<br>&nbsp;&nbsp;– <strong>C. both</strong> (cả hai — sai vì phía trước không đề cập đến hai đối tượng cụ thể nào)<br>&nbsp;&nbsp;– <strong>D. yours</strong> (cái của bạn — đại từ sở hữu, không quy chiếu chung cho <code>rain gardens</code>).<br><strong>Dịch câu:</strong> <em>Ngoài những lợi ích khác, chúng giúp cải thiện khả năng thoát nước và bảo vệ các con sông, dòng suối.</em>",
              "clues": [
                "Among other things",
                "improve",
                "protect"
              ],
              "optionMeanings": {
                "A": "(đại từ chủ ngữ) chúng tôi / chúng ta",
                "B": "(đại từ chủ ngữ số nhiều) chúng",
                "C": "(đại từ) cả hai",
                "D": "(đại từ sở hữu) cái của bạn"
              }
            }
          ],
          "vocab": [
            {
              "w": "horticulture",
              "pos": "n",
              "m": "nghề làm vườn, ngành trồng trọt"
            },
            {
              "w": "eco-friendly",
              "pos": "adj",
              "m": "thân thiện với môi trường"
            },
            {
              "w": "shallow",
              "pos": "adj",
              "m": "nông, cạn"
            },
            {
              "w": "filter pollutants",
              "pos": "phr",
              "m": "lọc chất gây ô nhiễm"
            },
            {
              "w": "landscape",
              "pos": "v",
              "m": "thiết kế cảnh quan"
            },
            {
              "w": "native",
              "pos": "adj",
              "m": "bản địa, tự nhiên ở địa phương"
            },
            {
              "w": "beneficial",
              "pos": "adj",
              "m": "có lợi, hữu ích"
            },
            {
              "w": "drainage",
              "pos": "n",
              "m": "sự thoát nước, hệ thống thoát nước"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. amazing</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa tính từ sở hữu <code>your</code> và danh từ <code>support</code> (sự hỗ trợ) theo cấu trúc <code>your + [adj] + N</code>.<br>• <strong>Lý do chọn:</strong> Cần một tính từ mô tả tính chất của danh từ chỉ sự việc <code>support</code> (sự hỗ trợ tuyệt vời, đáng kinh ngạc) → chọn tính từ đuôi <code>-ing</code> là <strong>amazing</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. amazed</strong> (tính từ đuôi <code>-ed</code>: cảm thấy kinh ngạc — chỉ dùng cho cảm xúc của con người, không bổ nghĩa cho <code>support</code>)<br>&nbsp;&nbsp;– <strong>B. amazement</strong> (danh từ: sự kinh ngạc — không phù hợp bổ nghĩa trước <code>support</code>)<br>&nbsp;&nbsp;– <strong>D. amazingly</strong> (trạng từ: một cách đáng kinh ngạc — không đứng bổ nghĩa trực tiếp cho danh từ).<br><strong>Dịch câu:</strong> <em>Cảm ơn sự hỗ trợ tuyệt vời của ông trong việc giúp tôi lên kế hoạch cho đêm tiệc khai mạc tuần lễ thời trang Tokyo.</em>",
              "clues": [
                "support"
              ],
              "optionMeanings": {
                "A": "(adj -ed) cảm thấy kinh ngạc",
                "B": "(n) sự kinh ngạc",
                "C": "(adj -ing) tuyệt vời, đáng kinh ngạc",
                "D": "(adv) một cách đáng kinh ngạc"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. attention</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>received a lot of</code> và trước <code>on social media</code>. Câu trước khen ngợi tích cực: người tham dự theo dõi sát sao và rất yêu thích các thiết kế (<em>they loved the designs</em>).<br>• <strong>Lý do chọn:</strong> Cụm từ cố định (collocation) <code>receive a lot of attention (on social media)</code> mang nghĩa nhận được rất nhiều sự chú ý trên mạng xã hội, hoàn toàn khớp sắc thái tích cực của đoạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. proposals</strong> (danh từ: các đề xuất — không hợp ngữ cảnh phản hồi thiết kế trên mạng xã hội)<br>&nbsp;&nbsp;– <strong>C. innovation</strong> (danh từ: sự đổi mới — không đi với <code>receive ... on social media</code>)<br>&nbsp;&nbsp;– <strong>D. criticism</strong> (danh từ: sự chỉ trích — trái ngược hoàn toàn với sắc thái khen ngợi ở câu trước).<br><strong>Dịch câu:</strong> <em>Các thiết kế của ông đã nhận được rất nhiều sự chú ý trên mạng xã hội.</em>",
              "clues": [
                "received a lot of",
                "on social media",
                "they loved the designs"
              ],
              "optionMeanings": {
                "A": "(n) sự chú ý",
                "B": "(n) các đề xuất",
                "C": "(n) sự đổi mới",
                "D": "(n) sự chỉ trích"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền sau viết: <em>I realize that the multiple delays made the planning no easy task</em> (Tôi hiểu rằng nhiều lần trì hoãn đã khiến việc lập kế hoạch không hề dễ dàng). Chú ý từ khóa liên kết <code>planning</code>.<br>• <strong>Lý do chọn:</strong> Câu cần điền phải giới thiệu ý liên quan đến quá trình lập kế hoạch (<code>planning</code>) để câu sau giải thích thêm về những lần trì hoãn. Đáp án <strong>B</strong> cảm ơn sự linh hoạt của ông Dombo trong việc lên kế hoạch sự kiện (<code>flexibility in planning the event</code>), nối trực tiếp với câu đầu thư (<em>Thank you for...</em>) bằng trạng từ <code>also</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>vài sự kiện khác diễn ra tốt đẹp đến bất ngờ</em> — không nối với chuyện trì hoãn lập kế hoạch)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>hãy ghé văn phòng khi ông ở thành phố</em> — lời xã giao lạc mạch)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Tokyo là điểm du lịch hàng đầu vì nhiều lý do</em> — đi chệch khỏi chủ đề lập kế hoạch sự kiện).<br><strong>Dịch câu:</strong> <em>Cũng xin cảm ơn sự linh hoạt của ông trong quá trình lên kế hoạch cho sự kiện.</em>",
              "clues": [
                "I realize that the multiple delays made the planning no easy task",
                "Thank you for"
              ],
              "optionMeanings": {
                "A": "Một vài sự kiện khác đã diễn ra tốt đẹp đến bất ngờ.",
                "B": "Cũng xin cảm ơn sự linh hoạt của ông trong quá trình lên kế hoạch cho sự kiện.",
                "C": "Xin hãy ghé qua văn phòng của chúng tôi vào lần tới khi ông có dịp ở trong thành phố.",
                "D": "Tokyo là một điểm đến du lịch hàng đầu vì nhiều lý do."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. to benefit</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>The auction</code> (buổi đấu giá), và câu đã có sẵn động từ chính chia thì là <code>is coming up</code> (sắp diễn ra).<br>• <strong>Lý do chọn:</strong> Vì câu đã có động từ chính nên chỗ trống cần dạng động từ không chia thì (non-finite verb). Cụm nguyên mẫu có <code>to</code> là <strong>to benefit</strong> bổ nghĩa chỉ mục đích cho danh từ <code>The auction</code> (buổi đấu giá nhằm hỗ trợ/gây quỹ cho chương trình).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. will benefit</strong> (động từ chia thì tương lai đơn)<br>&nbsp;&nbsp;– <strong>C. has benefited</strong> (động từ chia thì hiện tại hoàn thành)<br>&nbsp;&nbsp;– <strong>D. benefits</strong> (động từ chia thì hiện tại đơn) — cả ba đều là động từ chính chia thì nên gây lỗi thừa động từ trong một mệnh đề đơn.<br><strong>Dịch câu:</strong> <em>Buổi đấu giá nhằm hỗ trợ chương trình Giải thưởng Nhà thiết kế Trẻ của chúng tôi sắp diễn ra và tôi rất mong tiếp tục hợp tác với ông trong sự kiện đó.</em>",
              "clues": [
                "The auction",
                "is coming up"
              ],
              "optionMeanings": {
                "A": "(động từ chia tương lai đơn) sẽ hỗ trợ / mang lại lợi ích cho",
                "B": "(to-V chỉ mục đích) để / nhằm hỗ trợ",
                "C": "(động từ chia hiện tại hoàn thành) đã hỗ trợ / mang lại lợi ích cho",
                "D": "(động từ chia hiện tại đơn) hỗ trợ / mang lại lợi ích cho"
              }
            }
          ],
          "vocab": [
            {
              "w": "be honored to",
              "pos": "phr",
              "m": "vinh dự được (làm gì)"
            },
            {
              "w": "attendee",
              "pos": "n",
              "m": "người tham dự"
            },
            {
              "w": "contribute",
              "pos": "v",
              "m": "đóng góp"
            },
            {
              "w": "premier",
              "pos": "adj",
              "m": "hàng đầu, danh tiếng nhất"
            },
            {
              "w": "flexibility",
              "pos": "n",
              "m": "sự linh hoạt"
            },
            {
              "w": "no easy task",
              "pos": "phr",
              "m": "không phải việc dễ dàng"
            },
            {
              "w": "auction",
              "pos": "n",
              "m": "buổi đấu giá"
            },
            {
              "w": "look forward to",
              "pos": "phr",
              "m": "mong đợi, trông chờ"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. It</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, làm chủ ngữ cho cụm động từ bị động <code>must be renewed</code> (phải được gia hạn). Câu liền trước đề cập đối tượng số ít <code>your Mena Chin Library card</code> (thẻ thư viện của ông).<br>• <strong>Lý do chọn:</strong> Thứ cần được gia hạn là tấm thẻ thư viện (danh từ chỉ vật số ít), nên cần đại từ nhân xưng làm chủ ngữ số ít <strong>It</strong> để thay thế.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. You</strong> (bạn — sai nghĩa vì con người không <em>được gia hạn</em>)<br>&nbsp;&nbsp;– <strong>C. Our</strong> (của chúng tôi — tính từ sở hữu, không thể đứng một mình làm chủ ngữ trước động từ)<br>&nbsp;&nbsp;– <strong>D. Each</strong> (mỗi cái — chỉ dùng khi phía trước có nhiều đối tượng, trong khi ở đây chỉ có 1 tấm thẻ).<br><strong>Dịch câu:</strong> <em>Nó (tấm thẻ) phải được gia hạn nếu ông dự định duy trì tư cách thành viên trong năm tới.</em>",
              "clues": [
                "must be renewed",
                "your Mena Chin Library card"
              ],
              "optionMeanings": {
                "A": "(đại từ chủ ngữ số ít) nó (tấm thẻ)",
                "B": "(đại từ chủ ngữ) ông / bạn",
                "C": "(tính từ sở hữu) của chúng tôi",
                "D": "(đại từ/từ hạn định) mỗi cái"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền sau có đại từ chỉ định <code>This</code> (<em>This can be done at the information desk...</em> — Việc này có thể thực hiện tại quầy thông tin). Hơn nữa, đoạn 2 nhắc đến mốc thời gian đã nêu trước đó: <code>by the specified date</code> (trước ngày đã quy định).<br>• <strong>Lý do chọn:</strong> Câu <strong>C</strong> vừa nhắc đến việc hoàn tất gia hạn (<code>Renewal must be completed</code> — đúng là hành động mà <code>This</code> quy chiếu tới), vừa đưa ra mốc thời gian cụ thể (<em>ít nhất một tuần trước khi thẻ hết hạn</em>) để khớp với <code>the specified date</code> ở đoạn sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>để đăng ký thẻ mới, hãy đến chi nhánh địa phương</em> — ông Hughes đã là thành viên cũ cần gia hạn, không phải đăng ký mới)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>mọi thắc mắc hãy xem trang web</em> — câu cuối thư đã nói trả lời email, và không liên kết với <code>This can be done at the information desk</code>)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>ông có thể hủy chương trình bất cứ lúc nào</em> — sai mạch với việc gia hạn tại quầy thông tin).<br><strong>Dịch câu:</strong> <em>Việc gia hạn phải được hoàn tất ít nhất một tuần trước khi thẻ của ông hết hạn.</em>",
              "clues": [
                "This can be done at the information desk"
              ],
              "optionMeanings": {
                "A": "Để đăng ký thẻ mới, hãy đến chi nhánh thư viện tại địa phương của ông.",
                "B": "Nếu có thắc mắc về tư cách thành viên thư viện, vui lòng truy cập trang web của chúng tôi.",
                "C": "Việc gia hạn phải được hoàn tất ít nhất một tuần trước khi thẻ của ông hết hạn.",
                "D": "Ông có thể rút khỏi chương trình này bất cứ lúc nào."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Should</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, ngay sau đó là chủ ngữ <code>you</code> + động từ nguyên mẫu <code>decide</code>, và mệnh đề chính phía sau là <code>no action is necessary</code> (không cần thực hiện hành động nào).<br>• <strong>Lý do chọn:</strong> Cấu trúc đảo ngữ Câu điều kiện loại 1 trang trọng rất hay gặp trong TOEIC: <code>Should + S + V0, S + V...</code> (tương đương <code>If you decide to close your account, ...</code>). Ý nghĩa giả định hoàn toàn hợp lý: <em>Nếu ông quyết định đóng tài khoản, không cần làm gì cả</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Also</strong> (trạng từ: cũng, ngoài ra — không phải liên từ nên không thể nối hai mệnh đề có hai động từ chính bằng dấu phẩy)<br>&nbsp;&nbsp;– <strong>C. Because</strong> (liên từ: bởi vì — sai logic, thư viện chưa hề biết khách có đóng tài khoản hay không nên phải dùng câu điều kiện, không thể khẳng định nguyên nhân)<br>&nbsp;&nbsp;– <strong>D. Although</strong> (liên từ: mặc dù — sai logic tương phản vì đóng tài khoản thì việc không cần làm gì là thuận chiều, không đối lập).<br><strong>Dịch câu:</strong> <em>Nếu ông quyết định đóng tài khoản của mình, ông không cần phải thực hiện hành động nào.</em>",
              "clues": [
                "decide",
                "no action is necessary"
              ],
              "optionMeanings": {
                "A": "(adv) cũng, ngoài ra",
                "B": "(đảo ngữ câu điều kiện loại 1) nếu",
                "C": "(liên từ) bởi vì",
                "D": "(liên từ) mặc dù"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. specified</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <code>the</code> và danh từ <code>date</code> (<code>by the [___] date</code>).<br>• <strong>Lý do chọn:</strong> Cần một tính từ bổ nghĩa cho danh từ <code>date</code>. Quá khứ phân từ <strong>specified</strong> đóng vai trò tính từ mang nghĩa bị động (đã được chỉ định/quy định), tạo cụm <code>by the specified date</code> (trước ngày đã quy định).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. specifically</strong> (trạng từ: một cách cụ thể — không đứng trực tiếp bổ nghĩa cho danh từ <code>date</code>)<br>&nbsp;&nbsp;– <strong>B. specifics</strong> (danh từ số nhiều: những chi tiết cụ thể — sai từ loại và nghĩa)<br>&nbsp;&nbsp;– <strong>D. specificity</strong> (danh từ không đếm được: tính cụ thể — sai từ loại).<br><strong>Dịch câu:</strong> <em>Việc không hoàn tất gia hạn trước ngày đã quy định sẽ dẫn đến việc chấm dứt các đặc quyền thư viện của ông.</em>",
              "clues": [
                "date"
              ],
              "optionMeanings": {
                "A": "(adv) một cách cụ thể",
                "B": "(n) những chi tiết cụ thể",
                "C": "(V3/ed làm adj) đã được chỉ định, đã quy định",
                "D": "(n) tính cụ thể"
              }
            }
          ],
          "vocab": [
            {
              "w": "please be advised that",
              "pos": "phr",
              "m": "xin lưu ý rằng, xin thông báo rằng"
            },
            {
              "w": "expire",
              "pos": "v",
              "m": "hết hạn"
            },
            {
              "w": "intend to",
              "pos": "phr",
              "m": "dự định, có ý định"
            },
            {
              "w": "renewal",
              "pos": "n",
              "m": "sự gia hạn"
            },
            {
              "w": "branch location",
              "pos": "phr",
              "m": "địa điểm chi nhánh"
            },
            {
              "w": "specified",
              "pos": "adj",
              "m": "được quy định, được chỉ định"
            },
            {
              "w": "result in",
              "pos": "phr",
              "m": "dẫn đến, gây ra"
            },
            {
              "w": "privilege",
              "pos": "n",
              "m": "đặc quyền, quyền lợi"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đây là thư chào hàng gửi khách hàng tiềm năng. Câu 1 tự giới thiệu tên và chức vụ (<em>I am Omar Ridha, the manager of Droplight Studio</em>); câu 3 bắt đầu trình bày dịch vụ công ty cung cấp (<em>We offer a full range of photography services...</em>).<br>• <strong>Lý do chọn:</strong> Giữa lời chào tự giới thiệu và phần mô tả chi tiết dịch vụ cần một câu nêu mục đích viết thư. Câu <strong>A</strong> (<em>Tôi muốn giới thiệu doanh nghiệp của chúng tôi với cô</em>) tạo cầu nối tự nhiên và đúng chuẩn thư tiếp thị.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>những bức ảnh đẹp có thể làm bất động sản nổi bật</em> — đột ngột khi chưa giới thiệu studio là doanh nghiệp gì)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>chúng tôi mong đón cô ghé thăm</em> — phi logic ở đầu thư khi hai bên chưa hề hẹn gặp)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>đó là studio đầu tiên thuộc loại hình này trong khu vực</em> — dùng quá khứ đơn <code>was</code> và không dẫn mượt sang phần chào dịch vụ <code>We offer...</code>).<br><strong>Dịch câu:</strong> <em>Tôi muốn giới thiệu doanh nghiệp của chúng tôi tới cô.</em>",
              "clues": [
                "I am Omar Ridha, the manager of Droplight Studio",
                "We offer a full range of photography services"
              ],
              "optionMeanings": {
                "A": "Tôi muốn giới thiệu doanh nghiệp của chúng tôi tới cô.",
                "B": "Những bức ảnh đẹp có thể làm cho bất động sản của cô trở nên nổi bật.",
                "C": "Chúng tôi rất mong được đón tiếp cô ghé thăm.",
                "D": "Đây là studio đầu tiên thuộc loại hình này mở cửa tại khu vực này."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. creating</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>Droplight Studio</code> (một studio nhiếp ảnh), theo sau cấu trúc <code>spare no effort in + V-ing</code> (không tiếc công sức trong việc làm gì) và tân ngữ <code>superior digital images</code> (những hình ảnh kỹ thuật số vượt trội).<br>• <strong>Lý do chọn:</strong> Là đơn vị cung cấp dịch vụ chụp ảnh, hoạt động cốt lõi của studio là <strong>tạo ra (creating)</strong> những hình ảnh chất lượng cao cho khách hàng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. researching</strong> (nghiên cứu — không hợp với đối tượng là các bức ảnh chụp cho khách)<br>&nbsp;&nbsp;– <strong>C. purchasing</strong> (mua — studio tự chụp chứ không đi mua ảnh)<br>&nbsp;&nbsp;– <strong>D. displaying</strong> (trưng bày — chưa đúng trọng tâm tạo tác phẩm và câu sau nhắc thiết bị chụp, ánh sáng, dàn dựng).<br><strong>Dịch câu:</strong> <em>Droplight Studio không tiếc công sức trong việc tạo ra những hình ảnh kỹ thuật số vượt trội.</em>",
              "clues": [
                "Droplight Studio",
                "superior digital images"
              ],
              "optionMeanings": {
                "A": "(V-ing) nghiên cứu",
                "B": "(V-ing) tạo ra",
                "C": "(V-ing) mua",
                "D": "(V-ing) trưng bày"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Indeed</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, trước dấu phẩy. Câu trước đưa ra lời khẳng định mạnh (<em>không tiếc công sức tạo ra ảnh kỹ thuật số vượt trội</em>); câu chứa chỗ trống đưa bằng chứng cụ thể củng cố cho lời khẳng định đó (<em>thiết bị chuyên nghiệp, ánh sáng và kỹ thuật dàn dựng giúp làm nổi bật ưu điểm bất động sản</em>).<br>• <strong>Lý do chọn:</strong> Cần trạng từ liên kết mang nghĩa xác nhận/nhấn mạnh thêm cho ý vừa nêu → chọn <strong>Indeed</strong> (Quả thực / Thật vậy).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. If not</strong> (Nếu không thì — chỉ điều kiện phủ định, sai mạch nghĩa)<br>&nbsp;&nbsp;– <strong>B. By comparison</strong> (So sánh thì — không có hai đối tượng so sánh ở đây)<br>&nbsp;&nbsp;– <strong>C. Otherwise</strong> (Nếu không thì / Mặt khác — diễn tả kết quả trái ngược nếu điều kiện trước không xảy ra, sai logic).<br><strong>Dịch câu:</strong> <em>Quả thực, thiết bị đạt chuẩn chuyên nghiệp, ánh sáng và các kỹ thuật dàn dựng của chúng tôi cho phép chúng tôi làm nổi bật những đặc điểm đẹp nhất của bất động sản.</em>",
              "clues": [
                "Droplight Studio spares no effort",
                "our professional-grade equipment, lighting, and staging techniques allow us to highlight the best features of a property."
              ],
              "optionMeanings": {
                "A": "Nếu không thì",
                "B": "So sánh thì",
                "C": "Nếu không thì / Mặt khác",
                "D": "Quả thực / Thật vậy"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. receives</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề thời gian đi kèm chia hiện tại đơn (<code>once the photo shoot is over</code>), câu liền sau cũng chia hiện tại đơn (<code>All these services come standard</code>) vì cả đoạn mô tả quy trình làm việc tiêu chuẩn của studio. Chủ ngữ là <code>every image</code> (số ít: <code>every + N số ít</code>).<br>• <strong>Lý do chọn:</strong> Mô tả quy trình thường xuyên/tiêu chuẩn dùng thì <strong>Hiện tại đơn</strong>; với chủ ngữ số ít <code>every image</code>, động từ chia thêm <code>-s</code> → chọn <strong>receives</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. is receiving</strong> (hiện tại tiếp diễn — diễn tả hành động đang xảy ra tại thời điểm nói, không dùng cho quy trình tiêu chuẩn)<br>&nbsp;&nbsp;– <strong>C. had received</strong> (quá khứ hoàn thành — sai mốc thời gian hiện tại)<br>&nbsp;&nbsp;– <strong>D. had to receive</strong> (quá khứ đơn với <code>have to</code> — sai thì).<br><strong>Dịch câu:</strong> <em>Và ngay khi buổi chụp kết thúc, mọi bức ảnh đều nhận được sự chỉnh sửa chuyên nghiệp.</em>",
              "clues": [
                "once the photo shoot is over",
                "All these services come standard",
                "every image"
              ],
              "optionMeanings": {
                "A": "(động từ chia hiện tại đơn số ít) nhận được",
                "B": "(động từ chia hiện tại tiếp diễn) đang nhận được",
                "C": "(động từ chia quá khứ hoàn thành) đã nhận được",
                "D": "(động từ chia quá khứ đơn với have to) đã phải nhận"
              }
            }
          ],
          "vocab": [
            {
              "w": "a full range of",
              "pos": "phr",
              "m": "đầy đủ các loại, đa dạng các"
            },
            {
              "w": "real estate",
              "pos": "n",
              "m": "bất động sản"
            },
            {
              "w": "take pride in",
              "pos": "phr",
              "m": "tự hào về"
            },
            {
              "w": "spare no effort",
              "pos": "phr",
              "m": "nỗ lực hết mình, không tiếc công sức"
            },
            {
              "w": "superior",
              "pos": "adj",
              "m": "vượt trội, chất lượng cao"
            },
            {
              "w": "professional-grade",
              "pos": "adj",
              "m": "đạt chuẩn chuyên nghiệp"
            },
            {
              "w": "come standard",
              "pos": "phr",
              "m": "được bao gồm mặc định theo tiêu chuẩn"
            },
            {
              "w": "customize",
              "pos": "v",
              "m": "tùy chỉnh, điều chỉnh theo yêu cầu"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. special</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa tính từ sở hữu <code>Your</code> và danh từ <code>order</code> (đơn đặt hàng) theo cấu trúc <code>Your + [adj] + N</code>.<br>• <strong>Lý do chọn:</strong> Cần một tính từ bổ nghĩa cho danh từ <code>order</code>. Cụm từ thương mại quen thuộc <code>special order</code> mang nghĩa đơn đặt hàng riêng/đặc biệt → chọn <strong>special</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. specially</strong> (trạng từ: một cách đặc biệt — không bổ nghĩa trực tiếp cho danh từ)<br>&nbsp;&nbsp;– <strong>B. specialize</strong> (động từ nguyên mẫu: chuyên về — sai từ loại)<br>&nbsp;&nbsp;– <strong>D. specializing</strong> (phân từ hiện tại: đang chuyên về — không mang nghĩa phù hợp khi đứng trước <code>order</code>).<br><strong>Dịch câu:</strong> <em>Đơn đặt hàng đặc biệt của cô gồm một bàn ăn gỗ sồi đỏ và sáu chiếc ghế đồng bộ đã về tới cửa hàng chúng tôi sáng nay.</em>",
              "clues": [
                "order"
              ],
              "optionMeanings": {
                "A": "(adv) một cách đặc biệt",
                "B": "(v) chuyên về",
                "C": "(adj) đặc biệt, riêng",
                "D": "(V-ing/phân từ hiện tại) đang chuyên về"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. furniture</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau mạo từ <code>the</code> (<code>the delivery of the [___]</code>), thay thế khái quát cho sản phẩm khách đã đặt ở câu trước: <em>a red oak dining table and six matching chairs</em> (một bàn ăn gỗ sồi đỏ và sáu chiếc ghế đồng bộ).<br>• <strong>Lý do chọn:</strong> Bàn ăn và ghế đều thuộc nhóm <strong>đồ nội thất (furniture)</strong> (danh từ không đếm được), khớp tuyệt đối với ngữ cảnh cửa hàng <em>Dellwyn Home Store</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. appliances</strong> (thiết bị điện gia dụng như tủ lạnh, máy giặt — không phải bàn ghế gỗ)<br>&nbsp;&nbsp;– <strong>C. refund</strong> (tiền hoàn lại — sai hoàn toàn ngữ cảnh giao hàng)<br>&nbsp;&nbsp;– <strong>D. tools</strong> (dụng cụ sửa chữa — không phù hợp với bàn ăn và ghế).<br><strong>Dịch câu:</strong> <em>Hiện tại chúng tôi muốn sắp xếp việc giao số đồ nội thất này.</em>",
              "clues": [
                "a red oak dining table and six matching chairs",
                "Dellwyn Home Store"
              ],
              "optionMeanings": {
                "A": "(n) đồ nội thất",
                "B": "(n) thiết bị điện gia dụng",
                "C": "(n) tiền hoàn lại",
                "D": "(n) dụng cụ sửa chữa"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. to speak</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là động từ mệnh lệnh <code>ask</code>, ngay sau chỗ trống là giới từ <code>to</code> + tên người (<code>to Coleman Cobb</code>).<br>• <strong>Lý do chọn:</strong> Động từ <code>ask</code> đi với động từ nguyên mẫu có <code>to</code> theo cấu trúc <code>ask to V</code> (đề nghị/yêu cầu được làm gì). Cụm giao tiếp điện thoại chuẩn: <code>ask to speak to someone</code> (đề nghị gặp/nói chuyện với ai).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. speak</strong> (động từ nguyên mẫu không <code>to</code> — sai cấu trúc sau <code>ask</code>)<br>&nbsp;&nbsp;– <strong>B. spoken</strong> (quá khứ phân từ — không dùng trực tiếp sau <code>ask</code>)<br>&nbsp;&nbsp;– <strong>C. is speaking</strong> (động từ chia thì hiện tại tiếp diễn — không đi trực tiếp sau <code>ask</code>).<br><strong>Dịch câu:</strong> <em>Vui lòng gọi cho chúng tôi theo số 517-555-0188 và đề nghị được nói chuyện với Coleman Cobb, quản lý giao hàng của chúng tôi.</em>",
              "clues": [
                "ask",
                "to Coleman Cobb"
              ],
              "optionMeanings": {
                "A": "(V0) nói chuyện",
                "B": "(V3/ed) đã nói",
                "C": "(động từ chia hiện tại tiếp diễn) đang nói chuyện",
                "D": "(to-V) được nói chuyện"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai câu trước nêu mục đích <em>arrange for the delivery</em> (sắp xếp việc giao hàng) và hướng dẫn khách gọi điện gặp <em>Coleman Cobb, our delivery manager</em> (quản lý giao hàng).<br>• <strong>Lý do chọn:</strong> Câu kết thư cần giải thích Coleman Cobb sẽ hỗ trợ khách việc gì khi khách gọi đến. Đáp án <strong>A</strong> (<em>Anh ấy có thể lên lịch một thời điểm thuận tiện</em>) dùng đại từ <code>He</code> quy chiếu về Coleman Cobb và khớp trực tiếp với mục đích sắp xếp giao hàng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>anh ấy mới bắt đầu làm việc ở đây hôm qua</em> — thông tin thừa, không liên quan việc giao hàng)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>anh ấy có thể gặp cô lúc 11 giờ sáng</em> — vô lý vì giao hàng cần khách chọn giờ, không phải hẹn gặp mặt tại 11 giờ cố định)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>anh ấy mới chuyển đến Dellwyn</em> — đời tư không liên quan).<br><strong>Dịch câu:</strong> <em>Anh ấy có thể lên lịch vào một thời điểm thuận tiện.</em>",
              "clues": [
                "arrange for the delivery",
                "Coleman Cobb, our delivery manager"
              ],
              "optionMeanings": {
                "A": "Anh ấy có thể lên lịch vào một thời điểm thuận tiện.",
                "B": "Anh ấy mới bắt đầu làm việc tại đây từ hôm qua.",
                "C": "Anh ấy có thể gặp cô vào lúc 11 giờ sáng.",
                "D": "Anh ấy mới chuyển đến Dellwyn gần đây."
              }
            }
          ],
          "vocab": [
            {
              "w": "special order",
              "pos": "phr",
              "m": "đơn đặt hàng riêng"
            },
            {
              "w": "matching",
              "pos": "adj",
              "m": "đồng bộ, hợp bộ"
            },
            {
              "w": "arrange for",
              "pos": "phr",
              "m": "thu xếp, sắp xếp cho"
            },
            {
              "w": "delivery",
              "pos": "n",
              "m": "việc giao hàng"
            },
            {
              "w": "schedule",
              "pos": "v",
              "m": "lên lịch, ấn định thời gian"
            },
            {
              "w": "convenient",
              "pos": "adj",
              "m": "thuận tiện"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. safety</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau tính từ sở hữu <code>your</code> và nối song hành với danh từ <code>comfort</code> (sự thoải mái) bằng liên từ đẳng lập <code>and</code> (<code>your [___] and comfort</code>).<br>• <strong>Lý do chọn:</strong> Theo quy tắc cấu trúc song hành (parallelism) và vị trí sau tính từ sở hữu <code>your</code>, chỗ trống bắt buộc phải là một danh từ → chọn <strong>safety</strong> (sự an toàn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. safe</strong> (tính từ: an toàn — không thể đứng sau <code>your</code> mà không có danh từ theo sau)<br>&nbsp;&nbsp;– <strong>B. safely</strong> (trạng từ: một cách an toàn — sai từ loại)<br>&nbsp;&nbsp;– <strong>C. safest</strong> (tính từ so sánh nhất: an toàn nhất — sai từ loại).<br><strong>Dịch câu:</strong> <em>Trong khuôn khổ hợp đồng hằng năm, chúng tôi sẽ bảo dưỡng hệ thống điều hòa không khí của bạn, đảm bảo sự an toàn và thoải mái cho bạn.</em>",
              "clues": [
                "comfort"
              ],
              "optionMeanings": {
                "A": "(adj) an toàn",
                "B": "(adv) một cách an toàn",
                "C": "(adj so sánh nhất) an toàn nhất",
                "D": "(n) sự an toàn"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Furthermore</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, trước dấu phẩy. Câu liền trước liệt kê các hạng mục bảo dưỡng (kiểm tra hệ thống, sửa chữa, vệ sinh ống dẫn khí); câu này nêu thêm một dịch vụ mở rộng khác (thay thế hệ thống điều hòa cũ bằng hệ thống mới tiết kiệm chi phí).<br>• <strong>Lý do chọn:</strong> Hai câu cùng chiều, bổ sung thêm dịch vụ/lợi ích cho khách hàng → cần trạng từ liên kết chỉ sự bổ sung là <strong>Furthermore</strong> (Hơn nữa / Thêm vào đó).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. On one hand</strong> (Một mặt — thường đi cặp với <code>On the other hand</code> để nêu hai mặt đối lập, không hợp ở câu cuối đoạn bổ sung ý)<br>&nbsp;&nbsp;– <strong>B. Nonetheless</strong> (Tuy nhiên / Dù vậy — chỉ sự tương phản, sai logic)<br>&nbsp;&nbsp;– <strong>D. And yet</strong> (Thế nhưng — chỉ sự tương phản bất ngờ, sai logic).<br><strong>Dịch câu:</strong> <em>Hơn nữa, nếu cần thiết, chúng tôi có thể thay thế hệ thống điều hòa cũ của bạn bằng một hệ thống mới tiết kiệm chi phí.</em>",
              "clues": [
                "This includes inspecting the system, making repairs as needed, and professionally cleaning your air ducts.",
                "we can replace your old air-conditioning system with a new, cost-efficient one."
              ],
              "optionMeanings": {
                "A": "Một mặt thì",
                "B": "Tuy nhiên / Dù vậy",
                "C": "Hơn nữa / Thêm vào đó",
                "D": "Thế nhưng"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước giới thiệu đội ngũ nhân sự: <em>Our workers are highly qualified licensed technicians who stay up-to-date with ongoing training</em> (Nhân viên của chúng tôi là những kỹ thuật viên có giấy phép trình độ cao, luôn cập nhật đào tạo).<br>• <strong>Lý do chọn:</strong> Câu <strong>C</strong> mở đầu bằng <code>Plus, they...</code> với đại từ <code>they</code> quy chiếu trực tiếp về <code>Our workers</code>, bổ sung thêm các phẩm chất tích cực của kỹ thuật viên (<em>thân thiện, gọn gàng và am hiểu chuyên môn</em>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>tận dụng hàng chục công cụ trực tuyến hữu ích</em> — không liên quan đến đội ngũ kỹ thuật viên hay nội dung quảng cáo gọi điện báo giá)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>hơn nữa, chiếc điều hòa bạn chọn rất phổ biến</em> — sai bối cảnh vì đây là tờ quảng cáo chung, khách chưa chọn mua máy nào)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>cảm ơn bạn đã ghé showroom</em> — sai thể loại, đây là quảng cáo kêu gọi gọi điện lấy báo giá).<br><strong>Dịch câu:</strong> <em>Thêm vào đó, họ rất thân thiện, gọn gàng và am hiểu chuyên môn.</em>",
              "clues": [
                "Our workers are highly qualified licensed technicians who stay up-to-date with ongoing training"
              ],
              "optionMeanings": {
                "A": "Hãy tận dụng hàng chục công cụ trực tuyến hữu ích.",
                "B": "Hơn nữa, chiếc điều hòa mà bạn đã chọn rất phổ biến.",
                "C": "Thêm vào đó, họ rất thân thiện, gọn gàng và am hiểu chuyên môn.",
                "D": "Cảm ơn bạn đã ghé thăm phòng trưng bày của nhà thầu chúng tôi."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. backed</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính đã có đầy đủ chủ ngữ và động từ chính (<code>We promise you fair prices and professional work</code>); ngay sau dấu phẩy và chỗ trống là cụm tác nhân bị động <code>by our Keep Cool guarantee</code> (bởi cam kết bảo hành Keep Cool).<br>• <strong>Lý do chọn:</strong> Đây là rút gọn mệnh đề quan hệ dạng bị động (<em>which are backed by our Keep Cool guarantee</em>) bổ nghĩa cho <code>fair prices and professional work</code> → dùng quá khứ phân từ (V3/ed) là <strong>backed</strong> (được bảo đảm/hậu thuẫn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. backs</strong> (động từ chia thì hiện tại đơn số ít — sai vì câu đã có động từ chính)<br>&nbsp;&nbsp;– <strong>C. backing</strong> (hiện tại phân từ V-ing — mang nghĩa chủ động, sai vì có <code>by...</code> chỉ bị động)<br>&nbsp;&nbsp;– <strong>D. back</strong> (động từ nguyên mẫu — sai cấu trúc ngữ pháp).<br><strong>Dịch câu:</strong> <em>Chúng tôi cam kết mức giá hợp lý và chất lượng làm việc chuyên nghiệp, được bảo đảm bởi chính sách bảo hành Keep Cool của chúng tôi.</em>",
              "clues": [
                "We promise you fair prices and professional work",
                "by our Keep Cool guarantee"
              ],
              "optionMeanings": {
                "A": "(V3/ed bị động) được bảo đảm / hậu thuẫn",
                "B": "(động từ chia hiện tại đơn số ít) bảo đảm / hậu thuẫn",
                "C": "(V-ing chủ động) đang bảo đảm / hậu thuẫn",
                "D": "(V0) bảo đảm / hậu thuẫn"
              }
            }
          ],
          "vocab": [
            {
              "w": "peace of mind",
              "pos": "phr",
              "m": "sự an tâm"
            },
            {
              "w": "annual contract",
              "pos": "phr",
              "m": "hợp đồng hằng năm"
            },
            {
              "w": "inspect",
              "pos": "v",
              "m": "kiểm tra, kiểm định"
            },
            {
              "w": "cost-efficient",
              "pos": "adj",
              "m": "tiết kiệm chi phí"
            },
            {
              "w": "highly qualified",
              "pos": "phr",
              "m": "có trình độ chuyên môn cao"
            },
            {
              "w": "stay up-to-date",
              "pos": "phr",
              "m": "luôn cập nhật (kiến thức, kỹ năng mới)"
            },
            {
              "w": "ongoing training",
              "pos": "phr",
              "m": "đào tạo liên tục"
            },
            {
              "w": "free quote",
              "pos": "phr",
              "m": "báo giá miễn phí"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. vary</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau trợ động từ <code>will</code> nên cần động từ nguyên mẫu nội động từ (không có tân ngữ phía sau). Câu trước thông báo tăng giá trên một số sản phẩm chọn lọc (<em>price increase on select energy-efficient products</em>) và câu sau dặn khách liên hệ nhân viên kinh doanh để biết chi tiết (<em>for details</em>).<br>• <strong>Lý do chọn:</strong> Vì mức tăng giá cụ thể cho từng mặt hàng không giống nhau nên khách cần hỏi đại diện bán hàng → chọn <strong>vary</strong> (khác nhau / thay đổi tùy loại).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. agree</strong> (đồng ý — không phù hợp với chủ ngữ <code>Specific product pricing</code>)<br>&nbsp;&nbsp;– <strong>C. wait</strong> (chờ đợi — vô nghĩa với chủ ngữ là giá cả)<br>&nbsp;&nbsp;– <strong>D. decline</strong> (giảm xuống — mâu thuẫn trực tiếp với thông báo <em>price increase</em> ở câu đầu).<br><strong>Dịch câu:</strong> <em>Mức giá cụ thể của từng sản phẩm sẽ khác nhau.</em>",
              "clues": [
                "price increase on select energy-efficient products",
                "for details"
              ],
              "optionMeanings": {
                "A": "(v) đồng ý",
                "B": "(v) khác nhau, thay đổi tùy loại",
                "C": "(v) chờ đợi",
                "D": "(v) giảm xuống"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. received</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>All orders</code> (tất cả đơn hàng), động từ chính của câu đã có sẵn ở phía sau là <code>will follow</code> (sẽ áp dụng theo). Ngay sau chỗ trống không có tân ngữ mà là cụm trạng ngữ thời gian <code>after this date</code>.<br>• <strong>Lý do chọn:</strong> Cần phân từ rút gọn mệnh đề quan hệ bổ nghĩa cho <code>All orders</code>. Vì đơn hàng <em>được tiếp nhận</em> (nghĩa bị động, rút gọn của <em>that are received</em>) → chọn quá khứ phân từ <strong>received</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. receiving</strong> (V-ing chủ động — sai vì đơn hàng không tự tiếp nhận)<br>&nbsp;&nbsp;– <strong>B. having received</strong> (phân từ hoàn thành chủ động — sai nghĩa bị động)<br>&nbsp;&nbsp;– <strong>D. will be received</strong> (động từ chia thì — gây lỗi hai động từ chính trong cùng một mệnh đề đơn).<br><strong>Dịch câu:</strong> <em>Tất cả các đơn hàng được tiếp nhận sau ngày này sẽ áp dụng theo bảng giá mới.</em>",
              "clues": [
                "All orders",
                "will follow",
                "after this date"
              ],
              "optionMeanings": {
                "A": "(V-ing chủ động) đang tiếp nhận",
                "B": "(phân từ hoàn thành chủ động) đã tiếp nhận",
                "C": "(V3/ed bị động) được tiếp nhận",
                "D": "(động từ chia tương lai bị động) sẽ được tiếp nhận"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nhắc tới <code>the new price list</code> (bảng giá mới), và câu liền sau dùng đại từ chỉ định <code>this</code>: <em>Customers will be able to find <strong>this</strong> on our Web site</em> (Khách hàng sẽ có thể tìm thấy <strong>thứ này</strong> trên trang web của chúng tôi). Ngày gửi email là <code>March 6</code>.<br>• <strong>Lý do chọn:</strong> Câu <strong>A</strong> nhắc đích danh <code>The updated price list</code> (bảng giá cập nhật — là đối tượng số ít để <code>this</code> quy chiếu tới và có thể đăng lên trang web), đồng thời chia thì tương lai <em>will be available on March 20</em> hoàn toàn khớp mốc gửi thư ngày 6/3.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>chúng tôi xin lỗi vì sự bất tiện này</em> — <code>this</code> ở câu sau không thể chỉ lời xin lỗi)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>đơn hàng của bạn sẽ được giao sau 17/4</em> — không có đối tượng số ít nào để khách tìm trên trang web)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>chúng tôi tăng giá do chi phí tăng</em> — không liên kết với câu sau về thứ khách có thể tìm thấy trên web).<br><strong>Dịch câu:</strong> <em>Bảng giá cập nhật sẽ có sẵn vào ngày 20 tháng 3.</em>",
              "clues": [
                "the new price list",
                "March 6"
              ],
              "optionMeanings": {
                "A": "Bảng giá cập nhật sẽ có sẵn vào ngày 20 tháng 3.",
                "B": "Chúng tôi xin lỗi vì sự bất tiện này.",
                "C": "Các đơn hàng của bạn sẽ được giao sau ngày 17 tháng 4.",
                "D": "Chúng tôi đang tăng giá do chi phí gia tăng."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. exceptional</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước danh từ <code>service</code> và nối song hành với <code>quality products</code> (<code>quality products and [___] service</code>).<br>• <strong>Lý do chọn:</strong> Cần một tính từ bổ nghĩa cho danh từ <code>service</code> → chọn <strong>exceptional</strong> (xuất sắc, vượt trội), tạo cụm collocation phổ biến <code>exceptional service</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. exceptionally</strong> (trạng từ: một cách xuất sắc — không bổ nghĩa trực tiếp cho danh từ)<br>&nbsp;&nbsp;– <strong>B. exception</strong> (danh từ: ngoại lệ — sai từ loại và nghĩa)<br>&nbsp;&nbsp;– <strong>D. exceptionalism</strong> (danh từ: chủ nghĩa biệt lệ — sai từ loại và nghĩa).<br><strong>Dịch câu:</strong> <em>Chúng tôi sẽ tiếp tục cung cấp những sản phẩm chất lượng và dịch vụ xuất sắc tới các khách hàng thân thiết của mình.</em>",
              "clues": [
                "service",
                "quality products"
              ],
              "optionMeanings": {
                "A": "(adv) một cách xuất sắc",
                "B": "(n) ngoại lệ",
                "C": "(adj) xuất sắc, vượt trội",
                "D": "(n) chủ nghĩa biệt lệ"
              }
            }
          ],
          "vocab": [
            {
              "w": "enact",
              "pos": "v",
              "m": "ban hành, áp dụng"
            },
            {
              "w": "effective",
              "pos": "adj",
              "m": "có hiệu lực (từ ngày)"
            },
            {
              "w": "energy-efficient",
              "pos": "adj",
              "m": "tiết kiệm năng lượng"
            },
            {
              "w": "vary",
              "pos": "v",
              "m": "thay đổi, khác nhau tùy loại"
            },
            {
              "w": "sales representative",
              "pos": "phr",
              "m": "đại diện bán hàng, nhân viên kinh doanh"
            },
            {
              "w": "current",
              "pos": "adj",
              "m": "hiện tại, hiện hành"
            },
            {
              "w": "exceptional",
              "pos": "adj",
              "m": "xuất sắc, vượt trội"
            },
            {
              "w": "valued customer",
              "pos": "phr",
              "m": "khách hàng thân thiết, quý khách hàng"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. customers</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Người gửi là Kenneth Okim (chủ cửa hàng <em>Okim Jewelry</em>), câu trước nói các món trang sức bán rất chạy tại cửa hàng của mình (<em>selling very well in my shop</em>).<br>• <strong>Lý do chọn:</strong> Người mua hàng và yêu thích các thiết kế tại cửa hàng chính là <strong>customers</strong> (khách hàng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. patients</strong> (bệnh nhân — thuộc bối cảnh bệnh viện/phòng khám)<br>&nbsp;&nbsp;– <strong>B. students</strong> (học sinh/sinh viên — thuộc bối cảnh giáo dục)<br>&nbsp;&nbsp;– <strong>D. teammates</strong> (đồng đội — thuộc bối cảnh thể thao/nhóm làm việc).<br><strong>Dịch câu:</strong> <em>Các khách hàng của tôi rất yêu thích những thiết kế đầy màu sắc cũng như chất lượng tay nghề của bạn.</em>",
              "clues": [
                "Okim Jewelry",
                "selling very well in my shop"
              ],
              "optionMeanings": {
                "A": "(n) bệnh nhân",
                "B": "(n) học sinh, sinh viên",
                "C": "(n) khách hàng",
                "D": "(n) đồng đội"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai câu liền trước báo tin vui hàng bán rất chạy vì khách thích thiết kế và tay nghề (<em>love the colourful designs as well as the quality of your workmanship</em>). Đoạn kế tiếp người gửi đề nghị tăng số lượng đặt hàng.<br>• <strong>Lý do chọn:</strong> Câu <strong>D</strong> dùng trạng từ <code>also</code> (cũng) để bổ sung thêm một lý do tích cực nữa giúp sản phẩm hút khách (<em>Mức giá hợp lý cũng khiến các sản phẩm của bạn rất đáng tiền</em>), giữ nguyên mạch văn tích cực của đoạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>nếu bạn cần thêm thời gian, hãy báo tôi</em> — đột ngột, chưa đề cập yêu cầu đặt hàng hay giao hàng nào mới)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>tiếc là tôi không đủ chỗ trên kệ lúc này</em> — mâu thuẫn trực tiếp với đoạn 2 muốn đặt tăng số lượng)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>tôi muốn cho bạn xem vài thiết kế của riêng tôi</em> — lạc đề, đây là thư chủ tiệm đặt mua hàng từ nghệ nhân).<br><strong>Dịch câu:</strong> <em>Mức giá hợp lý cũng khiến các tác phẩm của bạn có giá trị tuyệt vời.</em>",
              "clues": [
                "love the colourful designs as well as the quality of your workmanship"
              ],
              "optionMeanings": {
                "A": "Nếu bạn cần thêm thời gian, xin hãy cho tôi biết.",
                "B": "Tiếc là hiện tại tôi không có đủ không gian trưng bày trên kệ.",
                "C": "Tôi muốn cho bạn xem một vài thiết kế của riêng tôi.",
                "D": "Mức giá hợp lý cũng khiến các tác phẩm của bạn có giá trị tuyệt vời."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. double</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nêu rõ mong muốn tăng số lượng đặt hàng: <em>I would like to <strong>increase</strong> the number of units I order from you</em>. Câu chứa chỗ trống là lời đề nghị cho chuyến hàng tháng 9 (<code>Would you be able to [___] my order...</code>).<br>• <strong>Lý do chọn:</strong> Động từ thể hiện cụ thể hành động tăng số lượng đặt hàng (<code>increase</code>) là <strong>double</strong> (tăng gấp đôi — từ 80 sản phẩm lên 160 sản phẩm).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. include</strong> (bao gồm — sai nghĩa với <code>my order</code>)<br>&nbsp;&nbsp;– <strong>C. repeat</strong> (lặp lại — giữ nguyên số lượng 80 cũ, trái với ý muốn <code>increase</code> ở câu trước)<br>&nbsp;&nbsp;– <strong>D. insure</strong> (mua bảo hiểm — không liên quan tới việc tăng số lượng đặt hàng).<br><strong>Dịch câu:</strong> <em>Bạn có thể tăng gấp đôi đơn đặt hàng của tôi cho chuyến giao hàng tháng 9 không?</em>",
              "clues": [
                "increase"
              ],
              "optionMeanings": {
                "A": "(v) bao gồm",
                "B": "(v) tăng gấp đôi",
                "C": "(v) lặp lại",
                "D": "(v) mua bảo hiểm"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. us</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau ngoại động từ <code>serve</code> và trước từ nhấn mạnh <code>both</code> (<code>serve [___] both very well</code>). Người viết (Kenneth) đang đề xuất thỏa thuận hợp tác độc quyền với người nhận (Jang-Ho).<br>• <strong>Lý do chọn:</strong> Sau ngoại động từ <code>serve</code> cần <strong>đại từ tân ngữ</strong>; xét về nghĩa, thỏa thuận hợp tác mang lại lợi ích cho cả hai bên (người gửi và người nhận) → chọn <strong>us</strong> (chúng ta).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. you</strong> (các bạn — không thể dùng <code>you both</code> vì người nhận chỉ có một người là Jang-Ho)<br>&nbsp;&nbsp;– <strong>C. we</strong> (đại từ chủ ngữ — sai vị trí tân ngữ sau động từ <code>serve</code>)<br>&nbsp;&nbsp;– <strong>D. these</strong> (đại từ chỉ định chỉ vật số nhiều — sai đối tượng).<br><strong>Dịch câu:</strong> <em>Tôi tin rằng tôi có thể tiếp cận khách hàng mục tiêu của bạn tốt nhất và thỏa thuận này sẽ phục vụ rất tốt cho cả hai chúng ta.</em>",
              "clues": [
                "serve",
                "both",
                "Kenneth"
              ],
              "optionMeanings": {
                "A": "(đại từ tân ngữ) chúng ta",
                "B": "(đại từ) bạn / các bạn",
                "C": "(đại từ chủ ngữ) chúng ta",
                "D": "(đại từ chỉ định số nhiều) những cái này"
              }
            }
          ],
          "vocab": [
            {
              "w": "shipment",
              "pos": "n",
              "m": "lô hàng, đợt giao hàng"
            },
            {
              "w": "workmanship",
              "pos": "n",
              "m": "tay nghề, kỹ thuật chế tác"
            },
            {
              "w": "reasonable",
              "pos": "adj",
              "m": "hợp lý (giá cả)"
            },
            {
              "w": "double",
              "pos": "v",
              "m": "tăng gấp đôi"
            },
            {
              "w": "feature",
              "pos": "v",
              "m": "trưng bày nổi bật, giới thiệu"
            },
            {
              "w": "exclusively",
              "pos": "adv",
              "m": "độc quyền, riêng biệt"
            },
            {
              "w": "target audience",
              "pos": "phr",
              "m": "đối tượng khách hàng mục tiêu"
            },
            {
              "w": "agreement",
              "pos": "n",
              "m": "thỏa thuận, hợp đồng"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. change</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau mạo từ <code>a</code> và trước cụm giới từ <code>in the human resources department</code>. Các câu sau thông báo giám đốc nhân sự Florence Shawn nghỉ hưu và Makoto Ichise sẽ lên thay thế.<br>• <strong>Lý do chọn:</strong> Việc thay đổi người đứng đầu phòng ban là một <strong>sự thay đổi (change)</strong> nhân sự → chọn <strong>change</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. difference</strong> (sự khác biệt — dùng khi so sánh hai đối tượng, không dùng để báo tin thay đổi nhân sự)<br>&nbsp;&nbsp;– <strong>B. strategy</strong> (chiến lược — bài không nói về kế hoạch hay chiến lược kinh doanh)<br>&nbsp;&nbsp;– <strong>D. practice</strong> (thông lệ/tập quán — không khớp với sự kiện nghỉ hưu và bổ nhiệm).<br><strong>Dịch câu:</strong> <em>Tôi có một tin muốn chia sẻ về sự thay đổi trong phòng nhân sự.</em>",
              "clues": [
                "in the human resources department"
              ],
              "optionMeanings": {
                "A": "(n) sự khác biệt",
                "B": "(n) chiến lược",
                "C": "(n) sự thay đổi",
                "D": "(n) thông lệ, tập quán"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has been mentoring</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống có mệnh đề mốc thời gian kinh điển <code>since he joined the company five years ago</code> (kể từ khi anh ấy gia nhập công ty cách đây năm năm). Cô Shawn hiện vẫn đang làm việc (ngày cuối là 22/2, trong khi thư gửi ngày 15/2).<br>• <strong>Lý do chọn:</strong> Hành động bắt đầu trong quá khứ (5 năm trước) và kéo dài liên tục đến hiện tại có dấu hiệu <code>since + quá khứ đơn</code> → bắt buộc chia thì <strong>Hiện tại hoàn thành (hoặc Hiện tại hoàn thành tiếp diễn)</strong> → chọn <strong>has been mentoring</strong> (đã và đang hướng dẫn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. mentors</strong> (hiện tại đơn — không đi với <code>since + mốc quá khứ</code>)<br>&nbsp;&nbsp;– <strong>B. is mentoring</strong> (hiện tại tiếp diễn — không đi với <code>since</code>)<br>&nbsp;&nbsp;– <strong>C. will mentor</strong> (tương lai đơn — sai hoàn toàn mốc thời gian quá khứ kéo dài đến hiện tại).<br><strong>Dịch câu:</strong> <em>Cô Shawn đã và đang hướng dẫn anh Ichise kể từ khi anh ấy gia nhập công ty cách đây năm năm.</em>",
              "clues": [
                "since he joined the company five years ago"
              ],
              "optionMeanings": {
                "A": "(động từ chia hiện tại đơn) hướng dẫn",
                "B": "(động từ chia hiện tại tiếp diễn) đang hướng dẫn",
                "C": "(động từ chia tương lai đơn) sẽ hướng dẫn",
                "D": "(động từ chia hiện tại hoàn thành tiếp diễn) đã và đang hướng dẫn"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. last</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa sở hữu cách <code>Ms. Shawn's</code> và danh từ <code>day</code>. Đoạn trên cho biết cô Shawn sắp nghỉ hưu, và câu liền sau thông báo tiệc chia tay nghỉ hưu sẽ tổ chức ngay vào ngày đó (<em>A retirement party will be held for her on that day</em>).<br>• <strong>Lý do chọn:</strong> Ngày tổ chức tiệc nghỉ hưu chính là <strong>ngày làm việc cuối cùng</strong> của cô ấy → chọn <strong>last</strong> (<code>last day</code>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. original</strong> (ban đầu/gốc — sai nghĩa vì cô sắp nghỉ hưu sau gần 20 năm)<br>&nbsp;&nbsp;– <strong>C. flexible</strong> (linh hoạt — không hợp nghĩa với ngày nghỉ hưu cố định 22/2)<br>&nbsp;&nbsp;– <strong>D. alternate</strong> (thay thế/xen kẽ — không hợp ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Ngày làm việc cuối cùng của cô Shawn sẽ là ngày 22 tháng 2.</em>",
              "clues": [
                "Ms. Shawn's",
                "A retirement party will be held for her on that day"
              ],
              "optionMeanings": {
                "A": "(adj) cuối cùng",
                "B": "(adj) ban đầu, gốc",
                "C": "(adj) linh hoạt",
                "D": "(adj) thay thế, xen kẽ"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Email gửi <code>To: All Staff</code> (Toàn thể nhân viên). Câu liền trước thông báo thời gian, địa điểm tổ chức tiệc nghỉ hưu cho cô Shawn (<em>A retirement party will be held for her on that day at 4:00 P.M. in the Terey Lobby</em>).<br>• <strong>Lý do chọn:</strong> Kết thúc thông báo tiệc chia tay là lời mời gọi đồng nghiệp đến tham dự. Câu <strong>B</strong> dùng <code>you can all attend</code> (khớp <code>All Staff</code>) và <code>wish her well</code> (khớp tiệc chia tay nghỉ hưu của cô Shawn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>công ty sẽ sớm tuyển người thay thế</em> — mâu thuẫn với đoạn 2 đã chỉ định Makoto Ichise thay thế)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>cô Shawn là giám đốc nhân sự đầu tiên</em> — lệch mạch lời mời dự tiệc ở cuối thư)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>dự án đầu tiên sẽ là chương trình phát triển nhân tài</em> — lạc đề hoàn toàn, không nhắc tới dự án nào).<br><strong>Dịch câu:</strong> <em>Chúng tôi hy vọng tất cả mọi người đều có thể tham dự để gửi lời chúc tốt đẹp đến cô ấy.</em>",
              "clues": [
                "To: All Staff",
                "A retirement party will be held for her on that day at 4:00 P.M. in the Terey Lobby"
              ],
              "optionMeanings": {
                "A": "Cometti Creative sẽ sớm tuyển người thay thế.",
                "B": "Chúng tôi hy vọng tất cả mọi người đều có thể tham dự để gửi lời chúc tốt đẹp đến cô ấy.",
                "C": "Cô Shawn từng là giám đốc nhân sự đầu tiên tại Cometti Creative.",
                "D": "Dự án đầu tiên sẽ là xây dựng một chương trình phát triển nhân tài."
              }
            }
          ],
          "vocab": [
            {
              "w": "human resources",
              "pos": "phr",
              "m": "nhân sự, phòng nhân sự"
            },
            {
              "w": "retire",
              "pos": "v",
              "m": "nghỉ hưu"
            },
            {
              "w": "senior",
              "pos": "adj",
              "m": "cấp cao, thâm niên"
            },
            {
              "w": "replace",
              "pos": "v",
              "m": "thay thế"
            },
            {
              "w": "mentor",
              "pos": "v",
              "m": "hướng dẫn, cố vấn"
            },
            {
              "w": "hold",
              "pos": "v",
              "m": "tổ chức (sự kiện, buổi tiệc)"
            },
            {
              "w": "attend",
              "pos": "v",
              "m": "tham dự"
            },
            {
              "w": "wish someone well",
              "pos": "phr",
              "m": "chúc ai đó những điều tốt đẹp"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. owner</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong cụm đồng vị ngữ kẹp giữa hai dấu phẩy giải thích chức danh cho tên riêng <code>Manuel Lovitt</code>, đứng ngay trước giới từ <code>of</code> (<code>Manuel Lovitt, [___] of Lovitt Real Estate, ...</code>).<br>• <strong>Lý do chọn:</strong> Cần một danh từ chỉ người/chức danh để giải thích Manuel Lovitt là ai → chọn <strong>owner</strong> (chủ sở hữu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. own</strong> (động từ/tính từ: sở hữu / của riêng — không đứng một mình làm danh từ chỉ người)<br>&nbsp;&nbsp;– <strong>B. owned</strong> (động từ quá khứ/phân từ — nếu dùng bị động phải là <code>owned by</code>, không phải <code>owned of</code>)<br>&nbsp;&nbsp;– <strong>D. owning</strong> (V-ing — không đi với giới từ <code>of</code> theo dạng chức danh đồng vị ngữ).<br><strong>Dịch câu:</strong> <em>Manuel Lovitt, chủ sở hữu của Lovitt Real Estate, đã kinh doanh bất động sản hơn 17 năm.</em>",
              "clues": [
                "Manuel Lovitt"
              ],
              "optionMeanings": {
                "A": "(v/adj) sở hữu / của riêng",
                "B": "(V2/V3) đã sở hữu / được sở hữu",
                "C": "(n) chủ sở hữu",
                "D": "(V-ing) việc sở hữu"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. specialize</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ số nhiều là <code>Mr. Lovitt and his award-winning team</code> (môi giới bất động sản), ngay sau chỗ trống là giới từ <code>in</code> + cụm danh từ <code>homes for families</code> (nhà ở cho các gia đình).<br>• <strong>Lý do chọn:</strong> Cụm động từ cố định rất phổ biến trong TOEIC là <code>specialize in + N/V-ing</code> (chuyên về lĩnh vực nào đó) → chọn <strong>specialize</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. practice</strong> (thực hành/hành nghề — thường là ngoại động từ hoặc đi với nghề như luật/y, không dùng <code>practice in homes</code>)<br>&nbsp;&nbsp;– <strong>C. report</strong> (báo cáo — sai nghĩa với công ty môi giới nhà ở)<br>&nbsp;&nbsp;– <strong>D. purchase</strong> (mua — là ngoại động từ đi thẳng với tân ngữ, không dùng giới từ <code>in</code> và sai nghĩa).<br><strong>Dịch câu:</strong> <em>Ông Lovitt cùng đội ngũ từng đoạt giải thưởng của mình chuyên về nhà ở cho các gia đình tại khu vực Winnipeg, Brandon và Dauphin.</em>",
              "clues": [
                "Mr. Lovitt and his award-winning team",
                "homes for families"
              ],
              "optionMeanings": {
                "A": "(v) thực hành, hành nghề",
                "B": "(v) chuyên về",
                "C": "(v) báo cáo",
                "D": "(v) mua"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước khẳng định sự am hiểu sâu sắc của đội ngũ môi giới: <em>They know about the schools, parks, services, transportation, and activities that enhance family life in the area where you want to reside</em>.<br>• <strong>Lý do chọn:</strong> Câu <strong>B</strong> bắt đầu bằng cụm nối giải thích nguyên nhân <code>That is because...</code> (Đó là bởi vì họ sinh sống ngay tại các cộng đồng mà họ phục vụ), giải thích trực tiếp lý do vì sao họ lại tường tận địa phương đến vậy.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>họ có thể sắp xếp phương tiện đưa đón cho trường tiểu học</em> — sai chức năng của đại lý bất động sản)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>họ sẽ đóng cửa vào mùa hè</em> — mâu thuẫn với câu sau kêu gọi <em>Contact Lovitt Real Estate today</em>)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>do đó họ có thể giúp mọi nhu cầu ngân hàng của bạn</em> — sai chuyên môn và sai quan hệ nhân quả <code>Therefore</code>).<br><strong>Dịch câu:</strong> <em>Đó là bởi vì họ sinh sống ngay tại những cộng đồng mà họ phục vụ.</em>",
              "clues": [
                "They know about the schools, parks, services, transportation, and activities that enhance family life in the area where you want to reside"
              ],
              "optionMeanings": {
                "A": "Họ có thể sắp xếp phương tiện đưa đón cho trường tiểu học tại địa phương của bạn.",
                "B": "Đó là bởi vì họ sinh sống ngay tại những cộng đồng mà họ phục vụ.",
                "C": "Họ sẽ đóng cửa trong mùa hè nhưng sẽ sớm hoạt động trở lại.",
                "D": "Do đó, họ có thể hỗ trợ bạn với mọi nhu cầu ngân hàng của bạn."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. toward</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là cụm <code>guide you</code> (dẫn lối bạn), sau chỗ trống là cụm danh từ chỉ đích đến <code>the home of your dreams</code> (ngôi nhà mơ ước của bạn).<br>• <strong>Lý do chọn:</strong> Cần một giới từ chỉ phương hướng tới mục tiêu theo cấu trúc <code>guide someone toward something</code> (dẫn dắt/hướng ai tới điều gì) → chọn <strong>toward</strong> (hướng tới / tới).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. fixing</strong> (V-ing: sửa chữa — sai cấu trúc và nghĩa sau <code>guide you</code>)<br>&nbsp;&nbsp;– <strong>C. because</strong> (liên từ: bởi vì — cần theo sau bởi một mệnh đề có S + V, không đứng trước cụm danh từ)<br>&nbsp;&nbsp;– <strong>D. along</strong> (giới từ: dọc theo — chỉ dùng với con đường/bờ sông, không dùng <code>guide ... along a home</code>).<br><strong>Dịch câu:</strong> <em>Hãy liên hệ Lovitt Real Estate ngay hôm nay và để đội ngũ dẫn lối bạn tới ngôi nhà mơ ước của mình.</em>",
              "clues": [
                "guide you",
                "the home of your dreams"
              ],
              "optionMeanings": {
                "A": "(giới từ) hướng tới, tới",
                "B": "(V-ing) sửa chữa",
                "C": "(liên từ) bởi vì",
                "D": "(giới từ) dọc theo"
              }
            }
          ],
          "vocab": [
            {
              "w": "award-winning",
              "pos": "adj",
              "m": "từng đoạt giải thưởng"
            },
            {
              "w": "specialize in",
              "pos": "phr",
              "m": "chuyên về"
            },
            {
              "w": "enhance",
              "pos": "v",
              "m": "nâng cao, cải thiện"
            },
            {
              "w": "reside",
              "pos": "v",
              "m": "sinh sống, cư trú"
            },
            {
              "w": "community",
              "pos": "n",
              "m": "cộng đồng, khu dân cư"
            },
            {
              "w": "negotiate",
              "pos": "v",
              "m": "thương lượng, đàm phán"
            },
            {
              "w": "on someone's behalf",
              "pos": "phr",
              "m": "thay mặt cho ai đó"
            },
            {
              "w": "hard-earned",
              "pos": "adj",
              "m": "khó nhọc mới kiếm được"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. presentation</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau cụm <code>This slide</code> và đứng ngay trước động từ chính <code>is</code> → cần một danh từ chính số ít hoàn thiện cụm chủ ngữ.<br>• <strong>Lý do chọn:</strong> Cụm danh từ ghép quen thuộc trong môi trường công sở/giáo dục là <code>slide presentation</code> (bài thuyết trình bằng slide) → chọn <strong>presentation</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. presenting</strong> (V-ing/tính từ — không tạo cụm danh từ chuẩn với <code>This slide</code>)<br>&nbsp;&nbsp;– <strong>B. presents</strong> (động từ chia ngôi 3 số ít hoặc danh từ số nhiều: các món quà — sai từ loại/số ít và sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. presented</strong> (động từ quá khứ/phân từ — không làm danh từ chính).<br><strong>Dịch câu:</strong> <em>Bài thuyết trình dạng slide này là phần thứ ba trong chuỗi tài liệu giáo dục gồm mười hai phần mang tên “Chuẩn bị cho Nghỉ hưu”.</em>",
              "clues": [
                "This slide"
              ],
              "optionMeanings": {
                "A": "(V-ing/adj) đang trình bày / trình chiếu",
                "B": "(v/n) trình bày / các món quà",
                "C": "(n) bài thuyết trình",
                "D": "(V-ed/P2) đã trình bày"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước giới thiệu <em>a twelve-segment educational series called 'Preparing for Retirement'</em>; đoạn 2 tiếp tục nói về phạm vi của nó bằng cụm <em>This series provides...</em>.<br>• <strong>Lý do chọn:</strong> Câu <strong>B</strong> bắt nối mạch trực tiếp bằng chủ ngữ <code>The series</code> (Chuỗi tài liệu này) để nêu mục đích tổng quát của chuỗi bài học về nghỉ hưu (<em>giúp bạn đưa ra các quyết định tài chính sáng suốt</em>), mở đường mượt mà cho lưu ý miễn trừ ở đoạn 2.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>bạn được khuyến khích đến văn phòng để đánh giá danh mục miễn phí</em> — không ăn khớp với dòng mở đầu giới thiệu chuỗi slide)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>vui lòng điền giấy tờ trước cuộc hẹn</em> — đoạn không đề cập cuộc hẹn nào)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>phản hồi của bạn sẽ giúp chúng tôi phục vụ tốt hơn</em> — đây là bài thuyết trình giáo dục, không phải phiếu khảo sát).<br><strong>Dịch câu:</strong> <em>Chuỗi tài liệu này được thiết kế để giúp bạn đưa ra các quyết định tài chính sáng suốt.</em>",
              "clues": [
                "This series provides",
                "The series"
              ],
              "optionMeanings": {
                "A": "Bạn được khuyến khích đến văn phòng của chúng tôi để được đánh giá danh mục đầu tư miễn phí.",
                "B": "Chuỗi tài liệu này được thiết kế để giúp bạn đưa ra các quyết định tài chính sáng suốt.",
                "C": "Vui lòng hoàn tất giấy tờ trước cuộc hẹn của bạn.",
                "D": "Phản hồi của bạn sẽ giúp chúng tôi phục vụ bạn tốt hơn trong tương lai."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. supplemental</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ <code>advice</code> và sau từ hạn định sắc thái <code>only</code> (chỉ). Hai câu liền sau giải thích rõ: <em>It should not replace the guidance of your investment planner. The series has been developed as background material...</em> (không nên thay thế chuyên viên đầu tư, chỉ phát triển làm tài liệu nền).<br>• <strong>Lý do chọn:</strong> Tài liệu chỉ mang tính nền tảng, không thay thế tư vấn chính thức nên đó là lời khuyên <strong>bổ sung / bổ trợ (supplemental)</strong> → chọn <strong>supplemental</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. regional</strong> (thuộc khu vực/địa phương — không liên quan ngữ cảnh đầu tư nghỉ hưu)<br>&nbsp;&nbsp;– <strong>B. expensive</strong> (đắt đỏ — vô nghĩa với ngữ cảnh lời khuyên trong chuỗi slide giáo dục)<br>&nbsp;&nbsp;– <strong>D. playful</strong> (vui tươi/nghịch ngợm — sai hoàn toàn sắc thái nghiêm túc của tài chính).<br><strong>Dịch câu:</strong> <em>Chuỗi tài liệu này chỉ cung cấp lời khuyên mang tính bổ trợ.</em>",
              "clues": [
                "advice",
                "only",
                "It should not replace the guidance of your investment planner. The series has been developed as background material"
              ],
              "optionMeanings": {
                "A": "(adj) thuộc khu vực, địa phương",
                "B": "(adj) đắt đỏ",
                "C": "(adj) mang tính bổ trợ, bổ sung",
                "D": "(adj) vui tươi, nghịch ngợm"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. consulting</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong mệnh đề trạng ngữ thời gian rút gọn chủ ngữ (<code>when [you are] + V-ing</code>), ngay sau là giới từ <code>with</code> + chuyên gia <code>your investment planner</code> (chuyên viên hoạch định đầu tư).<br>• <strong>Lý do chọn:</strong> Cấu trúc chuẩn <code>consult with someone</code> mang nghĩa tham vấn/trao đổi ý kiến với chuyên gia. Ngữ cảnh đặt câu hỏi trọng tâm khi trao đổi với chuyên viên đầu tư hoàn toàn khớp <strong>consulting</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. prescribing</strong> (kê đơn thuốc/quy định — không dùng với <code>with</code> và sai bối cảnh tài chính)<br>&nbsp;&nbsp;– <strong>C. listing</strong> (liệt kê — không đi với <code>with someone</code>)<br>&nbsp;&nbsp;– <strong>D. following</strong> (theo dõi/làm theo — là ngoại động từ đi thẳng tân ngữ, không dùng <code>following with someone</code>).<br><strong>Dịch câu:</strong> <em>Chuỗi tài liệu này được phát triển làm kiến thức nền nhằm giúp bạn đặt những câu hỏi trọng tâm khi tham vấn với chuyên viên hoạch định đầu tư của mình.</em>",
              "clues": [
                "your investment planner"
              ],
              "optionMeanings": {
                "A": "(V-ing) tham vấn, trao đổi ý kiến",
                "B": "(V-ing) kê đơn, quy định",
                "C": "(V-ing) liệt kê",
                "D": "(V-ing) theo dõi, làm theo"
              }
            }
          ],
          "vocab": [
            {
              "w": "distribute",
              "pos": "v",
              "m": "phân bổ, phân phối"
            },
            {
              "w": "segment",
              "pos": "n",
              "m": "phần, đoạn (trong chuỗi bài)"
            },
            {
              "w": "informed",
              "pos": "adj",
              "m": "có đầy đủ thông tin, sáng suốt"
            },
            {
              "w": "supplemental",
              "pos": "adj",
              "m": "bổ sung, phụ thêm"
            },
            {
              "w": "guidance",
              "pos": "n",
              "m": "sự hướng dẫn, lời khuyên chuyên môn"
            },
            {
              "w": "investment planner",
              "pos": "n",
              "m": "chuyên viên hoạch định đầu tư"
            },
            {
              "w": "consult with",
              "pos": "phr",
              "m": "tham vấn, trao đổi với"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Tiêu đề email là <code>Subject: My input</code> (Ý kiến đóng góp của tôi). Câu 1 nhắc tới phần thảo luận hôm qua về những khía cạnh của phòng khám ảnh hưởng đến sứ mệnh; đoạn 2 đưa ra đề xuất cụ thể nên thay đổi đồ ăn trong máy bán hàng tự động sang đồ lành mạnh hơn.<br>• <strong>Lý do chọn:</strong> Câu <strong>C</strong> (<em>Tôi muốn đưa ra một đề xuất về chủ đề này</em>) vừa khớp tiêu đề <code>My input</code>, vừa dùng <code>this topic</code> quy chiếu về cuộc thảo luận ở câu 1, đồng thời dẫn thẳng sang đề xuất ở đoạn 2.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>tôi thấy cuộc họp kéo dài hơn mức cần thiết</em> — phàn nàn lạc đề, không liên quan đến đoạn 2)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>ước gì chúng tôi được báo về cuộc họp sớm hơn</em> — không khớp nội dung góp ý về máy bán hàng)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>tôi rất vinh dự được chủ trì buổi họp tiếp theo</em> — tác giả chỉ gửi bài báo tham khảo, không xin chủ trì họp).<br><strong>Dịch câu:</strong> <em>Tôi muốn đưa ra một đề xuất về chủ đề này.</em>",
              "clues": [
                "Subject: My input"
              ],
              "optionMeanings": {
                "A": "Tôi thấy buổi thảo luận kéo dài hơn mức cần thiết.",
                "B": "Ước gì chúng tôi đã được thông báo về việc đó sớm hơn.",
                "C": "Tôi muốn đưa ra một đề xuất về chủ đề này.",
                "D": "Tôi rất vinh dự nếu được chủ trì một buổi họp tiếp theo."
              }
            },
            {
              "num": 144,
              "type": "Ngữ pháp (Động từ khiếm khuyết theo ngữ cảnh)",
              "options": {
                "A": "will offer",
                "B": "have offered",
                "C": "were offering",
                "D": "should be offering"
              },
              "answer": "D",
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. should be offering</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước nêu thực trạng đối lập hiện tại: <em>Currently, the vending machines... are stocked with sugary and salty products</em> (hiện tại máy bán hàng chứa toàn đồ ngọt và mặn). Cụm mở đầu câu này là <em>As a health care provider</em> (Là một đơn vị chăm sóc sức khỏe).<br>• <strong>Lý do chọn:</strong> Thực tế hiện tại chưa làm được điều này, nên tác giả đang đề xuất nghĩa vụ/điều phòng khám <strong>nên làm</strong> ở hiện tại → chọn cấu trúc động từ khiếm khuyết tiếp diễn <strong>should be offering</strong> (lẽ ra nên đang cung cấp).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. will offer</strong> (tương lai đơn — mang tính khẳng định chắc chắn sẽ làm, sai vì tác giả chỉ mới đang đề xuất lên Dr. Paulwell)<br>&nbsp;&nbsp;– <strong>B. have offered</strong> (hiện tại hoàn thành — trái sự thật hiện tại là đang bán đồ ngọt và khoai tây chiên)<br>&nbsp;&nbsp;– <strong>C. were offering</strong> (quá khứ tiếp diễn — sai thì và không đúng thực tế).<br><strong>Dịch câu:</strong> <em>Là một đơn vị chăm sóc sức khỏe, chúng ta nên cung cấp các loại đồ uống và đồ ăn nhẹ thể hiện cam kết đối với sức khỏe lành mạnh.</em>",
              "clues": [
                "Currently, the vending machines",
                "are stocked with sugary and salty products",
                "As a health care provider"
              ],
              "optionMeanings": {
                "A": "(tương lai đơn) sẽ cung cấp",
                "B": "(hiện tại hoàn thành) đã cung cấp",
                "C": "(quá khứ tiếp diễn) đã đang cung cấp",
                "D": "(khiếm khuyết tiếp diễn) nên cung cấp"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. After all</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, trước dấu phẩy. Câu trước đề xuất phòng khám nên bán đồ ăn thức uống lành mạnh; câu này nhắc lại một chân lý hiển nhiên củng cố lập luận đó (<em>sứ mệnh của chúng ta tập trung vào sức khỏe tốt</em>).<br>• <strong>Lý do chọn:</strong> Cần cụm từ nối dẫn ra lý do cốt lõi/hiển nhiên để bảo vệ quan điểm vừa nêu → chọn <strong>After all</strong> (Xét cho cùng / Sau tất cả).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. By the way</strong> (Nhân tiện — dùng để chuyển sang chuyện ngoài lề, sai vì câu này là lý lẽ cốt lõi)<br>&nbsp;&nbsp;– <strong>C. In the meantime</strong> (Trong lúc đó — chỉ hai việc diễn ra song song về thời gian, sai ngữ cảnh)<br>&nbsp;&nbsp;– <strong>D. On the other hand</strong> (Mặt khác — chỉ sự tương phản, sai logic vì hai câu hoàn toàn thuận chiều).<br><strong>Dịch câu:</strong> <em>Xét cho cùng, sứ mệnh của chúng ta tập trung vào sức khỏe tốt.</em>",
              "clues": [
                "beverages and snacks that show our commitment to wellness.",
                "our mission is focused on good health."
              ],
              "optionMeanings": {
                "A": "Xét cho cùng, sau tất cả",
                "B": "Nhân tiện",
                "C": "Trong lúc đó",
                "D": "Mặt khác"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. useful</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <code>find + O + adj</code> (thấy cái gì như thế nào), trong đó <code>it</code> thay cho <code>an article</code> (bài báo đính kèm). Câu liền sau bổ trợ: <em>It details some easy and cost-effective changes we could consider</em> (bài báo nêu chi tiết các thay đổi đơn giản, tiết kiệm chi phí để cân nhắc).<br>• <strong>Lý do chọn:</strong> Cụm diễn đạt quen thuộc khi gửi tài liệu tham khảo là <code>I hope you find it useful</code> (Tôi hy vọng bạn thấy nó hữu ích) → chọn <strong>useful</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. eventful</strong> (nhiều sự kiện đáng nhớ — chỉ dùng cho khoảng thời gian/chuyến đi, không dùng cho bài báo)<br>&nbsp;&nbsp;– <strong>C. profitable</strong> (sinh lời/có lãi — dùng cho dự án, hoạt động kinh doanh chứ không phải một bài báo đọc tham khảo)<br>&nbsp;&nbsp;– <strong>D. comfortable</strong> (thoải mái — không dùng để đánh giá giá trị thông tin của bài báo).<br><strong>Dịch câu:</strong> <em>Tôi hy vọng bác sĩ sẽ thấy bài báo này hữu ích.</em>",
              "clues": [
                "an article",
                "It details some easy and cost-effective changes we could consider"
              ],
              "optionMeanings": {
                "A": "(adj) hữu ích",
                "B": "(adj) nhiều sự kiện đáng nhớ",
                "C": "(adj) sinh lời, có lãi",
                "D": "(adj) thoải mái"
              }
            }
          ],
          "vocab": [
            {
              "w": "in response to",
              "pos": "phr",
              "m": "để phản hồi, đáp lại"
            },
            {
              "w": "vending machine",
              "pos": "n",
              "m": "máy bán hàng tự động"
            },
            {
              "w": "be stocked with",
              "pos": "phr",
              "m": "được chất đầy, có sẵn hàng"
            },
            {
              "w": "beverage",
              "pos": "n",
              "m": "đồ uống, thức uống"
            },
            {
              "w": "commitment",
              "pos": "n",
              "m": "sự cam kết, tận tâm"
            },
            {
              "w": "wellness",
              "pos": "n",
              "m": "sức khỏe toàn diện, thể trạng tốt"
            },
            {
              "w": "cost-effective",
              "pos": "adj",
              "m": "hiệu quả về chi phí, tiết kiệm"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. trends</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau mạo từ + tính từ so sánh nhất <code>the latest</code> và trước cụm <code>in the world of fashion</code>. Câu sau tiếp tục giải thích D-Zine Pop chia sẻ <em>what apparel and clothing accessories are popular right now</em> (trang phục và phụ kiện đang thịnh hành hiện nay).<br>• <strong>Lý do chọn:</strong> Kết hợp từ (collocation) kinh điển <code>the latest trends</code> (những xu hướng mới nhất) khớp hoàn toàn với ngữ cảnh thời trang đang thịnh hành.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. controversies</code> (n: các cuộc tranh cãi) — không phù hợp thông điệp giới thiệu tạp chí thời trang<br>&nbsp;&nbsp;– <code>B. consumers</code> (n: người tiêu dùng) — không kết hợp tự nhiên với <em>the latest</em> trong ngữ cảnh này<br>&nbsp;&nbsp;– <code>D. versions</code> (n: các phiên bản) — thường dùng cho phần mềm, tài liệu hay sản phẩm công nghệ hơn là thời trang nói chung.<br><strong>Dịch câu:</strong> <em>D-Zine Pop là nguồn thông tin của bạn về những xu hướng mới nhất trong thế giới thời trang.</em>",
              "clues": [
                "the latest",
                "in the world of fashion",
                "what apparel and clothing accessories are popular right now"
              ],
              "optionMeanings": {
                "A": "(n) các cuộc tranh cãi",
                "B": "(n) người tiêu dùng",
                "C": "(n) những xu hướng",
                "D": "(n) các phiên bản"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has evolved</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là cả mệnh đề danh ngữ <code>What started as a social media experiment</code> (số ít), tiếp nối bằng giới từ <code>into a content platform with subscribers in seventeen countries worldwide</code>. Mốc khởi đầu ở quá khứ (<em>started</em>) dẫn tới kết quả hiện tại (<em>a content platform...</em>).<br>• <strong>Lý do chọn:</strong> Mệnh đề danh ngữ làm chủ ngữ luôn đi với động từ chia số ít; hành động bắt đầu trong quá khứ và đã phát triển thành kết quả kéo dài tới hiện tại nên chia thì Hiện tại hoàn thành <code>has evolved</code> (<code>evolve into</code> = phát triển thành).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. evolving</code> (V-ing) — thiếu trợ động từ nên không làm động từ chính chia thì<br>&nbsp;&nbsp;– <code>B. evolution</code> (n: sự phát triển) — sai từ loại vì câu đang thiếu động từ chính<br>&nbsp;&nbsp;– <code>C. will be evolving</code> (tương lai tiếp diễn) — sai thì vì nền tảng nội dung và người đăng ký tại 17 nước đã là thực tế ở hiện tại.<br><strong>Dịch câu:</strong> <em>Thứ khởi đầu là một thử nghiệm trên mạng xã hội đã phát triển thành một nền tảng nội dung với người đăng ký tại mười bảy quốc gia trên toàn thế giới.</em>",
              "clues": [
                "What started as a social media experiment",
                "into a content platform with subscribers in seventeen countries worldwide"
              ],
              "optionMeanings": {
                "A": "(V-ing) đang phát triển",
                "B": "(n) sự phát triển, tiến hóa",
                "C": "(tương lai tiếp diễn) sẽ đang phát triển",
                "D": "(hiện tại hoàn thành) đã phát triển"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. continued</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa sở hữu cách <code>Subscribers'</code> và danh từ chính <code>access</code> (<code>Subscribers' ___ access to content</code>), trong câu nói về điều kiện để duy trì quyền truy cập nội dung sau khi điều khoản dịch vụ được cập nhật.<br>• <strong>Lý do chọn:</strong> Cần một tính từ đứng trước bổ nghĩa cho danh từ <code>access</code>. Quá khứ phân từ dùng như tính từ <code>continued</code> (liên tục, tiếp diễn không gián đoạn) tạo cụm chuẩn <code>continued access</code> (quyền truy cập liên tục).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. continue</code> (v nguyên mẫu: tiếp tục) — sai từ loại<br>&nbsp;&nbsp;– <code>C. continuation</code> (n: sự tiếp diễn) — không đứng trước danh từ <em>access</em> để bổ nghĩa trong ngữ cảnh này<br>&nbsp;&nbsp;– <code>D. continues</code> (v chia ngôi 3 số ít) — sai từ loại vì động từ chính của mệnh đề đã là <code>is</code>.<br><strong>Dịch câu:</strong> <em>Quyền truy cập nội dung liên tục của người đăng ký phụ thuộc vào việc đồng ý với các điều khoản này; do đó, chúng tôi khuyến khích bạn xem xét và chấp thuận chúng tại dzinepop.com/privacy.</em>",
              "clues": [
                "Subscribers'",
                "access to content",
                "access"
              ],
              "optionMeanings": {
                "A": "(v) tiếp tục",
                "B": "(adj) liên tục, tiếp diễn",
                "C": "(n) sự tiếp diễn",
                "D": "(v chia ngôi 3 số ít) tiếp tục"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước đưa ra lời kêu gọi liên hệ bộ phận chăm sóc khách hàng: <em>\"Contact our customer service team at support@dzinepop.com if you have any questions.\"</em> Chỗ trống nằm ở câu kết đoạn.<br>• <strong>Lý do chọn:</strong> Phương án <strong>A</strong> (<em>Representatives are available 24 hours a day to assist you</em>) liên kết trực tiếp với <code>our customer service team</code> bằng từ tham chiếu đồng trường nghĩa <code>Representatives</code> (các nhân viên đại diện) và bổ sung khung giờ hỗ trợ khách hàng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B</code> (<em>Các thay đổi trong chính sách quyền riêng tư không còn hiệu lực</em>) — mâu thuẫn hoàn toàn với câu trước đó yêu cầu người dùng chấp thuận điều khoản cập nhật<br>&nbsp;&nbsp;– <code>C</code> (<em>Nội dung mới có thể truy cập qua ứng dụng điện thoại và máy tính</em>) — lạc mạch với câu mời liên hệ CSKH ngay trước đó<br>&nbsp;&nbsp;– <code>D</code> (<em>Chúng tôi không còn ưu đãi giảm giá khi gia hạn gói đăng ký</em>) — đưa thông tin khuyến mãi hoàn toàn không liên quan đến đoạn văn.<br><strong>Dịch câu:</strong> <em>Các nhân viên đại diện luôn sẵn sàng 24 giờ mỗi ngày để hỗ trợ bạn.</em>",
              "clues": [
                "Contact our customer service team at support@dzinepop.com if you have any questions."
              ],
              "optionMeanings": {
                "A": "Các nhân viên đại diện luôn sẵn sàng 24 giờ mỗi ngày để hỗ trợ bạn.",
                "B": "Những thay đổi đối với chính sách quyền riêng tư người dùng của chúng tôi không còn hiệu lực.",
                "C": "Nội dung mới có thể truy cập thông qua các ứng dụng trên điện thoại và máy tính.",
                "D": "Chúng tôi không còn áp dụng mức giá ưu đãi nếu bạn gia hạn gói đăng ký."
              }
            }
          ],
          "vocab": [
            {
              "w": "evolve into",
              "pos": "phr",
              "m": "phát triển thành, chuyển mình thành"
            },
            {
              "w": "subscriber",
              "pos": "n",
              "m": "người đăng ký theo dõi"
            },
            {
              "w": "apparel",
              "pos": "n",
              "m": "trang phục, quần áo"
            },
            {
              "w": "periodic",
              "pos": "adj",
              "m": "định kỳ, theo chu kỳ"
            },
            {
              "w": "terms of service",
              "pos": "phr",
              "m": "điều khoản dịch vụ"
            },
            {
              "w": "contingent upon",
              "pos": "phr",
              "m": "tùy thuộc vào, có điều kiện là"
            },
            {
              "w": "consent to",
              "pos": "phr",
              "m": "đồng ý, chấp thuận"
            },
            {
              "w": "representative",
              "pos": "n",
              "m": "nhân viên đại diện (chăm sóc khách hàng)"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Bài viết là quảng cáo dịch vụ sửa chữa điện thoại (<em>Phone Tune-Up</em>). Chỗ trống nằm giữa hai câu hỏi tu từ liệt kê lỗi điện thoại: trước là <em>\"Is your smartphone screen scratched or cracked?\"</em> và sau là <em>\"Do your apps freeze or crash?\"</em>.<br>• <strong>Lý do chọn:</strong> Phương án <strong>B</strong> (<em>Does it take all day for your battery to recharge?</em>) giữ đúng cấu trúc câu hỏi song song và nêu thêm một lỗi phần cứng phổ biến của điện thoại (pin sạc quá lâu), dẫn dắt mượt sang câu <em>\"The experts at Phone Tune-Up can help!\"</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Máy in của bạn có cần nạp mực thường xuyên không?</em>) — sai thiết bị (máy in, không phải điện thoại)<br>&nbsp;&nbsp;– <code>C</code> (<em>Bạn có muốn làm một khảo sát ngắn không?</em>) — lệch mục đích quảng cáo sửa lỗi thiết bị<br>&nbsp;&nbsp;– <code>D</code> (<em>Bạn có đang trả quá nhiều cho gói cước dữ liệu không?</em>) — nói về gói cước nhà mạng, không phải sự cố kỹ thuật điện thoại mà cửa hàng sửa chữa giải quyết.<br><strong>Dịch câu:</strong> <em>Pin của bạn có mất cả ngày để sạc lại không?</em>",
              "clues": [
                "The experts at Phone Tune-Up can help!",
                "Is your smartphone screen scratched or cracked?",
                "Do your apps freeze or crash?"
              ],
              "optionMeanings": {
                "A": "Máy in của bạn có cần nạp mực thường xuyên không?",
                "B": "Pin của bạn có mất cả ngày để sạc lại không?",
                "C": "Bạn có muốn hoàn thành một bản khảo sát ngắn không?",
                "D": "Bạn có đang phải trả quá nhiều cho gói cước dữ liệu của mình không?"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. repair</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>to</code> chỉ mục đích trong câu <code>We use nothing but the best quality parts to ___ your mobile phone</code>. Câu tiếp theo nhấn mạnh tiết kiệm chi phí so với việc thay điện thoại mới (<em>replacing your phone with a new one</em>).<br>• <strong>Lý do chọn:</strong> Dùng linh kiện chất lượng tốt nhất là để <strong>sửa chữa</strong> điện thoại, nên động từ nguyên mẫu <code>repair</code> (sửa chữa) phù hợp tuyệt đối về cả ngữ pháp lẫn nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. remove</code> (v: gỡ bỏ, loại bỏ) — không thể dùng linh kiện để \"loại bỏ điện thoại\"<br>&nbsp;&nbsp;– <code>B. borrow</code> (v: mượn) — vô nghĩa trong bối cảnh cửa hàng sửa chữa<br>&nbsp;&nbsp;– <code>C. examine</code> (v: kiểm tra) — việc kiểm tra không cần đến <em>the best quality parts</em> (linh kiện chất lượng tốt nhất).<br><strong>Dịch câu:</strong> <em>Chúng tôi chỉ sử dụng những linh kiện chất lượng tốt nhất để sửa chữa điện thoại di động của bạn.</em>",
              "clues": [
                "We use nothing but the best quality parts to",
                "your mobile phone",
                "replacing your phone with a new one"
              ],
              "optionMeanings": {
                "A": "(v) gỡ bỏ, loại bỏ",
                "B": "(v) mượn",
                "C": "(v) kiểm tra",
                "D": "(v) sửa chữa"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. done</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>When we are ___</code>, theo sau là mệnh đề kết quả <code>you will think your old phone is brand new</code> (bạn sẽ tưởng chiếc điện thoại cũ của mình như mới tinh).<br>• <strong>Lý do chọn:</strong> Cấu trúc thông dụng <code>be done</code> mang nghĩa \"đã làm xong / hoàn tất\" (ở đây là hoàn tất việc sửa điện thoại), tạo quan hệ thời gian logic với kết quả ở vế sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. trained</code> (adj/V3/ed: được đào tạo) — câu trước đã nói kỹ thuật viên có chứng chỉ sẵn rồi, không khớp vế sau<br>&nbsp;&nbsp;– <code>B. available</code> (adj: sẵn sàng/rảnh rỗi) — việc cửa hàng rảnh không làm điện thoại cũ trông như mới<br>&nbsp;&nbsp;– <code>D. dismissed</code> (adj/V3/ed: bị sa thải/cho giải tán) — hoàn toàn sai ngữ cảnh.<br><strong>Dịch câu:</strong> <em>Khi chúng tôi hoàn tất, bạn sẽ tưởng như chiếc điện thoại cũ của mình mới tinh vậy.</em>",
              "clues": [
                "When we are",
                "you will think your old phone is brand new"
              ],
              "optionMeanings": {
                "A": "(adj/P2) được đào tạo",
                "B": "(adj) sẵn sàng, rảnh rỗi",
                "C": "(adj) hoàn tất, làm xong",
                "D": "(adj/P2) bị sa thải, cho giải tán"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. if</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là mệnh đề đầy đủ <code>Same-day service is often available</code> (dịch vụ lấy ngay trong ngày thường có sẵn) và sau chỗ trống là một mệnh đề đầy đủ khác <code>needed parts are in stock</code> (linh kiện cần thiết có sẵn trong kho).<br>• <strong>Lý do chọn:</strong> Để nối hai mệnh đề hoàn chỉnh theo quan hệ điều kiện – kết quả, ta cần liên từ phụ thuộc chỉ điều kiện <code>if</code> (nếu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. whose</code> (đại từ quan hệ sở hữu: của ai/cái gì) — sai cấu trúc vì trước đó là tính từ <em>available</em>, không phải danh từ chỉ sở hữu<br>&nbsp;&nbsp;– <code>B. must</code> (động từ khiếm khuyết: phải) — không thể đứng giữa để nối hai mệnh đề<br>&nbsp;&nbsp;– <code>D. of</code> (giới từ: của) — giới từ chỉ đi với cụm danh từ/V-ing, không đi trước một mệnh đề đầy đủ.<br><strong>Dịch câu:</strong> <em>Dịch vụ lấy ngay trong ngày thường sẵn có nếu các linh kiện cần thiết còn trong kho.</em>",
              "clues": [
                "Same-day service is often available",
                "needed parts are in stock"
              ],
              "optionMeanings": {
                "A": "(đại từ quan hệ sở hữu) của ai / của cái gì",
                "B": "(động từ khiếm khuyết) phải",
                "C": "(liên từ) nếu",
                "D": "(giới từ) của"
              }
            }
          ],
          "vocab": [
            {
              "w": "scratched",
              "pos": "adj",
              "m": "bị trầy xước"
            },
            {
              "w": "recharge",
              "pos": "v",
              "m": "sạc lại (pin)"
            },
            {
              "w": "certified technician",
              "pos": "n",
              "m": "kỹ thuật viên có chứng chỉ"
            },
            {
              "w": "expense",
              "pos": "n",
              "m": "chi phí, khoản tốn kém"
            },
            {
              "w": "make an appointment",
              "pos": "phr",
              "m": "đặt lịch hẹn"
            },
            {
              "w": "same-day service",
              "pos": "n",
              "m": "dịch vụ hoàn thành trong ngày"
            },
            {
              "w": "in stock",
              "pos": "phr",
              "m": "có sẵn trong kho"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. location</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau cụm <code>opening a branch ___</code> và trước cụm giới từ chỉ nơi chốn <code>in San Jose in October</code>.<br>• <strong>Lý do chọn:</strong> Sau mạo từ <code>a</code> và danh từ bổ nghĩa <code>branch</code> (chi nhánh), cần một danh từ đếm được số ít làm danh từ trung tâm để tạo cụm danh từ ghép chuẩn trong tiếng Anh thương mại: <code>a branch location</code> (một địa điểm/cơ sở chi nhánh).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. locate</code> (v nguyên mẫu: định vị/đặt tại) — sai từ loại sau <em>a branch</em><br>&nbsp;&nbsp;– <code>C. to locate</code> (to-V) — không đứng sau <em>a branch</em> khi đã có nghĩa mở địa điểm chi nhánh<br>&nbsp;&nbsp;– <code>D. locating</code> (V-ing) — không tạo thành cụm danh từ hợp nghĩa với <em>a branch</em>.<br><strong>Dịch câu:</strong> <em>Chuỗi siêu thị có trụ sở tại Sacramento, Hsing Market, hôm nay thông báo sẽ khai trương một địa điểm chi nhánh tại San Jose vào tháng 10.</em>",
              "clues": [
                "opening a branch",
                "in San Jose in October"
              ],
              "optionMeanings": {
                "A": "(n) địa điểm, cơ sở",
                "B": "(v) định vị, đặt tại",
                "C": "(to-V) để định vị, đặt tại",
                "D": "(V-ing) việc định vị, đặt tại"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. finally</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa <code>to</code> và động từ nguyên mẫu <code>open</code> trong phát biểu của CEO (<em>We are very excited to ___ open a store in San Jose</em>). Kết hợp với câu 141 ngay sau (<em>đã để mắt tới thành phố này từ lâu</em>) và câu kế tiếp (<em>khi tòa nhà Watson trống, chúng tôi chớp ngay cơ hội</em>).<br>• <strong>Lý do chọn:</strong> Trạng từ <code>finally</code> (cuối cùng cũng) diễn tả cảm giác hào hứng đạt được điều mong đợi từ lâu, khớp hoàn toàn với mạch ý của cả đoạn trích dẫn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. instead</code> (adv: thay vào đó) — không có lựa chọn thay thế nào được nhắc trước đó<br>&nbsp;&nbsp;– <code>C. likewise</code> (adv: tương tự như vậy) — không có sự so sánh tương đồng với một hành động khác<br>&nbsp;&nbsp;– <code>D. suddenly</code> (adv: đột ngột) — mâu thuẫn với việc công ty đã theo dõi thành phố này suốt một thời gian dài.<br><strong>Dịch câu:</strong> <em>Giám đốc điều hành Hsing Market, bà Alice Tran, cho biết: “Chúng tôi rất hào hứng khi cuối cùng cũng mở được một cửa hàng tại San Jose.”</em>",
              "clues": [
                "We are very excited to",
                "open a store in San Jose"
              ],
              "optionMeanings": {
                "A": "(adv) cuối cùng cũng",
                "B": "(adv) thay vào đó",
                "C": "(adv) tương tự như vậy",
                "D": "(adv) đột ngột"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước là lời CEO bày tỏ sự hào hứng khi cuối cùng cũng mở cửa hàng ở San Jose; câu liền sau giải thích hành động nhanh chóng: <em>\"When the Watson building became available, we jumped on the opportunity to move in.\"</em><br>• <strong>Lý do chọn:</strong> Phương án <strong>C</strong> (<em>We have had our eyes on the city for quite some time</em>) dùng cụm tham chiếu <code>the city</code> (= San Jose) và giải thích hợp lý lý do vì sao họ lập tức chớp cơ hội thuê tòa nhà Watson ngay khi nó trống.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Cửa hàng có nhiều thực phẩm tươi sống và chế biến sẵn</em>) — cắt ngang mạch kể về quá trình tìm mặt bằng tại San Jose<br>&nbsp;&nbsp;– <code>B</code> (<em>Chúng tôi hy vọng bạn sẽ tham dự lễ khai trương</em>) — quá sớm để kết lời mời trước khi nói về tòa nhà Watson<br>&nbsp;&nbsp;– <code>D</code> (<em>Trụ sở chính công ty sẽ sớm được cải tạo</em>) — lạc đề vì trụ sở ở Sacramento, còn đoạn này đang nói về chi nhánh San Jose.<br><strong>Dịch câu:</strong> <em>Chúng tôi đã để mắt tới thành phố này suốt một thời gian khá dài.</em>",
              "clues": [
                "When the Watson building became available, we jumped on the opportunity to move in."
              ],
              "optionMeanings": {
                "A": "Cửa hàng cung cấp đa dạng các loại thực phẩm tươi sống và chế biến sẵn.",
                "B": "Chúng tôi hy vọng bạn sẽ có thể tham gia cùng chúng tôi tại lễ khai trương.",
                "C": "Chúng tôi đã để mắt tới thành phố này suốt một thời gian khá dài.",
                "D": "Trụ sở chính của công ty chúng tôi sẽ sớm được cải tạo."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. work</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước nêu chính sách tuyển nhân sự địa phương: <em>\"Hsing Market prides itself on hiring applicants from the local community.\"</em> Câu chứa chỗ trống nói về nơi cư trú của 75% nhân viên (<em>all employees live within two miles of the store where they ___</em>).<br>• <strong>Lý do chọn:</strong> Chủ ngữ <code>they</code> thay cho <code>all employees</code> (toàn bộ nhân viên), nên mệnh đề quan hệ <code>the store where they work</code> (cửa hàng nơi họ làm việc) minh họa trực tiếp cho chính sách tuyển dụng người địa phương.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. save</code> (v: tiết kiệm/lưu giữ) — không khớp ngữ cảnh vị trí làm việc của nhân viên<br>&nbsp;&nbsp;– <code>C. shop</code> (v: mua sắm) — sai vai trò vì câu đang nói về nhân viên được tuyển dụng, không phải khách mua hàng<br>&nbsp;&nbsp;– <code>D. register</code> (v: đăng ký) — không phù hợp nghĩa câu.<br><strong>Dịch câu:</strong> <em>Khoảng 75 phần trăm tổng số nhân viên sống trong phạm vi hai dặm tính từ cửa hàng nơi họ làm việc.</em>",
              "clues": [
                "Hsing Market prides itself on hiring applicants from the local community.",
                "all employees live within two miles of the store where they"
              ],
              "optionMeanings": {
                "A": "(v) tiết kiệm, lưu giữ",
                "B": "(v) làm việc",
                "C": "(v) mua sắm",
                "D": "(v) đăng ký"
              }
            }
          ],
          "vocab": [
            {
              "w": "branch location",
              "pos": "n",
              "m": "địa điểm chi nhánh"
            },
            {
              "w": "occupy",
              "pos": "v",
              "m": "chiếm giữ, thuê sử dụng (mặt bằng)"
            },
            {
              "w": "house",
              "pos": "v",
              "m": "là nơi đặt, chứa (cơ sở, cửa hàng)"
            },
            {
              "w": "have one's eyes on",
              "pos": "phr",
              "m": "để mắt tới, nhắm tới"
            },
            {
              "w": "jump on the opportunity",
              "pos": "phr",
              "m": "nắm bắt ngay cơ hội"
            },
            {
              "w": "pride oneself on",
              "pos": "phr",
              "m": "tự hào về"
            },
            {
              "w": "applicant",
              "pos": "n",
              "m": "ứng viên, người nộp đơn"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. range</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong cụm <code>expanded the ___ of fabrics available on the market</code>. Các câu sau giới thiệu việc công ty tạo ra loại sợi mới thân thiện môi trường (Leafi Cloth) làm lựa chọn thay thế cho vải bông truyền thống.<br>• <strong>Lý do chọn:</strong> Collocation chuẩn trong kinh doanh <code>expand the range of + N</code> (mở rộng danh mục / chủng loại sản phẩm), khớp hoàn toàn với việc đưa thêm một loại vải mới ra thị trường.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. expense</code> (n: chi phí) — không dùng <em>expand the expense</em> và không ăn khớp với nội dung bài<br>&nbsp;&nbsp;– <code>C. strength</code> (n: độ bền/sức mạnh) — động từ <em>expand</em> (mở rộng) không đi với <em>strength of fabrics</em><br>&nbsp;&nbsp;– <code>D. appearance</code> (n: vẻ bề ngoài/diện mạo) — không hợp nghĩa khi đi với <em>expand</em>.<br><strong>Dịch câu:</strong> <em>Tropick Textiles gần đây đã mở rộng chủng loại vải hiện có trên thị trường.</em>",
              "clues": [
                "expanded the",
                "of fabrics available on the market",
                "Leafi Cloth"
              ],
              "optionMeanings": {
                "A": "(n) chủng loại, danh mục",
                "B": "(n) chi phí",
                "C": "(n) độ bền, sức mạnh",
                "D": "(n) vẻ bề ngoài, diện mạo"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. has developed</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ của mệnh đề chính là danh từ số ít <code>the company</code>, theo sau chỗ trống là tân ngữ trực tiếp <code>a new fiber</code>. Câu trước dùng <em>recently expanded</em> và câu sau mô tả quy trình tạo ra Leafi Cloth ở hiện tại đơn.<br>• <strong>Lý do chọn:</strong> Cần động từ chính chia số ít, thể chủ động (vì có tân ngữ <code>a new fiber</code>) và diễn tả thành tựu mới hoàn thành có kết quả ở hiện tại → chọn Hiện tại hoàn thành <code>has developed</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. are developed</code> (bị động, số nhiều) — sai cả hòa hợp chủ-vị lẫn thể chủ động/bị động<br>&nbsp;&nbsp;– <code>C. will develop</code> (tương lai đơn) — mâu thuẫn với câu trước (<em>recently expanded</em>) và câu sau cho thấy sản phẩm đã được tạo ra<br>&nbsp;&nbsp;– <code>D. to develop</code> (to-V) — không thể làm động từ chính chia thì của câu.<br><strong>Dịch câu:</strong> <em>Trong nỗ lực giới thiệu các lựa chọn thay thế thân thiện với môi trường cho bông và các loại sợi truyền thống khác, công ty đã phát triển một loại sợi mới làm từ các nguyên liệu thường bị bỏ đi.</em>",
              "clues": [
                "the company",
                "a new fiber",
                "recently expanded"
              ],
              "optionMeanings": {
                "A": "(bị động hiện tại đơn) được phát triển",
                "B": "(hiện tại hoàn thành) đã phát triển",
                "C": "(tương lai đơn) sẽ phát triển",
                "D": "(to-V) để phát triển"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. once</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là mệnh đề đầy đủ <code>The plants' leaves are ordinarily disposed of</code> và sau chỗ trống là mệnh đề đầy đủ <code>the fruit is harvested</code>.<br>• <strong>Lý do chọn:</strong> Để nối hai mệnh đề hoàn chỉnh mà không có dấu câu tách biệt, bắt buộc phải dùng liên từ. <code>once</code> là liên từ chỉ thời gian (= <em>as soon as / after</em>: ngay khi / sau khi), diễn tả đúng trình tự: thu hoạch trái xong thì lá bị vứt bỏ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. now</code> (adv: bây giờ) — là trạng từ, không thể nối hai mệnh đề nếu thiếu <em>that</em> (<code>now that</code>)<br>&nbsp;&nbsp;– <code>B. thus</code> (adv: do đó) — là trạng từ nối, không phải liên từ và cũng sai quan hệ nguyên nhân-kết quả<br>&nbsp;&nbsp;– <code>C. even</code> (adv: thậm chí) — là trạng từ, không nối được hai mệnh đề.<br><strong>Dịch câu:</strong> <em>Lá của các loại cây này thường bị vứt bỏ ngay sau khi trái cây được thu hoạch.</em>",
              "clues": [
                "The plants' leaves are ordinarily disposed of",
                "the fruit is harvested"
              ],
              "optionMeanings": {
                "A": "(adv) bây giờ",
                "B": "(adv) do đó, vì vậy",
                "C": "(adv) thậm chí",
                "D": "(liên từ) ngay khi, sau khi"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước mô tả kết quả quy trình sản xuất: biến lá cây bị bỏ đi thành vật liệu hữu ích (<em>converting them instead into usable material</em>), đồng thời đầu bài nêu mục tiêu tìm vật liệu thay thế cho bông (<em>alternatives to cotton</em>).<br>• <strong>Lý do chọn:</strong> Phương án <strong>A</strong> (<em>The resulting durable fabric is a suitable substitute for cotton cloth</em>) nối trực tiếp cụm <code>usable material</code> → <code>The resulting durable fabric</code> (loại vải bền chắc thu được) và khép lại trọn vẹn mục tiêu thay thế vải bông nêu ở đầu đoạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B</code> (<em>Các thắc mắc về Leafi Cloth đã được chuyển tới bộ phận bán hàng</em>) — dùng thì quá khứ đơn <em>were directed</em> và lệch mạch với đoạn giới thiệu đặc tính vật liệu<br>&nbsp;&nbsp;– <code>C</code> (<em>Tropick Textiles sẽ kỷ niệm 100 năm thành lập năm nay</em>) — thông tin ngoài lề về lịch sử công ty<br>&nbsp;&nbsp;– <code>D</code> (<em>Chi phí sản xuất gần đây tăng lên</em>) — lệch chủ đề và mang sắc thái tiêu cực không phù hợp trang giới thiệu sản phẩm.<br><strong>Dịch câu:</strong> <em>Loại vải bền chắc thu được là vật liệu thay thế phù hợp cho vải bông.</em>",
              "clues": [
                "converting them instead into usable material",
                "alternatives to cotton"
              ],
              "optionMeanings": {
                "A": "Loại vải bền chắc thu được là vật liệu thay thế phù hợp cho vải bông.",
                "B": "Các thắc mắc liên quan đến Leafi Cloth đã được chuyển tới bộ phận bán hàng.",
                "C": "Tropick Textiles sẽ kỷ niệm 100 năm thành lập vào năm nay.",
                "D": "Chi phí sản xuất của Tropick Textiles gần đây đang tăng lên."
              }
            }
          ],
          "vocab": [
            {
              "w": "environmentally friendly",
              "pos": "adj",
              "m": "thân thiện với môi trường"
            },
            {
              "w": "alternative",
              "pos": "n",
              "m": "sự thay thế, lựa chọn thay thế"
            },
            {
              "w": "discard",
              "pos": "v",
              "m": "vứt bỏ, loại bỏ"
            },
            {
              "w": "dispose of",
              "pos": "phr",
              "m": "xử lý, thải bỏ"
            },
            {
              "w": "landfill",
              "pos": "n",
              "m": "bãi chôn lấp rác"
            },
            {
              "w": "convert into",
              "pos": "phr",
              "m": "chuyển hóa thành, biến đổi thành"
            },
            {
              "w": "durable",
              "pos": "adj",
              "m": "bền bỉ, lâu hỏng"
            },
            {
              "w": "substitute",
              "pos": "n",
              "m": "vật thay thế, sản phẩm thay thế"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. hiring</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước cho biết Ohale Foods đang tìm cách lấp đầy gần 100 vị trí trống (<em>seeking to fill almost 100 open positions</em>), nối bằng cụm nhân quả <code>For that reason</code> (Vì lý do đó) tới <code>holding a ___ event</code>.<br>• <strong>Lý do chọn:</strong> Cụm danh từ cố định trong nhân sự <code>a hiring event</code> (một sự kiện tuyển dụng) ăn khớp tuyệt đối với mục đích tuyển 100 nhân viên và yêu cầu mang theo sơ yếu lý lịch ở đoạn sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. manufacturing</code> (n/adj: sản xuất) — Ohale Foods là chuỗi siêu thị đang tuyển nhân sự, không phải tổ chức sự kiện sản xuất<br>&nbsp;&nbsp;– <code>C. political</code> (adj: chính trị) — hoàn toàn sai chủ đề<br>&nbsp;&nbsp;– <code>D. sporting</code> (adj: thể thao) — không liên quan đến việc tuyển dụng.<br><strong>Dịch câu:</strong> <em>Vì lý do đó, công ty sẽ tổ chức một sự kiện tuyển dụng vào ngày 20 tháng 10.</em>",
              "clues": [
                "seeking to fill almost 100 open positions",
                "For that reason",
                "holding a",
                "event"
              ],
              "optionMeanings": {
                "A": "(n/adj) sản xuất",
                "B": "(n/adj) tuyển dụng",
                "C": "(adj) thuộc chính trị",
                "D": "(adj) thuộc thể thao"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Additionally</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước thông báo cơ hội việc làm có mặt tại toàn bộ 14 cửa hàng hiện có (<em>all fourteen of Ohale's current stores</em>). Câu chứa chỗ trống tiếp tục nêu việc tuyển nhân viên cho một địa điểm khác là cơ sở Westside mới (<em>its new Westside location</em>).<br>• <strong>Lý do chọn:</strong> Hai câu mang quan hệ bổ sung thông tin song song (tuyển cho 14 cửa hàng cũ + thêm chi nhánh mới), nên chọn trạng từ liên kết bổ sung ý <code>Additionally</code> (Ngoài ra / Thêm vào đó).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. If not</code> (Nếu không thì) — diễn tả điều kiện phủ định, sai mạch logic<br>&nbsp;&nbsp;– <code>B. After all</code> (Suy cho cùng / Dù sao đi nữa) — dùng để giải thích lý do biện minh, không phù hợp liệt kê thêm địa điểm<br>&nbsp;&nbsp;– <code>D. For example</code> (Ví dụ như) — chi nhánh Westside mới chưa mở không phải là ví dụ thuộc 14 cửa hàng hiện tại.<br><strong>Dịch câu:</strong> <em>Ngoài ra, Ohale cũng đang tìm kiếm nhân viên cho cơ sở Westside mới, hiện vẫn đang được xây dựng.</em>",
              "clues": [
                "all fourteen of Ohale's current stores",
                "its new Westside location"
              ],
              "optionMeanings": {
                "A": "Nếu không thì",
                "B": "Suy cho cùng, dù sao đi nữa",
                "C": "Ngoài ra, thêm vào đó",
                "D": "Ví dụ như"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nhắc tới cơ sở Westside mới đang trong quá trình thi công (<em>its new Westside location, which is still under construction</em>), trong bản tin đề ngày 8 tháng 10.<br>• <strong>Lý do chọn:</strong> Phương án <strong>A</strong> (<em>Its grand opening is scheduled for mid-November</em>) sử dụng tính từ sở hữu <code>Its</code> quy chiếu chính xác về <code>its new Westside location</code> và cung cấp mốc thời gian khai trương ngay sau thông tin đang xây dựng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B</code> (<em>Hầu hết ứng viên đều đã có kinh nghiệm trước đó</em>) — dùng thì quá khứ trong khi ngày hội tuyển dụng (20/10) còn chưa diễn ra<br>&nbsp;&nbsp;– <code>C</code> (<em>Việc bổ nhiệm Linda Okumu làm CEO gây bất ngờ cho giới phân tích</em>) — lạc đề sang nhân sự cấp cao<br>&nbsp;&nbsp;– <code>D</code> (<em>Các đối thủ địa phương không thể cạnh tranh mức giá</em>) — chuyển sang chuyện giá bán, không ăn nhập với tin tuyển dụng.<br><strong>Dịch câu:</strong> <em>Lễ khai trương của cơ sở này dự kiến diễn ra vào giữa tháng 11.</em>",
              "clues": [
                "its new Westside location, which is still under construction"
              ],
              "optionMeanings": {
                "A": "Lễ khai trương của cơ sở này dự kiến diễn ra vào giữa tháng 11.",
                "B": "Hầu hết các ứng viên đều đã có kinh nghiệm trước đó.",
                "C": "Việc bổ nhiệm bà Linda Okumu làm Giám đốc điều hành đã gây bất ngờ cho giới phân tích.",
                "D": "Các đối thủ địa phương không thể sánh kịp mức giá của cơ sở này."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. are attending</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong mệnh đề quan hệ <code>Those who ___ the event</code> (chủ ngữ số nhiều <code>Those</code>). Bản tin ra ngày 8/10 và sự kiện tuyển dụng diễn ra vào ngày 20/10 (sắp tới trong tương lai gần).<br>• <strong>Lý do chọn:</strong> Mệnh đề quan hệ bắt đầu bằng đại từ <code>who</code> cần một động từ chia thì hòa hợp chủ ngữ số nhiều; dùng thì Hiện tại tiếp diễn <code>are attending</code> để diễn tả kế hoạch/dự định tham dự một sự kiện sắp diễn ra.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. attending</code> (V-ing) — thiếu trợ động từ nên không tạo được động từ chia thì sau <em>who</em><br>&nbsp;&nbsp;– <code>B. to attend</code> (to-V) — sai cấu trúc sau đại từ quan hệ <em>who</em><br>&nbsp;&nbsp;– <code>C. attended</code> (quá khứ đơn) — sai thì vì sự kiện ngày 20/10 chưa xảy ra.<br><strong>Dịch câu:</strong> <em>Những người sẽ tham dự sự kiện nên mang theo bản sao sơ yếu lý lịch tới phòng Grand Ballroom thuộc Khách sạn Palace Suites từ 10 giờ sáng đến 7 giờ tối.</em>",
              "clues": [
                "Those who",
                "the event"
              ],
              "optionMeanings": {
                "A": "(V-ing) tham dự",
                "B": "(to-V) để tham dự",
                "C": "(quá khứ đơn) đã tham dự",
                "D": "(hiện tại tiếp diễn) sẽ tham dự"
              }
            }
          ],
          "vocab": [
            {
              "w": "open position",
              "pos": "n",
              "m": "vị trí đang tuyển dụng"
            },
            {
              "w": "hiring event",
              "pos": "n",
              "m": "sự kiện tuyển dụng"
            },
            {
              "w": "additionally",
              "pos": "adv",
              "m": "ngoài ra, thêm vào đó"
            },
            {
              "w": "under construction",
              "pos": "phr",
              "m": "đang được thi công, xây dựng"
            },
            {
              "w": "grand opening",
              "pos": "n",
              "m": "lễ khai trương"
            },
            {
              "w": "be scheduled for",
              "pos": "phr",
              "m": "được lên lịch vào (thời điểm)"
            },
            {
              "w": "résumé",
              "pos": "n",
              "m": "sơ yếu lý lịch, CV"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. recommend</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Văn bản là hướng dẫn sử dụng sản phẩm gửi người mua (<em>Thank you for your purchase...</em>). Chỗ trống nằm giữa chủ ngữ <code>we</code> (nhà sản xuất) và cụm danh động từ <code>priming the filter before the first use</code>.<br>• <strong>Lý do chọn:</strong> Động từ <code>recommend</code> (khuyên / khuyến nghị) đi với cấu trúc chuẩn <code>recommend + V-ing</code> ở thì hiện tại đơn, phù hợp giọng văn hướng dẫn sử dụng của nhà sản xuất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. tried</code> (v quá khứ: đã thử) — sai cả thì lẫn ngữ nghĩa vì nhà sản xuất đang hướng dẫn khách hàng<br>&nbsp;&nbsp;– <code>C. consider</code> (v: cân nhắc) — sai logic vì chính khách hàng cần thực hiện, không phải nhà sản xuất \"đang cân nhắc\"<br>&nbsp;&nbsp;– <code>D. started</code> (v quá khứ: đã bắt đầu) — sai thì và vô nghĩa trong tài liệu hướng dẫn.<br><strong>Dịch câu:</strong> <em>Để cải thiện hiệu quả của Bình Lọc Nước Ajaz, chúng tôi khuyên bạn nên tráng mồi lõi lọc trước lần sử dụng đầu tiên.</em>",
              "clues": [
                "Thank you for your purchase",
                "priming the filter before the first use"
              ],
              "optionMeanings": {
                "A": "(v quá khứ) đã thử",
                "B": "(v) khuyên, khuyến nghị",
                "C": "(v) cân nhắc",
                "D": "(v quá khứ) đã bắt đầu"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước khuyên người dùng tráng mồi lõi lọc (<em>priming the filter before the first use</em>), còn câu liền sau bắt đầu bằng trạng từ trình tự <code>Then</code>: <em>\"Then screw the filter clockwise into the lid...\"</em> (Sau đó vặn lõi lọc...).<br>• <strong>Lý do chọn:</strong> Phương án <strong>C</strong> (<em>To do this, run cool tap water through the filter for three minutes</em>) bắt đầu bằng cụm tham chiếu <code>To do this</code> (= để tráng mồi lõi lọc), cung cấp hướng dẫn cụ thể cho bước đầu tiên trước bước <em>Then</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Hệ thống lọc sẽ được thiết kế lại trong năm tới</em>) — thông tin nội bộ tương lai, không hướng dẫn cách dùng bình hiện tại<br>&nbsp;&nbsp;– <code>B</code> (<em>Lượng nước tiêu thụ có thể giảm bằng cách chạy máy rửa bát ít hơn</em>) — lạc đề sang máy rửa bát<br>&nbsp;&nbsp;– <code>D</code> (<em>Luôn có 150 lít nước trong bể chứa chính</em>) — sai vật thể (bình lọc nước gia đình không phải bể chứa 150 lít).<br><strong>Dịch câu:</strong> <em>Để làm điều này, hãy xả nước máy mát chảy qua lõi lọc trong ba phút.</em>",
              "clues": [
                "priming the filter before the first use",
                "Then screw the filter clockwise into the lid"
              ],
              "optionMeanings": {
                "A": "Hệ thống lọc của chúng tôi sẽ được thiết kế lại trong năm tới.",
                "B": "Lượng nước sử dụng có thể được giảm bớt bằng cách chạy máy rửa bát ít thường xuyên hơn.",
                "C": "Để làm điều này, hãy xả nước máy mát chảy qua lõi lọc trong ba phút.",
                "D": "Luôn có 150 lít nước trong bể chứa chính tại mọi thời điểm."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. tightly</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng cuối câu bổ nghĩa cho động từ <code>fits</code> trong hướng dẫn lắp lõi lọc: <code>screw the filter clockwise into the lid of the pitcher until it fits ___</code>.<br>• <strong>Lý do chọn:</strong> Collocation tự nhiên khi lắp ráp/vặn khớp chi tiết là <code>fit tightly</code> (khớp chặt / vừa khít), đảm bảo nước không bị rò rỉ quanh lõi lọc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. extremely</code> (adv: cực kỳ) — là trạng từ chỉ mức độ, dùng trước tính từ/trạng từ chứ không đứng sau động từ <em>fit</em><br>&nbsp;&nbsp;– <code>B. highly</code> (adv: ở mức cao/rất) — tương tự, không bổ nghĩa cho <em>fit</em><br>&nbsp;&nbsp;– <code>D. steadily</code> (adv: đều đặn, ổn định) — dùng cho tốc độ hay xu hướng tăng giảm, không dùng để mô tả độ khít khi vặn nắp.<br><strong>Dịch câu:</strong> <em>Sau đó vặn lõi lọc theo chiều kim đồng hồ vào nắp bình cho đến khi khớp chặt.</em>",
              "clues": [
                "screw the filter clockwise into the lid of the pitcher until it fits"
              ],
              "optionMeanings": {
                "A": "(adv) cực kỳ",
                "B": "(adv) ở mức cao, rất",
                "C": "(adv) chặt chẽ, vừa khít",
                "D": "(adv) đều đặn, ổn định"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. diminished</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trong mệnh đề danh ngữ <code>that ___ water flow is a signal...</code>, động từ chính đã là <code>is</code> nên chỗ trống phải là tính từ bổ nghĩa cho cụm danh từ <code>water flow</code> (dòng nước chảy). Vế sau giải thích đây là dấu hiệu lõi lọc đang bị tắc (<em>becoming clogged</em>).<br>• <strong>Lý do chọn:</strong> Quá khứ phân từ đóng vai trò tính từ <code>diminished</code> (bị giảm sút / chảy yếu đi) tạo cụm <code>diminished water flow</code> (dòng nước chảy yếu đi), khớp hoàn toàn với hiện tượng lõi lọc bị tắc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. diminishes</code> (v chia ngôi 3 số ít) — sai từ loại vì mệnh đề đã có động từ chính <code>is</code><br>&nbsp;&nbsp;– <code>C. diminish</code> (v nguyên mẫu: làm giảm) — sai từ loại<br>&nbsp;&nbsp;– <code>D. diminishable</code> (adj: có thể bị giảm bớt) — sai sắc thái nghĩa vì dấu hiệu tắc lõi là dòng nước <em>đã bị yếu đi</em> chứ không phải \"có khả năng bị giảm\".<br><strong>Dịch câu:</strong> <em>Trong quá trình sử dụng bình, hãy nhớ rằng dòng nước chảy yếu đi là dấu hiệu cho thấy lõi lọc đang bị tắc và sẽ sớm cần thay thế.</em>",
              "clues": [
                "that",
                "water flow is a signal",
                "becoming clogged"
              ],
              "optionMeanings": {
                "A": "(adj/P2) bị giảm sút, yếu đi",
                "B": "(v chia ngôi 3 số ít) làm giảm",
                "C": "(v) làm giảm",
                "D": "(adj) có thể bị giảm bớt"
              }
            }
          ],
          "vocab": [
            {
              "w": "effectiveness",
              "pos": "n",
              "m": "tính hiệu quả"
            },
            {
              "w": "prime",
              "pos": "v",
              "m": "kích hoạt, xả mồi (lõi lọc trước khi dùng)"
            },
            {
              "w": "tap water",
              "pos": "n",
              "m": "nước máy"
            },
            {
              "w": "screw",
              "pos": "v",
              "m": "vặn, xoáy chặt"
            },
            {
              "w": "clockwise",
              "pos": "adv",
              "m": "theo chiều kim đồng hồ"
            },
            {
              "w": "diminished",
              "pos": "adj",
              "m": "bị suy giảm, yếu đi"
            },
            {
              "w": "clogged",
              "pos": "adj",
              "m": "bị tắc nghẽn"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. condition</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chính sách đổi trả hàng của Abney Home Products khẳng định: <code>we guarantee the ___ of all the products in our catalog</code> (chúng tôi đảm bảo ... của tất cả sản phẩm trong danh mục).<br>• <strong>Lý do chọn:</strong> Danh từ <code>condition</code> (tình trạng / trạng thái nguyên vẹn) kết hợp tự nhiên với <code>guarantee the condition of products</code>, thể hiện cam kết sản phẩm đến tay khách trong tình trạng tốt nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. object</code> (n: đồ vật/mục tiêu) — không hợp nghĩa khi đi với <em>of all the products</em><br>&nbsp;&nbsp;– <code>C. explanation</code> (n: lời giải thích) — nhà bán lẻ không \"bảo đảm lời giải thích của sản phẩm\"<br>&nbsp;&nbsp;– <code>D. preview</code> (n: bản xem trước) — vô nghĩa trong cam kết chất lượng hàng hóa.<br><strong>Dịch câu:</strong> <em>Abney Home Products cam kết cung cấp dịch vụ xuất sắc và chúng tôi đảm bảo tình trạng của tất cả sản phẩm trong danh mục của mình.</em>",
              "clues": [
                "we guarantee the",
                "of all the products in our catalog"
              ],
              "optionMeanings": {
                "A": "(n) tình trạng, trạng thái",
                "B": "(n) đồ vật, mục tiêu",
                "C": "(n) lời giải thích",
                "D": "(n) bản xem trước"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. will ask</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước đặt ra tình huống điều kiện giả định trong tương lai: <em>\"If you are not satisfied with a purchase, call our customer service line... to request a return authorization code.\"</em> Câu chứa chỗ trống mô tả điều xảy ra tiếp theo khi khách gọi điện.<br>• <strong>Lý do chọn:</strong> Trong văn bản quy trình/chính sách nối tiếp câu điều kiện loại 1 (<em>If..., call...</em>), ta dùng thì Tương lai đơn <code>will ask</code> để diễn tả thao tác nhân viên hỗ trợ <em>sẽ</em> thực hiện khi nhận cuộc gọi.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. asked</code> (quá khứ đơn) — sai thì vì đây là quy trình chung chưa diễn ra<br>&nbsp;&nbsp;– <code>B. is asking</code> (hiện tại tiếp diễn) — diễn tả hành động đang xảy ra ngay lúc nói, không phù hợp văn bản chính sách<br>&nbsp;&nbsp;– <code>C. has asked</code> (hiện tại hoàn thành) — sai thì vì khách hàng chưa hề gọi điện.<br><strong>Dịch câu:</strong> <em>Nhân viên hỗ trợ sẽ hỏi quý khách số hóa đơn trên tờ phiếu kèm trong kiện hàng.</em>",
              "clues": [
                "If you are not satisfied with a purchase, call our customer service line",
                "you for the invoice number"
              ],
              "optionMeanings": {
                "A": "(quá khứ đơn) đã hỏi",
                "B": "(hiện tại tiếp diễn) đang hỏi",
                "C": "(hiện tại hoàn thành) đã hỏi",
                "D": "(tương lai đơn) sẽ hỏi"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai câu trước hướng dẫn khách gọi điện xin mã ủy quyền trả hàng (<em>return authorization code</em>) và cung cấp số hóa đơn; câu liền sau lưu ý về cước bưu điện khi gửi trả hàng (<em>postage on merchandise returns</em>).<br>• <strong>Lý do chọn:</strong> Phương án <strong>C</strong> (<em>When you send back the product, be sure to include the authorization code</em>) kết nối hoàn hảo hai ý: nhắc lại chính xác <code>the authorization code</code> ở trước và mở sang bước gửi trả hàng (<code>send back the product</code>) để nối với chuyện cước bưu điện ở câu sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Nhân viên của chúng tôi được đào tạo phần mềm và giỏi giải quyết vấn đề</em>) — chuyển hướng sang khen năng lực nhân viên, đứt mạch hướng dẫn trả hàng<br>&nbsp;&nbsp;– <code>B</code> (<em>Để hủy giao đồ nội thất, hãy gọi trong 24 giờ sau khi đặt</em>) — sai tình huống (hủy giao hàng trước khi nhận, không phải đổi trả hàng đã mua)<br>&nbsp;&nbsp;– <code>D</code> (<em>Danh mục có các mục đồ bếp, đèn, thiết bị gia dụng...</em>) — lạc đề sang quảng cáo danh mục sản phẩm.<br><strong>Dịch câu:</strong> <em>Khi gửi trả sản phẩm, hãy nhớ đính kèm mã ủy quyền.</em>",
              "clues": [
                "return authorization code",
                "postage on merchandise returns"
              ],
              "optionMeanings": {
                "A": "Nhân viên của chúng tôi được đào tạo về phần mềm và thành thạo trong việc giải quyết vấn đề.",
                "B": "Để hủy lịch giao đồ nội thất, vui lòng gọi trong vòng 24 giờ sau khi đặt hàng.",
                "C": "Khi gửi trả sản phẩm, hãy nhớ đính kèm mã ủy quyền.",
                "D": "Danh mục sản phẩm có các mục đồ bếp, đèn chiếu sáng, thiết bị gia dụng và nhiều mặt hàng khác."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. responsible</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau động từ liên kết phủ định <code>is not</code> và trước giới từ <code>for</code> trong câu <code>Abney Home Products is not ___ for postage on merchandise returns</code>.<br>• <strong>Lý do chọn:</strong> Cấu trúc tính từ + giới từ kinh điển trong TOEIC: <code>be responsible for + N/V-ing</code> (chịu trách nhiệm về việc gì) → chọn tính từ <code>responsible</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. responsibly</code> (adv: một cách có trách nhiệm) — không đứng sau <em>be</em> để đi với <em>for</em><br>&nbsp;&nbsp;– <code>C. responsibility</code> (n: trách nhiệm) — không thể nói công ty \"không phải là trách nhiệm\"<br>&nbsp;&nbsp;– <code>D. responsibleness</code> (n hiếm dùng: tính có trách nhiệm) — sai từ loại.<br><strong>Dịch câu:</strong> <em>Xin lưu ý rằng Abney Home Products không chịu trách nhiệm về cước phí bưu điện cho hàng hóa gửi trả.</em>",
              "clues": [
                "Abney Home Products is not",
                "for postage on merchandise returns"
              ],
              "optionMeanings": {
                "A": "(adv) một cách có trách nhiệm",
                "B": "(adj) chịu trách nhiệm",
                "C": "(n) trách nhiệm",
                "D": "(n) tính có trách nhiệm"
              }
            }
          ],
          "vocab": [
            {
              "w": "merchandise",
              "pos": "n",
              "m": "hàng hóa, sản phẩm"
            },
            {
              "w": "guarantee",
              "pos": "v",
              "m": "đảm bảo, cam kết"
            },
            {
              "w": "catalog",
              "pos": "n",
              "m": "danh mục sản phẩm"
            },
            {
              "w": "authorization code",
              "pos": "n",
              "m": "mã xác nhận, mã cho phép (trả hàng)"
            },
            {
              "w": "invoice number",
              "pos": "n",
              "m": "số hóa đơn"
            },
            {
              "w": "package insert",
              "pos": "n",
              "m": "tờ thông tin kèm trong gói hàng"
            },
            {
              "w": "postage",
              "pos": "n",
              "m": "cước phí bưu điện"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. However</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước khẳng định đội ngũ kỹ thuật <em>đã cài đặt</em> các phần mềm mới nhằm giảm rủi ro (<em>already have installed new programs... to reduce risk</em>). Câu sau lại nhấn mạnh toàn bộ nhân viên vẫn cần hiểu cách chương trình vận hành và cách xử lý sự cố (<em>we all need to understand...</em>).<br>• <strong>Lý do chọn:</strong> Hai vế thể hiện quan hệ đối lập/bổ sung giới hạn (hệ thống kỹ thuật đã có, <em>tuy nhiên</em> yếu tố con người vẫn cần thiết) → chọn trạng từ chỉ sự tương phản <code>However</code> (Tuy nhiên).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. If so</code> (Nếu vậy thì) — chỉ điều kiện dựa trên giả thiết, trong khi câu trước là sự thật đã xảy ra<br>&nbsp;&nbsp;– <code>C. Otherwise</code> (Nếu không thì) — nêu hậu quả nếu không làm điều ở câu trước, không hợp nghĩa<br>&nbsp;&nbsp;– <code>D. In that case</code> (Trong trường hợp đó) — dùng sau một giả định hoặc tình huống điều kiện, sai mạch logic.<br><strong>Dịch câu:</strong> <em>Tuy nhiên, tất cả chúng ta vẫn cần hiểu cách các chương trình đó hoạt động và phải làm gì khi sự cố phát sinh.</em>",
              "clues": [
                "already have installed new programs",
                "to reduce risk",
                "we all need to understand"
              ],
              "optionMeanings": {
                "A": "Nếu vậy thì",
                "B": "Tuy nhiên",
                "C": "Nếu không thì",
                "D": "Trong trường hợp đó"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. everyone</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống làm tân ngữ trực tiếp cho ngoại động từ <code>accommodate</code> (<code>To accommodate ___, several workshops will be conducted throughout the upcoming week</code>). Thông báo được gửi cho toàn thể nhân viên (<code>To: All Employees</code>).<br>• <strong>Lý do chọn:</strong> Đại từ bất định <code>everyone</code> (tất cả mọi người) làm tân ngữ hợp ngữ pháp và khớp hoàn toàn mục đích tổ chức nhiều khung giờ tập huấn để toàn bộ nhân viên đều tham gia được.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. itself</code> (đại từ phản thân: chính nó) — không có danh từ vật số ít tương ứng làm chủ ngữ (chủ ngữ mệnh đề chính là <em>several workshops</em> số nhiều)<br>&nbsp;&nbsp;– <code>B. his</code> (tính từ sở hữu/đại từ sở hữu: của anh ấy) — không có danh từ đi sau và không nhắc đến nhân vật nam cụ thể nào<br>&nbsp;&nbsp;– <code>C. whose</code> (đại từ quan hệ sở hữu) — sai hoàn toàn chức năng ngữ pháp.<br><strong>Dịch câu:</strong> <em>Để đáp ứng lịch trình của tất cả mọi người, nhiều buổi hội thảo sẽ được tổ chức trong suốt tuần tới.</em>",
              "clues": [
                "accommodate",
                "To: All Employees"
              ],
              "optionMeanings": {
                "A": "(đại từ phản thân) chính nó",
                "B": "(sở hữu) của anh ấy",
                "C": "(đại từ quan hệ sở hữu) của ai / của cái gì",
                "D": "(đại từ bất định) tất cả mọi người"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. sessions</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm <code>any one of these ___</code> có từ chỉ định số nhiều <code>these</code>, quy chiếu trực tiếp về <code>several workshops</code> (nhiều buổi hội thảo tập huấn) vừa được nhắc ở câu liền trước.<br>• <strong>Lý do chọn:</strong> Trong bối cảnh đào tạo nội bộ, <code>sessions</code> (các buổi tập huấn/buổi học) là danh từ thay thế tự nhiên và chuẩn xác nhất cho <code>workshops</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. positions</code> (n: các vị trí công việc) — sai ngữ cảnh vì đây là tập huấn an toàn, không phải tuyển dụng<br>&nbsp;&nbsp;– <code>C. conferences</code> (n: các hội nghị quy mô lớn) — không tương đồng với các buổi <em>workshops</em> nội bộ trong tuần<br>&nbsp;&nbsp;– <code>D. competitions</code> (n: các cuộc thi) — hoàn toàn sai nghĩa.<br><strong>Dịch câu:</strong> <em>Bạn có thể đăng ký bất kỳ buổi tập huấn nào trong số này trên trang mạng nội bộ của công ty.</em>",
              "clues": [
                "any one of these",
                "several workshops"
              ],
              "optionMeanings": {
                "A": "(n) các buổi tập huấn, phiên họp",
                "B": "(n) các vị trí công việc",
                "C": "(n) các hội nghị",
                "D": "(n) các cuộc thi"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đoạn 2 vừa hướng dẫn cách bấm link đăng ký trên mạng nội bộ; câu liền sau chỗ trống nêu quy định cho trường hợp ngoại lệ: <em>\"If you are unable to take part in any of the scheduled workshops for any reason, you must inform your supervisor.\"</em><br>• <strong>Lý do chọn:</strong> Phương án <strong>C</strong> (<em>Please make every effort to sign up</em>) đóng vai trò lời kêu gọi đăng ký tham gia, tạo bước chuyển cực kỳ tự nhiên sang câu điều kiện ngoại lệ nếu không thể tham dự.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Các cuộc tấn công mạng đang gia tăng</em>) — lặp lại ý bối cảnh của đoạn 1, không nối với quy định báo cáo cấp trên ở đoạn cuối<br>&nbsp;&nbsp;– <code>B</code> (<em>Khóa đào tạo được tổ chức mỗi mùa hè</em>) — mâu thuẫn trực tiếp với ngày gửi thông báo <code>Date: November 12</code> (tháng 11)<br>&nbsp;&nbsp;– <code>D</code> (<em>Chương trình năm ngoái đã bị hủy</em>) — thông tin thừa, không liên kết với yêu cầu bắt buộc ở câu sau.<br><strong>Dịch câu:</strong> <em>Vui lòng cố gắng hết sức để đăng ký tham gia.</em>",
              "clues": [
                "If you are unable to take part in any of the scheduled workshops for any reason, you must inform your supervisor."
              ],
              "optionMeanings": {
                "A": "Các cuộc tấn công mạng đang gia tăng.",
                "B": "Khóa đào tạo được tổ chức vào mỗi mùa hè.",
                "C": "Vui lòng cố gắng hết sức để đăng ký tham gia.",
                "D": "Chương trình năm ngoái đã bị hủy bỏ."
              }
            }
          ],
          "vocab": [
            {
              "w": "safety measure",
              "pos": "n",
              "m": "biện pháp an toàn"
            },
            {
              "w": "scam",
              "pos": "n",
              "m": "chiêu trò lừa đảo"
            },
            {
              "w": "cyberattack",
              "pos": "n",
              "m": "cuộc tấn công mạng"
            },
            {
              "w": "arise",
              "pos": "v",
              "m": "nảy sinh, phát sinh"
            },
            {
              "w": "accommodate",
              "pos": "v",
              "m": "đáp ứng, sắp xếp phù hợp cho"
            },
            {
              "w": "conduct",
              "pos": "v",
              "m": "tổ chức, tiến hành (hội thảo)"
            },
            {
              "w": "intranet",
              "pos": "n",
              "m": "mạng nội bộ"
            },
            {
              "w": "supervisor",
              "pos": "n",
              "m": "người giám sát, quản lý trực tiếp"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. or</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đầu câu xuất hiện liên từ <code>Whether</code> nối hai lựa chọn song song là <code>acoustic guitar</code> (guitar thùng) và <code>electric</code> (guitar điện).<br>• <strong>Lý do chọn:</strong> Cặp liên từ tương quan cố định <code>Whether A or B</code> (Dù là A hay B) bắt buộc đi với <code>or</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. is</code> (động từ to-be) — sai cấu trúc vì mệnh đề <em>you play...</em> đã có động từ chính <code>play</code><br>&nbsp;&nbsp;– <code>C. likely</code> (adj/adv: có khả năng) — không có chức năng liên từ nối A và B<br>&nbsp;&nbsp;– <code>D. from</code> (giới từ: từ) — sai cấu trúc tương quan với <em>Whether</em>.<br><strong>Dịch câu:</strong> <em>Dù bạn chơi guitar thùng hay guitar điện, việc học cùng giáo viên của Estella Guitar là cách tốt nhất để nâng cao năng lực của bạn.</em>",
              "clues": [
                "Whether",
                "acoustic guitar",
                "electric"
              ],
              "optionMeanings": {
                "A": "là / thì (động từ to-be)",
                "B": "hoặc / hay (liên từ tương quan whether ... or)",
                "C": "có khả năng / có lẽ (tính từ / trạng từ)",
                "D": "từ (giới từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. our</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước cụm danh từ <code>qualified instructors</code> làm chủ ngữ của câu trong quảng cáo của trung tâm Estella Guitar (đoạn sau xưng hô <em>At Estella Guitar, we believe...</em>).<br>• <strong>Lý do chọn:</strong> Trước danh từ/cụm danh từ cần một tính từ sở hữu (possessive determiner) để chỉ quyền sở hữu → chọn <code>our</code> (các giảng viên giàu chuyên môn của chúng tôi).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. ourselves</code> (đại từ phản thân: chính chúng tôi) — không đứng trước danh từ để chỉ sở hữu<br>&nbsp;&nbsp;– <code>C. ours</code> (đại từ sở hữu: cái của chúng tôi) — đứng độc lập, không có danh từ theo sau<br>&nbsp;&nbsp;– <code>D. us</code> (đại từ tân ngữ: chúng tôi) — không dùng bổ nghĩa sở hữu trước cụm danh từ.<br><strong>Dịch câu:</strong> <em>Với nhiều năm kinh nghiệm rèn giũa kỹ thuật chơi đàn, các giảng viên giàu chuyên môn của chúng tôi có thể thiết kế bài học riêng nhằm tập trung vào những kỹ năng bạn muốn trau chuốt.</em>",
              "clues": [
                "qualified instructors",
                "At Estella Guitar, we believe"
              ],
              "optionMeanings": {
                "A": "của chúng tôi (tính từ sở hữu)",
                "B": "chính chúng tôi (đại từ phản thân)",
                "C": "cái của chúng tôi (đại từ sở hữu)",
                "D": "chúng tôi (đại từ tân ngữ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước nói về lộ trình học giúp người chơi vượt qua thử thách dễ gây nản lòng (<em>overcome the challenges that cause many players to get discouraged</em>); câu liền sau khẳng định vai trò của giáo viên: <em>\"An Estella Guitar teacher will help boost your confidence.\"</em><br>• <strong>Lý do chọn:</strong> Phương án <strong>C</strong> (<em>The best resource for you as a learner is an expert to guide your progress</em>) làm cầu nối hoàn chỉnh: kết nối người học vượt khó ở câu trước với cụm <code>an expert</code> dẫn trực tiếp sang <code>An Estella Guitar teacher</code> ở câu sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Liên hệ kỹ thuật viên nếu có thắc mắc về sửa chữa</em>) — lạc đề vì đây là quảng cáo khóa học đàn, không phải tiệm sửa đàn<br>&nbsp;&nbsp;– <code>B</code> (<em>Một nhạc cụ chất lượng cao sẽ giúp bạn biểu diễn tốt nhất</em>) — lệch sang bán nhạc cụ, không nối được với vai trò của giáo viên ở câu sau<br>&nbsp;&nbsp;– <code>D</code> (<em>Họ mất nhiều năm để thành thạo nhạc cụ</em>) — đại từ <em>them</em> mơ hồ và mang sắc thái dễ gây nản, trái ngược ý khích lệ.<br><strong>Dịch câu:</strong> <em>Nguồn hỗ trợ tốt nhất dành cho bạn với tư cách người học là một chuyên gia hướng dẫn quá trình tiến bộ của bạn.</em>",
              "clues": [
                "overcome the challenges that cause many players to get discouraged",
                "An Estella Guitar teacher will help boost your confidence."
              ],
              "optionMeanings": {
                "A": "Hãy liên hệ với kỹ thuật viên nếu bạn có thắc mắc về việc sửa chữa.",
                "B": "Một nhạc cụ chất lượng cao sẽ giúp bạn biểu diễn với phong độ tốt nhất.",
                "C": "Nguồn hỗ trợ tốt nhất dành cho bạn với tư cách người học là một chuyên gia hướng dẫn quá trình tiến bộ của bạn.",
                "D": "Họ đã mất nhiều năm để thành thạo nhạc cụ của mình."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. With that in mind</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước nêu triết lý giảng dạy của trung tâm (<em>playing music is a way of expressing yourself</em> — chơi nhạc là cách thể hiện bản thân). Câu chứa chỗ trống nêu hành động cụ thể dựa trên triết lý đó (giúp học viên xây dựng bản sắc âm nhạc riêng).<br>• <strong>Lý do chọn:</strong> Cụm chuyển ý <code>With that in mind</code> (Với suy nghĩ / tinh thần đó) sử dụng <code>that</code> quy chiếu về quan điểm ở câu trước, thể hiện rõ hành động phía sau được thực hiện dựa trên niềm tin ấy.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. So far</code> (Cho đến nay) — thường đi với thì hiện tại hoàn thành, không hợp với thì tương lai <em>we will help</em><br>&nbsp;&nbsp;– <code>C. On a different note</code> (Chuyển sang một chủ đề khác) — trái ngược vì hai câu đang phát triển cùng một ý tưởng<br>&nbsp;&nbsp;– <code>D. At that point</code> (Tại thời điểm đó) — dùng cho mốc thời gian cụ thể trong mạch kể chuyện, không phù hợp triết lý chung.<br><strong>Dịch câu:</strong> <em>Với tinh thần đó, chúng tôi sẽ giúp bạn vượt ra khỏi những hợp âm và đoạn riff quen thuộc để xây dựng bản sắc âm nhạc riêng.</em>",
              "clues": [
                "playing music is a way of expressing yourself"
              ],
              "optionMeanings": {
                "A": "cho đến nay (trạng ngữ chỉ thời gian)",
                "B": "với tinh thần / suy nghĩ đó (cụm từ chuyển ý)",
                "C": "chuyển sang một chủ đề khác (cụm từ chuyển ý)",
                "D": "tại thời điểm đó (cụm trạng ngữ)"
              }
            }
          ],
          "vocab": [
            {
              "w": "qualified",
              "pos": "adj",
              "m": "có đủ trình độ, có chuyên môn"
            },
            {
              "w": "tailor",
              "pos": "v",
              "m": "điều chỉnh cho phù hợp (với nhu cầu)"
            },
            {
              "w": "fine-tune",
              "pos": "v",
              "m": "tinh chỉnh, trau dồi thêm"
            },
            {
              "w": "customized",
              "pos": "adj",
              "m": "được thiết kế riêng theo yêu cầu"
            },
            {
              "w": "overcome",
              "pos": "v",
              "m": "vượt qua (thử thách, khó khăn)"
            },
            {
              "w": "discouraged",
              "pos": "adj",
              "m": "nản lòng, chán nản"
            },
            {
              "w": "boost",
              "pos": "v",
              "m": "tăng cường, thúc đẩy (sự tự tin)"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. residence</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Văn bản là chính sách giao hàng tận nhà (<em>In-home Delivery Policy</em>), các câu sau cũng nhắc <em>Upon arrival at your home</em>. Chỗ trống nằm trong cụm <code>the location of your ___</code> (vị trí của ... của quý khách).<br>• <strong>Lý do chọn:</strong> Danh từ <code>residence</code> (nơi cư trú / nhà ở) là từ trang trọng tương đương với <code>home</code> trong văn bản chính sách doanh nghiệp, phù hợp tuyệt đối ngữ cảnh giao đồ nội thất tận nhà.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. garden</code> (n: khu vườn) — quá hẹp và sai đối tượng giao hàng trong nhà<br>&nbsp;&nbsp;– <code>B. records</code> (n: hồ sơ, bản ghi) — không có \"vị trí địa lý\" ảnh hưởng đến thời gian giao hàng<br>&nbsp;&nbsp;– <code>D. organization</code> (n: tổ chức) — lệch với phạm vi <em>In-home delivery</em> (giao tới nhà riêng).<br><strong>Dịch câu:</strong> <em>Thời gian thực tế có thể thay đổi tùy thuộc vào vị trí nơi cư trú của quý khách và thời gian thuận tiện để nhận hàng.</em>",
              "clues": [
                "In-home Delivery Policy",
                "Upon arrival at your home",
                "the location of your"
              ],
              "optionMeanings": {
                "A": "khu vườn (danh từ)",
                "B": "hồ sơ / bản ghi (danh từ số nhiều)",
                "C": "nơi cư trú / nhà ở (danh từ)",
                "D": "tổ chức (danh từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to schedule</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đã có đầy đủ chủ ngữ và động từ chính <code>Vernico Furniture will work with a carrier</code>, theo sau chỗ trống là tân ngữ <code>an appointment that is convenient for you</code>.<br>• <strong>Lý do chọn:</strong> Dùng động từ nguyên mẫu có <code>to</code> chỉ mục đích (<code>to schedule an appointment</code> = để sắp xếp một lịch hẹn), diễn tả mục đích phối hợp với đơn vị vận chuyển.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. is scheduling</code> (động từ chia thì) — thừa động từ chính trong cùng một mệnh đề khi đã có <code>will work</code><br>&nbsp;&nbsp;– <code>C. as a schedule</code> (giới từ + danh từ: như một lịch trình) — không thể nhận cụm danh từ <em>an appointment</em> làm tân ngữ phía sau<br>&nbsp;&nbsp;– <code>D. that scheduled</code> (mệnh đề quan hệ quá khứ) — sai thì vì lịch hẹn chưa được xếp (vế trước là tương lai <em>will work</em>).<br><strong>Dịch câu:</strong> <em>Vernico Furniture sẽ phối hợp với đơn vị vận chuyển để sắp xếp một lịch hẹn phù hợp với quý khách.</em>",
              "clues": [
                "Vernico Furniture will work with a carrier",
                "an appointment that is convenient for you"
              ],
              "optionMeanings": {
                "A": "để sắp xếp / lên lịch (to-V chỉ mục đích)",
                "B": "đang sắp xếp (động từ chia thì hiện tại tiếp diễn)",
                "C": "như một lịch trình (cụm giới từ + danh từ)",
                "D": "đã sắp xếp (mệnh đề quan hệ quá khứ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. though</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước dấu phẩy là mệnh đề nêu khung giờ giao hàng thông thường (<em>Monday through Friday between 8 A.M. and 5 P.M.</em>), sau chỗ trống là mệnh đề nêu ngoại lệ linh hoạt (<em>evening appointments can often be arranged</em>).<br>• <strong>Lý do chọn:</strong> Cần một liên từ nối hai mệnh đề hoàn chỉnh sau dấu phẩy theo quan hệ nhượng bộ/tương phản → chọn liên từ <code>though</code> (mặc dù / tuy nhiên).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. if so</code> (cụm trạng từ điều kiện: nếu vậy) — không phải liên từ để nối hai mệnh đề sau dấu phẩy và sai quan hệ nghĩa<br>&nbsp;&nbsp;– <code>B. when</code> (liên từ thời gian: khi) — sai logic tương phản giữa giờ hành chính và hẹn buổi tối<br>&nbsp;&nbsp;– <code>D. in the meantime</code> (cụm trạng từ: trong lúc đó) — không nối được hai mệnh đề sau dấu phẩy (lỗi comma splice) và sai nghĩa.<br><strong>Dịch câu:</strong> <em>Khung giờ thông thường là từ thứ Hai đến thứ Sáu, giữa 8 giờ sáng và 5 giờ chiều, mặc dù các lịch hẹn buổi tối thường vẫn có thể được thu xếp.</em>",
              "clues": [
                "Monday through Friday between 8 A.M. and 5 P.M.",
                "evening appointments can often be arranged"
              ],
              "optionMeanings": {
                "A": "nếu vậy (cụm trạng từ điều kiện)",
                "B": "khi (liên từ chỉ thời gian)",
                "C": "mặc dù / tuy nhiên (liên từ nhượng bộ)",
                "D": "trong lúc đó (cụm trạng từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước mô tả bước khi hàng tới nhà khách (<em>the item will be placed in the location you desire</em> — đặt đồ vào vị trí mong muốn), câu sau liệt kê thêm một hạng mục dịch vụ đi kèm bằng cụm <code>as well</code> (<em>Assembly is included as well</em> — lắp ráp cũng được bao gồm).<br>• <strong>Lý do chọn:</strong> Phương án <strong>D</strong> (<em>All packing materials will be removed</em>) nằm giữa chuỗi dịch vụ giao hàng trọn gói (đặt đúng vị trí → thu dọn toàn bộ vật liệu đóng gói → lắp ráp), giữ đúng thì tương lai bị động và mạch liệt kê liền lạc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Khi mua nhà, vị trí cực kỳ quan trọng</em>) — lạc đề sang bất động sản (bẫy lặp từ <em>location/home</em>)<br>&nbsp;&nbsp;– <code>B</code> (<em>Tân trang đồ gỗ là một bộ môn nghệ thuật</em>) — không liên quan đến chính sách giao hàng<br>&nbsp;&nbsp;– <code>C</code> (<em>Có thể tìm căn hộ đầy đủ nội thất trên mạng</em>) — hoàn toàn ngoài lề.<br><strong>Dịch câu:</strong> <em>Toàn bộ vật liệu đóng gói sẽ được thu dọn sạch sẽ.</em>",
              "clues": [
                "the item will be placed in the location you desire",
                "Assembly is included as well"
              ],
              "optionMeanings": {
                "A": "Khi mua nhà, vị trí là yếu tố cực kỳ quan trọng.",
                "B": "Việc tân trang đồ nội thất là một loại hình nghệ thuật.",
                "C": "Có thể tìm thấy các căn hộ đầy đủ nội thất trên mạng.",
                "D": "Toàn bộ vật liệu đóng gói sẽ được thu dọn sạch sẽ."
              }
            }
          ],
          "vocab": [
            {
              "w": "approximately",
              "pos": "adv",
              "m": "xấp xỉ, khoảng chừng"
            },
            {
              "w": "warehouse",
              "pos": "n",
              "m": "nhà kho, kho hàng"
            },
            {
              "w": "residence",
              "pos": "n",
              "m": "nơi cư trú, nhà ở"
            },
            {
              "w": "availability",
              "pos": "n",
              "m": "thời gian rảnh, sự có mặt (để nhận hàng)"
            },
            {
              "w": "carrier",
              "pos": "n",
              "m": "đơn vị vận chuyển"
            },
            {
              "w": "packing materials",
              "pos": "phr",
              "m": "vật liệu đóng gói"
            },
            {
              "w": "assembly",
              "pos": "n",
              "m": "việc lắp ráp"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống là câu mở đầu email từ Quản lý CSKH của Academe Media, ngay trước câu thông báo kết quả: <em>\"Your subscription to Medical Innovations Quarterly has been canceled.\"</em> (Gói đăng ký tạp chí của ông đã được hủy).<br>• <strong>Lý do chọn:</strong> Phương án <strong>B</strong> (<em>We have processed your request</em>) mở đầu trực tiếp bằng việc xác nhận đã xử lý yêu cầu của khách hàng, dẫn sang chi tiết cụ thể là gói đăng ký đã được hủy ở câu kế tiếp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Cảm ơn đơn đặt hàng kịp thời của ông</em>) — trái ngược hoàn toàn với việc khách hàng đang hủy gói đăng ký<br>&nbsp;&nbsp;– <code>C</code> (<em>Đây là lời nhắc thanh toán</em>) — sai mục đích bức thư<br>&nbsp;&nbsp;– <code>D</code> (<em>Vui lòng liên hệ chúng tôi để cập nhật thông tin</em>) — không liên quan đến thông báo hủy gói ở câu sau.<br><strong>Dịch câu:</strong> <em>Chúng tôi đã xử lý yêu cầu của ông.</em>",
              "clues": [
                "Your subscription to",
                "Medical Innovations Quarterly",
                "has been canceled"
              ],
              "optionMeanings": {
                "A": "Cảm ơn đơn đặt hàng kịp thời của ông.",
                "B": "Chúng tôi đã xử lý yêu cầu của ông.",
                "C": "Đây là thông báo nhắc thanh toán.",
                "D": "Vui lòng liên hệ với chúng tôi để cập nhật thông tin của ông."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Starting</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu, ngay trước mốc thời gian <code>May 1</code> và dấu phẩy, ngăn cách với mệnh đề chính <code>you will no longer receive the print edition</code>.<br>• <strong>Lý do chọn:</strong> Cụm chỉ thời điểm bắt đầu hiệu lực rất phổ biến trong tiếng Anh thương mại là <code>Starting + [mốc thời gian]</code> (= <em>Beginning on</em>: Bắt đầu từ ngày 1 tháng 5), hoạt động như một giới từ/cụm phân từ trạng ngữ chỉ thời gian.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. Starts</code> (v chia ngôi 3 số ít) — không thể mở đầu cụm trạng ngữ không có chủ ngữ như vậy<br>&nbsp;&nbsp;– <code>B. Started</code> (v quá khứ / V3/ed) — sai dạng vì mốc thời gian 1/5 ở tương lai (email ngày 17/4) và không dùng <em>Started + date</em> với nghĩa \"kể từ ngày\"<br>&nbsp;&nbsp;– <code>C. Starter</code> (n: người khởi xướng/món khai vị) — sai từ loại và vô nghĩa.<br><strong>Dịch câu:</strong> <em>Bắt đầu từ ngày 1 tháng 5, ông sẽ không còn nhận bản in nữa.</em>",
              "clues": [
                "May 1",
                "you will no longer receive the print edition"
              ],
              "optionMeanings": {
                "A": "bắt đầu (động từ chia ngôi thứ 3 số ít)",
                "B": "đã bắt đầu (động từ quá khứ / phân từ quá khứ)",
                "C": "người khởi xướng / món khai vị (danh từ)",
                "D": "bắt đầu từ / kể từ (phân từ / giới từ chỉ thời gian)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. reader</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trong cụm <code>once again becoming a ___ of our publications</code> (một lần nữa trở thành ... của các ấn phẩm của chúng tôi). Người nhận là ông Pham, người vừa hủy gói đăng ký tạp chí khoa học.<br>• <strong>Lý do chọn:</strong> Với đối tượng là khách hàng từng đặt mua ấn phẩm/tạp chí (<code>publications</code>, <code>scientific journals</code>), danh từ <code>reader</code> (độc giả) khớp hoàn toàn với lời mời quay lại đăng ký đọc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. distributor</code> (n: nhà phân phối) — sai vai trò, ông Pham là người đăng ký cá nhân chứ không phải đại lý phân phối<br>&nbsp;&nbsp;– <code>B. producer</code> (n: nhà sản xuất) — Academe Media mới là đơn vị xuất bản<br>&nbsp;&nbsp;– <code>D. teacher</code> (n: giáo viên) — không đi với <em>of our publications</em>.<br><strong>Dịch câu:</strong> <em>Chúng tôi hy vọng ông sẽ cân nhắc một lần nữa trở thành độc giả các ấn phẩm của chúng tôi.</em>",
              "clues": [
                "once again becoming a",
                "of our publications",
                "scientific journals"
              ],
              "optionMeanings": {
                "A": "nhà phân phối (danh từ)",
                "B": "nhà sản xuất (danh từ)",
                "C": "độc giả (danh từ)",
                "D": "giáo viên (danh từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. upon</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ <code>checkout</code> (bước thanh toán) trong câu hướng dẫn áp mã khuyến mãi trực tuyến: <code>enter the code DOUBLE ___ checkout</code>.<br>• <strong>Lý do chọn:</strong> Cụm giới từ cố định trong thương mại điện tử <code>upon checkout</code> (= <em>at the time of checkout</em>: ngay khi thanh toán) khớp tuyệt đối về cả ngữ pháp lẫn ngữ cảnh.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. until</code> (prep: cho đến tận khi) — mã khuyến mãi được nhập <em>tại lúc</em> thanh toán chứ không phải nhập liên tục \"cho đến khi thanh toán\"<br>&nbsp;&nbsp;– <code>C. without</code> (prep: không có) — vô nghĩa vì phải qua bước thanh toán mới dùng mã giảm giá<br>&nbsp;&nbsp;– <code>D. next</code> (adj/adv: tiếp theo) — không phải giới từ đứng trực tiếp trước <em>checkout</em> (nếu muốn chỉ vị trí phải có <em>to</em> và cũng sai nghĩa).<br><strong>Dịch câu:</strong> <em>Hãy truy cập www.academemedia.com/shop và nhập mã DOUBLE khi thanh toán.</em>",
              "clues": [
                "enter the code DOUBLE",
                "checkout"
              ],
              "optionMeanings": {
                "A": "cho đến tận khi (giới từ)",
                "B": "ngay khi / lúc (giới từ)",
                "C": "không có (giới từ)",
                "D": "tiếp theo / kế bên (tính từ / trạng từ)"
              }
            }
          ],
          "vocab": [
            {
              "w": "process",
              "pos": "v",
              "m": "xử lý (yêu cầu, đơn hàng)"
            },
            {
              "w": "subscription",
              "pos": "n",
              "m": "gói đăng ký đặt mua định kỳ"
            },
            {
              "w": "print edition",
              "pos": "phr",
              "m": "ấn bản in"
            },
            {
              "w": "publication",
              "pos": "n",
              "m": "ấn phẩm"
            },
            {
              "w": "journal",
              "pos": "n",
              "m": "tạp chí chuyên ngành"
            },
            {
              "w": "annual rate",
              "pos": "phr",
              "m": "mức giá hằng năm"
            },
            {
              "w": "upon checkout",
              "pos": "phr",
              "m": "khi thanh toán"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. ranges</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong mệnh đề quan hệ <code>that ___ from 0°F (-18°C) to 220°F (104°C)</code> bổ nghĩa cho danh từ số ít <code>a thermometer</code>. Toàn bài sử dụng thì hiện tại đơn để trình bày quy định an toàn thực phẩm chung.<br>• <strong>Lý do chọn:</strong> Động từ <code>range</code> đi theo cấu trúc cố định <code>range from A to B</code> (dao động từ A đến B). Vì tiền ngữ <code>a thermometer</code> là số ít và diễn tả quy định tiêu chuẩn ở hiện tại → chia hiện tại đơn số ít <code>ranges</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>B. ranger</code> (n: kiểm lâm/người canh rừng) — sai hoàn toàn từ loại và nghĩa<br>&nbsp;&nbsp;– <code>C. ranged</code> (quá khứ đơn) — sai thì vì đây là hướng dẫn tiêu chuẩn hiện hành, không phải chuyện quá khứ<br>&nbsp;&nbsp;– <code>D. ranging</code> (V-ing) — không làm động từ chính chia thì sau đại từ quan hệ <code>that</code>.<br><strong>Dịch câu:</strong> <em>Trong bếp ăn thương mại, tất cả các tủ lạnh đều bắt buộc phải có một nhiệt kế có dải đo dao động từ 0°F (-18°C) đến 220°F (104°C).</em>",
              "clues": [
                "that",
                "from 0°F (-18°C) to 220°F (104°C",
                "a thermometer"
              ],
              "optionMeanings": {
                "A": "dao động (động từ chia hiện tại đơn số ít)",
                "B": "kiểm lâm / người canh rừng (danh từ)",
                "C": "đã dao động (động từ quá khứ đơn / V-ed)",
                "D": "đang dao động (phân từ hiện tại V-ing)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. placement</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu chứa chỗ trống có cấu trúc đảo ngữ nhấn mạnh <code>Also important to consider is ___</code> (Cũng quan trọng cần cân nhắc là ...). Ngay câu tiếp theo giải thích trực tiếp: <em>\"Thermometers should always be located in the warmest spot in the refrigerator.\"</em> (Nhiệt kế luôn phải được đặt ở điểm ấm nhất trong tủ lạnh).<br>• <strong>Lý do chọn:</strong> Từ khóa <code>located in the warmest spot</code> và <code>This location</code> ở các câu sau chỉ rõ yếu tố được bàn đến ở đoạn 2 là <strong>vị trí đặt</strong> nhiệt kế → chọn danh từ <code>placement</code> (sự bố trí / vị trí đặt).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. size</code> (n: kích thước) — đoạn văn không hề đề cập đến độ lớn nhỏ của nhiệt kế<br>&nbsp;&nbsp;– <code>B. safety</code> (n: sự an toàn) — quá chung chung, không khớp trực tiếp với việc chỉ định chỗ đặt trong tủ lạnh<br>&nbsp;&nbsp;– <code>C. reliability</code> (n: độ tin cậy) — không bàn về độ bền hay độ chính xác của thiết bị.<br><strong>Dịch câu:</strong> <em>Một yếu tố quan trọng khác cần cân nhắc là vị trí đặt.</em>",
              "clues": [
                "Also important to consider is",
                "Thermometers should always be located in the warmest spot in the refrigerator.",
                "This location"
              ],
              "optionMeanings": {
                "A": "kích thước (danh từ)",
                "B": "sự an toàn (danh từ)",
                "C": "độ tin cậy (danh từ)",
                "D": "sự bố trí / vị trí đặt (danh từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước nói nhiệt kế cần đặt ở điểm ấm nhất trong tủ lạnh (<em>the warmest spot in the refrigerator</em>). Câu liền sau dùng cụm chỉ định <code>This location</code> và đề cập chi tiết <em>as soon as the door is opened</em> (ngay khi cánh cửa được mở ra).<br>• <strong>Lý do chọn:</strong> Phương án <strong>B</strong> (<em>This is typically inside the door</em>) dùng <code>This</code> quy chiếu chính xác về <code>the warmest spot</code>, đồng thời giới thiệu chi tiết <code>inside the door</code> (mặt trong cánh cửa) để tạo liên kết trực tiếp với <code>the door is opened</code> ở câu sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A</code> (<em>Hãy tháo chúng ra cẩn thận</em>) — đứt mạch và mâu thuẫn vì nhiệt kế cần được gắn cố định để theo dõi<br>&nbsp;&nbsp;– <code>C</code> (<em>Nó cần luôn được giữ mát</em>) — mâu thuẫn hoàn toàn với câu trước yêu cầu đặt ở <em>điểm ấm nhất</em><br>&nbsp;&nbsp;– <code>D</code> (<em>Chúng cũng có thể được mua số lượng lớn</em>) — lạc đề sang chuyện mua sắm.<br><strong>Dịch câu:</strong> <em>Vị trí này thường nằm ở mặt trong của cánh cửa.</em>",
              "clues": [
                "the warmest spot in the refrigerator",
                "This location",
                "as soon as the door is opened"
              ],
              "optionMeanings": {
                "A": "Hãy tháo chúng ra một cách cẩn thận.",
                "B": "Vị trí này thường nằm ở mặt trong của cánh cửa.",
                "C": "Nó cần luôn được giữ mát mọi lúc.",
                "D": "Chúng cũng có thể được mua với số lượng lớn."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. seen</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đoạn 1 cho biết bếp trưởng phải kiểm tra nhiệt kế suốt cả ngày (<em>checking these thermometers throughout the day</em>). Chỗ trống nằm trong cụm bị động <code>allows the thermometer to be easily ___ as soon as the door is opened</code>.<br>• <strong>Lý do chọn:</strong> Đặt nhiệt kế ở mặt trong cánh cửa giúp người kiểm tra dễ dàng <strong>nhìn thấy</strong> ngay khi vừa mở cửa tủ → chọn quá khứ phân từ <code>seen</code> (<code>be easily seen</code> = dễ dàng được nhìn thấy).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <code>A. sold</code> (V3/ed: được bán) — sai ngữ cảnh bếp thương mại<br>&nbsp;&nbsp;– <code>C. repaired</code> (V3/ed: được sửa chữa) — mục đích đặt nhiệt kế ở cửa không phải để sửa chữa hằng ngày<br>&nbsp;&nbsp;– <code>D. removed</code> (V3/ed: bị tháo rời) — nhiệt kế cần ở yên trong tủ để đo nhiệt độ liên tục, không phải để tháo ra khi mở cửa.<br><strong>Dịch câu:</strong> <em>Vị trí này cũng rất thích hợp vì nó giúp nhiệt kế dễ dàng được nhìn thấy ngay khi cửa tủ được mở ra.</em>",
              "clues": [
                "checking these thermometers throughout the day",
                "allows the thermometer to be easily",
                "as soon as the door is opened"
              ],
              "optionMeanings": {
                "A": "được bán (quá khứ phân từ V3/ed)",
                "B": "được nhìn thấy (quá khứ phân từ V3/ed)",
                "C": "được sửa chữa (quá khứ phân từ V3/ed)",
                "D": "bị tháo rời / loại bỏ (quá khứ phân từ V3/ed)"
              }
            }
          ],
          "vocab": [
            {
              "w": "commercial",
              "pos": "adj",
              "m": "thuộc thương mại, quy mô kinh doanh"
            },
            {
              "w": "thermometer",
              "pos": "n",
              "m": "nhiệt kế"
            },
            {
              "w": "bacteria",
              "pos": "n",
              "m": "vi khuẩn"
            },
            {
              "w": "refrigerated",
              "pos": "adj",
              "m": "được bảo quản lạnh"
            },
            {
              "w": "in compliance",
              "pos": "phr",
              "m": "tuân thủ đúng quy định"
            },
            {
              "w": "placement",
              "pos": "n",
              "m": "vị trí đặt, sự bố trí"
            },
            {
              "w": "appropriate",
              "pos": "adj",
              "m": "phù hợp, thích hợp"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Although</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu gồm hai mệnh đề hoàn chỉnh ngăn cách nhau bởi dấu phẩy: <code>[131] we are moving ahead with another candidate, we would like to offer you a different position...</code> (chúng tôi đang tiến hành với ứng viên khác — chúng tôi muốn đề nghị cô một vị trí khác).<br>• <strong>Lý do chọn:</strong> Để nối hai mệnh đề có quan hệ tương phản/nhượng bộ trong cùng một câu, ta cần một <strong>liên từ phụ thuộc</strong> đứng đầu theo cấu trúc <code>Although + S + V, S + V</code> (Mặc dù... nhưng...). <strong>Although</strong> đáp ứng chuẩn xác cả ngữ pháp lẫn logic.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Rather</strong> (trạng từ: đúng hơn là / thay vào đó)<br>&nbsp;&nbsp;– <strong>C. Similarly</strong> (trạng từ: tương tự như vậy)<br>&nbsp;&nbsp;– <strong>D. Consequently</strong> (trạng từ: do đó / hậu quả là) — cả ba đều là trạng từ liên kết, không thể dùng để nối trực tiếp hai mệnh đề bằng dấu phẩy và sai quan hệ tương phản.<br><strong>Dịch câu:</strong> <em>Mặc dù chúng tôi đang tiến hành với một ứng viên khác, chúng tôi vẫn muốn đề nghị cô một vị trí khác vừa mới mở: điều phối viên hậu cần.</em>",
              "clues": [
                "we are moving ahead with another candidate",
                "we would like to offer you a different position"
              ],
              "optionMeanings": {
                "A": "đúng hơn là / thay vào đó (trạng từ)",
                "B": "mặc dù (liên từ phụ thuộc)",
                "C": "tương tự như vậy (trạng từ liên kết)",
                "D": "do đó / hậu quả là (trạng từ liên kết)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cuối đoạn 1 vừa khen năng lực, sự nhiệt huyết của cô Richter (<code>credentials and enthusiasm</code>) và đề nghị vị trí điều phối viên hậu cần (<code>logistics coordinator</code>). Câu liền sau chỗ trống [132] giới thiệu tài liệu đính kèm gồm mô tả công việc chi tiết và mức lương (<code>The attached document contains the detailed job description and pay rate</code>).<br>• <strong>Lý do chọn:</strong> Đáp án <strong>D</strong> (<em>Your experience and skill set make you a great fit</em> — Kinh nghiệm và bộ kỹ năng của cô khiến cô trở thành ứng viên rất phù hợp) nối mạch trực tiếp từ lời đề nghị ở cuối đoạn 1, giải thích lý do công ty chọn cô cho vị trí mới trước khi mời cô xem bản mô tả công việc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Có vài ứng viên nội bộ khác</em>) lệch mạch vì câu sau nói vị trí này còn chưa đăng tuyển và đang ưu tiên mời cô<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Tiếc là vị trí này không còn trống nữa</em>) mâu thuẫn trực tiếp với <code>just became available</code> và lời mời ở câu trước<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Trợ lý của tôi sẽ sắp xếp buổi phỏng vấn thứ hai</em>) sai trình tự vì cuối thư mới hỏi xem cô có quan tâm không rồi mới bàn bước tiếp theo.<br><strong>Dịch câu:</strong> <em>Kinh nghiệm và bộ kỹ năng của cô khiến cô trở thành một ứng viên rất phù hợp.</em>",
              "clues": [
                "credentials and enthusiasm",
                "logistics coordinator",
                "The attached document contains the detailed job description and pay rate"
              ],
              "optionMeanings": {
                "A": "Có một vài ứng viên nội bộ khác.",
                "B": "Rất tiếc, vị trí này hiện không còn trống nữa.",
                "C": "Trợ lý của tôi sẽ sắp xếp buổi phỏng vấn thứ hai cho cô.",
                "D": "Kinh nghiệm và bộ kỹ năng của cô khiến cô trở thành một ứng viên rất phù hợp."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. opportunity</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau từ hạn định <code>This</code> và trước cụm động từ bị động <code>has not yet been posted publicly</code> (vẫn chưa được đăng công khai), đang quy chiếu về vị trí điều phối viên hậu cần vừa mới mở.<br>• <strong>Lý do chọn:</strong> Trong văn phong tuyển dụng TOEIC, danh từ <strong>opportunity</strong> (cơ hội việc làm / vị trí tuyển dụng) thường được dùng thay cho <code>position/job</code> và kết hợp rất tự nhiên với động từ <code>post publicly</code> (đăng tuyển công khai).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. authorization</strong> (n: sự ủy quyền / giấy phép — không đi với \"đăng tuyển công khai\")<br>&nbsp;&nbsp;– <strong>C. application</strong> (n: đơn ứng tuyển / ứng dụng — đơn xin việc là do ứng viên nộp, không phải thứ công ty đăng công khai)<br>&nbsp;&nbsp;– <strong>D. capacity</strong> (n: sức chứa / công suất / năng lực — sai nghĩa ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Cơ hội việc làm này vẫn chưa được đăng tuyển công khai.</em>",
              "clues": [
                "has not yet been posted publicly"
              ],
              "optionMeanings": {
                "A": "cơ hội việc làm / vị trí tuyển dụng (danh từ)",
                "B": "sự ủy quyền / giấy phép (danh từ)",
                "C": "đơn ứng tuyển / ứng dụng (danh từ)",
                "D": "sức chứa / công suất / năng lực (danh từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. interested</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong mệnh đề điều kiện <code>If you are [134], please let me know...</code>, đứng sau động từ liên kết <code>are</code> và bổ nghĩa cho chủ ngữ chỉ người là <code>you</code> (cô Richter).<br>• <strong>Lý do chọn:</strong> Để diễn tả cảm xúc, trạng thái quan tâm/hứng thú của <strong>con người</strong> đối với lời mời làm việc, ta dùng tính từ phân từ đuôi <code>-ed</code> là <strong>interested</strong> (quan tâm / hứng thú).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. interest</strong> (n/v: sự quan tâm / làm ai quan tâm — sai từ loại sau <code>are</code> trong câu chủ động này)<br>&nbsp;&nbsp;– <strong>B. interests</strong> (n số nhiều / v ngôi 3 số ít: các mối quan tâm / lợi ích — sai cấu trúc sau <code>you are</code>)<br>&nbsp;&nbsp;– <strong>D. interesting</strong> (adj đuôi -ing: thú vị, hấp dẫn — dùng mô tả bản chất gây hứng thú của sự vật/con người, không dùng để hỏi ứng viên có muốn nhận công việc hay không).<br><strong>Dịch câu:</strong> <em>Nếu cô quan tâm, vui lòng cho tôi biết trước cuối tuần này.</em>",
              "clues": [
                "If you are",
                "please let me know by the end of this week"
              ],
              "optionMeanings": {
                "A": "sự quan tâm / làm ai quan tâm (danh từ / động từ)",
                "B": "các mối quan tâm / lợi ích (danh từ số nhiều / động từ số ít)",
                "C": "quan tâm / hứng thú (tính từ đuôi -ed)",
                "D": "thú vị / hấp dẫn (tính từ đuôi -ing)"
              }
            }
          ],
          "vocab": [
            {
              "w": "credentials",
              "pos": "n",
              "m": "bằng cấp, chứng chỉ và năng lực"
            },
            {
              "w": "enthusiasm",
              "pos": "n",
              "m": "sự nhiệt huyết, nhiệt tình"
            },
            {
              "w": "move ahead with",
              "pos": "phr",
              "m": "tiếp tục tiến hành với (ứng viên khác)"
            },
            {
              "w": "candidate",
              "pos": "n",
              "m": "ứng viên"
            },
            {
              "w": "logistics coordinator",
              "pos": "phr",
              "m": "điều phối viên hậu cần"
            },
            {
              "w": "skill set",
              "pos": "phr",
              "m": "bộ kỹ năng"
            },
            {
              "w": "pay rate",
              "pos": "phr",
              "m": "mức lương"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. is hosting</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ <code>The Oakville Horticulture Club</code> là một câu lạc bộ (danh từ số ít). Các câu liền sau đều chia thì tương lai: <code>The sale will be held...</code> và <code>There will be great deals...</code>, cho thấy buổi bán cây cảnh là sự kiện <strong>sắp diễn ra</strong>.<br>• <strong>Lý do chọn:</strong> Thì hiện tại tiếp diễn <strong>is hosting</strong> dùng để diễn tả một kế hoạch, lịch trình sự kiện đã được ấn định chắc chắn trong tương lai gần, đồng thời hòa hợp với chủ ngữ số ít.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. host</strong> (động từ nguyên mẫu/số nhiều — sai hòa hợp chủ–vị với chủ ngữ số ít)<br>&nbsp;&nbsp;– <strong>B. hosted</strong> (thì quá khứ đơn — sai mốc thời gian vì sự kiện chưa diễn ra)<br>&nbsp;&nbsp;– <strong>D. has hosted</strong> (thì hiện tại hoàn thành — diễn tả việc đã tổ chức xong hoặc kéo dài tới hiện tại, mâu thuẫn với <code>will be held</code>).<br><strong>Dịch câu:</strong> <em>Câu lạc bộ Làm vườn Oakville sẽ tổ chức một buổi bán cây cảnh vào thứ Bảy, ngày 9 tháng 9.</em>",
              "clues": [
                "The Oakville Horticulture Club",
                "The sale will be held",
                "There will be great deals"
              ],
              "optionMeanings": {
                "A": "tổ chức (động từ nguyên mẫu / số nhiều)",
                "B": "đã tổ chức (động từ quá khứ đơn)",
                "C": "sẽ tổ chức (hiện tại tiếp diễn chỉ lịch trình tương lai gần)",
                "D": "đã tổ chức (động từ hiện tại hoàn thành)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước quảng bá các ưu đãi hấp dẫn cho nhiều mặt hàng cây cảnh (<code>There will be great deals on hanging baskets, grasses, and herbs</code>). Câu liền sau dùng từ <code>also</code> và lặp lại danh từ <code>selection</code> (<code>We also have a delicious selection of fruits and vegetables...</code>).<br>• <strong>Lý do chọn:</strong> Đáp án <strong>A</strong> (<em>Come early to get the best selection</em> — Hãy đến sớm để có được lựa chọn tốt nhất) là lời kêu gọi hành động tự nhiên sau khi giới thiệu các ưu đãi hấp dẫn, đồng thời liên kết trực tiếp về từ vựng (<code>selection</code>) với câu kế tiếp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>Cây xanh giúp ngôi nhà bạn thêm đẹp</em>) là câu nhận xét chung chung, lạc giọng thông báo bán hàng<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Tham gia câu lạc bộ để được giảm giá tour thăm vườn địa phương</em>) sai chủ đề vì đoạn văn đang nói về buổi bán cây cảnh, không phải đăng ký hội viên hay tour du lịch<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Trung tâm cộng đồng vừa mới được cải tạo</em>) là thông tin thừa, đứt mạch giới thiệu các mặt hàng bày bán.<br><strong>Dịch câu:</strong> <em>Hãy đến sớm để có được lựa chọn tốt nhất.</em>",
              "clues": [
                "There will be great deals on hanging baskets, grasses, and herbs",
                "selection"
              ],
              "optionMeanings": {
                "A": "Hãy đến sớm để có được lựa chọn tốt nhất.",
                "B": "Cây xanh giúp ngôi nhà của bạn trở nên tươi đẹp hơn.",
                "C": "Hãy tham gia câu lạc bộ để được giảm giá các tour tham quan vườn địa phương.",
                "D": "Trung tâm cộng đồng vừa mới được cải tạo."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. also</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước đã giới thiệu nhóm hàng đầu tiên được bán là giỏ hoa treo, cỏ cảnh và thảo mộc (<code>hanging baskets, grasses, and herbs</code>). Câu chứa [137] giới thiệu thêm nhóm hàng thứ hai là trái cây và rau củ tươi ngon (<code>a delicious selection of fruits and vegetables</code>).<br>• <strong>Lý do chọn:</strong> Cần một trạng từ mang nghĩa bổ sung đứng giữa chủ ngữ <code>We</code> và động từ thường <code>have</code> → chọn <strong>also</strong> (cũng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. later</strong> (adv: sau đó / muộn hơn — không đứng ở vị trí giữa <code>We ___ have</code> và sai nghĩa vì rau củ được bán chung trong buổi hội chợ)<br>&nbsp;&nbsp;– <strong>C. nearly</strong> (adv: gần như / suýt — không kết hợp hợp lý với <code>have a delicious selection</code>)<br>&nbsp;&nbsp;– <strong>D. merely</strong> (adv: chỉ đơn thuần là — mang sắc thái thu nhỏ/hạn chế, ngược hoàn toàn với mục đích quảng bá thêm mặt hàng).<br><strong>Dịch câu:</strong> <em>Chúng tôi cũng có nhiều loại trái cây và rau củ tươi ngon được bày bán.</em>",
              "clues": [
                "hanging baskets, grasses, and herbs",
                "a delicious selection of fruits and vegetables"
              ],
              "optionMeanings": {
                "A": "sau đó / muộn hơn (trạng từ)",
                "B": "cũng (trạng từ)",
                "C": "gần như / suýt (trạng từ)",
                "D": "chỉ đơn thuần là (trạng từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. throughout</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm danh từ chỉ khoảng thời gian <code>the day</code> (cả ngày) trong câu mời gọi tham gia các hoạt động của buổi bán hàng kéo dài từ 9 giờ sáng đến 4 giờ chiều.<br>• <strong>Lý do chọn:</strong> Cụm giới từ cố định <code>throughout the day</code> có nghĩa là \"trong suốt cả ngày\", diễn tả các buổi trò chuyện và trình diễn diễn ra xuyên suốt thời gian sự kiện.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. within</strong> (giới từ: trong vòng — dùng cho thời hạn giới hạn như <code>within 24 hours</code>, không dùng <code>within the day</code> cho hoạt động trải dài suốt ngày hội)<br>&nbsp;&nbsp;– <strong>B. forward</strong> (adv/adj: về phía trước — không phải giới từ đứng trước <code>the day</code>)<br>&nbsp;&nbsp;– <strong>C. following</strong> (giới từ: sau / tiếp theo sau — \"sau ngày hôm đó\" sai logic vì hoạt động diễn ra ngay trong ngày sự kiện).<br><strong>Dịch câu:</strong> <em>Hãy thưởng thức các buổi trò chuyện và trình diễn trực tiếp trong suốt cả ngày.</em>",
              "clues": [
                "the day"
              ],
              "optionMeanings": {
                "A": "trong vòng (giới từ)",
                "B": "về phía trước (trạng từ / tính từ)",
                "C": "sau / tiếp theo sau (giới từ)",
                "D": "trong suốt (giới từ)"
              }
            }
          ],
          "vocab": [
            {
              "w": "horticulture",
              "pos": "n",
              "m": "nghề làm vườn, ngành trồng trọt"
            },
            {
              "w": "host",
              "pos": "v",
              "m": "tổ chức, đăng cai (sự kiện)"
            },
            {
              "w": "herb",
              "pos": "n",
              "m": "cây gia vị, thảo mộc"
            },
            {
              "w": "selection",
              "pos": "n",
              "m": "bộ sưu tập mặt hàng, sự lựa chọn"
            },
            {
              "w": "available for purchase",
              "pos": "phr",
              "m": "có sẵn để mua"
            },
            {
              "w": "demonstration",
              "pos": "n",
              "m": "buổi hướng dẫn thực hành, trình diễn"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. will be</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Thư đề ngày gửi là <code>July 2</code> (2/7), còn mốc bắt đầu thi công là <code>Beginning on July 15</code> (bắt đầu từ 15/7 — mốc tương lai). Đằng sau chỗ trống là quá khứ phân từ <code>reduced</code> (bị thu hẹp) và các câu sau cũng chia tương lai (<code>will move</code>, <code>is expected to be completed</code>).<br>• <strong>Lý do chọn:</strong> Chủ ngữ <code>Briggs Avenue</code> chịu tác động thu hẹp làn đường ở tương lai nên phải chia bị động thì tương lai đơn: <code>will be + V3/ed</code> → chọn <strong>will be</strong> (<code>will be reduced</code>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. was</strong> (bị động quá khứ đơn — sai vì ngày 15/7 chưa diễn ra)<br>&nbsp;&nbsp;– <strong>C. can be</strong> (có thể bị — sai sắc thái vì đây là lịch bảo trì đã ấn định <code>scheduled road maintenance</code>, không phải khả năng chung chung)<br>&nbsp;&nbsp;– <strong>D. has been</strong> (bị động hiện tại hoàn thành — sai mốc thời gian vì kế hoạch chưa bắt đầu).<br><strong>Dịch câu:</strong> <em>Bắt đầu từ ngày 15 tháng 7, Đại lộ Briggs sẽ bị thu hẹp còn một làn đường từ Phố Elm đến Đường Bay.</em>",
              "clues": [
                "July 2",
                "Beginning on July 15",
                "reduced"
              ],
              "optionMeanings": {
                "A": "đã bị (trợ động từ bị động quá khứ đơn)",
                "B": "sẽ bị (trợ động từ bị động tương lai đơn)",
                "C": "có thể bị (động từ khiếm khuyết bị động)",
                "D": "đã bị (trợ động từ bị động hiện tại hoàn thành)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước vừa nêu chính xác đoạn đường bị ảnh hưởng (<code>from Elm Street to Bay Road</code>). Đặc biệt, cuối bức thư có dòng ghi chú <code>Enclosure</code> (Tài liệu đính kèm) — manh mối kinh điển của Part 6.<br>• <strong>Lý do chọn:</strong> Đáp án <strong>C</strong> (<em>Please refer to the enclosed map of the affected area</em> — Vui lòng xem bản đồ đính kèm về khu vực bị ảnh hưởng) khớp tuyệt đối với cả từ <code>Enclosure</code> ở cuối thư lẫn thông tin đoạn đường bị thu hẹp ở câu trước.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Đại lộ Briggs chỉ cách đây hai dặm</em>) mâu thuẫn với câu sau vì cơ sở của ông Arakaki nằm ngay trên Đại lộ Briggs<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Sự kiện sẽ diễn ra trên Phố Elm</em>) sai bản chất vì đây là công tác bảo trì đường bộ, không phải sự kiện<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Tuy nhiên, tất cả dịch vụ thành phố sẽ đóng cửa trong thời gian này</em>) sai logic thực tế và lạc nội dung bức thư.<br><strong>Dịch câu:</strong> <em>Vui lòng xem bản đồ đính kèm về khu vực bị ảnh hưởng.</em>",
              "clues": [
                "from Elm Street to Bay Road",
                "Enclosure"
              ],
              "optionMeanings": {
                "A": "Đại lộ Briggs chỉ cách đây hai dặm.",
                "B": "Sự kiện sẽ diễn ra trên Phố Elm.",
                "C": "Vui lòng xem bản đồ đính kèm về khu vực bị ảnh hưởng.",
                "D": "Tuy nhiên, tất cả các dịch vụ của thành phố sẽ đóng cửa trong thời gian này."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. business</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau tính từ sở hữu <code>your</code> và làm chủ ngữ cho động từ số ít <code>is not located</code> (không nằm ở). Câu liền sau nhắc tới <code>advising your employees to take alternate routes to work</code> (khuyên nhân viên của ông đi tuyến đường thay thế khi đi làm).<br>• <strong>Lý do chọn:</strong> Vì ông Arakaki có nhân viên (<code>employees</code>) đi làm tại địa điểm này trên Đại lộ Briggs, danh từ phù hợp nhất là <strong>business</strong> (doanh nghiệp / cơ sở kinh doanh).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. mailbox</strong> (n: hộp thư — không phải nơi nhân viên đi làm)<br>&nbsp;&nbsp;– <strong>B. school</strong> (n: trường học — bài không có bất kỳ ngữ cảnh giáo dục nào như học sinh/giáo viên mà chỉ nhắc chung <code>employees</code>)<br>&nbsp;&nbsp;– <strong>C. signage</strong> (n: hệ thống biển hiệu — không hợp lý về vị trí làm việc của nhân viên).<br><strong>Dịch câu:</strong> <em>Mặc dù doanh nghiệp của ông không nằm trong đoạn đường này của Đại lộ Briggs, giao thông trên phần lớn tuyến đường sẽ di chuyển chậm hơn bình thường trong lúc thi công.</em>",
              "clues": [
                "is not located",
                "advising your employees to take alternate routes to work"
              ],
              "optionMeanings": {
                "A": "hộp thư (danh từ)",
                "B": "trường học (danh từ)",
                "C": "hệ thống biển hiệu (danh từ)",
                "D": "doanh nghiệp / cơ sở kinh doanh (danh từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. therefore</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nêu nguyên nhân: giao thông trên phần lớn tuyến đường sẽ chậm hơn bình thường trong lúc thi công (<code>traffic... will move more slowly than usual</code>). Câu chứa [142] đưa ra khuyến nghị hệ quả: ông có thể cân nhắc khuyên nhân viên đi đường khác (<code>consider advising your employees to take alternate routes</code>).<br>• <strong>Lý do chọn:</strong> Mối quan hệ giữa hai câu là <strong>nguyên nhân – kết quả</strong>, nên chọn trạng từ liên kết chỉ hệ quả <strong>therefore</strong> (do đó / vì vậy), đặt giữa động từ khiếm khuyết <code>may</code> và động từ chính <code>consider</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. fortunately</strong> (adv: may mắn thay — sai sắc thái vì tắc đường không phải điều may mắn)<br>&nbsp;&nbsp;– <strong>B. instead</strong> (adv: thay vào đó — sai logic vì câu trước không nêu hành động nào để làm thay thế)<br>&nbsp;&nbsp;– <strong>C. likewise</strong> (adv: tương tự như vậy — diễn tả sự giống nhau chứ không phải quan hệ nhân quả).<br><strong>Dịch câu:</strong> <em>Do đó, ông có thể cân nhắc khuyên nhân viên của mình đi theo các tuyến đường thay thế khi đi làm trong thời gian này.</em>",
              "clues": [
                "traffic",
                "will move more slowly than usual",
                "consider advising your employees to take alternate routes"
              ],
              "optionMeanings": {
                "A": "may mắn thay (trạng từ)",
                "B": "thay vào đó (trạng từ)",
                "C": "tương tự như vậy (trạng từ)",
                "D": "do đó / vì vậy (trạng từ liên kết)"
              }
            }
          ],
          "vocab": [
            {
              "w": "maintenance",
              "pos": "n",
              "m": "công tác bảo trì, sửa chữa"
            },
            {
              "w": "lane",
              "pos": "n",
              "m": "làn đường"
            },
            {
              "w": "enclosed",
              "pos": "adj",
              "m": "được đính kèm (trong thư)"
            },
            {
              "w": "affected",
              "pos": "adj",
              "m": "bị ảnh hưởng"
            },
            {
              "w": "alternate route",
              "pos": "phr",
              "m": "tuyến đường thay thế"
            },
            {
              "w": "cooperation",
              "pos": "n",
              "m": "sự hợp tác"
            },
            {
              "w": "enclosure",
              "pos": "n",
              "m": "tài liệu đính kèm"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. buildings</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước giới thiệu hai công trình nằm trong cùng một tổ hợp ở khu trung tâm: cơ sở mới của cung thiên văn (<code>the downtown facility</code>) và Bảo tàng Lịch sử Tự nhiên mới (<code>the new Natural History Museum</code>). Chỗ trống đứng sau <code>Both</code> nên cần một danh từ đếm được số nhiều bao quát cả hai công trình này.<br>• <strong>Lý do chọn:</strong> <strong>buildings</strong> (các tòa nhà) là danh từ chuẩn xác nhất để chỉ chung cả tòa nhà cung thiên văn lẫn tòa nhà bảo tàng dự kiến mở cửa đón công chúng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. trails</strong> (n: các đường mòn đi bộ — sai ngữ cảnh công trình xây dựng)<br>&nbsp;&nbsp;– <strong>C. campuses</strong> (n: các khuôn viên trường đại học / khu tổ hợp rộng nhiều tòa nhà — hai cơ sở này chỉ là hai hạng mục bên trong một <code>complex</code>, không phải hai <code>campuses</code>)<br>&nbsp;&nbsp;– <strong>D. performances</strong> (n: các buổi biểu diễn — sai nghĩa, bài đang nói về công trình xây dựng <code>Construction is underway</code>).<br><strong>Dịch câu:</strong> <em>Cả hai tòa nhà dự kiến sẽ mở cửa đón công chúng vào tháng 9 năm tới.</em>",
              "clues": [
                "the downtown facility",
                "the new Natural History Museum",
                "Both"
              ],
              "optionMeanings": {
                "A": "các đường mòn (danh từ số nhiều)",
                "B": "các tòa nhà (danh từ số nhiều)",
                "C": "các khuôn viên (danh từ số nhiều)",
                "D": "các buổi biểu diễn (danh từ số nhiều)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. In addition to</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Ngay sau chỗ trống là cụm danh từ <code>a larger theater</code> (một nhà hát lớn hơn), không có dấu phẩy chen giữa; vế sau nêu thêm một điểm nâng cấp khác (<code>the new planetarium will feature an upgraded digital projection system</code>).<br>• <strong>Lý do chọn:</strong> Ta cần một <strong>cụm giới từ</strong> mang nghĩa bổ sung đứng trước cụm danh từ theo cấu trúc <code>In addition to + N/NP, S + V</code> (Bên cạnh / Ngoài ... ra thì ...). Chọn <strong>In addition to</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. In particular</strong> (cụm trạng từ: đặc biệt là — không có giới từ theo sau nên không gắn trực tiếp trước cụm danh từ <code>a larger theater</code> và sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. In agreement with</strong> (cụm giới từ: đồng tình / phù hợp với — sai hoàn toàn về nghĩa)<br>&nbsp;&nbsp;– <strong>D. For instance</strong> (cụm trạng từ: ví dụ như — cần dấu phẩy theo sau và không diễn tả ý bổ sung hai tính năng mới).<br><strong>Dịch câu:</strong> <em>Bên cạnh một nhà hát lớn hơn, cung thiên văn mới sẽ được trang bị hệ thống trình chiếu kỹ thuật số nâng cấp.</em>",
              "clues": [
                "a larger theater",
                "the new planetarium will feature an upgraded digital projection system"
              ],
              "optionMeanings": {
                "A": "bên cạnh / ngoài ... ra (cụm giới từ)",
                "B": "đặc biệt là (cụm trạng từ)",
                "C": "đồng tình / phù hợp với (cụm giới từ)",
                "D": "ví dụ như (cụm trạng từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước liệt kê các hạng mục mới của cung thiên văn bằng thì tương lai (<code>will feature an upgraded digital projection system</code>). Câu liền sau tiếp tục nói về trải nghiệm tương lai của du khách (<code>Visitors will be able to see... and explore... through new, interactive displays</code>).<br>• <strong>Lý do chọn:</strong> Đáp án <strong>D</strong> (<em>There will be room for three short-term exhibits as well</em> — Cũng sẽ có không gian cho ba triển lãm ngắn hạn nữa) giữ nguyên thì tương lai và dùng cụm bổ sung <code>as well</code> (cũng) để nối tiếp mạch giới thiệu các tiện ích, không gian trưng bày mới.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Hiện có ba bảo tàng khác trong khu vực Mayfield</em>) lạc đề sang các bảo tàng khác<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Lượng khách đến cung thiên văn đã tăng trong những năm gần đây</em>) nói về thống kê quá khứ, làm đứt mạch mô tả cơ sở mới<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Việc lập kế hoạch cho cung thiên văn mới bắt đầu từ năm năm trước</em>) quay ngược về lịch sử dự án, không nối được với hệ thống chiếu và màn hình tương tác xung quanh.<br><strong>Dịch câu:</strong> <em>Cũng sẽ có không gian cho ba triển lãm ngắn hạn nữa.</em>",
              "clues": [
                "will feature an upgraded digital projection system",
                "and explore",
                "through new, interactive displays"
              ],
              "optionMeanings": {
                "A": "Hiện có ba bảo tàng khác trong khu vực Mayfield.",
                "B": "Lượng khách đến cung thiên văn đã tăng lên trong những năm gần đây.",
                "C": "Việc lập kế hoạch cho cung thiên văn mới đã bắt đầu từ năm năm trước.",
                "D": "Cũng sẽ có không gian cho ba triển lãm ngắn hạn nữa."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to see</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Ngay trước chỗ trống là cụm <code>Visitors will be able</code> và phía sau là tân ngữ <code>the night sky more clearly and explore...</code>.<br>• <strong>Lý do chọn:</strong> Theo cấu trúc cố định <code>be able to + V (nguyên mẫu)</code> (có thể làm gì), sau <code>will be able</code> bắt buộc dùng động từ nguyên mẫu có <code>to</code> là <strong>to see</strong> (đồng thời song song với động từ <code>explore</code> sau <code>and</code>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. will see</strong> (thừa trợ động từ tương lai, sai cấu trúc <code>be able to V</code>)<br>&nbsp;&nbsp;– <strong>C. who saw</strong> (mệnh đề quan hệ chia quá khứ — sai ngữ pháp hoàn toàn sau <code>be able</code>)<br>&nbsp;&nbsp;– <strong>D. by seeing</strong> (giới từ + V-ing — không đi sau <code>be able</code>).<br><strong>Dịch câu:</strong> <em>Du khách sẽ có thể ngắm nhìn bầu trời đêm rõ nét hơn và khám phá các hành tinh, thiên hà khác thông qua các màn hình tương tác mới.</em>",
              "clues": [
                "Visitors will be able",
                "the night sky more clearly and explore"
              ],
              "optionMeanings": {
                "A": "ngắm nhìn / thấy (động từ nguyên mẫu có to)",
                "B": "sẽ thấy (động từ thì tương lai đơn)",
                "C": "người đã thấy (mệnh đề quan hệ quá khứ)",
                "D": "bằng cách nhìn thấy (giới từ + V-ing)"
              }
            }
          ],
          "vocab": [
            {
              "w": "planetarium",
              "pos": "n",
              "m": "cung thiên văn"
            },
            {
              "w": "underway",
              "pos": "adj",
              "m": "đang được tiến hành, đang thi công"
            },
            {
              "w": "facility",
              "pos": "n",
              "m": "cơ sở vật chất, công trình"
            },
            {
              "w": "complex",
              "pos": "n",
              "m": "khu phức hợp"
            },
            {
              "w": "projection",
              "pos": "n",
              "m": "hình ảnh chiếu, phép chiếu"
            },
            {
              "w": "exhibit",
              "pos": "n",
              "m": "cuộc triển lãm, vật trưng bày"
            },
            {
              "w": "interactive",
              "pos": "adj",
              "m": "có tính tương tác"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. return</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đây là email trả lời tự động (<code>AUTOMATIC REPLY</code>). Câu liền trước thông báo người gửi sẽ vắng mặt khỏi văn phòng cho đến hết ngày 31/1 (<code>I will be out of the office until 31 January</code>). Chỗ trống đứng trong mệnh đề thời gian <code>when I [131]</code>.<br>• <strong>Lý do chọn:</strong> Trong mẫu thư báo vắng mặt, người gửi sẽ phản hồi tin nhắn ngay khi <strong>quay trở lại</strong> làm việc → chọn nội động từ <strong>return</strong> (trở lại).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. recover</strong> (v: bình phục / hồi phục — bài không hề đề cập người gửi bị ốm)<br>&nbsp;&nbsp;– <strong>C. begin</strong> (v: bắt đầu — tối nghĩa vì không rõ bắt đầu việc gì)<br>&nbsp;&nbsp;– <strong>D. finish</strong> (v: hoàn thành — không khớp ngữ cảnh vắng mặt khỏi văn phòng).<br><strong>Dịch câu:</strong> <em>Tôi sẽ phản hồi tin nhắn của bạn khi tôi quay trở lại.</em>",
              "clues": [
                "AUTOMATIC REPLY",
                "I will be out of the office until 31 January"
              ],
              "optionMeanings": {
                "A": "bình phục / hồi phục (động từ)",
                "B": "quay trở lại (động từ)",
                "C": "bắt đầu (động từ)",
                "D": "hoàn thành (động từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. immediate</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa ngoại động từ <code>need</code> và danh từ không đếm được <code>assistance</code> (sự hỗ trợ): <code>If you need [132] assistance</code>.<br>• <strong>Lý do chọn:</strong> Trước danh từ <code>assistance</code> cần một <strong>tính từ</strong> để bổ nghĩa. Cụm từ cố định <code>immediate assistance</code> có nghĩa là \"sự hỗ trợ ngay lập tức / khẩn cấp\" → chọn <strong>immediate</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. immediately</strong> (adv: ngay lập tức — trạng từ không đứng trực tiếp bổ nghĩa cho danh từ <code>assistance</code>)<br>&nbsp;&nbsp;– <strong>C. immediacy</strong> (n số ít: tính cấp bách — không ghép thành danh từ ghép tự nhiên trước <code>assistance</code>)<br>&nbsp;&nbsp;– <strong>D. immediacies</strong> (n số nhiều — sai từ loại và không hợp cấu trúc).<br><strong>Dịch câu:</strong> <em>Nếu bạn cần sự hỗ trợ ngay lập tức, vui lòng liên hệ với Susan Lewis, trợ lý hành chính của tôi, qua địa chỉ slewis@blaireaccounting.ca.</em>",
              "clues": [
                "need",
                "assistance"
              ],
              "optionMeanings": {
                "A": "ngay lập tức / khẩn cấp (tính từ)",
                "B": "ngay lập tức (trạng từ)",
                "C": "tính cấp bách (danh từ số ít)",
                "D": "những tính cấp bách (danh từ số nhiều)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. also</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước đưa ra cách liên hệ thứ nhất với cô Susan Lewis là qua email (<code>at slewis@blaireaccounting.ca</code>). Câu chứa [133] đưa ra cách liên hệ thứ hai là gọi điện thoại trực tiếp (<code>call her directly at 416-555-0193</code>).<br>• <strong>Lý do chọn:</strong> Cần một trạng từ mang nghĩa bổ sung thêm lựa chọn, đứng giữa động từ khiếm khuyết <code>can</code> và động từ chính <code>call</code> → chọn <strong>also</strong> (cũng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. lightly</strong> (adv: một cách nhẹ nhàng — sai hoàn toàn về nghĩa khi đi với <code>call</code>)<br>&nbsp;&nbsp;– <strong>C. similarly</strong> (adv: tương tự như vậy — thường dùng nối hai ý có tính chất giống nhau hơn là bổ sung thêm một kênh liên lạc)<br>&nbsp;&nbsp;– <strong>D. again</strong> (adv: một lần nữa — vô lý vì người nhận chưa gọi cho cô Lewis lần nào).<br><strong>Dịch câu:</strong> <em>Bạn cũng có thể gọi trực tiếp cho cô ấy theo số 416-555-0193.</em>",
              "clues": [
                "at slewis@blaireaccounting.ca",
                "call her directly at 416-555-0193"
              ],
              "optionMeanings": {
                "A": "cũng (trạng từ)",
                "B": "một cách nhẹ nhàng (trạng từ)",
                "C": "tương tự như vậy (trạng từ)",
                "D": "một lần nữa (trạng từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai câu liền trước lần lượt cung cấp địa chỉ email và số điện thoại trực tiếp của trợ lý hành chính Susan Lewis (<code>Susan Lewis</code> / <code>her</code>) để người nhận liên hệ khi cần gấp.<br>• <strong>Lý do chọn:</strong> Đáp án <strong>D</strong> (<em>Ms. Lewis is in the office on weekdays from 9 A.M. to 5 P.M.</em> — Cô Lewis làm việc tại văn phòng vào các ngày trong tuần từ 9 giờ sáng đến 5 giờ chiều) bổ sung khung giờ liên hệ của đúng đối tượng <code>Ms. Lewis</code> vừa nhắc ở câu trước, khép lại thư trả lời tự động rất hợp lý.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Bà Blaire sẽ quay lại văn phòng sớm hơn dự kiến</em>) sai ngôi kể (người viết chính là Jean Blaire đang xưng <code>I</code>, lại tự gọi mình ở ngôi thứ ba <code>Ms. Blaire</code>) và mâu thuẫn với mốc <code>until 31 January</code><br>&nbsp;&nbsp;– <strong>B</strong> (<em>Hãy ghé thăm chúng tôi nếu bạn có dịp đến Toronto</em>) lạc đề so với mục đích thông báo vắng mặt<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Việc thuê một kế toán tiền lương và thuế có năng lực là rất cần thiết</em>) không liên quan gì đến mạch hướng dẫn liên hệ.<br><strong>Dịch câu:</strong> <em>Cô Lewis làm việc tại văn phòng vào các ngày trong tuần từ 9 giờ sáng đến 5 giờ chiều.</em>",
              "clues": [
                "Susan Lewis",
                "her"
              ],
              "optionMeanings": {
                "A": "Bà Blaire sẽ quay lại văn phòng sớm hơn dự kiến.",
                "B": "Hãy ghé thăm chúng tôi nếu bạn có dịp đến Toronto.",
                "C": "Việc thuê một kế toán tiền lương và thuế có năng lực là rất cần thiết.",
                "D": "Cô Lewis làm việc tại văn phòng vào các ngày trong tuần từ 9 giờ sáng đến 5 giờ chiều."
              }
            }
          ],
          "vocab": [
            {
              "w": "accounting",
              "pos": "n",
              "m": "kế toán, công ty kế toán"
            },
            {
              "w": "out of the office",
              "pos": "phr",
              "m": "vắng mặt tại văn phòng, đi công tác/nghỉ phép"
            },
            {
              "w": "respond",
              "pos": "v",
              "m": "phản hồi, trả lời"
            },
            {
              "w": "immediate assistance",
              "pos": "phr",
              "m": "sự hỗ trợ khẩn cấp/ngay lập tức"
            },
            {
              "w": "administrative assistant",
              "pos": "phr",
              "m": "trợ lý hành chính"
            },
            {
              "w": "weekday",
              "pos": "n",
              "m": "ngày trong tuần (thứ Hai đến thứ Sáu)"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. have opened</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phải đọc xuyên suốt tới hai câu cuối của thông báo: <code>Our new space is substantially larger but offers the same wide selection of items</code> (chia hiện tại đơn) và <code>Make sure to stop by and check out our new location today!</code> (Hãy nhớ ghé thăm địa điểm mới <strong>ngay hôm nay</strong>!). Điều này khẳng định cửa hàng thứ hai <strong>đã khai trương và đang hoạt động rồi</strong>.<br>• <strong>Lý do chọn:</strong> Thì <strong>Hiện tại hoàn thành</strong> (<strong>have opened</strong>) được dùng để thông báo một tin tức vừa mới hoàn tất và có kết quả ngay ở hiện tại (khách có thể ghé thăm ngay hôm nay).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. will open</strong> (tương lai đơn: sẽ mở — mâu thuẫn vì cửa hàng đã mở và đón khách ngay hôm nay)<br>&nbsp;&nbsp;– <strong>B. can open</strong> (có thể mở — sai sắc thái vì đây là thông báo chính thức đã mở cửa)<br>&nbsp;&nbsp;– <strong>C. are opening</strong> (hiện tại tiếp diễn chỉ dự định sắp mở — không khớp bằng <code>have opened</code> khi câu sau dùng hiện tại đơn <code>offers</code> và mời khách ghé <code>today</code>).<br><strong>Dịch câu:</strong> <em>Chúng tôi rất vui mừng thông báo rằng chúng tôi đã khai trương cửa hàng Metro Coffee thứ hai!</em>",
              "clues": [
                "Make sure to stop by and check out our new location today!"
              ],
              "optionMeanings": {
                "A": "sẽ khai trương / mở cửa (tương lai đơn)",
                "B": "có thể mở cửa (động từ khiếm khuyết)",
                "C": "sắp mở cửa (hiện tại tiếp diễn)",
                "D": "đã khai trương / mở cửa (hiện tại hoàn thành)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. business</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước cho biết cửa hàng vừa mở rộng thực đơn thêm các loại bánh nướng bên cạnh cà phê (<code>expanded our offerings to include baked goods as well as coffee</code>). Câu liền sau nói <code>To keep up with demand, we decided that a second store was necessary</code> (Để đáp ứng nhu cầu, chúng tôi quyết định cần mở cửa hàng thứ hai).<br>• <strong>Lý do chọn:</strong> Nhờ mở rộng thực đơn nên lượng khách hàng / doanh số / hoạt động kinh doanh tăng mạnh (<code>has increased significantly</code>). Danh từ không đếm được <strong>business</strong> (hoạt động kinh doanh / lượng khách buôn bán) khớp hoàn toàn với kết quả và động từ số ít <code>has increased</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. debt</strong> (n: khoản nợ — nếu nợ tăng thì không hợp lý với tin vui mở rộng cửa hàng nhờ thêm bánh nướng)<br>&nbsp;&nbsp;– <strong>B. payroll</strong> (n: bảng lương / quỹ lương — không phải lý do trực tiếp nối với cụm <code>keep up with demand</code>)<br>&nbsp;&nbsp;– <strong>D. investment</strong> (n: khoản đầu tư — sai logic nhân quả từ việc mở rộng thực đơn).<br><strong>Dịch câu:</strong> <em>Nhờ đó, hoạt động kinh doanh của chúng tôi đã tăng trưởng đáng kể.</em>",
              "clues": [
                "we recently expanded our offerings to include baked goods as well as coffee.",
                "has increased significantly. To keep up with demand"
              ],
              "optionMeanings": {
                "A": "khoản nợ (danh từ)",
                "B": "bảng lương / quỹ lương (danh từ)",
                "C": "hoạt động kinh doanh / lượng khách (danh từ)",
                "D": "khoản đầu tư (danh từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước vừa nhắc đến việc quyết định mở cửa hàng thứ hai (<code>a second store</code>). Hai câu liền sau mô tả không gian mới (<code>Our new space</code>) và mời khách ghé thăm địa điểm mới (<code>check out our new location today</code>), nhưng trước [137] chưa hề nêu địa chỉ/vị trí của cửa hàng mới.<br>• <strong>Lý do chọn:</strong> Đáp án <strong>D</strong> (<em>It is located two miles away in the historic district</em> — Cửa hàng tọa lạc cách đây hai dặm tại khu phố cổ) dùng đại từ <code>It</code> quy chiếu chính xác về <code>a second store</code> ở câu trước và cung cấp vị trí cụ thể làm tiền đề cho cụm <code>our new location</code> ở câu cuối.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Metro Coffee đã gắn bó với cộng đồng suốt chín năm</em>) nói về lịch sử thương hiệu, không giới thiệu cửa hàng mới<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Chúng tôi rang hạt cà phê ngay tại chỗ</em>) lạc mạch sang quy trình pha chế<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Nhiều người thích ăn bánh ngọt khi uống cà phê</em>) là nhận xét chung chung, không nối kết câu trước và câu sau.<br><strong>Dịch câu:</strong> <em>Cửa hàng tọa lạc cách đây hai dặm tại khu phố cổ.</em>",
              "clues": [
                "a second store",
                "Our new space",
                "check out our new location today"
              ],
              "optionMeanings": {
                "A": "Metro Coffee đã gắn bó với cộng đồng suốt chín năm qua.",
                "B": "Chúng tôi rang hạt cà phê ngay tại chỗ.",
                "C": "Nhiều người thích ăn bánh ngọt khi thưởng thức một tách cà phê.",
                "D": "Cửa hàng tọa lạc cách đây hai dặm tại khu phố cổ."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. larger</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ liên kết <code>is</code> và trạng từ chỉ mức độ <code>substantially</code> (đáng kể) trong câu đối chiếu không gian cửa hàng mới với cửa hàng cũ: <code>Our new space is substantially [138] but offers the same wide selection of items</code>.<br>• <strong>Lý do chọn:</strong> Trạng từ nhấn mạnh mức độ như <code>substantially / significantly / much / far</code> chuyên đứng trước <strong>tính từ so sánh hơn</strong> để làm rõ mức độ chênh lệch. Do đang so sánh ngầm không gian mới với cửa hàng đầu tiên, ta chọn <strong>larger</strong> (<code>substantially larger</code> = rộng lớn hơn đáng kể).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. large</strong> (adj nguyên thể — không đi cùng trạng từ bổ trợ so sánh <code>substantially</code> trong ngữ cảnh so sánh hai cửa hàng)<br>&nbsp;&nbsp;– <strong>C. largely</strong> (adv: phần lớn / chủ yếu — sai từ loại sau động từ liên kết <code>is</code>)<br>&nbsp;&nbsp;– <strong>D. largest</strong> (adj so sánh nhất — thiếu mạo từ <code>the</code> và chỉ có 2 cửa hàng nên không dùng so sánh nhất).<br><strong>Dịch câu:</strong> <em>Không gian mới của chúng tôi rộng lớn hơn đáng kể nhưng vẫn phục vụ đầy đủ các mặt hàng phong phú như cũ.</em>",
              "clues": [
                "substantially"
              ],
              "optionMeanings": {
                "A": "rộng lớn (tính từ nguyên thể)",
                "B": "rộng lớn hơn (tính từ so sánh hơn)",
                "C": "phần lớn / chủ yếu (trạng từ)",
                "D": "rộng lớn nhất (tính từ so sánh nhất)"
              }
            }
          ],
          "vocab": [
            {
              "w": "announce",
              "pos": "v",
              "m": "thông báo"
            },
            {
              "w": "expand",
              "pos": "v",
              "m": "mở rộng"
            },
            {
              "w": "offerings",
              "pos": "n",
              "m": "các sản phẩm/dịch vụ cung cấp"
            },
            {
              "w": "significantly",
              "pos": "adv",
              "m": "đáng kể"
            },
            {
              "w": "keep up with demand",
              "pos": "phr",
              "m": "đáp ứng kịp nhu cầu"
            },
            {
              "w": "historic district",
              "pos": "phr",
              "m": "khu phố cổ, khu di tích lịch sử"
            },
            {
              "w": "substantially",
              "pos": "adv",
              "m": "đáng kể, nhiều (về quy mô)"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Therefore</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nêu nguyên nhân: Khách sạn Ferrese sẽ đăng cai Hội nghị Global Shipping Partners suốt tuần tới (<code>will be hosting the Global Shipping Partners Conference next week</code>). Câu chứa [139] nêu hệ quả: ban quản lý dự kiến đón lượng khách đông hơn nhiều ở các nhà hàng và cửa hàng quà tặng (<code>expects to see many more customers...</code>).<br>• <strong>Lý do chọn:</strong> Chỗ trống đứng đầu câu, ngăn cách với mệnh đề chính bằng dấu phẩy và nối hai câu có quan hệ <strong>nguyên nhân – kết quả</strong> → chọn trạng từ liên kết <strong>Therefore</strong> (Do đó / Vì vậy).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. If not</strong> (Nếu không thì — chỉ điều kiện phủ định, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. After all</strong> (Suy cho cùng / Dù sao đi nữa — dùng để đưa ra lý do giải thích cho ý trước chứ không dẫn ra kết quả)<br>&nbsp;&nbsp;– <strong>D. In the meantime</strong> (Trong lúc chờ đợi — diễn tả hành động song song về thời gian, không mang nghĩa nhân quả).<br><strong>Dịch câu:</strong> <em>Do đó, ban quản lý dự kiến sẽ đón tiếp lượng khách đông hơn nhiều tại các nhà hàng và cửa hàng quà tặng của khách sạn.</em>",
              "clues": [
                "will be hosting the Global Shipping Partners Conference next week",
                "expects to see many more customers"
              ],
              "optionMeanings": {
                "A": "Nếu không thì (liên từ điều kiện phủ định)",
                "B": "Suy cho cùng / Dù sao đi nữa (trạng từ liên kết)",
                "C": "Do đó / Vì vậy (trạng từ liên kết)",
                "D": "Trong lúc chờ đợi / Trong khi đó (cụm trạng từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nêu các bộ phận trong khách sạn sẽ đông khách hơn (<code>the hotel's restaurants and gift shops</code>). Câu liền sau nói về việc thuê nhân viên thời vụ để đáp ứng <strong>những nhu cầu gia tăng này</strong> (<code>these increased demands</code> — số nhiều).<br>• <strong>Lý do chọn:</strong> Đáp án <strong>D</strong> (<em>The business center will also be busier than usual</em> — Trung tâm dịch vụ doanh nhân cũng sẽ bận rộn hơn thường lệ) dùng trạng từ bổ sung <code>also</code> để liệt kê thêm một khu vực khác bị quá tải, liên kết chặt chẽ với câu trước và làm rõ cụm <code>these increased demands</code> ở câu sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Việc cải tạo nhà hàng gần như đã hoàn tất</em>) lạc đề khỏi nội dung chuẩn bị nhân sự cho hội nghị<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Đơn đăng ký hội nghị đã được đăng trực tuyến</em>) không liên quan đến khối lượng công việc nội bộ của nhân viên khách sạn<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Các đơn ứng tuyển sẽ được xét duyệt vào cuối tuần này</em>) sai trình tự vì việc thuê nhân viên thời vụ mới được đề cập ở câu <em>liền sau</em>.<br><strong>Dịch câu:</strong> <em>Trung tâm dịch vụ doanh nhân cũng sẽ bận rộn hơn thường lệ.</em>",
              "clues": [
                "the hotel's restaurants and gift shops",
                "these increased demands"
              ],
              "optionMeanings": {
                "A": "Việc cải tạo nhà hàng gần như đã hoàn tất.",
                "B": "Các mẫu đơn đăng ký hội nghị đã được đăng trực tuyến.",
                "C": "Các đơn ứng tuyển sẽ được xét duyệt vào cuối tuần này.",
                "D": "Trung tâm dịch vụ doanh nhân cũng sẽ bận rộn hơn thường lệ."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. we</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Tiêu đề bản ghi nhớ ghi rõ <code>To: All Ferrese Hotel Employees • From: Sergio Prieto, Hotel Manager</code> (Quản lý khách sạn gửi toàn thể nhân viên). Câu liền sau tiếp tục dùng tính từ sở hữu ngôi thứ nhất số nhiều <code>our</code> (<code>help them learn our routines</code>).<br>• <strong>Lý do chọn:</strong> Chỗ trống làm chủ ngữ trong mệnh đề <code>to ensure that [141] can meet these increased demands</code>. Vì người quản lý đang nói thay mặt toàn thể tập thể khách sạn (bao gồm cả mình và các nhân viên), đại từ nhân xưng chính xác là <strong>we</strong> (chúng ta).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. it</strong> (nó — đại từ số ít không có danh từ thay thế phù hợp gần nhất và lệch với tính từ sở hữu <code>our</code> ở câu sau)<br>&nbsp;&nbsp;– <strong>C. both</strong> (cả hai — không quy chiếu về hai đối tượng cụ thể nào)<br>&nbsp;&nbsp;– <strong>D. something</strong> (một thứ gì đó — sai nghĩa hoàn toàn, không thể làm chủ thể đáp ứng nhu cầu khách hàng).<br><strong>Dịch câu:</strong> <em>Tôi sẽ thuê nhân viên thời vụ để đảm bảo rằng chúng ta có thể đáp ứng những nhu cầu gia tăng này.</em>",
              "clues": [
                "To: All Ferrese Hotel Employees • From: Sergio Prieto, Hotel Manager"
              ],
              "optionMeanings": {
                "A": "nó (đại từ ngôi thứ 3 số ít)",
                "B": "chúng ta (đại từ nhân xưng chủ ngữ)",
                "C": "cả hai (đại từ)",
                "D": "một thứ gì đó (đại từ bất định)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. routines</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>learn our</code> trong lời dặn nhân viên chính thức hướng dẫn nhân viên thời vụ (<code>help them learn our [142] when they are here</code>). Câu sau giải thích mục đích là giúp mọi hoạt động vận hành trơn tru (<code>ensure that all operations run smoothly</code>).<br>• <strong>Lý do chọn:</strong> Danh từ <strong>routines</strong> (các quy trình / nề nếp công việc thường ngày) kết hợp tự nhiên với <code>learn our routines</code> và trực tiếp giúp hoạt động khách sạn diễn ra suôn sẻ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. lines</strong> (n: hàng ngũ / dòng chữ / lời thoại — sai ngữ cảnh vận hành khách sạn)<br>&nbsp;&nbsp;– <strong>B. steps</strong> (n: các bước đi / bậc thang — không diễn đạt trọn vẹn nề nếp vận hành hàng ngày như <code>routines</code>)<br>&nbsp;&nbsp;– <strong>C. names</strong> (n: tên gọi — việc biết tên nhân viên không trực tiếp đảm bảo <code>all operations run smoothly</code>).<br><strong>Dịch câu:</strong> <em>Vui lòng dành thời gian hướng dẫn họ làm quen với các quy trình làm việc thường ngày của chúng ta khi họ đến làm việc.</em>",
              "clues": [
                "learn our",
                "ensure that all operations run smoothly"
              ],
              "optionMeanings": {
                "A": "hàng ngũ / dòng chữ (n số nhiều)",
                "B": "các bước đi / bậc thang (n số nhiều)",
                "C": "tên gọi (n số nhiều)",
                "D": "các quy trình / nề nếp thường ngày (n số nhiều)"
              }
            }
          ],
          "vocab": [
            {
              "w": "host",
              "pos": "v",
              "m": "đăng cai, tổ chức (sự kiện/hội nghị)"
            },
            {
              "w": "temporary staff",
              "pos": "phr",
              "m": "nhân viên thời vụ, nhân viên tạm thời"
            },
            {
              "w": "meet demands",
              "pos": "phr",
              "m": "đáp ứng nhu cầu"
            },
            {
              "w": "routine",
              "pos": "n",
              "m": "quy trình làm việc thường ngày"
            },
            {
              "w": "operation",
              "pos": "n",
              "m": "hoạt động vận hành"
            },
            {
              "w": "run smoothly",
              "pos": "phr",
              "m": "diễn ra suôn sẻ, vận hành trơn tru"
            },
            {
              "w": "take place",
              "pos": "phr",
              "m": "diễn ra"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. purchase</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trong cụm <code>completed the [143] of an office building</code>. Đọc tiếp các câu sau có hai manh mối then chốt: tòa nhà này từng là trụ sở của Brickhall Insurance (tức là tòa nhà có sẵn) và lời CEO Gloria Rubirosa khẳng định <code>Our decision to acquire the building</code> (quyết định mua lại tòa nhà).<br>• <strong>Lý do chọn:</strong> Động từ <code>acquire</code> (mua lại / thâu tóm) ở câu sau đồng nghĩa trực tiếp với danh từ <strong>purchase</strong> (việc mua lại) → chọn <strong>purchase</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. construction</strong> (n: việc xây dựng — mâu thuẫn vì tòa nhà trước đó đã là trụ sở của Brickhall Insurance)<br>&nbsp;&nbsp;– <strong>B. cleaning</strong> (n: việc dọn dẹp vệ sinh — không khớp với thông cáo chuyển trụ sở và động từ <code>acquire</code>)<br>&nbsp;&nbsp;– <strong>C. inspection</strong> (n: việc kiểm tra / thanh tra — không tương ứng với <code>acquire the building</code>).<br><strong>Dịch câu:</strong> <em>Zura Technology Solutions (ZTS) hôm nay thông báo rằng công ty đã hoàn tất việc mua lại một tòa nhà văn phòng tọa lạc tại số 425 đường Van Kirk ở Dallas.</em>",
              "clues": [
                "Our decision to acquire the building"
              ],
              "optionMeanings": {
                "A": "việc xây dựng (n)",
                "B": "việc dọn dẹp vệ sinh (n)",
                "C": "việc kiểm tra / thanh tra (n)",
                "D": "việc mua lại (n)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. primary</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa sở hữu cách <code>ZTS's</code> và cụm danh từ <code>base of operations</code> (cơ sở hoạt động). Các câu sau nhắc đến việc chuyển dời từ Fort Worth (<code>relocation from Fort Worth</code>), cam kết lâu dài với Dallas (<code>ongoing commitment</code>) và gọi đây là ngôi nhà mới (<code>our new home in Dallas</code>).<br>• <strong>Lý do chọn:</strong> Cụm danh từ chuyên ngành kinh doanh <code>primary base of operations</code> mang nghĩa \"cơ sở hoạt động chính / trụ sở chính\" → chọn tính từ <strong>primary</strong> (chính / chủ yếu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. voluntary</strong> (adj: tự nguyện — sai nghĩa khi mô tả trụ sở công ty)<br>&nbsp;&nbsp;– <strong>C. short-term</strong> (adj: ngắn hạn — mâu thuẫn với việc mua hẳn tòa nhà và <code>ongoing commitment</code>)<br>&nbsp;&nbsp;– <strong>D. occasional</strong> (adj: thỉnh thoảng — trái ngược với vai trò trụ sở chính lâu dài).<br><strong>Dịch câu:</strong> <em>Tòa nhà này, nơi gần đây nhất từng là trụ sở chính của Brickhall Insurance, sẽ đóng vai trò là cơ sở hoạt động chính của ZTS.</em>",
              "clues": [
                "ZTS's",
                "base of operations",
                "relocation from Fort Worth"
              ],
              "optionMeanings": {
                "A": "tự nguyện (adj)",
                "B": "chính / chủ yếu (adj)",
                "C": "ngắn hạn (adj)",
                "D": "thỉnh thoảng / không thường xuyên (adj)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước thông báo thời điểm hoàn tất việc chuyển địa điểm (<code>The company's relocation from Fort Worth is expected to be complete...</code>). Câu liền sau trích dẫn lời của CEO ZTS (<code>said Gloria Rubirosa, ZTS's CEO</code>) giải thích ý nghĩa dài hạn của quyết định mua tòa nhà (thể hiện cam kết và giúp phục vụ khách hàng, đối tác tốt hơn).<br>• <strong>Lý do chọn:</strong> Đáp án <strong>A</strong> (<em>ZTS's leadership team sees the move as strategic</em> — Đội ngũ lãnh đạo của ZTS xem bước chuyển dời này mang tính chiến lược) kết nối xuất sắc cả hai phía: <code>the move</code> quy chiếu về <code>relocation</code> ở câu trước, còn <code>ZTS's leadership team</code> và <code>strategic</code> mở đường trực tiếp cho phát biểu giải thích của nữ CEO ngay câu sau.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>Ví dụ, công ty cung cấp nhiều dịch vụ cho doanh nghiệp nhỏ</em>) sai liên kết vì câu trước không hề nói về danh mục dịch vụ của ZTS<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Chỉ có vài địa điểm trống ở khu phố Main Street</em>) sai địa danh vì tòa nhà nằm trên đường Van Kirk<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Hơn 15.000 người đang làm việc cho ZTS trên toàn thế giới</em>) là số liệu nhân sự rời rạc, không nối mạch giữa việc chuyển trụ sở và lời CEO.<br><strong>Dịch câu:</strong> <em>Đội ngũ lãnh đạo của ZTS xem bước chuyển dời này mang tính chiến lược.</em>",
              "clues": [
                "The company's relocation from Fort Worth is expected to be complete",
                "said Gloria Rubirosa, ZTS's CEO"
              ],
              "optionMeanings": {
                "A": "Đội ngũ lãnh đạo của ZTS xem bước chuyển dời này mang tính chiến lược.",
                "B": "Ví dụ, công ty cung cấp nhiều dịch vụ cho các doanh nghiệp nhỏ.",
                "C": "Chỉ có vài địa điểm trống ở khu phố Main Street.",
                "D": "Hơn 15.000 người đang làm việc cho ZTS trên toàn thế giới."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. will continue</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trong bài, quá trình chuyển trụ sở sang Dallas chưa hoàn thành mà dự kiến xong vào cuối năm (<code>will serve</code>, <code>is expected to be complete by the end of the calendar year</code>, <code>will enable</code>). Chỗ trống làm động từ chính sau chủ ngữ <code>we</code> trong câu phát biểu hướng tới thời điểm sau khi đã chuyển sang trụ sở mới: <code>From our new home in Dallas, we [146] to work hard...</code>.<br>• <strong>Lý do chọn:</strong> Diễn tả cam kết và hành động sẽ tiếp tục thực hiện trong tương lai tại trụ sở mới, đồng bộ thì với <code>will serve</code> và <code>will enable</code> → chọn thì tương lai đơn <strong>will continue</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. continued</strong> (quá khứ đơn — sai mốc thời gian vì công ty chưa chuyển tới Dallas)<br>&nbsp;&nbsp;– <strong>B. continuing</strong> (hiện tại phân từ V-ing — thiếu trợ động từ <code>be</code> nên không thể làm động từ chính chia thì cho mệnh đề)<br>&nbsp;&nbsp;– <strong>C. would have continued</strong> (điều kiện loại 3 / giả định trái thực tế trong quá khứ — sai hoàn toàn ngữ cảnh).<br><strong>Dịch câu:</strong> <em>\"Từ ngôi nhà mới tại Dallas, chúng tôi sẽ tiếp tục làm việc chăm chỉ để đáp ứng nhu cầu của từng khách hàng trên khắp thế giới.\"</em>",
              "clues": [
                "will serve",
                "is expected to be complete by the end of the calendar year",
                "will enable"
              ],
              "optionMeanings": {
                "A": "đã tiếp tục (V-ed / quá khứ đơn)",
                "B": "đang tiếp tục (V-ing / hiện tại phân từ)",
                "C": "đã có thể tiếp tục (điều kiện loại 3)",
                "D": "sẽ tiếp tục (tương lai đơn)"
              }
            }
          ],
          "vocab": [
            {
              "w": "headquarters",
              "pos": "n",
              "m": "trụ sở chính"
            },
            {
              "w": "base of operations",
              "pos": "phr",
              "m": "cơ sở hoạt động chính, trung tâm điều hành"
            },
            {
              "w": "relocation",
              "pos": "n",
              "m": "việc di dời địa điểm, chuyển trụ sở"
            },
            {
              "w": "strategic",
              "pos": "adj",
              "m": "mang tính chiến lược"
            },
            {
              "w": "acquire",
              "pos": "v",
              "m": "mua lại, thâu tóm (tòa nhà/tài sản)"
            },
            {
              "w": "ongoing commitment",
              "pos": "phr",
              "m": "cam kết lâu dài, liên tục"
            },
            {
              "w": "stakeholder",
              "pos": "n",
              "m": "bên liên quan"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. us</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau giới từ <code>with</code>; các câu tiếp theo trong thông báo đều dùng ngôi thứ nhất số nhiều (<code>We hope...</code>, <code>our best prices</code>, <code>our exclusive travelers' lounge</code>) vì hãng hàng không Sky Air đang nói trực tiếp với hành khách.<br>• <strong>Lý do chọn:</strong> Sau giới từ <code>with</code> bắt buộc dùng đại từ tân ngữ; kết hợp với chủ thể phát ngôn là ngôi thứ nhất số nhiều → chọn <strong>us</strong> (chúng tôi).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. them</strong> (đại từ tân ngữ ngôi thứ 3 số nhiều – \"họ\", sai ngôi quy chiếu với <code>We</code>)<br>&nbsp;&nbsp;– <strong>B. theirs</strong> (đại từ sở hữu ngôi thứ 3 số nhiều – \"của họ\", sai cả ngôi lẫn loại từ)<br>&nbsp;&nbsp;– <strong>D. ours</strong> (đại từ sở hữu ngôi thứ nhất số nhiều – \"của chúng tôi\", không dùng <code>fly with ours</code> khi nói bay cùng hãng hàng không).<br><strong>Dịch câu:</strong> <em>Cảm ơn quý khách đã bay cùng hạng Sky Air First với chúng tôi.</em>",
              "clues": [
                "We hope",
                "our best prices",
                "our exclusive travelers' lounge"
              ],
              "optionMeanings": {
                "A": "họ (đại từ tân ngữ ngôi thứ 3 số nhiều)",
                "B": "của họ (đại từ sở hữu ngôi thứ 3 số nhiều)",
                "C": "chúng tôi (đại từ tân ngữ ngôi thứ 1 số nhiều)",
                "D": "của chúng tôi (đại từ sở hữu ngôi thứ 1 số nhiều)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. by</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước là mệnh đề nêu lợi ích (<code>take advantage of our best prices on future flights</code>), phía sau là cụm danh động từ <code>purchasing a Sky Air First Pass</code> nêu cách thức để đạt được lợi ích đó.<br>• <strong>Lý do chọn:</strong> Cấu trúc cố định <code>by + V-ing</code> diễn tả phương thức/cách thức (\"bằng cách làm gì\") → <code>by purchasing</code> (bằng cách mua).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. at</strong> (giới từ chỉ địa điểm/thời điểm – \"tại/ở\", không dùng chỉ phương thức)<br>&nbsp;&nbsp;– <strong>B. on</strong> (giới từ – <code>on + V-ing</code> mang nghĩa \"ngay khi làm gì\", không hợp nghĩa phương thức ở đây)<br>&nbsp;&nbsp;– <strong>D. to</strong> (giới từ \"tới/để\" – không đi với <code>V-ing</code> để chỉ phương thức; nếu chỉ mục đích phải dùng <code>to + V0</code>).<br><strong>Dịch câu:</strong> <em>Quý khách có thể tận hưởng mức giá tốt nhất cho các chuyến bay trong tương lai bằng cách mua thẻ Sky Air First Pass.</em>",
              "clues": [
                "take advantage of our best prices on future flights",
                "purchasing a Sky Air First Pass"
              ],
              "optionMeanings": {
                "A": "tại / ở (giới từ)",
                "B": "trên / ngay khi (giới từ)",
                "C": "bằng cách (giới từ chỉ phương thức)",
                "D": "tới / để (giới từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. low</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau mạo từ bất định <code>a</code> và trước cụm danh từ <code>annual fee</code> (phí thường niên).<br>• <strong>Lý do chọn:</strong> Vị trí giữa mạo từ <code>a</code> và danh từ cần một tính từ dạng nguyên mẫu để bổ nghĩa → <code>a low annual fee</code> (một mức phí thường niên thấp).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. lowers</strong> (động từ chia ngôi thứ 3 số ít – \"hạ thấp\", sai từ loại)<br>&nbsp;&nbsp;– <strong>C. lowly</strong> (tính từ – \"thấp hèn, bình dân về địa vị/thứ bậc\", không dùng để mô tả chi phí/giá cả)<br>&nbsp;&nbsp;– <strong>D. lowest</strong> (tính từ so sánh nhất – \"thấp nhất\", phải đi kèm mạo từ xác định <code>the</code>, không đi với <code>a</code>).<br><strong>Dịch câu:</strong> <em>Chỉ với một mức phí thường niên thấp, quý khách sẽ nhận được các ưu đãi giảm giá đặc biệt, nâng hạng ghế và quyền sử dụng phòng chờ riêng biệt dành cho hành khách của chúng tôi.</em>",
              "clues": [
                "annual fee"
              ],
              "optionMeanings": {
                "A": "hạ thấp (V chia ngôi thứ 3 số ít)",
                "B": "thấp (adj)",
                "C": "thấp hèn / bình dân (adj)",
                "D": "thấp nhất (adj so sánh nhất)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước đang liệt kê các quyền lợi khi sở hữu thẻ Sky Air First Pass (<code>you will get special discounts, seat upgrades, and the use of our exclusive travelers' lounge</code>); câu liền sau hướng dẫn hành khách hỏi tiếp viên để biết thêm thông tin và lấy đơn đăng ký.<br>• <strong>Lý do chọn:</strong> Phương án <strong>B</strong> (<em>You will also get priority boarding.</em>) lặp lại cấu trúc song song <code>You will also get...</code> với từ nối bổ sung <code>also</code>, tiếp nối hoàn hảo danh sách quyền lợi của thẻ trước lời kêu gọi đăng ký.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Chúng tôi hy vọng quý khách sẽ lại bay Sky Air First</em> – lặp ý câu chúc đầu bài và không bổ sung thông tin về thẻ Pass)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Vui lòng tìm chỗ ngồi ngay lập tức</em> – câu hướng dẫn an toàn, lạc đề so với đoạn quảng cáo thẻ)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Thời gian hoãn chuyến bay sẽ ở mức tối thiểu</em> – nội dung hoàn toàn không liên quan).<br><strong>Dịch câu:</strong> <em>Quý khách cũng sẽ được ưu tiên lên máy bay.</em>",
              "clues": [
                "you will get special discounts, seat upgrades, and the use of our exclusive travelers' lounge"
              ],
              "optionMeanings": {
                "A": "Chúng tôi hy vọng quý khách sẽ lại bay cùng hạng Sky Air First.",
                "B": "Quý khách cũng sẽ được ưu tiên lên máy bay.",
                "C": "Vui lòng tìm chỗ ngồi của quý khách ngay lập tức.",
                "D": "Thời gian hoãn chuyến bay sẽ ở mức tối thiểu."
              }
            }
          ],
          "vocab": [
            {
              "w": "take advantage of",
              "pos": "phr",
              "m": "tận dụng"
            },
            {
              "w": "annual fee",
              "pos": "phr",
              "m": "phí thường niên"
            },
            {
              "w": "seat upgrade",
              "pos": "phr",
              "m": "việc nâng hạng ghế"
            },
            {
              "w": "exclusive",
              "pos": "adj",
              "m": "độc quyền, dành riêng"
            },
            {
              "w": "priority boarding",
              "pos": "phr",
              "m": "lên máy bay ưu tiên"
            },
            {
              "w": "flight attendant",
              "pos": "n",
              "m": "tiếp viên hàng không"
            },
            {
              "w": "application",
              "pos": "n",
              "m": "đơn đăng ký"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. responsible</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước có động từ to-be <code>is now</code>, phía sau là giới từ <code>for</code> kèm loạt danh động từ liệt kê nhiệm vụ công việc (<code>coordinating schedules, booking guests...</code>).<br>• <strong>Lý do chọn:</strong> Cấu trúc cố định quen thuộc trong TOEIC: <code>be responsible for + V-ing/N</code> (chịu trách nhiệm về/làm việc gì) → chọn tính từ <strong>responsible</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. responsive</strong> (tính từ – \"phản hồi nhanh, nhạy bén\", thường đi với giới từ <code>to</code> chứ không đi với <code>for</code>)<br>&nbsp;&nbsp;– <strong>B. responsibly</strong> (trạng từ – \"một cách có trách nhiệm\", sau động từ liên kết <code>be</code> cần tính từ bổ ngữ, không dùng trạng từ)<br>&nbsp;&nbsp;– <strong>C. responding</strong> (V-ing/phân từ hiện tại – \"đang phản hồi\", đi với giới từ <code>to</code>, sai nghĩa và cấu trúc).<br><strong>Dịch câu:</strong> <em>Bà Dees hiện chịu trách nhiệm điều phối lịch trình, mời khách cho chương trình và quản lý quan hệ truyền thông.</em>",
              "clues": [
                "is now",
                "coordinating schedules, booking guests"
              ],
              "optionMeanings": {
                "A": "phản hồi nhanh / nhạy bén (adj)",
                "B": "một cách có trách nhiệm (adv)",
                "C": "đang phản hồi (V-ing / phân từ hiện tại)",
                "D": "chịu trách nhiệm (adj)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. In addition</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đoạn 1 thông báo đài CJOK bổ nhiệm bà Katherine Dees làm nhà sản xuất mới; đoạn 2 tiếp tục thông báo đài tuyển thêm biên tập viên âm thanh Virginia Thacker và trợ lý sản xuất Reggie Dietrich để hỗ trợ bà.<br>• <strong>Lý do chọn:</strong> Hai đoạn đều liệt kê các nhân sự mới được đài tuyển dụng → cần cụm từ nối mang nghĩa bổ sung thông tin <strong>In addition</strong> (Ngoài ra / Thêm vào đó).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Even so</strong> (mặc dù vậy – chỉ quan hệ tương phản/nhượng bộ, sai logic)<br>&nbsp;&nbsp;– <strong>B. In fact</strong> (thực tế là – dùng để nhấn mạnh hoặc đính chính thông tin vừa nêu, không dùng để thêm danh sách nhân sự khác)<br>&nbsp;&nbsp;– <strong>C. For example</strong> (ví dụ như – việc tuyển 2 nhân sự mới không phải ví dụ minh họa cho trách nhiệm công việc của bà Dees).<br><strong>Dịch câu:</strong> <em>Ngoài ra, đài còn tuyển dụng biên tập viên âm thanh Virginia Thacker và trợ lý sản xuất Reggie Dietrich để hỗ trợ bà Dees trong vai trò mới.</em>",
              "clues": [
                "announced Katherine Dees as the new producer",
                "the station hired sound editor Virginia Thacker and production assistant Reggie Dietrich"
              ],
              "optionMeanings": {
                "A": "Mặc dù vậy (cụm từ nối tương phản)",
                "B": "Thực tế là (cụm trạng từ)",
                "C": "Ví dụ như (cụm từ nối minh họa)",
                "D": "Ngoài ra / Thêm vào đó (cụm từ nối bổ sung)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đoạn 1 và câu đầu đoạn 2 lần lượt giới thiệu ba nhân sự mới được đài CJOK tuyển dụng (Katherine Dees, Virginia Thacker và Reggie Dietrich).<br>• <strong>Lý do chọn:</strong> Cụm danh từ quy chiếu <code>These recent hires</code> (các đợt tuyển dụng gần đây này) trong đáp án <strong>B</strong> liên kết trực tiếp với ba nhân sự vừa nêu và giải thích lý do của đợt kiện toàn nhân sự (do nhà sản xuất Ed Evans nghỉ hưu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Đài CJOK được thành lập cách đây 60 năm</em> – chuyển đột ngột sang lịch sử đài, lệch mạch tuyển dụng của đoạn 2)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Bà Dees sinh ra và lớn lên ở Cedarburg</em> – chi tiết đời tư rời rạc, không nối tiếp câu trước đang nói về 2 nhân sự hỗ trợ)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>CJOK có nhiều hơn một chương trình nổi tiếng</em> – lạc đề và làm đứt mạch vì đoạn 3 vẫn tập trung vào chương trình <em>Out and About in Queensville</em>).<br><strong>Dịch câu:</strong> <em>Các đợt tuyển dụng gần đây này diễn ra sau khi nhà sản xuất Ed Evans nghỉ hưu.</em>",
              "clues": [
                "Katherine Dees as the new producer",
                "hired sound editor Virginia Thacker and production assistant Reggie Dietrich"
              ],
              "optionMeanings": {
                "A": "Đài CJOK được thành lập cách đây 60 năm.",
                "B": "Các đợt tuyển dụng gần đây này diễn ra sau khi nhà sản xuất Ed Evans nghỉ hưu.",
                "C": "Bà Dees sinh ra và lớn lên ở Cedarburg.",
                "D": "Đài CJOK có nhiều hơn một chương trình nổi tiếng trong lịch phát sóng."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. features</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>The show</code> (chương trình phát thanh) và tân ngữ phía sau là danh sách khách mời <code>musical guests, writers, and storytellers</code>.<br>• <strong>Lý do chọn:</strong> Trong ngữ cảnh truyền thông, sự kiện và giải trí, động từ <strong>feature</strong> mang nghĩa \"có sự góp mặt của / giới thiệu nổi bật\" → <code>The show features musical guests...</code> là cách diễn đạt chuẩn xác nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. gives</strong> (cho, tặng – không kết hợp với khách mời của chương trình)<br>&nbsp;&nbsp;– <strong>B. marks</strong> (đánh dấu, kỷ niệm – sai ngữ nghĩa)<br>&nbsp;&nbsp;– <strong>D. holds</strong> (tổ chức cuộc họp/sự kiện hoặc chứa đựng – không dùng <code>hold guests</code> để nói chương trình có sự tham gia của khách mời).<br><strong>Dịch câu:</strong> <em>Chương trình có sự góp mặt của các khách mời âm nhạc, nhà văn và người kể chuyện trong một giờ phát sóng mỗi tuần.</em>",
              "clues": [
                "The show",
                "musical guests, writers, and storytellers"
              ],
              "optionMeanings": {
                "A": "cho / tặng (V)",
                "B": "đánh dấu / kỷ niệm (V)",
                "C": "có sự góp mặt của / giới thiệu nổi bật (V)",
                "D": "tổ chức / chứa đựng (V)"
              }
            }
          ],
          "vocab": [
            {
              "w": "coordinate",
              "pos": "v",
              "m": "điều phối, sắp xếp"
            },
            {
              "w": "media relations",
              "pos": "phr",
              "m": "quan hệ truyền thông, báo chí"
            },
            {
              "w": "production assistant",
              "pos": "n",
              "m": "trợ lý sản xuất"
            },
            {
              "w": "retirement",
              "pos": "n",
              "m": "sự nghỉ hưu"
            },
            {
              "w": "air",
              "pos": "v",
              "m": "phát sóng"
            },
            {
              "w": "feature",
              "pos": "v",
              "m": "có sự góp mặt của, giới thiệu"
            },
            {
              "w": "programming",
              "pos": "n",
              "m": "chương trình phát sóng"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. of course</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước xác nhận đã nhận đơn hàng thêu tên lên túi xách; chỗ trống nằm giữa hai dấu phẩy làm thành phần chêm xen trong câu khẳng định thiện chí (<code>We are, [139], eager to complete your order</code>), ngay trước câu báo tin không vui (<code>Unfortunately...</code>).<br>• <strong>Lý do chọn:</strong> Cụm trạng ngữ <strong>of course</strong> (tất nhiên, dĩ nhiên) diễn tả sắc thái hiển nhiên, nhằm trấn an và thể hiện thiện chí của cửa hàng trước khi thông báo sự cố chậm trễ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. still</strong> (vẫn/tuy vậy – mang sắc thái tương phản với ý trước, nhưng câu đầu không có ý tiêu cực nào để tương phản)<br>&nbsp;&nbsp;– <strong>B. besides</strong> (ngoài ra/hơn nữa – dùng để bổ sung lý do/luận điểm, không khớp mạch dẫn nhập)<br>&nbsp;&nbsp;– <strong>D. nevertheless</strong> (tuy nhiên – chỉ sự đối lập mạnh với câu trước, sai logic).<br><strong>Dịch câu:</strong> <em>Tất nhiên, chúng tôi rất mong muốn hoàn thành đơn hàng cho cô.</em>",
              "clues": [
                "Unfortunately"
              ],
              "optionMeanings": {
                "A": "vẫn / tuy vậy (adv)",
                "B": "ngoài ra / hơn nữa (adv)",
                "C": "tất nhiên / dĩ nhiên (cụm trạng từ)",
                "D": "tuy nhiên (adv)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. absence</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước thông báo người thợ may phụ trách cá nhân hóa sẽ nghỉ phép trong 3 ngày tới (<code>our seamstress... will be on leave for the next three days</code>); chỗ trống đứng sau tính từ sở hữu <code>her</code> và làm chủ ngữ gây ra sự chậm trễ giao hàng (<code>will cause a delay</code>).<br>• <strong>Lý do chọn:</strong> Vì thợ may đang nghỉ phép (<code>on leave</code>), danh từ phù hợp nhất về ngữ nghĩa là <strong>absence</strong> (sự vắng mặt).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. arrival</strong> (danh từ – \"sự đến nơi\", trái nghĩa với việc nghỉ phép)<br>&nbsp;&nbsp;– <strong>C. request</strong> (danh từ – \"yêu cầu, đề nghị\", không hợp lý làm nguyên nhân chậm trễ ở đây)<br>&nbsp;&nbsp;– <strong>D. investigation</strong> (danh từ – \"cuộc điều tra\", hoàn toàn lạc ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Chúng tôi muốn thông báo với cô rằng sự vắng mặt của cô ấy sẽ khiến việc giao túi bị chậm trễ.</em>",
              "clues": [
                "our seamstress",
                "will be on leave for the next three days",
                "her"
              ],
              "optionMeanings": {
                "A": "sự vắng mặt (n)",
                "B": "sự đến nơi (n)",
                "C": "yêu cầu / đề nghị (n)",
                "D": "cuộc điều tra (n)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. To compensate</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu trước giới từ <code>for the wait</code>, ngăn cách bằng dấu phẩy với mệnh đề chính <code>we would like to offer you a 10 percent discount...</code>.<br>• <strong>Lý do chọn:</strong> Cụm động từ nguyên mẫu có <code>to</code> đứng đầu câu (<code>To + V0</code>) dùng để chỉ mục đích của hành động trong mệnh đề chính → <code>To compensate for the wait</code> (Để bù đắp cho thời gian chờ đợi).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Compensated</strong> (phân từ quá khứ mang nghĩa bị động – sẽ hiểu sai thành chủ ngữ <code>we</code> \"được bù đắp\")<br>&nbsp;&nbsp;– <strong>C. For compensating</strong> (không dùng <code>For + V-ing</code> đứng đầu câu để chỉ mục đích hành động của chủ ngữ; phải dùng <code>To + V0</code>)<br>&nbsp;&nbsp;– <strong>D. It is compensation</strong> (tạo thành mệnh đề hoàn chỉnh nối với mệnh đề chính chỉ bằng dấu phẩy → lỗi nối câu comma splice và sai cấu trúc với <code>for the wait</code>).<br><strong>Dịch câu:</strong> <em>Để bù đắp cho thời gian chờ đợi, chúng tôi muốn tặng cô mức giảm giá 10% cho đơn hàng hiện tại.</em>",
              "clues": [
                "for the wait",
                "we would like to offer you a 10 percent discount"
              ],
              "optionMeanings": {
                "A": "được bù đắp (V-ed / phân từ quá khứ)",
                "B": "để bù đắp (To-V chỉ mục đích)",
                "C": "cho việc bù đắp (For + V-ing)",
                "D": "đó là sự bù đắp (mệnh đề)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai câu liền trước đưa ra đúng 2 phương án đền bù để khách hàng cân nhắc: giảm 10% đơn hiện tại <em>hoặc</em> miễn phí cá nhân hóa cho đơn tiếp theo (<code>Or, if you prefer, you can opt for...</code>).<br>• <strong>Lý do chọn:</strong> Câu chốt ngắn gọn <strong>A</strong> (<em>The choice is yours.</em> – Quyền lựa chọn thuộc về cô) khép lại hai phương án vừa đề xuất một cách tự nhiên, trước câu khẩu hiệu chăm sóc khách hàng ở cuối đoạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>Chúng tôi trân trọng đánh giá của cô</em> – khách hàng thậm chí chưa nhận được túi nên chưa thể đánh giá)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Chiếc túi sẽ rất đẹp với chữ viết tắt tên cô</em> – không nối tiếp hai lựa chọn đền bù, đồng thời sai chi tiết vì đoạn 1 nói thêu tên <code>your name</code> chứ không phải chữ viết tắt <code>initials</code>)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Chúng tôi là nhà bán lẻ địa phương duy nhất cung cấp dịch vụ tùy chỉnh</em> – mang tính quảng cáo lệch mạch với nội dung xin lỗi và bồi thường).<br><strong>Dịch câu:</strong> <em>Quyền lựa chọn thuộc về cô.</em>",
              "clues": [
                "Or, if you prefer, you can opt for"
              ],
              "optionMeanings": {
                "A": "Quyền lựa chọn thuộc về cô.",
                "B": "Chúng tôi rất trân trọng đánh giá của cô.",
                "C": "Chiếc túi sẽ rất đẹp với chữ viết tắt tên cô trên đó.",
                "D": "Chúng tôi là nhà bán lẻ địa phương duy nhất cung cấp dịch vụ tùy chỉnh."
              }
            }
          ],
          "vocab": [
            {
              "w": "eager",
              "pos": "adj",
              "m": "mong muốn, sẵn lòng"
            },
            {
              "w": "fulfill",
              "pos": "v",
              "m": "thực hiện, hoàn thành (yêu cầu/đơn hàng)"
            },
            {
              "w": "personalisation",
              "pos": "n",
              "m": "việc cá nhân hóa (theo yêu cầu riêng)"
            },
            {
              "w": "on leave",
              "pos": "phr",
              "m": "đang nghỉ phép"
            },
            {
              "w": "absence",
              "pos": "n",
              "m": "sự vắng mặt"
            },
            {
              "w": "compensate",
              "pos": "v",
              "m": "đền bù, bù đắp"
            },
            {
              "w": "opt for",
              "pos": "phr",
              "m": "lựa chọn"
            },
            {
              "w": "strive for",
              "pos": "phr",
              "m": "nỗ lực hướng tới"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. plant</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ở cuối cụm danh từ <code>a 500-megawatt wind-solar hybrid power [143]</code>, làm tân ngữ cho <code>begin construction on</code> (khởi công xây dựng).<br>• <strong>Lý do chọn:</strong> Cụm danh từ ghép cố định trong lĩnh vực năng lượng là <code>power plant</code> (nhà máy điện) → chọn danh từ <strong>plant</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. planter</strong> (danh từ – \"chậu trồng cây / người trồng trọt\", sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. planting</strong> (danh động từ/danh từ – \"việc trồng cây\", sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. planted</strong> (động từ quá khứ / phân từ quá khứ – không thể đóng vai trò danh từ chính của cụm danh từ).<br><strong>Dịch câu:</strong> <em>Công ty Sehelec Ltd. thông báo sẽ khởi công xây dựng một nhà máy điện lai gió – mặt trời công suất 500 megawatt ở ngoại ô Bangalore, Ấn Độ.</em>",
              "clues": [
                "begin construction on"
              ],
              "optionMeanings": {
                "A": "nhà máy / cơ sở sản xuất (n)",
                "B": "chậu trồng cây / người trồng trọt (n)",
                "C": "việc trồng cây (V-ing / n)",
                "D": "đã trồng (V-ed / phân từ quá khứ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đầu đoạn giới thiệu dự án xây dựng một nhà máy điện lai gió – mặt trời (<code>wind-solar hybrid power plant</code>); câu liền sau nói về thời gian dự kiến vận hành và đối tác mua điện.<br>• <strong>Lý do chọn:</strong> Đáp án <strong>B</strong> dùng cụm từ quy chiếu <code>The facility</code> (cơ sở này) chỉ ngay nhà máy điện vừa nêu và giải thích rõ tính chất \"lai gió – mặt trời\" (<code>a mix of solar panels and wind turbines</code>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Điều kiện gió lớn có thể gây hư hại cho các tòa nhà cao tầng</em> – lạc đề)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Xe điện ít khí thải hơn các phương tiện khác</em> – không liên quan đến dự án nhà máy điện)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Tốc độ nâng cấp lưới điện Ấn Độ chậm lại đôi chút trong năm nay</em> – lệch trọng tâm đang nói về dự án cụ thể của Sehelec).<br><strong>Dịch câu:</strong> <em>Cơ sở này sẽ bao gồm sự kết hợp giữa các tấm pin mặt trời và tua-bin gió.</em>",
              "clues": [
                "500-megawatt wind-solar hybrid power",
                "Sehelec expects to begin operations within 24 months"
              ],
              "optionMeanings": {
                "A": "Điều kiện gió lớn có thể gây hư hại cho các tòa nhà cao tầng.",
                "B": "Cơ sở này sẽ bao gồm sự kết hợp giữa các tấm pin mặt trời và tua-bin gió.",
                "C": "Xe điện thải ra ít khí thải hơn các phương tiện khác.",
                "D": "Tốc độ nâng cấp lưới điện của Ấn Độ đã chậm lại đôi chút trong năm nay."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. renewable</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ <code>provide</code> và ngay trước danh từ không đếm được <code>power</code> (điện năng/năng lượng), trong ngữ cảnh nói về công ty năng lượng xanh gió – mặt trời.<br>• <strong>Lý do chọn:</strong> Cần tính từ đứng trước bổ nghĩa cho danh từ <code>power</code> để tạo thành collocation chuẩn <code>renewable power</code> (năng lượng tái tạo) → chọn <strong>renewable</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. renew</strong> (động từ nguyên mẫu – \"gia hạn, làm mới\", sai từ loại)<br>&nbsp;&nbsp;– <strong>B. renewers</strong> (danh từ số nhiều – \"những người gia hạn\", sai từ loại và ngữ nghĩa)<br>&nbsp;&nbsp;– <strong>D. to renew</strong> (động từ nguyên mẫu có <code>to</code> – không thể chen giữa động từ <code>provide</code> và tân ngữ <code>power</code>).<br><strong>Dịch câu:</strong> <em>\"Hợp đồng cung cấp năng lượng tái tạo với Novaseon đưa chúng tôi tiến gần hơn tới mục tiêu dài hạn của công ty,\" ông Sumit Varma, Giám đốc điều hành của Sehelec cho biết.</em>",
              "clues": [
                "provide",
                "power"
              ],
              "optionMeanings": {
                "A": "gia hạn / làm mới (V nguyên mẫu)",
                "B": "những người gia hạn (n số nhiều)",
                "C": "có thể tái tạo (adj)",
                "D": "để gia hạn (To-V)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. reach</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm trong cấu trúc <code>help + O + V0</code> (<code>help the country [146] its carbon-reduction target</code>), với tân ngữ là <code>target</code> (mục tiêu).<br>• <strong>Lý do chọn:</strong> Collocation kinh điển trong TOEIC là <code>reach a target / goal</code> (đạt được mục tiêu) → chọn động từ <strong>reach</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. understand</strong> (hiểu – không kết hợp với mục tiêu cắt giảm phát thải theo ngữ cảnh này)<br>&nbsp;&nbsp;– <strong>B. explain</strong> (giải thích – sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. block</strong> (ngăn chặn, cản trở – trái ngược hoàn toàn với tác động tích cực của năng lượng xanh).<br><strong>Dịch câu:</strong> <em>Và đổi lại, điều đó sẽ giúp đất nước đạt được mục tiêu cắt giảm khí thải carbon.</em>",
              "clues": [
                "target"
              ],
              "optionMeanings": {
                "A": "hiểu (V)",
                "B": "giải thích (V)",
                "C": "ngăn chặn / cản trở (V)",
                "D": "đạt được (V)"
              }
            }
          ],
          "vocab": [
            {
              "w": "hybrid",
              "pos": "adj",
              "m": "kết hợp, lai"
            },
            {
              "w": "consist of",
              "pos": "phr",
              "m": "bao gồm"
            },
            {
              "w": "renewable power",
              "pos": "phr",
              "m": "năng lượng tái tạo"
            },
            {
              "w": "long-term",
              "pos": "adj",
              "m": "dài hạn, lâu dài"
            },
            {
              "w": "objective",
              "pos": "n",
              "m": "mục tiêu"
            },
            {
              "w": "capacity",
              "pos": "n",
              "m": "công suất"
            },
            {
              "w": "carbon-reduction target",
              "pos": "phr",
              "m": "mục tiêu giảm phát thải carbon"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Đoạn 1 cung cấp thông tin thiết thực cho khách tham quan về lễ khai trương chính thức của Bảo tàng Kray Villa (ngày 29/5 lúc 10 giờ sáng, các hoạt động lễ hội suốt ngày), theo sau là đường dẫn trang web để xem thêm chi tiết.<br>• <strong>Lý do chọn:</strong> Đáp án <strong>D</strong> (<em>Admission is free, but a donation is suggested.</em>) bổ sung thông tin quan trọng về vé vào cửa cho công chúng tham dự lễ khai trương, khớp hoàn toàn với mạch thông báo sự kiện ở đoạn 1.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Lễ kỷ niệm năm nay nằm trong chiến dịch toàn quốc kéo dài một tuần</em> – mâu thuẫn vì đây là lễ khai trương lần đầu diễn ra trong một ngày)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Kết quả khảo sát sẽ được trình bày lúc 6 giờ chiều</em> – không có cuộc khảo sát nào được nhắc tới)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Chương trình sẽ được phát tại cuộc họp tiếp theo</em> – sai bối cảnh vì đây là lễ khai trương bảo tàng chứ không phải cuộc họp).<br><strong>Dịch câu:</strong> <em>Vé vào cửa miễn phí, nhưng khuyến khích đóng góp tự nguyện.</em>",
              "clues": [
                "The official opening of the Kray Villa Museum will take place on May 29 at 10 A.M.",
                "various festivities will be held throughout the day.",
                "Visit www.krayvillamuseum.org for details."
              ],
              "optionMeanings": {
                "A": "Lễ kỷ niệm năm nay là một phần của chiến dịch toàn quốc kéo dài một tuần.",
                "B": "Kết quả khảo sát sẽ được trình bày vào lúc 6 giờ chiều.",
                "C": "Chương trình sẽ được phát tại cuộc họp tiếp theo.",
                "D": "Vé vào cửa miễn phí, nhưng khuyến khích đóng góp tự nguyện."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. that</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước chỗ trống là danh từ chỉ vật <code>the imposing structure</code> (công trình bề thế), phía sau là động từ chia thì <code>was home to...</code> đang thiếu chủ ngữ.<br>• <strong>Lý do chọn:</strong> Cần một đại từ quan hệ thay thế cho danh từ chỉ vật và làm chủ ngữ cho mệnh đề quan hệ xác định phía sau → chọn <strong>that</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. such</strong> (từ hạn định/đại từ – không có chức năng làm đại từ quan hệ nối mệnh đề)<br>&nbsp;&nbsp;– <strong>C. what</strong> (đại từ quan hệ mang nghĩa \"điều mà / cái mà\" = <code>the thing that</code>, không bao giờ đứng sau danh từ tiền ngữ như <code>structure</code>)<br>&nbsp;&nbsp;– <strong>D. all</strong> (từ hạn định/đại từ – không thể nối hai mệnh đề với động từ <code>was</code>).<br><strong>Dịch câu:</strong> <em>Bảo tàng nằm trong công trình bề thế vốn từng là nơi ở của gia tộc Kray danh giá một thời bắt đầu từ cuối những năm 1800.</em>",
              "clues": [
                "the imposing structure",
                "was home to"
              ],
              "optionMeanings": {
                "A": "như vậy / như thế (từ hạn định / đại từ)",
                "B": "cái mà / nơi mà (đại từ quan hệ)",
                "C": "điều mà / cái mà (đại từ quan hệ không tiền ngữ)",
                "D": "tất cả (từ hạn định / đại từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Additionally</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước mô tả các khu vườn đã được phục dựng lại đúng nguyên trạng xưa; câu chứa chỗ trống tiếp tục giới thiệu thêm các đồ nội thất thời trước cũng đang được trưng bày trong bảo tàng.<br>• <strong>Lý do chọn:</strong> Hai câu cùng liệt kê các điểm tham quan/phục dựng tại bảo tàng → dùng trạng từ nối mang nghĩa bổ sung <strong>Additionally</strong> (Ngoài ra / Thêm vào đó).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Conversely</strong> (ngược lại – diễn tả sự đối lập, sai mạch bổ sung)<br>&nbsp;&nbsp;– <strong>C. In the meantime</strong> (trong lúc đó – chỉ hành động xảy ra song song trong thời gian chờ đợi, không hợp khi liệt kê hạng mục trưng bày)<br>&nbsp;&nbsp;– <strong>D. To this end</strong> (vì mục đích này – diễn tả biện pháp hướng tới mục tiêu vừa nêu, nhưng việc trưng bày đồ nội thất không phải để phục dựng khu vườn).<br><strong>Dịch câu:</strong> <em>Ngoài ra, các đồ nội thất thuộc loại nhiều khả năng từng được gia đình sử dụng cũng đang được trưng bày.</em>",
              "clues": [
                "the gardens were restored to appear as they did when the first generation of Krays moved into the villa.",
                "furnishings of the kind most likely used by the family are on display."
              ],
              "optionMeanings": {
                "A": "Ngược lại (trạng từ liên kết)",
                "B": "Ngoài ra / Thêm vào đó (trạng từ liên kết)",
                "C": "Trong lúc đó (cụm trạng từ)",
                "D": "Vì mục đích này (cụm trạng từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. will perform</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Soi mốc thời gian ở đoạn 1: bài báo đề ngày <code>May 2</code>, thông báo lễ khai trương sẽ diễn ra vào <code>May 29</code> với các động từ chia tương lai (<code>will take place</code>, <code>will be held</code>). Cụm đầu câu 134 là <code>During the museum's opening festivities</code> (Trong dịp lễ hội khai trương của bảo tàng).<br>• <strong>Lý do chọn:</strong> Sự kiện lễ khai trương chưa diễn ra tính từ ngày viết bài (2/5) → hoạt động biểu diễn của ban nhạc sống phải chia thì <strong>Tương lai đơn</strong> → chọn <strong>will perform</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. had to perform</strong> (quá khứ đơn – \"đã phải biểu diễn\", sai mốc thời gian)<br>&nbsp;&nbsp;– <strong>C. was performing</strong> (quá khứ tiếp diễn – \"đang biểu diễn\", sai thì tương lai)<br>&nbsp;&nbsp;– <strong>D. could have performed</strong> (động từ khiếm khuyết hoàn thành – diễn tả khả năng giả định trong quá khứ nhưng không xảy ra, sai hoàn toàn về thì và nghĩa).<br><strong>Dịch câu:</strong> <em>Trong các hoạt động lễ hội khai trương của bảo tàng, một ban nhạc sống sẽ biểu diễn các bản nhạc từng thịnh hành vào cuối thế kỷ 19.</em>",
              "clues": [
                "May 29",
                "will take place",
                "will be held"
              ],
              "optionMeanings": {
                "A": "sẽ biểu diễn (tương lai đơn)",
                "B": "đã phải biểu diễn (quá khứ đơn)",
                "C": "đang biểu diễn (quá khứ tiếp diễn)",
                "D": "đã có thể biểu diễn (khiếm khuyết hoàn thành)"
              }
            }
          ],
          "vocab": [
            {
              "w": "festivities",
              "pos": "n",
              "m": "các hoạt động lễ hội, kỷ niệm"
            },
            {
              "w": "admission",
              "pos": "n",
              "m": "phí vào cửa, sự cho phép vào cửa"
            },
            {
              "w": "imposing",
              "pos": "adj",
              "m": "uy nghi, bề thế"
            },
            {
              "w": "abandoned",
              "pos": "adj",
              "m": "bị bỏ hoang"
            },
            {
              "w": "subsequently",
              "pos": "adv",
              "m": "sau đó, tiếp theo"
            },
            {
              "w": "restore",
              "pos": "v",
              "m": "khôi phục, trùng tu"
            },
            {
              "w": "on display",
              "pos": "phr",
              "m": "được trưng bày"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. internal</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <code>the</code> và cụm danh từ <code>company Web site</code>, trong email cảnh báo sự cố mạng nội bộ (<code>local network</code>) gửi toàn thể nhân viên.<br>• <strong>Lý do chọn:</strong> Cần một tính từ bổ nghĩa cho cụm danh từ <code>company Web site</code> → <code>the internal company Web site</code> (trang web nội bộ của công ty) → chọn <strong>internal</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. internalizing</strong> (danh động từ/phân từ hiện tại – \"tiếp thu/nội tâm hóa\", sai từ loại và nghĩa)<br>&nbsp;&nbsp;– <strong>B. internalize</strong> (động từ nguyên mẫu – \"nội tâm hóa\", không thể bổ nghĩa trước danh từ)<br>&nbsp;&nbsp;– <strong>C. internally</strong> (trạng từ – \"về mặt nội bộ\", không dùng trạng từ bổ nghĩa trực tiếp cho cụm danh từ).<br><strong>Dịch câu:</strong> <em>Một số dịch vụ bị ảnh hưởng bao gồm trang web nội bộ của công ty và cơ sở dữ liệu bảng lương.</em>",
              "clues": [
                "company Web site",
                "local network"
              ],
              "optionMeanings": {
                "A": "tiếp thu / nội tâm hóa (V-ing / phân từ hiện tại)",
                "B": "nội tâm hóa (V nguyên mẫu)",
                "C": "về mặt nội bộ (adv)",
                "D": "nội bộ (adj)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. about</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước chỗ trống là danh từ <code>information</code> (thông tin), phía sau là cụm diễn tả nội dung sự cố (<code>network data becoming corrupted and files not saving properly</code>).<br>• <strong>Lý do chọn:</strong> Danh từ <code>information</code> kết hợp chuẩn với giới từ <strong>about</strong> (hoặc <code>on</code>) mang nghĩa \"thông tin về vấn đề/sự việc gì\" → chọn <strong>about</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. as</strong> (như là – sai giới từ đi với <code>information</code>)<br>&nbsp;&nbsp;– <strong>B. in</strong> (trong – không dùng <code>information in</code> để dẫn nhập chủ đề/nội dung sự cố)<br>&nbsp;&nbsp;– <strong>D. with</strong> (với – sai collocation).<br><strong>Dịch câu:</strong> <em>Chúng tôi cũng đã nhận được thông tin về việc dữ liệu mạng bị lỗi và các tệp không thể lưu đúng cách.</em>",
              "clues": [
                "information",
                "network data becoming corrupted and files not saving properly"
              ],
              "optionMeanings": {
                "A": "như là (giới từ / liên từ)",
                "B": "trong (giới từ)",
                "C": "về (giới từ)",
                "D": "với (giới từ)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. issues</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau cụm <code>addresses these</code> (xử lý những ... này), quy chiếu trực tiếp về các rắc rối kỹ thuật vừa nêu trước đó (<code>some problems</code>, dữ liệu bị lỗi, tệp không lưu được).<br>• <strong>Lý do chọn:</strong> Collocation quen thuộc trong môi trường công sở là <code>address issues</code> (giải quyết/xử lý các vấn đề, sự cố) → chọn <strong>issues</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. clients</strong> (khách hàng – không phù hợp vì email nói về sự cố mạng nội bộ)<br>&nbsp;&nbsp;– <strong>C. articles</strong> (bài báo / món đồ – sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. proposals</strong> (bản đề xuất – không liên quan đến trục trặc kỹ thuật).<br><strong>Dịch câu:</strong> <em>Do đó, để đảm bảo các bạn không bị mất bất kỳ dữ liệu công việc nào, vui lòng tránh sử dụng mạng trong sáng nay trong khi đội ngũ của tôi xử lý những sự cố này.</em>",
              "clues": [
                "addresses these",
                "some problems"
              ],
              "optionMeanings": {
                "A": "các vấn đề / sự cố (n số nhiều)",
                "B": "khách hàng (n số nhiều)",
                "C": "bài báo / món đồ (n số nhiều)",
                "D": "bản đề xuất (n số nhiều)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm ở câu kết thúc email thông báo sự cố mạng sau khi Trưởng phòng IT yêu cầu nhân viên tạm ngưng dùng mạng buổi sáng và cam kết hệ thống sẽ hoạt động lại vào buổi chiều.<br>• <strong>Lý do chọn:</strong> Đáp án <strong>C</strong> (<em>Thank you for your patience.</em> – Cảm ơn sự kiên nhẫn của các bạn) là câu kết lịch sự, chuẩn mực nhất trong văn phong email thông báo gián đoạn dịch vụ/bảo trì.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Máy chủ mạng sẽ rất đắt đỏ</em> – nội dung không liên quan)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Máy tính của bạn có thể bị lỗi/hỏng</em> – sai mạch và mâu thuẫn với mục đích trấn an hệ thống sẽ ổn vào buổi chiều)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Hãy liên hệ bộ phận hỗ trợ IT</em> – mệnh lệnh đột ngột không có điều kiện đi kèm, trong khi chính đội ngũ IT đã nắm sự cố và đang khắc phục).<br><strong>Dịch câu:</strong> <em>Cảm ơn sự kiên nhẫn của các bạn.</em>",
              "clues": [
                "please avoid using the network this morning",
                "We anticipate that the systems will be fully functional by this afternoon."
              ],
              "optionMeanings": {
                "A": "Máy chủ mạng sẽ rất đắt đỏ.",
                "B": "Máy tính của bạn có thể bị lỗi dữ liệu.",
                "C": "Cảm ơn sự kiên nhẫn của các bạn.",
                "D": "Hãy liên hệ với bộ phận hỗ trợ IT."
              }
            }
          ],
          "vocab": [
            {
              "w": "internal",
              "pos": "adj",
              "m": "nội bộ"
            },
            {
              "w": "payroll database",
              "pos": "phr",
              "m": "cơ sở dữ liệu bảng lương"
            },
            {
              "w": "corrupted",
              "pos": "adj",
              "m": "bị hỏng, bị lỗi (dữ liệu)"
            },
            {
              "w": "properly",
              "pos": "adv",
              "m": "đúng cách, ổn định"
            },
            {
              "w": "address",
              "pos": "v",
              "m": "giải quyết, xử lý (vấn đề)"
            },
            {
              "w": "anticipate",
              "pos": "v",
              "m": "dự kiến, kỳ vọng"
            },
            {
              "w": "fully functional",
              "pos": "phr",
              "m": "hoạt động hoàn toàn bình thường"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. system</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước cam kết cung cấp dịch vụ điện năng đáng tin cậy (<code>dependable electricity service</code>); câu liền sau nêu rõ hoạt động cụ thể là nâng cấp máy biến áp tại khu dân cư (<code>upgrading transformers</code>).<br>• <strong>Lý do chọn:</strong> Việc nâng cấp máy biến áp thuộc hạng mục cải thiện <strong>hệ thống</strong> điện (<code>our system</code>) của công ty điện lực → chọn <strong>system</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. office</strong> (văn phòng – nâng cấp máy biến áp ở khu dân cư không phải nâng cấp văn phòng)<br>&nbsp;&nbsp;– <strong>C. vehicles</strong> (xe cộ/phương tiện – sai ngữ cảnh)<br>&nbsp;&nbsp;– <strong>D. records</strong> (hồ sơ/sổ sách – không liên quan đến hạ tầng kỹ thuật điện).<br><strong>Dịch câu:</strong> <em>Để đạt được mục tiêu này, chúng tôi cần thực hiện một số nâng cấp đối với hệ thống của mình.</em>",
              "clues": [
                "dependable electricity service",
                "upgrading transformers"
              ],
              "optionMeanings": {
                "A": "văn phòng (n)",
                "B": "hệ thống (n)",
                "C": "xe cộ / phương tiện (n số nhiều)",
                "D": "hồ sơ / sổ sách (n số nhiều)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Unfortunately</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu trước báo lịch đội bảo trì nâng cấp máy biến áp vào ngày 22/4; câu chứa chỗ trống thông báo một tin gây bất tiện cho khách hàng là phải cắt điện các hộ dân từ 10 giờ sáng đến 1 giờ chiều.<br>• <strong>Lý do chọn:</strong> Dùng trạng từ câu <strong>Unfortunately</strong> (Rất tiếc / Không may là) đứng đầu câu để thể hiện sự lấy làm tiếc khi thông báo việc cắt điện.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. If not</strong> (nếu không thì – chỉ giả định điều kiện phủ định, sai nghĩa hoàn toàn)<br>&nbsp;&nbsp;– <strong>B. Nonetheless</strong> (tuy nhiên/dẫu vậy – chỉ sự tương phản nhượng bộ, sai vì cắt điện là hệ quả tất yếu của việc nâng cấp máy biến áp)<br>&nbsp;&nbsp;– <strong>D. On the other hand</strong> (mặt khác – dùng đối chiếu hai khía cạnh trái chiều, không phù hợp).<br><strong>Dịch câu:</strong> <em>Rất tiếc, chúng tôi sẽ phải cắt điện đối với các hộ gia đình trong khu vực của quý khách từ khoảng 10 giờ sáng đến 1 giờ chiều ngày hôm đó.</em>",
              "clues": [
                "A maintenance crew will be upgrading transformers in your neighbourhood",
                "we will need to shut off the electricity to residences in your area"
              ],
              "optionMeanings": {
                "A": "Nếu không thì (liên từ điều kiện phủ định)",
                "B": "Tuy nhiên / Dẫu vậy (trạng từ liên kết)",
                "C": "Rất tiếc / Không may là (trạng từ)",
                "D": "Mặt khác (cụm từ nối tương phản)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước vừa thông báo sẽ cắt điện tạm thời trong 3 tiếng (10 A.M. – 1 P.M.); câu liền sau bày tỏ hy vọng thông báo sớm sẽ giúp giảm thiểu gián đoạn từ đợt cắt điện này.<br>• <strong>Lý do chọn:</strong> Theo đúng trình tự văn phong thông báo dịch vụ khách hàng, ngay sau khi báo tin cắt điện tạm thời là lời xin lỗi chân thành <strong>A</strong> (<em>We apologize for the temporary inconvenience.</em>), kết nối mượt mà sang câu kết giảm thiểu gián đoạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B</strong> (<em>Chúng tôi phản hồi hầu hết yêu cầu dịch vụ trong 24 giờ</em> – lạc khỏi chủ đề cắt điện bảo trì)<br>&nbsp;&nbsp;– <strong>C</strong> (<em>Các công ty khác chuyên về lắp đặt chiếu sáng</em> – hoàn toàn không liên quan)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Dưới đây là vài mẹo giảm hóa đơn tiền điện</em> – vô lý vì phía sau không hề có danh sách mẹo nào).<br><strong>Dịch câu:</strong> <em>Chúng tôi thành thật xin lỗi vì sự bất tiện tạm thời này.</em>",
              "clues": [
                "shut off the electricity to residences in your area from approximately 10 A.M. to 1 P.M.",
                "any disruptions caused by the planned outage will be minimized."
              ],
              "optionMeanings": {
                "A": "Chúng tôi thành thật xin lỗi vì sự bất tiện tạm thời này.",
                "B": "Chúng tôi phản hồi hầu hết các yêu cầu dịch vụ trong vòng 24 giờ.",
                "C": "Các công ty khác chuyên về lắp đặt hệ thống chiếu sáng.",
                "D": "Dưới đây là một vài mẹo giúp giảm hóa đơn tiền điện của quý khách."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. sending</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau giới từ <code>by</code> và trước tân ngữ <code>this notice</code> (<code>by [142] this notice</code>).<br>• <strong>Lý do chọn:</strong> Sau giới từ <code>by</code> cần danh động từ <code>V-ing</code> để diễn tả phương thức/cách thức → <code>by sending this notice</code> (bằng việc gửi thông báo này) → chọn <strong>sending</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. sent</strong> (quá khứ đơn / phân từ quá khứ – không dùng trực tiếp sau giới từ <code>by</code> khi có tân ngữ phía sau)<br>&nbsp;&nbsp;– <strong>B. to send</strong> (động từ nguyên mẫu có <code>to</code> – sau giới từ không dùng <code>to-V</code>)<br>&nbsp;&nbsp;– <strong>C. will send</strong> (động từ chia thì tương lai đơn – sai ngữ pháp sau giới từ).<br><strong>Dịch câu:</strong> <em>Chúng tôi hy vọng rằng bằng việc gửi thông báo này, mọi gián đoạn do đợt cắt điện theo kế hoạch gây ra sẽ được giảm thiểu tối đa.</em>",
              "clues": [
                "this notice"
              ],
              "optionMeanings": {
                "A": "đã gửi / được gửi (V-ed / phân từ quá khứ)",
                "B": "để gửi (To-V)",
                "C": "sẽ gửi (tương lai đơn)",
                "D": "việc gửi (V-ing / danh động từ)"
              }
            }
          ],
          "vocab": [
            {
              "w": "dependable",
              "pos": "adj",
              "m": "đáng tin cậy, ổn định"
            },
            {
              "w": "maintenance crew",
              "pos": "phr",
              "m": "đội ngũ bảo trì"
            },
            {
              "w": "upgrade",
              "pos": "v",
              "m": "nâng cấp"
            },
            {
              "w": "shut off",
              "pos": "phr",
              "m": "ngắt, cắt (điện)"
            },
            {
              "w": "approximately",
              "pos": "adv",
              "m": "xấp xỉ, khoảng"
            },
            {
              "w": "temporary inconvenience",
              "pos": "phr",
              "m": "sự bất tiện tạm thời"
            },
            {
              "w": "disruption",
              "pos": "n",
              "m": "sự gián đoạn"
            },
            {
              "w": "minimize",
              "pos": "v",
              "m": "giảm thiểu"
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. is intended</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đầu thông báo phòng khám vừa mới ra mắt cổng thông tin bệnh nhân (<code>has recently rolled out</code>); câu tiếp theo mời người nhận tạo tài khoản ở hiện tại (<code>You are invited...</code>). Chỗ trống nằm trong cụm <code>This service [143] to help you...</code>.<br>• <strong>Lý do chọn:</strong> Để mô tả mục đích/chức năng hiện hành của một dịch vụ vừa triển khai, ta chia thì <strong>Hiện tại đơn</strong> dạng bị động theo cấu trúc cố định <code>be intended to + V0</code> (nhằm mục đích làm gì) → chọn <strong>is intended</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. has been intended</strong> (hiện tại hoàn thành bị động – không tự nhiên khi nói về mục đích vốn có của một dịch vụ mới vừa ra mắt)<br>&nbsp;&nbsp;– <strong>B. will be intended</strong> (tương lai đơn bị động – sai thì vì mục đích dịch vụ đã hiện hữu ngay lúc này)<br>&nbsp;&nbsp;– <strong>C. was intended</strong> (quá khứ đơn bị động – thường hàm ý mục đích trong quá khứ nay không còn hoặc không đạt được, trái với việc đang mời khách hàng sử dụng).<br><strong>Dịch câu:</strong> <em>Dịch vụ này được thiết kế nhằm giúp cô quản lý việc chăm sóc sức khỏe một cách thuận tiện.</em>",
              "clues": [
                "has recently rolled out",
                "You are invited"
              ],
              "optionMeanings": {
                "A": "đã được dự định / thiết kế (hiện tại hoàn thành bị động)",
                "B": "sẽ được dự định / thiết kế (tương lai đơn bị động)",
                "C": "đã được dự định / thiết kế (quá khứ đơn bị động)",
                "D": "được thiết kế / nhằm mục đích (hiện tại đơn bị động)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Furthermore</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước liệt kê loạt tính năng của cổng thông tin (đặt lịch hẹn bác sĩ, xem hồ sơ bệnh án, yêu cầu đơn thuốc); câu chứa chỗ trống bổ sung thêm khả năng nhắn tin trực tiếp cho bác sĩ (<code>send messages to your doctor</code>).<br>• <strong>Lý do chọn:</strong> Cần trạng từ nối mang ý nghĩa bổ sung thêm tiện ích song song → chọn <strong>Furthermore</strong> (Hơn nữa / Thêm vào đó).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. Instead</strong> (thay vào đó – chỉ sự thay thế, sai logic)<br>&nbsp;&nbsp;– <strong>C. However</strong> (tuy nhiên – chỉ sự tương phản, không phù hợp vì hai câu cùng liệt kê ưu điểm)<br>&nbsp;&nbsp;– <strong>D. Otherwise</strong> (nếu không thì – diễn tả hệ quả trái ngược nếu không làm điều trước đó, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Hơn nữa, cô còn có thể sử dụng Burmed Connect để nhắn tin cho bác sĩ của mình.</em>",
              "clues": [
                "send messages to your doctor"
              ],
              "optionMeanings": {
                "A": "Hơn nữa / Thêm vào đó (trạng từ liên kết)",
                "B": "Thay vào đó (trạng từ liên kết)",
                "C": "Tuy nhiên (trạng từ liên kết)",
                "D": "Nếu không thì (trạng từ liên kết)"
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước nhấn mạnh quyền riêng tư và tính bảo mật của tính năng nhắn tin: <em>Only you and your doctor will be able to see any messages exchanged between the two of you.</em> (Chỉ có cô và bác sĩ mới xem được các tin nhắn trao đổi giữa hai người).<br>• <strong>Lý do chọn:</strong> Đáp án <strong>C</strong> (<em>Protecting your privacy is a responsibility we take seriously.</em>) trực tiếp củng cố và khái quát hóa cam kết bảo mật quyền riêng tư vừa nêu ở câu trước, tạo mạch kết đoạn chặt chẽ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A</strong> (<em>Cổng thông tin cũ của chúng tôi sẽ không còn được cập nhật</em> – lệch khỏi mạch bảo mật tin nhắn)<br>&nbsp;&nbsp;– <strong>B</strong> (<em>Ứng dụng sức khỏe có thể được tải xuống từ trang web</em> – đoạn văn đang nói về cổng web <code>patient portal</code> và tính riêng tư, không nhắc đến app)<br>&nbsp;&nbsp;– <strong>D</strong> (<em>Cô sẽ bị khóa tài khoản sau ba lần đăng nhập sai</em> – nói về lỗi đăng nhập, không nối ý bảo mật tin nhắn với bác sĩ).<br><strong>Dịch câu:</strong> <em>Bảo vệ quyền riêng tư của cô là trách nhiệm mà chúng tôi luôn đặt lên hàng đầu.</em>",
              "clues": [
                "Only you and your doctor will be able to see any messages exchanged between the two of you."
              ],
              "optionMeanings": {
                "A": "Cổng thông tin cũ của chúng tôi sẽ không còn được cập nhật nữa.",
                "B": "Ứng dụng sức khỏe có thể được tải xuống từ trang web của chúng tôi.",
                "C": "Bảo vệ quyền riêng tư của cô là trách nhiệm mà chúng tôi luôn đặt lên hàng đầu.",
                "D": "Cô sẽ bị khóa tài khoản sau lần đăng nhập sai thứ ba."
              }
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
              "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. registration</span></strong><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu liền trước hướng dẫn các bước tạo tài khoản mới (<code>To create an account, start by going to...</code>); câu này cung cấp số điện thoại hỗ trợ nếu gặp khó khăn với <code>the [146] process</code>.<br>• <strong>Lý do chọn:</strong> Hành động tạo tài khoản (<code>create an account</code>) tương ứng trực tiếp với quy trình <strong>đăng ký</strong> → cụm danh từ ghép chuẩn là <code>the registration process</code> → chọn <strong>registration</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. selection</strong> (sự lựa chọn – không khớp ngữ cảnh tạo tài khoản)<br>&nbsp;&nbsp;– <strong>C. invention</strong> (sự phát minh – sai nghĩa hoàn toàn)<br>&nbsp;&nbsp;– <strong>D. deletion</strong> (sự xóa bỏ – trái ngược với việc đang hướng dẫn tạo tài khoản mới).<br><strong>Dịch câu:</strong> <em>Nếu cô gặp bất kỳ khó khăn nào trong quy trình đăng ký, vui lòng gọi số 20 5550 0169.</em>",
              "clues": [
                "To create an account, start by going to"
              ],
              "optionMeanings": {
                "A": "sự lựa chọn (n)",
                "B": "sự đăng ký (n)",
                "C": "sự phát minh (n)",
                "D": "sự xóa bỏ (n)"
              }
            }
          ],
          "vocab": [
            {
              "w": "roll out",
              "pos": "phr",
              "m": "triển khai, ra mắt (dịch vụ/hệ thống)"
            },
            {
              "w": "at your convenience",
              "pos": "phr",
              "m": "vào lúc thuận tiện cho bạn"
            },
            {
              "w": "enroll",
              "pos": "v",
              "m": "đăng ký, tham gia"
            },
            {
              "w": "medical records",
              "pos": "phr",
              "m": "hồ sơ bệnh án"
            },
            {
              "w": "prescription",
              "pos": "n",
              "m": "đơn thuốc"
            },
            {
              "w": "privacy",
              "pos": "n",
              "m": "quyền riêng tư"
            },
            {
              "w": "registration process",
              "pos": "phr",
              "m": "quy trình đăng ký"
            }
          ]
        }
      ]
    }
  ]
};
