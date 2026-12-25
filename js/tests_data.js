// Part 05 Tests Data: 4 Bài ôn tập + 10 Đề ETS 2024 (420 questions)
const toeicTestsData = [
  {
    "id": 1,
    "title": "BÀI ÔN TẬP 01",
    "questions": [
      {
        "question": "Mr. Tanaka asked the team to submit ______ weekly progress reports by Friday afternoon.",
        "options": {
          "A": "them",
          "B": "their",
          "C": "themselves",
          "D": "they"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. their</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng trước cụm danh từ <code>weekly progress reports</code> (các báo cáo tiến độ hàng tuần) → cần một tính từ sở hữu.<br>- Chủ ngữ là <code>the team</code> (danh từ tập hợp chỉ nhóm người), nộp báo cáo của họ → chọn tính từ sở hữu <strong class=\"hl-vocab\">their</strong>.<br><br><strong>Dịch câu:</strong><br><em>Ông Tanaka đã yêu cầu cả nhóm nộp các báo cáo tiến độ hàng tuần của họ trước chiều thứ Sáu.</em>"
      },
      {
        "question": "The marketing department has developed a new strategy to promote ______ products online.",
        "options": {
          "A": "we",
          "B": "our",
          "C": "ours",
          "D": "ourselves"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. our</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng trước danh từ <code>products</code> → cần điền một tính từ sở hữu để bổ nghĩa.<br>- Chọn tính từ sở hữu <strong class=\"hl-vocab\">our</strong> (của chúng tôi).<br><br><strong>Dịch câu:</strong><br><em>Bộ phận tiếp thị đã phát triển một chiến lược mới để quảng bá sản phẩm của chúng tôi trực tuyến.</em>"
      },
      {
        "question": "The newly hired assistant is responsible for ______ the office database.",
        "options": {
          "A": "maintain",
          "B": "maintaining",
          "C": "maintenance",
          "D": "maintained"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. maintaining</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau giới từ <code>for</code> (ở đây thuộc cấu trúc <code>be responsible for</code>) cần điền một danh động từ (V-ing) hoặc danh từ.<br>- Vì phía sau chỗ trống có tân ngữ <code>the office database</code> → chọn danh động từ <strong class=\"hl-vocab\">maintaining</strong>.<br><br><strong>Dịch câu:</strong><br><em>Trợ lý mới tuyển dụng chịu trách nhiệm duy trì cơ sở dữ liệu của văn phòng.</em>"
      },
      {
        "question": "Employees must wear safety equipment ______ entering the manufacturing area.",
        "options": {
          "A": "before",
          "B": "during",
          "C": "inside",
          "D": "between"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. before</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng trước động từ dạng V-ing <code>entering...</code> đóng vai trò như mệnh đề phân từ rút gọn hoặc sau giới từ chỉ thời gian.<br>- Dựa vào ý nghĩa an toàn lao động: phải mặc đồ bảo hộ <strong>trước khi</strong> bước vào khu sản xuất → chọn giới từ/liên từ <strong class=\"hl-vocab\">before</strong>.<br><br><strong>Dịch câu:</strong><br><em>Nhân viên phải mặc thiết bị an toàn trước khi vào khu vực sản xuất.</em>"
      },
      {
        "question": "The board members agreed that the proposed merger was ______ beneficial to both companies.",
        "options": {
          "A": "mutual",
          "B": "mutually",
          "C": "mutuality",
          "D": "mutualize"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. mutually</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng trước tính từ <code>beneficial</code> (có lợi) → cần điền một trạng từ để bổ nghĩa cho tính từ đó.<br>- Chọn trạng từ <strong class=\"hl-vocab\">mutually</strong> (lẫn nhau, đôi bên).<br><br><strong>Dịch câu:</strong><br><em>Các thành viên ban quản trị đã đồng ý rằng vụ sáp nhập được đề xuất có lợi cho cả hai công ty.</em>"
      },
      {
        "question": "Ms. Patel will oversee the negotiation of the contract ______ Mr. Davis is on leave.",
        "options": {
          "A": "while",
          "B": "during",
          "C": "because of",
          "D": "besides"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. while</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau chỗ trống là một mệnh đề hoàn chỉnh (S + V: <code>Mr. Davis is on leave</code>) → cần điền một liên từ.<br>- Loại B, C vì là giới từ (không đi kèm trực tiếp với mệnh đề). Loại D vì không hợp nghĩa.<br>- Chọn liên từ chỉ thời gian song hành <strong class=\"hl-vocab\">while</strong> (trong khi).<br><br><strong>Dịch câu:</strong><br><em>Cô Patel sẽ giám sát việc đàm phán hợp đồng trong khi ông Davis đang nghỉ phép.</em>"
      },
      {
        "question": "Due to a technical malfunction, the delivery of the shipments was ______ delayed.",
        "options": {
          "A": "temporary",
          "B": "temporarily",
          "C": "temporariness",
          "D": "temporize"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. temporarily</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng giữa trợ động từ dạng bị động <code>was</code> và quá khứ phân từ V3/ed <code>delayed</code> → cần điền một trạng từ bổ nghĩa cho động từ bị động.<br>- Chọn trạng từ <strong class=\"hl-vocab\">temporarily</strong> (tạm thời).<br><br><strong>Dịch câu:</strong><br><em>Do sự cố kỹ thuật, việc giao các lô hàng đã bị trì hoãn tạm thời.</em>"
      },
      {
        "question": "All visitors must obtain a visitor pass at the reception desk ______ entering the facility.",
        "options": {
          "A": "prior to",
          "B": "except",
          "C": "ahead",
          "D": "inside"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. prior to</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần một giới từ đi kèm với dạng V-ing <code>entering</code> phía sau.<br>- Cấu trúc: <code>prior to + V-ing / Noun</code> = <code>before</code> (trước khi).<br>- Do đó chọn cụm giới từ <strong class=\"hl-vocab\">prior to</strong>.<br><br><strong>Dịch câu:</strong><br><em>Tall cả khách tham quan phải nhận thẻ khách tại quầy lễ tân trước khi vào cơ sở.</em>"
      },
      {
        "question": "The budget committee will carefully ______ all financial proposals before making a final decision.",
        "options": {
          "A": "review",
          "B": "reviews",
          "C": "reviewed",
          "D": "reviewing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. review</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau động từ khuyết thiếu <code>will</code> và trạng từ bổ nghĩa <code>carefully</code> → cần điền động từ nguyên mẫu (V-bare).<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">review</strong> (xem xét, đánh giá).<br><br><strong>Dịch câu:</strong><br><em>Ủy ban ngân sách sẽ xem xét cẩn thận tất cả các đề xuất tài chính trước khi đưa ra quyết định cuối cùng.</em>"
      },
      {
        "question": "Customers who purchase three or more items are ______ for a ten percent discount.",
        "options": {
          "A": "eligible",
          "B": "eligibility",
          "C": "eligibly",
          "D": "election"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. eligible</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau động từ liên kết <code>are</code> và trước giới từ <code>for</code> → cần điền một tính từ.<br>- Cấu trúc quen thuộc: <code>be eligible for something / to do something</code> (đủ điều kiện, đủ tư cách nhận cái gì).<br>- Chọn tính từ <strong class=\"hl-vocab\">eligible</strong>.<br><br><strong>Dịch câu:</strong><br><em>Khách hàng mua từ ba sản phẩm trở lên sẽ đủ điều kiện được giảm giá mười phần trăm.</em>"
      },
      {
        "question": "The manager gave a brief ______ of the new project guidelines during the meeting.",
        "options": {
          "A": "explain",
          "B": "explanation",
          "C": "explanatory",
          "D": "explained"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. explanation</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau mạo từ <code>a</code> và tính từ <code>brief</code> (ngắn gọn) → cần điền một danh từ để tạo thành cụm danh từ.<br>- Chọn danh từ <strong class=\"hl-vocab\">explanation</strong> (sự giải thích).<br><br><strong>Dịch câu:</strong><br><em>Người quản lý đã đưa ra lời giải thích ngắn gọn về các hướng dẫn dự án mới trong suốt cuộc họp.</em>"
      },
      {
        "question": "The construction of the new headquarters is expected to be completed ______ schedule.",
        "options": {
          "A": "ahead of",
          "B": "in",
          "C": "at",
          "D": "for"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. ahead of</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đi kèm với danh từ <code>schedule</code> (lịch trình) phía sau để chỉ tiến độ vượt kế hoạch.<br>- Cụm giới từ cố định: <code>ahead of schedule</code> (trước tiến độ/trước lịch trình).<br>- Loại C (at) vì không đi cùng schedule để chỉ thời gian hoàn thành (chỉ có \"on schedule\" hoặc \"ahead of schedule\").<br>- Do đó chọn cụm giới từ <strong class=\"hl-vocab\">ahead of</strong>.<br><br><strong>Dịch câu:</strong><br><em>Việc xây dựng trụ sở mới dự kiến sẽ hoàn thành trước tiến độ.</em>"
      },
      {
        "question": "If you experience any technical difficulties, please contact our support team ______ assistance.",
        "options": {
          "A": "for",
          "B": "to",
          "C": "with",
          "D": "by"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. for</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đi kèm sau cụm động từ <code>contact someone</code> để chỉ mục đích yêu cầu sự giúp đỡ.<br>- Cấu trúc: <code>contact someone for something</code> (liên hệ ai đó để được/yêu cầu cái gì).<br>- Chọn giới từ <strong class=\"hl-vocab\">for</strong>.<br><br><strong>Dịch câu:</strong><br><em>Nếu bạn gặp bất kỳ khó khăn kỹ thuật nào, vui lòng liên hệ với đội ngũ hỗ trợ của chúng tôi để được giúp đỡ.</em>"
      },
      {
        "question": "The restaurant is closed for renovations but is expected to ______ early next month.",
        "options": {
          "A": "reopen",
          "B": "reopening",
          "C": "reopened",
          "D": "reopens"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. reopen</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau từ chỉ mục đích <code>to</code> (nằm trong cấu trúc <code>be expected to</code>) → cần điền một động từ nguyên mẫu (V-bare).<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">reopen</strong> (mở cửa trở lại).<br><br><strong>Dịch câu:</strong><br><em>Nhà hàng đóng cửa để cải tạo nhưng dự kiến sẽ mở cửa trở lại vào đầu tháng tới.</em>"
      },
      {
        "question": "Ms. Cho has been appointed as the new director because of her ______ experience in HR.",
        "options": {
          "A": "extend",
          "B": "extensive",
          "C": "extensively",
          "D": "extension"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. extensive</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng trước danh từ <code>experience</code> (kinh nghiệm) và sau tính từ sở hữu <code>her</code> → cần điền một tính từ bổ nghĩa cho danh từ.<br>- Chọn tính từ <strong class=\"hl-vocab\">extensive</strong> (sâu rộng, phong phú).<br><br><strong>Dịch câu:</strong><br><em>Cô Cho đã được bổ nhiệm làm giám đốc mới nhờ kinh nghiệm sâu rộng trong lĩnh vực nhân sự.</em>"
      },
      {
        "question": "The company decided to terminate the lease contract ______ the landlord failed to repair the roof.",
        "options": {
          "A": "because",
          "B": "due to",
          "C": "despite",
          "D": "although"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. because</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau chỗ trống là một mệnh đề hoàn chỉnh (S + V: <code>the landlord failed to...</code>) → cần một liên từ.<br>- Loại B vì là giới từ. Loại C, D không hợp nghĩa.<br>- Chọn liên từ chỉ nguyên nhân <strong class=\"hl-vocab\">because</strong> (bởi vì).<br><br><strong>Dịch câu:</strong><br><em>Công ty quyết định chấm dứt hợp đồng thuê vì chủ nhà đã không sửa chữa mái nhà.</em>"
      },
      {
        "question": "We apologize for any inconvenience caused by the ______ of the regional conference.",
        "options": {
          "A": "cancel",
          "B": "cancellation",
          "C": "canceling",
          "D": "canceled"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. cancellation</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau mạo từ <code>the</code> và trước giới từ <code>of</code> → cần điền một danh từ.<br>- Chọn danh từ <strong class=\"hl-vocab\">cancellation</strong> (sự hủy bỏ).<br><br><strong>Dịch câu:</strong><br><em>Chúng tôi xin lỗi vì bất kỳ sự bất tiện nào gây ra bởi việc hủy bỏ hội nghị khu vực.</em>"
      },
      {
        "question": "The HR director is committed to hiring candidates ______ demonstrate excellent communication skills.",
        "options": {
          "A": "who",
          "B": "which",
          "C": "whose",
          "D": "whom"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. who</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng ngay sau danh từ chỉ người <code>candidates</code> (ứng viên) và đứng trước động từ chính <code>demonstrate</code> → cần một đại từ quan hệ đóng vai trò làm chủ ngữ chỉ người.<br>- Chọn đại từ quan hệ <strong class=\"hl-vocab\">who</strong>.<br><br><strong>Dịch câu:</strong><br><em>Giám đốc nhân sự cam kết tuyển dụng những ứng viên thể hiện kỹ năng giao tiếp xuất sắc.</em>"
      },
      {
        "question": "The presentation by Mr. Gomez was very ______ and well received by the audience.",
        "options": {
          "A": "inform",
          "B": "informative",
          "C": "information",
          "D": "informatively"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. informative</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau trạng từ chỉ mức độ <code>very</code> và động từ liên kết <code>was</code> → cần điền một tính từ đóng vai trò tính từ vị ngữ.<br>- Chọn tính từ <strong class=\"hl-vocab\">informative</strong> (nhiều thông tin hữu ích).<br><br><strong>Dịch câu:</strong><br><em>Bài thuyết trình của ông Gomez rất nhiều thông tin bổ ích và được khán giả đón nhận nồng nhiệt.</em>"
      },
      {
        "question": "Staff members are encouraged to submit their travel expense reports ______ to ensure quick reimbursement.",
        "options": {
          "A": "prompt",
          "B": "promptly",
          "C": "promptness",
          "D": "promptitude"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. promptly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau một mệnh đề hoàn chỉnh (S + V + O: <code>submit their travel expense reports</code>) → cần điền một trạng từ để bổ nghĩa cho hành động nộp báo cáo.<br>- Chọn trạng từ <strong class=\"hl-vocab\">promptly</strong> (nhanh chóng, ngay lập tức).<br><br><strong>Dịch câu:</strong><br><em>Nhân viên được khuyến khích nộp báo cáo chi phí công tác nhanh chóng để đảm bảo việc hoàn tiền diễn ra mau lẹ.</em>"
      },
      {
        "question": "The new software is fully ______ with all major operating systems.",
        "options": {
          "A": "compatible",
          "B": "compatibility",
          "C": "compatibly",
          "D": "compact"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. compatible</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau động từ liên kết <code>is</code> và trạng từ <code>fully</code> → cần điền một tính từ.<br>- Cấu trúc: <code>be compatible with something</code> (tương thích với cái gì).<br>- Chọn tính từ <strong class=\"hl-vocab\">compatible</strong>.<br><br><strong>Dịch câu:</strong><br><em>Phần mềm mới hoàn toàn tương thích với tất cả các hệ điều hành lớn.</em>"
      },
      {
        "question": "The customer service representative handled the complaint with great ______ and patience.",
        "options": {
          "A": "professional",
          "B": "professionalism",
          "C": "professionally",
          "D": "professionalize"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. professionalism</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau giới từ <code>with</code> và tính từ <code>great</code> → cần điền một danh từ để tạo thành trạng từ chỉ cách thức.<br>- Chọn danh từ chỉ phẩm chất <strong class=\"hl-vocab\">professionalism</strong> (sự chuyên nghiệp).<br><br><strong>Dịch câu:</strong><br><em>Đại diện dịch vụ khách hàng đã giải quyết khiếu nại với sự chuyên nghiệp và kiên nhẫn tuyệt vời.</em>"
      },
      {
        "question": "The contract states that the payment must be made within thirty days of the ______ date.",
        "options": {
          "A": "invoice",
          "B": "invoices",
          "C": "invoiced",
          "D": "invoicing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. invoice</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>date</code> để bổ nghĩa và tạo thành cụm danh từ kép thông dụng trong thương mại: <code>invoice date</code> (ngày ghi trên hóa đơn).<br>- Chọn danh từ <strong class=\"hl-vocab\">invoice</strong>.<br><br><strong>Dịch câu:</strong><br><em>Hợp đồng quy định rằng thanh toán phải được thực hiện trong vòng ba mươi ngày kể từ ngày ghi trên hóa đơn.</em>"
      },
      {
        "question": "The board of directors has decided to ______ the expansion of the overseas branch next fiscal year.",
        "options": {
          "A": "approve",
          "B": "approval",
          "C": "approved",
          "D": "approving"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. approve</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau từ chỉ mục đích <code>to</code> (trong cấu trúc <code>decide to</code>) → cần điền một động từ nguyên mẫu (V-bare).<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">approve</strong> (phê duyệt).<br><br><strong>Dịch câu:</strong><br><em>Ban giám đốc đã quyết định phê duyệt việc mở rộng chi nhánh nước ngoài vào năm tài chính tới.</em>"
      },
      {
        "question": "The company will purchase additional machinery to ______ production capacity at the main facility.",
        "options": {
          "A": "increase",
          "B": "increases",
          "C": "increased",
          "D": "increasing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. increase</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau từ chỉ mục đích <code>to</code> → cần điền động từ nguyên mẫu (V-bare).<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">increase</strong> (tăng lên).<br><br><strong>Dịch câu:</strong><br><em>Công ty sẽ mua thêm máy móc để tăng năng suất sản xuất tại nhà máy chính.</em>"
      },
      {
        "question": "The new policy aims to reduce operational costs ______ compromising product quality.",
        "options": {
          "A": "without",
          "B": "besides",
          "C": "except",
          "D": "inside"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. without</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần một giới từ phù hợp ngữ cảnh đi cùng danh động từ <code>compromising</code>.<br>- Ý nghĩa: giảm chi phí vận hành mà <strong>không làm ảnh hưởng/thỏa hiệp</strong> đến chất lượng sản phẩm → chọn giới từ <strong class=\"hl-vocab\">without</strong>.<br><br><strong>Dịch câu:</strong><br><em>Chính sách mới nhằm mục đích giảm chi phí vận hành mà không làm ảnh hưởng đến chất lượng sản phẩm.</em>"
      },
      {
        "question": "The research team conducted a ______ analysis of the consumer market trends before launching the product.",
        "options": {
          "A": "thorough",
          "B": "thoroughly",
          "C": "thoroughness",
          "D": "though"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. thorough</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng trước danh từ <code>analysis</code> và sau mạo từ <code>a</code> → cần điền một tính từ bổ nghĩa cho danh từ.<br>- Chọn tính từ <strong class=\"hl-vocab\">thorough</strong> (kỹ lưỡng, chi tiết, thấu đáo).<br><br><strong>Dịch câu:</strong><br><em>Nhóm nghiên cứu đã thực hiện một phân tích kỹ lưỡng về các xu hướng thị trường tiêu dùng trước khi ra mắt sản phẩm.</em>"
      },
      {
        "question": "Only employees ______ have completed the training program are authorized to operate this machinery.",
        "options": {
          "A": "who",
          "B": "whom",
          "C": "whose",
          "D": "which"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. who</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng ngay sau danh từ chỉ người <code>employees</code> và đứng trước động từ <code>have completed</code> → cần một đại từ quan hệ đóng vai trò chủ ngữ chỉ người.<br>- Chọn đại từ quan hệ <strong class=\"hl-vocab\">who</strong>.<br><br><strong>Dịch câu:</strong><br><em>Chỉ những nhân viên đã hoàn thành chương trình đào tạo mới được phép vận hành máy móc này.</em>"
      },
      {
        "question": "The supervisor requested all team members to ______ the agenda for the upcoming seminar.",
        "options": {
          "A": "review",
          "B": "reviews",
          "C": "reviewed",
          "D": "reviewing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. review</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau từ chỉ mục đích <code>to</code> → cần điền một động từ nguyên mẫu (V-bare).<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">review</strong> (xem xét, kiểm tra).<br><br><strong>Dịch câu:</strong><br><em>Người giám sát đã yêu cầu tất cả các thành viên trong nhóm xem xét chương trình nghị sự cho buổi hội thảo sắp tới.</em>"
      },
      {
        "question": "The company's annual revenue has grown ______ over the past three years due to strong sales.",
        "options": {
          "A": "sign",
          "B": "significant",
          "C": "significantly",
          "D": "significance"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. significantly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chỗ trống đứng sau động từ ở dạng hoàn thành <code>has grown</code> → cần điền một trạng từ bổ nghĩa cho động từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">significantly</strong> (đáng kể, nhiều).<br><br><strong>Dịch câu:</strong><br><em>Doanh thu hàng năm của công ty đã tăng trưởng đáng kể trong ba năm qua nhờ doanh số bán hàng mạnh mẽ.</em>"
      }
    ]
  },
  {
    "id": 2,
    "title": "BÀI ÔN TẬP 02",
    "questions": [
      {
        "question": "All employees should submit ______ vacation requests to the HR department at least two weeks in advance.",
        "options": {
          "A": "their",
          "B": "them",
          "C": "themselves",
          "D": "they"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. their</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước cụm danh từ <code>vacation requests</code> → cần tính từ sở hữu.<br>- Chọn <strong class=\"hl-vocab\">their</strong> (của họ) để chỉ các yêu cầu của nhân viên.<br><br><strong>Dịch câu:</strong><br><em>Tất cả nhân viên nên nộp các yêu cầu nghỉ phép của họ cho phòng nhân sự trước ít nhất hai tuần.</em>"
      },
      {
        "question": "The CEO will present the annual ______ reports at the shareholder meeting tomorrow.",
        "options": {
          "A": "finance",
          "B": "financial",
          "C": "financially",
          "D": "financed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. financial</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>reports</code> → cần tính từ bổ nghĩa.<br>- Chọn <strong class=\"hl-vocab\">financial</strong> (thuộc về tài chính).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc điều hành sẽ trình bày các báo cáo tài chính hàng năm tại cuộc họp cổ đông vào ngày mai.</em>"
      },
      {
        "question": "Please log in to the employee portal to ______ your contact information.",
        "options": {
          "A": "update",
          "B": "updates",
          "C": "updated",
          "D": "updating"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. update</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau <code>to</code> chỉ mục đích → cần động từ nguyên mẫu (V_bare).<br>- Chọn <strong class=\"hl-vocab\">update</strong> (cập nhật).<br><br><strong>Dịch câu:</strong><br><em>Vui lòng đăng nhập vào cổng thông tin nhân viên để cập nhật thông tin liên hệ của bạn.</em>"
      },
      {
        "question": "The shipment of raw materials was delayed ______ severe weather conditions.",
        "options": {
          "A": "because of",
          "B": "although",
          "C": "despite",
          "D": "during"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. because of</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Phía sau là cụm danh từ <code>severe weather conditions</code> (điều kiện thời tiết khắc nghiệt).<br>- Cần một giới từ chỉ nguyên nhân → chọn <strong class=\"hl-vocab\">because of</strong> (bởi vì).<br><br><strong>Dịch câu:</strong><br><em>Lô hàng nguyên liệu thô đã bị trì hoãn do điều kiện thời tiết khắc nghiệt.</em>"
      },
      {
        "question": "The committee chose Mr. Patel because he proposed the most ______ solution to the problem.",
        "options": {
          "A": "creative",
          "B": "creatively",
          "C": "create",
          "D": "creativity"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. creative</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>solution</code> và sau trạng từ chỉ mức độ <code>most</code> → cần tính từ.<br>- Chọn <strong class=\"hl-vocab\">creative</strong> (sáng tạo).<br><br><strong>Dịch câu:</strong><br><em>Ủy ban đã chọn ông Patel vì ông đã đề xuất giải pháp sáng tạo nhất cho vấn đề.</em>"
      },
      {
        "question": "Staff members are required to attend the seminar ______ they are working remotely.",
        "options": {
          "A": "even if",
          "B": "despite",
          "C": "besides",
          "D": "during"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. even if</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Phía sau là một mệnh đề hoàn chỉnh (S + V) → cần một liên từ.<br>- Phù hợp ngữ cảnh chỉ sự nhượng bộ → chọn liên từ <strong class=\"hl-vocab\">even if</strong> (ngay cả khi).<br><br><strong>Dịch câu:</strong><br><em>Các nhân viên được yêu cầu tham dự buổi hội thảo ngay cả khi họ đang làm việc từ xa.</em>"
      },
      {
        "question": "The new security system will be ______ installed throughout the building next weekend.",
        "options": {
          "A": "complete",
          "B": "completely",
          "C": "completeness",
          "D": "completing"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. completely</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng giữa trợ động từ bị động <code>will be</code> và động từ phân từ hai <code>installed</code> → cần một trạng từ bổ nghĩa.<br>- Chọn trạng từ <strong class=\"hl-vocab\">completely</strong> (hoàn toàn).<br><br><strong>Dịch câu:</strong><br><em>Hệ thống an ninh mới sẽ được lắp đặt hoàn toàn trong toàn bộ tòa nhà vào cuối tuần tới.</em>"
      },
      {
        "question": "The marketing director is pleased with the ______ results of the advertising campaign.",
        "options": {
          "A": "initial",
          "B": "initially",
          "C": "initiation",
          "D": "initialize"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. initial</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>results</code> → cần tính từ bổ nghĩa.<br>- Chọn <strong class=\"hl-vocab\">initial</strong> (ban đầu).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc tiếp thị hài lòng với kết quả ban đầu của chiến dịch quảng cáo.</em>"
      },
      {
        "question": "Mr. Wong is responsible for ______ the hiring process for new software engineers.",
        "options": {
          "A": "manage",
          "B": "managing",
          "C": "management",
          "D": "manager"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. managing</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau giới từ <code>for</code> và có tân ngữ phía sau (the hiring process) → cần danh động từ (V-ing).<br>- Chọn <strong class=\"hl-vocab\">managing</strong> (việc quản lý).<br><br><strong>Dịch câu:</strong><br><em>Ông Wong chịu trách nhiệm quản lý quy trình tuyển dụng kỹ sư phần mềm mới.</em>"
      },
      {
        "question": "The new guidelines are designed to help employees work more ______.",
        "options": {
          "A": "efficient",
          "B": "efficiently",
          "C": "efficiency",
          "D": "efficacious"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. efficiently</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ thường <code>work</code> → cần một trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">efficiently</strong> (một cách hiệu quả).<br><br><strong>Dịch câu:</strong><br><em>Các hướng dẫn mới được thiết kế để giúp nhân viên làm việc hiệu quả hơn.</em>"
      },
      {
        "question": "The technical committee has ______ completed the safety inspection of the manufacturing plant.",
        "options": {
          "A": "successful",
          "B": "successfully",
          "C": "success",
          "D": "succeed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. successfully</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng giữa trợ động từ <code>has</code> và phân từ hai <code>completed</code> → cần trạng từ.<br>- Chọn <strong class=\"hl-vocab\">successfully</strong> (một cách thành công/tốt đẹp).<br><br><strong>Dịch câu:</strong><br><em>Ủy ban kỹ thuật đã hoàn thành tốt đẹp việc kiểm tra an toàn của nhà máy sản xuất.</em>"
      },
      {
        "question": "Ms. Jenkins will present her research findings ______ the upcoming scientific symposium.",
        "options": {
          "A": "at",
          "B": "on",
          "C": "to",
          "D": "with"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. at</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Giới từ đi kèm với các sự kiện, hội nghị, hội thảo → dùng giới từ <strong class=\"hl-vocab\">at</strong> (tại).<br>- Chọn giới từ <strong class=\"hl-vocab\">at</strong>.<br><br><strong>Dịch câu:</strong><br><em>Cô Jenkins sẽ trình bày các kết quả nghiên cứu của mình tại hội nghị khoa học sắp tới.</em>"
      },
      {
        "question": "Customer feedback is extremely valuable ______ it helps us improve our product quality.",
        "options": {
          "A": "because",
          "B": "due to",
          "C": "although",
          "D": "unless"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. because</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau chỗ trống là một mệnh đề hoàn chỉnh (S + V) chỉ lý do nguyên nhân → cần liên từ phụ thuộc chỉ nguyên nhân.<br>- Chọn <strong class=\"hl-vocab\">because</strong> (bởi vì). Do <code>due to</code> là giới từ nên không đi với mệnh đề.<br><br><strong>Dịch câu:</strong><br><em>Ý kiến phản hồi của khách hàng là vô cùng quý giá vì nó giúp chúng tôi cải thiện chất lượng sản phẩm.</em>"
      },
      {
        "question": "The board members discussed the merger ______ for nearly three hours before voting.",
        "options": {
          "A": "proposal",
          "B": "propose",
          "C": "proposing",
          "D": "proposed"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. proposal</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau danh từ <code>merger</code> để tạo thành cụm danh từ kép: <code>merger proposal</code> (đề xuất sáp nhập).<br>- Chọn danh từ <strong class=\"hl-vocab\">proposal</strong>.<br><br><strong>Dịch câu:</strong><br><em>Các thành viên ban quản trị đã thảo luận về đề xuất sáp nhập trong gần ba giờ trước khi bỏ phiếu.</em>"
      },
      {
        "question": "The newly hired manager has ______ experience in corporate restructuring.",
        "options": {
          "A": "extensive",
          "B": "extend",
          "C": "extensively",
          "D": "extension"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. extensive</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>experience</code> → cần tính từ bổ nghĩa.<br>- Chọn <strong class=\"hl-vocab\">extensive</strong> (sâu rộng, phong phú).<br><br><strong>Dịch câu:</strong><br><em>Quản lý mới được thuê có kinh nghiệm sâu rộng trong việc tái cấu trúc doanh nghiệp.</em>"
      },
      {
        "question": "Employees who wish to enroll in the training course must do so ______ Friday afternoon.",
        "options": {
          "A": "by",
          "B": "until",
          "C": "since",
          "D": "during"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. by</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần giới từ chỉ thời hạn chót (deadline) → chọn <strong class=\"hl-vocab\">by</strong> (trước/hạn chót là).<br>- Tránh nhầm với <code>until</code> chỉ hành động kéo dài liên tục cho tới thời điểm đó.<br><br><strong>Dịch câu:</strong><br><em>Những nhân viên muốn đăng ký khóa đào tạo phải đăng ký trước chiều thứ Sáu.</em>"
      },
      {
        "question": "The company decided to implement the new policy ______ opposition from some staff members.",
        "options": {
          "A": "despite",
          "B": "although",
          "C": "because of",
          "D": "unless"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. despite</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau chỗ trống là cụm danh từ chỉ sự đối lập → cần giới từ chỉ sự nhượng bộ.<br>- Chọn giới từ <strong class=\"hl-vocab\">despite</strong> (mặc dù). Loại <code>although</code> vì là liên từ (đòi hỏi mệnh đề).<br><br><strong>Dịch câu:</strong><br><em>Công ty quyết định thực hiện chính sách mới bất chấp sự phản đối từ một số nhân viên.</em>"
      },
      {
        "question": "All personal data must be kept strictly ______ to protect customer privacy.",
        "options": {
          "A": "confidential",
          "B": "confidentiality",
          "C": "confidentially",
          "D": "confidence"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. confidential</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc bị động: <code>keep + object + adjective</code> → dạng bị động là <code>be kept + adjective</code>.<br>- Trạng từ <code>strictly</code> bổ nghĩa cho tính từ phía sau. Chọn tính từ <strong class=\"hl-vocab\">confidential</strong> (bảo mật/kín).<br><br><strong>Dịch câu:</strong><br><em>Tất cả dữ liệu cá nhân phải được giữ tuyệt đối bảo mật để bảo vệ quyền riêng tư của khách hàng.</em>"
      },
      {
        "question": "The supervisor requested that all team members ______ the project guidelines before the launch.",
        "options": {
          "A": "review",
          "B": "reviews",
          "C": "reviewed",
          "D": "reviewing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. review</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc câu giả định (Subjunctive mood) đi với động từ chỉ yêu cầu, đề nghị: <code>request + that + S + V (nguyên mẫu không chia / bare infinitive)</code>.<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">review</strong>.<br><br><strong>Dịch câu:</strong><br><em>Người giám sát đã yêu cầu tất cả các thành viên trong nhóm xem xét các hướng dẫn của dự án trước khi khởi chạy.</em>"
      },
      {
        "question": "Please inform the IT helpdesk immediately ______ you experience any system issues.",
        "options": {
          "A": "if",
          "B": "whether",
          "C": "unless",
          "D": "although"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. if</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Mối quan hệ điều kiện giữa hai mệnh đề (nếu gặp sự cố hệ thống thì báo ngay) → chọn liên từ chỉ điều kiện <strong class=\"hl-vocab\">if</strong> (nếu).<br><br><strong>Dịch câu:</strong><br><em>Vui lòng thông báo ngay cho bộ phận hỗ trợ CNTT nếu bạn gặp bất kỳ sự cố hệ thống nào.</em>"
      },
      {
        "question": "The renovation of the branch office is expected to be completed ______ schedule.",
        "options": {
          "A": "ahead of",
          "B": "at",
          "C": "for",
          "D": "in"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. ahead of</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cụm giới từ chỉ thời gian cố định: <code>ahead of schedule</code> (trước tiến độ/lịch trình).<br>- Chọn giới từ <strong class=\"hl-vocab\">ahead of</strong>.<br><br><strong>Dịch câu:</strong><br><em>Việc cải tạo văn phòng chi nhánh dự kiến sẽ hoàn thành trước tiến độ.</em>"
      },
      {
        "question": "We must ensure that all machinery is maintained in ______ working condition.",
        "options": {
          "A": "excellent",
          "B": "excellently",
          "C": "excel",
          "D": "excellence"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. excellent</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước cụm danh từ <code>working condition</code> → cần một tính từ bổ nghĩa.<br>- Chọn tính từ <strong class=\"hl-vocab\">excellent</strong> (xuất sắc, tốt).<br><br><strong>Dịch câu:</strong><br><em>Chúng ta phải đảm bảo rằng tất cả máy móc đều được bảo dưỡng ở điều kiện hoạt động tốt.</em>"
      },
      {
        "question": "The guest speaker spoke so ______ that the entire audience remained fully engaged.",
        "options": {
          "A": "eloquently",
          "B": "eloquent",
          "C": "eloquence",
          "D": "eloquently of"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. eloquently</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau cấu trúc <code>so... that</code> và bổ nghĩa cho động từ thường <code>spoke</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">eloquently</strong> (hùng hồn, lưu loát).<br><br><strong>Dịch câu:</strong><br><em>Diễn giả khách mời đã phát biểu hùng hồn đến nỗi toàn bộ khán giả đều tập trung lắng nghe.</em>"
      },
      {
        "question": "The new software allows users to generate custom financial reports ______.",
        "options": {
          "A": "easily",
          "B": "easy",
          "C": "ease",
          "D": "easier"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. easily</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng ở cuối câu và bổ nghĩa cho động từ <code>generate</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">easily</strong> (một cách dễ dàng).<br><br><strong>Dịch câu:</strong><br><em>Phần mềm mới cho phép người dùng tạo các báo cáo tài chính tùy chỉnh một cách dễ dàng.</em>"
      },
      {
        "question": "Mr. Davis will serve as the interim manager ______ a permanent replacement is found.",
        "options": {
          "A": "until",
          "B": "by",
          "C": "during",
          "D": "since"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. until</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau chỗ trống là một mệnh đề chỉ thời gian kéo dài cho đến khi một sự kiện khác xảy ra → chọn liên từ <strong class=\"hl-vocab\">until</strong> (cho đến khi).<br><br><strong>Dịch câu:</strong><br><em>Ông Davis sẽ đảm nhiệm vai trò quản lý tạm thời cho đến khi tìm được người thay thế chính thức.</em>"
      },
      {
        "question": "The laboratory technicians must handle all chemicals ______ to prevent accidents.",
        "options": {
          "A": "cautiously",
          "B": "cautious",
          "C": "caution",
          "D": "cautiousness"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. cautiously</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ thường <code>handle</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">cautiously</strong> (một cách cẩn trọng).<br><br><strong>Dịch câu:</strong><br><em>Các kỹ thuật viên phòng thí nghiệm phải xử lý tất cả các hóa chất một cách cẩn trọng để ngăn ngừa tai nạn.</em>"
      },
      {
        "question": "Any suggestions for reducing office waste should be submitted ______ the sustainability committee.",
        "options": {
          "A": "to",
          "B": "for",
          "C": "by",
          "D": "with"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc động từ: <code>submit something to someone / some committee</code> (nộp/gửi cái gì đến ai đó / ủy ban nào đó).<br>- Chọn giới từ <strong class=\"hl-vocab\">to</strong>.<br><br><strong>Dịch câu:</strong><br><em>Bất kỳ đề xuất nào về việc giảm thiểu chất thải văn phòng nên được gửi lên ủy ban phát triển bền vững.</em>"
      },
      {
        "question": "The corporate event was postponed ______ the unexpected train strike.",
        "options": {
          "A": "due to",
          "B": "because",
          "C": "although",
          "D": "even if"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. due to</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước cụm danh từ chỉ lý do nguyên nhân (unexpected train strike) → cần giới từ chỉ nguyên nhân.<br>- Chọn <strong class=\"hl-vocab\">due to</strong> (do/vì). Loại <code>because</code> vì là liên từ.<br><br><strong>Dịch câu:</strong><br><em>Sự kiện của công ty đã bị hoãn lại do cuộc đình công xe lửa bất ngờ.</em>"
      },
      {
        "question": "The HR director praised the team for their ______ contribution to the project.",
        "options": {
          "A": "valuable",
          "B": "value",
          "C": "valuably",
          "D": "valuing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. valuable</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>contribution</code> và sau tính từ sở hữu <code>their</code> → cần một tính từ bổ nghĩa.<br>- Chọn tính từ <strong class=\"hl-vocab\">valuable</strong> (có giá trị).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc nhân sự đã ca ngợi cả nhóm vì sự đóng góp có giá trị của họ cho dự án.</em>"
      },
      {
        "question": "The CEO expressed her ______ gratitude to all staff members for their hard work.",
        "options": {
          "A": "sincere",
          "B": "sincerely",
          "C": "sincerity",
          "D": "sincereness"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. sincere</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>gratitude</code> và sau tính từ sở hữu <code>her</code> → cần một tính từ bổ nghĩa.<br>- Chọn tính từ <strong class=\"hl-vocab\">sincere</strong> (chân thành).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc điều hành đã bày tỏ lòng biết ơn chân thành của mình tới tất cả các nhân viên vì sự làm việc chăm chỉ của họ.</em>"
      }
    ]
  },
  {
    "id": 3,
    "title": "BÀI ÔN TẬP 03",
    "questions": [
      {
        "question": "The marketing team is developing a new campaign to promote ______ latest product line.",
        "options": {
          "A": "our",
          "B": "we",
          "C": "us",
          "D": "ourselves"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. our</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước cụm danh từ <code>latest product line</code> → cần tính từ sở hữu.<br>- Chọn <strong class=\"hl-vocab\">our</strong> (của chúng tôi).<br><br><strong>Dịch câu:</strong><br><em>Nhóm tiếp thị đang phát triển một chiến dịch mới để quảng bá dòng sản phẩm mới nhất của chúng tôi.</em>"
      },
      {
        "question": "Please submit your travel expense reports directly to the accounts ______ for reimbursement.",
        "options": {
          "A": "department",
          "B": "depart",
          "C": "departed",
          "D": "departing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. department</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau danh từ <code>accounts</code> để tạo thành cụm danh từ: <code>accounts department</code> (phòng kế toán).<br>- Chọn danh từ <strong class=\"hl-vocab\">department</strong>.<br><br><strong>Dịch câu:</strong><br><em>Vui lòng nộp báo cáo chi phí đi lại của bạn trực tiếp cho phòng kế toán để được hoàn tiền.</em>"
      },
      {
        "question": "The manager was pleased with the ______ completion of the warehouse inventory audit.",
        "options": {
          "A": "timely",
          "B": "time",
          "C": "timeliness",
          "D": "timer"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. timely</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>completion</code> và sau mạo từ <code>the</code> → cần tính từ bổ nghĩa.<br>- Chọn tính từ đuôi -ly đặc biệt <strong class=\"hl-vocab\">timely</strong> (kịp thời, đúng lúc).<br><br><strong>Dịch câu:</strong><br><em>Quản lý hài lòng với việc hoàn thành kịp thời việc kiểm kê kho hàng.</em>"
      },
      {
        "question": "The new software was designed to run ______ on all major operating systems.",
        "options": {
          "A": "efficiently",
          "B": "efficient",
          "C": "efficiency",
          "D": "efficacious"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. efficiently</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ thường <code>run</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">efficiently</strong> (một cách hiệu quả).<br><br><strong>Dịch câu:</strong><br><em>Phần mềm mới được thiết kế để chạy hiệu quả trên tất cả các hệ điều hành lớn.</em>"
      },
      {
        "question": "The conference had to be canceled ______ the sudden flight delays.",
        "options": {
          "A": "due to",
          "B": "because",
          "C": "although",
          "D": "despite"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. due to</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước cụm danh từ <code>the sudden flight delays</code> để chỉ nguyên nhân → chọn giới từ <strong class=\"hl-vocab\">due to</strong> (do/vì).<br><br><strong>Dịch câu:</strong><br><em>Hội nghị đã phải hủy bỏ do chuyến bay bị hoãn đột ngột.</em>"
      },
      {
        "question": "Mr. Patel will lead the negotiation ______ Ms. Garcia is attending a training seminar.",
        "options": {
          "A": "while",
          "B": "during",
          "C": "because of",
          "D": "in spite of"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. while</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Liên kết hai mệnh đề xảy ra song song → chọn liên từ <strong class=\"hl-vocab\">while</strong> (trong khi). <code>during</code> là giới từ nên không đi với mệnh đề.<br><br><strong>Dịch câu:</strong><br><em>Ông Patel sẽ dẫn dắt cuộc đàm phán trong khi bà Garcia tham dự hội thảo đào tạo.</em>"
      },
      {
        "question": "The legal advisor recommends that the client ______ the contract carefully before signing.",
        "options": {
          "A": "review",
          "B": "reviews",
          "C": "reviewed",
          "D": "reviewing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. review</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc câu giả định đi sau động từ khuyên bảo: <code>recommend + that + S + V (nguyên mẫu không chia)</code>.<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">review</strong>.<br><br><strong>Dịch câu:</strong><br><em>Cố vấn pháp lý khuyên khách hàng nên xem xét kỹ hợp đồng trước khi ký.</em>"
      },
      {
        "question": "All visitors must obtain a security badge ______ entering the research facility.",
        "options": {
          "A": "before",
          "B": "during",
          "C": "between",
          "D": "inside"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. before</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Sau chỗ trống là danh động từ <code>entering</code> chỉ hành động chuẩn bị thực hiện → chọn giới từ thời gian <strong class=\"hl-vocab\">before</strong> (trước khi).<br><br><strong>Dịch câu:</strong><br><em>Tất cả khách truy cập phải nhận thẻ an ninh trước khi vào cơ sở nghiên cứu.</em>"
      },
      {
        "question": "The HR director announced that Ms. Kim will be responsible ______ the training program.",
        "options": {
          "A": "for",
          "B": "to",
          "C": "with",
          "D": "at"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. for</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc tính từ đi với giới từ: <code>be responsible for something / doing something</code> (chịu trách nhiệm cho cái gì / việc gì).<br>- Chọn giới từ <strong class=\"hl-vocab\">for</strong>.<br><br><strong>Dịch câu:</strong><br><em>Giám đốc nhân sự thông báo rằng cô Kim sẽ chịu trách nhiệm về chương trình đào tạo.</em>"
      },
      {
        "question": "The company has seen a ______ increase in online sales over the last quarter.",
        "options": {
          "A": "significant",
          "B": "significance",
          "C": "significantly",
          "D": "sign"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. significant</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>increase</code> và sau mạo từ <code>a</code> → cần tính từ bổ nghĩa.<br>- Chọn tính từ <strong class=\"hl-vocab\">significant</strong> (đáng kể).<br><br><strong>Dịch câu:</strong><br><em>Công ty đã thấy doanh số bán hàng trực tuyến tăng đáng kể trong quý vừa qua.</em>"
      },
      {
        "question": "Applicants must provide at least two professional ______ along with their résumés.",
        "options": {
          "A": "references",
          "B": "refers",
          "C": "referred",
          "D": "referring"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. references</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau tính từ <code>professional</code> và đứng ở vị trí tân ngữ → cần danh từ số nhiều (do có lượng từ <code>at least two</code>).<br>- Chọn danh từ <strong class=\"hl-vocab\">references</strong> (người/thư tham chiếu, chứng nhận).<br><br><strong>Dịch câu:</strong><br><em>Ứng viên phải cung cấp ít nhất hai người tham chiếu chuyên môn cùng với sơ yếu lý lịch của họ.</em>"
      },
      {
        "question": "The technician is inspecting the air conditioning units to ensure they operate ______.",
        "options": {
          "A": "properly",
          "B": "proper",
          "C": "propriety",
          "D": "properness"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. properly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ thường <code>operate</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">properly</strong> (một cách chính xác/hoạt động tốt).<br><br><strong>Dịch câu:</strong><br><em>Kỹ thuật viên đang kiểm tra các thiết bị điều hòa để đảm bảo chúng hoạt động tốt.</em>"
      },
      {
        "question": "The new policy will become ______ starting next Monday morning.",
        "options": {
          "A": "effective",
          "B": "effect",
          "C": "effectively",
          "D": "effectual"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. effective</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc động từ liên kết: <code>become + adjective</code> (trở nên như thế nào).<br>- Cụm từ cố định: <code>become effective</code> (có hiệu lực). Chọn tính từ <strong class=\"hl-vocab\">effective</strong>.<br><br><strong>Dịch câu:</strong><br><em>Chính sách mới sẽ bắt đầu có hiệu lực từ sáng thứ Hai tuần tới.</em>"
      },
      {
        "question": "The supervisor congratulated the design team ______ their outstanding performance.",
        "options": {
          "A": "on",
          "B": "for",
          "C": "with",
          "D": "at"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. on</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc động từ đi kèm giới từ: <code>congratulate someone on something</code> (chúc mừng ai đó về điều gì).<br>- Chọn giới từ <strong class=\"hl-vocab\">on</strong>.<br><br><strong>Dịch câu:</strong><br><em>Người giám sát chúc mừng nhóm thiết kế về thành tích xuất sắc của họ.</em>"
      },
      {
        "question": "The main facility is expected to reopen ______ the end of the month.",
        "options": {
          "A": "by",
          "B": "until",
          "C": "since",
          "D": "during"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. by</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần giới từ chỉ mốc thời gian hoàn thành hành động (trước thời điểm đó) → chọn giới từ <strong class=\"hl-vocab\">by</strong> (trước/hạn chót là).<br><br><strong>Dịch câu:</strong><br><em>Cơ sở chính dự kiến sẽ mở cửa trở lại trước cuối tháng.</em>"
      },
      {
        "question": "We apologized for the inconvenience caused by the ______ of the conference.",
        "options": {
          "A": "cancellation",
          "B": "cancel",
          "C": "canceling",
          "D": "canceled"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. cancellation</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau mạo từ <code>the</code> và trước giới từ <code>of</code> → cần danh từ.<br>- Chọn danh từ <strong class=\"hl-vocab\">cancellation</strong> (sự hủy bỏ).<br><br><strong>Dịch câu:</strong><br><em>Chúng tôi xin lỗi vì sự bất tiện gây ra bởi sự hủy bỏ hội nghị.</em>"
      },
      {
        "question": "The director wants to hire a consultant who has ______ knowledge of tax laws.",
        "options": {
          "A": "extensive",
          "B": "extend",
          "C": "extensively",
          "D": "extension"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. extensive</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>knowledge</code> và sau mạo từ <code>a</code> → cần tính từ bổ nghĩa.<br>- Chọn tính từ <strong class=\"hl-vocab\">extensive</strong> (rộng lớn, sâu sắc).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc muốn thuê một cố vấn có kiến thức sâu rộng về luật thuế.</em>"
      },
      {
        "question": "The billing statement must be paid in full within thirty days of the ______ date.",
        "options": {
          "A": "invoice",
          "B": "invoices",
          "C": "invoiced",
          "D": "invoicing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. invoice</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>date</code> tạo thành cụm danh từ kép thông dụng: <code>invoice date</code> (ngày xuất hóa đơn).<br>- Chọn danh từ <strong class=\"hl-vocab\">invoice</strong>.<br><br><strong>Dịch câu:</strong><br><em>Sao kê thanh toán phải được trả đầy đủ trong vòng 30 ngày kể từ ngày xuất hóa đơn.</em>"
      },
      {
        "question": "The project was completed ahead of schedule ______ the dedication of the team.",
        "options": {
          "A": "thanks to",
          "B": "because",
          "C": "although",
          "D": "in spite of"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. thanks to</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Phía sau là một cụm danh từ mang nghĩa tích cực chỉ nguyên nhân mang lại thành công → chọn giới từ <strong class=\"hl-vocab\">thanks to</strong> (nhờ có).<br><br><strong>Dịch câu:</strong><br><em>Dự án đã được hoàn thành trước thời hạn nhờ sự cống hiến của cả đội.</em>"
      },
      {
        "question": "Please ensure that all light fixtures are switched ______ before leaving the office.",
        "options": {
          "A": "off",
          "B": "out",
          "C": "down",
          "D": "away"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. off</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cụm động từ chỉ tắt thiết bị điện: <code>switch off / turn off</code> (tắt điện/tắt đèn).<br>- Chọn giới từ <strong class=\"hl-vocab\">off</strong>.<br><br><strong>Dịch câu:</strong><br><em>Vui lòng đảm bảo rằng tất cả các thiết bị chiếu sáng đã được tắt trước khi rời văn phòng.</em>"
      },
      {
        "question": "The new software is fully ______ with all older versions of the operating system.",
        "options": {
          "A": "compatible",
          "B": "compatibly",
          "C": "compatibility",
          "D": "compact"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. compatible</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau động từ liên kết <code>is</code> và bổ nghĩa bởi trạng từ <code>fully</code> → cần tính từ.<br>- Cấu trúc: <code>be compatible with something</code> (tương thích với cái gì). Chọn tính từ <strong class=\"hl-vocab\">compatible</strong>.<br><br><strong>Dịch câu:</strong><br><em>Phần mềm mới hoàn toàn tương thích với tất cả các phiên bản cũ hơn của hệ điều hành.</em>"
      },
      {
        "question": "The customer service representatives are trained to handle complaints ______.",
        "options": {
          "A": "professionally",
          "B": "professional",
          "C": "professionalism",
          "D": "profession"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. professionally</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ thường <code>handle</code> ở cuối câu → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">professionally</strong> (một cách chuyên nghiệp).<br><br><strong>Dịch câu:</strong><br><em>Các đại diện dịch vụ khách hàng được đào tạo để giải quyết các khiếu nại một cách chuyên nghiệp.</em>"
      },
      {
        "question": "The manager requested that the team ______ the monthly budget reports immediately.",
        "options": {
          "A": "submit",
          "B": "submits",
          "C": "submitted",
          "D": "submitting"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. submit</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc câu giả định đi sau động từ yêu cầu: <code>request + that + S + V (nguyên mẫu không chia)</code>.<br>- Chọn động từ nguyên mẫu <strong class=\"hl-vocab\">submit</strong>.<br><br><strong>Dịch câu:</strong><br><em>Quản lý yêu cầu nhóm nộp báo cáo ngân sách hàng tháng ngay lập tức.</em>"
      },
      {
        "question": "The board members approved the proposal ______ it aligns with the long-term goals.",
        "options": {
          "A": "since",
          "B": "due to",
          "C": "despite",
          "D": "unless"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. since</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Phía sau là một mệnh đề chỉ lý do → chọn liên từ chỉ lý do <strong class=\"hl-vocab\">since</strong> (bởi vì).<br><br><strong>Dịch câu:</strong><br><em>Các thành viên hội đồng quản trị đã thông qua đề xuất vì nó phù hợp với các mục tiêu dài hạn.</em>"
      },
      {
        "question": "Mr. Chang was appointed as the head of the marketing department ______ his success.",
        "options": {
          "A": "because of",
          "B": "although",
          "C": "because",
          "D": "even if"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. because of</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Phía sau là cụm danh từ chỉ lý do nguyên nhân (his success) → chọn giới từ chỉ lý do <strong class=\"hl-vocab\">because of</strong> (do/vì).<br><br><strong>Dịch câu:</strong><br><em>Ông Chang được bổ nhiệm làm trưởng phòng tiếp thị vì sự thành công của ông.</em>"
      },
      {
        "question": "We must inspect all incoming shipments ______ for potential damage.",
        "options": {
          "A": "thoroughly",
          "B": "thorough",
          "C": "thoroughness",
          "D": "though"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. thoroughly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ thường <code>inspect</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">thoroughly</strong> (một cách cẩn thận/kỹ lưỡng).<br><br><strong>Dịch câu:</strong><br><em>Chúng ta phải kiểm tra kỹ lưỡng tất cả các lô hàng sắp tới để phát hiện các hư hỏng tiềm ẩn.</em>"
      },
      {
        "question": "Only employees ______ have completed the safety course are allowed to enter the laboratory.",
        "options": {
          "A": "who",
          "B": "whom",
          "C": "whose",
          "D": "which"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. who</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần đại từ quan hệ thay thế cho danh từ chỉ người <code>employees</code> và đóng vai trò làm chủ ngữ cho động từ <code>have completed</code> phía sau → chọn <strong class=\"hl-vocab\">who</strong>.<br><br><strong>Dịch câu:</strong><br><em>Chỉ những nhân viên đã hoàn thành khóa học an toàn mới được phép vào phòng thí nghiệm.</em>"
      },
      {
        "question": "The construction workers completed the project ______ schedule despite the rain.",
        "options": {
          "A": "on",
          "B": "at",
          "C": "to",
          "D": "by"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. on</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cụm giới từ chỉ thời gian: <code>on schedule</code> (đúng lịch trình/tiến độ).<br>- Chọn giới từ <strong class=\"hl-vocab\">on</strong>.<br><br><strong>Dịch câu:</strong><br><em>Các công nhân xây dựng đã hoàn thành dự án đúng tiến độ bất chấp mưa.</em>"
      },
      {
        "question": "The company will launch a new line of organic cosmetics ______ next spring.",
        "options": {
          "A": "sometime",
          "B": "sometimes",
          "C": "somewhat",
          "D": "somehow"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. sometime</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Trạng từ chỉ một thời điểm không xác định trong tương lai → chọn <strong class=\"hl-vocab\">sometime</strong> (vào một lúc nào đó). Tránh nhầm với <code>sometimes</code> (thỉnh thoảng).<br><br><strong>Dịch câu:</strong><br><em>Công ty sẽ ra mắt một dòng mỹ phẩm hữu cơ mới vào một thời điểm nào đó trong mùa xuân tới.</em>"
      },
      {
        "question": "The customer service team is committed to resolving issues ______ for all clients.",
        "options": {
          "A": "promptly",
          "B": "prompt",
          "C": "promptness",
          "D": "promptitude"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. promptly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Bổ nghĩa cho động từ dạng V-ing <code>resolving</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">promptly</strong> (một cách nhanh chóng, kịp thời).<br><br><strong>Dịch câu:</strong><br><em>Đội ngũ dịch vụ khách hàng cam kết giải quyết các vấn đề một cách nhanh chóng cho tất cả các khách hàng.</em>"
      }
    ]
  },
  {
    "id": 4,
    "title": "BÀI ÔN TẬP 04",
    "questions": [
      {
        "question": "The Board of Directors approved the ______ to expand operations into Europe.",
        "options": {
          "A": "propose",
          "B": "proposal",
          "C": "proposing",
          "D": "proposed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. proposal</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau mạo từ <code>the</code> và đứng trước giới từ <code>to</code> làm tân ngữ cho động từ <code>approved</code> → cần một danh từ.<br>- Chọn danh từ <strong class=\"hl-vocab\">proposal</strong> (bản đề xuất).<br><br><strong>Dịch câu:</strong><br><em>Ban giám đốc đã thông qua bản đề xuất mở rộng hoạt động sang châu Âu.</em>"
      },
      {
        "question": "Ms. Lopez ______ as the regional sales director for ten years before she retired.",
        "options": {
          "A": "serves",
          "B": "has served",
          "C": "had served",
          "D": "serving"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. had served</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Diễn tả một hành động xảy ra và kéo dài liên tục trước một hành động khác trong quá khứ (before she retired) → chia động từ ở thì quá khứ hoàn thành.<br>- Chọn động từ <strong class=\"hl-vocab\">had served</strong> (đã phục vụ/làm việc trước đó).<br><br><strong>Dịch câu:</strong><br><em>Bà Lopez đã làm việc với tư cách là giám đốc bán hàng khu vực trong mười năm trước khi bà nghỉ hưu.</em>"
      },
      {
        "question": "The new marketing strategy was highly ______ in attracting new clients.",
        "options": {
          "A": "effect",
          "B": "effective",
          "C": "effectively",
          "D": "effectiveness"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. effective</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau động từ liên kết <code>was</code> và trạng từ mức độ <code>highly</code> → cần một tính từ đóng vai trò tính từ vị ngữ.<br>- Chọn tính từ <strong class=\"hl-vocab\">effective</strong> (hiệu quả).<br><br><strong>Dịch câu:</strong><br><em>Chiến lược tiếp thị mới cực kỳ hiệu quả trong việc thu hút khách hàng mới.</em>"
      },
      {
        "question": "The technical team resolved the system issue ______ after the outage occurred.",
        "options": {
          "A": "quick",
          "B": "quicken",
          "C": "quickly",
          "D": "quickness"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. quickly</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau và bổ nghĩa cho động từ thường quá khứ <code>resolved</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">quickly</strong> (một cách nhanh chóng).<br><br><strong>Dịch câu:</strong><br><em>Đội ngũ kỹ thuật đã giải quyết sự cố hệ thống một cách nhanh chóng sau khi sự cố mất điện xảy ra.</em>"
      },
      {
        "question": "All corporate expense reports must ______ by the department head before Friday.",
        "options": {
          "A": "approve",
          "B": "be approved",
          "C": "approved",
          "D": "approving"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. be approved</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chủ ngữ chỉ vật <code>reports</code> không tự thực hiện hành động phê duyệt, đi kèm động từ khuyết thiếu <code>must</code> → cần chia cấu trúc bị động: <code>must be + phân từ hai</code>.<br>- Chọn cấu trúc bị động <strong class=\"hl-vocab\">be approved</strong> (được phê duyệt).<br><br><strong>Dịch câu:</strong><br><em>Tất cả các báo cáo chi phí của công ty phải được trưởng bộ phận phê duyệt trước thứ Sáu.</em>"
      },
      {
        "question": "Mr. Patel is the consultant ______ designed our new inventory system.",
        "options": {
          "A": "which",
          "B": "whom",
          "C": "whose",
          "D": "who"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. who</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần đại từ quan hệ thay thế cho danh từ chỉ người đứng trước <code>the consultant</code> đóng vai trò làm chủ ngữ trước động từ <code>designed</code> trong mệnh đề quan hệ.<br>- Chọn đại từ quan hệ chỉ người <strong class=\"hl-vocab\">who</strong>.<br><br><strong>Dịch câu:</strong><br><em>Ông Patel là nhà tư vấn đã thiết kế hệ thống kiểm kho mới của chúng tôi.</em>"
      },
      {
        "question": "The list of ingredients for the new menu items ______ available online.",
        "options": {
          "A": "is",
          "B": "are",
          "C": "be",
          "D": "being"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. is</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chủ ngữ chính của câu là danh từ số ít <code>The list</code> (danh sách), các thành phần phía sau là cụm giới từ bổ nghĩa → động từ to be phải chia số ít ở hiện tại.<br>- Chọn động từ to be số ít <strong class=\"hl-vocab\">is</strong>.<br><br><strong>Dịch câu:</strong><br><em>Danh sách các nguyên liệu cho các món ăn mới trong thực đơn đã có sẵn trực tuyến.</em>"
      },
      {
        "question": "The CEO suggested ______ a third-party audit to ensure financial transparency.",
        "options": {
          "A": "conduct",
          "B": "to conduct",
          "C": "conducting",
          "D": "conducted"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. conducting</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Động từ đứng sau cấu trúc gợi ý đề xuất của <code>suggest</code> → cấu trúc: <code>suggest + V-ing</code> (gợi ý làm việc gì).<br>- Chọn danh động từ <strong class=\"hl-vocab\">conducting</strong> (thực hiện/tiến hành).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc điều hành gợi ý tiến hành một cuộc kiểm toán độc lập để đảm bảo tính minh bạch tài chính.</em>"
      },
      {
        "question": "Each employee should check ______ schedule to confirm shift assignments.",
        "options": {
          "A": "he",
          "B": "his",
          "C": "him",
          "D": "himself"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. his</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>schedule</code> (lịch trình) → cần tính từ sở hữu bổ nghĩa.<br>- Chọn tính từ sở hữu <strong class=\"hl-vocab\">his</strong> (của anh ấy/của mình).<br><br><strong>Dịch câu:</strong><br><em>Mỗi nhân viên nên kiểm tra lịch làm việc của mình để xác nhận các ca trực được phân công.</em>"
      },
      {
        "question": "The seminar was canceled ______ the guest speaker fell ill.",
        "options": {
          "A": "because",
          "B": "although",
          "C": "despite",
          "D": "therefore"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. because</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Liên kết mệnh đề chỉ nguyên nhân khiến cuộc hội thảo bị hủy (diễn giả khách mời bị bệnh) → chọn liên từ nguyên nhân.<br>- Chọn liên từ <strong class=\"hl-vocab\">because</strong> (vì/bởi vì).<br><br><strong>Dịch câu:</strong><br><em>Buổi hội thảo đã bị hủy vì diễn giả khách mời bị bệnh.</em>"
      },
      {
        "question": "The annual banquet is scheduled to take place ______ October 15th.",
        "options": {
          "A": "at",
          "B": "in",
          "C": "on",
          "D": "to"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. on</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Giới từ đi với ngày tháng cụ thể trong năm <code>October 15th</code> → cấu trúc: <code>on + ngày tháng</code>.<br>- Chọn giới từ <strong class=\"hl-vocab\">on</strong>.<br><br><strong>Dịch câu:</strong><br><em>Tiệc chiêu đãi hàng năm được lên lịch diễn ra vào ngày 15 tháng 10.</em>"
      },
      {
        "question": "The second proposal was much ______ than the first one.",
        "options": {
          "A": "good",
          "B": "better",
          "C": "best",
          "D": "well"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. better</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Có từ <code>than</code> chỉ cấu trúc so sánh hơn và phó từ nhấn mạnh <code>much</code> đứng trước → cần dạng so sánh hơn bất quy tắc của tính từ <code>good</code>.<br>- Chọn tính từ so sánh hơn <strong class=\"hl-vocab\">better</strong> (tốt hơn).<br><br><strong>Dịch câu:</strong><br><em>Bản đề xuất thứ hai tốt hơn nhiều so với bản đề xuất đầu tiên.</em>"
      },
      {
        "question": "We must ______ new regulations to comply with environmental standards.",
        "options": {
          "A": "adapt",
          "B": "adopt",
          "C": "adept",
          "D": "addict"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. adopt</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chọn động từ nguyên mẫu phù hợp ngữ cảnh thông qua/áp dụng các quy định mới → chọn động từ phù hợp nghĩa.<br>- Chọn động từ <strong class=\"hl-vocab\">adopt</strong> (thông qua/áp dụng/nhận làm).<br><br><strong>Dịch câu:</strong><br><em>Chúng ta phải áp dụng các quy định mới để tuân thủ các tiêu chuẩn môi trường.</em>"
      },
      {
        "question": "Ms. Vance completed the annual budget report by ______ without any assistance.",
        "options": {
          "A": "she",
          "B": "her",
          "C": "herself",
          "D": "hers"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. herself</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc giới từ đi kèm đại từ phản thân chỉ việc tự mình thực hiện hành động không cần trợ giúp: <code>by + đại từ phản thân</code>.<br>- Chọn đại từ phản thân <strong class=\"hl-vocab\">herself</strong> (tự bản thân cô ấy).<br><br><strong>Dịch câu:</strong><br><em>Cô Vance tự mình hoàn thành báo cáo ngân sách hàng năm mà không cần bất kỳ sự trợ giúp nào.</em>"
      },
      {
        "question": "______ a sudden drop in sales, the company decided to hire more staff.",
        "options": {
          "A": "Despite",
          "B": "Although",
          "C": "In spite",
          "D": "Even though"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Despite</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng đầu câu trước cụm danh từ chỉ sự nhượng bộ <code>a sudden drop in sales</code> → cần giới từ chỉ sự tương phản.<br>- Chọn giới từ <strong class=\"hl-vocab\">Despite</strong> (mặc dù/bất chấp). Không chọn <code>In spite</code> vì thiếu <code>of</code>.<br><br><strong>Dịch câu:</strong><br><em>Bất chấp doanh số sụt giảm đột ngột, công ty vẫn quyết định tuyển thêm nhân viên.</em>"
      },
      {
        "question": "If the shipment ______ tomorrow, we will deliver it to the customer immediately.",
        "options": {
          "A": "arrives",
          "B": "will arrive",
          "C": "arrived",
          "D": "arriving"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. arrives</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Trong mệnh đề điều kiện <code>If</code> của câu điều kiện loại 1 (mệnh đề chính dùng will + V), động từ ở mệnh đề If chia ở hiện tại đơn phù hợp chủ ngữ số ít <code>the shipment</code>.<br>- Chọn động từ chia số ít <strong class=\"hl-vocab\">arrives</strong>.<br><br><strong>Dịch câu:</strong><br><em>Nếu lô hàng đến vào ngày mai, chúng tôi sẽ giao nó cho khách hàng ngay lập tức.</em>"
      },
      {
        "question": "The company has a strong ______ to corporate social responsibility.",
        "options": {
          "A": "commit",
          "B": "committed",
          "C": "commitment",
          "D": "committing"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. commitment</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau tính từ <code>strong</code> và trước giới từ <code>to</code> làm tân ngữ cho động từ <code>has</code> → cần danh từ.<br>- Cấu trúc cam kết thực hiện việc gì: <code>commitment to something</code>. Chọn danh từ <strong class=\"hl-vocab\">commitment</strong> (sự cam kết).<br><br><strong>Dịch câu:</strong><br><em>Công ty có cam kết mạnh mẽ đối với trách nhiệm xã hội của doanh nghiệp.</em>"
      },
      {
        "question": "Mr. Tanaka will be out of the office ______ next Tuesday.",
        "options": {
          "A": "since",
          "B": "until",
          "C": "for",
          "D": "during"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. until</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Giới từ thời gian chỉ một hành động/trạng thái kéo dài liên tục cho đến một thời hạn cụ thể trong tương lai (vắng mặt liên tục cho đến thứ Ba tới) → chọn giới từ phù hợp.<br>- Chọn giới từ <strong class=\"hl-vocab\">until</strong> (cho đến khi).<br><br><strong>Dịch câu:</strong><br><em>Ông Tanaka sẽ vắng mặt ở văn phòng cho đến thứ Ba tuần sau.</em>"
      },
      {
        "question": "The office building ______ we visited yesterday has twenty floors.",
        "options": {
          "A": "who",
          "B": "whose",
          "C": "where",
          "D": "that"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. that</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cần đại từ quan hệ thay thế cho danh từ chỉ vật <code>The office building</code> làm tân ngữ cho động từ <code>visited</code> trong mệnh đề quan hệ.<br>- Chọn đại từ quan hệ chỉ vật <strong class=\"hl-vocab\">that</strong> (hoặc <code>which</code>).<br><br><strong>Dịch câu:</strong><br><em>Tòa nhà văn phòng mà chúng tôi đến thăm hôm qua có hai mươi tầng.</em>"
      },
      {
        "question": "We need to find a ______ supplier of raw materials for our factory.",
        "options": {
          "A": "rely",
          "B": "reliable",
          "C": "reliability",
          "D": "reliance"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. reliable</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng trước danh từ <code>supplier</code> (nhà cung cấp) và sau mạo từ <code>a</code> → cần tính từ bổ nghĩa chỉ phẩm chất đáng tin cậy.<br>- Chọn tính từ <strong class=\"hl-vocab\">reliable</strong> (đáng tin cậy).<br><br><strong>Dịch câu:</strong><br><em>Chúng ta cần tìm một nhà cung cấp nguyên liệu thô đáng tin cậy cho nhà máy của mình.</em>"
      },
      {
        "question": "Employees are encouraged ______ in the upcoming team-building activities.",
        "options": {
          "A": "participate",
          "B": "to participate",
          "C": "participating",
          "D": "participated"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. to participate</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Động từ đứng sau cấu trúc bị động khuyến khích làm gì đó: <code>be encouraged + to-V</code>.<br>- Chọn dạng động từ nguyên mẫu có to <strong class=\"hl-vocab\">to participate</strong> (tham gia).<br><br><strong>Dịch câu:</strong><br><em>Nhân viên được khuyến khích tham gia vào các hoạt động xây dựng đội ngũ sắp tới.</em>"
      },
      {
        "question": "The director spoke ______ about the success of the recent merger.",
        "options": {
          "A": "enthusiasm",
          "B": "enthusiastic",
          "C": "enthusiastically",
          "D": "enthusiast"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. enthusiastically</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau và bổ nghĩa cho động từ thường quá khứ <code>spoke</code> → cần trạng từ.<br>- Chọn trạng từ <strong class=\"hl-vocab\">enthusiastically</strong> (một cách nhiệt tình/hăng hái).<br><br><strong>Dịch câu:</strong><br><em>Giám đốc đã nói chuyện đầy nhiệt huyết về sự thành công của vụ sáp nhập gần đây.</em>"
      },
      {
        "question": "This is the ______ project the design team has ever undertaken.",
        "options": {
          "A": "challenging",
          "B": "more challenging",
          "C": "most challenging",
          "D": "challenge"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. most challenging</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc so sánh cao nhất của tính từ dài <code>challenging</code> đi kèm mạo từ xác định <code>the</code> và mệnh đề hoàn thành bổ trợ (has ever undertaken).<br>- Chọn dạng so sánh nhất <strong class=\"hl-vocab\">most challenging</strong> (đầy thử thách nhất).<br><br><strong>Dịch câu:</strong><br><em>Đây là dự án đầy thử thách nhất mà nhóm thiết kế từng đảm nhận từ trước đến nay.</em>"
      },
      {
        "question": "The package ______ to the client's home address yesterday morning.",
        "options": {
          "A": "sent",
          "B": "was sent",
          "C": "is sending",
          "D": "sends"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. was sent</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chủ ngữ chỉ vật số ít <code>The package</code> (bưu kiện) không thể tự gửi đi, đi kèm trạng ngữ quá khứ <code>yesterday morning</code> → cần chia bị động ở thì quá khứ đơn.<br>- Chọn cấu trúc bị động quá khứ đơn <strong class=\"hl-vocab\">was sent</strong> (đã được gửi).<br><br><strong>Dịch câu:</strong><br><em>Bưu kiện đã được gửi đến địa chỉ nhà của khách hàng vào sáng hôm qua.</em>"
      },
      {
        "question": "Neither the manager nor the team members ______ present at the meeting.",
        "options": {
          "A": "was",
          "B": "were",
          "C": "is",
          "D": "being"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. were</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc liên từ tương hợp <code>Neither S1 nor S2</code>, động từ chia theo chủ ngữ gần nhất S2 là danh từ số nhiều <code>the team members</code>, bổ ngữ quá khứ chỉ cuộc họp diễn ra → chọn động từ chia số nhiều ở quá khứ.<br>- Chọn động từ to be số nhiều <strong class=\"hl-vocab\">were</strong>.<br><br><strong>Dịch câu:</strong><br><em>Cả quản lý và các thành viên trong nhóm đều không có mặt tại cuộc họp.</em>"
      },
      {
        "question": "The new safety guidelines are intended to ______ workplace accidents.",
        "options": {
          "A": "prevent",
          "B": "protect",
          "C": "promote",
          "D": "pretend"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. prevent</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Chọn động từ nguyên mẫu đứng sau <code>to</code> chỉ mục tiêu phòng ngừa sự cố tai nạn lao động → chọn động từ thích hợp.<br>- Chọn động từ <strong class=\"hl-vocab\">prevent</strong> (ngăn ngừa/phòng chống).<br><br><strong>Dịch câu:</strong><br><em>Các hướng dẫn an toàn mới nhằm mục đích ngăn ngừa tai nạn tại nơi làm việc.</em>"
      },
      {
        "question": "The accounting department is located ______ the third floor.",
        "options": {
          "A": "at",
          "B": "in",
          "C": "on",
          "D": "by"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. on</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Giới từ đi với số tầng của tòa nhà <code>the third floor</code> → cấu trúc: <code>on + số tầng</code>.<br>- Chọn giới từ <strong class=\"hl-vocab\">on</strong>.<br><br><strong>Dịch câu:</strong><br><em>Bộ phận kế toán nằm ở tầng ba.</em>"
      },
      {
        "question": "The project will proceed on schedule ______ we receive the necessary funding.",
        "options": {
          "A": "once",
          "B": "although",
          "C": "unless",
          "D": "rather than"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. once</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Liên từ thời gian chỉ điều kiện khi một việc hoàn tất thì việc khác tiếp tục diễn ra ngay: <code>once + mệnh đề</code> (ngay sau khi/một khi).<br>- Chọn liên từ <strong class=\"hl-vocab\">once</strong>.<br><br><strong>Dịch câu:</strong><br><em>Dự án sẽ tiến triển đúng tiến độ một khi chúng tôi nhận được nguồn kinh phí cần thiết.</em>"
      },
      {
        "question": "The human resources department handles all ______ regarding payroll.",
        "options": {
          "A": "inquire",
          "B": "inquiries",
          "C": "inquirers",
          "D": "inquiring"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. inquiries</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Đứng sau tính từ bổ nghĩa lượng từ <code>all</code> đóng vai trò làm tân ngữ cho động từ <code>handles</code> → cần danh từ đếm được số nhiều để chỉ nhiều thắc mắc thỉnh cầu từ nhân viên.<br>- Chọn danh từ số nhiều <strong class=\"hl-vocab\">inquiries</strong> (các câu hỏi/thắc mắc).<br><br><strong>Dịch câu:</strong><br><em>Bộ phận nhân sự giải quyết tất cả các thắc mắc liên quan đến bảng lương.</em>"
      },
      {
        "question": "By the time Mr. Gomez arrived at the station, his train ______.",
        "options": {
          "A": "leaves",
          "B": "has left",
          "C": "had left",
          "D": "will leave"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. had left</span></strong><br><br><strong>Giải thích chi tiết:</strong><br>- Cấu trúc chỉ thời gian <code>By the time + mệnh đề quá khứ đơn</code>, mệnh đề chính phải chia thì quá khứ hoàn thành để chỉ hành động đã xảy ra trước thời điểm đó.<br>- Chọn động từ quá khứ hoàn thành <strong class=\"hl-vocab\">had left</strong> (đã rời đi).<br><br><strong>Dịch câu:</strong><br><em>Vào lúc ông Gomez đến ga, đoàn tàu của ông ấy đã rời đi rồi.</em>"
      }
    ]
  },
  {
    "id": 5,
    "title": "ETS 2024 - TEST 01",
    "questions": [
      {
        "question": "Former Sendai Company CEO Ken Nakata spoke about ______ career experiences.",
        "options": {
          "A": "he",
          "B": "his",
          "C": "him",
          "D": "himself"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. his</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm danh từ <code>career experiences</code> (những kinh nghiệm nghề nghiệp) → cần một tính từ sở hữu bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Chủ ngữ là ông Ken Nakata (nam, số ít) → chọn tính từ sở hữu <strong>his</strong> (của ông ấy).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. he</strong> (đại từ chủ ngữ)<br>&nbsp;&nbsp;– <strong>C. him</strong> (đại từ tân ngữ)<br>&nbsp;&nbsp;– <strong>D. himself</strong> (đại từ phản thân)<br><strong>Dịch câu:</strong> <em>Cựu giám đốc điều hành Công ty Sendai, ông Ken Nakata, đã chia sẻ về những kinh nghiệm nghề nghiệp của mình.</em>"
      },
      {
        "question": "Passengers who will be taking a ______ domestic flight should go to Terminal A.",
        "options": {
          "A": "connectivity",
          "B": "connects",
          "C": "connect",
          "D": "connecting"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. connecting</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <code>a</code> và cụm danh từ <code>domestic flight</code> (chuyến bay nội địa) → cần một tính từ / phân từ đóng vai trò tính từ bổ nghĩa cho danh từ.<br>• <strong>Lý do chọn:</strong> <strong>connecting</strong> (nối chuyến) kết hợp tạo thành cụm danh từ quen thuộc <code>connecting flight</code> (chuyến bay nối chuyến).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. connectivity</strong> (danh từ: khả năng kết nối)<br>&nbsp;&nbsp;– <strong>B. connects</strong> (động từ chia ngôi thứ 3 số ít)<br>&nbsp;&nbsp;– <strong>C. connect</strong> (động từ dạng <code>V0</code>)<br><strong>Dịch câu:</strong> <em>Những hành khách sắp đón chuyến bay nội địa nối chuyến nên đi đến Nhà ga A.</em>"
      },
      {
        "question": "Fresh and ______ apple-cider donuts are available at Oakcrest Orchard's retail shop for £6 per dozen.",
        "options": {
          "A": "eaten",
          "B": "open",
          "C": "tasty",
          "D": "free"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. tasty</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nối với tính từ <code>Fresh</code> (tươi mới) qua liên từ <code>and</code> để bổ nghĩa cho danh từ <code>apple-cider donuts</code> (bánh donut vị rượu táo); cuối câu có giá bán <code>for £6 per dozen</code>.<br>• <strong>Lý do chọn:</strong> <strong>tasty</strong> (ngon miệng) phù hợp nhất về nghĩa khi mô tả đồ ăn đang được bày bán.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. eaten</strong> (phân từ <code>V3/ed</code>: đã bị ăn)<br>&nbsp;&nbsp;– <strong>B. open</strong> (mở, công khai — không hợp nghĩa với bánh)<br>&nbsp;&nbsp;– <strong>D. free</strong> (miễn phí — mâu thuẫn với giá <code>£6</code>)<br><strong>Dịch câu:</strong> <em>Những chiếc bánh donut vị rượu táo tươi ngon hiện có bán tại cửa hàng bán lẻ của Oakcrest Orchard với giá 6 bảng một tá.</em>"
      },
      {
        "question": "Zahn Flooring has the widest selection of ______ in the United Kingdom.",
        "options": {
          "A": "paints",
          "B": "tiles",
          "C": "furniture",
          "D": "curtains"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. tiles</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>Zahn Flooring</code> (công ty chuyên về vật liệu lát sàn) → sản phẩm kinh doanh liên quan đến sàn nhà.<br>• <strong>Lý do chọn:</strong> <strong>tiles</strong> (gạch lát sàn) phù hợp nhất với ngành nghề của công ty.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. paints</strong> (sơn)<br>&nbsp;&nbsp;– <strong>C. furniture</strong> (đồ nội thất)<br>&nbsp;&nbsp;– <strong>D. curtains</strong> (rèm cửa)<br><strong>Dịch câu:</strong> <em>Zahn Flooring sở hữu bộ sưu tập gạch lát đa dạng nhất tại Vương quốc Anh.</em>"
      },
      {
        "question": "One responsibility of the IT department is to ensure that the company is using ______ software.",
        "options": {
          "A": "update",
          "B": "updating",
          "C": "updates",
          "D": "updated"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. updated</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ <code>software</code> (phần mềm) → cần một tính từ bổ nghĩa cho danh từ này.<br>• <strong>Lý do chọn:</strong> <strong>updated</strong> (dạng <code>V3/ed</code> dùng như tính từ: được cập nhật, mới nhất) mang nghĩa bị động phù hợp với <code>software</code> (phần mềm được cập nhật).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. update</strong> (động từ dạng <code>V0</code> hoặc danh từ)<br>&nbsp;&nbsp;– <strong>B. updating</strong> (dạng <code>V-ing</code>: đang cập nhật — không hợp nghĩa bằng tính từ chỉ trạng thái đã cập nhật)<br>&nbsp;&nbsp;– <strong>C. updates</strong> (động từ chia ngôi thứ 3 số ít hoặc danh từ số nhiều)<br><strong>Dịch câu:</strong> <em>Một trách nhiệm của bộ phận CNTT là đảm bảo công ty đang sử dụng phần mềm đã được cập nhật.</em>"
      },
      {
        "question": "It is wise to check a company's dress code ______ visiting its head office.",
        "options": {
          "A": "so",
          "B": "how",
          "C": "like",
          "D": "before"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. before</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm <code>V-ing</code> là <code>visiting its head office</code> (đến thăm trụ sở chính) → cần giới từ/liên từ chỉ thời gian phù hợp.<br>• <strong>Lý do chọn:</strong> <strong>before</strong> + <code>V-ing</code> (trước khi làm gì) diễn tả hợp lý việc kiểm tra quy định trang phục trước khi đến thăm.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. so</strong> (vì vậy — liên từ nối mệnh đề kết quả, không đi trước <code>V-ing</code>)<br>&nbsp;&nbsp;– <strong>B. how</strong> (như thế nào — không phù hợp về nghĩa và cấu trúc)<br>&nbsp;&nbsp;– <strong>C. like</strong> (như, giống như — không hợp nghĩa)<br><strong>Dịch câu:</strong> <em>Việc kiểm tra quy định trang phục của một công ty trước khi đến thăm trụ sở chính là điều khôn ngoan.</em>"
      },
      {
        "question": "Wexler Store's management team expects that employees will ______ support any new hires.",
        "options": {
          "A": "enthusiastically",
          "B": "enthusiasm",
          "C": "enthusiastic",
          "D": "enthused"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. enthusiastically</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa trợ động từ <code>will</code> và động từ chính <code>support</code> (hỗ trợ) → cần một trạng từ để bổ nghĩa cho động từ.<br>• <strong>Lý do chọn:</strong> <strong>enthusiastically</strong> (một cách nhiệt tình) là trạng từ duy nhất trong 4 phương án.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. enthusiasm</strong> (danh từ: sự nhiệt tình)<br>&nbsp;&nbsp;– <strong>C. enthusiastic</strong> (tính từ: nhiệt tình)<br>&nbsp;&nbsp;– <strong>D. enthused</strong> (tính từ / động từ dạng <code>V2/ed</code>: hào hứng)<br><strong>Dịch câu:</strong> <em>Đội ngũ quản lý của cửa hàng Wexler kỳ vọng rằng nhân viên sẽ nhiệt tình hỗ trợ bất kỳ nhân viên mới nào.</em>"
      },
      {
        "question": "Wheel alignments and brake system ______ are part of our vehicle service plan.",
        "options": {
          "A": "inspects",
          "B": "inspector",
          "C": "inspected",
          "D": "inspections"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. inspections</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm <code>Wheel alignments and brake system ______</code> làm chủ ngữ cho động từ số nhiều <code>are</code> → chỗ trống cần một danh từ chỉ hoạt động/dịch vụ (dạng số nhiều song song với <code>alignments</code>).<br>• <strong>Lý do chọn:</strong> <strong>inspections</strong> (việc kiểm tra) phù hợp về ngữ pháp lẫn nghĩa (kiểm tra hệ thống phanh).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. inspects</strong> (động từ chia ngôi thứ 3 số ít)<br>&nbsp;&nbsp;– <strong>B. inspector</strong> (danh từ số ít chỉ người: thanh tra viên — không hợp nghĩa)<br>&nbsp;&nbsp;– <strong>C. inspected</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br><strong>Dịch câu:</strong> <em>Việc cân chỉnh bánh xe và kiểm tra hệ thống phanh là một phần trong gói dịch vụ bảo dưỡng xe của chúng tôi.</em>"
      },
      {
        "question": "Registration for the Marketing Coalition Conference is now open ______ September 30.",
        "options": {
          "A": "until",
          "B": "into",
          "C": "yet",
          "D": "while"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. until</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước mốc thời gian <code>September 30</code> (ngày 30 tháng 9) sau cụm <code>is now open</code> (hiện đang mở) → cần giới từ chỉ thời gian kết thúc.<br>• <strong>Lý do chọn:</strong> <strong>until</strong> (cho đến tận) diễn tả thời hạn đăng ký kéo dài đến ngày 30 tháng 9.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. into</strong> (vào trong — không dùng trước mốc ngày kết thúc)<br>&nbsp;&nbsp;– <strong>C. yet</strong> (vẫn chưa — trạng từ/liên từ, không dùng làm giới từ trước ngày tháng)<br>&nbsp;&nbsp;– <strong>D. while</strong> (trong khi — liên từ nối mệnh đề, không đi trực tiếp với cụm danh từ chỉ ngày)<br><strong>Dịch câu:</strong> <em>Việc đăng ký tham dự Hội nghị Liên minh Tiếp thị hiện đã mở cho đến ngày 30 tháng 9.</em>"
      },
      {
        "question": "Growth in the home entertainment industry has been ______ this quarter.",
        "options": {
          "A": "separate",
          "B": "limited",
          "C": "willing",
          "D": "assorted"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. limited</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>has been</code> và bổ nghĩa cho danh từ <code>Growth</code> (sự tăng trưởng) → cần tính từ mô tả mức độ tăng trưởng.<br>• <strong>Lý do chọn:</strong> <strong>limited</strong> (hạn chế, khiêm tốn) kết hợp tự nhiên với <code>growth</code> để chỉ sự tăng trưởng bị giới hạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. separate</strong> (tách biệt)<br>&nbsp;&nbsp;– <strong>C. willing</strong> (sẵn lòng — thường dùng cho người)<br>&nbsp;&nbsp;– <strong>D. assorted</strong> (đủ loại, hỗn hợp)<br><strong>Dịch câu:</strong> <em>Sự tăng trưởng trong ngành giải trí tại nhà khá hạn chế trong quý này.</em>"
      },
      {
        "question": "Hawson Furniture will be making ______ on the east side of town on Thursday.",
        "options": {
          "A": "deliveries",
          "B": "delivered",
          "C": "deliver",
          "D": "deliverable"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. deliveries</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau ngoại động từ <code>will be making</code> (sẽ thực hiện) → cần một danh từ làm tân ngữ.<br>• <strong>Lý do chọn:</strong> <strong>deliveries</strong> (các chuyến giao hàng) tạo thành cụm cố định <code>make deliveries</code> (thực hiện việc giao hàng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. delivered</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br>&nbsp;&nbsp;– <strong>C. deliver</strong> (động từ dạng <code>V0</code>)<br>&nbsp;&nbsp;– <strong>D. deliverable</strong> (tính từ: có thể giao, hoặc danh từ chỉ sản phẩm bàn giao trong dự án — không hợp cụm <code>make deliveries</code>)<br><strong>Dịch câu:</strong> <em>Công ty Nội thất Hawson sẽ thực hiện giao hàng ở khu vực phía đông thị trấn vào thứ Năm.</em>"
      },
      {
        "question": "The Marlton City Council does not have the authority to ______ parking on city streets.",
        "options": {
          "A": "drive",
          "B": "prohibit",
          "C": "bother",
          "D": "travel"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. prohibit</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau <code>have the authority to</code> (có thẩm quyền làm gì) cần một động từ dạng <code>V0</code> có tân ngữ là <code>parking</code> (việc đỗ xe).<br>• <strong>Lý do chọn:</strong> <strong>prohibit</strong> (cấm) phù hợp về nghĩa: không có thẩm quyền cấm đỗ xe trên đường phố.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. drive</strong> (lái xe)<br>&nbsp;&nbsp;– <strong>C. bother</strong> (làm phiền)<br>&nbsp;&nbsp;– <strong>D. travel</strong> (đi lại)<br><strong>Dịch câu:</strong> <em>Hội đồng Thành phố Marlton không có thẩm quyền cấm đỗ xe trên các tuyến phố của thành phố.</em>"
      },
      {
        "question": "Project Earth Group is ______ for ways to reduce transport-related greenhouse gas emissions.",
        "options": {
          "A": "looking",
          "B": "seeing",
          "C": "driving",
          "D": "leaning"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. looking</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đi trước giới từ <code>for</code> và tân ngữ <code>ways to reduce...</code> (các cách để giảm...) → cần động từ dạng <code>V-ing</code> kết hợp được với <code>for</code> mang nghĩa tìm kiếm.<br>• <strong>Lý do chọn:</strong> <strong>looking</strong> tạo thành cụm động từ <code>look for</code> (tìm kiếm), rất hợp nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. seeing</strong> (<code>see</code> không đi với <code>for</code> để mang nghĩa tìm kiếm)<br>&nbsp;&nbsp;– <strong>C. driving</strong> (lái xe)<br>&nbsp;&nbsp;– <strong>D. leaning</strong> (dựa vào, nghiêng về)<br><strong>Dịch câu:</strong> <em>Tổ chức Project Earth Group đang tìm kiếm các giải pháp nhằm giảm lượng khí thải nhà kính liên quan đến giao thông.</em>"
      },
      {
        "question": "Our skilled tailors are happy to design a custom-made suit that fits your style and budget ______.",
        "options": {
          "A": "perfect",
          "B": "perfects",
          "C": "perfectly",
          "D": "perfection"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. perfectly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề <code>fits your style and budget ______</code> đã đầy đủ chủ ngữ, động từ <code>fits</code> (vừa vặn, phù hợp) và tân ngữ <code>your style and budget</code> → cuối câu cần một trạng từ bổ nghĩa cho động từ <code>fits</code>.<br>• <strong>Lý do chọn:</strong> <strong>perfectly</strong> (một cách hoàn hảo) là trạng từ duy nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. perfect</strong> (tính từ: hoàn hảo)<br>&nbsp;&nbsp;– <strong>B. perfects</strong> (động từ chia ngôi thứ 3 số ít)<br>&nbsp;&nbsp;– <strong>D. perfection</strong> (danh từ: sự hoàn hảo)<br><strong>Dịch câu:</strong> <em>Các thợ may lành nghề của chúng tôi rất sẵn lòng thiết kế một bộ vest may đo phù hợp hoàn hảo với phong cách và ngân sách của bạn.</em>"
      },
      {
        "question": "Project manager Hannah Chung has proved to be very ______ with completing company projects.",
        "options": {
          "A": "helpfulness",
          "B": "help",
          "C": "helpfully",
          "D": "helpful"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. helpful</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ nối <code>to be</code> và trạng từ chỉ mức độ <code>very</code> → cần một tính từ mô tả chủ ngữ <code>Hannah Chung</code>.<br>• <strong>Lý do chọn:</strong> <strong>helpful</strong> (hữu ích, hay giúp đỡ) là tính từ phù hợp về cả ngữ pháp lẫn ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. helpfulness</strong> (danh từ: sự hữu ích)<br>&nbsp;&nbsp;– <strong>B. help</strong> (danh từ hoặc động từ)<br>&nbsp;&nbsp;– <strong>C. helpfully</strong> (trạng từ: một cách hữu ích)<br><strong>Dịch câu:</strong> <em>Quản lý dự án Hannah Chung đã chứng tỏ mình rất đắc lực trong việc hoàn thành các dự án của công ty.</em>"
      },
      {
        "question": "Lehua Vacation Club members will receive double points ______ the month of August at participating hotels.",
        "options": {
          "A": "onto",
          "B": "above",
          "C": "during",
          "D": "between"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. during</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước khoảng thời gian <code>the month of August</code> (tháng Tám) → cần giới từ chỉ thời gian.<br>• <strong>Lý do chọn:</strong> <strong>during</strong> (trong suốt) đi với một khoảng thời gian xác định để chỉ việc nhận điểm gấp đôi diễn ra trong tháng Tám.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. onto</strong> (lên trên — giới từ chỉ nơi chốn/chuyển động)<br>&nbsp;&nbsp;– <strong>B. above</strong> (ở phía trên — không dùng cho khoảng thời gian như tháng)<br>&nbsp;&nbsp;– <strong>D. between</strong> (giữa — phải đi với hai mốc thời gian nối bằng <code>and</code>)<br><strong>Dịch câu:</strong> <em>Các thành viên của Lehua Vacation Club sẽ nhận được gấp đôi điểm thưởng trong suốt tháng Tám tại các khách sạn tham gia chương trình.</em>"
      },
      {
        "question": "The costumes were not received ______ enough to be used in the first dress rehearsal.",
        "options": {
          "A": "far",
          "B": "very",
          "C": "almost",
          "D": "soon"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. soon</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước <code>enough to be used in the first dress rehearsal</code> (đủ ... để được dùng trong buổi tổng duyệt trang phục đầu tiên) → cần một trạng từ chỉ thời gian phù hợp.<br>• <strong>Lý do chọn:</strong> <strong>soon</strong> (sớm) tạo thành cụm <code>soon enough</code> (đủ sớm để làm gì).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. far</strong> (xa — không hợp nghĩa thời gian nhận trang phục)<br>&nbsp;&nbsp;– <strong>B. very</strong> (rất — không đứng trước <code>enough</code>)<br>&nbsp;&nbsp;– <strong>C. almost</strong> (hầu như — không đứng trước <code>enough</code>)<br><strong>Dịch câu:</strong> <em>Trang phục đã không được nhận đủ sớm để sử dụng trong buổi tổng duyệt trang phục đầu tiên.</em>"
      },
      {
        "question": "As a former publicist for several renowned orchestras, Mr. Wu would excel in the role of event ______.",
        "options": {
          "A": "organized",
          "B": "organizer",
          "C": "organizes",
          "D": "organizational"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. organizer</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm <code>in the role of event ______</code> (ở vai trò người ... sự kiện) nói về chức danh công việc cho ông Wu (<code>Mr. Wu</code>) → cần một danh từ chỉ người.<br>• <strong>Lý do chọn:</strong> <strong>organizer</strong> (người tổ chức) kết hợp tạo thành cụm danh từ <code>event organizer</code> (người tổ chức sự kiện).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. organized</strong> (tính từ / động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br>&nbsp;&nbsp;– <strong>C. organizes</strong> (động từ chia ngôi thứ 3 số ít)<br>&nbsp;&nbsp;– <strong>D. organizational</strong> (tính từ: thuộc về tổ chức)<br><strong>Dịch câu:</strong> <em>Với tư cách là cựu chuyên viên quan hệ công chúng cho nhiều dàn nhạc danh tiếng, ông Wu sẽ làm rất xuất sắc ở vai trò người tổ chức sự kiện.</em>"
      },
      {
        "question": "The northbound lane on Davis Street will be ______ closed because of the city's bridge reinforcement project.",
        "options": {
          "A": "temporarily",
          "B": "competitively",
          "C": "recently",
          "D": "collectively"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. temporarily</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu dùng thì tương lai bị động <code>will be ______ closed</code> (sẽ bị đóng ...) do dự án gia cố cầu của thành phố → cần trạng từ hợp nghĩa với việc đóng đường trong thời gian thi công.<br>• <strong>Lý do chọn:</strong> <strong>temporarily</strong> (tạm thời) phù hợp nhất về ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. competitively</strong> (một cách cạnh tranh)<br>&nbsp;&nbsp;– <strong>C. recently</strong> (gần đây — không hợp với thì tương lai <code>will be</code>)<br>&nbsp;&nbsp;– <strong>D. collectively</strong> (một cách tập thể, chung)<br><strong>Dịch câu:</strong> <em>Làn đường hướng bắc trên phố Davis sẽ tạm thời bị đóng do dự án gia cố cầu của thành phố.</em>"
      },
      {
        "question": "Airline representatives must handle a wide range of passenger issues, ______ missed connections to lost luggage.",
        "options": {
          "A": "from",
          "B": "under",
          "C": "on",
          "D": "against"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. from</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau có cụm <code>missed connections to lost luggage</code> (từ việc lỡ chuyến nối đến thất lạc hành lý) sau <code>a wide range of passenger issues</code>.<br>• <strong>Lý do chọn:</strong> <strong>from</strong> tạo thành cấu trúc <code>from A to B</code> (từ ... đến ...) để liệt kê phạm vi các vấn đề.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. under</strong> (dưới)<br>&nbsp;&nbsp;– <strong>C. on</strong> (trên)<br>&nbsp;&nbsp;– <strong>D. against</strong> (chống lại)<br><strong>Dịch câu:</strong> <em>Đại diện hãng hàng không phải xử lý hàng loạt vấn đề của hành khách, từ việc lỡ chuyến nối cho đến thất lạc hành lý.</em>"
      },
      {
        "question": "The meeting notes were ______ deleted, but Mr. Hahm was able to recreate them from memory.",
        "options": {
          "A": "accident",
          "B": "accidental",
          "C": "accidents",
          "D": "accidentally"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. accidentally</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa trợ động từ bị động <code>were</code> và phân từ <code>deleted</code> (bị xóa) → cần một trạng từ bổ nghĩa cho hành động <code>deleted</code>.<br>• <strong>Lý do chọn:</strong> <strong>accidentally</strong> (vô tình, tình cờ) là trạng từ duy nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. accident</strong> (danh từ số ít: tai nạn, sự cố)<br>&nbsp;&nbsp;– <strong>B. accidental</strong> (tính từ: vô tình)<br>&nbsp;&nbsp;– <strong>C. accidents</strong> (danh từ số nhiều)<br><strong>Dịch câu:</strong> <em>Ghi chú cuộc họp đã bị xóa một cách vô tình, nhưng ông Hahm đã có thể khôi phục lại chúng từ trí nhớ.</em>"
      },
      {
        "question": "The current issue of Farming Scene magazine predicts that the price of corn will rise 5 percent over the ______ year.",
        "options": {
          "A": "next",
          "B": "with",
          "C": "which",
          "D": "now"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. next</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <code>the</code> và danh từ <code>year</code> trong cụm <code>over the ______ year</code>, kết hợp với động từ dự báo ở tương lai <code>will rise</code>.<br>• <strong>Lý do chọn:</strong> <strong>next</strong> (tới, tiếp theo) tạo thành cụm <code>over the next year</code> (trong năm tới), khớp với thì tương lai.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. with</strong> (giới từ: với — không đứng sau <code>the</code>)<br>&nbsp;&nbsp;– <strong>C. which</strong> (đại từ/từ hạn định — không đứng sau <code>the</code>)<br>&nbsp;&nbsp;– <strong>D. now</strong> (trạng từ: bây giờ — không bổ nghĩa trước danh từ <code>year</code>)<br><strong>Dịch câu:</strong> <em>Số phát hành hiện tại của tạp chí Farming Scene dự đoán rằng giá ngô sẽ tăng 5% trong năm tới.</em>"
      },
      {
        "question": "Anyone who still ______ to take the fire safety training should do so before the end of the month.",
        "options": {
          "A": "needing",
          "B": "needs",
          "C": "has needed",
          "D": "were needing"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. needs</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trong mệnh đề quan hệ <code>who still ______ to take...</code>, đại từ quan hệ <code>who</code> thay thế cho đại từ bất định số ít <code>Anyone</code> (bất kỳ ai) và mệnh đề chính dùng <code>should do so</code> (nên làm vậy ở hiện tại/tương lai).<br>• <strong>Lý do chọn:</strong> <strong>needs</strong> là động từ chia thì hiện tại đơn ở ngôi thứ 3 số ít, hòa hợp với chủ ngữ <code>Anyone</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. needing</strong> (dạng <code>V-ing</code>, thiếu trợ động từ để làm động từ chính)<br>&nbsp;&nbsp;– <strong>C. has needed</strong> (thì hiện tại hoàn thành — không hợp bằng hiện tại đơn chỉ nhu cầu hiện tại với <code>still</code>)<br>&nbsp;&nbsp;– <strong>D. were needing</strong> (chia số nhiều và ở quá khứ, không hòa hợp với <code>Anyone</code>)<br><strong>Dịch câu:</strong> <em>Bất kỳ ai vẫn cần tham gia khóa đào tạo an toàn phòng cháy chữa cháy nên hoàn thành việc đó trước cuối tháng.</em>"
      },
      {
        "question": "Emerging technologies have ______ begun to transform the shipping industry in ways that were once unimaginable.",
        "options": {
          "A": "already",
          "B": "exactly",
          "C": "hardly",
          "D": "closely"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. already</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Thì hiện tại hoàn thành <code>have ______ begun to transform</code> (đã ... bắt đầu biến đổi) đối chiếu với vế sau <code>were once unimaginable</code> (từng không thể tưởng tượng nổi trước đây).<br>• <strong>Lý do chọn:</strong> <strong>already</strong> (đã ... rồi) thường đi với thì hiện tại hoàn thành để nhấn mạnh việc biến đổi đã bắt đầu diễn ra.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. exactly</strong> (chính xác)<br>&nbsp;&nbsp;– <strong>C. hardly</strong> (hầu như không — mang nghĩa phủ định, không hợp ngữ cảnh)<br>&nbsp;&nbsp;– <strong>D. closely</strong> (chặt chẽ, sát sao)<br><strong>Dịch câu:</strong> <em>Các công nghệ mới nổi đã bắt đầu làm thay đổi ngành vận tải biển theo những cách từng không thể tưởng tượng được.</em>"
      },
      {
        "question": "The company handbook outlines the high ______ that employees are expected to meet every day.",
        "options": {
          "A": "experts",
          "B": "accounts",
          "C": "recommendations",
          "D": "standards"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. standards</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>the high</code> và trước mệnh đề quan hệ <code>that employees are expected to meet</code> (mà nhân viên được kỳ vọng phải đáp ứng).<br>• <strong>Lý do chọn:</strong> <strong>standards</strong> (các tiêu chuẩn) kết hợp tự nhiên với động từ <code>meet</code> trong cụm <code>meet high standards</code> (đáp ứng các tiêu chuẩn cao).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. experts</strong> (các chuyên gia)<br>&nbsp;&nbsp;– <strong>B. accounts</strong> (tài khoản, báo cáo)<br>&nbsp;&nbsp;– <strong>C. recommendations</strong> (các đề xuất, khuyến nghị)<br><strong>Dịch câu:</strong> <em>Sổ tay công ty nêu rõ những tiêu chuẩn cao mà nhân viên được kỳ vọng phải đáp ứng mỗi ngày.</em>"
      },
      {
        "question": "Because ______ of the board members have scheduling conflicts, the board meeting will be moved to a date when all can attend.",
        "options": {
          "A": "any",
          "B": "everybody",
          "C": "those",
          "D": "some"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. some</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm <code>______ of the board members</code> làm chủ ngữ cho động từ số nhiều <code>have</code> trong mệnh đề khẳng định chỉ nguyên nhân.<br>• <strong>Lý do chọn:</strong> <strong>some</strong> + <code>of the + danh từ số nhiều</code> + động từ số nhiều mang nghĩa “một vài thành viên”, phù hợp với ngữ cảnh câu khẳng định.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. any</strong> (thường dùng trong câu phủ định/nghi vấn hoặc mang nghĩa “bất kỳ”, không dùng theo kiểu <code>any of the...</code> trong câu khẳng định chỉ lý do thực tế này)<br>&nbsp;&nbsp;– <strong>B. everybody</strong> (không đi với giới từ <code>of</code> và chia động từ số ít)<br>&nbsp;&nbsp;– <strong>C. those</strong> (không dùng cấu trúc <code>those of the board members</code> để chỉ một nhóm thành viên cụ thể đang bị trùng lịch ở đây)<br><strong>Dịch câu:</strong> <em>Bởi vì một vài thành viên hội đồng quản trị bị trùng lịch, cuộc họp hội đồng sẽ được dời sang một ngày mà tất cả đều có thể tham dự.</em>"
      },
      {
        "question": "The project ______ the collaboration of several teams across the company.",
        "options": {
          "A": "passed",
          "B": "decided",
          "C": "required",
          "D": "performed"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. required</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>The project</code> (dự án) và tân ngữ là <code>the collaboration of several teams</code> (sự hợp tác của nhiều nhóm) → cần ngoại động từ dạng <code>V2/ed</code> hợp nghĩa.<br>• <strong>Lý do chọn:</strong> <strong>required</strong> (đòi hỏi, yêu cầu) diễn tả chính xác việc dự án cần sự phối hợp của nhiều nhóm.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. passed</strong> (thông qua, vượt qua)<br>&nbsp;&nbsp;– <strong>B. decided</strong> (quyết định)<br>&nbsp;&nbsp;– <strong>D. performed</strong> (thực hiện, biểu diễn)<br><strong>Dịch câu:</strong> <em>Dự án đòi hỏi sự hợp tác của nhiều nhóm trên toàn công ty.</em>"
      },
      {
        "question": "We cannot send the store's coupon booklet to the printers until it ______ by Ms. Jeon.",
        "options": {
          "A": "is approving",
          "B": "approves",
          "C": "has been approved",
          "D": "will be approved"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. has been approved</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau liên từ thời gian <code>until</code> (cho đến khi), chủ ngữ <code>it</code> thay cho <code>the store's coupon booklet</code> (cuốn phiếu giảm giá) và phía sau có <code>by Ms. Jeon</code> → cần thể bị động và KHÔNG dùng thì tương lai trong mệnh đề thời gian.<br>• <strong>Lý do chọn:</strong> <strong>has been approved</strong> (đã được phê duyệt — bị động thì hiện tại hoàn thành) diễn tả đúng hành động cần hoàn tất trước khi gửi đi in.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. is approving</strong> (thể chủ động)<br>&nbsp;&nbsp;– <strong>B. approves</strong> (thể chủ động)<br>&nbsp;&nbsp;– <strong>D. will be approved</strong> (sai thì vì mệnh đề chỉ thời gian bắt đầu bằng <code>until</code> không dùng <code>will</code>)<br><strong>Dịch câu:</strong> <em>Chúng tôi chưa thể gửi cuốn phiếu giảm giá của cửa hàng đến nhà in cho đến khi nó được cô Jeon phê duyệt.</em>"
      },
      {
        "question": "______ the closure of Verdigold Transport Services, we are looking for a new shipping company.",
        "options": {
          "A": "In spite of",
          "B": "Just as",
          "C": "In light of",
          "D": "According to"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. In light of</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm danh từ <code>the closure of Verdigold Transport Services</code> (việc đóng cửa của dịch vụ vận tải Verdigold), là nguyên nhân dẫn đến vế sau <code>we are looking for a new shipping company</code> (chúng tôi đang tìm công ty vận chuyển mới).<br>• <strong>Lý do chọn:</strong> <strong>In light of</strong> (xét đến, vì) dùng trước cụm danh từ để nêu lý do hợp logic nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. In spite of</strong> (mặc dù — chỉ sự nhượng bộ trái ngược)<br>&nbsp;&nbsp;– <strong>B. Just as</strong> (ngay khi, cũng giống như — liên từ nối mệnh đề)<br>&nbsp;&nbsp;– <strong>D. According to</strong> (theo như — thường chỉ nguồn thông tin hoặc quy định)<br><strong>Dịch câu:</strong> <em>Xét đến việc Verdigold Transport Services đóng cửa, chúng tôi đang tìm kiếm một công ty vận chuyển mới.</em>"
      },
      {
        "question": "The ______ information provided by Uniss Bank's brochure helps applicants understand the terms of their loans.",
        "options": {
          "A": "arbitrary",
          "B": "supplemental",
          "C": "superfluous",
          "D": "potential"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. supplemental</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống bổ nghĩa cho danh từ <code>information</code> (thông tin) trong tài liệu giới thiệu giúp người đăng ký hiểu rõ điều khoản vay.<br>• <strong>Lý do chọn:</strong> <strong>supplemental</strong> (bổ sung, phụ thêm) hợp nghĩa nhất: thông tin bổ sung trong tờ rơi giúp hiểu rõ các điều khoản.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. arbitrary</strong> (tùy tiện, độc đoán)<br>&nbsp;&nbsp;– <strong>C. superfluous</strong> (dư thừa, không cần thiết)<br>&nbsp;&nbsp;– <strong>D. potential</strong> (tiềm năng — thường đi với danh từ như <code>customers</code>, <code>risks</code>, không hợp với thông tin đã được cung cấp sẵn)<br><strong>Dịch câu:</strong> <em>Thông tin bổ sung được cung cấp trong tờ giới thiệu của Ngân hàng Uniss giúp người nộp đơn hiểu rõ các điều khoản khoản vay của họ.</em>"
      }
    ]
  },
  {
    "id": 6,
    "title": "ETS 2024 - TEST 02",
    "questions": [
      {
        "question": "Before operating your handheld device, please ______ the enclosed cable to charge it.",
        "options": {
          "A": "plan",
          "B": "remain",
          "C": "use",
          "D": "finish"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. use</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu mệnh lệnh <code>please ______ the enclosed cable to charge it</code> (vui lòng ... sợi cáp đính kèm để sạc thiết bị) → cần động từ dạng <code>V0</code> hợp nghĩa với <code>cable</code> (cáp sạc).<br>• <strong>Lý do chọn:</strong> <strong>use</strong> (sử dụng) phù hợp nhất về nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. plan</strong> (lên kế hoạch)<br>&nbsp;&nbsp;– <strong>B. remain</strong> (vẫn giữ nguyên, ở lại)<br>&nbsp;&nbsp;– <strong>D. finish</strong> (hoàn thành)<br><strong>Dịch câu:</strong> <em>Trước khi vận hành thiết bị cầm tay của bạn, vui lòng sử dụng sợi cáp đính kèm để sạc thiết bị.</em>"
      },
      {
        "question": "Safile's new external hard drive can ______ store up to one terabyte of data.",
        "options": {
          "A": "secure",
          "B": "security",
          "C": "securely",
          "D": "secured"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. securely</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa động từ khiếm khuyết <code>can</code> và động từ chính <code>store</code> (lưu trữ) → cần một trạng từ bổ nghĩa cho <code>store</code>.<br>• <strong>Lý do chọn:</strong> <strong>securely</strong> (một cách an toàn, bảo mật) là trạng từ duy nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. secure</strong> (tính từ / động từ dạng <code>V0</code>)<br>&nbsp;&nbsp;– <strong>B. security</strong> (danh từ: sự bảo mật)<br>&nbsp;&nbsp;– <strong>D. secured</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br><strong>Dịch câu:</strong> <em>Ổ cứng gắn ngoài mới của Safile có thể lưu trữ an toàn lên tới một terabyte dữ liệu.</em>"
      },
      {
        "question": "Mr. Peterson will travel ______ the Tokyo office for the annual meeting.",
        "options": {
          "A": "to",
          "B": "through",
          "C": "in",
          "D": "over"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ di chuyển <code>will travel</code> (sẽ đi công tác) và trước điểm đến <code>the Tokyo office</code> (văn phòng Tokyo).<br>• <strong>Lý do chọn:</strong> <strong>to</strong> (tới, đến) kết hợp với <code>travel</code> chỉ hướng đi đến một địa điểm cụ thể.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. through</strong> (xuyên qua)<br>&nbsp;&nbsp;– <strong>C. in</strong> (ở trong)<br>&nbsp;&nbsp;– <strong>D. over</strong> (phía trên, qua)<br><strong>Dịch câu:</strong> <em>Ông Peterson sẽ đi công tác tới văn phòng ở Tokyo để dự cuộc họp thường niên.</em>"
      },
      {
        "question": "Yong-Soo Cosmetics will not charge for items on back order until ______ have left our warehouse.",
        "options": {
          "A": "them",
          "B": "they",
          "C": "themselves",
          "D": "their"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. they</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu mệnh đề sau liên từ <code>until</code>, làm chủ ngữ cho động từ số nhiều <code>have left</code> và thay thế cho danh từ số nhiều <code>items</code> (các món hàng) ở vế trước.<br>• <strong>Lý do chọn:</strong> <strong>they</strong> là đại từ nhân xưng làm chủ ngữ số nhiều.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. them</strong> (đại từ tân ngữ)<br>&nbsp;&nbsp;– <strong>C. themselves</strong> (đại từ phản thân)<br>&nbsp;&nbsp;– <strong>D. their</strong> (tính từ sở hữu)<br><strong>Dịch câu:</strong> <em>Yong-Soo Cosmetics sẽ không tính phí đối với các mặt hàng đang chờ nhập kho cho đến khi chúng rời khỏi kho của chúng tôi.</em>"
      },
      {
        "question": "Our premium day tour takes visitors to historic sites ______ the Aprico River.",
        "options": {
          "A": "onto",
          "B": "since",
          "C": "inside",
          "D": "along"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. along</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa danh từ chỉ địa điểm <code>historic sites</code> (các di tích lịch sử) và <code>the Aprico River</code> (sông Aprico) → cần giới từ chỉ vị trí phù hợp.<br>• <strong>Lý do chọn:</strong> <strong>along</strong> (dọc theo) diễn tả các di tích nằm dọc theo con sông.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. onto</strong> (lên trên bề mặt)<br>&nbsp;&nbsp;– <strong>B. since</strong> (kể từ khi — chỉ thời gian)<br>&nbsp;&nbsp;– <strong>C. inside</strong> (ở bên trong)<br><strong>Dịch câu:</strong> <em>Chuyến tham quan trong ngày cao cấp của chúng tôi đưa du khách tới các di tích lịch sử dọc theo sông Aprico.</em>"
      },
      {
        "question": "Eighty percent of drivers surveyed said they would consider buying a vehicle that runs on ______.",
        "options": {
          "A": "electricity",
          "B": "electrically",
          "C": "electricians",
          "D": "electrify"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. electricity</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau giới từ <code>on</code> trong cụm <code>runs on ______</code> (chạy bằng nhiên liệu/năng lượng gì) → cần một danh từ chỉ nguồn năng lượng.<br>• <strong>Lý do chọn:</strong> <strong>electricity</strong> (điện năng) hợp cả ngữ pháp và nghĩa (xe chạy bằng điện).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. electrically</strong> (trạng từ: bằng điện)<br>&nbsp;&nbsp;– <strong>C. electricians</strong> (danh từ số nhiều chỉ người: thợ điện)<br>&nbsp;&nbsp;– <strong>D. electrify</strong> (động từ dạng <code>V0</code>: điện khí hóa)<br><strong>Dịch câu:</strong> <em>80% số tài xế được khảo sát cho biết họ sẽ cân nhắc mua một chiếc xe chạy bằng điện.</em>"
      },
      {
        "question": "Xinzhe Zu has ______ Petrin Engineering as the vice president of operations.",
        "options": {
          "A": "attached",
          "B": "resigned",
          "C": "joined",
          "D": "combined"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. joined</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống cần một động từ dạng <code>V3/ed</code> sau <code>has</code>, đi trực tiếp với tân ngữ tên công ty <code>Petrin Engineering</code> và cụm <code>as the vice president of operations</code> (với tư cách phó chủ tịch phụ trách vận hành).<br>• <strong>Lý do chọn:</strong> <strong>joined</strong> (gia nhập) dùng đúng cấu trúc <code>join + công ty + as + chức danh</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. attached</strong> (đính kèm, gắn vào)<br>&nbsp;&nbsp;– <strong>B. resigned</strong> (từ chức — thường dùng <code>resign from</code>, không hợp nghĩa với chức vụ mới)<br>&nbsp;&nbsp;– <strong>D. combined</strong> (kết hợp)<br><strong>Dịch câu:</strong> <em>Xinzhe Zu đã gia nhập công ty Petrin Engineering với cương vị phó chủ tịch phụ trách vận hành.</em>"
      },
      {
        "question": "Next month, Barder House Books will be holding ______ third author's hour in Cleveland.",
        "options": {
          "A": "it",
          "B": "itself",
          "C": "its own",
          "D": "its"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. its</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm danh từ <code>third author's hour</code> (buổi giao lưu tác giả lần thứ ba) → cần tính từ sở hữu thay thế cho tổ chức số ít <code>Barder House Books</code>.<br>• <strong>Lý do chọn:</strong> <strong>its</strong> (của nó) là tính từ sở hữu chuẩn xác nhất trước số thứ tự và danh từ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. it</strong> (đại từ chủ ngữ hoặc tân ngữ)<br>&nbsp;&nbsp;– <strong>B. itself</strong> (đại từ phản thân)<br>&nbsp;&nbsp;– <strong>C. its own</strong> (của riêng nó — mang sắc thái nhấn mạnh sở hữu riêng không cần thiết và không tự nhiên trước <code>third</code> bằng <code>its</code>)<br><strong>Dịch câu:</strong> <em>Tháng tới, Barder House Books sẽ tổ chức buổi giao lưu tác giả lần thứ ba tại Cleveland.</em>"
      },
      {
        "question": "Chester's Tiles ______ expanded to a second location in Turnington.",
        "options": {
          "A": "severely",
          "B": "usually",
          "C": "recently",
          "D": "exactly"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. recently</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ chính của câu ở thì quá khứ đơn <code>expanded</code> (đã mở rộng sang cơ sở thứ hai) → cần một trạng từ thời gian phù hợp với sự việc đã xảy ra.<br>• <strong>Lý do chọn:</strong> <strong>recently</strong> (gần đây) thường đi với thì quá khứ đơn để chỉ việc mới diễn ra.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. severely</strong> (nghiêm trọng, khắc nghiệt)<br>&nbsp;&nbsp;– <strong>B. usually</strong> (thường xuyên — chỉ thói quen lặp lại, không hợp với việc mở chi nhánh thứ hai)<br>&nbsp;&nbsp;– <strong>D. exactly</strong> (chính xác)<br><strong>Dịch câu:</strong> <em>Chester's Tiles gần đây đã mở rộng sang một địa điểm thứ hai tại Turnington.</em>"
      },
      {
        "question": "Tabrino's has ______ increased the number of almonds in the Nut Medley snack pack.",
        "options": {
          "A": "significant",
          "B": "significance",
          "C": "signifies",
          "D": "significantly"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. significantly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa trợ động từ <code>has</code> và động từ dạng <code>V3/ed</code> là <code>increased</code> (đã tăng) → cần một trạng từ bổ nghĩa cho động từ.<br>• <strong>Lý do chọn:</strong> <strong>significantly</strong> (đáng kể) là trạng từ duy nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. significant</strong> (tính từ: đáng kể)<br>&nbsp;&nbsp;– <strong>B. significance</strong> (danh từ: tầm quan trọng, ý nghĩa)<br>&nbsp;&nbsp;– <strong>C. signifies</strong> (động từ chia ngôi thứ 3 số ít: biểu thị)<br><strong>Dịch câu:</strong> <em>Tabrino's đã tăng đáng kể số lượng hạnh nhân trong gói đồ ăn vặt Nut Medley.</em>"
      },
      {
        "question": "______ she travels, Jacintha Flores collects samples of local fabrics and patterns.",
        "options": {
          "A": "Wherever",
          "B": "In addition to",
          "C": "Either",
          "D": "In contrast to"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Wherever</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu mệnh đề phụ <code>______ she travels</code> (cô ấy đi đâu) có đủ chủ ngữ và động từ → cần một liên từ nối mệnh đề chỉ nơi chốn.<br>• <strong>Lý do chọn:</strong> <strong>Wherever</strong> (bất cứ nơi nào) vừa đúng ngữ pháp nối hai mệnh đề vừa hợp nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. In addition to</strong> (ngoài ra — cụm giới từ đi với danh từ/<code>V-ing</code>)<br>&nbsp;&nbsp;– <strong>C. Either</strong> (hoặc — đi với <code>or</code>)<br>&nbsp;&nbsp;– <strong>D. In contrast to</strong> (trái ngược với — cụm giới từ đi với danh từ/<code>V-ing</code>)<br><strong>Dịch câu:</strong> <em>Bất cứ nơi nào cô ấy đi qua, Jacintha Flores đều sưu tầm mẫu vải và hoa văn địa phương.</em>"
      },
      {
        "question": "Most picture ______ at Glowing Photo Lab go on sale at 3:00 P.M. today.",
        "options": {
          "A": "framer",
          "B": "framing",
          "C": "framed",
          "D": "frames"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. frames</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau từ chỉ lượng số nhiều <code>Most</code> và danh từ bổ nghĩa <code>picture</code>, làm chủ ngữ cho động từ số nhiều <code>go</code> (không chia <code>-s</code>) → cần một danh từ đếm được số nhiều chỉ sản phẩm được giảm giá (<code>go on sale</code>).<br>• <strong>Lý do chọn:</strong> <strong>frames</strong> (khung ảnh — trong cụm <code>picture frames</code>) là danh từ số nhiều khớp với <code>Most</code> và <code>go</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. framer</strong> (danh từ số ít chỉ người đóng khung — không hợp nghĩa giảm giá và không hợp số nhiều)<br>&nbsp;&nbsp;– <strong>B. framing</strong> (danh từ không đếm được: việc đóng khung)<br>&nbsp;&nbsp;– <strong>C. framed</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br><strong>Dịch câu:</strong> <em>Hầu hết các khung ảnh tại Glowing Photo Lab sẽ bắt đầu được giảm giá vào lúc 3 giờ chiều hôm nay.</em>"
      },
      {
        "question": "All students in the business management class hold ______ college degrees.",
        "options": {
          "A": "late",
          "B": "developed",
          "C": "advanced",
          "D": "elated"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. advanced</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm danh từ <code>college degrees</code> (bằng cấp đại học) → cần một tính từ kết hợp tự nhiên với bằng cấp.<br>• <strong>Lý do chọn:</strong> <strong>advanced</strong> (cao cấp, sau đại học) tạo thành cụm danh từ quen thuộc <code>advanced college degrees</code> (bằng cấp bậc cao / sau đại học).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. late</strong> (muộn, trễ)<br>&nbsp;&nbsp;– <strong>B. developed</strong> (đã phát triển)<br>&nbsp;&nbsp;– <strong>D. elated</strong> (phấn khởi, hân hoan)<br><strong>Dịch câu:</strong> <em>Tất cả học viên trong lớp quản trị kinh doanh đều sở hữu bằng cấp đại học bậc cao.</em>"
      },
      {
        "question": "We hired Noah Wan of Shengyao Accounting Ltd. ______ our company's financial assets.",
        "options": {
          "A": "to evaluate",
          "B": "to be evaluated",
          "C": "will be evaluated",
          "D": "evaluate"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to evaluate</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính đã có đủ chủ ngữ và động từ <code>We hired Noah Wan...</code> (Chúng tôi đã thuê Noah Wan) → chỗ trống cần dạng động từ nguyên mẫu có <code>to</code> chỉ mục đích và mang nghĩa chủ động vì phía sau có tân ngữ <code>our company's financial assets</code>.<br>• <strong>Lý do chọn:</strong> <strong>to evaluate</strong> (để đánh giá) đúng cả cấu trúc mục đích lẫn thể chủ động.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. to be evaluated</strong> (thể bị động — sai vì phía sau có tân ngữ trực tiếp)<br>&nbsp;&nbsp;– <strong>C. will be evaluated</strong> (động từ chia thì — thừa động từ chính trong câu đơn)<br>&nbsp;&nbsp;– <strong>D. evaluate</strong> (động từ dạng <code>V0</code> — thiếu <code>to</code> chỉ mục đích)<br><strong>Dịch câu:</strong> <em>Chúng tôi đã thuê Noah Wan của Công ty TNHH Kế toán Shengyao để đánh giá tài sản tài chính của công ty chúng tôi.</em>"
      },
      {
        "question": "Ms. Charisse is taking on a new account ______ she finishes the Morrison project.",
        "options": {
          "A": "with",
          "B": "going",
          "C": "after",
          "D": "between"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. after</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là một mệnh đề hoàn chỉnh <code>she finishes the Morrison project</code> (cô ấy hoàn thành dự án Morrison) → cần một liên từ nối mệnh đề.<br>• <strong>Lý do chọn:</strong> <strong>after</strong> (sau khi) là liên từ chỉ thời gian phù hợp nhất về cả ngữ pháp và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. with</strong> (giới từ: với — không nối trực tiếp với mệnh đề)<br>&nbsp;&nbsp;– <strong>B. going</strong> (dạng <code>V-ing</code> — không phải liên từ)<br>&nbsp;&nbsp;– <strong>D. between</strong> (giới từ: giữa — không nối mệnh đề)<br><strong>Dịch câu:</strong> <em>Cô Charisse sẽ tiếp nhận một khách hàng mới sau khi cô ấy hoàn thành dự án Morrison.</em>"
      },
      {
        "question": "Cormet Motors' profits are ______ this year than last year.",
        "options": {
          "A": "higher",
          "B": "high",
          "C": "highly",
          "D": "highest"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. higher</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ nối <code>are</code> và trong câu có từ so sánh <code>than</code> (so với năm ngoái) → cần tính từ dạng so sánh hơn.<br>• <strong>Lý do chọn:</strong> <strong>higher</strong> (cao hơn) là dạng so sánh hơn của tính từ <code>high</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. high</strong> (tính từ dạng nguyên cấp)<br>&nbsp;&nbsp;– <strong>C. highly</strong> (trạng từ: rất cao, đánh giá cao)<br>&nbsp;&nbsp;– <strong>D. highest</strong> (tính từ dạng so sánh nhất)<br><strong>Dịch câu:</strong> <em>Lợi nhuận của Cormet Motors trong năm nay cao hơn so với năm ngoái.</em>"
      },
      {
        "question": "In its ______ advertising campaign, Jaymor Tools demonstrates how reliable its products are.",
        "options": {
          "A": "current",
          "B": "relative",
          "C": "spacious",
          "D": "collected"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. current</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ chính chia ở hiện tại đơn <code>demonstrates</code> (đang chứng minh) và chỗ trống bổ nghĩa cho danh từ <code>advertising campaign</code> (chiến dịch quảng cáo).<br>• <strong>Lý do chọn:</strong> <strong>current</strong> (hiện tại, đang diễn ra) phù hợp với thì hiện tại đơn của câu.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. relative</strong> (tương đối, có liên quan)<br>&nbsp;&nbsp;– <strong>C. spacious</strong> (rộng rãi — dùng cho không gian)<br>&nbsp;&nbsp;– <strong>D. collected</strong> (được thu thập, điềm tĩnh)<br><strong>Dịch câu:</strong> <em>Trong chiến dịch quảng cáo hiện tại, Jaymor Tools cho thấy các sản phẩm của mình đáng tin cậy đến mức nào.</em>"
      },
      {
        "question": "Remember to submit receipts for reimbursement ______ returning from a business trip.",
        "options": {
          "A": "such as",
          "B": "when",
          "C": "then",
          "D": "within"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. when</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước cụm <code>returning from a business trip</code> (trở về từ chuyến công tác — dạng rút gọn mệnh đề với <code>V-ing</code>).<br>• <strong>Lý do chọn:</strong> <strong>when</strong> (khi) có thể đi trực tiếp trước <code>V-ing</code> trong cấu trúc rút gọn mệnh đề trạng ngữ chỉ thời gian (khi trở về từ chuyến công tác).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. such as</strong> (chẳng hạn như — dùng để liệt kê ví dụ)<br>&nbsp;&nbsp;– <strong>C. then</strong> (sau đó — trạng từ nối thứ tự, không dùng như liên từ trước <code>V-ing</code>)<br>&nbsp;&nbsp;– <strong>D. within</strong> (trong vòng — giới từ chỉ khoảng thời gian/không gian, không đứng trước <code>returning</code>)<br><strong>Dịch câu:</strong> <em>Hãy nhớ nộp hóa đơn để được hoàn tiền khi trở về từ chuyến công tác.</em>"
      },
      {
        "question": "Patrons will be able to access Westside Library's ______ acquired collection of books on Tuesday.",
        "options": {
          "A": "instantly",
          "B": "newly",
          "C": "early",
          "D": "naturally"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. newly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước phân từ tính từ <code>acquired</code> (được mua lại, bổ sung) bổ nghĩa cho cụm danh từ <code>collection of books</code> (bộ sưu tập sách).<br>• <strong>Lý do chọn:</strong> <strong>newly</strong> (mới) kết hợp tạo thành cụm <code>newly acquired</code> (mới được bổ sung/sưu tầm gần đây).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. instantly</strong> (ngay lập tức)<br>&nbsp;&nbsp;– <strong>C. early</strong> (sớm)<br>&nbsp;&nbsp;– <strong>D. naturally</strong> (một cách tự nhiên)<br><strong>Dịch câu:</strong> <em>Bạn đọc sẽ có thể tiếp cận bộ sưu tập sách mới được bổ sung của Thư viện Westside vào thứ Ba.</em>"
      },
      {
        "question": "Please ______ any questions about time sheets to Tabitha Jones in the payroll department.",
        "options": {
          "A": "direction",
          "B": "directive",
          "C": "directed",
          "D": "direct"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. direct</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu mệnh lệnh bắt đầu bằng <code>Please</code> → chỗ trống cần một động từ nguyên mẫu dạng <code>V0</code> đi với cấu trúc <code>direct A to B</code> (chuyển/gửi A tới B).<br>• <strong>Lý do chọn:</strong> <strong>direct</strong> (chuyển đến, hướng đến) là động từ dạng <code>V0</code> duy nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. direction</strong> (danh từ: phương hướng, chỉ dẫn)<br>&nbsp;&nbsp;– <strong>B. directive</strong> (danh từ: chỉ thị)<br>&nbsp;&nbsp;– <strong>C. directed</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br><strong>Dịch câu:</strong> <em>Vui lòng chuyển mọi thắc mắc về bảng chấm công tới Tabitha Jones ở bộ phận tiền lương.</em>"
      },
      {
        "question": "Before signing a delivery ______, be sure to double-check that all the items ordered are in the shipment.",
        "options": {
          "A": "decision",
          "B": "announcement",
          "C": "receipt",
          "D": "limit"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. receipt</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ <code>signing</code> (ký nhận) và danh từ <code>delivery</code> (giao hàng) → cần danh từ chỉ chứng từ được ký khi nhận hàng.<br>• <strong>Lý do chọn:</strong> <strong>receipt</strong> (biên nhận) tạo thành cụm danh từ quen thuộc <code>delivery receipt</code> (biên bản giao nhận hàng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. decision</strong> (quyết định)<br>&nbsp;&nbsp;– <strong>B. announcement</strong> (thông báo)<br>&nbsp;&nbsp;– <strong>D. limit</strong> (giới hạn)<br><strong>Dịch câu:</strong> <em>Trước khi ký biên bản giao nhận hàng, hãy nhớ kiểm tra kỹ xem tất cả các mặt hàng đã đặt có nằm trong lô hàng hay không.</em>"
      },
      {
        "question": "Funds have been added to the budget for expenses ______ with the new building.",
        "options": {
          "A": "associated",
          "B": "association",
          "C": "associate",
          "D": "associates"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. associated</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau danh từ <code>expenses</code> (các khoản chi phí) và trước giới từ <code>with</code> → đây là cụm phân từ rút gọn mệnh đề quan hệ mang nghĩa bị động (<code>which are associated with...</code>).<br>• <strong>Lý do chọn:</strong> <strong>associated</strong> (dạng <code>V3/ed</code>) đi với <code>with</code> trong cụm <code>associated with</code> (liên quan đến).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. association</strong> (danh từ: hiệp hội, sự liên kết)<br>&nbsp;&nbsp;– <strong>C. associate</strong> (động từ dạng <code>V0</code> hoặc danh từ chỉ cộng sự)<br>&nbsp;&nbsp;– <strong>D. associates</strong> (động từ chia ngôi thứ 3 số ít hoặc danh từ số nhiều)<br><strong>Dịch câu:</strong> <em>Kinh phí đã được bổ sung vào ngân sách cho các chi phí liên quan đến tòa nhà mới.</em>"
      },
      {
        "question": "Ms. Bernard ______ that a deadline was approaching, so she requested some assistance.",
        "options": {
          "A": "noticed",
          "B": "obscured",
          "C": "withdrew",
          "D": "appeared"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. noticed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống cần một động từ chia quá khứ đơn dạng <code>V2/ed</code> đi với mệnh đề tân ngữ <code>that a deadline was approaching</code> (rằng hạn chót đang đến gần).<br>• <strong>Lý do chọn:</strong> <strong>noticed</strong> (nhận thấy) vừa dùng được với mệnh đề <code>that</code> vừa hợp logic dẫn đến hành động nhờ hỗ trợ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. obscured</strong> (che khuất, làm mờ)<br>&nbsp;&nbsp;– <strong>C. withdrew</strong> (rút lui, rút lại)<br>&nbsp;&nbsp;– <strong>D. appeared</strong> (xuất hiện, có vẻ — nội động từ, không dùng cấu trúc <code>Ms. Bernard appeared that...</code>)<br><strong>Dịch câu:</strong> <em>Cô Bernard nhận thấy hạn chót đang đến gần nên cô ấy đã yêu cầu được hỗ trợ thêm.</em>"
      },
      {
        "question": "Mr. Moscowitz is ______ that Dr. Tanaka will agree to present the keynote speech at this year's conference.",
        "options": {
          "A": "hopes",
          "B": "hoped",
          "C": "hopeful",
          "D": "hopefully"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. hopeful</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ nối <code>is</code> và trước mệnh đề <code>that...</code> → cần một tính từ diễn tả thái độ/cảm xúc của chủ ngữ <code>Mr. Moscowitz</code>.<br>• <strong>Lý do chọn:</strong> <strong>hopeful</strong> (hy vọng, lạc quan) dùng đúng cấu trúc <code>be hopeful that + mệnh đề</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. hopes</strong> (động từ chia ngôi thứ 3 số ít hoặc danh từ số nhiều — không đứng sau <code>is</code>)<br>&nbsp;&nbsp;– <strong>B. hoped</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code> — không dùng bị động với chủ ngữ là người ở đây)<br>&nbsp;&nbsp;– <strong>D. hopefully</strong> (trạng từ: một cách đầy hy vọng)<br><strong>Dịch câu:</strong> <em>Ông Moscowitz rất hy vọng rằng Tiến sĩ Tanaka sẽ đồng ý trình bày bài phát biểu chính tại hội nghị năm nay.</em>"
      },
      {
        "question": "Two Australian companies are developing new smartphones, but it is unclear ______ phone will become available first.",
        "options": {
          "A": "if",
          "B": "which",
          "C": "before",
          "D": "because"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. which</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vế trước nhắc tới hai công ty Úc đang phát triển điện thoại mới, vế sau là <code>it is unclear ______ phone will become available first</code> (chưa rõ chiếc điện thoại ... sẽ ra mắt trước) → chỗ trống đứng trước danh từ <code>phone</code> làm từ hạn định nghi vấn.<br>• <strong>Lý do chọn:</strong> <strong>which</strong> (nào, chiếc nào) đứng trước danh từ <code>phone</code> để chỉ sự lựa chọn giữa hai đối tượng đã nêu.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. if</strong> (liệu rằng — không đứng trực tiếp để bổ nghĩa trước danh từ <code>phone</code>)<br>&nbsp;&nbsp;– <strong>C. before</strong> (trước khi — không hợp nghĩa và cấu trúc)<br>&nbsp;&nbsp;– <strong>D. because</strong> (bởi vì — không hợp nghĩa và cấu trúc)<br><strong>Dịch câu:</strong> <em>Hai công ty Úc đang phát triển các mẫu điện thoại thông minh mới, nhưng vẫn chưa rõ chiếc điện thoại nào sẽ được mở bán trước.</em>"
      },
      {
        "question": "Corners Gym offers its members a free lesson in how to use ______ properly.",
        "options": {
          "A": "weighs",
          "B": "weights",
          "C": "weighty",
          "D": "weighed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. weights</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau ngoại động từ <code>use</code> (sử dụng) và trước trạng từ <code>properly</code> (đúng cách) trong ngữ cảnh phòng tập thể hình <code>Corners Gym</code> → cần một danh từ làm tân ngữ.<br>• <strong>Lý do chọn:</strong> <strong>weights</strong> (tạ tập) là danh từ số nhiều hợp ngữ cảnh phòng tập.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. weighs</strong> (động từ chia ngôi thứ 3 số ít: cân nặng)<br>&nbsp;&nbsp;– <strong>C. weighty</strong> (tính từ: nặng ký, quan trọng)<br>&nbsp;&nbsp;– <strong>D. weighed</strong> (động từ dạng <code>V2/ed</code> hoặc <code>V3/ed</code>)<br><strong>Dịch câu:</strong> <em>Phòng tập Corners Gym tặng hội viên một buổi hướng dẫn miễn phí về cách sử dụng tạ đúng cách.</em>"
      },
      {
        "question": "______ the rules, overnight parking is not permitted at the clubhouse facility.",
        "options": {
          "A": "Prior to",
          "B": "Except for",
          "C": "Instead of",
          "D": "According to"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. According to</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ <code>the rules</code> (các quy định), giới thiệu nguồn quy tắc cấm đỗ xe qua đêm.<br>• <strong>Lý do chọn:</strong> <strong>According to</strong> (theo như) kết hợp với <code>the rules</code> để dẫn chiếu quy định.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Prior to</strong> (trước khi)<br>&nbsp;&nbsp;– <strong>B. Except for</strong> (ngoại trừ)<br>&nbsp;&nbsp;– <strong>C. Instead of</strong> (thay vì)<br><strong>Dịch câu:</strong> <em>Theo quy định, việc đỗ xe qua đêm không được phép tại khu vực nhà câu lạc bộ.</em>"
      },
      {
        "question": "Once everyone ______, we can begin the conference call.",
        "options": {
          "A": "arrived",
          "B": "is arriving",
          "C": "to arrive",
          "D": "has arrived"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has arrived</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính ở hiện tại/tương lai <code>we can begin the conference call</code> (chúng ta có thể bắt đầu cuộc gọi hội nghị) → mệnh đề thời gian bắt đầu bằng <code>Once</code> (một khi) cần thì hiện tại đơn hoặc hiện tại hoàn thành để nhấn mạnh hành động đã hoàn tất trước khi cuộc gọi bắt đầu.<br>• <strong>Lý do chọn:</strong> <strong>has arrived</strong> (đã có mặt, đã đến — hiện tại hoàn thành) hòa hợp với chủ ngữ số ít <code>everyone</code> và diễn tả đúng trình tự thời gian.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. arrived</strong> (quá khứ đơn — lệch thì với <code>can begin</code>)<br>&nbsp;&nbsp;– <strong>B. is arriving</strong> (hiện tại tiếp diễn — nhấn mạnh đang trên đường đến, không hợp nghĩa “đã có mặt xong xuôi để bắt đầu”)<br>&nbsp;&nbsp;– <strong>C. to arrive</strong> (động từ nguyên mẫu có <code>to</code> — thiếu động từ chính chia thì cho mệnh đề)<br><strong>Dịch câu:</strong> <em>Một khi mọi người đã có mặt đầy đủ, chúng ta có thể bắt đầu cuộc gọi hội nghị.</em>"
      },
      {
        "question": "Each summer a motivational video that highlights the past year's ______ is shown to all company employees.",
        "options": {
          "A": "preferences",
          "B": "accomplishments",
          "C": "communications",
          "D": "uncertainties"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. accomplishments</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Video truyền động lực (<code>motivational video</code>) nêu bật những điều gì của năm qua (<code>highlights the past year's ______</code>) để trình chiếu cho toàn bộ nhân viên.<br>• <strong>Lý do chọn:</strong> <strong>accomplishments</strong> (những thành tựu) phù hợp nhất với mục đích khích lệ tinh thần của video.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. preferences</strong> (sở thích, sự ưu tiên)<br>&nbsp;&nbsp;– <strong>C. communications</strong> (thông tin liên lạc, giao tiếp)<br>&nbsp;&nbsp;– <strong>D. uncertainties</strong> (những điều không chắc chắn)<br><strong>Dịch câu:</strong> <em>Mỗi mùa hè, một đoạn video truyền cảm hứng nêu bật những thành tựu của năm vừa qua được trình chiếu cho toàn thể nhân viên công ty.</em>"
      },
      {
        "question": "Employees who wish to attend the retirement dinner ______ Ms. Howell's 30 years of service should contact Mr. Lee.",
        "options": {
          "A": "honor",
          "B": "to honor",
          "C": "will honor",
          "D": "will be honored"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. to honor</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đã có động từ chính <code>should contact</code> và động từ trong mệnh đề quan hệ <code>wish</code> → chỗ trống sau <code>the retirement dinner</code> (bữa tiệc chia tay nghỉ hưu) cần dạng động từ nguyên mẫu có <code>to</code> chỉ mục đích.<br>• <strong>Lý do chọn:</strong> <strong>to honor</strong> (nhằm tôn vinh) diễn tả mục đích của bữa tiệc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. honor</strong> (động từ dạng <code>V0</code> — không có chức năng liên kết làm cụm chỉ mục đích ở đây)<br>&nbsp;&nbsp;– <strong>C. will honor</strong> (động từ chia thì tương lai — thừa động từ chính, không có từ nối)<br>&nbsp;&nbsp;– <strong>D. will be honored</strong> (động từ chia thì tương lai bị động — sai ngữ pháp và mang nghĩa bị động không hợp tân ngữ <code>Ms. Howell's 30 years of service</code>)<br><strong>Dịch câu:</strong> <em>Những nhân viên muốn tham dự bữa tiệc nghỉ hưu nhằm tôn vinh 30 năm cống hiến của bà Howell nên liên hệ với ông Lee.</em>"
      }
    ]
  },
  {
    "id": 7,
    "title": "ETS 2024 - TEST 03",
    "questions": [
      {
        "question": "______ your order is being processed, please call customer service with any questions.",
        "options": {
          "A": "Still",
          "B": "Either",
          "C": "While",
          "D": "Also"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. While</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước dấu phẩy là một mệnh đề hoàn chỉnh (\"your order is being processed\"), sau dấu phẩy là mệnh đề chính dạng câu mệnh lệnh.<br>• <strong>Lý do chọn:</strong> Cần một liên từ phụ thuộc đứng đầu câu để nối hai mệnh đề. \"While\" (trong khi) phù hợp cả về cấu trúc ngữ pháp lẫn nghĩa (trong khi đơn hàng đang được xử lý).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Still</strong> (trạng từ: vẫn / tuy nhiên, không dùng để nối hai mệnh đề)<br>&nbsp;&nbsp;– <strong>B. Either</strong> (đại từ/từ hạn định: một trong hai; hoặc đi với \"or\", không hợp cấu trúc)<br>&nbsp;&nbsp;– <strong>D. Also</strong> (trạng từ: cũng, không có chức năng liên từ nối hai mệnh đề).<br><strong>Dịch câu:</strong> <em>Trong khi đơn hàng của bạn đang được xử lý, vui lòng gọi cho bộ phận chăm sóc khách hàng nếu có bất kỳ thắc mắc nào.</em>"
      },
      {
        "question": "ABC Truck Supplies has the ______ selection of mufflers in the state.",
        "options": {
          "A": "natural",
          "B": "widest",
          "C": "overall",
          "D": "positive"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. widest</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Có mạo từ \"the\" trước chỗ trống, theo sau là danh từ \"selection\" (sự lựa chọn/bộ sưu tập) và cụm giới từ chỉ phạm vi \"in the state\" (trong bang).<br>• <strong>Lý do chọn:</strong> Mạo từ \"the\" + tính từ so sánh nhất + danh từ + \"in the state\" chỉ mức độ nhất trong phạm vi. \"Widest\" (đa dạng nhất, rộng lớn nhất) kết hợp tự nhiên với \"selection\".<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. natural</strong> (tính từ: tự nhiên, không phù hợp nghĩa với bộ sưu tập ống giảm thanh)<br>&nbsp;&nbsp;– <strong>C. overall</strong> (tính từ: tổng thể, không phải dạng so sánh nhất và không hợp nghĩa)<br>&nbsp;&nbsp;– <strong>D. positive</strong> (tính từ: tích cực, không kết hợp hợp lý với \"selection of mufflers\").<br><strong>Dịch câu:</strong> <em>ABC Truck Supplies có bộ sưu tập ống giảm thanh đa dạng nhất trong bang.</em>"
      },
      {
        "question": "Sharswood Landscaping has received dozens of five-star ______ for its work.",
        "options": {
          "A": "reviews",
          "B": "reviewer",
          "C": "reviewed",
          "D": "reviewing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. reviews</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là cụm định lượng số nhiều \"dozens of\" (hàng tá) và tính từ ghép \"five-star\" (năm sao).<br>• <strong>Lý do chọn:</strong> Sau \"dozens of + tính từ\" cần một danh từ đếm được số nhiều. \"Reviews\" (các bài đánh giá) phù hợp về ngữ pháp và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. reviewer</strong> (danh từ chỉ người số ít: người đánh giá, sai cả về số nhiều lẫn nghĩa)<br>&nbsp;&nbsp;– <strong>C. reviewed</strong> (động từ dạng V2/ed hoặc V3/ed, không đứng làm danh từ chính sau \"dozens of five-star\")<br>&nbsp;&nbsp;– <strong>D. reviewing</strong> (dạng V-ing, không dùng thay cho danh từ đếm được số nhiều \"reviews\").<br><strong>Dịch câu:</strong> <em>Sharswood Landscaping đã nhận được hàng tá đánh giá năm sao cho công việc của mình.</em>"
      },
      {
        "question": "Dr. Cho will visit the Teledarr Lab during the annual open house, since ______ may not have another chance to see it.",
        "options": {
          "A": "hers",
          "B": "she",
          "C": "her",
          "D": "herself"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. she</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau liên từ \"since\" (bởi vì) và ngay trước cụm động từ \"may not have\".<br>• <strong>Lý do chọn:</strong> Cần một đại từ nhân xưng làm chủ ngữ cho động từ \"may not have\", thay thế cho \"Dr. Cho\". \"She\" là đại từ chủ ngữ phù hợp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. hers</strong> (đại từ sở hữu: cái của cô ấy, không dùng thay cho chủ ngữ chỉ người \"Dr. Cho\")<br>&nbsp;&nbsp;– <strong>C. her</strong> (đại từ tân ngữ hoặc tính từ sở hữu, không làm chủ ngữ đứng trước động từ)<br>&nbsp;&nbsp;– <strong>D. herself</strong> (đại từ phản thân: chính cô ấy, không đứng một mình làm chủ ngữ).<br><strong>Dịch câu:</strong> <em>Tiến sĩ Cho sẽ đến thăm Phòng thí nghiệm Teledarr trong ngày hội tham quan thường niên, vì bà ấy có thể sẽ không có cơ hội khác để xem nơi đó.</em>"
      },
      {
        "question": "Dorn Department Store decided to ______ its already large selection of housewares.",
        "options": {
          "A": "create",
          "B": "enforce",
          "C": "apply",
          "D": "expand"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. expand</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc \"decided to + V0\", tân ngữ phía sau là \"its already large selection of housewares\" (danh mục đồ gia dụng vốn đã phong phú của mình).<br>• <strong>Lý do chọn:</strong> \"Expand\" (mở rộng) kết hợp chính xác với \"selection\" và hợp logic với cụm \"already large\" (vốn đã lớn nay mở rộng thêm).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. create</strong> (tạo ra, mâu thuẫn với \"already large\" vì danh mục đã tồn tại sẵn)<br>&nbsp;&nbsp;– <strong>B. enforce</strong> (thực thi, thường đi với luật lệ hoặc quy định)<br>&nbsp;&nbsp;– <strong>C. apply</strong> (áp dụng / nộp đơn, không hợp nghĩa với danh mục sản phẩm).<br><strong>Dịch câu:</strong> <em>Cửa hàng Bách hóa Dorn đã quyết định mở rộng danh mục đồ gia dụng vốn đã phong phú của mình.</em>"
      },
      {
        "question": "We ______ that you bring a portfolio of work samples to the interview.",
        "options": {
          "A": "was asking",
          "B": "having asked",
          "C": "ask",
          "D": "asks"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. ask</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là đại từ số nhiều \"We\", phía sau là mệnh đề danh ngữ \"that you bring...\" (câu giả định dùng V0 \"bring\").<br>• <strong>Lý do chọn:</strong> Mệnh đề chính cần một động từ chia thì hòa hợp với chủ ngữ số nhiều \"We\". \"Ask\" (yêu cầu, thì hiện tại đơn) đúng ngữ pháp và cấu trúc \"ask that + chủ ngữ + V0\".<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. was asking</strong> (sai hòa hợp chủ vị vì \"was\" dùng cho chủ ngữ số ít)<br>&nbsp;&nbsp;– <strong>B. having asked</strong> (cụm phân từ, không thể làm động từ chính chia thì của câu)<br>&nbsp;&nbsp;– <strong>D. asks</strong> (động từ chia ngôi thứ ba số ít, không đi với chủ ngữ \"We\").<br><strong>Dịch câu:</strong> <em>Chúng tôi yêu cầu bạn mang theo một hồ sơ các mẫu công việc đến buổi phỏng vấn.</em>"
      },
      {
        "question": "Members of the Bold Stone Farm Store receive ______ discounts on all purchases.",
        "options": {
          "A": "depth",
          "B": "deepen",
          "C": "deep",
          "D": "deeply"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. deep</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ \"receive\" và trước danh từ số nhiều \"discounts\" (các khoản giảm giá).<br>• <strong>Lý do chọn:</strong> Cần một tính từ để bổ nghĩa cho danh từ \"discounts\". Cụm từ cố định \"deep discounts\" mang nghĩa giảm giá sâu / giảm giá lớn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. depth</strong> (danh từ: độ sâu, không dùng làm tính từ bổ nghĩa trong cụm này)<br>&nbsp;&nbsp;– <strong>B. deepen</strong> (động từ: làm sâu thêm, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. deeply</strong> (trạng từ: một cách sâu sắc, không trực tiếp bổ nghĩa cho danh từ \"discounts\").<br><strong>Dịch câu:</strong> <em>Thành viên của Cửa hàng Nông trại Bold Stone nhận được mức giảm giá sâu cho tất cả các đơn mua hàng.</em>"
      },
      {
        "question": "If your plans change, please contact us at least 24 hours before the time of your ______.",
        "options": {
          "A": "reserved",
          "B": "reservation",
          "C": "reservable",
          "D": "reserve"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. reservation</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau tính từ sở hữu \"your\" và kết thúc cụm giới từ \"before the time of your ______\".<br>• <strong>Lý do chọn:</strong> Sau tính từ sở hữu \"your\" cần một danh từ. \"Reservation\" (lịch đặt chỗ / đặt bàn) phù hợp cả về ngữ pháp lẫn ngữ cảnh.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. reserved</strong> (tính từ: dè dặt / đã được đặt trước, hoặc động từ V2/ed, V3/ed; thiếu danh từ đi kèm)<br>&nbsp;&nbsp;– <strong>C. reservable</strong> (tính từ: có thể đặt trước, không đứng một mình sau \"your\")<br>&nbsp;&nbsp;– <strong>D. reserve</strong> (động từ: đặt trước; hoặc danh từ mang nghĩa \"quỹ dự trữ / khu bảo tồn\", không hợp nghĩa đặt lịch hẹn).<br><strong>Dịch câu:</strong> <em>Nếu kế hoạch của bạn thay đổi, vui lòng liên hệ với chúng tôi ít nhất 24 giờ trước thời điểm đặt chỗ của bạn.</em>"
      },
      {
        "question": "Hold the tomato seedling gently by the stem in order to avoid harming ______ roots.",
        "options": {
          "A": "its",
          "B": "at",
          "C": "that",
          "D": "in"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. its</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ \"harming\" và trước danh từ số nhiều \"roots\" (rễ cây), quy chiếu về \"the tomato seedling\" (cây cà chua con).<br>• <strong>Lý do chọn:</strong> Cần một tính từ sở hữu chỉ vật số ít để bổ nghĩa cho \"roots\". \"Its\" (của nó) chính xác về ngữ pháp và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. at</strong> (giới từ, không thể đứng giữa ngoại động từ \"harming\" và tân ngữ \"roots\")<br>&nbsp;&nbsp;– <strong>C. that</strong> (từ hạn định số ít: đó/kia, không đi với danh từ số nhiều \"roots\")<br>&nbsp;&nbsp;– <strong>D. in</strong> (giới từ, sai cấu trúc ngữ pháp sau ngoại động từ \"harming\").<br><strong>Dịch câu:</strong> <em>Hãy nhẹ nhàng cầm cây cà chua con ở phần thân để tránh làm tổn thương bộ rễ của nó.</em>"
      },
      {
        "question": "At the registration table, be sure to collect your name tag ______ entering the conference.",
        "options": {
          "A": "very",
          "B": "often",
          "C": "always",
          "D": "before"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. before</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm danh động từ \"entering the conference\" (bước vào hội nghị).<br>• <strong>Lý do chọn:</strong> Cần một giới từ đứng trước V-ing để chỉ trình tự thời gian. \"Before\" (trước khi) phù hợp cấu trúc \"before + V-ing\" và hợp nghĩa nhận thẻ tên trước khi vào hội nghị.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. very</strong> (trạng từ chỉ mức độ, không đứng trước V-ing)<br>&nbsp;&nbsp;– <strong>B. often</strong> (trạng từ tần suất, không nối cụm \"entering the conference\" với mệnh đề trước)<br>&nbsp;&nbsp;– <strong>C. always</strong> (trạng từ tần suất, sai chức năng ngữ pháp trước \"entering\").<br><strong>Dịch câu:</strong> <em>Tại bàn đăng ký, hãy nhớ nhận thẻ tên của bạn trước khi bước vào hội nghị.</em>"
      },
      {
        "question": "Maihama vehicles include an extended ______ to cover engine repairs.",
        "options": {
          "A": "record",
          "B": "operation",
          "C": "budget",
          "D": "warranty"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. warranty</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống có \"an extended\" (được gia hạn/mở rộng), phía sau có mục đích \"to cover engine repairs\" (để chi trả cho việc sửa chữa động cơ).<br>• <strong>Lý do chọn:</strong> \"Warranty\" (bảo hành) tạo thành cụm quen thuộc \"extended warranty\" (bảo hành mở rộng), hoàn toàn khớp với ngữ cảnh xe cộ và sửa chữa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. record</strong> (hồ sơ/kỷ lục, không dùng để chi trả sửa chữa động cơ)<br>&nbsp;&nbsp;– <strong>B. operation</strong> (hoạt động/ca phẫu thuật, không hợp cụm \"extended operation\")<br>&nbsp;&nbsp;– <strong>C. budget</strong> (ngân sách, không đi kèm với xe bán ra để bao gồm chi phí sửa chữa).<br><strong>Dịch câu:</strong> <em>Xe của hãng Maihama đi kèm gói bảo hành mở rộng để chi trả cho việc sửa chữa động cơ.</em>"
      },
      {
        "question": "The hotel's new Web site features an ______ collection of high-quality images.",
        "options": {
          "A": "absolute",
          "B": "efficient",
          "C": "impressive",
          "D": "undefeated"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. impressive</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cần một tính từ đứng sau mạo từ \"an\" để bổ nghĩa cho danh từ \"collection of high-quality images\" (bộ sưu tập hình ảnh chất lượng cao).<br>• <strong>Lý do chọn:</strong> \"Impressive\" (ấn tượng) miêu tả tự nhiên một bộ sưu tập hình ảnh chất lượng cao trên trang web.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. absolute</strong> (tuyệt đối, không dùng để khen bộ sưu tập ảnh)<br>&nbsp;&nbsp;– <strong>B. efficient</strong> (hiệu quả, thường miêu tả quy trình, máy móc hoặc con người)<br>&nbsp;&nbsp;– <strong>D. undefeated</strong> (bất bại, dùng trong thể thao hoặc thi đấu).<br><strong>Dịch câu:</strong> <em>Trang web mới của khách sạn có một bộ sưu tập ấn tượng gồm các hình ảnh chất lượng cao.</em>"
      },
      {
        "question": "On behalf of everyone at Uniontown Bank, we ______ thank you for your continued patronage.",
        "options": {
          "A": "deservedly",
          "B": "commonly",
          "C": "sincerely",
          "D": "perfectly"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. sincerely</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa chủ ngữ \"we\" và động từ \"thank you\" trong câu bày tỏ lòng biết ơn khách hàng.<br>• <strong>Lý do chọn:</strong> Trạng từ \"sincerely\" (một cách chân thành) kết hợp thành cụm tự nhiên \"sincerely thank you\" (chân thành cảm ơn bạn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. deservedly</strong> (một cách xứng đáng, không hợp nghĩa với hành động cảm ơn)<br>&nbsp;&nbsp;– <strong>B. commonly</strong> (thông thường/phổ biến, không phù hợp sắc thái tri ân)<br>&nbsp;&nbsp;– <strong>D. perfectly</strong> (một cách hoàn hảo, không kết hợp tự nhiên với động từ \"thank\").<br><strong>Dịch câu:</strong> <em>Thay mặt cho mọi người tại Ngân hàng Uniontown, chúng tôi chân thành cảm ơn sự ủng hộ liên tục của quý khách.</em>"
      },
      {
        "question": "Fragile equipment must be stored in a secure location so that nothing is ______ damaged.",
        "options": {
          "A": "accident",
          "B": "accidents",
          "C": "accidental",
          "D": "accidentally"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. accidentally</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa trợ động từ \"is\" và phân từ bị động V3/ed \"damaged\".<br>• <strong>Lý do chọn:</strong> Cần một trạng từ đứng giữa \"be\" và V3/ed để bổ nghĩa cho động từ \"damaged\". \"Accidentally\" (vô tình, do tai nạn) hoàn toàn phù hợp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. accident</strong> (danh từ số ít: tai nạn, sai từ loại)<br>&nbsp;&nbsp;– <strong>B. accidents</strong> (danh từ số nhiều, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. accidental</strong> (tính từ: tình cờ/ngẫu nhiên, không bổ nghĩa cho động từ \"damaged\").<br><strong>Dịch câu:</strong> <em>Thiết bị dễ vỡ phải được cất giữ ở một nơi an toàn để không có thứ gì bị hư hỏng ngoài ý muốn.</em>"
      },
      {
        "question": "Ms. Sampson will not arrive at the convention ______ after our team's presentation.",
        "options": {
          "A": "until",
          "B": "lately",
          "C": "from",
          "D": "when"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. until</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Có cấu trúc phủ định \"will not arrive ...\" kết hợp với cụm thời gian \"after our team's presentation\".<br>• <strong>Lý do chọn:</strong> Cấu trúc \"not ... until\" (phải đến tận... mới) đi được với cụm giới từ thời gian \"until after...\" (phải đến sau bài thuyết trình của nhóm chúng ta mới đến).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. lately</strong> (trạng từ: gần đây, dùng với thì hiện tại hoàn thành và không đứng trước \"after...\")<br>&nbsp;&nbsp;– <strong>C. from</strong> (giới từ: từ, không đi với phủ định \"will not arrive\" theo cấu trúc \"from after\")<br>&nbsp;&nbsp;– <strong>D. when</strong> (liên từ, cần mệnh đề phía sau chứ không đứng trước cụm giới từ \"after our team's presentation\").<br><strong>Dịch câu:</strong> <em>Cô Sampson sẽ không đến hội nghị cho đến sau bài thuyết trình của nhóm chúng ta.</em>"
      },
      {
        "question": "The community picnic will be held ______ the park behind the Seltzer Public Library.",
        "options": {
          "A": "in",
          "B": "all",
          "C": "for",
          "D": "here"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. in</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau động từ bị động \"will be held\" (sẽ được tổ chức) là địa điểm \"the park\" (công viên).<br>• <strong>Lý do chọn:</strong> Cần một giới từ chỉ địa điểm đứng trước \"the park\". \"In the park\" (trong công viên) là cách kết hợp chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. all</strong> (từ hạn định: tất cả, không chỉ địa điểm)<br>&nbsp;&nbsp;– <strong>C. for</strong> (giới từ chỉ mục đích/khoảng thời gian, không dùng cho địa điểm tổ chức sự kiện)<br>&nbsp;&nbsp;– <strong>D. here</strong> (trạng từ nơi chốn: ở đây, không đứng trước cụm danh từ \"the park\").<br><strong>Dịch câu:</strong> <em>Buổi dã ngoại cộng đồng sẽ được tổ chức tại công viên phía sau Thư viện Công cộng Seltzer.</em>"
      },
      {
        "question": "The new hires ______ for an orientation on May 10 at 9:00 a.m.",
        "options": {
          "A": "to be gathering",
          "B": "will gather",
          "C": "gathering",
          "D": "to gather"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. will gather</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu có chủ ngữ \"The new hires\" (các nhân viên mới) nhưng chưa có động từ chính chia thì, cuối câu có mốc thời gian \"on May 10 at 9:00 a.m.\".<br>• <strong>Lý do chọn:</strong> Cần một động từ chính chia thì cho câu. \"Will gather\" (thì tương lai đơn: sẽ tập trung) phù hợp cả ngữ pháp lẫn ngữ cảnh lịch trình.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. to be gathering</strong> (động từ nguyên mẫu có \"to\", không làm động từ chính)<br>&nbsp;&nbsp;– <strong>C. gathering</strong> (dạng V-ing thiếu trợ động từ, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>D. to gather</strong> (động từ nguyên mẫu có \"to\", không chia thì cho chủ ngữ).<br><strong>Dịch câu:</strong> <em>Các nhân viên mới sẽ tập trung tham dự buổi định hướng vào ngày 10 tháng 5 lúc 9 giờ sáng.</em>"
      },
      {
        "question": "When Mr. Young approached the desk, the receptionist ______ offered him a seat in the waiting room.",
        "options": {
          "A": "politely",
          "B": "polite",
          "C": "politeness",
          "D": "politest"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. politely</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa chủ ngữ \"the receptionist\" và động từ chính \"offered\".<br>• <strong>Lý do chọn:</strong> Cần một trạng từ để bổ nghĩa cho hành động \"offered\" (mời/đề nghị). \"Politely\" (một cách lịch sự) đúng từ loại và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. polite</strong> (tính từ, không bổ nghĩa cho động từ thường \"offered\")<br>&nbsp;&nbsp;– <strong>C. politeness</strong> (danh từ: sự lịch sự, sai vị trí ngữ pháp)<br>&nbsp;&nbsp;– <strong>D. politest</strong> (tính từ so sánh nhất, sai từ loại).<br><strong>Dịch câu:</strong> <em>Khi ông Young tiến đến quầy, nhân viên lễ tân đã lịch sự mời ông ngồi ở phòng chờ.</em>"
      },
      {
        "question": "Members of the Marvale marketing team claimed that ______ was the best design for the new corporate logo.",
        "options": {
          "A": "they",
          "B": "them",
          "C": "theirs",
          "D": "their"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. theirs</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau liên từ \"that\" là chỗ trống đứng một mình làm chủ ngữ cho động từ số ít \"was the best design\".<br>• <strong>Lý do chọn:</strong> Cần một đại từ sở hữu thay thế cho cụm danh từ \"their design\" (thiết kế của họ) để làm chủ ngữ số ít đi với \"was\". \"Theirs\" chính xác tuyệt đối.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. they</strong> (đại từ chủ ngữ số nhiều, không đi với động từ số ít \"was\" và không chỉ thiết kế)<br>&nbsp;&nbsp;– <strong>B. them</strong> (đại từ tân ngữ, không làm chủ ngữ)<br>&nbsp;&nbsp;– <strong>D. their</strong> (tính từ sở hữu, bắt buộc phải có danh từ theo sau).<br><strong>Dịch câu:</strong> <em>Các thành viên của nhóm tiếp thị Marvale tuyên bố rằng thiết kế của họ là mẫu đẹp nhất cho biểu trưng mới của công ty.</em>"
      },
      {
        "question": "The new Kitsuna video camera is currently on sale for $375, not ______ tax.",
        "options": {
          "A": "excepting",
          "B": "alongside",
          "C": "within",
          "D": "including"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. including</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau giá bán \"$375\" có cụm \", not ______ tax\" để nói về việc giá này có gồm thuế hay chưa.<br>• <strong>Lý do chọn:</strong> \"Not including tax\" (chưa bao gồm thuế) là cụm diễn đạt rất phổ biến khi niêm yết giá.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. excepting</strong> (ngoại trừ, kết hợp với \"not\" gây tối nghĩa)<br>&nbsp;&nbsp;– <strong>B. alongside</strong> (bên cạnh/cùng với, không dùng với thuế và giá cả)<br>&nbsp;&nbsp;– <strong>C. within</strong> (trong vòng/bên trong, không hợp nghĩa với \"tax\").<br><strong>Dịch câu:</strong> <em>Máy quay video Kitsuna mới hiện đang được giảm giá còn 375 đô la, chưa bao gồm thuế.</em>"
      },
      {
        "question": "All associates are ______ to follow the standard operating procedures outlined in the handbook.",
        "options": {
          "A": "concerned",
          "B": "tended",
          "C": "maintained",
          "D": "expected"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. expected</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc bị động \"are ______ to follow...\" nói về quy định đối với nhân viên.<br>• <strong>Lý do chọn:</strong> Cụm cấu trúc \"be expected to + V0\" (được kỳ vọng / được yêu cầu phải làm gì) phù hợp cả ngữ pháp lẫn ngữ cảnh nội quy công ty.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. concerned</strong> (thường đi với \"about/with\", không dùng dạng bị động \"be concerned to follow\")<br>&nbsp;&nbsp;– <strong>B. tended</strong> (\"tend to + V0\" dùng ở dạng chủ động: có xu hướng, không dùng bị động \"are tended to\")<br>&nbsp;&nbsp;– <strong>C. maintained</strong> (duy trì, không đi với cấu trúc \"be maintained to follow\").<br><strong>Dịch câu:</strong> <em>Tất cả nhân viên đều được yêu cầu tuân thủ các quy trình vận hành tiêu chuẩn được nêu trong sổ tay.</em>"
      },
      {
        "question": "This month Framley Publishing House is embarking on its ______ expansion so far.",
        "options": {
          "A": "ambitiously",
          "B": "most ambitiously",
          "C": "ambition",
          "D": "most ambitious"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. most ambitious</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa tính từ sở hữu \"its\" và danh từ \"expansion\", cuối câu có cụm \"so far\" (từ trước đến nay — dấu hiệu so sánh nhất).<br>• <strong>Lý do chọn:</strong> Cần một tính từ dạng so sánh nhất bổ nghĩa cho danh từ \"expansion\". \"Most ambitious\" (tham vọng nhất) đúng cấu trúc và ngữ cảnh.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. ambitiously</strong> (trạng từ, không đứng trực tiếp bổ nghĩa cho danh từ \"expansion\")<br>&nbsp;&nbsp;– <strong>B. most ambitiously</strong> (trạng từ so sánh nhất, sai từ loại khi bổ nghĩa cho danh từ)<br>&nbsp;&nbsp;– <strong>C. ambition</strong> (danh từ: tham vọng, không mang ý so sánh nhất với \"so far\").<br><strong>Dịch câu:</strong> <em>Tháng này, Nhà xuất bản Framley đang bắt đầu đợt mở rộng tham vọng nhất từ trước đến nay của mình.</em>"
      },
      {
        "question": "After months of collaboration, Matricks Technology's software developers ______ released a top-quality product.",
        "options": {
          "A": "profoundly",
          "B": "overly",
          "C": "finally",
          "D": "intensely"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. finally</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm mở đầu chỉ quá trình kéo dài \"After months of collaboration\" (Sau nhiều tháng hợp tác) dẫn tới kết quả \"released a top-quality product\".<br>• <strong>Lý do chọn:</strong> Trạng từ \"finally\" (cuối cùng) thể hiện kết quả đạt được sau một khoảng thời gian dài nỗ lực.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. profoundly</strong> (một cách sâu sắc, không đi với hành động \"release a product\")<br>&nbsp;&nbsp;– <strong>B. overly</strong> (quá mức, thường đứng trước tính từ/trạng từ mang nghĩa tiêu cực)<br>&nbsp;&nbsp;– <strong>D. intensely</strong> (một cách mãnh liệt/dữ dội, không hợp với động từ \"released\").<br><strong>Dịch câu:</strong> <em>Sau nhiều tháng hợp tác, các nhà phát triển phần mềm của Matricks Technology cuối cùng đã cho ra mắt một sản phẩm chất lượng hàng đầu.</em>"
      },
      {
        "question": "Tickets are valid for one-time access and do not allow for ______ into the venue.",
        "options": {
          "A": "duplication",
          "B": "reentry",
          "C": "permission",
          "D": "turnover"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. reentry</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vé chỉ có giá trị \"one-time access\" (vào cửa một lần) và theo sau là giới từ \"into the venue\" (vào địa điểm tổ chức).<br>• <strong>Lý do chọn:</strong> Danh từ \"reentry\" (sự vào lại) khớp logic với vé một lần và kết hợp tự nhiên với giới từ \"into\".<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. duplication</strong> (sự sao chép/nhân bản, không đi với \"into the venue\")<br>&nbsp;&nbsp;– <strong>C. permission</strong> (sự cho phép, không hợp với cấu trúc \"allow for permission into\")<br>&nbsp;&nbsp;– <strong>D. turnover</strong> (doanh thu / tỷ lệ thay nhân sự, sai nghĩa hoàn toàn).<br><strong>Dịch câu:</strong> <em>Vé chỉ có hiệu lực cho một lần vào cửa và không cho phép vào lại địa điểm tổ chức.</em>"
      },
      {
        "question": "We hired Okafor Construction to do the renovation ______ it was not the lowest bidder on the project.",
        "options": {
          "A": "if only",
          "B": "alternatively",
          "C": "whereas",
          "D": "even though"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. even though</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề đầu nói \"đã thuê Okafor Construction\", mệnh đề sau nói \"công ty đó không phải bên bỏ giá thấp nhất\" — hai ý tương phản nhau.<br>• <strong>Lý do chọn:</strong> \"Even though\" (mặc dù) là liên từ chỉ sự nhượng bộ/tương phản giữa nguyên nhân bất lợi và kết quả vẫn thực hiện.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. if only</strong> (giá mà, dùng cho câu ước/điều kiện giả định)<br>&nbsp;&nbsp;– <strong>B. alternatively</strong> (trạng từ: như một lựa chọn khác, không nối hai mệnh đề)<br>&nbsp;&nbsp;– <strong>C. whereas</strong> (trong khi đó — dùng để đối chiếu hai đối tượng khác nhau, không diễn tả quan hệ nhượng bộ cùng một chủ thể).<br><strong>Dịch câu:</strong> <em>Chúng tôi đã thuê Okafor Construction thực hiện việc cải tạo mặc dù đây không phải là nhà thầu bỏ giá thấp nhất cho dự án.</em>"
      },
      {
        "question": "The first ______ of the training will introduce staff to certain workplace responsibilities.",
        "options": {
          "A": "part",
          "B": "parted",
          "C": "parting",
          "D": "partial"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. part</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau \"The first\" và trước cụm giới từ \"of the training\", làm chủ ngữ cho động từ \"will introduce\".<br>• <strong>Lý do chọn:</strong> Cần một danh từ số ít sau số thứ tự \"The first\". \"Part\" (phần) ghép thành \"The first part of the training\" (phần đầu tiên của khóa đào tạo).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. parted</strong> (động từ dạng V2/ed hoặc tính từ: rẽ ra, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. parting</strong> (tính từ: lúc chia tay, hoặc V-ing, không dùng với nghĩa phần của khóa học)<br>&nbsp;&nbsp;– <strong>D. partial</strong> (tính từ: một phần/thiên vị, thiếu danh từ chính sau nó).<br><strong>Dịch câu:</strong> <em>Phần đầu tiên của khóa đào tạo sẽ giới thiệu cho nhân viên một số trách nhiệm tại nơi làm việc.</em>"
      },
      {
        "question": "According to industry ______, Ghira Company plans to relocate its headquarters to Australia.",
        "options": {
          "A": "reported",
          "B": "reportedly",
          "C": "reporter",
          "D": "reports"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. reports</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau giới từ \"According to\" (theo) và danh từ bổ ngữ \"industry\" (ngành) cần một danh từ chính.<br>• <strong>Lý do chọn:</strong> \"Industry reports\" (các báo cáo trong ngành) là danh từ đếm được số nhiều không cần mạo từ phía trước, rất phù hợp ngữ pháp và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. reported</strong> (động từ V2/ed hoặc tính từ, thiếu danh từ chính sau \"According to\")<br>&nbsp;&nbsp;– <strong>B. reportedly</strong> (trạng từ: theo như đưa tin, không đứng sau giới từ \"According to\")<br>&nbsp;&nbsp;– <strong>C. reporter</strong> (danh từ đếm được số ít chỉ người: phóng viên, thiếu mạo từ phía trước và không hợp cụm \"industry reporter\").<br><strong>Dịch câu:</strong> <em>Theo các báo cáo trong ngành, Công ty Ghira dự định chuyển trụ sở chính sang Úc.</em>"
      },
      {
        "question": "Next month, the Kneath House will host an exhibition of ______ furniture and clothing from the eighteenth century.",
        "options": {
          "A": "authentic",
          "B": "authentically",
          "C": "authenticate",
          "D": "authenticity"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. authentic</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau giới từ \"of\" và ngay trước cụm danh từ \"furniture and clothing\" (đồ nội thất và trang phục).<br>• <strong>Lý do chọn:</strong> Cần một tính từ để bổ nghĩa cho \"furniture and clothing\". \"Authentic\" (nguyên bản, thật, đích thực) miêu tả chính xác hiện vật từ thế kỷ 18.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. authentically</strong> (trạng từ, không bổ nghĩa cho danh từ)<br>&nbsp;&nbsp;– <strong>C. authenticate</strong> (động từ: xác thực, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. authenticity</strong> (danh từ: tính xác thực, không làm tính từ bổ nghĩa trong cụm này).<br><strong>Dịch câu:</strong> <em>Tháng tới, Kneath House sẽ tổ chức một triển lãm đồ nội thất và trang phục nguyên bản từ thế kỷ mười tám.</em>"
      },
      {
        "question": "PKTM's regional managers serve ______ the direction of the vice president.",
        "options": {
          "A": "among",
          "B": "under",
          "C": "behind",
          "D": "opposite"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. under</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau là cụm danh từ \"the direction of the vice president\" (sự chỉ đạo của phó chủ tịch).<br>• <strong>Lý do chọn:</strong> Cụm giới từ cố định \"under the direction of...\" mang nghĩa dưới sự chỉ đạo / điều hành của ai đó.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. among</strong> (giữa nhiều người/vật, không đi với \"the direction\")<br>&nbsp;&nbsp;– <strong>C. behind</strong> (phía sau, không kết hợp thành cụm với \"direction\" về mặt quản lý)<br>&nbsp;&nbsp;– <strong>D. opposite</strong> (đối diện, chỉ vị trí không gian, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Các quản lý khu vực của PKTM làm việc dưới sự chỉ đạo của phó chủ tịch.</em>"
      },
      {
        "question": "______ a recent surge in demand, Vanita's Catering is hiring four additional servers.",
        "options": {
          "A": "Everywhere",
          "B": "Possibly",
          "C": "In total",
          "D": "Owing to"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Owing to</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước dấu phẩy là cụm danh từ \"a recent surge in demand\" (sự tăng vọt gần đây về nhu cầu), sau dấu phẩy là kết quả \"tuyển thêm 4 nhân viên phục vụ\".<br>• <strong>Lý do chọn:</strong> Cần một giới từ/cụm giới từ chỉ nguyên nhân đứng trước cụm danh từ. \"Owing to\" (do, bởi vì) phù hợp hoàn hảo về cả cấu trúc lẫn nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Everywhere</strong> (trạng từ: mọi nơi, không nối được cụm danh từ phía sau)<br>&nbsp;&nbsp;– <strong>B. Possibly</strong> (trạng từ: có thể, sai cấu trúc trước cụm danh từ)<br>&nbsp;&nbsp;– <strong>C. In total</strong> (trạng từ/cụm giới từ: tổng cộng, không đứng trước \"a recent surge\" để chỉ nguyên nhân).<br><strong>Dịch câu:</strong> <em>Do nhu cầu tăng vọt gần đây, Vanita's Catering đang tuyển thêm bốn nhân viên phục vụ.</em>"
      }
    ]
  },
  {
    "id": 8,
    "title": "ETS 2024 - TEST 04",
    "questions": [
      {
        "question": "Mr. Barrientos has worked at the company ______ six years.",
        "options": {
          "A": "for",
          "B": "since",
          "C": "with",
          "D": "lately"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. for</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ chia thì hiện tại hoàn thành \"has worked\", phía sau chỗ trống là khoảng thời gian \"six years\" (sáu năm).<br>• <strong>Lý do chọn:</strong> Giới từ \"for\" đi với một khoảng thời gian (for six years: được sáu năm) trong thì hiện tại hoàn thành.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. since</strong> (kể từ khi, phải đi với mốc thời gian cụ thể hoặc mệnh đề quá khứ đơn)<br>&nbsp;&nbsp;– <strong>C. with</strong> (với, không dùng chỉ khoảng thời gian)<br>&nbsp;&nbsp;– <strong>D. lately</strong> (trạng từ: gần đây, không đứng trước cụm \"six years\").<br><strong>Dịch câu:</strong> <em>Ông Barrientos đã làm việc tại công ty được sáu năm.</em>"
      },
      {
        "question": "The staff cafeteria stops ______ lunch at 2:00 p.m.",
        "options": {
          "A": "taking",
          "B": "buying",
          "C": "serving",
          "D": "working"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. serving</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là \"The staff cafeteria\" (căng tin nhân viên), tân ngữ phía sau là \"lunch\" (bữa trưa).<br>• <strong>Lý do chọn:</strong> Động từ \"serving\" (phục vụ) kết hợp chính xác với căng tin và bữa trưa (\"stop + V-ing\": ngừng làm việc gì).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. taking</strong> (lấy/nhận, không dùng \"cafeteria takes lunch\" với nghĩa cung cấp bữa ăn)<br>&nbsp;&nbsp;– <strong>B. buying</strong> (mua, căng tin là nơi bán/phục vụ chứ không phải người mua bữa trưa)<br>&nbsp;&nbsp;– <strong>D. working</strong> (làm việc, không đi trực tiếp với tân ngữ \"lunch\").<br><strong>Dịch câu:</strong> <em>Căng tin nhân viên ngừng phục vụ bữa trưa vào lúc 2 giờ chiều.</em>"
      },
      {
        "question": "The annual report will be ready after ______ make the necessary revisions.",
        "options": {
          "A": "I",
          "B": "me",
          "C": "myself",
          "D": "my"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. I</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau liên từ \"after\" và ngay trước động từ nguyên dạng \"make\" (chia ở hiện tại đơn theo chủ ngữ).<br>• <strong>Lý do chọn:</strong> Cần một đại từ nhân xưng làm chủ ngữ cho động từ \"make\". \"I\" đúng chức năng chủ ngữ và hòa hợp với dạng động từ \"make\".<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. me</strong> (đại từ tân ngữ, không đứng làm chủ ngữ)<br>&nbsp;&nbsp;– <strong>C. myself</strong> (đại từ phản thân, không dùng thay đại từ chủ ngữ \"I\")<br>&nbsp;&nbsp;– <strong>D. my</strong> (tính từ sở hữu, cần danh từ theo sau chứ không đi trước động từ \"make\").<br><strong>Dịch câu:</strong> <em>Báo cáo thường niên sẽ sẵn sàng sau khi tôi thực hiện các chỉnh sửa cần thiết.</em>"
      },
      {
        "question": "Mr. Louden was offered a full-time position at Fortelio Corporation ______ a division manager.",
        "options": {
          "A": "about",
          "B": "as",
          "C": "after",
          "D": "around"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. as</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước nói về việc được mời nhận vị trí toàn thời gian, phía sau là chức danh \"a division manager\" (trưởng bộ phận).<br>• <strong>Lý do chọn:</strong> Giới từ \"as\" (với tư cách là, ở vị trí là) dùng để giới thiệu chức vụ hoặc vai trò công việc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. about</strong> (về, không dùng để chỉ chức danh đảm nhiệm)<br>&nbsp;&nbsp;– <strong>C. after</strong> (sau khi, chỉ thời gian hoặc thứ tự, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. around</strong> (xung quanh/khoảng, không hợp nghĩa với chức vụ).<br><strong>Dịch câu:</strong> <em>Ông Louden đã được mời vào một vị trí toàn thời gian tại Tập đoàn Fortelio với vai trò trưởng bộ phận.</em>"
      },
      {
        "question": "Kennedy Sports will ______ its end-of-season sale through the month of January.",
        "options": {
          "A": "continuing",
          "B": "continued",
          "C": "continues",
          "D": "continue"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. continue</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau động từ khiếm khuyết \"will\".<br>• <strong>Lý do chọn:</strong> Sau động từ khiếm khuyết \"will\" luôn là động từ nguyên mẫu không \"to\" (V0). \"Continue\" (tiếp tục) là dạng V0 chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. continuing</strong> (dạng V-ing, sai sau \"will\")<br>&nbsp;&nbsp;– <strong>B. continued</strong> (dạng V2/ed hoặc V3/ed, sai sau \"will\")<br>&nbsp;&nbsp;– <strong>C. continues</strong> (động từ thêm \"s\", không dùng sau \"will\").<br><strong>Dịch câu:</strong> <em>Kennedy Sports sẽ tiếp tục chương trình giảm giá cuối mùa trong suốt tháng Giêng.</em>"
      },
      {
        "question": "Ms. Najjar is going to give a presentation ______ workplace regulations at noon.",
        "options": {
          "A": "near",
          "B": "to",
          "C": "past",
          "D": "on"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. on</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là \"a presentation\" (bài thuyết trình), sau chỗ trống là chủ đề \"workplace regulations\" (các quy định tại nơi làm việc).<br>• <strong>Lý do chọn:</strong> Cụm \"a presentation on + chủ đề\" (một bài thuyết trình về...) dùng giới từ \"on\" để giới thiệu đề tài chuyên môn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. near</strong> (gần, chỉ vị trí, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. to</strong> (tới/đối với, thường đi trước đối tượng người nghe chứ không phải chủ đề)<br>&nbsp;&nbsp;– <strong>C. past</strong> (qua, không dùng để nối bài thuyết trình với chủ đề).<br><strong>Dịch câu:</strong> <em>Cô Najjar sẽ có một bài thuyết trình về các quy định tại nơi làm việc vào buổi trưa.</em>"
      },
      {
        "question": "Mr. Telguld submitted the ______ surveys before the monthly board meeting.",
        "options": {
          "A": "completely",
          "B": "completed",
          "C": "completing",
          "D": "completes"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. completed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa mạo từ \"the\" và danh từ số nhiều \"surveys\" (các bản khảo sát).<br>• <strong>Lý do chọn:</strong> Cần một tính từ hoặc phân từ đóng vai trò tính từ bổ nghĩa cho \"surveys\". Vì các bản khảo sát được hoàn thành (nghĩa bị động), phân từ V3/ed \"completed\" (đã hoàn thành) là đáp án đúng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. completely</strong> (trạng từ: hoàn toàn, không bổ nghĩa cho danh từ \"surveys\")<br>&nbsp;&nbsp;– <strong>C. completing</strong> (phân từ V-ing mang nghĩa chủ động, không hợp vì khảo sát không tự hoàn thành)<br>&nbsp;&nbsp;– <strong>D. completes</strong> (động từ chia ngôi thứ ba số ít, sai từ loại).<br><strong>Dịch câu:</strong> <em>Ông Telguld đã nộp các bản khảo sát đã hoàn thành trước cuộc họp hội đồng quản trị hằng tháng.</em>"
      },
      {
        "question": "Travel funds are available to student presenters coming to the conference from a significant ______.",
        "options": {
          "A": "location",
          "B": "amount",
          "C": "reason",
          "D": "distance"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. distance</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Nói về \"Travel funds\" (kinh phí đi lại) dành cho những người thuyết trình đến hội nghị \"from a significant ______\".<br>• <strong>Lý do chọn:</strong> Danh từ \"distance\" (khoảng cách) kết hợp tự nhiên thành \"from a significant distance\" (từ một khoảng cách xa / đáng kể).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. location</strong> (địa điểm, không kết hợp tự nhiên với tính từ \"significant\" theo nghĩa ở xa)<br>&nbsp;&nbsp;– <strong>B. amount</strong> (số lượng, không dùng với giới từ \"from\" chỉ nơi xuất phát)<br>&nbsp;&nbsp;– <strong>C. reason</strong> (lý do, không đi với \"coming ... from a significant reason\").<br><strong>Dịch câu:</strong> <em>Kinh phí đi lại luôn sẵn có cho các sinh viên thuyết trình đến dự hội nghị từ một khoảng cách khá xa.</em>"
      },
      {
        "question": "Ms. Okada is ______ a new social media campaign at the request of our office manager.",
        "options": {
          "A": "organize",
          "B": "organized",
          "C": "organizing",
          "D": "organization"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. organizing</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống có trợ động từ \"is\", sau chỗ trống là tân ngữ \"a new social media campaign\" (một chiến dịch truyền thông xã hội mới).<br>• <strong>Lý do chọn:</strong> Vì phía sau có tân ngữ trực tiếp nên động từ ở dạng chủ động tiếp diễn \"is + V-ing\" (hiện tại tiếp diễn). \"Organizing\" (đang tổ chức) chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. organize</strong> (động từ V0, không đi sau \"is\")<br>&nbsp;&nbsp;– <strong>B. organized</strong> (V3/ed tạo dạng bị động, không hợp khi có tân ngữ trực tiếp theo sau)<br>&nbsp;&nbsp;– <strong>D. organization</strong> (danh từ: tổ chức, sai nghĩa khi nói \"cô Okada là một tổ chức\").<br><strong>Dịch câu:</strong> <em>Cô Okada đang tổ chức một chiến dịch truyền thông xã hội mới theo yêu cầu của quản lý văn phòng chúng tôi.</em>"
      },
      {
        "question": "The speaker will offer five tips for making wise purchasing ______.",
        "options": {
          "A": "items",
          "B": "decisions",
          "C": "values",
          "D": "remedies"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. decisions</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Có động từ \"making\", tính từ \"wise\" (khôn ngoan) và danh từ phụ \"purchasing\" (mua sắm).<br>• <strong>Lý do chọn:</strong> Cụm cố định \"make decisions\" (đưa ra quyết định) kết hợp với \"wise purchasing\" thành \"making wise purchasing decisions\" (đưa ra các quyết định mua sắm khôn ngoan).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. items</strong> (mặt hàng/món đồ, không đi với động từ \"make\")<br>&nbsp;&nbsp;– <strong>C. values</strong> (giá trị, không kết hợp thành cụm \"make purchasing values\")<br>&nbsp;&nbsp;– <strong>D. remedies</strong> (biện pháp khắc phục/phương thuốc, sai ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Diễn giả sẽ đưa ra năm mẹo để có những quyết định mua sắm khôn ngoan.</em>"
      },
      {
        "question": "Please log on to your online checking account ______ the next 30 days in order to keep it active.",
        "options": {
          "A": "within",
          "B": "how",
          "C": "whether",
          "D": "and"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. within</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm thời gian \"the next 30 days\" (30 ngày tới).<br>• <strong>Lý do chọn:</strong> Cần một giới từ chỉ hạn thời gian đứng trước \"the next 30 days\". \"Within\" (trong vòng) hoàn toàn chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. how</strong> (trạng từ nghi vấn/liên từ, không đóng vai trò giới từ thời gian)<br>&nbsp;&nbsp;– <strong>C. whether</strong> (liên từ: liệu rằng, không đứng trước cụm thời gian)<br>&nbsp;&nbsp;– <strong>D. and</strong> (liên từ kết hợp, không thể nối động từ \"log on to your online checking account\" với \"the next 30 days\").<br><strong>Dịch câu:</strong> <em>Vui lòng đăng nhập vào tài khoản thanh toán trực tuyến của bạn trong vòng 30 ngày tới để giữ tài khoản hoạt động.</em>"
      },
      {
        "question": "The Bradyville Inn ______ live jazz music in the dining area on Friday evenings.",
        "options": {
          "A": "features",
          "B": "marks",
          "C": "sounds",
          "D": "collects"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. features</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là tên nhà hàng/quán trọ \"The Bradyville Inn\", tân ngữ là \"live jazz music\" (nhạc jazz biểu diễn trực tiếp).<br>• <strong>Lý do chọn:</strong> Động từ \"features\" (có điểm nhấn là / phục vụ tiết mục) là từ rất chuẩn khi nhà hàng, khách sạn giới thiệu chương trình giải trí hay dịch vụ đặc biệt.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. marks</strong> (đánh dấu, không hợp nghĩa với nhạc sống)<br>&nbsp;&nbsp;– <strong>C. sounds</strong> (nghe có vẻ — động từ nối theo sau bởi tính từ, không nhận tân ngữ \"live jazz music\")<br>&nbsp;&nbsp;– <strong>D. collects</strong> (thu thập/sưu tầm, sai ngữ cảnh biểu diễn nhạc).<br><strong>Dịch câu:</strong> <em>Quán trọ Bradyville có biểu diễn nhạc jazz trực tiếp tại khu vực ăn uống vào các tối thứ Sáu.</em>"
      },
      {
        "question": "Leeann's Organic Fruit Spreads can be purchased ______ from the company's Web site.",
        "options": {
          "A": "direction",
          "B": "directly",
          "C": "directness",
          "D": "directed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. directly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau cụm động từ bị động \"can be purchased\" (có thể được mua) và trước cụm giới từ \"from the company's Web site\".<br>• <strong>Lý do chọn:</strong> Cần một trạng từ để bổ nghĩa cho động từ \"purchased\". \"Directly\" (một cách trực tiếp) hợp cả ngữ pháp và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. direction</strong> (danh từ: hướng đi/sự chỉ đạo, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. directness</strong> (danh từ: tính thẳng thắn, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. directed</strong> (động từ dạng V2/ed hoặc tính từ, không bổ nghĩa cho động từ \"purchased\").<br><strong>Dịch câu:</strong> <em>Mứt trái cây hữu cơ Leeann có thể được mua trực tiếp từ trang web của công ty.</em>"
      },
      {
        "question": "______ the event organizers' best efforts, they have been unable to attract enough volunteers this spring.",
        "options": {
          "A": "Behind",
          "B": "Versus",
          "C": "Among",
          "D": "Despite"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Despite</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước dấu phẩy là cụm danh từ \"the event organizers' best efforts\" (những nỗ lực hết mình của ban tổ chức), sau dấu phẩy là kết quả trái ngược \"unable to attract enough volunteers\".<br>• <strong>Lý do chọn:</strong> Cần một giới từ chỉ sự tương phản/nhượng bộ đứng trước cụm danh từ. \"Despite\" (mặc dù) hoàn toàn phù hợp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Behind</strong> (phía sau, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. Versus</strong> (đấu với / so với, sai ngữ cảnh)<br>&nbsp;&nbsp;– <strong>C. Among</strong> (trong số, không diễn tả quan hệ tương phản).<br><strong>Dịch câu:</strong> <em>Mặc dù ban tổ chức sự kiện đã nỗ lực hết sức, họ vẫn chưa thể thu hút đủ tình nguyện viên trong mùa xuân này.</em>"
      },
      {
        "question": "Mr. Perez ______ as an industrial engineer at Gaberly Logistics for almost twenty years.",
        "options": {
          "A": "employs",
          "B": "to be employed",
          "C": "is employing",
          "D": "has been employed"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. has been employed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cuối câu có cụm khoảng thời gian \"for almost twenty years\" (gần hai mươi năm — dấu hiệu thì hiện tại hoàn thành), chủ ngữ là cá nhân \"Mr. Perez\" và phía sau là \"as an industrial engineer\".<br>• <strong>Lý do chọn:</strong> Cần động từ chính chia thì hiện tại hoàn thành. Ông Perez được công ty tuyển dụng làm kỹ sư (nghĩa bị động), nên \"has been employed\" là chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. employs</strong> (thì hiện tại đơn chủ động: tuyển dụng ai đó, thiếu tân ngữ và sai thì với \"for almost twenty years\")<br>&nbsp;&nbsp;– <strong>B. to be employed</strong> (động từ nguyên mẫu có \"to\", không làm động từ chính)<br>&nbsp;&nbsp;– <strong>C. is employing</strong> (hiện tại tiếp diễn chủ động, sai thì và sai nghĩa chủ động/bị động).<br><strong>Dịch câu:</strong> <em>Ông Perez đã làm việc với tư cách là kỹ sư công nghiệp tại Gaberly Logistics được gần hai mươi năm.</em>"
      },
      {
        "question": "Soon after Ms. Manilla was hired, the sales department's productivity began to increase ______.",
        "options": {
          "A": "mainly",
          "B": "respectively",
          "C": "noticeably",
          "D": "closely"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. noticeably</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng cuối câu, bổ nghĩa cho động từ \"increase\" (tăng lên) nói về năng suất của phòng kinh doanh.<br>• <strong>Lý do chọn:</strong> Trạng từ \"noticeably\" (một cách rõ rệt, đáng kể) kết hợp tự nhiên với động từ \"increase\".<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. mainly</strong> (chủ yếu, thường đứng trước cụm danh từ/giới từ để nêu phần chính, không bổ nghĩa cho mức độ tăng)<br>&nbsp;&nbsp;– <strong>B. respectively</strong> (tương ứng theo thứ tự, cần có từ hai đối tượng liệt kê trở lên)<br>&nbsp;&nbsp;– <strong>D. closely</strong> (một cách chặt chẽ/sát sao, thường đi với \"monitor\", \"work\", không đi với \"increase\").<br><strong>Dịch câu:</strong> <em>Ngay sau khi cô Manilla được tuyển dụng, năng suất của phòng kinh doanh bắt đầu tăng lên rõ rệt.</em>"
      },
      {
        "question": "Small businesses ______ participate in the Get Ahead program will receive marketing tools to help them attract customers.",
        "options": {
          "A": "that",
          "B": "they",
          "C": "what",
          "D": "whoever"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. that</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Danh từ \"Small businesses\" đứng đầu câu, theo sau là động từ số nhiều \"participate...\" và động từ chính của cả câu là \"will receive\".<br>• <strong>Lý do chọn:</strong> Cần một đại từ quan hệ thay thế cho \"Small businesses\" và làm chủ ngữ cho mệnh đề quan hệ xác định \"______ participate in the Get Ahead program\". \"That\" là lựa chọn chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. they</strong> (đại từ nhân xưng, không làm từ nối mệnh đề quan hệ khiến câu bị dư động từ chia thì)<br>&nbsp;&nbsp;– <strong>C. what</strong> (đại từ quan hệ bao hàm \"cái mà\", không đứng sau danh từ \"Small businesses\")<br>&nbsp;&nbsp;– <strong>D. whoever</strong> (bất cứ ai, chỉ người và cũng không đứng sau danh từ).<br><strong>Dịch câu:</strong> <em>Các doanh nghiệp nhỏ tham gia chương trình Get Ahead sẽ nhận được các công cụ tiếp thị giúp họ thu hút khách hàng.</em>"
      },
      {
        "question": "Our copy editors will review the manuscript ______ will not return it until the end of next week.",
        "options": {
          "A": "or",
          "B": "once",
          "C": "either",
          "D": "but"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. but</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai cụm động từ cùng chung chủ ngữ \"Our copy editors\": \"will review the manuscript\" (sẽ xem xét bản thảo) và \"will not return it until the end of next week\" (sẽ chưa trả lại cho đến cuối tuần sau).<br>• <strong>Lý do chọn:</strong> Cần một liên từ kết hợp nối hai vị ngữ mang sắc thái chuyển ý/tương phản nhẹ (sẽ xem nhưng chưa trả ngay). \"But\" (nhưng) đúng cả ngữ pháp lẫn nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. or</strong> (hoặc, diễn tả sự lựa chọn không hợp nghĩa ở đây)<br>&nbsp;&nbsp;– <strong>B. once</strong> (một khi, cần một mệnh đề có chủ ngữ riêng theo sau)<br>&nbsp;&nbsp;– <strong>C. either</strong> (phải đi cặp \"either... or\", không đứng một mình để nối như trên).<br><strong>Dịch câu:</strong> <em>Các biên tập viên bản thảo của chúng tôi sẽ xem xét bản thảo nhưng sẽ không gửi trả lại cho đến cuối tuần sau.</em>"
      },
      {
        "question": "Mira Kumar was probably the ______ of all the interns at Kolbry Media last summer.",
        "options": {
          "A": "ambitious",
          "B": "most ambitious",
          "C": "ambitiously",
          "D": "more ambitiously"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. most ambitious</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Có động từ nối \"was\", mạo từ \"the\" trước chỗ trống và cụm phạm vi \"of all the interns\" (trong số tất cả các thực tập sinh).<br>• <strong>Lý do chọn:</strong> Sau \"was the\" với phạm vi \"of all...\" cần một tính từ ở dạng so sánh nhất. \"Most ambitious\" (nhiều tham vọng nhất) hoàn toàn chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. ambitious</strong> (tính từ dạng nguyên cấp, không đi sau \"the ... of all\")<br>&nbsp;&nbsp;– <strong>C. ambitiously</strong> (trạng từ, không dùng sau động từ nối \"was\" để miêu tả chủ ngữ)<br>&nbsp;&nbsp;– <strong>D. more ambitiously</strong> (trạng từ so sánh hơn, sai cả từ loại lẫn cấp so sánh).<br><strong>Dịch câu:</strong> <em>Mira Kumar có lẽ là người giàu tham vọng nhất trong số tất cả các thực tập sinh tại Kolbry Media vào mùa hè năm ngoái.</em>"
      },
      {
        "question": "Orbin's Fish Company expanded to a total of 26 stores ______ its takeover of a rival chain.",
        "options": {
          "A": "whenever",
          "B": "toward",
          "C": "following",
          "D": "usually"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. following</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm danh từ \"its takeover of a rival chain\" (việc tiếp quản một chuỗi đối thủ).<br>• <strong>Lý do chọn:</strong> Cần một giới từ đứng trước cụm danh từ để chỉ trình tự thời gian. Giới từ \"following\" (sau, tiếp theo sau) phù hợp cấu trúc và hợp logic (mở rộng lên 26 cửa hàng sau khi mua lại chuỗi đối thủ).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. whenever</strong> (liên từ: bất cứ khi nào, phải có mệnh đề theo sau)<br>&nbsp;&nbsp;– <strong>B. toward</strong> (hướng tới, không dùng chỉ sự kiện diễn ra sau một mốc khác)<br>&nbsp;&nbsp;– <strong>D. usually</strong> (trạng từ tần suất, không đứng trước cụm danh từ \"its takeover...\").<br><strong>Dịch câu:</strong> <em>Công ty Cá Orbin đã mở rộng lên tổng cộng 26 cửa hàng sau thương vụ tiếp quản một chuỗi đối thủ.</em>"
      },
      {
        "question": "Ms. Cartwright told her team members that she wanted ______ to streamline the company's assembly process.",
        "options": {
          "A": "theirs",
          "B": "they",
          "C": "them",
          "D": "themselves"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. them</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc \"wanted + tân ngữ + to + V0\" (muốn ai đó làm gì), quy chiếu về \"her team members\" (các thành viên trong nhóm của bà).<br>• <strong>Lý do chọn:</strong> Sau động từ \"wanted\" cần một đại từ tân ngữ số nhiều. \"Them\" (họ) là đáp án đúng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. theirs</strong> (đại từ sở hữu: cái của họ, không chỉ người)<br>&nbsp;&nbsp;– <strong>B. they</strong> (đại từ chủ ngữ, không đứng làm tân ngữ sau \"wanted\")<br>&nbsp;&nbsp;– <strong>D. themselves</strong> (đại từ phản thân, chỉ dùng khi chủ ngữ và tân ngữ là cùng một đối tượng, ở đây chủ ngữ là \"she\").<br><strong>Dịch câu:</strong> <em>Bà Cartwright nói với các thành viên trong nhóm rằng bà muốn họ tinh giản quy trình lắp ráp của công ty.</em>"
      },
      {
        "question": "Rupert's Food Service uses ______ technology to track all of its shipments.",
        "options": {
          "A": "strict",
          "B": "numerous",
          "C": "advanced",
          "D": "crowded"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. advanced</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ không đếm được \"technology\" (công nghệ).<br>• <strong>Lý do chọn:</strong> Tính từ \"advanced\" (tiên tiến, hiện đại) ghép thành cụm quen thuộc \"advanced technology\" (công nghệ tiên tiến).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. strict</strong> (nghiêm ngặt, thường đi với quy định hoặc tiêu chuẩn)<br>&nbsp;&nbsp;– <strong>B. numerous</strong> (nhiều, bắt buộc đi với danh từ đếm được số nhiều)<br>&nbsp;&nbsp;– <strong>D. crowded</strong> (đông đúc, dùng cho địa điểm hoặc không gian).<br><strong>Dịch câu:</strong> <em>Rupert's Food Service sử dụng công nghệ tiên tiến để theo dõi tất cả các lô hàng của mình.</em>"
      },
      {
        "question": "Our app includes a ______ so that users can determine whether they are within their budget goals.",
        "options": {
          "A": "calculator",
          "B": "calculated",
          "C": "calculating",
          "D": "calculations"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. calculator</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau mạo từ số ít \"a\" và trước liên từ \"so that\".<br>• <strong>Lý do chọn:</strong> Sau mạo từ \"a\" cần một danh từ đếm được số ít. \"Calculator\" (công cụ tính toán / máy tính) phù hợp ngữ pháp và ngữ cảnh ứng dụng ngân sách.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. calculated</strong> (tính từ / động từ V2/ed hoặc V3/ed, thiếu danh từ sau \"a\")<br>&nbsp;&nbsp;– <strong>C. calculating</strong> (tính từ / V-ing, thiếu danh từ sau \"a\")<br>&nbsp;&nbsp;– <strong>D. calculations</strong> (danh từ số nhiều, không đi với mạo từ số ít \"a\").<br><strong>Dịch câu:</strong> <em>Ứng dụng của chúng tôi có tích hợp một công cụ tính toán để người dùng có thể xác định xem họ có đang nằm trong mục tiêu ngân sách hay không.</em>"
      },
      {
        "question": "To ______ that its facilities are cleaned every day, the Selboa Company has hired more janitors.",
        "options": {
          "A": "ensure",
          "B": "affect",
          "C": "provide",
          "D": "secure"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. ensure</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc \"To + V0 + that + mệnh đề\" chỉ mục đích của việc thuê thêm nhân viên vệ sinh.<br>• <strong>Lý do chọn:</strong> Động từ \"ensure\" (đảm bảo) đi rất tự nhiên với mệnh đề \"that...\" theo sau (To ensure that...: để đảm bảo rằng...).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. affect</strong> (ảnh hưởng, không đi với mệnh đề \"that...\")<br>&nbsp;&nbsp;– <strong>C. provide</strong> (cung cấp, dùng \"provide + danh từ\" hoặc \"provide that\" mang nghĩa quy định pháp lý, không hợp nghĩa vệ sinh)<br>&nbsp;&nbsp;– <strong>D. secure</strong> (bảo vệ/giành được, thường đi với tân ngữ trực tiếp chứ không dùng \"secure that...\").<br><strong>Dịch câu:</strong> <em>Để đảm bảo các cơ sở của mình được dọn dẹp hằng ngày, Công ty Selboa đã thuê thêm nhân viên vệ sinh.</em>"
      },
      {
        "question": "During his term as a legislator, Jeremy Moran ______ promoted public awareness of the need for infrastructure improvements.",
        "options": {
          "A": "act",
          "B": "action",
          "C": "active",
          "D": "actively"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. actively</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa chủ ngữ \"Jeremy Moran\" và động từ chính \"promoted\" (thúc đẩy).<br>• <strong>Lý do chọn:</strong> Cần một trạng từ để bổ nghĩa cho động từ \"promoted\". \"Actively\" (một cách tích cực) đúng cả từ loại lẫn nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. act</strong> (động từ hoặc danh từ, không đứng trước động từ chia thì \"promoted\")<br>&nbsp;&nbsp;– <strong>B. action</strong> (danh từ: hành động, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. active</strong> (tính từ: tích cực, không bổ nghĩa cho động từ thường \"promoted\").<br><strong>Dịch câu:</strong> <em>Trong nhiệm kỳ nghị sĩ của mình, Jeremy Moran đã tích cực thúc đẩy nhận thức của công chúng về nhu cầu cải thiện cơ sở hạ tầng.</em>"
      },
      {
        "question": "Pyxie Print's business is so new that we need to explain the full range of our services to ______ clients.",
        "options": {
          "A": "trained",
          "B": "potential",
          "C": "elected",
          "D": "paid"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. potential</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Doanh nghiệp \"is so new\" (rất mới) nên cần giải thích đầy đủ các dịch vụ cho đối tượng \"______ clients\".<br>• <strong>Lý do chọn:</strong> Tính từ \"potential\" (tiềm năng) kết hợp thành cụm \"potential clients\" (khách hàng tiềm năng), phù hợp logic công ty mới thành lập.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. trained</strong> (được đào tạo, dùng cho nhân viên chứ không phải khách hàng)<br>&nbsp;&nbsp;– <strong>C. elected</strong> (được bầu chọn, dùng cho quan chức/đại biểu)<br>&nbsp;&nbsp;– <strong>D. paid</strong> (được trả lương / đã trả tiền, không hợp nghĩa với \"clients\" của công ty mới).<br><strong>Dịch câu:</strong> <em>Hoạt động kinh doanh của Pyxie Print còn rất mới nên chúng tôi cần giải thích đầy đủ các dịch vụ của mình cho những khách hàng tiềm năng.</em>"
      },
      {
        "question": "Phone orders that are ______ to local stores by 11:00 a.m. are eligible for same-day pickup.",
        "options": {
          "A": "submitted",
          "B": "submission",
          "C": "submitting",
          "D": "submits"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. submitted</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trong mệnh đề quan hệ \"that are ______ to local stores\", chủ ngữ là vật \"Phone orders\" (các đơn đặt hàng qua điện thoại).<br>• <strong>Lý do chọn:</strong> Đơn hàng được gửi tới các cửa hàng (câu bị động \"are + V3/ed\"). \"Submitted\" (được gửi/nộp) đúng cấu trúc bị động.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. submission</strong> (danh từ: sự nộp/gửi, sai nghĩa và cấu trúc)<br>&nbsp;&nbsp;– <strong>C. submitting</strong> (V-ing tạo dạng tiếp diễn chủ động, đơn hàng không thể tự gửi đi)<br>&nbsp;&nbsp;– <strong>D. submits</strong> (động từ chia ngôi thứ ba số ít, không đứng sau \"are\").<br><strong>Dịch câu:</strong> <em>Các đơn đặt hàng qua điện thoại được gửi tới các cửa hàng địa phương trước 11 giờ sáng sẽ đủ điều kiện nhận hàng ngay trong ngày.</em>"
      },
      {
        "question": "An Oswald Hardware associate will ______ place an order for customers who need larger quantities than what is in stock.",
        "options": {
          "A": "slightly",
          "B": "wholly",
          "C": "busily",
          "D": "gladly"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. gladly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa trợ động từ \"will\" và động từ \"place\" (đặt hàng hỗ trợ khách hàng).<br>• <strong>Lý do chọn:</strong> Trạng từ \"gladly\" (sẵn lòng, vui lòng) thể hiện thái độ phục vụ tận tình của nhân viên bán hàng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. slightly</strong> (hơi, một chút, không bổ nghĩa cho hành động đặt hàng)<br>&nbsp;&nbsp;– <strong>B. wholly</strong> (hoàn toàn, không hợp nghĩa với \"place an order\")<br>&nbsp;&nbsp;– <strong>C. busily</strong> (một cách bận rộn, không phù hợp sắc thái dịch vụ khách hàng).<br><strong>Dịch câu:</strong> <em>Nhân viên của Oswald Hardware sẽ sẵn lòng đặt hàng giúp những khách hàng cần số lượng lớn hơn lượng hàng hiện có trong kho.</em>"
      },
      {
        "question": "Mia Daushvili performed with the Bayhead Orchestra on Monday evening, ______ her virtuosic skills on the piccolo.",
        "options": {
          "A": "displays",
          "B": "had displayed",
          "C": "displaying",
          "D": "was displayed"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. displaying</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước dấu phẩy là một mệnh đề hoàn chỉnh \"Mia Daushvili performed...\", sau dấu phẩy không có liên từ và có tân ngữ \"her virtuosic skills\".<br>• <strong>Lý do chọn:</strong> Cần một cụm phân từ rút gọn để bổ sung thông tin cho hành động chính của \"Mia Daushvili\". Vì chủ ngữ thực hiện hành động mang nghĩa chủ động (phô diễn kỹ năng), ta dùng phân từ hiện tại V-ing \"displaying\".<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. displays</strong> (động từ chia thì, không thể nối hai mệnh đề chỉ bằng dấu phẩy mà thiếu liên từ)<br>&nbsp;&nbsp;– <strong>B. had displayed</strong> (động từ chia thì quá khứ hoàn thành, sai quy tắc nối câu bằng dấu phẩy)<br>&nbsp;&nbsp;– <strong>D. was displayed</strong> (động từ chia thì bị động, sai cả cấu trúc nối câu lẫn nghĩa chủ động).<br><strong>Dịch câu:</strong> <em>Mia Daushvili đã biểu diễn cùng Dàn nhạc Bayhead vào tối thứ Hai, thể hiện kỹ năng điêu luyện của cô với cây sáo piccolo.</em>"
      },
      {
        "question": "When reviewing applicants for the clerk position, Ms. Ng will consider both education and ______ experience.",
        "options": {
          "A": "prior",
          "B": "quick",
          "C": "lean",
          "D": "calm"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. prior</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Nói về việc xét duyệt ứng viên (\"reviewing applicants\"), chỗ trống đứng trước danh từ \"experience\" (kinh nghiệm).<br>• <strong>Lý do chọn:</strong> Tính từ \"prior\" (trước đây) tạo thành cụm rất phổ biến trong tuyển dụng là \"prior experience\" (kinh nghiệm làm việc trước đây).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. quick</strong> (nhanh chóng, không dùng để miêu tả kinh nghiệm nghề nghiệp)<br>&nbsp;&nbsp;– <strong>C. lean</strong> (mảnh khảnh / tinh gọn, không kết hợp với \"experience\")<br>&nbsp;&nbsp;– <strong>D. calm</strong> (bình tĩnh, không bổ nghĩa cho \"experience\").<br><strong>Dịch câu:</strong> <em>Khi xem xét các ứng viên cho vị trí nhân viên văn phòng, bà Ng sẽ cân nhắc cả trình độ học vấn lẫn kinh nghiệm trước đây.</em>"
      }
    ]
  },
  {
    "id": 9,
    "title": "ETS 2024 - TEST 05",
    "questions": [
      {
        "question": "After upgrading to Pro Data Whiz, our clients began ______ problems with spreadsheets.",
        "options": {
          "A": "has",
          "B": "had",
          "C": "have",
          "D": "having"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. having</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước chỗ trống là động từ chia thì quá khứ đơn <em>began</em>, phía sau là cụm danh từ <em>problems with spreadsheets</em>.<br>• <strong>Lý do chọn:</strong> Động từ <em>begin</em> kết hợp với dạng <em>V-ing</em> hoặc <em>to V0</em> (<em>begin doing/to do something</em>: bắt đầu làm gì). Trong 4 phương án chỉ có <em>having</em> (V-ing) phù hợp về cấu trúc ngữ pháp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. has</strong> (động từ chia ngôi thứ ba số ít ở thì hiện tại đơn, sai cấu trúc sau <em>began</em>)<br>&nbsp;&nbsp;– <strong>B. had</strong> (động từ dạng V2/ed hoặc V3/ed, không đứng trực tiếp sau <em>began</em>)<br>&nbsp;&nbsp;– <strong>C. have</strong> (động từ nguyên mẫu không có <em>to</em>, sai sau <em>began</em>).<br><strong>Dịch câu:</strong> <em>Sau khi nâng cấp lên Pro Data Whiz, khách hàng của chúng tôi bắt đầu gặp vấn đề với các bảng tính.</em>"
      },
      {
        "question": "Requests for additional days off are ______ by Ms. Chung in Human Resources.",
        "options": {
          "A": "approved",
          "B": "dropped",
          "C": "reached",
          "D": "reminded"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. approved</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <em>Requests for additional days off</em> (các yêu cầu xin nghỉ phép thêm), theo sau là cấu trúc bị động <em>are ______ by Ms. Chung in Human Resources</em>.<br>• <strong>Lý do chọn:</strong> Động từ <em>approve</em> (phê duyệt) ở dạng V3/ed (<em>approved</em>) phù hợp nhất về nghĩa: đơn xin nghỉ phép được phê duyệt bởi cô Chung ở phòng Nhân sự.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. dropped</strong> (bị đánh rơi, bị hủy bỏ/giảm xuống, không tự nhiên với thủ tục phê duyệt của nhân sự)<br>&nbsp;&nbsp;– <strong>C. reached</strong> (được tiếp cận/đạt tới, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. reminded</strong> (được nhắc nhở, sai nghĩa vì yêu cầu không thể được nhắc nhở).<br><strong>Dịch câu:</strong> <em>Các yêu cầu xin nghỉ thêm ngày được phê duyệt bởi cô Chung ở phòng Nhân sự.</em>"
      },
      {
        "question": "The programmers have a list of changes ______ the next software update.",
        "options": {
          "A": "between",
          "B": "of",
          "C": "for",
          "D": "above"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. for</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cần một giới từ nối danh từ <em>changes</em> (những thay đổi) với cụm danh từ chỉ mục đích/đối tượng áp dụng <em>the next software update</em> (bản cập nhật phần mềm tiếp theo).<br>• <strong>Lý do chọn:</strong> Giới từ <em>for</em> (cho, dành cho) diễn tả các thay đổi dành cho bản cập nhật phần mềm sắp tới (<em>changes for the next software update</em>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. between</strong> (giữa hai đối tượng, không đi với một cụm danh từ số ít)<br>&nbsp;&nbsp;– <strong>B. of</strong> (của, không diễn tả mục đích dành cho bản cập nhật sắp tới bằng <em>for</em>)<br>&nbsp;&nbsp;– <strong>D. above</strong> (ở phía trên, vượt quá, sai ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Các lập trình viên có một danh sách những thay đổi dành cho bản cập nhật phần mềm tiếp theo.</em>"
      },
      {
        "question": "Let Farida Banquet Service ______ professional catering for your important corporate events.",
        "options": {
          "A": "providing",
          "B": "provide",
          "C": "provides",
          "D": "to provide"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. provide</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu mệnh lệnh bắt đầu bằng <em>Let</em> + tân ngữ (<em>Farida Banquet Service</em>) + chỗ trống.<br>• <strong>Lý do chọn:</strong> Theo cấu trúc sai khiến/cho phép <em>let + tân ngữ + V0</em> (hãy để ai đó làm gì), chỗ trống cần một động từ nguyên mẫu không <em>to</em> là <em>provide</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. providing</strong> (dạng V-ing, sai cấu trúc sau <em>let + tân ngữ</em>)<br>&nbsp;&nbsp;– <strong>C. provides</strong> (động từ chia số ít, sai sau <em>let + tân ngữ</em>)<br>&nbsp;&nbsp;– <strong>D. to provide</strong> (động từ dạng <em>to V0</em>, sai vì <em>let</em> đi với <em>V0</em>).<br><strong>Dịch câu:</strong> <em>Hãy để Farida Banquet Service cung cấp dịch vụ ăn uống chuyên nghiệp cho các sự kiện quan trọng của công ty bạn.</em>"
      },
      {
        "question": "Using various innovative techniques, Boyd Industries has improved the ______ of its tiles.",
        "options": {
          "A": "closure",
          "B": "product",
          "C": "quality",
          "D": "method"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. quality</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước có động từ <em>has improved</em> (đã cải thiện) và mạo từ <em>the</em>, phía sau là <em>of its tiles</em> (của gạch lát do hãng sản xuất).<br>• <strong>Lý do chọn:</strong> Danh từ <em>quality</em> (chất lượng) hợp nghĩa nhất: nhờ áp dụng nhiều kỹ thuật đổi mới, công ty đã cải thiện chất lượng gạch lát của mình.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. closure</strong> (sự đóng cửa, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. product</strong> (sản phẩm — không nói \"sản phẩm của gạch lát\")<br>&nbsp;&nbsp;– <strong>D. method</strong> (phương pháp — đã có <em>techniques</em> ở vế đầu, không hợp ghép <em>method of its tiles</em>).<br><strong>Dịch câu:</strong> <em>Nhờ sử dụng nhiều kỹ thuật đổi mới khác nhau, Boyd Industries đã cải thiện chất lượng gạch lát của mình.</em>"
      },
      {
        "question": "______ of all cosmetics are final, and refunds will not be given under any circumstances.",
        "options": {
          "A": "Sale",
          "B": "Sales",
          "C": "Sells",
          "D": "Selling"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Sales</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống làm chủ ngữ chính đứng trước cụm giới từ <em>of all cosmetics</em>, theo sau là động từ chia số nhiều <em>are</em>.<br>• <strong>Lý do chọn:</strong> Vì động từ chính là <em>are</em> (số nhiều) nên chủ ngữ cần một danh từ số nhiều là <em>Sales</em> (các giao dịch bán hàng). Cụm <em>Sales are final</em> mang nghĩa mọi giao dịch đã mua là cuối cùng (không đổi trả).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Sale</strong> (danh từ số ít, không hòa hợp với động từ số nhiều <em>are</em>)<br>&nbsp;&nbsp;– <strong>C. Sells</strong> (động từ chia ngôi thứ ba số ít, không làm chủ ngữ được)<br>&nbsp;&nbsp;– <strong>D. Selling</strong> (danh động từ nếu làm chủ ngữ sẽ đi với động từ số ít <em>is</em>, không đi với <em>are</em>).<br><strong>Dịch câu:</strong> <em>Mọi giao dịch bán mỹ phẩm đều là giao dịch cuối cùng, và tiền hoàn lại sẽ không được cấp trong bất kỳ trường hợp nào.</em>"
      },
      {
        "question": "If you have already submitted your response, no ______ action is required.",
        "options": {
          "A": "bright",
          "B": "further",
          "C": "previous",
          "D": "average"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. further</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề điều kiện nói rằng nếu bạn đã gửi phản hồi rồi thì không cần thêm hành động nào nữa (<em>no ______ action is required</em>).<br>• <strong>Lý do chọn:</strong> Tính từ <em>further</em> (thêm nữa, bổ sung) tạo thành cụm cố định rất phổ biến trong tiếng Anh thương mại: <em>no further action is required</em> (không cần thực hiện thêm hành động nào).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. bright</strong> (sáng sủa, thông minh, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. previous</strong> (trước đó, mâu thuẫn ngữ cảnh vì đã gửi rồi thì nói về hành động tiếp theo)<br>&nbsp;&nbsp;– <strong>D. average</strong> (trung bình, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Nếu bạn đã gửi phản hồi rồi thì không cần thực hiện thêm hành động nào nữa.</em>"
      },
      {
        "question": "Ms. Sieglak stated that the app design was based on ______ own research.",
        "options": {
          "A": "she",
          "B": "hers",
          "C": "her",
          "D": "herself"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. her</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống có tính từ nhấn mạnh <em>own</em> và danh từ <em>research</em> (nghiên cứu).<br>• <strong>Lý do chọn:</strong> Trước <em>own + danh từ</em> luôn cần một tính từ sở hữu để bổ nghĩa. <em>her</em> (của cô ấy) kết hợp thành <em>her own research</em> (nghiên cứu của riêng cô ấy).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. she</strong> (đại từ nhân xưng chủ ngữ, không đứng trước <em>own + danh từ</em>)<br>&nbsp;&nbsp;– <strong>B. hers</strong> (đại từ sở hữu, đứng độc lập chứ không đứng trước danh từ)<br>&nbsp;&nbsp;– <strong>D. herself</strong> (đại từ phản thân, không dùng trong cấu trúc <em>own + danh từ</em>).<br><strong>Dịch câu:</strong> <em>Cô Sieglak tuyên bố rằng thiết kế ứng dụng dựa trên nghiên cứu của riêng cô ấy.</em>"
      },
      {
        "question": "______ the organization has doubled its outreach efforts, it has yet to see an increase in new clients.",
        "options": {
          "A": "Until",
          "B": "Because",
          "C": "Although",
          "D": "Therefore"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Although</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu gồm hai mệnh đề mang ý nghĩa tương phản: vế 1 cho biết tổ chức đã tăng gấp đôi nỗ lực tiếp cận, còn vế 2 (<em>has yet to see an increase</em>) lại cho biết vẫn chưa thấy lượng khách hàng mới tăng.<br>• <strong>Lý do chọn:</strong> Liên từ chỉ sự nhượng bộ <em>Although</em> (mặc dù) kết nối hai mệnh đề trái ngược nhau hoàn toàn phù hợp về ngữ pháp và ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Until</strong> (cho đến khi, chỉ thời gian, sai quan hệ ý nghĩa)<br>&nbsp;&nbsp;– <strong>B. Because</strong> (bởi vì, chỉ nguyên nhân – kết quả, sai vì hai vế đối lập)<br>&nbsp;&nbsp;– <strong>D. Therefore</strong> (do đó, trạng từ liên kết chứ không phải liên từ nối hai mệnh đề với dấu phẩy).<br><strong>Dịch câu:</strong> <em>Mặc dù tổ chức đã tăng gấp đôi nỗ lực tiếp cận, họ vẫn chưa thấy sự gia tăng số lượng khách hàng mới.</em>"
      },
      {
        "question": "Starting on October 8, ______ board of education meetings will be streamed live on the school district's Web site.",
        "options": {
          "A": "all",
          "B": "so",
          "C": "that",
          "D": "to"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. all</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm danh từ đếm được số nhiều <em>board of education meetings</em> (các cuộc họp hội đồng giáo dục) làm chủ ngữ cho động từ <em>will be streamed</em>.<br>• <strong>Lý do chọn:</strong> Từ hạn định <em>all</em> (tất cả) đi trực tiếp trước danh từ đếm được số nhiều để chỉ toàn bộ các cuộc họp hội đồng giáo dục.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. so</strong> (liên từ/trạng từ, không làm từ hạn định đứng trước cụm danh từ)<br>&nbsp;&nbsp;– <strong>C. that</strong> (chỉ đi với danh từ số ít hoặc không đếm được, không đi với danh từ số nhiều <em>meetings</em>)<br>&nbsp;&nbsp;– <strong>D. to</strong> (giới từ/tiểu từ, không phù hợp đứng trước chủ ngữ của câu).<br><strong>Dịch câu:</strong> <em>Bắt đầu từ ngày 8 tháng 10, tất cả các cuộc họp của hội đồng giáo dục sẽ được phát trực tiếp trên trang web của khu học chánh.</em>"
      },
      {
        "question": "The hairstylists at Urbanite Salon have ______ experience working with a variety of hair products.",
        "options": {
          "A": "considers",
          "B": "considerable",
          "C": "considerate",
          "D": "considering"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. considerable</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ không đếm được <em>experience</em> (kinh nghiệm) sau động từ <em>have</em>, nên cần một tính từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Tính từ <em>considerable</em> mang nghĩa \"đáng kể, nhiều\" rất hay đi với danh từ <em>experience</em> để diễn tả kinh nghiệm dày dặn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. considers</strong> (động từ chia số ít, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. considerate</strong> (tính từ nhưng mang nghĩa \"ân cần, chu đáo\", không dùng để mô tả lượng kinh nghiệm)<br>&nbsp;&nbsp;– <strong>D. considering</strong> (động từ dạng V-ing hoặc giới từ, không phù hợp làm tính từ mô tả mức độ kinh nghiệm).<br><strong>Dịch câu:</strong> <em>Các nhà tạo mẫu tóc tại Urbanite Salon có kinh nghiệm đáng kể trong việc sử dụng nhiều loại sản phẩm chăm sóc tóc khác nhau.</em>"
      },
      {
        "question": "Both candidates are ______ suitable for the assistant manager position.",
        "options": {
          "A": "permanently",
          "B": "promptly",
          "C": "equally",
          "D": "gradually"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. equally</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <em>Both candidates</em> (cả hai ứng viên), đứng giữa động từ <em>are</em> và tính từ <em>suitable</em> (phù hợp) cần một trạng từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Trạng từ <em>equally</em> (ngang nhau, như nhau) phù hợp nhất với chủ ngữ <em>Both candidates</em>: cả hai ứng viên đều phù hợp ngang nhau cho vị trí trợ lý quản lý.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. permanently</strong> (vĩnh viễn, lâu dài, không hợp khi so sánh hai ứng viên với <em>suitable</em>)<br>&nbsp;&nbsp;– <strong>B. promptly</strong> (nhanh chóng, kịp thời, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. gradually</strong> (dần dần, sai ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Cả hai ứng viên đều phù hợp ngang nhau cho vị trí trợ lý quản lý.</em>"
      },
      {
        "question": "With the acquisition of Bloom Circuit, Wellstrom Hardware has ______ expanded its offerings and services.",
        "options": {
          "A": "greater",
          "B": "greatness",
          "C": "great",
          "D": "greatly"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. greatly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa trợ động từ <em>has</em> và động từ chính ở dạng V3/ed <em>expanded</em> trong thì hiện tại hoàn thành.<br>• <strong>Lý do chọn:</strong> Vị trí giữa <em>has</em> và <em>expanded</em> cần một trạng từ để bổ nghĩa cho động từ <em>expanded</em> (mở rộng). Trạng từ <em>greatly</em> (rất nhiều, đáng kể) là đáp án đúng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. greater</strong> (tính từ/trạng từ so sánh hơn, không dùng bổ nghĩa trực tiếp cho động từ ở vị trí này)<br>&nbsp;&nbsp;– <strong>B. greatness</strong> (danh từ, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. great</strong> (tính từ, không bổ nghĩa cho động từ <em>expanded</em>).<br><strong>Dịch câu:</strong> <em>Với việc mua lại Bloom Circuit, Wellstrom Hardware đã mở rộng đáng kể các sản phẩm và dịch vụ của mình.</em>"
      },
      {
        "question": "Please note that file names should not ______ capital letters or spaces.",
        "options": {
          "A": "differ",
          "B": "contain",
          "C": "match",
          "D": "pick"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. contain</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau động từ khiếm khuyết phủ định <em>should not</em> cần một động từ nguyên mẫu V0 tác động lên tân ngữ <em>capital letters or spaces</em> (chữ viết hoa hoặc khoảng trắng).<br>• <strong>Lý do chọn:</strong> Động từ <em>contain</em> (chứa, bao gồm) hợp nghĩa nhất: tên tệp không nên chứa chữ in hoa hoặc khoảng trắng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. differ</strong> (khác biệt — là nội động từ, không đi trực tiếp với tân ngữ)<br>&nbsp;&nbsp;– <strong>C. match</strong> (khớp với, phù hợp với, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. pick</strong> (chọn, nhặt, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Xin lưu ý rằng tên tệp không nên chứa chữ cái viết hoa hoặc dấu cách.</em>"
      },
      {
        "question": "The Sun-Tech ceiling fan has received more than 15,000 five-star reviews from ______ customers.",
        "options": {
          "A": "satisfied",
          "B": "checked",
          "C": "adjusted",
          "D": "allowed"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. satisfied</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sản phẩm nhận được hơn 15.000 đánh giá năm sao (<em>five-star reviews</em>) từ nhóm khách hàng nào đó (<em>______ customers</em>).<br>• <strong>Lý do chọn:</strong> Tính từ phân từ <em>satisfied</em> (hài lòng) tạo thành cụm quen thuộc <em>satisfied customers</em> (những khách hàng hài lòng), hoàn toàn khớp với ngữ cảnh nhận đánh giá 5 sao.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. checked</strong> (được kiểm tra, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. adjusted</strong> (được điều chỉnh, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. allowed</strong> (được cho phép, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Quạt trần Sun-Tech đã nhận được hơn 15.000 lượt đánh giá năm sao từ những khách hàng hài lòng.</em>"
      },
      {
        "question": "Please ______ the Returns section of our Web site if you are unhappy with any part of your order.",
        "options": {
          "A": "visit",
          "B": "visits",
          "C": "visited",
          "D": "visiting"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. visit</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu mệnh lệnh lịch sự bắt đầu bằng từ <em>Please</em> đứng đầu mệnh đề chính.<br>• <strong>Lý do chọn:</strong> Sau <em>Please</em> trong câu mệnh lệnh luôn dùng động từ nguyên mẫu V0. Do đó <em>visit</em> (truy cập/ghé thăm) là lựa chọn chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. visits</strong> (động từ chia ngôi thứ ba số ít, sai dạng trong câu mệnh lệnh)<br>&nbsp;&nbsp;– <strong>C. visited</strong> (động từ chia V2/ed hoặc V3/ed, sai cấu trúc câu mệnh lệnh)<br>&nbsp;&nbsp;– <strong>D. visiting</strong> (dạng V-ing, không dùng trực tiếp sau <em>Please</em> làm động từ chính).<br><strong>Dịch câu:</strong> <em>Vui lòng truy cập mục Trả hàng trên trang web của chúng tôi nếu bạn không hài lòng với bất kỳ phần nào trong đơn hàng của mình.</em>"
      },
      {
        "question": "Ito Auto Group is offering excellent ______ on pre-owned vehicles this month.",
        "options": {
          "A": "trips",
          "B": "reasons",
          "C": "customs",
          "D": "deals"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. deals</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau cụm <em>is offering excellent</em> cần một danh từ chỉ thứ mà đại lý ô tô cung cấp liên quan đến <em>pre-owned vehicles</em> (xe đã qua sử dụng) trong tháng này.<br>• <strong>Lý do chọn:</strong> Danh từ <em>deals</em> (ưu đãi, mức giá hời) đi cùng giới từ <em>on</em> (<em>excellent deals on...</em>) mang nghĩa đưa ra các ưu đãi hấp dẫn cho xe đã qua sử dụng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. trips</strong> (chuyến đi, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. reasons</strong> (lý do, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. customs</strong> (phong tục, hải quan, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Ito Auto Group đang đưa ra nhiều ưu đãi tuyệt vời cho các loại xe đã qua sử dụng trong tháng này.</em>"
      },
      {
        "question": "Product prices are influenced ______ such factors as consumer demand and retail competition.",
        "options": {
          "A": "by",
          "B": "under",
          "C": "those",
          "D": "nearly"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. by</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ chia ở thể bị động <em>are influenced</em> (bị tác động/ảnh hưởng), phía sau nêu tác nhân <em>such factors as...</em>.<br>• <strong>Lý do chọn:</strong> Trong câu bị động, giới từ <em>by</em> đứng trước tác nhân gây ra hành động (<em>be influenced by something</em>: bị ảnh hưởng bởi cái gì).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. under</strong> (dưới, không đi theo cấu trúc bị động chỉ tác nhân của <em>influence</em>)<br>&nbsp;&nbsp;– <strong>C. those</strong> (từ hạn định/đại từ chỉ định, không có giới từ nối sau <em>are influenced</em>)<br>&nbsp;&nbsp;– <strong>D. nearly</strong> (trạng từ nghĩa là \"gần như\", sai ngữ pháp vì thiếu giới từ nối với cụm danh từ).<br><strong>Dịch câu:</strong> <em>Giá sản phẩm chịu ảnh hưởng bởi các yếu tố như nhu cầu của người tiêu dùng và sự cạnh tranh bán lẻ.</em>"
      },
      {
        "question": "Monmouth Enterprises will be ______ prefabricated houses online starting on April 1.",
        "options": {
          "A": "predicting",
          "B": "passing",
          "C": "retaining",
          "D": "marketing"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. marketing</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Thì tương lai tiếp diễn <em>will be + V-ing</em>, tân ngữ là <em>prefabricated houses online</em> (nhà lắp ghép trực tuyến).<br>• <strong>Lý do chọn:</strong> Động từ <em>market</em> (tiếp thị, rao bán) ở dạng V-ing <em>marketing</em> hợp nghĩa nhất: doanh nghiệp sẽ bắt đầu tiếp thị/bán nhà lắp ghép trực tuyến từ ngày 1 tháng 4.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. predicting</strong> (dự đoán, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. passing</strong> (vượt qua, thông qua, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. retaining</strong> (giữ lại, duy trì, sai ngữ cảnh bán hàng trực tuyến).<br><strong>Dịch câu:</strong> <em>Monmouth Enterprises sẽ tiếp thị các ngôi nhà lắp ghép trực tuyến bắt đầu từ ngày 1 tháng 4.</em>"
      },
      {
        "question": "All employees should familiarize ______ with the company's policies and procedures.",
        "options": {
          "A": "their",
          "B": "them",
          "C": "theirs",
          "D": "themselves"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. themselves</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <em>All employees</em> (tất cả nhân viên), động từ là <em>familiarize</em>, theo sau là giới từ <em>with</em>.<br>• <strong>Lý do chọn:</strong> Cụm cố định <em>familiarize oneself with something</em> (làm quen với cái gì) đòi hỏi đại từ phản thân tương ứng với chủ ngữ số nhiều <em>All employees</em> là <em>themselves</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. their</strong> (tính từ sở hữu, phải có danh từ theo sau)<br>&nbsp;&nbsp;– <strong>B. them</strong> (đại từ tân ngữ, không dùng khi chủ thể tự làm quen cho chính mình)<br>&nbsp;&nbsp;– <strong>C. theirs</strong> (đại từ sở hữu, sai ngữ nghĩa và cấu trúc).<br><strong>Dịch câu:</strong> <em>Tất cả nhân viên nên tự tìm hiểu làm quen với các chính sách và quy trình của công ty.</em>"
      },
      {
        "question": "Custom furniture orders require a 50 percent deposit ______ the time of the order.",
        "options": {
          "A": "as",
          "B": "off",
          "C": "into",
          "D": "at"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. at</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm chỉ thời điểm <em>the time of the order</em> (thời điểm đặt hàng).<br>• <strong>Lý do chọn:</strong> Cụm giới từ cố định <em>at the time of...</em> mang nghĩa \"vào thời điểm...\" rất phổ biến trong hợp đồng và quy định thanh toán.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. as</strong> (với tư cách là/khi, không dùng trong cụm <em>______ the time of</em>)<br>&nbsp;&nbsp;– <strong>B. off</strong> (rời khỏi, giảm giá, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. into</strong> (vào trong, sai nghĩa chỉ thời điểm).<br><strong>Dịch câu:</strong> <em>Các đơn đặt hàng đồ nội thất theo yêu cầu cần đặt cọc 50 phần trăm vào thời điểm đặt hàng.</em>"
      },
      {
        "question": "We are planning a ______ for the Klemner Corporation's twentieth anniversary.",
        "options": {
          "A": "celebration",
          "B": "celebrated",
          "C": "celebrity",
          "D": "celebrate"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. celebration</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau mạo từ <em>a</em> và trước cụm giới từ <em>for the Klemner Corporation's twentieth anniversary</em> (cho lễ kỷ niệm 20 năm thành lập).<br>• <strong>Lý do chọn:</strong> Sau mạo từ <em>a</em> cần một danh từ đếm được số ít chỉ sự kiện. Danh từ <em>celebration</em> (buổi lễ kỷ niệm) hoàn toàn phù hợp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. celebrated</strong> (động từ V2/ed hoặc tính từ mang nghĩa \"nổi tiếng\", thiếu danh từ chính sau <em>a</em>)<br>&nbsp;&nbsp;– <strong>C. celebrity</strong> (danh từ chỉ \"người nổi tiếng\", sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. celebrate</strong> (động từ nguyên mẫu V0, sai từ loại).<br><strong>Dịch câu:</strong> <em>Chúng tôi đang lên kế hoạch cho một buổi lễ kỷ niệm nhân dịp 20 năm thành lập Tập đoàn Klemner.</em>"
      },
      {
        "question": "Though she lacks political experience, Ms. Diaz has been ______ impressive in her first term as mayor.",
        "options": {
          "A": "quite",
          "B": "soon",
          "C": "ever",
          "D": "next"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. quite</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước tính từ <em>impressive</em> (ấn tượng) để bổ nghĩa cho mức độ của tính từ này.<br>• <strong>Lý do chọn:</strong> Trạng từ chỉ mức độ <em>quite</em> (khá, rất) đứng trước tính từ <em>impressive</em> (<em>quite impressive</em>: khá ấn tượng), khớp với ngữ cảnh khen ngợi nhiệm kỳ đầu của bà Diaz.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. soon</strong> (sớm, trạng từ chỉ thời gian, không bổ nghĩa cho tính từ <em>impressive</em>)<br>&nbsp;&nbsp;– <strong>C. ever</strong> (từng, không dùng đứng trước tính từ trong câu khẳng định thông thường)<br>&nbsp;&nbsp;– <strong>D. next</strong> (tiếp theo, sai nghĩa và từ loại).<br><strong>Dịch câu:</strong> <em>Mặc dù thiếu kinh nghiệm chính trị, bà Diaz đã thể hiện khá ấn tượng trong nhiệm kỳ đầu tiên trên cương vị thị trưởng.</em>"
      },
      {
        "question": "The university library usually acquires ______ copies of best-selling books to meet students' demand.",
        "options": {
          "A": "multiply",
          "B": "multiple",
          "C": "multiples",
          "D": "multiplicity"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. multiple</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa ngoại động từ <em>acquires</em> và danh từ số nhiều <em>copies</em> (bản sao/cuốn sách), nên cần một tính từ bổ nghĩa cho <em>copies</em>.<br>• <strong>Lý do chọn:</strong> Tính từ <em>multiple</em> (nhiều) bổ nghĩa trực tiếp cho danh từ số nhiều <em>copies</em> (<em>multiple copies</em>: nhiều bản sao).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. multiply</strong> (động từ nguyên mẫu V0 nghĩa là \"nhân lên\", sai từ loại)<br>&nbsp;&nbsp;– <strong>C. multiples</strong> (danh từ số nhiều nghĩa là \"bội số\", không dùng để bổ nghĩa trước danh từ <em>copies</em>)<br>&nbsp;&nbsp;– <strong>D. multiplicity</strong> (danh từ nghĩa là \"sự đa dạng/số lượng lớn\", sai từ loại).<br><strong>Dịch câu:</strong> <em>Thư viện trường đại học thường mua nhiều bản của những cuốn sách bán chạy nhất để đáp ứng nhu cầu của sinh viên.</em>"
      },
      {
        "question": "This year's conference tote bags were ______ donated by Etani Designs.",
        "options": {
          "A": "generous",
          "B": "generosity",
          "C": "generously",
          "D": "generosities"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. generously</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa động từ <em>to be</em> (<em>were</em>) và động từ V3/ed (<em>donated</em>) trong cấu trúc câu bị động.<br>• <strong>Lý do chọn:</strong> Cần một trạng từ để bổ nghĩa cho động từ <em>donated</em> (quyên góp/tài trợ). Trạng từ <em>generously</em> (một cách hào phóng) diễn tả việc tài trợ rất hào phóng từ Etani Designs.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. generous</strong> (tính từ, không bổ nghĩa cho động từ bị động <em>were donated</em>)<br>&nbsp;&nbsp;– <strong>B. generosity</strong> (danh từ số ít, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. generosities</strong> (danh từ số nhiều, sai từ loại).<br><strong>Dịch câu:</strong> <em>Những chiếc túi vải cho hội nghị năm nay đã được Etani Designs hào phóng tài trợ.</em>"
      },
      {
        "question": "We will be holding a ______ on Friday to honor the 30-year engineering career of Mr. Kuan.",
        "options": {
          "A": "record",
          "B": "share",
          "C": "reception",
          "D": "place"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. reception</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước có cụm <em>will be holding a ______</em> (sẽ tổ chức một...) và phía sau chỉ mục đích <em>to honor the 30-year engineering career</em> (để tôn vinh sự nghiệp kỹ thuật 30 năm).<br>• <strong>Lý do chọn:</strong> Danh từ <em>reception</em> (buổi tiệc chiêu đãi/lễ đón tiếp) đi với động từ <em>hold</em> (tổ chức) hoàn toàn phù hợp để tôn vinh sự nghiệp của ông Kuan.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. record</strong> (hồ sơ, kỷ lục, không đi với động từ <em>hold</em> theo nghĩa tổ chức sự kiện)<br>&nbsp;&nbsp;– <strong>B. share</strong> (phần chia, cổ phần, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. place</strong> (địa điểm, không dùng \"hold a place\" để tôn vinh ai đó).<br><strong>Dịch câu:</strong> <em>Chúng tôi sẽ tổ chức một buổi tiệc chiêu đãi vào thứ Sáu để tôn vinh sự nghiệp kỹ thuật 30 năm của ông Kuan.</em>"
      },
      {
        "question": "Groove Background creates soothing playlists of instrumental music, ______ classical and jazz.",
        "options": {
          "A": "instead",
          "B": "including",
          "C": "in addition",
          "D": "indeed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. including</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau dấu phẩy là hai thể loại cụ thể <em>classical and jazz</em> dùng để liệt kê ví dụ cho <em>instrumental music</em> (nhạc không lời).<br>• <strong>Lý do chọn:</strong> Giới từ <em>including</em> (bao gồm) đứng trước danh sách liệt kê để bổ sung ví dụ cho cụm danh từ đứng trước.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. instead</strong> (trạng từ mang nghĩa \"thay vào đó\", không nối trực tiếp với cụm danh từ; phải có <em>of</em> nếu là giới từ)<br>&nbsp;&nbsp;– <strong>C. in addition</strong> (thiếu giới từ <em>to</em> để đứng trước cụm danh từ)<br>&nbsp;&nbsp;– <strong>D. indeed</strong> (trạng từ nhấn mạnh nghĩa là \"thực vậy\", không dùng để liệt kê).<br><strong>Dịch câu:</strong> <em>Groove Background tạo ra các danh sách phát nhạc không lời êm dịu, bao gồm nhạc cổ điển và nhạc jazz.</em>"
      },
      {
        "question": "Members of the finance department ______ to Mr. Chua's lecture on risk avoidance.",
        "options": {
          "A": "to be invited",
          "B": "inviting",
          "C": "invite",
          "D": "are invited"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. are invited</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu có chủ ngữ số nhiều <em>Members of the finance department</em> (các thành viên phòng tài chính) nhưng chưa có động từ chính chia thì; phía sau là <em>to Mr. Chua's lecture</em>.<br>• <strong>Lý do chọn:</strong> Cần một động từ chính chia thì hòa hợp với chủ ngữ số nhiều và mang nghĩa bị động (được mời đến bài giảng). Cụm <em>are invited</em> (được mời) đáp ứng đúng cả ngữ pháp lẫn ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. to be invited</strong> (động từ nguyên mẫu có <em>to</em>, không làm động từ chính chia thì cho câu)<br>&nbsp;&nbsp;– <strong>B. inviting</strong> (dạng V-ing, thiếu trợ động từ nên không làm động từ chính được)<br>&nbsp;&nbsp;– <strong>C. invite</strong> (thể chủ động thiếu tân ngữ chỉ người được mời sau <em>invite</em>).<br><strong>Dịch câu:</strong> <em>Các thành viên của phòng tài chính được mời tham dự bài giảng của ông Chua về việc phòng tránh rủi ro.</em>"
      },
      {
        "question": "The board of trustees debated for hours ______ the revised hiring policies.",
        "options": {
          "A": "during",
          "B": "above",
          "C": "over",
          "D": "across"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. over</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ <em>debated</em> (tranh luận), theo sau cụm trạng từ <em>for hours</em> và chủ đề tranh luận <em>the revised hiring policies</em>.<br>• <strong>Lý do chọn:</strong> Động từ <em>debate</em> thường đi với giới từ <em>over</em> (<em>debate over something</em>: tranh luận về vấn đề gì).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. during</strong> (trong suốt khoảng thời gian, không đi trước danh từ chỉ chủ đề tranh luận)<br>&nbsp;&nbsp;– <strong>B. above</strong> (ở phía trên, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. across</strong> (băng qua, khắp, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Hội đồng quản trị đã tranh luận hàng giờ về các chính sách tuyển dụng được sửa đổi.</em>"
      },
      {
        "question": "The participants closely ______ the fitness instructor's movements tend to learn the proper technique more quickly.",
        "options": {
          "A": "imitate",
          "B": "imitations",
          "C": "imitative",
          "D": "imitating"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. imitating</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đã có động từ chính chia thì là <em>tend</em> (có xu hướng). Cụm đứng trước <em>tend</em> là chủ ngữ mở rộng <em>The participants closely ______ the fitness instructor's movements</em>.<br>• <strong>Lý do chọn:</strong> Đây là dạng rút gọn mệnh đề quan hệ mang nghĩa chủ động (đầy đủ là <em>who closely imitate...</em>). Vì người tham gia chủ động thực hiện hành động bắt chước động tác nên ta dùng hiện tại phân từ V-ing <em>imitating</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. imitate</strong> (động từ nguyên mẫu chia thì, nếu chọn sẽ khiến câu có hai động từ chính không liên kết)<br>&nbsp;&nbsp;– <strong>B. imitations</strong> (danh từ số nhiều, không thể có tân ngữ <em>the fitness instructor's movements</em> đi thẳng phía sau)<br>&nbsp;&nbsp;– <strong>C. imitative</strong> (tính từ mang nghĩa \"bắt chước\", phải có giới từ <em>of</em> nếu đi với tân ngữ).<br><strong>Dịch câu:</strong> <em>Những người tham gia bắt chước sát sao các động tác của huấn luyện viên thể dục có xu hướng học kỹ thuật đúng nhanh hơn.</em>"
      }
    ]
  },
  {
    "id": 10,
    "title": "ETS 2024 - TEST 06",
    "questions": [
      {
        "question": "The new policy allows employees to set ______ own working hours under certain conditions.",
        "options": {
          "A": "they",
          "B": "their",
          "C": "theirs",
          "D": "themselves"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. their</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống có <em>own working hours</em> (giờ làm việc riêng), thay thế cho danh từ số nhiều <em>employees</em> (nhân viên).<br>• <strong>Lý do chọn:</strong> Trước <em>own + danh từ</em> cần một tính từ sở hữu. Vì <em>employees</em> là số nhiều nên tính từ sở hữu tương ứng là <em>their</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. they</strong> (đại từ nhân xưng chủ ngữ, không đứng trước <em>own + danh từ</em>)<br>&nbsp;&nbsp;– <strong>C. theirs</strong> (đại từ sở hữu, không đứng trước danh từ)<br>&nbsp;&nbsp;– <strong>D. themselves</strong> (đại từ phản thân, không dùng trước <em>own + danh từ</em>).<br><strong>Dịch câu:</strong> <em>Chính sách mới cho phép nhân viên tự sắp xếp giờ làm việc của riêng họ trong những điều kiện nhất định.</em>"
      },
      {
        "question": "Based on last year's data, Paik Company increased its sales projections ______ the current year.",
        "options": {
          "A": "when",
          "B": "for",
          "C": "if",
          "D": "or"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. for</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm danh từ chỉ khoảng thời gian/mục tiêu áp dụng <em>the current year</em> (năm hiện tại), không phải một mệnh đề có động từ chia thì.<br>• <strong>Lý do chọn:</strong> Cần một giới từ nối danh từ <em>sales projections</em> với <em>the current year</em>. Giới từ <em>for</em> (cho) diễn tả dự báo doanh số cho năm hiện tại.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. when</strong> (liên từ chỉ thời gian, cần mệnh đề hoặc rút gọn hợp lý theo sau)<br>&nbsp;&nbsp;– <strong>C. if</strong> (liên từ điều kiện, cần mệnh đề theo sau)<br>&nbsp;&nbsp;– <strong>D. or</strong> (liên từ đẳng lập, không nối danh từ với mục tiêu thời gian như vậy).<br><strong>Dịch câu:</strong> <em>Dựa trên dữ liệu năm ngoái, Công ty Paik đã tăng mức dự báo doanh số cho năm hiện tại.</em>"
      },
      {
        "question": "Harbison's Department Store interviews applicants ______ standard business hours.",
        "options": {
          "A": "among",
          "B": "beside",
          "C": "during",
          "D": "onto"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. during</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm danh từ chỉ khoảng thời gian <em>standard business hours</em> (giờ làm việc tiêu chuẩn).<br>• <strong>Lý do chọn:</strong> Giới từ <em>during</em> (trong suốt, trong khoảng thời gian) đi với cụm danh từ chỉ thời gian để diễn tả hoạt động phỏng vấn diễn ra trong giờ làm việc.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. among</strong> (trong số, giữa từ ba đối tượng trở lên, sai nghĩa thời gian)<br>&nbsp;&nbsp;– <strong>B. beside</strong> (bên cạnh, chỉ vị trí, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. onto</strong> (lên trên, chỉ hướng chuyển động, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Cửa hàng bách hóa Harbison phỏng vấn ứng viên trong giờ làm việc tiêu chuẩn.</em>"
      },
      {
        "question": "Takealong Industries' commercial propane heaters deliver more warmth to ______ areas.",
        "options": {
          "A": "wideness",
          "B": "widen",
          "C": "wider",
          "D": "widely"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. wider</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng trước danh từ số nhiều <em>areas</em> (các khu vực) sau giới từ <em>to</em>, nên cần một tính từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Tính từ so sánh hơn <em>wider</em> (rộng hơn) bổ nghĩa cho danh từ <em>areas</em> và tương ứng với ý <em>more warmth</em> (nhiều hơi ấm hơn) ở phía trước.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. wideness</strong> (danh từ, sai từ loại)<br>&nbsp;&nbsp;– <strong>B. widen</strong> (động từ nguyên mẫu V0, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. widely</strong> (trạng từ, không bổ nghĩa trực tiếp cho danh từ <em>areas</em>).<br><strong>Dịch câu:</strong> <em>Máy sưởi khí propan thương mại của Takealong Industries tỏa nhiều hơi ấm hơn tới những khu vực rộng lớn hơn.</em>"
      },
      {
        "question": "By switching to new project-management software, the editorial team has ______ improved its publication processes.",
        "options": {
          "A": "great",
          "B": "greatly",
          "C": "greater",
          "D": "greatest"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. greatly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa trợ động từ <em>has</em> và động từ V3/ed <em>improved</em> trong thì hiện tại hoàn thành.<br>• <strong>Lý do chọn:</strong> Cần một trạng từ bổ nghĩa cho động từ <em>improved</em> (cải thiện). Trạng từ <em>greatly</em> (đáng kể, rất nhiều) là phương án phù hợp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. great</strong> (tính từ, không bổ nghĩa cho động từ <em>improved</em>)<br>&nbsp;&nbsp;– <strong>C. greater</strong> (tính từ so sánh hơn, sai chức năng bổ nghĩa động từ)<br>&nbsp;&nbsp;– <strong>D. greatest</strong> (tính từ so sánh nhất, sai từ loại).<br><strong>Dịch câu:</strong> <em>Bằng cách chuyển sang phần mềm quản lý dự án mới, đội ngũ biên tập đã cải thiện đáng kể các quy trình xuất bản của mình.</em>"
      },
      {
        "question": "The search committee ______ three candidates for the chief executive position.",
        "options": {
          "A": "nominating",
          "B": "nomination",
          "C": "has nominated",
          "D": "has been nominated"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. has nominated</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là danh từ tập hợp số ít <em>The search committee</em> (ủy ban tìm kiếm nhân sự), phía sau là tân ngữ trực tiếp <em>three candidates</em> (ba ứng viên), câu đang thiếu động từ chính chia thì.<br>• <strong>Lý do chọn:</strong> Vì phía sau có tân ngữ <em>three candidates</em> nên động từ phải chia ở thể chủ động: ủy ban đã đề cử ba ứng viên. Thì hiện tại hoàn thành <em>has nominated</em> hòa hợp với chủ ngữ số ít và đúng thể chủ động.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. nominating</strong> (dạng V-ing thiếu trợ động từ, không làm động từ chính chia thì)<br>&nbsp;&nbsp;– <strong>B. nomination</strong> (danh từ, câu bị thiếu động từ chính)<br>&nbsp;&nbsp;– <strong>D. has been nominated</strong> (thể bị động, sai vì ủy ban là chủ thể đề cử ba ứng viên chứ không phải bị đề cử).<br><strong>Dịch câu:</strong> <em>Ủy ban tìm kiếm nhân sự đã đề cử ba ứng viên cho vị trí giám đốc điều hành.</em>"
      },
      {
        "question": "______ a two-month delay, new carpeting was installed in the east conference room.",
        "options": {
          "A": "Additionally",
          "B": "Although",
          "C": "After",
          "D": "Furthermore"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. After</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là một cụm danh từ <em>a two-month delay</em> (sự trì hoãn hai tháng), đứng trước dấu phẩy ngăn cách với mệnh đề chính.<br>• <strong>Lý do chọn:</strong> Cần một giới từ đứng trước cụm danh từ <em>a two-month delay</em>. Giới từ <em>After</em> (sau) diễn tả trình tự thời gian hợp lý: sau hai tháng trì hoãn, thảm mới đã được lắp đặt.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Additionally</strong> (trạng từ nối câu nghĩa là \"ngoài ra\", không đứng trực tiếp trước cụm danh từ để tạo cụm trạng ngữ)<br>&nbsp;&nbsp;– <strong>B. Although</strong> (liên từ chỉ đi với mệnh đề, không đi trực tiếp với cụm danh từ)<br>&nbsp;&nbsp;– <strong>D. Furthermore</strong> (trạng từ nối câu nghĩa là \"hơn nữa\", sai cấu trúc).<br><strong>Dịch câu:</strong> <em>Sau hai tháng trì hoãn, thảm mới đã được lắp đặt trong phòng hội nghị phía đông.</em>"
      },
      {
        "question": "To boost ______, the Makeup Artist Academy is offering a free starter kit to new students.",
        "options": {
          "A": "enroll",
          "B": "enrolled",
          "C": "enrolling",
          "D": "enrollment"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. enrollment</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau ngoại động từ <em>boost</em> (thúc đẩy, gia tăng) và trước dấu phẩy, đóng vai trò là tân ngữ của động từ <em>boost</em>.<br>• <strong>Lý do chọn:</strong> Cần một danh từ làm tân ngữ cho <em>boost</em>. Danh từ <em>enrollment</em> (số lượng đăng ký nhập học) rất hợp nghĩa khi học viện tặng bộ dụng cụ khởi đầu cho học viên mới.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. enroll</strong> (động từ nguyên mẫu V0, không làm tân ngữ sau <em>boost</em>)<br>&nbsp;&nbsp;– <strong>B. enrolled</strong> (động từ V2/ed hoặc V3/ed, sai từ loại)<br>&nbsp;&nbsp;– <strong>C. enrolling</strong> (không dùng thay thế cho danh từ trừu tượng chuyên dụng <em>enrollment</em> sau <em>boost</em>).<br><strong>Dịch câu:</strong> <em>Để tăng số lượng đăng ký nhập học, Học viện Trang điểm đang tặng một bộ dụng cụ khởi đầu miễn phí cho các học viên mới.</em>"
      },
      {
        "question": "Because Lectula Furniture Company ______ its delivery times, we were able to set a firm opening date for the new hotel.",
        "options": {
          "A": "guarantees",
          "B": "advises",
          "C": "requires",
          "D": "delays"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. guarantees</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề nguyên nhân (<em>Because...</em>) giải thích lý do tại sao chúng ta có thể ấn định chắc chắn ngày khai trương (<em>set a firm opening date</em>) cho khách sạn mới.<br>• <strong>Lý do chọn:</strong> Động từ <em>guarantees</em> (đảm bảo, cam kết) phù hợp nhất về nghĩa: nhờ công ty nội thất cam kết thời gian giao hàng nên mới chốt được ngày khai trương cố định.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. advises</strong> (khuyên bảo, thông báo, không đủ chắc chắn để chốt ngày khai trương)<br>&nbsp;&nbsp;– <strong>C. requires</strong> (yêu cầu, đòi hỏi, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. delays</strong> (trì hoãn, trái ngược với việc chốt được ngày khai trương chắc chắn).<br><strong>Dịch câu:</strong> <em>Bởi vì Công ty Nội thất Lectula đảm bảo thời gian giao hàng nên chúng tôi đã có thể ấn định một ngày khai trương chắc chắn cho khách sạn mới.</em>"
      },
      {
        "question": "The computer technician was very ______ but was not able to solve my problem.",
        "options": {
          "A": "friendly",
          "B": "neutral",
          "C": "possible",
          "D": "frequent"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. friendly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống là một tính từ mô tả người kỹ thuật viên máy tính (<em>The computer technician was very ______</em>), nối bằng từ đối lập <em>but</em> với vế sau (<em>nhưng không thể giải quyết vấn đề của tôi</em>).<br>• <strong>Lý do chọn:</strong> Tính từ <em>friendly</em> (thân thiện) tạo nên sự tương phản tự nhiên: thái độ rất thân thiện nhưng lại không khắc phục được sự cố.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. neutral</strong> (trung lập, không hợp ngữ cảnh dịch vụ sửa chữa)<br>&nbsp;&nbsp;– <strong>C. possible</strong> (có thể, không dùng để mô tả tính cách/thái độ của con người)<br>&nbsp;&nbsp;– <strong>D. frequent</strong> (thường xuyên, không dùng với <em>very</em> để mô tả con người).<br><strong>Dịch câu:</strong> <em>Kỹ thuật viên máy tính rất thân thiện nhưng không thể giải quyết vấn đề của tôi.</em>"
      },
      {
        "question": "To make room for conference attendees, ______ visitors to the office building should use the rear parking area tomorrow.",
        "options": {
          "A": "regular",
          "B": "regularly",
          "C": "regularize",
          "D": "regularity"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. regular</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước danh từ số nhiều <em>visitors</em> (khách đến thăm) đóng vai trò bổ nghĩa cho danh từ này.<br>• <strong>Lý do chọn:</strong> Cần một tính từ đứng trước danh từ <em>visitors</em>. Tính từ <em>regular</em> (thường xuyên, thông thường) ghép thành <em>regular visitors</em> (khách vãng lai/khách đến thường lệ) để phân biệt với khách tham dự hội nghị (<em>conference attendees</em>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. regularly</strong> (trạng từ, không đứng trước bổ nghĩa cho danh từ <em>visitors</em>)<br>&nbsp;&nbsp;– <strong>C. regularize</strong> (động từ nguyên mẫu V0, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. regularity</strong> (danh từ, sai từ loại và nghĩa).<br><strong>Dịch câu:</strong> <em>Để nhường chỗ cho những người tham dự hội nghị, khách thông thường đến tòa nhà văn phòng nên sử dụng khu vực đỗ xe phía sau vào ngày mai.</em>"
      },
      {
        "question": "Employees must wear their security badge in a way that is ______ visible when in the building.",
        "options": {
          "A": "clearly",
          "B": "recently",
          "C": "evenly",
          "D": "secretly"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. clearly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước tính từ <em>visible</em> (có thể nhìn thấy) để bổ nghĩa cho tính từ này.<br>• <strong>Lý do chọn:</strong> Trạng từ <em>clearly</em> (một cách rõ ràng) kết hợp với <em>visible</em> tạo thành cụm từ tự nhiên <em>clearly visible</em> (dễ dàng nhìn thấy rõ ràng), phù hợp với quy định đeo thẻ an ninh.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. recently</strong> (gần đây, chỉ thời gian, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. evenly</strong> (đều đặn, ngang bằng, không đi với <em>visible</em>)<br>&nbsp;&nbsp;– <strong>D. secretly</strong> (một cách bí mật, trái ngược hoàn toàn với <em>visible</em>).<br><strong>Dịch câu:</strong> <em>Nhân viên phải đeo thẻ an ninh ở vị trí dễ nhìn thấy rõ ràng khi ở trong tòa nhà.</em>"
      },
      {
        "question": "Ms. Phon wanted to attend the gallery opening; ______, the inclement weather made that impossible.",
        "options": {
          "A": "therefore",
          "B": "following",
          "C": "however",
          "D": "for example"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. however</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước dấu chấm phẩy (;) là mong muốn tham dự lễ khai trương phòng trưng bày, sau chỗ trống là thực tế thời tiết khắc nghiệt khiến việc đó không thể thực hiện được.<br>• <strong>Lý do chọn:</strong> Cần một trạng từ liên kết mang nghĩa tương phản đặt giữa dấu chấm phẩy và dấu phẩy. Trạng từ <em>however</em> (tuy nhiên) nối hai mệnh đề trái ngược nhau hoàn toàn chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. therefore</strong> (do đó, chỉ kết quả thuận chiều, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. following</strong> (tiếp theo/sau khi, giới từ hoặc tính từ, không dùng làm trạng từ liên kết giữa hai mệnh đề như thế)<br>&nbsp;&nbsp;– <strong>D. for example</strong> (ví dụ như, không phù hợp với quan hệ tương phản).<br><strong>Dịch câu:</strong> <em>Cô Phon muốn tham dự lễ khai trương phòng trưng bày; tuy nhiên, thời tiết khắc nghiệt đã khiến điều đó trở nên bất khả thi.</em>"
      },
      {
        "question": "Giving leadership tasks to warehouse package handlers often ______ them to work more productively.",
        "options": {
          "A": "adopts",
          "B": "reinforces",
          "C": "motivates",
          "D": "attracts"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. motivates</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là cụm danh động từ <em>Giving leadership tasks to warehouse package handlers</em> (việc giao nhiệm vụ lãnh đạo cho nhân viên đóng gói), phía sau có cấu trúc <em>______ them to work more productively</em>.<br>• <strong>Lý do chọn:</strong> Động từ <em>motivate</em> đi với cấu trúc <em>motivate somebody to do something</em> (thúc đẩy, tạo động lực cho ai làm gì), rất khớp về cả cấu trúc lẫn ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. adopts</strong> (áp dụng, nhận nuôi, không đi với cấu trúc <em>somebody to V0</em>)<br>&nbsp;&nbsp;– <strong>B. reinforces</strong> (củng cố, tăng cường, không đi với <em>somebody to V0</em>)<br>&nbsp;&nbsp;– <strong>D. attracts</strong> (thu hút, sai nghĩa và không đi với <em>somebody to work</em> ở ngữ cảnh này).<br><strong>Dịch câu:</strong> <em>Việc giao các nhiệm vụ lãnh đạo cho nhân viên đóng gói trong kho thường tạo động lực để họ làm việc năng suất hơn.</em>"
      },
      {
        "question": "Kaybing Construction works ______ on large commercial projects in the Newfoundland area.",
        "options": {
          "A": "exclusively",
          "B": "exclusive",
          "C": "exclusivity",
          "D": "exclusives"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. exclusively</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau nội động từ <em>works</em> và trước cụm giới từ <em>on large commercial projects</em>.<br>• <strong>Lý do chọn:</strong> Cần một trạng từ để bổ nghĩa cho động từ <em>works</em> (làm việc). Trạng từ <em>exclusively</em> (chỉ riêng, chuyên biệt) diễn tả công ty chỉ tập trung làm các dự án thương mại lớn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. exclusive</strong> (tính từ, không bổ nghĩa cho động từ thường <em>works</em>)<br>&nbsp;&nbsp;– <strong>C. exclusivity</strong> (danh từ không đếm được, sai từ loại)<br>&nbsp;&nbsp;– <strong>D. exclusives</strong> (danh từ số nhiều, sai từ loại).<br><strong>Dịch câu:</strong> <em>Kaybing Construction chỉ chuyên thi công các dự án thương mại lớn tại khu vực Newfoundland.</em>"
      },
      {
        "question": "Carly Logan plans ______, so Alan Zill has volunteered to be the stamp club's next treasurer.",
        "options": {
          "A": "resigning",
          "B": "to resign",
          "C": "resigns",
          "D": "to have resigned"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. to resign</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước chỗ trống là động từ chia thì hiện tại đơn <em>plans</em> (dự định).<br>• <strong>Lý do chọn:</strong> Động từ <em>plan</em> luôn kết hợp với động từ nguyên mẫu có <em>to</em> (<em>plan to V0</em>: dự định làm gì). Vì hành động từ chức là dự định sắp tới nên dùng dạng đơn giản <em>to resign</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. resigning</strong> (dạng V-ing, sai cấu trúc sau động từ <em>plan</em>)<br>&nbsp;&nbsp;– <strong>C. resigns</strong> (động từ chia ngôi thứ ba số ít, không đứng sau <em>plans</em>)<br>&nbsp;&nbsp;– <strong>D. to have resigned</strong> (nguyên mẫu hoàn thành dùng cho việc đã xảy ra trước thời điểm hiện tại, sai thì vì đây là dự định tương lai).<br><strong>Dịch câu:</strong> <em>Carly Logan dự định từ chức, vì vậy Alan Zill đã tình nguyện làm thủ quỹ tiếp theo của câu lạc bộ sưu tầm tem.</em>"
      },
      {
        "question": "Although the housing market slowed ______ the summer months, sales began to pick up again in the autumn.",
        "options": {
          "A": "apart",
          "B": "even",
          "C": "only",
          "D": "over"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. over</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ <em>slowed</em> (chậm lại) theo sau bởi khoảng thời gian <em>the summer months</em> (những tháng mùa hè).<br>• <strong>Lý do chọn:</strong> Giới từ <em>over</em> khi đi với khoảng thời gian mang nghĩa \"trong suốt, trong khoảng thời gian\" (<em>over the summer months</em>), hoàn toàn phù hợp cả về ngữ pháp và nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. apart</strong> (tách rời, không làm giới từ chỉ thời gian trước <em>the summer months</em>)<br>&nbsp;&nbsp;– <strong>B. even</strong> (thậm chí, trạng từ nhấn mạnh, câu thiếu giới từ nối thời gian)<br>&nbsp;&nbsp;– <strong>C. only</strong> (chỉ, không phải giới từ chỉ khoảng thời gian).<br><strong>Dịch câu:</strong> <em>Mặc dù thị trường nhà ở chậm lại trong suốt những tháng mùa hè, doanh số đã bắt đầu tăng trở lại vào mùa thu.</em>"
      },
      {
        "question": "To remain fully functional, the exercise machines need to be cleaned ______.",
        "options": {
          "A": "rather",
          "B": "almost",
          "C": "routinely",
          "D": "openly"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. routinely</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng cuối câu sau cụm động từ bị động <em>need to be cleaned</em> (cần được vệ sinh), nên cần một trạng từ bổ nghĩa cho hành động vệ sinh máy tập.<br>• <strong>Lý do chọn:</strong> Trạng từ <em>routinely</em> (một cách thường xuyên, định kỳ) hợp nghĩa nhất: để duy trì hoạt động tốt, máy tập thể dục cần được vệ sinh định kỳ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. rather</strong> (khá là, trạng từ chỉ mức độ, không đứng cuối câu bổ nghĩa cho động từ <em>cleaned</em>)<br>&nbsp;&nbsp;– <strong>B. almost</strong> (hầu như, không đứng cuối câu bổ nghĩa cho <em>cleaned</em>)<br>&nbsp;&nbsp;– <strong>D. openly</strong> (một cách công khai/cởi mở, sai nghĩa).<br><strong>Dịch câu:</strong> <em>Để luôn hoạt động đầy đủ chức năng, các máy tập thể dục cần được vệ sinh định kỳ.</em>"
      },
      {
        "question": "The extended warranty is good for ten years or 100,000 miles, ______ comes first.",
        "options": {
          "A": "whoever",
          "B": "either",
          "C": "whichever",
          "D": "another"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. whichever</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước nêu hai điều kiện lựa chọn cho thời hạn bảo hành (<em>ten years or 100,000 miles</em>), theo sau là cụm cố định <em>______ comes first</em>.<br>• <strong>Lý do chọn:</strong> Đại từ quan hệ kết hợp <em>whichever</em> (bất cứ điều kiện nào trong số các lựa chọn đã nêu) tạo thành cụm chuẩn xác <em>whichever comes first</em> (tùy điều kiện nào đến trước).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. whoever</strong> (bất cứ ai, chỉ dùng cho người)<br>&nbsp;&nbsp;– <strong>B. either</strong> (một trong hai, không đóng vai trò đại từ quan hệ nối với động từ <em>comes</em> sau dấu phẩy)<br>&nbsp;&nbsp;– <strong>D. another</strong> (một cái khác, sai nghĩa và không nối mệnh đề sau dấu phẩy).<br><strong>Dịch câu:</strong> <em>Gói bảo hành mở rộng có hiệu lực trong mười năm hoặc 100.000 dặm, tùy điều kiện nào đến trước.</em>"
      },
      {
        "question": "Atlantic Grocers must offer online shopping options or ______ losing customers to other supermarkets.",
        "options": {
          "A": "risk",
          "B": "protect",
          "C": "cancel",
          "D": "hold"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. risk</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau động từ khiếm khuyết <em>must</em> là hai động từ nguyên mẫu V0 nối với nhau bằng <em>or</em> (<em>must offer ... or ______ losing customers</em>), phía sau chỗ trống là V-ing <em>losing</em>.<br>• <strong>Lý do chọn:</strong> Động từ <em>risk</em> đi trực tiếp với V-ing (<em>risk doing something</em>: đối mặt với nguy cơ/rủi ro làm sao). Cụm <em>risk losing customers</em> mang nghĩa có nguy cơ mất khách hàng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. protect</strong> (bảo vệ — đi với giới từ <em>from</em>, không dùng <em>protect losing</em>)<br>&nbsp;&nbsp;– <strong>C. cancel</strong> (hủy bỏ, không đi với V-ing <em>losing</em> và sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. hold</strong> (giữ, tổ chức, không đi với V-ing <em>losing</em>).<br><strong>Dịch câu:</strong> <em>Atlantic Grocers phải cung cấp các lựa chọn mua sắm trực tuyến nếu không sẽ đối mặt với nguy cơ mất khách hàng vào tay các siêu thị khác.</em>"
      },
      {
        "question": "______ client is assigned to a personal financial adviser to whom inquiries should be addressed.",
        "options": {
          "A": "Each",
          "B": "All",
          "C": "Some",
          "D": "Most"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Each</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Danh từ theo sau chỗ trống là danh từ đếm được số ít <em>client</em> (khách hàng) và động từ chính chia số ít là <em>is assigned</em>.<br>• <strong>Lý do chọn:</strong> Từ hạn định <em>Each</em> (mỗi) luôn đi với danh từ đếm được số ít và động từ chia số ít (<em>Each client is assigned...</em>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. All</strong> (tất cả — đi với danh từ đếm được số nhiều <em>clients</em> hoặc danh từ không đếm được)<br>&nbsp;&nbsp;– <strong>C. Some</strong> (một vài — khi mang nghĩa \"một số\" ở chủ ngữ xác định sẽ đi với danh từ số nhiều <em>clients</em> và động từ số nhiều)<br>&nbsp;&nbsp;– <strong>D. Most</strong> (hầu hết — đi với danh từ đếm được số nhiều <em>clients</em> hoặc danh từ không đếm được).<br><strong>Dịch câu:</strong> <em>Mỗi khách hàng được phân công một cố vấn tài chính cá nhân, người mà mọi thắc mắc nên được gửi tới.</em>"
      },
      {
        "question": "Mr. Singh wants to form a ______ to explore some employee reward programs.",
        "options": {
          "A": "supervisor",
          "B": "suggestion",
          "C": "notification",
          "D": "committee"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. committee</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước có động từ <em>form a ______</em> (thành lập một...) và mục đích là để nghiên cứu các chương trình khen thưởng nhân viên.<br>• <strong>Lý do chọn:</strong> Danh từ <em>committee</em> (ủy ban, hội đồng) kết hợp tự nhiên với động từ <em>form</em> (<em>form a committee</em>: thành lập một ủy ban).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. supervisor</strong> (người giám sát, không dùng động từ <em>form</em> cho một cá nhân)<br>&nbsp;&nbsp;– <strong>B. suggestion</strong> (đề xuất, đi với <em>make</em> chứ không đi với <em>form</em>)<br>&nbsp;&nbsp;– <strong>C. notification</strong> (thông báo, đi với <em>send/issue</em>, không đi với <em>form</em>).<br><strong>Dịch câu:</strong> <em>Ông Singh muốn thành lập một ủy ban để nghiên cứu một số chương trình khen thưởng nhân viên.</em>"
      },
      {
        "question": "Please provide your phone number ______ the delivery driver needs to contact you.",
        "options": {
          "A": "whereas",
          "B": "despite",
          "C": "if not",
          "D": "in case"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. in case</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính yêu cầu cung cấp số điện thoại, theo sau là mệnh đề <em>the delivery driver needs to contact you</em> (tài xế giao hàng cần liên hệ với bạn).<br>• <strong>Lý do chọn:</strong> Liên từ <em>in case</em> (phòng khi, trong trường hợp) nối mệnh đề chỉ sự chuẩn bị với tình huống có thể xảy ra hoàn toàn chính xác.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. whereas</strong> (trong khi đó, dùng để đối chiếu hai sự việc trái ngược, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. despite</strong> (mặc dù — là giới từ, chỉ đi với cụm danh từ/V-ing chứ không đi với mệnh đề)<br>&nbsp;&nbsp;– <strong>C. if not</strong> (nếu không thì, sai nghĩa vì cần cung cấp số điện thoại phòng khi tài xế CẦN liên hệ).<br><strong>Dịch câu:</strong> <em>Vui lòng cung cấp số điện thoại của bạn phòng trường hợp tài xế giao hàng cần liên hệ với bạn.</em>"
      },
      {
        "question": "______ of Pondview Tower are required to make rent payments on or before the first day of every month.",
        "options": {
          "A": "Owners",
          "B": "Buyers",
          "C": "Tourists",
          "D": "Tenants"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Tenants</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ của câu là nhóm người tại tòa nhà Pondview Tower có nghĩa vụ thanh toán tiền thuê nhà (<em>make rent payments</em>) vào ngày đầu tiên mỗi tháng.<br>• <strong>Lý do chọn:</strong> Danh từ <em>Tenants</em> (người thuê nhà) là đối tượng phải trả tiền thuê nhà hàng tháng (<em>rent payments</em>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Owners</strong> (chủ sở hữu — không phải trả tiền thuê nhà)<br>&nbsp;&nbsp;– <strong>B. Buyers</strong> (người mua, không khớp với nghĩa trả tiền thuê hằng tháng)<br>&nbsp;&nbsp;– <strong>C. Tourists</strong> (khách du lịch, không đóng tiền thuê nhà theo tháng tại tòa nhà).<br><strong>Dịch câu:</strong> <em>Người thuê nhà tại Tòa tháp Pondview được yêu cầu thanh toán tiền thuê vào hoặc trước ngày đầu tiên của mỗi tháng.</em>"
      },
      {
        "question": "Likoni Hospitality Group, one of Mombasa's largest employers, has a ______ impact on the local economy.",
        "options": {
          "A": "considerably",
          "B": "considerable",
          "C": "considering",
          "D": "consideration"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. considerable</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <em>a</em> và danh từ <em>impact</em> (tác động, ảnh hưởng), nên cần một tính từ bổ nghĩa cho <em>impact</em>.<br>• <strong>Lý do chọn:</strong> Tính từ <em>considerable</em> (đáng kể, to lớn) tạo thành cụm danh từ chuẩn xác <em>a considerable impact</em> (một tác động đáng kể).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. considerably</strong> (trạng từ, không bổ nghĩa trực tiếp cho danh từ <em>impact</em>)<br>&nbsp;&nbsp;– <strong>C. considering</strong> (động từ dạng V-ing hoặc giới từ, không dùng ở đây để mô tả mức độ tác động)<br>&nbsp;&nbsp;– <strong>D. consideration</strong> (danh từ nghĩa là \"sự cân nhắc\", không tạo cụm danh từ hợp nghĩa với <em>impact</em>).<br><strong>Dịch câu:</strong> <em>Tập đoàn Khách sạn Likoni, một trong những đơn vị sử dụng lao động lớn nhất của Mombasa, có tác động đáng kể đến nền kinh tế địa phương.</em>"
      },
      {
        "question": "______ best sellers, Booksters offers a wide selection of classics and biographies.",
        "options": {
          "A": "Besides",
          "B": "Somewhat",
          "C": "Whose",
          "D": "Becoming"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. Besides</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm danh từ <em>best sellers</em> (sách bán chạy nhất), mệnh đề chính cho biết hiệu sách Booksters còn cung cấp nhiều tác phẩm kinh điển và tiểu sử.<br>• <strong>Lý do chọn:</strong> Giới từ <em>Besides</em> (ngoài... ra, bên cạnh...) đứng trước cụm danh từ <em>best sellers</em> để bổ sung thêm các thể loại sách khác mà cửa hàng có.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. Somewhat</strong> (trạng từ nghĩa là \"hơi, phần nào\", không đứng trước danh từ để nối với mệnh đề)<br>&nbsp;&nbsp;– <strong>C. Whose</strong> (từ hạn định nghi vấn/quan hệ chỉ sở hữu, sai cấu trúc câu)<br>&nbsp;&nbsp;– <strong>D. Becoming</strong> (V-ing nghĩa là \"trở thành\", sai nghĩa vì hiệu sách không \"trở thành sách bán chạy\").<br><strong>Dịch câu:</strong> <em>Bên cạnh những cuốn sách bán chạy nhất, Booksters còn cung cấp nhiều lựa chọn các tác phẩm kinh điển và tiểu sử.</em>"
      },
      {
        "question": "New food regulations require all Dean's Burgers packaging to contain the notice that ______ undercooked meat can be harmful.",
        "options": {
          "A": "consumer",
          "B": "consumption",
          "C": "consumes",
          "D": "consuming"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. consuming</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau liên từ <em>that</em> là một mệnh đề hoàn chỉnh có động từ là <em>can be harmful</em> (có thể gây hại). Cụm chủ ngữ là <em>______ undercooked meat</em>, trong đó <em>undercooked meat</em> (thịt chưa nấu chín kỹ) đóng vai trò tân ngữ.<br>• <strong>Lý do chọn:</strong> Danh động từ (V-ing) <em>consuming</em> vừa làm được chức năng chủ ngữ của mệnh đề, vừa có thể nhận trực tiếp cụm danh từ <em>undercooked meat</em> làm tân ngữ theo sau (việc tiêu thụ thịt chưa nấu chín kỹ).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. consumer</strong> (danh từ nghĩa là \"người tiêu dùng\", không nối trực tiếp với tân ngữ <em>undercooked meat</em>)<br>&nbsp;&nbsp;– <strong>B. consumption</strong> (danh từ nghĩa là \"sự tiêu thụ\", nếu dùng danh từ phải có giới từ <em>of</em> trước <em>undercooked meat</em>)<br>&nbsp;&nbsp;– <strong>C. consumes</strong> (động từ chia ngôi thứ ba số ít, không làm chủ ngữ được).<br><strong>Dịch câu:</strong> <em>Các quy định thực phẩm mới yêu cầu tất cả bao bì của Dean's Burgers phải có thông báo rằng việc tiêu thụ thịt chưa nấu chín kỹ có thể gây hại.</em>"
      },
      {
        "question": "Each Genutria snack bar contains as much protein as two eggs, with none ______ the fat and cholesterol.",
        "options": {
          "A": "of",
          "B": "by",
          "C": "out",
          "D": "minus"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. of</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước chỗ trống có đại từ bất định <em>none</em> và phía sau có mạo từ xác định <em>the</em> cùng danh từ không đếm được (<em>the fat and cholesterol</em>).<br>• <strong>Lý do chọn:</strong> Cấu trúc cố định <em>none of + the/tính từ sở hữu + danh từ</em> mang nghĩa \"không có chút nào trong số...\" (không chứa chất béo và cholesterol đó).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. by</strong> (không đi sau <em>none</em> để tạo cụm phân tách số lượng)<br>&nbsp;&nbsp;– <strong>C. out</strong> (không kết hợp thành <em>none out the...</em>, phải có <em>of</em>)<br>&nbsp;&nbsp;– <strong>D. minus</strong> (trừ đi, sai cấu trúc sau <em>none</em>).<br><strong>Dịch câu:</strong> <em>Mỗi thanh ăn vặt Genutria chứa lượng đạm nhiều tương đương hai quả trứng, mà không có chút chất béo và cholesterol nào.</em>"
      },
      {
        "question": "Fisko eyeglass frames come in various ______, including round, square, and oval.",
        "options": {
          "A": "sights",
          "B": "methods",
          "C": "shapes",
          "D": "materials"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. shapes</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau liệt kê các ví dụ minh họa: <em>including round, square, and oval</em> (bao gồm hình tròn, hình vuông và hình bầu dục).<br>• <strong>Lý do chọn:</strong> Danh từ <em>shapes</em> (hình dáng, kiểu dáng) tương ứng trực tiếp với các hình dạng tròn, vuông, bầu dục của gọng kính.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. sights</strong> (cảnh tượng, tầm nhìn, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. methods</strong> (phương pháp, sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. materials</strong> (chất liệu — như kim loại, nhựa..., không phải tròn hay vuông).<br><strong>Dịch câu:</strong> <em>Gọng kính Fisko có nhiều hình dáng khác nhau, bao gồm tròn, vuông và bầu dục.</em>"
      },
      {
        "question": "The CEO wants a greater portion of next year's budget ______ to research and development.",
        "options": {
          "A": "allocated",
          "B": "imprinted",
          "C": "economized",
          "D": "rationalized"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. allocated</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>want + tân ngữ (a greater portion of next year's budget) + V3/ed</em> mang nghĩa bị động (muốn phần ngân sách được phân bổ cho bộ phận nghiên cứu và phát triển), kết hợp với giới từ <em>to</em>.<br>• <strong>Lý do chọn:</strong> Động từ <em>allocate</em> (phân bổ) thường dùng trong cụm <em>allocate budget/funds to something</em> (phân bổ ngân sách cho việc gì). Dạng V3/ed <em>allocated</em> vừa đúng ngữ pháp bị động vừa chuẩn ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. imprinted</strong> (in dấu, khắc ghi, sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. economized</strong> (tiết kiệm, không dùng theo cấu trúc phân bổ ngân sách tới bộ phận nào đó)<br>&nbsp;&nbsp;– <strong>D. rationalized</strong> (hợp lý hóa, biện minh, sai ngữ cảnh phân bổ ngân sách).<br><strong>Dịch câu:</strong> <em>Giám đốc điều hành muốn một phần lớn hơn trong ngân sách năm tới được phân bổ cho hoạt động nghiên cứu và phát triển.</em>"
      }
    ]
  },
  {
    "id": 11,
    "title": "ETS 2024 - TEST 07",
    "questions": [
      {
        "question": "Passengers must keep ______ boarding passes and luggage with them at all times.",
        "options": {
          "A": "their",
          "B": "his",
          "C": "my",
          "D": "our"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. their</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là danh từ số nhiều <code>Passengers</code> (hành khách), kèm tân ngữ <code>with them</code> phía sau; chỗ trống đứng trước cụm danh từ <code>boarding passes and luggage</code>.<br>• <strong>Lý do chọn:</strong> Cần tính từ sở hữu ngôi thứ ba số nhiều tương ứng với <code>Passengers / them</code> → chọn <strong>their</strong> (của họ).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. his</strong> (của anh ấy — số ít, không khớp với <code>Passengers</code>)<br>&nbsp;&nbsp;– <strong>C. my</strong> (của tôi — sai ngôi)<br>&nbsp;&nbsp;– <strong>D. our</strong> (của chúng tôi — sai ngôi).<br><strong>Dịch câu:</strong> <em>Hành khách phải luôn giữ thẻ lên máy bay và hành lý của mình bên người mọi lúc.</em>"
      },
      {
        "question": "The company's policy allows business travel by ______ train and airplane.",
        "options": {
          "A": "both",
          "B": "either",
          "C": "further",
          "D": "hardly"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. both</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống có cặp danh từ nối với nhau bằng liên từ <code>and</code>: <code>train and airplane</code>.<br>• <strong>Lý do chọn:</strong> Cấu trúc liên từ tương quan chuẩn: <code>both A and B</code> (cả A lẫn B) → chọn <strong>both</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. either</strong> (đi với <code>or</code>, không đi với <code>and</code>)<br>&nbsp;&nbsp;– <strong>C. further</strong> (thêm nữa, xa hơn — không tạo cặp với <code>and</code>)<br>&nbsp;&nbsp;– <strong>D. hardly</strong> (hầu như không — trạng từ phủ định, sai cấu trúc).<br><strong>Dịch câu:</strong> <em>Chính sách của công ty cho phép đi công tác bằng cả tàu hỏa lẫn máy bay.</em>"
      },
      {
        "question": "The production technicians are ______ for maintaining our factory equipment.",
        "options": {
          "A": "responsibly",
          "B": "responsible",
          "C": "responsibility",
          "D": "responsibilities"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. responsible</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa động từ <code>are</code> và giới từ <code>for + V-ing</code> (<code>for maintaining</code>).<br>• <strong>Lý do chọn:</strong> Cấu trúc cố định: <code>be responsible for + N / V-ing</code> (chịu trách nhiệm về việc gì) → chọn tính từ <strong>responsible</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. responsibly</strong> (trạng từ: một cách có trách nhiệm — không dùng với <code>be ... for</code>)<br>&nbsp;&nbsp;– <strong>C. responsibility</strong> (danh từ số ít: trách nhiệm — sai từ loại sau <code>are</code> chỉ người)<br>&nbsp;&nbsp;– <strong>D. responsibilities</strong> (danh từ số nhiều — sai từ loại).<br><strong>Dịch câu:</strong> <em>Các kỹ thuật viên sản xuất chịu trách nhiệm bảo trì thiết bị nhà máy của chúng tôi.</em>"
      },
      {
        "question": "The team found Ms. Dietrich's advice on managing office staff to be especially ______.",
        "options": {
          "A": "helpful",
          "B": "thankful",
          "C": "regular",
          "D": "extra"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. helpful</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>to be especially</code>, cần một tính từ mô tả giá trị của <code>Ms. Dietrich's advice</code> (lời khuyên của cô Dietrich).<br>• <strong>Lý do chọn:</strong> Về nghĩa, lời khuyên về quản lý nhân viên được đánh giá là đặc biệt hữu ích → chọn <strong>helpful</strong> (hữu ích).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. thankful</strong> (biết ơn — chỉ cảm xúc của người, không dùng cho lời khuyên)<br>&nbsp;&nbsp;– <strong>C. regular</strong> (thường xuyên, đều đặn — không hợp nghĩa)<br>&nbsp;&nbsp;– <strong>D. extra</strong> (thêm, phụ trội — không hợp ngữ cảnh).<br><strong>Dịch câu:</strong> <em>Cả nhóm thấy lời khuyên của cô Dietrich về việc quản lý nhân viên văn phòng đặc biệt hữu ích.</em>"
      },
      {
        "question": "The film crew ______ in Namibia earlier this week to prepare for the promotional tourism campaign.",
        "options": {
          "A": "to arrive",
          "B": "having arrived",
          "C": "arrived",
          "D": "arriving"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. arrived</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ là <code>The film crew</code> (đoàn làm phim), phía sau chưa có động từ chính chia thì, đồng thời có mốc thời gian quá khứ rõ ràng <code>earlier this week</code> (đầu tuần này).<br>• <strong>Lý do chọn:</strong> Cần động từ chính chia ở thì Quá khứ đơn (<code>S + V2/ed</code>) → chọn <strong>arrived</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. to arrive</strong> (dạng <code>to + V0</code>, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>B. having arrived</strong> (phân từ hoàn thành, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>D. arriving</strong> (dạng <code>V-ing</code>, thiếu trợ động từ nên không làm động từ chính).<br><strong>Dịch câu:</strong> <em>Đoàn làm phim đã đến Namibia vào đầu tuần này để chuẩn bị cho chiến dịch quảng bá du lịch.</em>"
      },
      {
        "question": "The committee expects to be finished with the negotiations ______ 4:00 P.M.",
        "options": {
          "A": "over",
          "B": "until",
          "C": "on",
          "D": "by"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. by</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ <code>be finished with</code> (hoàn tất, xong việc) diễn tả thời điểm hoàn thành, đứng trước mốc giờ <code>4:00 P.M.</code>.<br>• <strong>Lý do chọn:</strong> Giới từ <strong>by</strong> + mốc thời gian mang nghĩa <em>trước / muộn nhất là lúc...</em>, luôn đi với các động từ hoàn tất (<code>finish, complete, submit</code>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. over</strong> (hơn, trong suốt — không đi với mốc giờ hoàn thành)<br>&nbsp;&nbsp;– <strong>B. until</strong> (cho đến tận khi — dùng với hành động kéo dài liên tục, không dùng với <code>be finished</code>)<br>&nbsp;&nbsp;– <strong>C. on</strong> (dùng trước ngày hoặc thứ, không dùng trước giờ).<br><strong>Dịch câu:</strong> <em>Ủy ban dự kiến sẽ hoàn tất các cuộc đàm phán trước 4 giờ chiều.</em>"
      },
      {
        "question": "United Medical Board is an ______ panel of physicians that makes recommendations for hospital improvements.",
        "options": {
          "A": "expertise",
          "B": "expert",
          "C": "expertness",
          "D": "expertly"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. expert</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <code>an</code> và danh từ <code>panel</code> (hội đồng) → cần một tính từ bổ nghĩa cho danh từ.<br>• <strong>Lý do chọn:</strong> <strong>expert</strong> vừa là danh từ vừa là tính từ (có chuyên môn cao, chuyên gia) → cụm <code>an expert panel</code> (một hội đồng chuyên gia).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. expertise</strong> (danh từ: kiến thức chuyên môn — không đứng bổ nghĩa trực tiếp cho <code>panel</code>)<br>&nbsp;&nbsp;– <strong>C. expertness</strong> (danh từ: sự thành thạo — sai từ loại)<br>&nbsp;&nbsp;– <strong>D. expertly</strong> (trạng từ: một cách thành thạo — không bổ nghĩa cho danh từ).<br><strong>Dịch câu:</strong> <em>Hội đồng Y khoa Liên hợp là một hội đồng chuyên gia gồm các bác sĩ chuyên đưa ra khuyến nghị cải thiện bệnh viện.</em>"
      },
      {
        "question": "Digital payments are ______ accepted at all Southern Coach bus stations.",
        "options": {
          "A": "tightly",
          "B": "far",
          "C": "after",
          "D": "now"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. now</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa <code>are</code> và <code>accepted</code> (câu bị động thì Hiện tại đơn), cần một trạng từ chỉ thời điểm hiện tại.<br>• <strong>Lý do chọn:</strong> <strong>now</strong> (hiện nay, bây giờ) khớp tự nhiên trong thông báo dịch vụ mới: <code>are now accepted</code> (hiện đã được chấp nhận).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. tightly</strong> (chặt chẽ — không đi với <code>accepted</code>)<br>&nbsp;&nbsp;– <strong>B. far</strong> (xa, nhiều — không đi với <code>accepted</code>)<br>&nbsp;&nbsp;– <strong>C. after</strong> (sau khi — giới từ/liên từ, sai ngữ pháp).<br><strong>Dịch câu:</strong> <em>Phương thức thanh toán kỹ thuật số hiện đã được chấp nhận tại tất cả các bến xe buýt của Southern Coach.</em>"
      },
      {
        "question": "The fund-raising event for the library was successful, ______ the author's reading was canceled.",
        "options": {
          "A": "seldom",
          "B": "though",
          "C": "rarely",
          "D": "secondly"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. though</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Hai mệnh đề mang nghĩa trái ngược nhau: vế 1 <em>sự kiện gây quỹ đã thành công</em>, vế 2 <em>buổi đọc sách của tác giả bị hủy</em>.<br>• <strong>Lý do chọn:</strong> Cần một liên từ chỉ sự tương phản nối hai mệnh đề → chọn <strong>though</strong> (mặc dù).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. seldom</strong> (trạng từ: hiếm khi — không nối được 2 mệnh đề)<br>&nbsp;&nbsp;– <strong>C. rarely</strong> (trạng từ: hiếm khi — không nối được 2 mệnh đề)<br>&nbsp;&nbsp;– <strong>D. secondly</strong> (trạng từ liệt kê: thứ hai là — không nối được 2 mệnh đề).<br><strong>Dịch câu:</strong> <em>Sự kiện gây quỹ cho thư viện đã diễn ra thành công, mặc dù buổi đọc sách của tác giả đã bị hủy.</em>"
      },
      {
        "question": "To ______ the status of your delivery, select the Track Order option in the drop-down menu.",
        "options": {
          "A": "place",
          "B": "want",
          "C": "check",
          "D": "look"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. check</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>To</code> và trước cụm danh từ <code>the status of your delivery</code> (tình trạng giao hàng của bạn), câu sau hướng dẫn chọn mục <code>Track Order</code> (Theo dõi đơn hàng).<br>• <strong>Lý do chọn:</strong> Cụm động từ cố định: <code>check the status of...</code> (kiểm tra tình trạng của...) → chọn <strong>check</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. place</strong> (đặt — dùng trong <code>place an order</code>, không dùng <code>place the status</code>)<br>&nbsp;&nbsp;– <strong>B. want</strong> (muốn — không hợp nghĩa)<br>&nbsp;&nbsp;– <strong>D. look</strong> (nội động từ, muốn có tân ngữ phải đi kèm giới từ như <code>look at / look up</code>).<br><strong>Dịch câu:</strong> <em>Để kiểm tra tình trạng giao hàng của bạn, hãy chọn mục Theo dõi Đơn hàng trong trình đơn thả xuống.</em>"
      },
      {
        "question": "Our project-based mentoring approach enables executives with limited time ______ junior staff.",
        "options": {
          "A": "to counsel",
          "B": "should counsel",
          "C": "counseling",
          "D": "counseled"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. to counsel</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ chính trong câu là <code>enables</code> theo sau bởi tân ngữ chỉ người <code>executives with limited time</code>.<br>• <strong>Lý do chọn:</strong> Cấu trúc cố định: <code>enable + O + to + V0</code> (cho phép / giúp ai làm gì) → chọn <strong>to counsel</strong> (cố vấn, hướng dẫn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. should counsel</strong> (động từ chia với động từ khiếm khuyết, sai sau cấu trúc <code>enable + O</code>)<br>&nbsp;&nbsp;– <strong>C. counseling</strong> (dạng <code>V-ing</code>, sai cấu trúc <code>enable</code>)<br>&nbsp;&nbsp;– <strong>D. counseled</strong> (dạng <code>V2/ed</code>, sai cấu trúc).<br><strong>Dịch câu:</strong> <em>Phương pháp cố vấn theo dự án của chúng tôi giúp các nhà điều hành có ít thời gian vẫn hướng dẫn được nhân viên cấp dưới.</em>"
      },
      {
        "question": "Mr. Yerkes is updating our quarterly sales ______ after receiving the final report from the Boston office.",
        "options": {
          "A": "measures",
          "B": "grounds",
          "C": "instructions",
          "D": "figures"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. figures</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>our quarterly sales</code> và liên quan đến việc cập nhật sau khi nhận <code>the final report</code> (báo cáo cuối cùng).<br>• <strong>Lý do chọn:</strong> Cụm danh từ thương mại kinh điển trong TOEIC: <code>sales figures</code> (số liệu doanh thu / doanh số) → chọn <strong>figures</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. measures</strong> (biện pháp — thường dùng <code>safety measures</code>, không dùng <code>sales measures</code>)<br>&nbsp;&nbsp;– <strong>B. grounds</strong> (khuôn viên, cơ sở lý do — sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. instructions</strong> (hướng dẫn — không khớp với việc cập nhật doanh số hàng quý).<br><strong>Dịch câu:</strong> <em>Ông Yerkes đang cập nhật số liệu doanh số hàng quý của chúng ta sau khi nhận được báo cáo cuối cùng từ văn phòng Boston.</em>"
      },
      {
        "question": "______ up your desk with beautiful paper products from Norimi Stationery.",
        "options": {
          "A": "Brightens",
          "B": "Brighten",
          "C": "Brightened",
          "D": "Brightening"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Brighten</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu quảng cáo ngắn không có chủ ngữ, bắt đầu ngay bằng chỗ trống + <code>up your desk</code>.<br>• <strong>Lý do chọn:</strong> Đây là câu mệnh lệnh kêu gọi hành động, luôn bắt đầu bằng động từ nguyên mẫu <code>V0</code> → chọn <strong>Brighten</strong> (<code>brighten up</code>: làm bừng sáng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Brightens</strong> (động từ thêm <code>-s</code>, không dùng mở đầu câu mệnh lệnh)<br>&nbsp;&nbsp;– <strong>C. Brightened</strong> (dạng <code>V2/ed</code>, không tạo thành câu mệnh lệnh)<br>&nbsp;&nbsp;– <strong>D. Brightening</strong> (dạng <code>V-ing</code>, nếu làm chủ ngữ thì cả câu thiếu động từ chính).<br><strong>Dịch câu:</strong> <em>Hãy làm bừng sáng bàn làm việc của bạn với những sản phẩm giấy tuyệt đẹp từ Văn phòng phẩm Norimi.</em>"
      },
      {
        "question": "Ultitemp, an application that allows users to ______ room temperature remotely, is currently available only in Asia.",
        "options": {
          "A": "control",
          "B": "impose",
          "C": "announce",
          "D": "encourage"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. control</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống là động từ nguyên mẫu sau <code>allows users to</code>, tác động lên tân ngữ <code>room temperature remotely</code> (nhiệt độ phòng từ xa).<br>• <strong>Lý do chọn:</strong> Cụm từ hợp nghĩa nhất: <code>control room temperature</code> (điều chỉnh / kiểm soát nhiệt độ phòng) → chọn <strong>control</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. impose</strong> (áp đặt — thường đi với thuế, quy định)<br>&nbsp;&nbsp;– <strong>C. announce</strong> (thông báo — không phù hợp với ứng dụng điều khiển nhiệt độ)<br>&nbsp;&nbsp;– <strong>D. encourage</strong> (khuyến khích — không đi với nhiệt độ phòng).<br><strong>Dịch câu:</strong> <em>Ultitemp, một ứng dụng cho phép người dùng điều chỉnh nhiệt độ phòng từ xa, hiện mới chỉ có mặt tại châu Á.</em>"
      },
      {
        "question": "______ the cost of travel, the cost of attending the conference is reasonable.",
        "options": {
          "A": "Along",
          "B": "Even if",
          "C": "Aside from",
          "D": "Because"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. Aside from</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm danh từ <code>the cost of travel</code> (chi phí đi lại), không phải mệnh đề → cần một giới từ hoặc cụm giới từ.<br>• <strong>Lý do chọn:</strong> <strong>Aside from</strong> + N (ngoài... ra / ngoại trừ...) khớp hoàn toàn về cả ngữ pháp lẫn nghĩa: ngoại trừ chi phí đi lại, chi phí tham dự hội nghị khá hợp lý.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Along</strong> (dọc theo — chỉ vị trí địa lý, sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. Even if</strong> (liên từ: ngay cả khi — phải đi với mệnh đề <code>S + V</code>)<br>&nbsp;&nbsp;– <strong>D. Because</strong> (liên từ: bởi vì — phải đi với mệnh đề <code>S + V</code>).<br><strong>Dịch câu:</strong> <em>Ngoại trừ chi phí đi lại, chi phí tham dự hội nghị là khá hợp lý.</em>"
      },
      {
        "question": "Customers are ______ anticipating the latest model pickup truck from Askio Automobiles.",
        "options": {
          "A": "eagerly",
          "B": "sharply",
          "C": "voluntarily",
          "D": "rapidly"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. eagerly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống cần một trạng từ bổ nghĩa cho động từ <code>anticipating</code> (mong đợi, trông chờ) mẫu xe bán tải mới nhất.<br>• <strong>Lý do chọn:</strong> Cụm từ cố định rất hay gặp trong TOEIC: <code>eagerly anticipate</code> (háo hức mong đợi) → chọn <strong>eagerly</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. sharply</strong> (mạnh mẽ, đột ngột — thường dùng với <code>increase / drop</code>)<br>&nbsp;&nbsp;– <strong>C. voluntarily</strong> (một cách tự nguyện — không hợp với động từ mong đợi)<br>&nbsp;&nbsp;– <strong>D. rapidly</strong> (nhanh chóng — không đi với <code>anticipate</code>).<br><strong>Dịch câu:</strong> <em>Khách hàng đang háo hức mong chờ mẫu xe bán tải mới nhất từ hãng Askio Automobiles.</em>"
      },
      {
        "question": "Once you have Mr. Garcia's ______, please post the job listing to the usual Web sites.",
        "options": {
          "A": "approve",
          "B": "approves",
          "C": "approval",
          "D": "approving"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. approval</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau sở hữu cách <code>Mr. Garcia's</code> → bắt buộc cần một danh từ.<br>• <strong>Lý do chọn:</strong> Chọn danh từ <strong>approval</strong> (sự chấp thuận, sự phê duyệt).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. approve</strong> (động từ nguyên mẫu)<br>&nbsp;&nbsp;– <strong>B. approves</strong> (động từ chia ngôi thứ ba số ít)<br>&nbsp;&nbsp;– <strong>D. approving</strong> (tính từ / <code>V-ing</code>, không làm danh từ chính sau sở hữu cách ở đây).<br><strong>Dịch câu:</strong> <em>Ngay khi có được sự phê duyệt của ông Garcia, vui lòng đăng tin tuyển dụng lên các trang web thường dùng.</em>"
      },
      {
        "question": "Dabby's Restaurant broadened its customer base by making ______ changes to its menu.",
        "options": {
          "A": "extensive",
          "B": "precious",
          "C": "commercial",
          "D": "accurate"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. extensive</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Nhà hàng mở rộng tệp khách hàng bằng cách thực hiện những thay đổi ______ đối với thực đơn.<br>• <strong>Lý do chọn:</strong> Cụm từ cố định: <code>make extensive changes</code> (thực hiện những thay đổi sâu rộng / toàn diện) → chọn <strong>extensive</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. precious</strong> (quý giá — không đi với <code>changes</code>)<br>&nbsp;&nbsp;– <strong>C. commercial</strong> (thuộc thương mại — không hợp nghĩa)<br>&nbsp;&nbsp;– <strong>D. accurate</strong> (chính xác — không đi với <code>changes to its menu</code>).<br><strong>Dịch câu:</strong> <em>Nhà hàng Dabby's đã mở rộng tệp khách hàng của mình bằng cách thực hiện những thay đổi sâu rộng đối với thực đơn.</em>"
      },
      {
        "question": "The redesigned intersection ______ shortens the street-crossing distance for pedestrians, making it safer.",
        "options": {
          "A": "effectively",
          "B": "effects",
          "C": "effective",
          "D": "effected"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. effectively</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đã có chủ ngữ <code>The redesigned intersection</code> và động từ chính <code>shortens</code> (rút ngắn) → chỗ trống đứng ngay trước động từ chính cần một trạng từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Chọn trạng từ <strong>effectively</strong> (một cách hiệu quả).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. effects</strong> (danh từ số nhiều: tác động, hiệu ứng)<br>&nbsp;&nbsp;– <strong>C. effective</strong> (tính từ: có hiệu quả — không bổ nghĩa cho động từ thường)<br>&nbsp;&nbsp;– <strong>D. effected</strong> (động từ dạng <code>V2/ed</code> — sai từ loại).<br><strong>Dịch câu:</strong> <em>Ngã tư được thiết kế lại giúp rút ngắn hiệu quả quãng đường sang đường cho người đi bộ, khiến việc đi lại an toàn hơn.</em>"
      },
      {
        "question": "Workshop attendees are asked to ______ from asking questions until the end of the formal presentation.",
        "options": {
          "A": "refrain",
          "B": "forbid",
          "C": "retreat",
          "D": "hesitate"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. refrain</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa <code>asked to</code> và giới từ <code>from + V-ing</code> (<code>from asking questions</code>).<br>• <strong>Lý do chọn:</strong> Cụm động từ chuẩn TOEIC: <code>refrain from + V-ing</code> (tránh / hạn chế làm gì) → chọn <strong>refrain</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. forbid</strong> (cấm — đi với cấu trúc <code>forbid sb from V-ing / to V0</code>, cần tân ngữ)<br>&nbsp;&nbsp;– <strong>C. retreat</strong> (rút lui — sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. hesitate</strong> (do dự — đi với <code>to + V0</code>, không đi với <code>from V-ing</code>).<br><strong>Dịch câu:</strong> <em>Người tham dự hội thảo được đề nghị hạn chế đặt câu hỏi cho đến khi bài thuyết trình chính thức kết thúc.</em>"
      },
      {
        "question": "The Tamano Foundation accepts grant ______ related to a wide range of scientific research.",
        "options": {
          "A": "proposes",
          "B": "proposed",
          "C": "proposals",
          "D": "proposing"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. proposals</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau ngoại động từ <code>accepts</code> và danh từ bổ nghĩa <code>grant</code> (khoản tài trợ) cần một danh từ chính làm tân ngữ tạo thành danh từ ghép.<br>• <strong>Lý do chọn:</strong> Cụm danh từ chuẩn: <code>grant proposals</code> (các đề xuất xin tài trợ) → chọn <strong>proposals</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. proposes</strong> (động từ chia ngôi thứ ba số ít)<br>&nbsp;&nbsp;– <strong>B. proposed</strong> (tính từ / <code>V2/ed</code>)<br>&nbsp;&nbsp;– <strong>D. proposing</strong> (dạng <code>V-ing</code>).<br><strong>Dịch câu:</strong> <em>Quỹ Tamano tiếp nhận các đề xuất xin tài trợ liên quan đến nhiều lĩnh vực nghiên cứu khoa học.</em>"
      },
      {
        "question": "Gateway Electronics will cancel any orders that have not been picked up ______ five days.",
        "options": {
          "A": "about",
          "B": "during",
          "C": "within",
          "D": "from"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. within</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là khoảng thời gian giới hạn <code>five days</code> (5 ngày) gắn với quy định hủy đơn nếu khách không đến lấy hàng.<br>• <strong>Lý do chọn:</strong> Giới từ <strong>within</strong> + khoảng thời gian mang nghĩa <em>trong vòng...</em> (<code>within five days</code>: trong vòng 5 ngày).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. about</strong> (khoảng, về — không dùng chỉ hạn chót nhận hàng)<br>&nbsp;&nbsp;– <strong>B. during</strong> (trong suốt — phải đi với danh từ sự kiện/giai đoạn cụ thể, không dùng với <code>five days</code>)<br>&nbsp;&nbsp;– <strong>D. from</strong> (từ — sai nghĩa).<br><strong>Dịch câu:</strong> <em>Gateway Electronics sẽ hủy mọi đơn hàng chưa được đến nhận trong vòng năm ngày.</em>"
      },
      {
        "question": "______ who arrives at the company parking garage after 10:00 A.M. must contact security for an access code.",
        "options": {
          "A": "Each",
          "B": "Those",
          "C": "Everything",
          "D": "Anyone"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. Anyone</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là mệnh đề quan hệ chỉ người với động từ chia số ít <code>who arrives</code>.<br>• <strong>Lý do chọn:</strong> <strong>Anyone</strong> (bất kỳ ai) là đại từ chỉ người số ít, đi chuẩn với <code>who + V(s/es)</code>: <code>Anyone who arrives...</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Each</strong> (không đứng một mình trực tiếp trước <code>who</code>)<br>&nbsp;&nbsp;– <strong>B. Those</strong> (số nhiều, phải đi với <code>who arrive</code> không thêm <code>-s</code>)<br>&nbsp;&nbsp;– <strong>C. Everything</strong> (chỉ vật, không đi với <code>who</code>).<br><strong>Dịch câu:</strong> <em>Bất kỳ ai đến nhà xe công ty sau 10 giờ sáng đều phải liên hệ bộ phận bảo vệ để xin mã ra vào.</em>"
      },
      {
        "question": "To get to the conference room, turn left ______ after passing the employee cafeteria.",
        "options": {
          "A": "immediately",
          "B": "recently",
          "C": "originally",
          "D": "lately"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. immediately</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu chỉ đường, chỗ trống đứng ngay trước cụm thời gian/trình tự <code>after passing the employee cafeteria</code> (sau khi đi qua nhà ăn nhân viên).<br>• <strong>Lý do chọn:</strong> Cụm hay dùng trong hướng dẫn chỉ đường: <code>immediately after</code> (ngay sau khi) → chọn <strong>immediately</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. recently</strong> (gần đây — dùng với thì quá khứ / hiện tại hoàn thành)<br>&nbsp;&nbsp;– <strong>C. originally</strong> (ban đầu — không hợp với câu chỉ đường)<br>&nbsp;&nbsp;– <strong>D. lately</strong> (gần đây — thường dùng với hiện tại hoàn thành).<br><strong>Dịch câu:</strong> <em>Để đến phòng hội nghị, hãy rẽ trái ngay sau khi đi qua nhà ăn nhân viên.</em>"
      },
      {
        "question": "The wellness ______ at Trayer Media Group directly led to greater employee satisfaction with the company.",
        "options": {
          "A": "initiate",
          "B": "initiator",
          "C": "initiated",
          "D": "initiative"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. initiative</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>The wellness</code> và trước cụm giới từ <code>at Trayer Media Group</code> → cần một danh từ chỉ chương trình / sáng kiến (làm chủ ngữ cho động từ <code>led to</code>).<br>• <strong>Lý do chọn:</strong> <strong>initiative</strong> (danh từ: sáng kiến, chương trình mới) tạo cụm <code>wellness initiative</code> (chương trình chăm sóc sức khỏe).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. initiate</strong> (động từ: khởi xướng)<br>&nbsp;&nbsp;– <strong>B. initiator</strong> (danh từ chỉ người: người khởi xướng — không hợp nghĩa)<br>&nbsp;&nbsp;– <strong>C. initiated</strong> (động từ dạng <code>V2/ed</code> / <code>V3/ed</code>).<br><strong>Dịch câu:</strong> <em>Chương trình chăm sóc sức khỏe tại Tập đoàn Truyền thông Trayer đã trực tiếp dẫn đến mức độ hài lòng cao hơn của nhân viên với công ty.</em>"
      },
      {
        "question": "We will keep producing our signature shoe designs ______ there is demand for them.",
        "options": {
          "A": "or else",
          "B": "as long as",
          "C": "as well as",
          "D": "in between"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. as long as</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nối hai mệnh đề hoàn chỉnh: <em>chúng tôi sẽ tiếp tục sản xuất các mẫu giày đặc trưng</em> và <em>vẫn còn nhu cầu đối với chúng</em>.<br>• <strong>Lý do chọn:</strong> Liên từ điều kiện <strong>as long as</strong> (miễn là / chừng nào mà) khớp chính xác cả ngữ pháp lẫn nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. or else</strong> (nếu không thì — sai logic)<br>&nbsp;&nbsp;– <strong>C. as well as</strong> (cũng như — không dùng nối mệnh đề điều kiện)<br>&nbsp;&nbsp;– <strong>D. in between</strong> (ở giữa — trạng từ/giới từ, không nối 2 mệnh đề).<br><strong>Dịch câu:</strong> <em>Chúng tôi sẽ tiếp tục sản xuất các mẫu giày đặc trưng của mình chừng nào vẫn còn nhu cầu cho chúng.</em>"
      },
      {
        "question": "Regular applications of fertilizer improve seedling health and ______ enhance the growth of leafy vegetables.",
        "options": {
          "A": "drama",
          "B": "dramatic",
          "C": "dramatically",
          "D": "dramatize"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. dramatically</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước ngoại động từ <code>enhance</code> (nâng cao, thúc đẩy) → cần một trạng từ bổ nghĩa cho động từ.<br>• <strong>Lý do chọn:</strong> Chọn trạng từ <strong>dramatically</strong> (một cách đáng kể / vượt bậc).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. drama</strong> (danh từ: kịch tính)<br>&nbsp;&nbsp;– <strong>B. dramatic</strong> (tính từ: đáng kể, mạnh mẽ)<br>&nbsp;&nbsp;– <strong>D. dramatize</strong> (động từ: kịch tính hóa).<br><strong>Dịch câu:</strong> <em>Việc bón phân thường xuyên giúp cải thiện sức khỏe cây giống và thúc đẩy đáng kể sự phát triển của các loại rau ăn lá.</em>"
      },
      {
        "question": "Wantner Manufacturing received this year's Top Employer Award in ______ of its people-centered workplace environment.",
        "options": {
          "A": "service",
          "B": "accordance",
          "C": "recognition",
          "D": "dedication"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. recognition</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Công ty nhận giải thưởng <code>Top Employer Award</code> nằm trước cụm giới từ <code>in ______ of</code>.<br>• <strong>Lý do chọn:</strong> Cụm giới từ cố định rất hay ra thi TOEIC: <code>in recognition of</code> (nhằm ghi nhận / công nhận cho...) → chọn <strong>recognition</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. service</strong> (dịch vụ — không đi với <code>in ... of</code> trong ngữ cảnh trao giải)<br>&nbsp;&nbsp;– <strong>B. accordance</strong> (<code>in accordance with</code>: tuân theo — đi với giới từ <code>with</code>, không đi với <code>of</code>)<br>&nbsp;&nbsp;– <strong>D. dedication</strong> (sự cống hiến — không tạo cụm <code>in dedication of</code>).<br><strong>Dịch câu:</strong> <em>Wantner Manufacturing đã nhận Giải thưởng Nhà tuyển dụng Hàng đầu năm nay nhằm ghi nhận môi trường làm việc lấy con người làm trung tâm.</em>"
      },
      {
        "question": "The editor noted some ______ content and marked the text to be deleted.",
        "options": {
          "A": "repetition",
          "B": "repetitious",
          "C": "repetitiously",
          "D": "repetitiousness"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. repetitious</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa từ hạn định <code>some</code> và danh từ không đếm được <code>content</code> (nội dung) → cần một tính từ bổ nghĩa cho danh từ.<br>• <strong>Lý do chọn:</strong> Chọn tính từ <strong>repetitious</strong> (lặp đi lặp lại, trùng lặp).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. repetition</strong> (danh từ: sự lặp lại)<br>&nbsp;&nbsp;– <strong>C. repetitiously</strong> (trạng từ: một cách lặp đi lặp lại)<br>&nbsp;&nbsp;– <strong>D. repetitiousness</strong> (danh từ: tính lặp lại).<br><strong>Dịch câu:</strong> <em>Biên tập viên đã ghi nhận một số nội dung bị trùng lặp và đánh dấu đoạn văn bản đó để xóa đi.</em>"
      },
      {
        "question": "Bay City Zoo members get ______ access to members-only activities, such as after-hours guided tours.",
        "options": {
          "A": "exclusive",
          "B": "unknown",
          "C": "creative",
          "D": "previous"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. exclusive</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu nói về quyền lợi của hội viên đối với <code>members-only activities</code> (các hoạt động chỉ dành riêng cho hội viên).<br>• <strong>Lý do chọn:</strong> Cụm từ cố định: <code>exclusive access</code> (quyền tiếp cận độc quyền / dành riêng) → chọn <strong>exclusive</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. unknown</strong> (chưa được biết đến — sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. creative</strong> (sáng tạo — không đi với <code>access</code>)<br>&nbsp;&nbsp;– <strong>D. previous</strong> (trước đó — không khớp ngữ cảnh ưu đãi hội viên).<br><strong>Dịch câu:</strong> <em>Hội viên của Sở thú Bay City được hưởng quyền tham gia độc quyền vào các hoạt động chỉ dành cho hội viên, chẳng hạn như các chuyến tham quan có hướng dẫn ngoài giờ.</em>"
      }
    ]
  },
  {
    "id": 12,
    "title": "ETS 2024 - TEST 08",
    "questions": [
      {
        "question": "The order is estimated to arrive ______ November 15.",
        "options": {
          "A": "by",
          "B": "until",
          "C": "at",
          "D": "down"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. by</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ <code>arrive</code> (đến nơi — hành động xảy ra tại một thời điểm) đi trước mốc ngày <code>November 15</code>.<br>• <strong>Lý do chọn:</strong> Giới từ <strong>by</strong> + mốc thời gian mang nghĩa <em>trước / chậm nhất là vào ngày...</em> (<code>arrive by November 15</code>).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. until</strong> (cho đến tận khi — dùng với hành động kéo dài liên tục, không đi với <code>arrive</code>)<br>&nbsp;&nbsp;– <strong>C. at</strong> (dùng với giờ, không dùng trước ngày tháng)<br>&nbsp;&nbsp;– <strong>D. down</strong> (xuống — sai nghĩa).<br><strong>Dịch câu:</strong> <em>Đơn hàng được ước tính sẽ đến nơi chậm nhất là vào ngày 15 tháng 11.</em>"
      },
      {
        "question": "Please make sure that ______ personal belongings are safely stored out of sight.",
        "options": {
          "A": "you",
          "B": "yourself",
          "C": "yours",
          "D": "your"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. your</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước cụm danh từ <code>personal belongings</code> (đồ dùng cá nhân) → cần một tính từ sở hữu.<br>• <strong>Lý do chọn:</strong> Chọn tính từ sở hữu <strong>your</strong> (của bạn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. you</strong> (đại từ chủ ngữ / tân ngữ)<br>&nbsp;&nbsp;– <strong>B. yourself</strong> (đại từ phản thân)<br>&nbsp;&nbsp;– <strong>C. yours</strong> (đại từ sở hữu — đứng độc lập, không đứng trước danh từ).<br><strong>Dịch câu:</strong> <em>Vui lòng đảm bảo rằng đồ dùng cá nhân của bạn được cất giữ an toàn ở nơi khuất tầm nhìn.</em>"
      },
      {
        "question": "Be sure to fold all the clothes ______ before placing them in bags for customers.",
        "options": {
          "A": "neatly",
          "B": "deeply",
          "C": "highly",
          "D": "surely"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. neatly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống là trạng từ bổ nghĩa cho hành động <code>fold all the clothes</code> (gấp toàn bộ quần áo) trước khi cho vào túi đưa khách.<br>• <strong>Lý do chọn:</strong> Cụm từ tự nhiên: <code>fold clothes neatly</code> (gấp quần áo gọn gàng) → chọn <strong>neatly</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. deeply</strong> (sâu sắc — dùng cho cảm xúc, suy nghĩ)<br>&nbsp;&nbsp;– <strong>C. highly</strong> (rất, cao — thường đi với tính từ/phân từ như <code>highly recommended</code>)<br>&nbsp;&nbsp;– <strong>D. surely</strong> (chắc chắn — không mô tả cách gấp quần áo).<br><strong>Dịch câu:</strong> <em>Hãy đảm bảo gấp tất cả quần áo thật gọn gàng trước khi cho vào túi cho khách hàng.</em>"
      },
      {
        "question": "Visitors should not take ______ while touring the restricted areas of the facility.",
        "options": {
          "A": "photographic",
          "B": "photographing",
          "C": "photographs",
          "D": "photographed"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. photographs</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau ngoại động từ <code>take</code> và không có mạo từ phía trước → cần danh từ số nhiều làm tân ngữ.<br>• <strong>Lý do chọn:</strong> Cụm động từ quen thuộc: <code>take photographs</code> (chụp ảnh) → chọn <strong>photographs</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. photographic</strong> (tính từ: thuộc nhiếp ảnh)<br>&nbsp;&nbsp;– <strong>B. photographing</strong> (dạng <code>V-ing</code> — không đi với <code>take</code>)<br>&nbsp;&nbsp;– <strong>D. photographed</strong> (động từ dạng <code>V2/ed</code> / <code>V3/ed</code>).<br><strong>Dịch câu:</strong> <em>Khách tham quan không được chụp ảnh khi đi tham quan các khu vực hạn chế của cơ sở.</em>"
      },
      {
        "question": "The new novel by mystery writer Meredith Delgado will be ______ in bookstores nationwide on July 9.",
        "options": {
          "A": "regular",
          "B": "available",
          "C": "convenient",
          "D": "completed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. available</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu thông báo lịch phát hành cuốn tiểu thuyết mới tại các hiệu sách trên toàn quốc vào ngày 9/7.<br>• <strong>Lý do chọn:</strong> Cụm từ chuẩn: <code>be available in bookstores</code> (có bán / có mặt tại các hiệu sách) → chọn <strong>available</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. regular</strong> (thường xuyên, đều đặn — sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. convenient</strong> (thuận tiện — không dùng mô tả sách lên kệ)<br>&nbsp;&nbsp;– <strong>D. completed</strong> (được hoàn thành — không khớp với <code>in bookstores nationwide</code>).<br><strong>Dịch câu:</strong> <em>Cuốn tiểu thuyết mới của nhà văn trinh thám Meredith Delgado sẽ có mặt tại các hiệu sách trên toàn quốc vào ngày 9 tháng 7.</em>"
      },
      {
        "question": "Cashiers should call for an ______ cashier when more than three customers are in line.",
        "options": {
          "A": "addition",
          "B": "additions",
          "C": "additional",
          "D": "additionally"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. additional</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa mạo từ <code>an</code> và danh từ <code>cashier</code> (nhân viên thu ngân) → cần một tính từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Chọn tính từ <strong>additional</strong> (thêm, bổ sung).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. addition</strong> (danh từ số ít: sự bổ sung)<br>&nbsp;&nbsp;– <strong>B. additions</strong> (danh từ số nhiều)<br>&nbsp;&nbsp;– <strong>D. additionally</strong> (trạng từ: thêm vào đó — không bổ nghĩa cho danh từ).<br><strong>Dịch câu:</strong> <em>Nhân viên thu ngân nên gọi thêm một thu ngân khác khi có hơn ba khách hàng đang xếp hàng.</em>"
      },
      {
        "question": "Nga Ho, currently the sales manager for the southern division, will take on a new ______ within the Trang Media Group in February.",
        "options": {
          "A": "view",
          "B": "access",
          "C": "role",
          "D": "session"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. role</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu nói về việc bổ nhiệm chức vụ mới cho bà Nga Ho (hiện là trưởng phòng kinh doanh khu vực phía Nam) với cụm động từ <code>take on a new ______</code>.<br>• <strong>Lý do chọn:</strong> Cụm từ cố định: <code>take on a new role</code> (đảm nhận một vai trò / vị trí mới) → chọn <strong>role</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. view</strong> (quan điểm, tầm nhìn — không hợp ngữ cảnh bổ nhiệm)<br>&nbsp;&nbsp;– <strong>B. access</strong> (quyền truy cập — danh từ không đếm được, không đi với <code>a</code>)<br>&nbsp;&nbsp;– <strong>D. session</strong> (phiên, buổi — không đi với <code>take on a new</code>).<br><strong>Dịch câu:</strong> <em>Bà Nga Ho, hiện là giám đốc kinh doanh khu vực phía Nam, sẽ đảm nhận một vai trò mới tại Tập đoàn Truyền thông Trang vào tháng Hai.</em>"
      },
      {
        "question": "To prevent the sauce from scorching while being heated, stir it ______ with a wooden spoon.",
        "options": {
          "A": "continues",
          "B": "continue",
          "C": "continuously",
          "D": "continuous"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. continuously</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính <code>stir it</code> (khuấy nó) đã đủ động từ và tân ngữ → chỗ trống cần một trạng từ bổ nghĩa cho động từ <code>stir</code>.<br>• <strong>Lý do chọn:</strong> Chọn trạng từ <strong>continuously</strong> (một cách liên tục).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. continues</strong> (động từ chia ngôi thứ ba số ít)<br>&nbsp;&nbsp;– <strong>B. continue</strong> (động từ nguyên mẫu)<br>&nbsp;&nbsp;– <strong>D. continuous</strong> (tính từ: liên tục — không bổ nghĩa cho động từ <code>stir</code>).<br><strong>Dịch câu:</strong> <em>Để tránh nước sốt bị cháy khét trong khi đun nóng, hãy khuấy liên tục bằng thìa gỗ.</em>"
      },
      {
        "question": "Naito Travel Agency is ______ experienced guides to lead tours in Japan.",
        "options": {
          "A": "seeking",
          "B": "spreading",
          "C": "working",
          "D": "focusing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. seeking</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Công ty du lịch đang ______ <code>experienced guides</code> (những hướng dẫn viên giàu kinh nghiệm) để dẫn tour ở Nhật Bản.<br>• <strong>Lý do chọn:</strong> Ngoại động từ <strong>seeking</strong> (tìm kiếm, tuyển dụng) đi trực tiếp với tân ngữ chỉ người ứng tuyển → chọn <strong>seeking</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. spreading</strong> (lan rộng, trải ra — sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. working</strong> (làm việc — nội động từ, không đi trực tiếp với tân ngữ chỉ người)<br>&nbsp;&nbsp;– <strong>D. focusing</strong> (tập trung — cần giới từ <code>on</code>).<br><strong>Dịch câu:</strong> <em>Công ty Du lịch Naito đang tìm kiếm những hướng dẫn viên giàu kinh nghiệm để dẫn các chuyến du lịch tại Nhật Bản.</em>"
      },
      {
        "question": "______ a mineral-rich spring was discovered nearby, Hotel Denzali became a popular tourist destination.",
        "options": {
          "A": "That",
          "B": "After",
          "C": "How",
          "D": "Every"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. After</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu có 2 mệnh đề nối theo trình tự thời gian – nguyên nhân: suối giàu khoáng chất được phát hiện gần đó → khách sạn trở thành điểm du lịch nổi tiếng.<br>• <strong>Lý do chọn:</strong> Liên từ chỉ thời gian <strong>After</strong> (sau khi) nối mượt mà hai mệnh đề quá khứ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. That</strong> (không nối hai mệnh đề trạng ngữ ngăn cách bởi dấu phẩy)<br>&nbsp;&nbsp;– <strong>C. How</strong> (như thế nào — sai cấu trúc và nghĩa)<br>&nbsp;&nbsp;– <strong>D. Every</strong> (từ hạn định — phải đi ngay trước danh từ đếm được số ít, không đứng trước <code>a</code>).<br><strong>Dịch câu:</strong> <em>Sau khi một con suối giàu khoáng chất được phát hiện gần đó, Khách sạn Denzali đã trở thành một điểm đến du lịch nổi tiếng.</em>"
      },
      {
        "question": "To save time, download your tickets to your mobile phone ______ arriving at the venue.",
        "options": {
          "A": "since",
          "B": "before",
          "C": "although",
          "D": "without"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. before</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Để tiết kiệm thời gian, hãy tải vé về điện thoại ______ đến địa điểm tổ chức (phía sau là <code>V-ing</code>: <code>arriving</code>).<br>• <strong>Lý do chọn:</strong> <strong>before</strong> + <code>V-ing</code> (trước khi đến) hợp logic hoàn toàn với mục đích tiết kiệm thời gian.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. since</strong> (kể từ khi — không khớp thì và nghĩa)<br>&nbsp;&nbsp;– <strong>C. although</strong> (mặc dù — sai logic)<br>&nbsp;&nbsp;– <strong>D. without</strong> (mà không — vô nghĩa).<br><strong>Dịch câu:</strong> <em>Để tiết kiệm thời gian, hãy tải vé về điện thoại di động trước khi đến địa điểm tổ chức.</em>"
      },
      {
        "question": "Several companies have already ______ bids to paint logos on our delivery trucks.",
        "options": {
          "A": "submit",
          "B": "submission",
          "C": "submitted",
          "D": "submitting"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. submitted</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước có trợ động từ thì Hiện tại hoàn thành <code>have already</code> (<code>S + have / has + already + V3/ed</code>) và phía sau có tân ngữ <code>bids</code>.<br>• <strong>Lý do chọn:</strong> Cần phân từ hai <code>V3/ed</code> → chọn <strong>submitted</strong> (đã nộp hồ sơ dự thầu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. submit</strong> (động từ nguyên mẫu <code>V0</code>)<br>&nbsp;&nbsp;– <strong>B. submission</strong> (danh từ: sự nộp)<br>&nbsp;&nbsp;– <strong>D. submitting</strong> (dạng <code>V-ing</code>, không đi trực tiếp sau <code>have already</code>).<br><strong>Dịch câu:</strong> <em>Một số công ty đã nộp hồ sơ dự thầu để sơn logo lên các xe tải giao hàng của chúng tôi.</em>"
      },
      {
        "question": "The jewel-toned fabrics featured in Norfolk Fashion's spring collection gave the ______ a luxurious look.",
        "options": {
          "A": "marks",
          "B": "portions",
          "C": "types",
          "D": "garments"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. garments</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu nói về chất liệu vải tông màu đá quý (<code>jewel-toned fabrics</code>) trong bộ sưu tập thời trang mùa xuân (<code>spring collection</code>) mang lại vẻ sang trọng cho ______.<br>• <strong>Lý do chọn:</strong> <strong>garments</strong> (trang phục, quần áo may mặc) là từ vựng chuyên ngành thời trang khớp 100% ngữ cảnh.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. marks</strong> (vết, dấu hiệu — sai nghĩa)<br>&nbsp;&nbsp;– <strong>B. portions</strong> (khẩu phần, phần — sai nghĩa)<br>&nbsp;&nbsp;– <strong>C. types</strong> (các loại — quá mơ hồ).<br><strong>Dịch câu:</strong> <em>Các loại vải tông màu đá quý xuất hiện trong bộ sưu tập mùa xuân của Norfolk Fashion đã mang lại vẻ sang trọng cho các trang phục.</em>"
      },
      {
        "question": "Please do not share your resident access code with ______ living in communities other than Arbor Hill Apartments.",
        "options": {
          "A": "anyone",
          "B": "either",
          "C": "most",
          "D": "each"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. anyone</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu mệnh lệnh phủ định (<code>do not share ... with ______</code>) đứng trước cụm rút gọn chủ động chỉ người <code>living in communities...</code>.<br>• <strong>Lý do chọn:</strong> <strong>anyone</strong> (bất kỳ ai) dùng chuẩn trong câu phủ định để chỉ người không xác định → <code>with anyone living in...</code>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. either</strong> (một trong hai — không có 2 đối tượng được nhắc tới)<br>&nbsp;&nbsp;– <strong>C. most</strong> (hầu hết — thiếu danh từ hoặc <code>of</code> đi kèm)<br>&nbsp;&nbsp;– <strong>D. each</strong> (mỗi — không đứng một mình trước <code>living</code> chỉ người chung chung).<br><strong>Dịch câu:</strong> <em>Vui lòng không chia sẻ mã ra vào dành cho cư dân của bạn với bất kỳ ai sinh sống tại các khu dân cư khác ngoài Chung cư Arbor Hill.</em>"
      },
      {
        "question": "The social media specialist should always be looking for ways to make people more ______ of the Zintaman brand.",
        "options": {
          "A": "concise",
          "B": "aware",
          "C": "precious",
          "D": "defined"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. aware</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>make people more</code> và ngay trước giới từ <code>of</code> (<code>of the Zintaman brand</code>).<br>• <strong>Lý do chọn:</strong> Cấu trúc cố định cực phổ biến trong TOEIC: <code>be / make sb aware of sth</code> (biết đến / nhận thức về điều gì) → chọn <strong>aware</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. concise</strong> (ngắn gọn, súc tích — không đi với <code>of</code>)<br>&nbsp;&nbsp;– <strong>C. precious</strong> (quý giá — sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. defined</strong> (được xác định — không đi với <code>of</code>).<br><strong>Dịch câu:</strong> <em>Chuyên viên truyền thông mạng xã hội nên luôn tìm cách giúp mọi người biết đến thương hiệu Zintaman nhiều hơn.</em>"
      },
      {
        "question": "All Tayton residents ______ their unwanted appliances at the public works facility for a small fee.",
        "options": {
          "A": "can discard",
          "B": "have been discarded",
          "C": "to be discarding",
          "D": "discarding"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. can discard</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chủ ngữ chỉ người <code>All Tayton residents</code> (tất cả cư dân Tayton), phía sau là tân ngữ trực tiếp <code>their unwanted appliances</code> (các thiết bị không còn dùng) và cả câu chưa có động từ chính.<br>• <strong>Lý do chọn:</strong> Cần một động từ chính ở thể chủ động → chọn động từ khiếm khuyết + <code>V0</code> là <strong>can discard</strong> (có thể vứt bỏ).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. have been discarded</strong> (thể bị động — sai vì cư dân là chủ thể thực hiện hành động và phía sau có tân ngữ)<br>&nbsp;&nbsp;– <strong>C. to be discarding</strong> (dạng <code>to-V</code>, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>D. discarding</strong> (dạng <code>V-ing</code>, không làm động từ chính).<br><strong>Dịch câu:</strong> <em>Tất cả cư dân Tayton có thể mang bỏ các thiết bị gia dụng không còn dùng tại cơ sở công trình công cộng với một khoản phí nhỏ.</em>"
      },
      {
        "question": "Following numerous requests from customers, Manilla Lunchbox has ______ added vegetarian options to its menu.",
        "options": {
          "A": "extremely",
          "B": "typically",
          "C": "finally",
          "D": "closely"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. finally</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vế đầu nêu <code>Following numerous requests from customers</code> (sau rất nhiều yêu cầu từ khách hàng) → nhà hàng cuối cùng cũng đã bổ sung món chay.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>finally</strong> (cuối cùng thì) khớp chính xác với ngữ cảnh đáp ứng mong đợi sau nhiều lần yêu cầu.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. extremely</strong> (cực kỳ — thường bổ nghĩa cho tính từ/trạng từ, không bổ nghĩa cho <code>added</code>)<br>&nbsp;&nbsp;– <strong>B. typically</strong> (thông thường — không hợp với thì Hiện tại hoàn thành <code>has ... added</code>)<br>&nbsp;&nbsp;– <strong>D. closely</strong> (chặt chẽ, kỹ lưỡng — không đi với <code>added</code>).<br><strong>Dịch câu:</strong> <em>Sau rất nhiều yêu cầu từ khách hàng, Manilla Lunchbox cuối cùng cũng đã bổ sung các món chay vào thực đơn của mình.</em>"
      },
      {
        "question": "Crutchfield Heating and Cooling installs gas, oil, and electric furnaces from the industry's ______ manufacturers.",
        "options": {
          "A": "leading",
          "B": "leader",
          "C": "leads",
          "D": "leadership"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. leading</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa sở hữu cách <code>the industry's</code> và danh từ số nhiều <code>manufacturers</code> (các nhà sản xuất) → cần một tính từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Chọn tính từ <strong>leading</strong> (hàng đầu) → cụm <code>leading manufacturers</code> (các nhà sản xuất hàng đầu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. leader</strong> (danh từ chỉ người/đơn vị: người dẫn đầu)<br>&nbsp;&nbsp;– <strong>C. leads</strong> (động từ chia ngôi thứ ba số ít)<br>&nbsp;&nbsp;– <strong>D. leadership</strong> (danh từ: khả năng lãnh đạo).<br><strong>Dịch câu:</strong> <em>Crutchfield Heating and Cooling lắp đặt các lò sưởi chạy bằng khí đốt, dầu và điện từ các nhà sản xuất hàng đầu trong ngành.</em>"
      },
      {
        "question": "To reduce stress and ______ productivity, Sciallo Corp. offers free lunchtime fitness classes to its employees.",
        "options": {
          "A": "distribute",
          "B": "boost",
          "C": "sweat",
          "D": "tone"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. boost</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống là động từ nguyên mẫu song song với <code>reduce stress</code> (giảm căng thẳng) và đứng trước tân ngữ <code>productivity</code> (năng suất làm việc).<br>• <strong>Lý do chọn:</strong> Cụm từ cố định cực hay gặp trong TOEIC: <code>boost productivity</code> (thúc đẩy / tăng năng suất) → chọn <strong>boost</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. distribute</strong> (phân phối — không đi với <code>productivity</code>)<br>&nbsp;&nbsp;– <strong>C. sweat</strong> (đổ mồ hôi — sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. tone</strong> (làm săn chắc cơ — không đi với <code>productivity</code>).<br><strong>Dịch câu:</strong> <em>Để giảm căng thẳng và thúc đẩy năng suất làm việc, Sciallo Corp. cung cấp các lớp tập thể dục giờ nghỉ trưa miễn phí cho nhân viên.</em>"
      },
      {
        "question": "Yoshimi Fashion customers ______ a secure online shopping experience.",
        "options": {
          "A": "are guaranteed",
          "B": "to guarantee",
          "C": "guaranteeing",
          "D": "having guaranteed"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. are guaranteed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu có chủ ngữ số nhiều <code>Yoshimi Fashion customers</code> (khách hàng của Yoshimi Fashion) và chưa có động từ chính chia thì.<br>• <strong>Lý do chọn:</strong> Chỉ có phương án A là động từ chính chia thì (thể bị động Hiện tại đơn <code>S + are + V3/ed</code> với động từ 2 tân ngữ <code>guarantee sb sth</code> → <code>customers are guaranteed sth</code>: khách hàng được đảm bảo...).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. to guarantee</strong> (dạng <code>to + V0</code>, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>C. guaranteeing</strong> (dạng <code>V-ing</code>, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>D. having guaranteed</strong> (phân từ hoàn thành, không làm động từ chính).<br><strong>Dịch câu:</strong> <em>Khách hàng của Yoshimi Fashion được đảm bảo một trải nghiệm mua sắm trực tuyến an toàn.</em>"
      },
      {
        "question": "Using last year's record profits, Mr. Shakar was able to invest ______ a new grocery delivery service.",
        "options": {
          "A": "about",
          "B": "near",
          "C": "in",
          "D": "of"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. in</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay sau động từ <code>invest</code> (đầu tư) và trước danh từ <code>a new grocery delivery service</code>.<br>• <strong>Lý do chọn:</strong> Cụm động từ – giới từ cố định: <code>invest in + N</code> (đầu tư vào lĩnh vực / dự án nào đó) → chọn <strong>in</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. about</strong> (không đi với <code>invest</code>)<br>&nbsp;&nbsp;– <strong>B. near</strong> (gần — sai giới từ)<br>&nbsp;&nbsp;– <strong>D. of</strong> (không đi với <code>invest</code>).<br><strong>Dịch câu:</strong> <em>Sử dụng khoản lợi nhuận kỷ lục của năm ngoái, ông Shakar đã có thể đầu tư vào một dịch vụ giao hàng tạp hóa mới.</em>"
      },
      {
        "question": "Central Oregon Power must renew the ______ at least 30 days before the current one expires.",
        "options": {
          "A": "contractor",
          "B": "contract",
          "C": "contracting",
          "D": "contracted"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. contract</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>renew the</code> (gia hạn...) và phía sau có cụm <code>before the current one expires</code> (trước khi cái hiện tại hết hạn).<br>• <strong>Lý do chọn:</strong> Cần danh từ chỉ vật/văn bản có thể gia hạn và hết hạn → chọn <strong>contract</strong> (hợp đồng).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. contractor</strong> (danh từ chỉ người/công ty: nhà thầu — không đi với <code>renew</code> hay <code>expires</code>)<br>&nbsp;&nbsp;– <strong>C. contracting</strong> (dạng <code>V-ing</code>)<br>&nbsp;&nbsp;– <strong>D. contracted</strong> (động từ dạng <code>V2/ed</code> / <code>V3/ed</code>).<br><strong>Dịch câu:</strong> <em>Central Oregon Power phải gia hạn hợp đồng ít nhất 30 ngày trước khi hợp đồng hiện tại hết hạn.</em>"
      },
      {
        "question": "Please park on the west side of the building ______ parking spaces closer to the entrance can be used by customers.",
        "options": {
          "A": "instead of",
          "B": "so that",
          "C": "resulting from",
          "D": "as if"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. so that</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là một mệnh đề hoàn chỉnh chứa động từ khiếm khuyết <code>can be used</code> chỉ mục đích (để các chỗ đỗ gần lối vào dành cho khách hàng).<br>• <strong>Lý do chọn:</strong> Liên từ chỉ mục đích <strong>so that</strong> + <code>S + can / will + V0</code> (để mà) khớp hoàn toàn ngữ pháp và logic.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. instead of</strong> (giới từ: thay vì — chỉ đi với <code>N / V-ing</code>)<br>&nbsp;&nbsp;– <strong>C. resulting from</strong> (cụm phân từ: bắt nguồn từ — đi với danh từ, sai cấu trúc)<br>&nbsp;&nbsp;– <strong>D. as if</strong> (như thể là — sai nghĩa).<br><strong>Dịch câu:</strong> <em>Vui lòng đỗ xe ở phía tây tòa nhà để những chỗ đỗ xe gần lối vào hơn có thể được dành cho khách hàng sử dụng.</em>"
      },
      {
        "question": "The report was authored ______ by Chae-Won Sohn in the research department and by Ray Hahn, the head of marketing.",
        "options": {
          "A": "joint",
          "B": "joints",
          "C": "jointed",
          "D": "jointly"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. jointly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu bị động <code>The report was authored</code> đã hoàn chỉnh, phía sau có hai tác giả nối bởi <code>and</code> → chỗ trống cần trạng từ bổ nghĩa cho động từ <code>authored</code>.<br>• <strong>Lý do chọn:</strong> Chọn trạng từ <strong>jointly</strong> (cùng nhau, đồng tác giả).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. joint</strong> (tính từ: chung)<br>&nbsp;&nbsp;– <strong>B. joints</strong> (danh từ số nhiều: khớp nối)<br>&nbsp;&nbsp;– <strong>C. jointed</strong> (tính từ: có khớp nối).<br><strong>Dịch câu:</strong> <em>Báo cáo được đồng biên soạn bởi Chae-Won Sohn ở phòng nghiên cứu và Ray Hahn, trưởng phòng tiếp thị.</em>"
      },
      {
        "question": "The Teason Resort offers ______ activities for children and adults throughout the day.",
        "options": {
          "A": "capable",
          "B": "dense",
          "C": "absent",
          "D": "numerous"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. numerous</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Khu nghỉ dưỡng cung cấp ______ <code>activities</code> (các hoạt động) cho trẻ em và người lớn suốt cả ngày.<br>• <strong>Lý do chọn:</strong> Tính từ <strong>numerous</strong> (rất nhiều, đa dạng — đi với danh từ đếm được số nhiều) hợp nghĩa nhất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. capable</strong> (có năng lực — dùng cho người hoặc thiết bị)<br>&nbsp;&nbsp;– <strong>B. dense</strong> (dày đặc, rậm rạp — dùng cho sương mù, rừng, dân cư)<br>&nbsp;&nbsp;– <strong>C. absent</strong> (vắng mặt — sai nghĩa).<br><strong>Dịch câu:</strong> <em>Khu nghỉ dưỡng Teason cung cấp rất nhiều hoạt động cho trẻ em và người lớn suốt cả ngày.</em>"
      },
      {
        "question": "Because the museum receives generous donations, it ______ raises the price of admission tickets.",
        "options": {
          "A": "nearly",
          "B": "likely",
          "C": "generally",
          "D": "rarely"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. rarely</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vế nguyên nhân nêu bảo tàng nhận được các khoản quyên góp hào phóng (<code>generous donations</code>) → kết quả là họ ít khi phải tăng giá vé vào cửa.<br>• <strong>Lý do chọn:</strong> Trạng từ tần suất <strong>rarely</strong> (hiếm khi) khớp hoàn toàn mạch nguyên nhân – kết quả.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. nearly</strong> (gần như — không hợp nghĩa trước <code>raises</code>)<br>&nbsp;&nbsp;– <strong>B. likely</strong> (có khả năng — trái nghĩa hoàn toàn)<br>&nbsp;&nbsp;– <strong>C. generally</strong> (nhìn chung, thường — trái nghĩa với việc nhận nhiều tài trợ).<br><strong>Dịch câu:</strong> <em>Nhờ nhận được những khoản quyên góp hào phóng, bảo tàng hiếm khi tăng giá vé vào cửa.</em>"
      },
      {
        "question": "Global Data LLC will promote Hae-In Ahn to Chief Financial Officer ______ June 1.",
        "options": {
          "A": "effective",
          "B": "effecting",
          "C": "effected",
          "D": "effect"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. effective</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước mốc ngày cụ thể <code>June 1</code> trong thông báo bổ nhiệm nhân sự.<br>• <strong>Lý do chọn:</strong> Cụm cố định kinh điển trong TOEIC: <code>effective + [ngày tháng]</code> (có hiệu lực từ ngày...) → chọn <strong>effective</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. effecting</strong> (dạng <code>V-ing</code>)<br>&nbsp;&nbsp;– <strong>C. effected</strong> (động từ dạng <code>V2/ed</code> / <code>V3/ed</code>)<br>&nbsp;&nbsp;– <strong>D. effect</strong> (danh từ: hiệu quả / hiệu lực — không đứng trực tiếp trước ngày tháng).<br><strong>Dịch câu:</strong> <em>Công ty Global Data LLC sẽ thăng chức cho Hae-In Ahn lên vị trí Giám đốc Tài chính, có hiệu lực từ ngày 1 tháng 6.</em>"
      },
      {
        "question": "The upcoming focus group will be an online meeting during ______ each participant can join via a videoconferencing program.",
        "options": {
          "A": "through",
          "B": "there",
          "C": "which",
          "D": "who"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. which</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía trước là danh từ chỉ vật/sự kiện <code>an online meeting</code> theo sau bởi giới từ <code>during</code>, và phía sau là một mệnh đề hoàn chỉnh.<br>• <strong>Lý do chọn:</strong> Cấu trúc giới từ + đại từ quan hệ chỉ vật: <code>during which</code> (= trong cuộc họp đó) → chọn <strong>which</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. through</strong> (giới từ — không đi sau giới từ <code>during</code>)<br>&nbsp;&nbsp;– <strong>B. there</strong> (trạng từ — không nối hai mệnh đề)<br>&nbsp;&nbsp;– <strong>D. who</strong> (chỉ người, không dùng cho <code>an online meeting</code> và không đứng sau giới từ).<br><strong>Dịch câu:</strong> <em>Buổi thảo luận nhóm sắp tới sẽ là một cuộc họp trực tuyến, trong đó mỗi người tham gia có thể kết nối qua một phần mềm hội nghị truyền hình.</em>"
      },
      {
        "question": "Patricia Park developed a proprietary ______ for Sprayeze, an all-organic cleaning compound.",
        "options": {
          "A": "menu",
          "B": "formula",
          "C": "article",
          "D": "decision"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. formula</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu nói về việc phát triển một ______ độc quyền (<code>proprietary</code>) cho <code>Sprayeze</code> — một hợp chất tẩy rửa hoàn toàn hữu cơ (<code>cleaning compound</code>).<br>• <strong>Lý do chọn:</strong> Cụm từ chuyên ngành: <code>proprietary formula</code> (công thức độc quyền) → chọn <strong>formula</strong>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. menu</strong> (thực đơn — sai lĩnh vực)<br>&nbsp;&nbsp;– <strong>C. article</strong> (bài báo — sai nghĩa)<br>&nbsp;&nbsp;– <strong>D. decision</strong> (quyết định — không hợp với hợp chất tẩy rửa).<br><strong>Dịch câu:</strong> <em>Patricia Park đã phát triển một công thức độc quyền cho Sprayeze, một hợp chất tẩy rửa hoàn toàn hữu cơ.</em>"
      },
      {
        "question": "Rayel Pharmaceutical provides a list of its ______ and their affiliations on its Web site.",
        "options": {
          "A": "research",
          "B": "researching",
          "C": "researched",
          "D": "researchers"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. researchers</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau <code>a list of its</code> và được thay thế ngay phía sau bằng tính từ sở hữu số nhiều <code>their affiliations</code> (đơn vị trực thuộc của họ).<br>• <strong>Lý do chọn:</strong> Cần danh từ số nhiều chỉ người tương ứng với <code>their</code> → chọn <strong>researchers</strong> (các nhà nghiên cứu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. research</strong> (danh từ không đếm được: công trình nghiên cứu — không khớp với <code>their affiliations</code>)<br>&nbsp;&nbsp;– <strong>B. researching</strong> (dạng <code>V-ing</code>)<br>&nbsp;&nbsp;– <strong>C. researched</strong> (động từ dạng <code>V2/ed</code> / <code>V3/ed</code>).<br><strong>Dịch câu:</strong> <em>Công ty Dược phẩm Rayel cung cấp danh sách các nhà nghiên cứu cùng đơn vị trực thuộc của họ trên trang web của công ty.</em>"
      }
    ]
  },
  {
    "id": 13,
    "title": "ETS 2024 - TEST 09",
    "questions": [
      {
        "question": "Mr. Liu is known for negotiating employee disputes ______.",
        "options": {
          "A": "calm",
          "B": "calmly",
          "C": "calmest",
          "D": "calmness"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. calmly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống có cụm động từ + tân ngữ <em>negotiating employee disputes</em> (đàm phán các tranh chấp của nhân viên), cần một thành phần bổ nghĩa cho động từ <em>negotiating</em>.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>calmly</strong> (một cách bình tĩnh) phù hợp để bổ nghĩa cho hành động đàm phán.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. calm</strong> (tính từ / danh từ / động từ: bình tĩnh, không bổ nghĩa cho động từ thường ở cuối câu)<br>&nbsp;&nbsp;– <strong>C. calmest</strong> (tính từ so sánh nhất: bình tĩnh nhất)<br>&nbsp;&nbsp;– <strong>D. calmness</strong> (danh từ: sự bình tĩnh).<br><strong>Dịch câu:</strong> <em>Ông Liu nổi tiếng vì đàm phán các tranh chấp của nhân viên một cách bình tĩnh.</em>"
      },
      {
        "question": "The city is accepting proposals for the redesign of Oshida Public Park ______ January 25.",
        "options": {
          "A": "when",
          "B": "until",
          "C": "a few",
          "D": "whether"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. until</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là mốc thời gian cụ thể <em>January 25</em> (ngày 25 tháng 1), trước đó là hành động kéo dài <em>is accepting proposals</em> (đang tiếp nhận đề xuất).<br>• <strong>Lý do chọn:</strong> Giới từ chỉ thời gian <strong>until</strong> (cho đến khi) đi với mốc thời gian để chỉ thời hạn tiếp nhận đề xuất.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. when</strong> (liên từ: khi, cần đi với mệnh đề chứ không đứng trước danh từ chỉ ngày)<br>&nbsp;&nbsp;– <strong>C. a few</strong> (từ hạn định: một vài, đi với danh từ đếm được số nhiều)<br>&nbsp;&nbsp;– <strong>D. whether</strong> (liên từ: liệu rằng, dùng với mệnh đề).<br><strong>Dịch câu:</strong> <em>Thành phố đang tiếp nhận các đề xuất thiết kế lại Công viên Công cộng Oshida cho đến ngày 25 tháng 1.</em>"
      },
      {
        "question": "Sales ______ maintain client files and provide logistical support.",
        "options": {
          "A": "assists",
          "B": "assisted",
          "C": "assisting",
          "D": "assistants"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. assistants</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau danh từ <em>Sales</em> và trước động từ chia ở số nhiều <em>maintain ... and provide ...</em>, đóng vai trò là danh từ chính của cụm chủ ngữ số nhiều.<br>• <strong>Lý do chọn:</strong> Danh từ chỉ người số nhiều <strong>assistants</strong> ghép thành <em>Sales assistants</em> (trợ lý kinh doanh), hòa hợp với động từ số nhiều <em>maintain</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. assists</strong> (động từ ngôi thứ ba số ít: hỗ trợ)<br>&nbsp;&nbsp;– <strong>B. assisted</strong> (động từ ở dạng V2/ed hoặc V3/ed)<br>&nbsp;&nbsp;– <strong>C. assisting</strong> (dạng V-ing).<br><strong>Dịch câu:</strong> <em>Các trợ lý kinh doanh quản lý hồ sơ khách hàng và cung cấp hỗ trợ hậu cần.</em>"
      },
      {
        "question": "Tonight at Harbor Falls Library, writer Delroy Greene will be ______ stories from his childhood in Jamaica.",
        "options": {
          "A": "dividing",
          "B": "sharing",
          "C": "using",
          "D": "awarding"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. sharing</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Tân ngữ phía sau là <em>stories from his childhood in Jamaica</em> (những câu chuyện thời thơ ấu ở Jamaica) tại buổi giao lưu ở thư viện.<br>• <strong>Lý do chọn:</strong> Động từ <strong>sharing</strong> (chia sẻ) kết hợp tự nhiên thành cụm <em>share stories</em> (chia sẻ những câu chuyện).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. dividing</strong> (chia tách, phân chia)<br>&nbsp;&nbsp;– <strong>C. using</strong> (sử dụng)<br>&nbsp;&nbsp;– <strong>D. awarding</strong> (trao thưởng).<br><strong>Dịch câu:</strong> <em>Tối nay tại Thư viện Harbor Falls, nhà văn Delroy Greene sẽ chia sẻ những câu chuyện từ thời thơ ấu của ông ở Jamaica.</em>"
      },
      {
        "question": "Mr. Kam has invited all staff members to attend ______ retirement party.",
        "options": {
          "A": "he",
          "B": "his",
          "C": "him",
          "D": "himself"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. his</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm danh từ <em>retirement party</em> (tiệc nghỉ hưu); chủ ngữ là <em>Mr. Kam</em> (ngôi thứ ba số ít, nam).<br>• <strong>Lý do chọn:</strong> Tính từ sở hữu <strong>his</strong> (của ông ấy) đứng trước cụm danh từ để chỉ sở hữu.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. he</strong> (đại từ chủ ngữ: anh ấy/ông ấy)<br>&nbsp;&nbsp;– <strong>C. him</strong> (đại từ tân ngữ)<br>&nbsp;&nbsp;– <strong>D. himself</strong> (đại từ phản thân: chính ông ấy).<br><strong>Dịch câu:</strong> <em>Ông Kam đã mời tất cả nhân viên tham dự bữa tiệc nghỉ hưu của ông.</em>"
      },
      {
        "question": "Stanley Point Theater in downtown Detroit will produce four plays and three ______ next season.",
        "options": {
          "A": "actors",
          "B": "audiences",
          "C": "tickets",
          "D": "musicals"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. musicals</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ <em>produce</em> (dàn dựng/sản xuất) đi với tân ngữ song song <em>four plays and three ______</em> (bốn vở kịch và ba...).<br>• <strong>Lý do chọn:</strong> Danh từ <strong>musicals</strong> (vở nhạc kịch) cùng loại hình sân khấu mà nhà hát dàn dựng, phù hợp với <em>plays</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. actors</strong> (diễn viên)<br>&nbsp;&nbsp;– <strong>B. audiences</strong> (khán giả)<br>&nbsp;&nbsp;– <strong>C. tickets</strong> (vé).<br><strong>Dịch câu:</strong> <em>Nhà hát Stanley Point ở trung tâm thành phố Detroit sẽ dàn dựng bốn vở kịch và ba vở nhạc kịch vào mùa tới.</em>"
      },
      {
        "question": "There is enough money ______ in the budget to cover travel expenses.",
        "options": {
          "A": "remains",
          "B": "remainder",
          "C": "remained",
          "D": "remaining"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. remaining</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu đã có động từ chính <em>is</em> (trong cấu trúc <em>There is enough money...</em>); chỗ trống đứng sau danh từ <em>money</em> để bổ nghĩa cho nó (số tiền còn lại trong ngân sách).<br>• <strong>Lý do chọn:</strong> Hiện tại phân từ / tính từ <strong>remaining</strong> (còn lại) dùng sau danh từ (rút gọn mệnh đề quan hệ dạng chủ động: <em>that remains</em> → <em>remaining</em>) với nghĩa “còn lại”.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. remains</strong> (động từ chia ở hiện tại đơn hoặc danh từ số nhiều: phần còn lại, không hợp cấu trúc sau <em>money</em>)<br>&nbsp;&nbsp;– <strong>B. remainder</strong> (danh từ số ít: phần còn lại)<br>&nbsp;&nbsp;– <strong>C. remained</strong> (động từ ở dạng V2/ed hoặc V3/ed; <em>remain</em> là nội động từ nên không dùng dạng bị động V3/ed).<br><strong>Dịch câu:</strong> <em>Có đủ tiền còn lại trong ngân sách để trang trải các chi phí đi lại.</em>"
      },
      {
        "question": "Romm Industries staff trained nine new associates who were hired ______ the same day.",
        "options": {
          "A": "as",
          "B": "into",
          "C": "on",
          "D": "once"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. on</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm chỉ ngày <em>the same day</em> (cùng một ngày).<br>• <strong>Lý do chọn:</strong> Giới từ <strong>on</strong> dùng trước danh từ chỉ ngày cụ thể, tạo thành cụm cố định <em>on the same day</em> (vào cùng ngày).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. as</strong> (như là / khi)<br>&nbsp;&nbsp;– <strong>B. into</strong> (vào trong)<br>&nbsp;&nbsp;– <strong>D. once</strong> (một lần / một khi).<br><strong>Dịch câu:</strong> <em>Nhân viên của Romm Industries đã đào tạo chín cộng sự mới được tuyển dụng vào cùng một ngày.</em>"
      },
      {
        "question": "Taylor Kanagawa wrote several books on effective team management ______ his 40-year career at Sapp Publishers Ltd.",
        "options": {
          "A": "between",
          "B": "while",
          "C": "beside",
          "D": "during"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. during</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm danh từ chỉ một giai đoạn thời gian <em>his 40-year career</em> (sự nghiệp 40 năm của ông ấy).<br>• <strong>Lý do chọn:</strong> Giới từ <strong>during</strong> (trong suốt) đứng trước cụm danh từ chỉ khoảng thời gian/sự kiện để diễn tả hành động xảy ra trong quãng thời gian đó.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. between</strong> (giữa hai đối tượng/mốc thời gian)<br>&nbsp;&nbsp;– <strong>B. while</strong> (liên từ: trong khi, phải đi với mệnh đề hoặc V-ing, không đi với cụm danh từ)<br>&nbsp;&nbsp;– <strong>C. beside</strong> (bên cạnh).<br><strong>Dịch câu:</strong> <em>Taylor Kanagawa đã viết nhiều cuốn sách về quản lý nhóm hiệu quả trong suốt sự nghiệp 40 năm của ông tại Sapp Publishers Ltd.</em>"
      },
      {
        "question": "The community clinic project is designed to improve health ______ in isolated areas.",
        "options": {
          "A": "outcomes",
          "B": "reasons",
          "C": "corrections",
          "D": "grades"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. outcomes</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm danh từ <em>improve health ______ in isolated areas</em> nói về mục tiêu của dự án phòng khám cộng đồng.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>outcomes</strong> (kết quả) kết hợp thành thuật ngữ y tế phổ biến <em>health outcomes</em> (các kết quả về sức khỏe).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. reasons</strong> (lý do)<br>&nbsp;&nbsp;– <strong>C. corrections</strong> (sự sửa chữa, hiệu đính)<br>&nbsp;&nbsp;– <strong>D. grades</strong> (cấp bậc, điểm số).<br><strong>Dịch câu:</strong> <em>Dự án phòng khám cộng đồng được thiết kế để cải thiện các kết quả về sức khỏe ở những khu vực hẻo lánh.</em>"
      },
      {
        "question": "Jingshen Airlines announced that it will be hiring 200 ______ employees next year.",
        "options": {
          "A": "add",
          "B": "adding",
          "C": "additional",
          "D": "additionally"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. additional</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng giữa số từ <em>200</em> và danh từ số nhiều <em>employees</em> (nhân viên), cần một tính từ bổ nghĩa cho danh từ.<br>• <strong>Lý do chọn:</strong> Tính từ <strong>additional</strong> (thêm, bổ sung) đứng trước <em>employees</em> để chỉ “200 nhân viên bổ sung”.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. add</strong> (động từ nguyên thể V0: thêm vào)<br>&nbsp;&nbsp;– <strong>B. adding</strong> (dạng V-ing)<br>&nbsp;&nbsp;– <strong>D. additionally</strong> (trạng từ: ngoài ra, thêm vào đó).<br><strong>Dịch câu:</strong> <em>Hãng hàng không Jingshen thông báo rằng họ sẽ tuyển dụng thêm 200 nhân viên vào năm tới.</em>"
      },
      {
        "question": "The customer was impressed by how ______ Mr. Schmid operated the complicated machinery.",
        "options": {
          "A": "skillfully",
          "B": "primarily",
          "C": "obviously",
          "D": "richly"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. skillfully</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>how + trạng từ + chủ ngữ + động từ (operated the complicated machinery)</em> diễn tả mức độ ấn tượng khi vận hành máy móc phức tạp.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>skillfully</strong> (một cách điêu luyện, khéo léo) phù hợp với ngữ cảnh gây ấn tượng khi vận hành thiết bị phức tạp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. primarily</strong> (chủ yếu)<br>&nbsp;&nbsp;– <strong>C. obviously</strong> (rõ ràng)<br>&nbsp;&nbsp;– <strong>D. richly</strong> (phong phú, dồi dào).<br><strong>Dịch câu:</strong> <em>Khách hàng rất ấn tượng trước cách ông Schmid vận hành máy móc phức tạp một cách điêu luyện.</em>"
      },
      {
        "question": "Staff are invited to participate in a ______ of social events during the first week of May.",
        "options": {
          "A": "series",
          "B": "status",
          "C": "theory",
          "D": "guest"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. series</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>a ______ of social events</em> (một ... các sự kiện giao lưu) diễn ra trong tuần đầu tháng Năm.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>series</strong> tạo thành cụm cố định <em>a series of + danh từ số nhiều</em> (một chuỗi/loạt các...).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. status</strong> (trạng thái, địa vị)<br>&nbsp;&nbsp;– <strong>C. theory</strong> (lý thuyết)<br>&nbsp;&nbsp;– <strong>D. guest</strong> (khách mời).<br><strong>Dịch câu:</strong> <em>Nhân viên được mời tham gia vào một chuỗi các sự kiện giao lưu trong tuần đầu tiên của tháng Năm.</em>"
      },
      {
        "question": "The contract states that Solcus Corporation will be ______ for any costs resulting from work delays.",
        "options": {
          "A": "accountable",
          "B": "manageable",
          "C": "knowledgeable",
          "D": "flexible"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. accountable</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>will be ______ for any costs</em> nói về trách nhiệm pháp lý theo hợp đồng đối với các chi phí phát sinh.<br>• <strong>Lý do chọn:</strong> Tính từ <strong>accountable</strong> đi với giới từ <em>for</em> (<em>be accountable for</em>: chịu trách nhiệm về) hoàn toàn phù hợp ngữ pháp và ngữ nghĩa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. manageable</strong> (có thể quản lý/xử lý được)<br>&nbsp;&nbsp;– <strong>C. knowledgeable</strong> (am hiểu, có kiến thức)<br>&nbsp;&nbsp;– <strong>D. flexible</strong> (linh hoạt).<br><strong>Dịch câu:</strong> <em>Hợp đồng quy định rằng Tập đoàn Solcus sẽ chịu trách nhiệm cho mọi chi phí phát sinh từ việc chậm trễ công việc.</em>"
      },
      {
        "question": "Author Minh Phan's latest novel was ______ influenced by Vietnamese folk stories.",
        "options": {
          "A": "heavy",
          "B": "heavily",
          "C": "heaviest",
          "D": "heavier"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. heavily</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa trợ động từ <em>was</em> và phân từ bị động <em>influenced</em> (V3/ed), cần trạng từ bổ nghĩa cho động từ.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>heavily</strong> (mạnh mẽ, sâu sắc) kết hợp tự nhiên thành cụm <em>heavily influenced by</em> (chịu ảnh hưởng sâu sắc bởi).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. heavy</strong> (tính từ gốc: nặng)<br>&nbsp;&nbsp;– <strong>C. heaviest</strong> (tính từ so sánh nhất)<br>&nbsp;&nbsp;– <strong>D. heavier</strong> (tính từ so sánh hơn).<br><strong>Dịch câu:</strong> <em>Cuốn tiểu thuyết mới nhất của tác giả Minh Phan chịu ảnh hưởng sâu sắc từ các truyện dân gian Việt Nam.</em>"
      },
      {
        "question": "Tourists are expected to flock to the Sorachi Discovery Museum when it opens ______ in Mikasa, Hokkaido.",
        "options": {
          "A": "soon",
          "B": "as",
          "C": "almost",
          "D": "initial"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. soon</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề thời gian <em>when it opens ______ in Mikasa, Hokkaido</em> cần một trạng từ chỉ thời gian bổ nghĩa cho động từ <em>opens</em>.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>soon</strong> (sớm, sắp tới) hợp nghĩa và cấu trúc: khi bảo tàng sớm khai trương.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. as</strong> (giới từ/liên từ: như, khi)<br>&nbsp;&nbsp;– <strong>C. almost</strong> (trạng từ chỉ mức độ: hầu như, gần như, không đứng một mình sau động từ để chỉ thời gian)<br>&nbsp;&nbsp;– <strong>D. initial</strong> (tính từ: ban đầu).<br><strong>Dịch câu:</strong> <em>Du khách dự kiến sẽ đổ xô đến Bảo tàng Khám phá Sorachi khi bảo tàng này sớm khai trương tại Mikasa, Hokkaido.</em>"
      },
      {
        "question": "The factory floor is divided into four ______ sections: one for each stage of product assembly.",
        "options": {
          "A": "previous",
          "B": "eligible",
          "C": "distinct",
          "D": "installed"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. distinct</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vế sau dấu hai chấm giải thích rõ: <em>one for each stage of product assembly</em> (mỗi khu vực dành riêng cho một công đoạn lắp ráp sản phẩm).<br>• <strong>Lý do chọn:</strong> Tính từ <strong>distinct</strong> (riêng biệt, rõ rệt) diễn tả bốn khu vực tách biệt tương ứng từng công đoạn.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. previous</strong> (trước đó)<br>&nbsp;&nbsp;– <strong>B. eligible</strong> (đủ điều kiện)<br>&nbsp;&nbsp;– <strong>D. installed</strong> (được lắp đặt).<br><strong>Dịch câu:</strong> <em>Mặt bằng nhà máy được chia thành bốn khu vực riêng biệt: mỗi khu vực dành cho một công đoạn lắp ráp sản phẩm.</em>"
      },
      {
        "question": "Handouts for the afternoon seminar must be prepared ______ the lunch break.",
        "options": {
          "A": "down",
          "B": "beside",
          "C": "before",
          "D": "off"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. before</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Tài liệu phát tay cho <em>the afternoon seminar</em> (hội thảo buổi chiều) cần được chuẩn bị trước mốc <em>the lunch break</em> (giờ nghỉ trưa).<br>• <strong>Lý do chọn:</strong> Giới từ chỉ thời gian <strong>before</strong> (trước) hợp logic thời gian của buổi hội thảo chiều.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. down</strong> (xuống)<br>&nbsp;&nbsp;– <strong>B. beside</strong> (bên cạnh)<br>&nbsp;&nbsp;– <strong>D. off</strong> (rời khỏi, tắt).<br><strong>Dịch câu:</strong> <em>Tài liệu phát tay cho buổi hội thảo chiều phải được chuẩn bị trước giờ nghỉ trưa.</em>"
      },
      {
        "question": "Chat Mobile will determine, based on end-of-the-year sales numbers, ______ the company will open any additional stores.",
        "options": {
          "A": "whether",
          "B": "who",
          "C": "since",
          "D": "that"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. whether</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Động từ <em>determine</em> (quyết định, xác định) cùng từ hạn định <em>any</em> trong vế sau (<em>______ the company will open any additional stores</em>) gợi ý việc cân nhắc có hay không.<br>• <strong>Lý do chọn:</strong> Liên từ <strong>whether</strong> (liệu rằng / có hay không) mở đầu mệnh đề danh ngữ làm tân ngữ cho <em>determine</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. who</strong> (ai, theo sau cần thiếu chủ ngữ/tân ngữ chỉ người, nhưng mệnh đề sau đã đầy đủ thành phần)<br>&nbsp;&nbsp;– <strong>C. since</strong> (bởi vì / kể từ khi, không làm tân ngữ cho <em>determine</em>)<br>&nbsp;&nbsp;– <strong>D. that</strong> (rằng, chỉ sự việc đã khẳng định, không hợp với sắc thái cân nhắc của <em>determine ... any</em>).<br><strong>Dịch câu:</strong> <em>Dựa trên số liệu doanh số cuối năm, Chat Mobile sẽ quyết định xem liệu công ty có mở thêm cửa hàng nào hay không.</em>"
      },
      {
        "question": "The red line will ______ only express stops from Finn Street to Boone Street on weekends.",
        "options": {
          "A": "made",
          "B": "makes",
          "C": "make",
          "D": "making"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. make</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trước chỗ trống là động từ khiếm khuyết <em>will</em>.<br>• <strong>Lý do chọn:</strong> Sau động từ khiếm khuyết <em>will</em> phải dùng động từ nguyên thể <strong>make</strong> (V0).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. made</strong> (dạng V2/ed hoặc V3/ed)<br>&nbsp;&nbsp;– <strong>B. makes</strong> (động từ thêm -s)<br>&nbsp;&nbsp;– <strong>D. making</strong> (dạng V-ing).<br><strong>Dịch câu:</strong> <em>Tuyến tàu đỏ sẽ chỉ dừng tại các trạm tốc hành từ Phố Finn đến Phố Boone vào cuối tuần.</em>"
      },
      {
        "question": "The company's latest video game, Hunting for Treasure, has been praised ______ by reviewers.",
        "options": {
          "A": "enthusiastically",
          "B": "enthusiastic",
          "C": "enthusiasm",
          "D": "enthusiast"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. enthusiastically</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm động từ bị động <em>has been praised ______ by reviewers</em> (đã được các nhà phê bình khen ngợi...) cần trạng từ bổ nghĩa cho động từ <em>praised</em>.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>enthusiastically</strong> (một cách nhiệt tình, nồng nhiệt) bổ nghĩa chính xác cho hành động khen ngợi.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. enthusiastic</strong> (tính từ: nhiệt tình)<br>&nbsp;&nbsp;– <strong>C. enthusiasm</strong> (danh từ: sự nhiệt tình)<br>&nbsp;&nbsp;– <strong>D. enthusiast</strong> (danh từ chỉ người: người say mê).<br><strong>Dịch câu:</strong> <em>Trò chơi điện tử mới nhất của công ty, Hunting for Treasure, đã được các nhà phê bình khen ngợi nồng nhiệt.</em>"
      },
      {
        "question": "During the off-season, the Great Mountain Amusement Park operates on ______ hours.",
        "options": {
          "A": "reduced",
          "B": "employed",
          "C": "slow",
          "D": "busy"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. reduced</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Ngữ cảnh <em>During the off-season</em> (trong mùa thấp điểm), công viên giải trí sẽ rút ngắn thời gian hoạt động.<br>• <strong>Lý do chọn:</strong> Tính từ phân từ <strong>reduced</strong> (được cắt giảm, rút ngắn) tạo thành cụm tự nhiên <em>reduced hours</em> (giờ hoạt động rút ngắn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. employed</strong> (được thuê, có việc làm)<br>&nbsp;&nbsp;– <strong>C. slow</strong> (chậm)<br>&nbsp;&nbsp;– <strong>D. busy</strong> (bận rộn, đông đúc).<br><strong>Dịch câu:</strong> <em>Trong mùa thấp điểm, Công viên Giải trí Great Mountain hoạt động theo giờ giấc được rút ngắn.</em>"
      },
      {
        "question": "The construction project will ______ 30 residential units and 10 commercial spaces.",
        "options": {
          "A": "overall",
          "B": "first",
          "C": "about",
          "D": "include"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. include</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau động từ khiếm khuyết <em>will</em> và trước tân ngữ <em>30 residential units and 10 commercial spaces</em>, câu đang thiếu động từ chính ở dạng nguyên thể V0.<br>• <strong>Lý do chọn:</strong> Động từ nguyên thể <strong>include</strong> (bao gồm) vừa đúng ngữ pháp sau <em>will</em> vừa hợp nghĩa liệt kê hạng mục dự án.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. overall</strong> (tính từ/trạng từ: tổng thể, nhìn chung)<br>&nbsp;&nbsp;– <strong>B. first</strong> (tính từ/trạng từ: đầu tiên)<br>&nbsp;&nbsp;– <strong>C. about</strong> (giới từ/trạng từ: khoảng, về).<br><strong>Dịch câu:</strong> <em>Dự án xây dựng sẽ bao gồm 30 căn hộ dân cư và 10 mặt bằng thương mại.</em>"
      },
      {
        "question": "Ms. Pham's employment contract cannot be finalized ______ her starting salary is still being negotiated.",
        "options": {
          "A": "once",
          "B": "because",
          "C": "after",
          "D": "until"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. because</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính <em>cannot be finalized</em> (chưa thể hoàn tất) và mệnh đề sau <em>her starting salary is still being negotiated</em> (mức lương khởi điểm vẫn đang được thương lượng) có quan hệ kết quả – nguyên nhân.<br>• <strong>Lý do chọn:</strong> Liên từ chỉ nguyên nhân <strong>because</strong> (bởi vì) nối hai mệnh đề hợp lý.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. once</strong> (một khi, không hợp nghĩa với trạng thái <em>is still being negotiated</em>)<br>&nbsp;&nbsp;– <strong>C. after</strong> (sau khi, sai logic)<br>&nbsp;&nbsp;– <strong>D. until</strong> (cho đến khi, nghĩa phủ định kép với <em>is still being negotiated</em> sẽ vô lý).<br><strong>Dịch câu:</strong> <em>Hợp đồng lao động của cô Pham chưa thể được hoàn tất vì mức lương khởi điểm của cô ấy vẫn đang được thương lượng.</em>"
      },
      {
        "question": "Office supplies are available in our resources cabinet for ______ who needs them.",
        "options": {
          "A": "anyone",
          "B": "whichever",
          "C": "such",
          "D": "more"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. anyone</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau giới từ <em>for</em> và trước mệnh đề quan hệ chỉ người <em>who needs them</em> (động từ chia số ít <em>needs</em>).<br>• <strong>Lý do chọn:</strong> Đại từ bất định chỉ người <strong>anyone</strong> (bất kỳ ai) đi với động từ số ít <em>needs</em> và đại từ quan hệ <em>who</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. whichever</strong> (bất cứ cái nào, không dùng trước <em>who</em>)<br>&nbsp;&nbsp;– <strong>C. such</strong> (như vậy, không đứng một mình làm tiền tố cho <em>who</em>)<br>&nbsp;&nbsp;– <strong>D. more</strong> (nhiều hơn, không phù hợp với động từ số ít <em>needs</em>).<br><strong>Dịch câu:</strong> <em>Văn phòng phẩm luôn có sẵn trong tủ tài nguyên của chúng tôi dành cho bất kỳ ai cần dùng.</em>"
      },
      {
        "question": "Through its network of local agents, new housing start-up Philocenia intends to ______ the rental sector.",
        "options": {
          "A": "exercise",
          "B": "indicate",
          "C": "participate",
          "D": "revolutionize"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. revolutionize</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>intends to ______ the rental sector</em> cần một ngoại động từ tác động lên tân ngữ <em>the rental sector</em> (lĩnh vực cho thuê).<br>• <strong>Lý do chọn:</strong> Ngoại động từ <strong>revolutionize</strong> (cách mạng hóa, đổi mới toàn diện) hợp ngữ nghĩa của một công ty khởi nghiệp.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. exercise</strong> (tập thể dục, thực thi quyền)<br>&nbsp;&nbsp;– <strong>B. indicate</strong> (chỉ ra)<br>&nbsp;&nbsp;– <strong>C. participate</strong> (tham gia, là nội động từ phải đi với <em>in</em>).<br><strong>Dịch câu:</strong> <em>Thông qua mạng lưới các đại lý địa phương, công ty khởi nghiệp nhà ở mới Philocenia dự định cách mạng hóa lĩnh vực cho thuê.</em>"
      },
      {
        "question": "Rapid Books has the payroll solutions every company needs, allowing users ______ invoices in three easy steps.",
        "options": {
          "A": "sent",
          "B": "have sent",
          "C": "sending",
          "D": "to send"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. to send</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>allowing users ______ invoices</em> theo mẫu động từ <em>allow + tân ngữ + to V0</em> (cho phép ai đó làm gì).<br>• <strong>Lý do chọn:</strong> Động từ nguyên thể có <em>to</em> là <strong>to send</strong> đúng theo cấu trúc <em>allow someone to do something</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. sent</strong> (dạng V2/ed hoặc V3/ed)<br>&nbsp;&nbsp;– <strong>B. have sent</strong> (thì hiện tại hoàn thành)<br>&nbsp;&nbsp;– <strong>C. sending</strong> (dạng V-ing; chỉ dùng sau <em>allow</em> khi không có tân ngữ chen giữa).<br><strong>Dịch câu:</strong> <em>Rapid Books sở hữu các giải pháp tính lương mà mọi công ty đều cần, cho phép người dùng gửi hóa đơn chỉ trong ba bước đơn giản.</em>"
      },
      {
        "question": "Epky Electronics will open eight additional retail stores ______ the next two years.",
        "options": {
          "A": "above",
          "B": "behind",
          "C": "about",
          "D": "within"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. within</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Phía sau chỗ trống là cụm chỉ khoảng thời gian tương lai <em>the next two years</em> (hai năm tới).<br>• <strong>Lý do chọn:</strong> Giới từ <strong>within</strong> (trong vòng) đi với khoảng thời gian để chỉ thời hạn hoàn thành kế hoạch mở thêm cửa hàng.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. above</strong> (ở phía trên)<br>&nbsp;&nbsp;– <strong>B. behind</strong> (ở phía sau)<br>&nbsp;&nbsp;– <strong>C. about</strong> (khoảng / về, không diễn đạt “trong vòng” hai năm tới).<br><strong>Dịch câu:</strong> <em>Epky Electronics sẽ mở thêm tám cửa hàng bán lẻ trong vòng hai năm tới.</em>"
      },
      {
        "question": "The three-day workshop focuses on the public speaking ______ that are central to delivering memorable presentations.",
        "options": {
          "A": "strategies",
          "B": "strategized",
          "C": "strategically",
          "D": "strategic"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. strategies</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm danh từ <em>the public speaking ______</em> đứng trước mệnh đề quan hệ có động từ số nhiều <em>that are central</em>, nên cần một danh từ số nhiều làm trung tâm.<br>• <strong>Lý do chọn:</strong> Danh từ số nhiều <strong>strategies</strong> (các chiến lược) vừa hợp nghĩa với <em>public speaking</em> vừa hòa hợp với động từ số nhiều <em>are</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. strategized</strong> (động từ ở dạng V2/ed hoặc V3/ed)<br>&nbsp;&nbsp;– <strong>C. strategically</strong> (trạng từ: một cách chiến lược)<br>&nbsp;&nbsp;– <strong>D. strategic</strong> (tính từ: mang tính chiến lược).<br><strong>Dịch câu:</strong> <em>Hội thảo kéo dài ba ngày tập trung vào các chiến lược diễn thuyết trước công chúng đóng vai trò then chốt để có những bài thuyết trình đáng nhớ.</em>"
      },
      {
        "question": "Critics agree that the movie An Unusual Introduction ______ combines computer-generated images and live action.",
        "options": {
          "A": "seamlessly",
          "B": "collectively",
          "C": "factually",
          "D": "distantly"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. seamlessly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trạng từ đứng trước động từ <em>combines</em> (kết hợp) hai yếu tố kỹ xảo máy tính và diễn xuất người thật.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>seamlessly</strong> (một cách mượt mà, liền mạch) thường đi với <em>combine</em> để khen sự hòa quyện tự nhiên.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. collectively</strong> (cùng nhau, tập thể)<br>&nbsp;&nbsp;– <strong>C. factually</strong> (dựa trên sự thật)<br>&nbsp;&nbsp;– <strong>D. distantly</strong> (xa cách, mơ hồ).<br><strong>Dịch câu:</strong> <em>Các nhà phê bình đồng ý rằng bộ phim An Unusual Introduction kết hợp một cách mượt mà giữa hình ảnh do máy tính tạo ra và cảnh quay người thật.</em>"
      }
    ]
  },
  {
    "id": 14,
    "title": "ETS 2024 - TEST 10",
    "questions": [
      {
        "question": "According to the department head, ______ are ready to begin work on the Arborney Bridge project.",
        "options": {
          "A": "us",
          "B": "we",
          "C": "our",
          "D": "ours"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. we</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ở vị trí chủ ngữ của mệnh đề chính, ngay trước động từ số nhiều <em>are ready</em>.<br>• <strong>Lý do chọn:</strong> Đại từ nhân xưng chủ ngữ <strong>we</strong> (chúng tôi) làm chủ ngữ hợp với <em>are</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. us</strong> (đại từ tân ngữ)<br>&nbsp;&nbsp;– <strong>C. our</strong> (tính từ sở hữu, cần có danh từ theo sau)<br>&nbsp;&nbsp;– <strong>D. ours</strong> (đại từ sở hữu: cái của chúng tôi).<br><strong>Dịch câu:</strong> <em>Theo trưởng phòng, chúng tôi đã sẵn sàng bắt đầu công việc cho dự án Cầu Arborney.</em>"
      },
      {
        "question": "The policy prohibiting visitor access to the laboratory must be ______ followed.",
        "options": {
          "A": "strictly",
          "B": "bitterly",
          "C": "sizably",
          "D": "colorfully"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. strictly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm bị động <em>must be ______ followed</em> nói về việc tuân thủ chính sách cấm khách vào phòng thí nghiệm.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>strictly</strong> (một cách nghiêm ngặt) tạo thành cụm kết hợp tự nhiên <em>strictly followed</em> (được tuân thủ nghiêm ngặt).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. bitterly</strong> (cay đắng, gay gắt)<br>&nbsp;&nbsp;– <strong>C. sizably</strong> (đáng kể về kích thước/quy mô)<br>&nbsp;&nbsp;– <strong>D. colorfully</strong> (đầy màu sắc, sinh động).<br><strong>Dịch câu:</strong> <em>Chính sách cấm khách ra vào phòng thí nghiệm phải được tuân thủ nghiêm ngặt.</em>"
      },
      {
        "question": "Yoon-Hee Kim is the ______ graduate of Serrica University to lead a Fortune 500 company.",
        "options": {
          "A": "most",
          "B": "for",
          "C": "first",
          "D": "nearly"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. first</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc <em>the ______ graduate ... to lead</em> dùng động từ nguyên thể có <em>to</em> sau danh từ có số thứ tự đứng trước.<br>• <strong>Lý do chọn:</strong> Số thứ tự <strong>first</strong> (đầu tiên) khớp với mẫu ngữ pháp chuẩn <em>the first + danh từ + to V0</em> (người đầu tiên làm gì).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. most</strong> (nhất / hầu hết, không đi trực tiếp với danh từ số ít <em>graduate</em> trong mẫu này)<br>&nbsp;&nbsp;– <strong>B. for</strong> (giới từ: cho)<br>&nbsp;&nbsp;– <strong>D. nearly</strong> (trạng từ: gần như).<br><strong>Dịch câu:</strong> <em>Yoon-Hee Kim là cựu sinh viên đầu tiên của Đại học Serrica lãnh đạo một công ty thuộc danh sách Fortune 500.</em>"
      },
      {
        "question": "Contact Frank Marilli in the IT department ______ you have any problems with the new database software.",
        "options": {
          "A": "and",
          "B": "then",
          "C": "but",
          "D": "if"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. if</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vế đầu là câu mệnh lệnh (<em>Contact Frank Marilli...</em>) và vế sau là tình huống giả định (<em>you have any problems...</em>).<br>• <strong>Lý do chọn:</strong> Liên từ điều kiện <strong>if</strong> (nếu) nối câu mệnh lệnh với mệnh đề điều kiện rất tự nhiên.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. and</strong> (và, không nối mệnh đề điều kiện)<br>&nbsp;&nbsp;– <strong>B. then</strong> (sau đó, trạng từ nối không làm liên từ điều kiện)<br>&nbsp;&nbsp;– <strong>C. but</strong> (nhưng, chỉ sự tương phản).<br><strong>Dịch câu:</strong> <em>Hãy liên hệ với Frank Marilli ở phòng CNTT nếu bạn gặp bất kỳ sự cố nào với phần mềm cơ sở dữ liệu mới.</em>"
      },
      {
        "question": "A ______ efficiency expert will be visiting our work site in early November.",
        "options": {
          "A": "led",
          "B": "leader",
          "C": "leading",
          "D": "leads"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. leading</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa mạo từ <em>A</em> và cụm danh từ <em>efficiency expert</em> (chuyên gia hiệu suất), cần một tính từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Tính từ <strong>leading</strong> (hàng đầu) bổ nghĩa cho <em>efficiency expert</em> (chuyên gia hiệu suất hàng đầu).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. led</strong> (động từ ở dạng V2/ed hoặc V3/ed của <em>lead</em>)<br>&nbsp;&nbsp;– <strong>B. leader</strong> (danh từ: nhà lãnh đạo)<br>&nbsp;&nbsp;– <strong>D. leads</strong> (động từ chia ngôi thứ ba số ít hoặc danh từ số nhiều).<br><strong>Dịch câu:</strong> <em>Một chuyên gia hiệu suất hàng đầu sẽ đến thăm công trường của chúng tôi vào đầu tháng Mười Một.</em>"
      },
      {
        "question": "At Gallant's Pet Store, customer ______ are accepted between 9:00 A.M. and 6:00 P.M.",
        "options": {
          "A": "behaviors",
          "B": "relations",
          "C": "orders",
          "D": "types"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. orders</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm chủ ngữ <em>customer ______ are accepted</em> (được tiếp nhận từ 9:00 sáng đến 6:00 chiều) tại cửa hàng thú cưng.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>orders</strong> (đơn đặt hàng) kết hợp với động từ <em>accepted</em> tạo nghĩa hợp lý: đơn hàng của khách được tiếp nhận trong khung giờ mở cửa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. behaviors</strong> (hành vi)<br>&nbsp;&nbsp;– <strong>B. relations</strong> (mối quan hệ)<br>&nbsp;&nbsp;– <strong>D. types</strong> (các loại).<br><strong>Dịch câu:</strong> <em>Tại Cửa hàng Thú cưng Gallant, đơn đặt hàng của khách hàng được tiếp nhận từ 9:00 sáng đến 6:00 chiều.</em>"
      },
      {
        "question": "The management at Carette Industries ______ values the work of the research team.",
        "options": {
          "A": "high",
          "B": "highly",
          "C": "highest",
          "D": "higher"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. highly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng ngay trước động từ chính <em>values</em> (đánh giá, coi trọng), cần một trạng từ bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>highly</strong> (rất cao, hết sức) tạo thành cụm cố định <em>highly value</em> (đánh giá cao).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. high</strong> (tính từ / trạng từ chỉ độ cao vật lý)<br>&nbsp;&nbsp;– <strong>C. highest</strong> (so sánh nhất)<br>&nbsp;&nbsp;– <strong>D. higher</strong> (so sánh hơn).<br><strong>Dịch câu:</strong> <em>Ban lãnh đạo tại Carette Industries đánh giá rất cao công việc của nhóm nghiên cứu.</em>"
      },
      {
        "question": "Pentrexa Pharmacy is able to ______ most prescriptions within one business day.",
        "options": {
          "A": "care",
          "B": "earn",
          "C": "fill",
          "D": "lift"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. fill</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Tân ngữ phía sau là <em>most prescriptions</em> (hầu hết các đơn thuốc) tại nhà thuốc Pentrexa.<br>• <strong>Lý do chọn:</strong> Động từ <strong>fill</strong> kết hợp thành cụm chuyên ngành <em>fill a prescription</em> (bốc thuốc / chuẩn bị thuốc theo đơn).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. care</strong> (chăm sóc, quan tâm)<br>&nbsp;&nbsp;– <strong>B. earn</strong> (kiếm được)<br>&nbsp;&nbsp;– <strong>D. lift</strong> (nhấc lên, dỡ bỏ).<br><strong>Dịch câu:</strong> <em>Nhà thuốc Pentrexa có thể bốc hầu hết các đơn thuốc trong vòng một ngày làm việc.</em>"
      },
      {
        "question": "The ______ of a parking structure for Huron General Hospital will begin on June 1.",
        "options": {
          "A": "construct",
          "B": "constructed",
          "C": "construction",
          "D": "constructs"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. construction</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa mạo từ <em>The</em> và giới từ <em>of</em> (<em>The ______ of a parking structure</em>), cần một danh từ làm chủ ngữ.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>construction</strong> (việc xây dựng) khớp vị trí ngữ pháp và hợp nghĩa với <em>parking structure</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. construct</strong> (động từ nguyên thể V0: xây dựng)<br>&nbsp;&nbsp;– <strong>B. constructed</strong> (động từ ở dạng V2/ed hoặc V3/ed)<br>&nbsp;&nbsp;– <strong>D. constructs</strong> (động từ ngôi thứ ba số ít hoặc danh từ số nhiều không hợp nghĩa ngữ cảnh này).<br><strong>Dịch câu:</strong> <em>Việc xây dựng một bãi đỗ xe cho Bệnh viện Đa khoa Huron sẽ bắt đầu vào ngày 1 tháng 6.</em>"
      },
      {
        "question": "Some of the flower beds surrounding Dale Valley Lodge had to be replanted ______ the recent rainstorm.",
        "options": {
          "A": "after",
          "B": "among",
          "C": "opposite",
          "D": "beside"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. after</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Vế trước nói các luống hoa phải được trồng lại (<em>had to be replanted</em>), vế sau là sự kiện <em>the recent rainstorm</em> (cơn mưa bão gần đây).<br>• <strong>Lý do chọn:</strong> Giới từ chỉ thời gian <strong>after</strong> (sau khi) thể hiện trình tự hợp lý: trồng lại hoa sau cơn bão.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. among</strong> (trong số, giữa nhiều đối tượng)<br>&nbsp;&nbsp;– <strong>C. opposite</strong> (đối diện)<br>&nbsp;&nbsp;– <strong>D. beside</strong> (bên cạnh).<br><strong>Dịch câu:</strong> <em>Một số luống hoa xung quanh khu nghỉ dưỡng Dale Valley Lodge đã phải được trồng lại sau cơn mưa bão gần đây.</em>"
      },
      {
        "question": "Several water stations ______ along the route of next week's marathon.",
        "options": {
          "A": "being installed",
          "B": "will be installed",
          "C": "to install",
          "D": "installed"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. will be installed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu chưa có động từ chính chia thì; chủ ngữ chỉ vật <em>Several water stations</em> (nhiều trạm tiếp nước) và có trạng ngữ thời gian tương lai <em>next week's marathon</em>.<br>• <strong>Lý do chọn:</strong> Động từ bị động ở thì tương lai đơn <strong>will be installed</strong> (sẽ được lắp đặt) vừa đúng thì tương lai vừa đúng thể bị động.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. being installed</strong> (cụm phân từ, thiếu động từ chính)<br>&nbsp;&nbsp;– <strong>C. to install</strong> (động từ nguyên thể có <em>to</em>, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>D. installed</strong> (thì quá khứ đơn chủ động, sai nghĩa bị động và sai thì tương lai).<br><strong>Dịch câu:</strong> <em>Nhiều trạm tiếp nước sẽ được lắp đặt dọc theo lộ trình của cuộc thi chạy marathon vào tuần tới.</em>"
      },
      {
        "question": "The Crown Lagoon Hotel has 150 rooms, each with a ______ view of the city.",
        "options": {
          "A": "valid",
          "B": "recent",
          "C": "modern",
          "D": "scenic"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. scenic</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm danh từ <em>a ______ view of the city</em> mô tả tầm nhìn từ các phòng khách sạn.<br>• <strong>Lý do chọn:</strong> Tính từ <strong>scenic</strong> (có cảnh đẹp, ngoạn mục) kết hợp tự nhiên với <em>view</em> (<em>a scenic view</em>: tầm nhìn đẹp).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. valid</strong> (hợp lệ, có hiệu lực)<br>&nbsp;&nbsp;– <strong>B. recent</strong> (gần đây)<br>&nbsp;&nbsp;– <strong>C. modern</strong> (hiện đại, không dùng để miêu tả <em>view</em>).<br><strong>Dịch câu:</strong> <em>Khách sạn Crown Lagoon có 150 phòng, mỗi phòng đều có tầm nhìn đẹp hướng ra thành phố.</em>"
      },
      {
        "question": "Overall, charitable donations rose last year, ______ specific dollar amounts are not yet available.",
        "options": {
          "A": "although",
          "B": "neither",
          "C": "whenever",
          "D": "so"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. although</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề đầu nêu tin tích cực <em>charitable donations rose last year</em> (khoản quyên góp tăng), mệnh đề sau nêu hạn chế <em>specific dollar amounts are not yet available</em> (con số cụ thể vẫn chưa có) — hai vế mang nghĩa tương phản.<br>• <strong>Lý do chọn:</strong> Liên từ nhượng bộ <strong>although</strong> (mặc dù) nối hai mệnh đề trái ngược nhau hợp logic.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. neither</strong> (cũng không / không cái nào trong hai)<br>&nbsp;&nbsp;– <strong>C. whenever</strong> (bất cứ khi nào)<br>&nbsp;&nbsp;– <strong>D. so</strong> (vì vậy, chỉ kết quả).<br><strong>Dịch câu:</strong> <em>Nhìn chung, các khoản quyên góp từ thiện đã tăng trong năm ngoái, mặc dù số tiền cụ thể hiện vẫn chưa được công bố.</em>"
      },
      {
        "question": "We strongly advise you to back up the data stored on your electronic device ______ turning it in for repairs.",
        "options": {
          "A": "once",
          "B": "both",
          "C": "then",
          "D": "before"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. before</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Sau chỗ trống là cụm danh động từ <em>turning it in for repairs</em> (mang thiết bị đi sửa), còn hành động phía trước là <em>back up the data</em> (sao lưu dữ liệu).<br>• <strong>Lý do chọn:</strong> Giới từ <strong>before</strong> (trước khi) đi được trực tiếp với V-ing và hợp trình tự: sao lưu dữ liệu trước khi mang đi sửa.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. once</strong> (liên từ: một khi, không đi với V-ing như giới từ trong ngữ cảnh này và sai trình tự)<br>&nbsp;&nbsp;– <strong>B. both</strong> (cả hai)<br>&nbsp;&nbsp;– <strong>C. then</strong> (sau đó, là trạng từ, không dùng như giới từ trước V-ing).<br><strong>Dịch câu:</strong> <em>Chúng tôi khuyên bạn nên sao lưu dữ liệu được lưu trữ trên thiết bị điện tử trước khi mang thiết bị đi sửa chữa.</em>"
      },
      {
        "question": "Because Ms. Garcia enjoys creating charts and graphs, her supervisor ______ asks her to make materials for presentations.",
        "options": {
          "A": "frequent",
          "B": "frequents",
          "C": "frequenting",
          "D": "frequently"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. frequently</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống nằm giữa chủ ngữ <em>her supervisor</em> và động từ chia ở hiện tại đơn <em>asks</em>, cần một trạng từ tần suất bổ nghĩa.<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>frequently</strong> (thường xuyên) bổ nghĩa chính xác cho động từ <em>asks</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. frequent</strong> (tính từ: thường xuyên)<br>&nbsp;&nbsp;– <strong>B. frequents</strong> (động từ ngôi thứ ba số ít: thường xuyên lui tới)<br>&nbsp;&nbsp;– <strong>C. frequenting</strong> (dạng V-ing).<br><strong>Dịch câu:</strong> <em>Vì cô Garcia thích tạo biểu đồ và đồ thị nên người giám sát thường xuyên nhờ cô làm tài liệu cho các buổi thuyết trình.</em>"
      },
      {
        "question": "Manufacturers of high-end products are dealing with excess ______ because consumers are buying fewer luxury items.",
        "options": {
          "A": "confidence",
          "B": "inventory",
          "C": "capacity",
          "D": "energy"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. inventory</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Nguyên nhân <em>because consumers are buying fewer luxury items</em> (người tiêu dùng mua ít hàng xa xỉ hơn) dẫn đến việc nhà sản xuất phải đối mặt với lượng... dư thừa (<em>excess ______</em>).<br>• <strong>Lý do chọn:</strong> Danh từ <strong>inventory</strong> (hàng tồn kho) tạo thành cụm <em>excess inventory</em> (hàng tồn kho dư thừa) hoàn toàn hợp lý.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. confidence</strong> (sự tự tin, niềm tin)<br>&nbsp;&nbsp;– <strong>C. capacity</strong> (công suất, sức chứa)<br>&nbsp;&nbsp;– <strong>D. energy</strong> (năng lượng).<br><strong>Dịch câu:</strong> <em>Các nhà sản xuất sản phẩm cao cấp đang phải đối mặt với tình trạng dư thừa hàng tồn kho vì người tiêu dùng mua ít mặt hàng xa xỉ hơn.</em>"
      },
      {
        "question": "The Hayle Group, ______ consists of business consultants and lawyers, advocates for tax policy reforms.",
        "options": {
          "A": "themselves",
          "B": "someone",
          "C": "whoever",
          "D": "which"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. which</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề nằm giữa hai dấu phẩy sau tên tổ chức <em>The Hayle Group</em> là mệnh đề quan hệ không xác định bổ nghĩa cho vật/tổ chức, đóng vai trò chủ ngữ cho động từ <em>consists</em>.<br>• <strong>Lý do chọn:</strong> Đại từ quan hệ <strong>which</strong> thay thế cho danh từ chỉ tổ chức <em>The Hayle Group</em> trong mệnh đề quan hệ không xác định.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. themselves</strong> (đại từ phản thân, không nối mệnh đề quan hệ)<br>&nbsp;&nbsp;– <strong>B. someone</strong> (đại từ bất định: ai đó)<br>&nbsp;&nbsp;– <strong>C. whoever</strong> (bất kỳ ai, dùng cho người và không dùng sau dấu phẩy để bổ nghĩa cho tổ chức).<br><strong>Dịch câu:</strong> <em>Tập đoàn Hayle, bao gồm các chuyên gia tư vấn kinh doanh và luật sư, ủng hộ việc cải cách chính sách thuế.</em>"
      },
      {
        "question": "Daishi Asayama is one of three applicants being ______ to oversee the Kingston franchises.",
        "options": {
          "A": "decided",
          "B": "corrected",
          "C": "considered",
          "D": "practiced"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. considered</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm rút gọn mệnh đề quan hệ bị động <em>three applicants being ______ to oversee...</em> (ba ứng viên đang được... để giám sát các nhượng quyền).<br>• <strong>Lý do chọn:</strong> Động từ <strong>considered</strong> (được xem xét, cân nhắc) hợp ngữ nghĩa tuyển chọn ứng viên cho vị trí giám sát.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. decided</strong> (được quyết định; không dùng cấu trúc <em>be decided to</em> cho người)<br>&nbsp;&nbsp;– <strong>B. corrected</strong> (được sửa chữa/chỉnh sửa)<br>&nbsp;&nbsp;– <strong>D. practiced</strong> (được thực hành).<br><strong>Dịch câu:</strong> <em>Daishi Asayama là một trong ba ứng viên đang được xem xét để giám sát các chi nhánh nhượng quyền tại Kingston.</em>"
      },
      {
        "question": "The reviewer of Ms. Chen's book noted that her research was ______.",
        "options": {
          "A": "impressed",
          "B": "impressive",
          "C": "impress",
          "D": "impression"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. impressive</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng sau động từ liên kết <em>was</em>, chủ ngữ là danh từ chỉ vật <em>her research</em> (nghiên cứu của cô ấy).<br>• <strong>Lý do chọn:</strong> Tính từ <strong>impressive</strong> (đầy ấn tượng, gây ấn tượng) mô tả tính chất của công trình nghiên cứu.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. impressed</strong> (tính từ chỉ cảm xúc của người: cảm thấy ấn tượng)<br>&nbsp;&nbsp;– <strong>C. impress</strong> (động từ nguyên thể V0: gây ấn tượng)<br>&nbsp;&nbsp;– <strong>D. impression</strong> (danh từ: ấn tượng).<br><strong>Dịch câu:</strong> <em>Người đánh giá cuốn sách của cô Chen nhận xét rằng nghiên cứu của cô ấy rất ấn tượng.</em>"
      },
      {
        "question": "Mr. Pereira has worked in our legal department ______ his transfer to the Atlanta office ten years ago.",
        "options": {
          "A": "since",
          "B": "between",
          "C": "without",
          "D": "like"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. since</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính dùng thì hiện tại hoàn thành <em>has worked</em>, theo sau chỗ trống là mốc thời gian trong quá khứ <em>his transfer to the Atlanta office ten years ago</em>.<br>• <strong>Lý do chọn:</strong> Giới từ <strong>since</strong> (kể từ khi) kết hợp với thì hiện tại hoàn thành để chỉ điểm bắt đầu trong quá khứ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. between</strong> (giữa hai mốc)<br>&nbsp;&nbsp;– <strong>C. without</strong> (không có)<br>&nbsp;&nbsp;– <strong>D. like</strong> (giống như).<br><strong>Dịch câu:</strong> <em>Ông Pereira đã làm việc tại phòng pháp chế của chúng tôi kể từ khi chuyển đến văn phòng Atlanta mười năm trước.</em>"
      },
      {
        "question": "Pennypack Markets soon plans to break ground on its largest ______ center in the area.",
        "options": {
          "A": "distributive",
          "B": "distribute",
          "C": "distributable",
          "D": "distribution"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. distribution</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm danh từ <em>its largest ______ center</em> cần danh từ ghép với <em>center</em> để tạo tên loại hình cơ sở.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>distribution</strong> tạo thành cụm danh từ ghép chuẩn <em>distribution center</em> (trung tâm phân phối).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. distributive</strong> (tính từ: có tính phân phối, chia đều)<br>&nbsp;&nbsp;– <strong>B. distribute</strong> (động từ nguyên thể V0: phân phối)<br>&nbsp;&nbsp;– <strong>C. distributable</strong> (tính từ: có thể phân phối được).<br><strong>Dịch câu:</strong> <em>Pennypack Markets sẽ sớm khởi công trung tâm phân phối lớn nhất của mình trong khu vực.</em>"
      },
      {
        "question": "Ms. Miller ______ welcomed the speakers who will be leading the workshops.",
        "options": {
          "A": "accessibly",
          "B": "abundantly",
          "C": "briefly",
          "D": "momentarily"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. briefly</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Trạng từ đứng trước động từ <em>welcomed</em> (chào đón các diễn giả sẽ dẫn dắt hội thảo).<br>• <strong>Lý do chọn:</strong> Trạng từ <strong>briefly</strong> (ngắn gọn, đôi lời) hợp nghĩa: chào đón ngắn gọn trước khi bắt đầu chương trình.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. accessibly</strong> (dễ tiếp cận)<br>&nbsp;&nbsp;– <strong>B. abundantly</strong> (dồi dào, phong phú)<br>&nbsp;&nbsp;– <strong>D. momentarily</strong> (trong chốc lát / sắp sửa, không hợp nghĩa với hành động đã diễn ra <em>welcomed</em>).<br><strong>Dịch câu:</strong> <em>Cô Miller đã có lời chào đón ngắn gọn dành cho các diễn giả sẽ dẫn dắt các buổi hội thảo.</em>"
      },
      {
        "question": "Mr. Nayar ______ the need for enhanced safety protocols long before the government issued a report on the topic.",
        "options": {
          "A": "stresses",
          "B": "stressing",
          "C": "will stress",
          "D": "had stressed"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. had stressed</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề thời gian phía sau chia quá khứ đơn <em>long before the government issued</em> (rất lâu trước khi chính phủ ban hành báo cáo), diễn tả hành động xảy ra trước một mốc quá khứ.<br>• <strong>Lý do chọn:</strong> Thì quá khứ hoàn thành <strong>had stressed</strong> diễn tả hành động đã nhấn mạnh xảy ra trước hành động <em>issued</em> trong quá khứ.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. stresses</strong> (thì hiện tại đơn)<br>&nbsp;&nbsp;– <strong>B. stressing</strong> (dạng V-ing, thiếu trợ động từ)<br>&nbsp;&nbsp;– <strong>C. will stress</strong> (thì tương lai đơn).<br><strong>Dịch câu:</strong> <em>Ông Nayar đã nhấn mạnh sự cần thiết của các quy trình an toàn nâng cao từ rất lâu trước khi chính phủ công bố báo cáo về chủ đề này.</em>"
      },
      {
        "question": "Angelia Financial recently announced ______ changes to its benefits package that were greeted enthusiastically by its staff.",
        "options": {
          "A": "judgmental",
          "B": "substantial",
          "C": "magnetic",
          "D": "chaotic"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. substantial</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Những thay đổi đối với gói phúc lợi (<em>changes to its benefits package</em>) được nhân viên đón nhận nồng nhiệt (<em>greeted enthusiastically</em>).<br>• <strong>Lý do chọn:</strong> Tính từ <strong>substantial</strong> (đáng kể, lớn) mô tả các thay đổi tích cực và có giá trị đối với gói phúc lợi.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. judgmental</strong> (hay phán xét)<br>&nbsp;&nbsp;– <strong>C. magnetic</strong> (có từ tính, lôi cuốn)<br>&nbsp;&nbsp;– <strong>D. chaotic</strong> (hỗn loạn).<br><strong>Dịch câu:</strong> <em>Angelia Financial gần đây đã công bố những thay đổi đáng kể đối với gói phúc lợi của mình, điều được đội ngũ nhân viên đón nhận nồng nhiệt.</em>"
      },
      {
        "question": "______ poems written by Mike Hanover are included in the new edition of Merwyn's Anthology.",
        "options": {
          "A": "Whichever",
          "B": "Several",
          "C": "Something",
          "D": "None"
        },
        "answer": "B",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">B. Several</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Chỗ trống đứng đầu câu trước danh từ đếm được số nhiều <em>poems</em> và động từ số nhiều <em>are included</em>.<br>• <strong>Lý do chọn:</strong> Từ hạn định <strong>Several</strong> (một vài) đi trực tiếp với danh từ đếm được số nhiều <em>poems</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. Whichever</strong> (bất cứ cái nào, dùng cho mệnh đề danh ngữ hoặc lựa chọn xác định)<br>&nbsp;&nbsp;– <strong>C. Something</strong> (đại từ bất định: thứ gì đó, không đứng trước danh từ)<br>&nbsp;&nbsp;– <strong>D. None</strong> (không cái nào, muốn nối với danh từ phải dùng <em>None of</em>).<br><strong>Dịch câu:</strong> <em>Một vài bài thơ do Mike Hanover sáng tác được đưa vào ấn bản mới của Tuyển tập Merwyn.</em>"
      },
      {
        "question": "For a list of local farms that supply food to restaurants, please ______ to the Hueland Farm Association Web site.",
        "options": {
          "A": "elect",
          "B": "adapt",
          "C": "present",
          "D": "refer"
        },
        "answer": "D",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">D. refer</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cấu trúc câu mệnh lệnh <em>please ______ to the Hueland Farm Association Web site</em> có giới từ <em>to</em> phía sau.<br>• <strong>Lý do chọn:</strong> Động từ <strong>refer</strong> đi với giới từ <em>to</em> tạo thành cụm <em>refer to</em> (tham khảo, xem tại).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. elect</strong> (bầu chọn, lựa chọn)<br>&nbsp;&nbsp;– <strong>B. adapt</strong> (thích nghi, điều chỉnh)<br>&nbsp;&nbsp;– <strong>C. present</strong> (trình bày, trao tặng).<br><strong>Dịch câu:</strong> <em>Để xem danh sách các trang trại địa phương cung cấp thực phẩm cho nhà hàng, vui lòng tham khảo trang web của Hiệp hội Trang trại Hueland.</em>"
      },
      {
        "question": "Samidu Communications is soliciting suggestions from its staff about ways of improving employee ______.",
        "options": {
          "A": "produced",
          "B": "productive",
          "C": "productivity",
          "D": "productively"
        },
        "answer": "C",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">C. productivity</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm <em>improving employee ______</em> cần một danh từ đứng sau danh từ <em>employee</em> để làm tân ngữ cho <em>improving</em>.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>productivity</strong> (năng suất) tạo thành cụm thông dụng <em>employee productivity</em> (năng suất của nhân viên).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>A. produced</strong> (động từ ở dạng V2/ed hoặc V3/ed)<br>&nbsp;&nbsp;– <strong>B. productive</strong> (tính từ: có năng suất)<br>&nbsp;&nbsp;– <strong>D. productively</strong> (trạng từ: một cách hiệu quả).<br><strong>Dịch câu:</strong> <em>Samidu Communications đang kêu gọi ý kiến đóng góp từ nhân viên về các cách cải thiện năng suất làm việc của nhân viên.</em>"
      },
      {
        "question": "Mr. Ben-Moshe always reserves the banquet room at Saitomi's Kitchen ______ the sales team has a holiday event.",
        "options": {
          "A": "whenever",
          "B": "regarding",
          "C": "whether",
          "D": "besides"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. whenever</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Mệnh đề chính diễn tả thói quen lặp lại (<em>always reserves</em>), theo sau chỗ trống là một mệnh đề hoàn chỉnh (<em>the sales team has a holiday event</em>).<br>• <strong>Lý do chọn:</strong> Liên từ <strong>whenever</strong> (bất cứ khi nào) nối hai mệnh đề để chỉ thời điểm lặp lại mỗi khi có sự kiện.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. regarding</strong> (giới từ: về việc, không nối hai mệnh đề)<br>&nbsp;&nbsp;– <strong>C. whether</strong> (liệu rằng)<br>&nbsp;&nbsp;– <strong>D. besides</strong> (giới từ/trạng từ: bên cạnh đó, ngoài ra).<br><strong>Dịch câu:</strong> <em>Ông Ben-Moshe luôn đặt phòng tiệc tại Saitomi's Kitchen bất cứ khi nào đội ngũ kinh doanh có sự kiện dịp lễ.</em>"
      },
      {
        "question": "Annika Dulin ______ the marketing department at Tollason Industries' planning meeting tomorrow.",
        "options": {
          "A": "will represent",
          "B": "had represented",
          "C": "to represent",
          "D": "be representing"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. will represent</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Câu chưa có động từ chính; cuối câu có trạng ngữ chỉ thời gian tương lai <em>tomorrow</em> (ngày mai).<br>• <strong>Lý do chọn:</strong> Thì tương lai đơn <strong>will represent</strong> (sẽ đại diện cho) phù hợp với mốc thời gian <em>tomorrow</em>.<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. had represented</strong> (thì quá khứ hoàn thành)<br>&nbsp;&nbsp;– <strong>C. to represent</strong> (động từ nguyên thể có <em>to</em>, không làm động từ chính)<br>&nbsp;&nbsp;– <strong>D. be representing</strong> (thiếu động từ khiếm khuyết <em>will</em> đứng trước).<br><strong>Dịch câu:</strong> <em>Annika Dulin sẽ đại diện cho phòng tiếp thị tại cuộc họp lập kế hoạch của Tollason Industries vào ngày mai.</em>"
      },
      {
        "question": "Do not post any statements about the company on social media without prior ______.",
        "options": {
          "A": "authorization",
          "B": "supplement",
          "C": "consequence",
          "D": "responsibility"
        },
        "answer": "A",
        "explanation": "<strong>Đáp án đúng: <span class=\"hl-green\">A. authorization</span></strong><br><br><strong>Phân tích chi tiết:</strong><br>• <strong>Dấu hiệu / Ngữ cảnh:</strong> Cụm <em>without prior ______</em> (mà không có ... trước) liên quan đến quy định đăng tải phát ngôn về công ty lên mạng xã hội.<br>• <strong>Lý do chọn:</strong> Danh từ <strong>authorization</strong> (sự cho phép, phê duyệt) tạo thành cụm cố định <em>prior authorization</em> (sự cho phép trước).<br>• <strong>Loại các phương án sai:</strong><br>&nbsp;&nbsp;– <strong>B. supplement</strong> (phần bổ sung)<br>&nbsp;&nbsp;– <strong>C. consequence</strong> (hậu quả)<br>&nbsp;&nbsp;– <strong>D. responsibility</strong> (trách nhiệm).<br><strong>Dịch câu:</strong> <em>Không được đăng bất kỳ phát ngôn nào về công ty lên mạng xã hội khi chưa có sự cho phép trước.</em>"
      }
    ]
  }
];
