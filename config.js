// ─────────────────────────────────────────────
//  청첩장 내용은 이 파일에서만 고치면 됩니다.
//  빈 칸('')으로 둔 항목은 화면에 나타나지 않습니다.
// ─────────────────────────────────────────────
window.INVITE = {
  // 구글 Apps Script 웹 앱 주소 (설치안내 1단계에서 복사). 비어 있으면 미리보기 모드
  endpoint: 'https://script.google.com/macros/s/AKfycbx5K8GaI3_FbVzW_DLGDPCvghzSxJ-bGKjJ49H-Y1VbO9lJbgFfq5Gy5UhxNkwMXUNZ/exec',

  groom: { name: '오주현', father: '오무화', mother: '이계숙', tel: '' },
  bride: { name: '서예은', father: '서주락', mother: '강순식', tel: '' },

  date: '2027-04-10T15:30:00+09:00',
  hall: '2층 시그니아홀',
  venueTel: '1800-1999',

  bus: {
    deadline: '2027-03-27T23:59:59+09:00',   // 예식 2주 전. Code.gs 의 BUS_DEADLINE 과 같게
    place: '추후 안내',         // 예: '잠실종합운동장 2번 출구 앞'
    time: '오전 10시 서울 출발\n오후 3시쯤 도착',
    back: '오후 6시 예식장 출발\n밤 10시 30분쯤 서울 도착',
    note: '도로 상황에 따른 예상 시각입니다.',
  },

  // 계좌: bank 와 no 를 채우면 복사 버튼이 작동합니다. 필요 없는 줄은 지우세요.
  // 카카오페이: 송금받기 화면에서 공유한 https://qr.kakaopay.com/... 주소를 kakaopay 에 넣으세요.
  //            쓰지 않을 사람은 kakaopay 항목을 지우면 버튼이 사라집니다.
  accounts: [
    { side: '신랑측', who: '신랑 오주현',  bank: '', no: '', kakaopay: '' },
    { side: '신랑측', who: '아버지 오무화', bank: '', no: '', kakaopay: '' },
    { side: '신랑측', who: '어머니 이계숙', bank: '', no: '', kakaopay: '' },
    { side: '신부측', who: '신부 서예은',  bank: '', no: '', kakaopay: 'https://qr.kakaopay.com/Ej8kLvIwE' },
    { side: '신부측', who: '아버지 서주락', bank: '', no: '', kakaopay: '' },
    { side: '신부측', who: '어머니 강순식', bank: '', no: '', kakaopay: '' },
  ],

  // 사진 추가: img 폴더에 파일을 넣고 이름만 적으면 됩니다.
  photos: ['table.jpg', 'calla.jpg', 'veil.jpg', 'fern.jpg', 'bride.jpg', 'groom.jpg'],

  music: 'music/bgm.mp3',      // 다른 곡은 같은 이름으로 덮어쓰면 교체됩니다.
};
