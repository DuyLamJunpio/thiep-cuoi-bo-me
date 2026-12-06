// Each entry contains Vietnamese, English and Korean, in switcher order.
const WeddingLanguage = (() => {
  "use strict";
  const languages = ["vi", "en", "ko"];
  const messages = {
    ceremonyDate: ["12.12.2026", "12 Dec 2026", "2026년 12월 12일"],
    receptionDate: ["20.12.2026", "20 Dec 2026", "2026년 12월 20일"],
    invitation: ["Gia đình nhà gái trân trọng kính mời", "An invitation from the bride’s parents", "신부 부모님이 초대합니다"],
    open: ["Mở thiệp cưới","Open invitation","청첩장 열기"],
    closeInvite: ["Đóng thiệp","Close invitation","청첩장 닫기"],
    days: ["ngày","days","일"],
    hours: ["giờ","hours","시간"],
    minutes: ["phút","minutes","분"],
    seconds: ["giây","seconds","초"],
    groom: ["Chú rể","Groom","신랑"],
    bride: ["Cô dâu","Bride","신부"],
    korea: ["Hàn Quốc","South Korea","대한민국"],
    vietnam: ["Việt Nam","Vietnam","베트남"],
    quote: ["Vợ chồng chúng tôi, Nhữ Ngọc Ký và Đinh Thị Vui, trân trọng kính mời quý vị đến chung vui trong ngày thành hôn của con gái chúng tôi, Nhữ Thị Trà My, cùng Lee Ju Won.", "We, Nhữ Ngọc Ký and Đinh Thị Vui, warmly invite you to celebrate the marriage of our daughter, Nhữ Thị Trà My, to Lee Ju Won.", "저희 Nhữ Ngọc Ký와 Đinh Thị Vui는 딸 Nhữ Thị Trà My와 사위 Lee Ju Won의 결혼식에 여러분을 정중히 초대합니다."],
    invite: ["Kính mời quý vị đến chung vui cùng hai gia đình", "Please join our two families in celebration", "오셔서 양가의 기쁨을 함께 나누어 주시기 바랍니다"],
    groomFamily: ["NHÀ TRAI","Groom’s family","신랑 측"],
    brideFamily: ["NHÀ GÁI","Bride’s family","신부 측"],
    groomDad: ["Bố: Oh Hyung Jun","Father: Oh Hyung Jun","아버지: Oh Hyung Jun"],
    groomMom: ["Mẹ: Jang Sun Hee","Mother: Jang Sun Hee","어머니: Jang Sun Hee"],
    brideDad: ["Bố: Nhữ Ngọc Ký","Father: Nhữ Ngọc Ký","아버지: Nhữ Ngọc Ký"],
    brideMom: ["Mẹ: Đinh Thị Vui","Mother: Đinh Thị Vui","어머니: Đinh Thị Vui"],
    ceremony: ["LỄ THÀNH HÔN","Wedding ceremony","결혼식"],
    ceremonyTime: ["THỨ BẢY · ĐÓN KHÁCH 10:30 · LÀM LỄ 11:00","Saturday · Guests arrive at 10:30 AM · Ceremony at 11:00 AM","토요일 오전 10시 30분 하객 맞이 · 오전 11시 예식"],
    venue1: ["Nhà văn hóa thôn Tiền Kiều","Tiền Kiều Village Community Hall","Tiền Kiều 마을 회관"],
    address1: ["Xã Bãi Sậy, Huyện Ân Thi, Tỉnh Hưng Yên","Bãi Sậy Commune, Ân Thi District, Hưng Yên Province","Hưng Yên성 Ân Thi현 Bãi Sậy면"],
    map: ["XEM CHỈ ĐƯỜNG","Get directions","오시는 길"],
    reception: ["LỄ BÁO HỶ","Wedding celebration","결혼 축하연"],
    receptionTime: ["ĐÓN KHÁCH 18:00 • KHAI TIỆC 18:30 - CHỦ NHẬT","Sunday · Welcome at 6:00 PM · Dinner at 6:30 PM","일요일 오후 6시 하객 맞이 · 6시 30분 만찬"],
    venue2: ["Khách sạn Vanda – Đà Nẵng (Tầng 19)","Vanda Hotel, Đà Nẵng · 19th floor","다낭 반다 호텔 19층"],
    address2: ["Số 03 Nguyễn Văn Linh, Hải Châu, Đà Nẵng","03 Nguyễn Văn Linh, Hải Châu, Đà Nẵng","다낭 Hải Châu, Nguyễn Văn Linh 03번지"],
    story: ["Chuyện của hai con", "Their love story", "두 사람의 이야기"],
    storyText: ["Từ Hàn Quốc và Việt Nam, Ju Won và Trà My đã tìm thấy nhau. Nay hai con nên duyên vợ chồng, chúng tôi mừng vì có thêm một người con và hai gia đình thêm gắn bó.", "Ju Won and Trà My found each other across South Korea and Vietnam. As they marry, we are delighted to welcome a son-in-law and see our two families grow closer.", "한국과 베트남에서 자란 두 사람이 만나 부부가 됩니다. 소중한 사위를 맞이하고 두 가족이 한 식구가 되어 참 기쁩니다."],
    calendarIntro: ["NGÀY VUI CỦA HAI GIA ĐÌNH", "Dates for our family celebrations", "양가의 기쁜 날"],
    album: ["Album ảnh cưới","Wedding album","웨딩 앨범"],
    thanksText: ["Sự hiện diện của quý vị là niềm vui và vinh hạnh của gia đình chúng tôi. Vợ chồng chúng tôi xin chân thành cảm ơn quý vị đã dành tình cảm cho hai con.", "It is an honour to welcome you on this special occasion. Thank you for the love and kindness you have shown our daughter and son-in-law.", "두 사람의 앞날을 축복해 주시는 귀한 발걸음에 감사드립니다. 딸과 사위에게 보내 주신 따뜻한 마음을 소중히 간직하겠습니다."],
    gifts: ["Quà Tặng Mừng Cưới","Wedding gifts","축의금 안내"],
    giftDesc: ["Gia đình xin nhận tiền mừng cho hai con qua tài khoản của cô dâu Trà My.", "Wedding gifts for the couple may be sent to our daughter Trà My’s account below.", "두 사람에게 보내실 축의금은 아래 신부 Trà My의 계좌로 받습니다."],
    giftQr: ["Mã VietQR tài khoản cô dâu tại Techcombank","VietQR code for the bride’s Techcombank account","신부의 테크콤은행 계좌로 송금하는 VietQR 코드"],
    copy: ["Sao chép STK","Copy account number","계좌번호 복사"],
    copied: ["Đã sao chép","Copied","복사했어요"],
    copyFailed: ["Chưa sao chép được","Couldn’t copy","복사하지 못했어요"],
    language: ["Ngôn ngữ","Language","언어"],
    scrollTour: ["Tự động cuộn thiệp","Auto-scroll invitation","청첩장 자동 스크롤"],
    jumpTop: ["Về đầu thiệp","Back to top","맨 위로"],
    musicUnavailable: ["Bản nhạc hiện chưa phát được.","The music is currently unavailable.","현재 음악을 재생할 수 없습니다."],
    music: ["Bật hoặc tắt nhạc nền","Toggle background music","배경 음악 켜기 또는 끄기"],
    hero: ["Mở đầu thiệp cưới","Wedding invitation","청첩장"],
    countdownLabel: ["Đếm ngược ngày cưới","Wedding countdown","결혼식까지 남은 시간"],
    couple: ["Giới thiệu Chú rể và Cô dâu","Meet the couple","신랑 신부 소개"],
    seal: ["Con dấu sáp vàng đồng","Gold wax seal","금빛 봉인"],
    portrait: ["Ảnh cưới Ju Won và Trà My","Wedding portrait of Ju Won and Trà My","Ju Won과 Trà My의 웨딩 사진"],
    groomPhoto: ["Chú rể Ju Won","Ju Won, the groom","신랑 Ju Won"],
    bridePhoto: ["Cô dâu Trà My","Trà My, the bride","신부 Trà My"],
    families: ["Lời mời và thông tin hai bên gia đình","An invitation from our families","양가 가족의 초대"],
    bannerAlt: ["Ju Won và Trà My – Just Married","Ju Won and Trà My on their wedding day","결혼을 기념하는 Ju Won과 Trà My"],
    events: ["Thông tin lễ cưới và địa điểm","Wedding events and venues","예식 일정과 장소"],
    storyPhoto: ["Khoảnh khắc tình yêu Ju Won và Trà My","A moment shared by Ju Won and Trà My","Ju Won과 Trà My가 함께한 순간"],
    calendar: ["Lịch ngày cưới tháng 12","December wedding calendar","12월 예식 일정"],
    calendarGrid: ["Lịch tháng 12 năm 2026","December 2026 calendar","2026년 12월 달력"],
    date12: ["Ngày 12 tháng 12 – Lễ Thành Hôn","December 12 · Wedding ceremony","12월 12일 · 결혼식"],
    date20: ["Ngày 20 tháng 12 – Lễ báo hỷ","December 20 · Wedding celebration","12월 20일 · 결혼 축하연"],
    footerPhoto: ["Ju Won và Trà My – Lời cảm ơn","With thanks from Ju Won and Trà My","감사의 마음을 전하는 Ju Won과 Trà My"],
    viewPhoto: ["Xem ảnh cưới kích thước lớn","View wedding photo","웨딩 사진 크게 보기"],
    close: ["Đóng","Close","닫기"],
    prev: ["Ảnh trước","Previous photo","이전 사진"],
    next: ["Ảnh tiếp theo","Next photo","다음 사진"],
    pageTitle: ["Gia đình nhà gái kính mời dự lễ cưới Ju Won & Trà My – 12.12.2026", "An invitation from the bride’s parents · Ju Won & Trà My – 12 Dec 2026", "신부 부모님의 초대 · Ju Won & Trà My – 2026년 12월 12일"],
    albumPhoto1: ["Ảnh cưới album 1","Wedding photo 1","웨딩 사진 1"],
    storyPhoto1: ["Khoảnh khắc bên nhau 1","A moment together 1","함께한 순간 1"],
    albumPhoto2: ["Ảnh cưới album 2","Wedding photo 2","웨딩 사진 2"],
    storyPhoto2: ["Khoảnh khắc bên nhau 2","A moment together 2","함께한 순간 2"],
    albumPhoto3: ["Ảnh cưới album 3","Wedding photo 3","웨딩 사진 3"],
    storyPhoto3: ["Khoảnh khắc bên nhau 3","A moment together 3","함께한 순간 3"],
    albumPhoto4: ["Ảnh cưới album 4","Wedding photo 4","웨딩 사진 4"],
    albumPhoto5: ["Ảnh cưới album 5","Wedding photo 5","웨딩 사진 5"],
    albumPhoto6: ["Ảnh cưới album 6","Wedding photo 6","웨딩 사진 6"]
  };
  const params = new WeakMap();
  let language = "vi";
  function text(key, values = {}) {
    return messages[key][languages.indexOf(language)].replace(/\{(\w+)\}/g, (_, name) => String(values[name]));
  }
  function write(element, key, values = {}) {
    element.dataset.i18n = key;
    params.set(element, values);
    element.textContent = text(key, values);
  }
  function apply(next) {
    if (!languages.includes(next)) return;
    language = next;
    document.documentElement.lang = next;
    document.title = text("pageTitle");
    document.querySelector('meta[name="description"]').content = text("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = text(el.dataset.i18n, params.get(el));
    });
    for (const attr of ["aria-label", "alt", "title", "placeholder", "data-caption"]) {
      document.querySelectorAll("[data-i18n-" + attr + "]").forEach(el => {
        el.setAttribute(attr, text(el.getAttribute("data-i18n-" + attr)));
      });
    }
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === next));
    });
    document.dispatchEvent(new Event("weddinglanguagechange"));
  }
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      apply(button.dataset.lang);
      try { localStorage.setItem("wedding-language", language); } catch {}
    });
  });
  let saved;
  try { saved = localStorage.getItem("wedding-language"); } catch {}
  apply(languages.includes(saved) ? saved : "vi");
  return { text, write };
})();
