/* 자동 생성 파일입니다. 직접 수정하지 말고 catalog/data/products.json 을 고친 뒤
   python3 tools/build_data_js.py 를 실행하세요. */
window.CATALOG_DATA = {
  "meta": {
    "schemaVersion": 2,
    "updatedAt": "2027-01-01",
    "note": "결 편집숍(GYEOL) v3 리빙·공예 제휴 편집숍 데이터. 새 상품·카테고리·링크·상황별 추천·소재 관리표·FAQ는 이 파일만 수정한 뒤 python3 tools/build_data_js.py 를 실행하면 data/products.js 에 반영됩니다. 링크 발급 전에는 links.coupang / links.gmarket 을 빈 값으로 두며, 임의의 주소를 넣지 않습니다."
  },
  "brand": {
    "name": "결 편집숍",
    "latin": "GYEOL",
    "latinSub": "Living & Craft Edit",
    "tagline": "매일의 식탁과 방 한쪽, 고를 결만 모았습니다.",
    "disclosure": "이 페이지의 제휴 링크는 쿠팡 파트너스 및 G마켓 큐레이터 활동의 일환으로, 구매 시 일정액의 수수료를 제공받습니다."
  },
  "categories": [
    {
      "id": "all",
      "label": "전체",
      "en": "All"
    },
    {
      "id": "tea",
      "label": "다기·티웨어",
      "en": "Tea & Teaware"
    },
    {
      "id": "ceramic",
      "label": "세라믹·오브제",
      "en": "Ceramic & Object"
    },
    {
      "id": "tableware",
      "label": "테이블웨어",
      "en": "Tableware"
    },
    {
      "id": "incense",
      "label": "인센스·향",
      "en": "Incense & Scent"
    },
    {
      "id": "wood",
      "label": "우드·소품",
      "en": "Wood & Goods"
    }
  ],
  "partners": [
    {
      "id": "coupang",
      "label": "쿠팡",
      "program": "쿠팡 파트너스",
      "activeLabel": "판매처에서 보기",
      "pendingLabel": "링크 발급 대기",
      "host": "link.coupang.com"
    },
    {
      "id": "gmarket",
      "label": "G마켓",
      "program": "G마켓 큐레이터",
      "activeLabel": "판매처에서 보기",
      "pendingLabel": "링크 발급 대기",
      "host": "link.gmarket.co.kr"
    }
  ],
  "statuses": {
    "live": {
      "label": "제휴 링크 연결됨",
      "tone": "live"
    },
    "link-pending": {
      "label": "링크 발급 대기",
      "tone": "pending"
    }
  },
  "hero": {
    "caption": "다섯 카테고리 대표 도판과 이번 호 인덱스",
    "indexTitle": "이번 호 인덱스",
    "indexEn": "Vol. 01 Index",
    "indexNote": "리빙·공예 10선 · 5 카테고리 · 제휴 판매처 쿠팡·G마켓"
  },
  "pickByNeed": [
    {
      "id": "start-tea",
      "index": "01",
      "need": "처음 차를 시작한다면",
      "needEn": "Start with Tea",
      "category": "tea",
      "icon": "gaiwan",
      "productIds": [
        "gaiwan-intro-set"
      ],
      "pickTitle": "개완·다관 입문 세트",
      "reason": "뚜껑·잔·받침이 함께 오는 기본 구성이라 우리기와 따르기를 한 벌로 시작할 수 있습니다. 유리와 세라믹 중 취향에 맞는 쪽을 고르면 됩니다.",
      "skipIf": "이미 개완이나 다관이 있어 잔·숙우만 더 필요한 분은 패스하세요."
    },
    {
      "id": "housewarming-gift",
      "index": "02",
      "need": "집들이·선물용이라면",
      "needEn": "Housewarming & Gift",
      "category": "ceramic",
      "icon": "vase",
      "productIds": [
        "matte-white-vase",
        "organic-tray-ring-holder"
      ],
      "pickTitle": "매트 화이트 화병 · 비정형 트레이",
      "reason": "꽃이 없어도 공간의 표정을 만드는 무광 화이트 화병과, 현관·화장대 위에 놓기 좋은 비정형 트레이를 함께 고르면 어느 집에 놓아도 부딪히지 않습니다.",
      "skipIf": "색이 또렷한 인테리어를 좋아하거나, 용도가 분명한 생활용품을 선물하려는 분은 패스하세요."
    },
    {
      "id": "afterwork-scent",
      "index": "03",
      "need": "퇴근 후 휴식·향 테라피",
      "needEn": "After Work Scent",
      "category": "incense",
      "icon": "holder",
      "productIds": [
        "incense-holder-tray",
        "sandalwood-stick-set"
      ],
      "pickTitle": "세라믹 인센스 홀더 · 팔로산토 세트",
      "reason": "눕혀 태우는 홀더와 잔잔한 천연 목향 스틱을 함께 두면 책상이나 침실 옆에서 연기를 오래 붙들지 않고 부담 없이 향을 즐길 수 있습니다.",
      "skipIf": "강한 향이나 연기 자체를 싫어하는 분은 패스하세요."
    },
    {
      "id": "solo-table",
      "index": "04",
      "need": "혼밥·식탁 분위기 전환",
      "needEn": "Table Refresh",
      "category": "tableware",
      "icon": "bowl",
      "productIds": [
        "matte-pasta-bowl-2p"
      ],
      "pickTitle": "무광 파스타볼 2P",
      "reason": "넓고 완만한 무광 볼 두 개면 파스타·샐러드·국까지 한 벌로 담겨, 반찬 그릇만 있던 혼밥 식탁이 단정해집니다.",
      "skipIf": "국물이 많은 요리를 한 그릇에 깊게 담는 스타일이거나, 한 개만 있으면 되는 분은 패스하세요."
    },
    {
      "id": "tidy-table",
      "index": "05",
      "need": "테이블 정돈·소품 정리",
      "needEn": "Tidy Table",
      "category": "wood",
      "icon": "woodtray",
      "productIds": [
        "wood-tea-tray",
        "coaster-set-4p"
      ],
      "pickTitle": "우드 차판 · 라탄 티코스터",
      "reason": "다기와 스낵을 한 면에 모아 주는 우드 트레이와 컵 자국을 받아 주는 티코스터 4매를 함께 쓰면 식탁 위가 한 번에 정리됩니다.",
      "skipIf": "물기를 자주 닦기 어려운 환경이거나 금속·유리 소재만 선호하는 분은 패스하세요."
    }
  ],
  "materialMatrix": [
    {
      "id": "ceramic",
      "name": "도자기·세라믹",
      "en": "Ceramic",
      "category": "ceramic",
      "icon": "vase",
      "space": "거실 선반 · 식탁 · 현관",
      "care": "부드러운 스펀지와 미온수로 세척하고, 씻은 뒤 물기를 바로 닦아 말립니다.",
      "caution": "급격한 온도 변화를 피하고, 전자레인지·식기세척기 사용 가능 여부는 제품 표기를 확인하세요. 유약면에는 금속 수세미를 쓰지 않습니다.",
      "tip": "무광은 기름기와 물때가 잘 보이므로 사용 직후 헹궈 닦는 습관이 오래 쓰는 비결입니다. 유광은 물때가 적게 보입니다.",
      "match": "매트 화이트 세라믹 화병 · 비정형 도자기 트레이 · 무광 파스타볼 2P · 미니멀 머그·소서 세트"
    },
    {
      "id": "glass",
      "name": "유리",
      "en": "Glass",
      "category": "tea",
      "icon": "gaiwan",
      "space": "창가 · 밝은 식탁 · 차 자리",
      "care": "미온수와 중성세제로 씻고, 물때는 구연산을 푼 물에 잠시 담가 부드럽게 닦습니다.",
      "caution": "급격한 온도 차와 충격에 약합니다. 내열 여부와 전자레인지 사용 가능 여부는 판매처 표기를 확인하세요.",
      "tip": "보관할 때 서로 닿지 않게 두면 흠집이 줄고, 우려낸 차의 빛깔을 그대로 보여 주어 다기에 잘 어울립니다.",
      "match": "유리·세라믹 개완·다관 입문 세트 · 차 거름망·숙우(공도배) 2인 티세트"
    },
    {
      "id": "wood",
      "name": "우드·라탄",
      "en": "Wood & Rattan",
      "category": "wood",
      "icon": "woodtray",
      "space": "차 자리 · 식탁 · 현관",
      "care": "물에 오래 담그지 않고 젖은 천으로 닦은 뒤, 마른 천으로 물기를 바로 제거합니다.",
      "caution": "물·열·직사광선에 약합니다. 오일 마감 여부를 확인하고, 라탄은 물기가 많은 컵에 자국이 남을 수 있습니다.",
      "tip": "주기적으로 소량의 우드 오일로 마감을 보충하고 통풍이 잘되는 곳에 두면 결이 오래 살아 있습니다.",
      "match": "월넛·아카시아 우드 차판·서빙 트레이 · 라탄·린넨 티코스터 4매 세트"
    },
    {
      "id": "incense",
      "name": "인센스·원목향",
      "en": "Incense & Wood Scent",
      "category": "incense",
      "icon": "holder",
      "space": "책상 · 침실 옆 · 휴식 자리",
      "care": "재받침은 마른 천으로 비우고, 홀더는 물티슈로 닦은 뒤 완전히 건조합니다.",
      "caution": "타는 동안 자리를 비우지 말고 가연물에서 떨어뜨려 공기를 순환시키세요. 어린이와 반려동물 손이 닿는 곳은 피하고, 원료와 연소 시간은 판매처 표기를 확인합니다.",
      "tip": "한 번에 하나씩 태우고 잔여 재를 바로 비우면 냄새가 덜 배어 홀더를 오래 깨끗하게 쓸 수 있습니다.",
      "match": "세라믹·스톤 인센스 홀더 & 트레이 · 천연 백단향·팔로산토 스틱 홀더 세트"
    }
  ],
  "faq": [
    {
      "id": "glossy-vs-matte",
      "no": "Q1",
      "question": "유광과 무광 세라믹은 뭐가 다른가요?",
      "answer": "유광은 유약이 빛을 반사해 또렷하고 반짝이는 인상을, 무광은 빛을 부드럽게 머금어 차분한 인상을 줍니다. 무광은 물때와 기름 자국이 유광보다 눈에 띌 수 있어 사용 후 바로 닦아 말리는 습관이 중요합니다. 식기세척기 사용 가능 여부는 마감과 별개로 제품 표기를 확인하세요."
    },
    {
      "id": "price-differs",
      "no": "Q2",
      "question": "쿠팡·G마켓 버튼에서 가격이 다를 수 있나요?",
      "answer": "네. 같은 품목이라도 판매처마다 판매가·쿠폰·배송비·배송 조건이 다를 수 있습니다. 이 페이지는 실시간 가격을 표시하지 않으므로, 카드의 두 버튼을 차례로 눌러 각 판매처의 실시간 결제 화면에서 가격과 재고를 비교해 주세요."
    },
    {
      "id": "appliance-safe",
      "no": "Q3",
      "question": "식기세척기·전자레인지 사용 가능 여부는 어디서 확인하나요?",
      "answer": "제품마다 달라 이 페이지에서 단정하지 않습니다. 판매처 상세 페이지의 사용 가능 표기와 주의사항을 확인하고, 표기가 없으면 구매 전 판매처에 문의하는 것이 정확합니다. 특히 금선 장식·수작업 유약·우드 제품은 사용 가능 범위가 달라 주의가 필요합니다."
    },
    {
      "id": "link-pending",
      "no": "Q4",
      "question": "링크가 '발급 대기'로 보이는 품목은 언제 열리나요?",
      "answer": "쿠팡 파트너스·G마켓 큐레이터 제휴 링크가 발급되는 대로 해당 버튼이 자동으로 구매 링크로 바뀝니다. 임의의 주소를 넣지 않기 때문에 발급 전까지는 '링크 발급 대기'로 표시되며, 상품 정보와 판매처 비교는 그대로 볼 수 있습니다. 연결 현황은 아래 제휴 고지 영역에서 확인할 수 있습니다."
    }
  ],
  "products": [
    {
      "id": "gaiwan-intro-set",
      "name": "유리·세라믹 개완·다관 입문 세트",
      "nameNote": "첫 다기 한 벌",
      "category": "tea",
      "icon": "gaiwan",
      "tags": [
        "개완",
        "다관",
        "입문"
      ],
      "status": "link-pending",
      "order": 1,
      "summary": "처음 차를 우려내는 분을 위한 개완·다관 한 벌. 맑은 유리와 은은한 세라믹 중 취향에 맞는 쪽으로 시작하기 좋습니다.",
      "highlights": [
        "뚜껑·잔·받침이 함께 오는 기본 구성 위주로 선별",
        "우려낸 차의 빛깔을 지켜보기 좋은 유리, 온기를 머금는 세라믹",
        "첫 다기로 부담 없는 구성과 가격대를 우선"
      ],
      "story": [
        "개완은 뚜껑으로 차를 불리고 잔에 따르는 가장 단순한 다기입니다. 유리는 우려낸 차의 빛깔이 그대로 보이고, 세라믹은 손에 닿는 온기가 오래 남습니다.",
        "판매처마다 유리·세라믹 구성과 포함된 잔의 수가 다릅니다. 아래 쿠팡·G마켓 버튼을 눌러 두 곳의 가격과 구성을 나란히 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "다기·티웨어"
        },
        {
          "label": "소재",
          "value": "유리·세라믹 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "strainer-pitcher-set",
      "name": "차 거름망·숙우(공도배) 2인 티세트",
      "nameNote": "2인 구성",
      "category": "tea",
      "icon": "pitcher",
      "tags": [
        "숙우",
        "공도배",
        "거름망"
      ],
      "status": "link-pending",
      "order": 2,
      "summary": "우린 차를 걸러 담아 두는 숙우(공도배)와 거름망, 2인용 잔을 묶은 티세트. 손님을 맞을 때도 한 번에 두 잔을 낼 수 있습니다.",
      "highlights": [
        "가는 찻잎까지 걸러 주는 거름망 포함 구성",
        "숙우에 불려 농도를 맞춘 뒤 마지막 잔까지 고르게",
        "2인용 잔까지 한 번에 마련하는 세트 위주"
      ],
      "story": [
        "숙우(공도배)는 우린 차를 거름망에 걸러 담아 두는 그릇입니다. 바로 따르지 않고 잠시 담아 두면 잔마다 농도가 고르게 유지됩니다.",
        "거름망의 결이 고운지, 잔이 두 잔 모두 포함되는지는 판매처 상세 표기에서 확인하는 것이 정확합니다. 아래 버튼으로 두 판매처를 비교해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "다기·티웨어"
        },
        {
          "label": "소재",
          "value": "유리·세라믹·스테인리스 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "matte-white-vase",
      "name": "매트 화이트 세라믹 화병",
      "nameNote": "무광 화이트",
      "category": "ceramic",
      "icon": "vase",
      "tags": [
        "화병",
        "무광",
        "세라믹"
      ],
      "status": "link-pending",
      "order": 3,
      "summary": "빛을 부드럽게 머금는 무광 화이트 세라믹 화병. 꽃 한 송이부터 마른 가지까지, 식탁이나 선반 한쪽에 조용히 놓기 좋습니다.",
      "highlights": [
        "유광보다 차분한 무광 마감",
        "꽃 한 송이도 그림이 되는 단정한 실루엣",
        "거실·선반·식탁 어디에나 어울리는 화이트"
      ],
      "story": [
        "화병은 꽃이 없을 때도 공간의 표정을 만듭니다. 무광 화이트 세라믹은 유약의 반사가 적어 빛이 부드럽게 스며들고, 어떤 색의 꽃과도 부딪히지 않습니다.",
        "입구가 좁은지 넓은지에 따라 꽃다발과 가지 중 어울리는 소재가 달라집니다. 판매처의 크기 표기와 실사용 사진을 함께 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "세라믹·오브제"
        },
        {
          "label": "소재",
          "value": "세라믹 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "organic-tray-ring-holder",
      "name": "비정형 도자기 트레이·링 홀더",
      "nameNote": "손으로 빚은 듯한 곡선",
      "category": "ceramic",
      "icon": "tray",
      "tags": [
        "트레이",
        "링홀더",
        "오브제"
      ],
      "status": "link-pending",
      "order": 4,
      "summary": "정형화되지 않은 곡선과 유약의 흐름을 살린 작은 도자기 트레이. 반지·귀걸이를 내려놓는 링 홀더로도 쓰기 좋습니다.",
      "highlights": [
        "하나씩 다른 유약의 흐름을 살핀 비정형 라인",
        "액세서리 받침이나 작은 향 트레이로 겸용",
        "현관·화장대 위 작은 자리를 정리"
      ],
      "story": [
        "손으로 형태를 잡은 도자기 트레이는 모서리가 둥글고 유약이 고이는 부분이 제각각입니다. 그래서 같은 상품이라도 하나하나 다른 표정을 가집니다.",
        "화장대에서는 반지·귀걸이 받침으로, 현관에서는 열쇠나 작은 소지품을 내려놓는 자리로 쓰입니다. 판매처의 실물 사진에서 유약의 흐름을 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "세라믹·오브제"
        },
        {
          "label": "소재",
          "value": "도자기 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "incense-holder-tray",
      "name": "세라믹·스톤 인센스 홀더 & 트레이",
      "nameNote": "재받침 겸용",
      "category": "incense",
      "icon": "holder",
      "tags": [
        "인센스홀더",
        "트레이",
        "세라믹"
      ],
      "status": "link-pending",
      "order": 5,
      "summary": "막대 향을 눕혀 태우는 홀더와 재가 떨어질 트레이를 한 벌로 묶은 구성. 세라믹과 스톤 중 공간 분위기에 맞는 재질을 고르세요.",
      "highlights": [
        "향을 눕혀 태우는 안정적인 홈",
        "떨어진 재를 받아 주는 트레이 구성",
        "세라믹·스톤 소재로 공간 톤에 맞게 선택"
      ],
      "story": [
        "눕혀 태우는 인센스 홀더는 향이 타는 속도가 일정하고, 트레이가 재를 받아 주어 선반이나 책상 위에서도 부담이 적습니다.",
        "세라믹은 따뜻한 인상을, 스톤은 차분한 무게감을 줍니다. 판매처 페이지에서 포함된 홀더와 트레이의 구성, 향의 길이를 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "인센스·향"
        },
        {
          "label": "소재",
          "value": "세라믹·스톤 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "sandalwood-stick-set",
      "name": "천연 백단향·팔로산토 스틱 홀더 세트",
      "nameNote": "스틱 향 + 홀더",
      "category": "incense",
      "icon": "sticks",
      "tags": [
        "백단향",
        "팔로산토",
        "스틱향"
      ],
      "status": "link-pending",
      "order": 6,
      "summary": "은은하고 따뜻한 천연 백단향·팔로산토 계열 스틱 향에, 세워 꽂는 홀더를 함께 고른 세트. 잔잔하게 번지는 목향을 찾는 분께.",
      "highlights": [
        "천연 원료 표기를 확인한 스틱 향 위주",
        "세워 꽂는 홀더로 재가 적게 떨어지는 구성",
        "공간에 오래 남지 않는 잔잔한 목향 계열"
      ],
      "story": [
        "백단향은 부드럽고 따뜻한 목향으로, 팔로산토는 조금 더 스파이시한 결로 알려져 있습니다. 둘 다 단향처럼 무겁지 않아 집 안에서 쓰기 좋습니다.",
        "향의 원료와 함량, 한 묶음에 든 스틱 수는 판매처마다 다릅니다. 판매처 표기에서 천연 원료 여부와 연소 시간을 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "인센스·향"
        },
        {
          "label": "소재",
          "value": "천연 목분·홀더 재질 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "matte-pasta-bowl-2p",
      "name": "무광 도자기 파스타볼·딥플레이트 2P",
      "nameNote": "2개 한 벌",
      "category": "tableware",
      "icon": "bowl",
      "tags": [
        "파스타볼",
        "딥플레이트",
        "2P"
      ],
      "status": "link-pending",
      "order": 7,
      "summary": "파스타·샐러드·국까지 두루 담기는 무광 도자기 볼 2개 세트. 넓고 얕은 형태라 식탁 위에서 음식이 잘 보입니다.",
      "highlights": [
        "국물이 있는 요리도 받아 주는 깊이",
        "2개가 한 벌이라 신혼·자취 식탁에 알맞게",
        "무광 마감으로 음식 색이 더 또렷하게"
      ],
      "story": [
        "파스타볼과 딥플레이트는 깊이와 지름의 비율이 핵심입니다. 너무 깊으면 식기가 무거워 보이고, 너무 얕으면 국물이 흐릅니다. 넓고 완만한 형태를 기준으로 골랐습니다.",
        "전자레인지·식기세척기 사용 가능 여부는 제품마다 다릅니다. 판매처 상세 표기에서 사용 가능 범위를 꼭 확인해 주세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "테이블웨어"
        },
        {
          "label": "소재",
          "value": "도자기 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "mini-mug-saucer",
      "name": "미니멀 머그·소서 홈카페 컵 세트",
      "nameNote": "머그 + 소서",
      "category": "tableware",
      "icon": "mug",
      "tags": [
        "머그",
        "소서",
        "홈카페"
      ],
      "status": "link-pending",
      "order": 8,
      "summary": "군더더기 없는 머그에 받침 접시(소서)를 더한 홈카페 세트. 커피 한 잔, 우린 차 한 잔 내려 놓기 좋은 크기입니다.",
      "highlights": [
        "머그와 받침 접시를 함께 구성",
        "물때 자국을 받침 접시가 받아 주는 홈카페 기본",
        "단정한 원통형으로 어느 식기와도 잘 어울림"
      ],
      "story": [
        "홈카페 식기는 컵 하나의 인상보다 식탁 위에서의 균형이 오래갑니다. 장식이 적은 머그일수록 다른 접시와 섞어 써도 자연스럽습니다.",
        "머그의 용량과 소서의 지름은 판매처 표기를 확인해 주세요. 손잡이를 잡았을 때의 두께감은 실사용 후기에 자주 언급되는 부분입니다."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "테이블웨어"
        },
        {
          "label": "소재",
          "value": "도자기 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "wood-tea-tray",
      "name": "월넛·아카시아 우드 차판·서빙 트레이",
      "nameNote": "월넛 또는 아카시아",
      "category": "wood",
      "icon": "woodtray",
      "tags": [
        "차판",
        "서빙트레이",
        "우드"
      ],
      "status": "link-pending",
      "order": 9,
      "summary": "다기를 올려 두거나 간단한 스낵을 나를 때 쓰는 우드 트레이. 월넛의 짙은 색과 아카시아의 밝은 결 중 골라 쓰는 재미가 있습니다.",
      "highlights": [
        "다기 세트를 얹기 좋은 넉넉한 면",
        "물기 걱정을 덜어 주는 오일 마감 위주",
        "월넛의 짙은 톤 · 아카시아의 밝은 결 중 선택"
      ],
      "story": [
        "차판은 다기 세트의 바닥이 되어 주는 동시에 식탁 위의 작은 풍경이 됩니다. 월넛은 짙고 차분하게, 아카시아는 밝고 경쾌하게 공간을 받쳐 줍니다.",
        "원목은 물과 열에 약하므로 사용 후 바로 물기를 닦아 주는 것이 좋습니다. 판매처 표기에서 마감 방식(오일·우레탄 등)과 손잡이 유무를 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "우드·소품"
        },
        {
          "label": "소재",
          "value": "월넛·아카시아 원목 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    },
    {
      "id": "coaster-set-4p",
      "name": "라탄·린넨 티코스터 4매 세트",
      "nameNote": "4매 한 벌",
      "category": "wood",
      "icon": "coaster",
      "tags": [
        "티코스터",
        "라탄",
        "린넨"
      ],
      "status": "link-pending",
      "order": 10,
      "summary": "컵 밑에 까는 티코스터 4매 세트. 라탄의 짜임과 린넨의 부드러운 촉감 중 식탁 분위기에 맞는 쪽으로 고르세요.",
      "highlights": [
        "4매가 한 벌이라 가족 식탁에 바로 사용",
        "라탄 짜임 또는 린넨 원단 중 선택",
        "물방울 자국과 컵 소리를 함께 잡아 주는 기본템"
      ],
      "story": [
        "티코스터는 작지만 식탁의 인상을 바꾸는 소품입니다. 라탄은 자연스러운 짜임이 살아 있고, 린넨은 부드러운 질감으로 찻잔과 잘 어울립니다.",
        "라탄은 물기가 많은 컵에는 자국이 남을 수 있고, 린넨은 세탁 가능 여부를 확인하는 것이 좋습니다. 판매처 표기에서 소재와 세탁 방법을 확인해 보세요."
      ],
      "specs": [
        {
          "label": "카테고리",
          "value": "우드·소품"
        },
        {
          "label": "소재",
          "value": "라탄·린넨 (판매처 표기 확인)"
        },
        {
          "label": "가격·재고",
          "value": "판매처 실시간 화면 기준",
          "pending": true
        },
        {
          "label": "배송",
          "value": "판매처 정책 기준",
          "pending": true
        }
      ],
      "links": {
        "coupang": "",
        "gmarket": ""
      }
    }
  ]
};
