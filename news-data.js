/* 오늘의 신문 — 일간 기사 데이터 (날짜별 호 보관)

   ■ 호(issue) 묶음
   · ISSUES[0] 이 가장 최근 호(오늘 신문)이다. 1면 정보·기사 7편(1면 머리기사 1편 + 다른 기사 6편)·사진 출처가 호마다 한 덩어리다.
   · 매일 새 호 객체를 ISSUES 맨 앞에 넣고, 지난 호는 지우지 않고 그대로 둔다.
     그러면 앱의 '이전 호 보기'에 날짜·호수 순서대로 쌓인다.
     iso 가 오늘보다 뒤인 호(미리 만든 다음 호)는 앱이 일반 화면에서 숨긴다.
   · 기사마다 url 에 실제 원문 주소를 넣는다. 기사 화면의 '원문 보기'가 이 주소를 새 탭으로 연다.
   · 기사 id 는 호마다 겹치면 안 된다(읽음·퀴즈·스크랩 기록이 섞이지 않도록).
     한 번 쓴 id는 그 호의 기사에 영원히 붙어 있고, 다음 호는 새 id를 쓴다.
     2026-12-08(342호)은 앱 첫 배포 때부터 쓰던 a1~a7을 그대로 두고,
     그 뒤로는 i<호수>a1 형식(예: 356호 → i356a1)을 쓴다.
   · 최상단 2026-12-22 호부터 일간 형식(paper: '오늘의 신문', issue: '제 2026-356호' = 그 해의 몇 번째 날인지)이다.
     화면에는 paper 를 표시하지 않는다.
   · 기사에 chart 가 있으면 1면 우측(사진 옆)과 기사 읽기 화면 본문 아래에 도표 그래프를 그린다.
       예) 동지 — 오늘 하루를 나누면? (서울 기준 24시간) 낮 약 9시간 35분 / 밤 약 14시간 25분

   ■ ox — 주말 놀이터 OX 퀴즈에 쓰는 한 문장(a: true 면 ⭕). 없으면 퀴즈에서 만들어 쓴다.

   ■ 사진 — Wikimedia Commons 공개 사진(CC0·CC BY·CC BY-SA·PD) 또는 자체 SVG(news-assets/). 실패하면 글자 그림으로 대체된다. */

const FIELDS = {
  sci:   { key: 'sci',   label: '과학·우주', emoji: '🚀', color: '#2F5D8A' },
  eco:   { key: 'eco',   label: '생활·경제', emoji: '💰', color: '#B07A23' },
  world: { key: 'world', label: '세상·문화', emoji: '🌍', color: '#6B4A72' },
  sport: { key: 'sport', label: '스포츠',   emoji: '⚽', color: '#3C6B4E' },
  think: { key: 'think', label: '생각거리', emoji: '💭', color: '#A83B24' }
};

const ISSUES = [
 {
    iso: '2027-01-01',
    paper: '오늘의 신문',
    date: '2027년 1월 1일 금요일',
    issue: '제 2027-시험1호',
    weather: {
      icon: '☀️',
      text: '맑음 -14°/-7°',
      dust: '보통·초미세 좋음'
    },
    greeting: '“2027년 새해 첫 아침! 날이 아주 추우니 따뜻하게 입고 즐거운 하루 보내요.”',
    counts: '오늘 7편 · 도표 2개',
    articles: [
      {
        id: 'd20270101a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170698',
        isMain: true,
        lead: true,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 31일',
        chars: '241자',
        title: '2027년 밤하늘엔 우주쇼! 1월 4일 별똥별이 쏟아져요',
        dek: '한국천문연구원이 2027년 주목할 천문현상을 발표했어요. 1월 4일 사분의자리 유성우를 시작으로 가장 큰 보름달, 반영월식, 개기일식이 펼쳐져요.',
        words: ['유성우', '개기일식', '보름달'],
        keys: ['사분의자리 유성우', '유성우', '개기일식', '반영월식', '보름달', '한국천문연구원', '천문현상', '별똥별', '우주쇼'],
        tags: ['1면 머리기사'],
        illo: 'moon',
        illoCap: '그림 · 별똥별과 보름달',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Night_sky_near_Flagstaff_with_meteor.jpg/960px-Night_sky_near_Flagstaff_with_meteor.jpg',
          w: 960,
          h: 641,
          alt: '별이 가득한 밤하늘을 가로지르는 별똥별',
          cap: '사진 · 별이 가득한 밤하늘의 별똥별 (자료 사진) · Coconino National Forest · Wikimedia Commons (Public domain)'
        },
        chart: {
          title: '2027년 우주쇼는 언제?',
          sub: '(월)',
          max: 12,
          items: [
            {
              label: '유성우',
              value: 1.1,
              display: '1월 4일',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '큰 보름달',
              value: 1.7,
              display: '1월 22일',
              color: '#7E6BB5',
              track: '#ECE7F6',
              ink: '#40306B',
              icon: 'moon'
            },
            {
              label: '반영월식',
              value: 2.7,
              display: '2월 21일',
              color: '#B07A23',
              track: '#F3E7CF',
              ink: '#6A4712',
              icon: 'moon'
            },
            {
              label: '개기일식',
              value: 8,
              display: '8월 2일',
              color: '#C97B4A',
              track: '#F6E6DA',
              ink: '#6B3E24',
              icon: 'sun'
            }
          ],
          ticks: ['1월', '7월', '12월'],
          foot: ['🌠 유성우 1월 4일', '☀️ 개기일식 8월 2일'],
          note: '막대가 길수록 한 해 뒤쪽에 있는 우주쇼예요',
          alt: '2027년 우주쇼: 1월 4일 사분의자리 유성우, 1월 22일 가장 큰 보름달, 2월 21일 반영월식, 8월 2일 개기일식'
        },
        body: [
          '새해 첫 우주쇼는 1월 4일 새벽에 찾아와요. 사분의자리 유성우가 쏟아져 별똥별을 한 시간에 80개쯤 볼 수 있어요.',
          '1월 22일에는 2027년에서 가장 큰 보름달이 떠요. 7월 19일의 가장 작은 보름달보다 14%쯤 더 크게 보여요.',
          '2월 21일 아침에는 달이 조금 어두워지는 반영월식이 일어나요. 우리나라에서는 오전 6시 10분부터 봐요.',
          '8월 2일에는 해가 달에 완전히 가려지는 개기일식이 있어요. 아쉽게도 우리나라에서는 못 봐요.'
        ],
        why: '유성우는 우주에 떠다니던 작은 돌과 먼지가 지구의 공기층에 들어와 빛을 내며 타는 별똥별이 한꺼번에 쏟아지는 현상이에요. 달은 지구 주위를 길쭉한 원 모양으로 돌아서 지구와의 거리가 달라지고, 가까울수록 보름달이 더 크게 보여요.',
        ox: {
          a: true,
          q: '2027년 가장 큰 보름달은 1월 22일에 떠요.',
          exp: '한국천문연구원은 2027년 가장 큰 보름달이 1월 22일에 뜬다고 했어요.'
        },
        quiz: {
          content: {
            q: '2027년 새해 첫 우주쇼로 1월 4일 새벽에 찾아오는 것은 무엇일까요?',
            options: ['개기일식', '사분의자리 유성우', '반영월식'],
            answer: 1,
            explain: '한국천문연구원은 1월 4일 새벽에 사분의자리 유성우가 찾아온다고 했어요.'
          },
          word: {
            term: '유성우',
            q: '‘유성우’는 무엇일까요?',
            options: ['비가 많이 오는 것', '별똥별이 한꺼번에 많이 쏟아지는 것', '달이 커지는 것'],
            answer: 1,
            explain: '유성우는 우주의 작은 돌과 먼지가 공기층에 들어와 빛을 내며 타는 별똥별이 한꺼번에 많이 나타나는 현상이에요.'
          }
        }
      },
      {
        id: 'd20270101a2',
        url: 'https://www.bbc.co.uk/newsround/articles/c6lyywe327j9o',
        isMain: false,
        age: 6,
        field: 'sci',
        source: 'BBC Newsround',
        date: '12월 31일',
        chars: '241자',
        title: '하늘에 파도가! 북아일랜드에 나타난 ‘파도 구름’',
        dek: '영국 북아일랜드 바닷가 하늘에 파도처럼 생긴 구름이 나타났어요. 빠른 공기가 느린 공기 위를 지나가면서 구름을 물결 모양으로 밀어 올렸어요.',
        words: ['파도 구름', '공기', '구름'],
        keys: ['파도 구름', '켈빈-헬름홀츠', '구름', '북아일랜드', '바람', '헬름홀츠', '켈빈'],
        tags: ['낱말 파도 구름'],
        illo: 'cloud',
        illoCap: '그림 · 파도 구름',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Kelvin-Helmholtz_waves.jpg/960px-Kelvin-Helmholtz_waves.jpg',
          w: 960,
          h: 637,
          alt: '바닷가 하늘에 파도처럼 물결 모양으로 늘어선 구름',
          cap: '사진 · 파도처럼 생긴 구름 (자료 사진) · Astronautilus · Wikimedia Commons (CC BY 2.0)'
        },
        body: [
          '영국 북아일랜드 바닷가 하늘에 파도처럼 생긴 구름이 나타났어요. 아주 드물게 보이는 ‘파도 구름’이에요.',
          '위쪽의 빠른 공기가 아래쪽의 느린 공기 위를 지나가면서 구름 윗부분을 물결처럼 밀어요. 바람이 바다를 밀어 파도를 만드는 것과 비슷해요.',
          '이 구름은 과학자 헬름홀츠와 켈빈 경의 이름을 따서 ‘켈빈-헬름홀츠 구름’이라고 해요.',
          '비행기가 흔들리는 위험한 공기를 알려 주는 신호가 되기도 하고, 목성과 토성에서도 비슷한 구름이 보인대요.'
        ],
        why: '높은 하늘의 공기와 낮은 하늘의 공기는 흐르는 빠르기가 달라요. 빠른 공기가 느린 공기 위를 지나가면, 바다 위에 파도가 일듯 구름이 물결 모양으로 밀려요.',
        ox: {
          a: false,
          q: '파도 구름은 바람이 전혀 불지 않는 날에만 생겨요.',
          exp: '파도 구름은 빠른 공기와 느린 공기가 서로 다르게 움직일 때, 특히 바람이 부는 날 더 잘 생겨요.'
        },
        quiz: {
          content: {
            q: '파도 구름은 어떻게 만들어질까요?',
            options: ['해가 구름을 녹여서', '비가 구름을 밀어서', '빠른 공기가 느린 공기 위를 지나가서'],
            answer: 2,
            explain: '위쪽의 빠른 공기가 아래쪽의 느린 공기 위를 지나가며 구름을 물결 모양으로 밀어요.'
          },
          word: {
            term: '구름',
            q: '‘구름’은 무엇일까요?',
            options: ['하늘에 떠 있는 작은 물방울이나 얼음 알갱이가 모인 것', '땅속에 있는 단단한 돌', '바다에서 부는 바람'],
            answer: 0,
            explain: '구름은 하늘에 떠 있는 작은 물방울이나 얼음 알갱이가 모인 것이에요.'
          }
        }
      },
      {
        id: 'd20270101a3',
        url: 'https://www.yna.co.kr/view/AKR20261229156400530',
        isMain: false,
        age: 6,
        field: 'eco',
        source: '연합뉴스',
        date: '12월 31일',
        chars: '233자',
        title: '새해부터 아기가 태어나면 ‘아이맞이지원금’을 받아요',
        dek: '2027년 1월 1일부터 태어나는 아기에게 나라가 ‘아이맞이지원금’을 줘요. 첫째는 1,000만원, 둘째는 1,200만원, 셋째부터는 1,500만원이에요.',
        words: ['지원금', '아동기본수당', '우대지역'],
        keys: ['아이맞이지원금', '아동기본수당', '아동수당', '지원금', '첫째', '둘째', '셋째', '출산', '육아'],
        tags: ['낱말 지원금'],
        illo: 'baby',
        illoCap: '그림 · 새해 첫 아기',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Baby_care%2C_Baby_girl%2C_Moscow%2C_Russia.jpg/960px-Baby_care%2C_Baby_girl%2C_Moscow%2C_Russia.jpg',
          w: 960,
          h: 665,
          alt: '침대 위에서 두 팔을 올리고 누워 있는 아기',
          cap: '사진 · 아기 (자료 사진) · Vyacheslav Argenberg · Wikimedia Commons (CC BY 4.0)'
        },
        chart: {
          title: '아이맞이지원금',
          sub: '(만원)',
          max: 1600,
          items: [
            {
              label: '첫째',
              value: 1000,
              display: '1,000만원',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            },
            {
              label: '둘째',
              value: 1200,
              display: '1,200만원',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '셋째',
              value: 1500,
              display: '1,500만원',
              color: '#C98A2E',
              track: '#F6EBD6',
              ink: '#6A4712'
            }
          ],
          ticks: ['0', '800만원', '1,600만원'],
          foot: ['👶 첫째 1,000만원', '👶👶👶 셋째 1,500만원'],
          note: '2027년 1월 1일부터 태어난 아기부터 · 우대지역은 500만원 더 받아요',
          alt: '아이맞이지원금: 첫째 1,000만원, 둘째 1,200만원, 셋째 1,500만원'
        },
        body: [
          '새해 1월 1일부터 아기가 태어나면 나라에서 ‘아이맞이지원금’을 줘요.',
          '첫째는 1,000만원, 둘째는 1,200만원, 셋째부터는 1,500만원이에요. 우대지역에 살면 500만원을 더 받아요.',
          '매달 주던 아동수당도 이름이 ‘아동기본수당’으로 바뀌고, 1월 1일부터 태어난 아기는 매달 20만~30만원을 받아요.',
          '예전에는 아기가 태어나면 받던 돈이 따로따로 있었어요. 새해부터는 ‘아이맞이지원금’ 하나로 합치고 더 많이 줘요.'
        ],
        why: '아기가 태어나면 기저귀와 분유 같은 준비물이 많이 필요해요. 그래서 나라가 부모의 부담을 덜어 주려고 첫째보다 둘째, 셋째에게 더 많은 돈을 주는 거예요.',
        ox: {
          a: true,
          q: '2027년 1월 1일부터 태어난 첫째 아기는 1,000만원의 아이맞이지원금을 받아요.',
          exp: '아이맞이지원금은 첫째 1,000만원, 둘째 1,200만원, 셋째부터 1,500만원이에요.'
        },
        quiz: {
          content: {
            q: '아이맞이지원금을 둘째 아기가 받으면 얼마일까요?',
            options: ['1,000만원', '1,500만원', '1,200만원'],
            answer: 2,
            explain: '첫째는 1,000만원, 둘째는 1,200만원, 셋째부터는 1,500만원이에요.'
          },
          word: {
            term: '지원금',
            q: '‘지원금’은 무엇일까요?',
            options: ['물건을 사고팔 때 내는 세금', '친구에게 빌린 돈', '나라나 기관이 도우려고 주는 돈'],
            answer: 2,
            explain: '지원금은 나라나 기관이 필요한 사람을 돕기 위해 주는 돈이에요.'
          }
        }
      },
      {
        id: 'd20270101a4',
        url: 'https://www.econoi.com/news/articleView.html?idxno=42333',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이 경제신문',
        date: '12월 31일',
        chars: '218자',
        title: '2027년은 ‘붉은 양의 해’! 왜 양일까요?',
        dek: '옛날부터 한 해마다 열두 동물을 차례로 붙였어요. 2027년은 ‘정미년’으로, ‘정’은 빨간색, ‘미’는 양을 뜻해요.',
        words: ['십이지', '육십갑자', '정미년'],
        keys: ['붉은 양', '정미년', '십이지', '육십갑자', '양', '2027년'],
        tags: ['낱말 십이지'],
        illo: 'sheep',
        illoCap: '그림 · 양',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sheep_flock_in_grasland_in_E%C4%9Fribel_01.jpg/960px-Sheep_flock_in_grasland_in_E%C4%9Fribel_01.jpg',
          w: 960,
          h: 640,
          alt: '푸른 언덕 풀밭에 모여 있는 양 떼',
          cap: '사진 · 풀밭에 모인 양 떼 (자료 사진) · Zeynel Cebeci · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '2027년은 ‘붉은 양의 해’예요. 정미년이라고도 해요.',
          '옛날 사람들은 열 개의 글자와 열두 동물을 차례로 이어 60가지 이름을 만들었어요. 같은 이름의 해가 60년마다 돌아와요.',
          '‘정’은 빨간색, ‘미’는 양이에요. 양은 여럿이 모여 다니는 동물이라 복과 평화가 가득 오는 해라고 생각했어요.',
          '나라마다 십이지 동물이 달라요. 베트남은 토끼 대신 고양이, 태국은 돼지 대신 코끼리를 넣기도 해요.'
        ],
        why: '옛날 사람들은 해를 세기 쉽게 하려고 하늘의 열 글자와 땅의 열두 동물을 차례로 짝지었어요. 10과 12가 만나면 60가지가 되어서, 같은 이름의 해가 60년마다 다시 찾아와요.',
        ox: {
          a: true,
          q: '2027년은 ‘정미년’으로, ‘미’가 양을 뜻해 붉은 양의 해예요.',
          exp: '‘정’은 빨간색, ‘미’는 양을 뜻해요. 그래서 2027년은 붉은 양의 해예요.'
        },
        quiz: {
          content: {
            q: '2027년 ‘정미년’에서 ‘정’은 무슨 색을 뜻할까요?',
            options: ['빨간색', '파란색', '하얀색'],
            answer: 0,
            explain: '‘정’은 빨간색을 뜻하고, ‘미’는 양을 뜻해요.'
          },
          word: {
            term: '십이지',
            q: '‘십이지’는 무엇일까요?',
            options: ['하늘에 있는 열두 별자리', '한 해에 있는 열두 달', '한 해씩 차례로 붙인 열두 동물'],
            answer: 2,
            explain: '십이지는 쥐, 소, 호랑이처럼 한 해씩 차례로 붙이는 열두 동물이에요.'
          }
        }
      },
      {
        id: 'd20270101a5',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170697',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 31일',
        chars: '241자',
        title: '세계가 반한 한국 모자 ‘갓’, 국가유산이 돼요',
        dek: '국가유산청이 조선시대 모자 ‘갓’과 갓을 넣어 두던 갓집 등 유물 12건을 국가민속문화유산으로 지정한다고 예고했어요.',
        words: ['갓', '양태', '국가유산'],
        keys: ['갓', '흑립', '주립', '사립', '갓집', '국가유산청', '국가민속문화유산', '양태'],
        tags: ['낱말 갓'],
        illo: 'hat',
        illoCap: '그림 · 갓',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/6/61/Korea-gat-01.jpg',
          w: 730,
          h: 973,
          alt: '노란 옷을 입고 검은 갓을 쓴 사람의 모습',
          cap: '사진 · 갓을 쓴 모습 (자료 사진) · user:Daderot · Wikimedia Commons (CC BY-SA 3.0)'
        },
        body: [
          '영화 ‘케이팝 데몬 헌터스’에 나온 ‘사자 보이즈’가 쓴 모자, 바로 ‘갓’이에요.',
          '갓은 넓은 챙과 우뚝 솟은 원통 모양 윗부분이 있어요. 조선시대 선비들이 햇볕과 비바람을 가리려고 썼어요.',
          '국가유산청은 갓과 갓집 등 유물 12건 28점을 국가민속문화유산으로 지정한다고 29일 예고했어요.',
          '검은 갓은 ‘흑립’, 빨간 갓은 ‘주립’, 얇은 비단을 씌운 갓은 ‘사립’이라고 해요. 19세기 초에는 챙의 지름이 72cm나 되는 갓도 있었어요.'
        ],
        why: '갓은 가는 대나무를 쪼개 모자와 챙을 만들고, 옻칠로 반짝이게 마감했어요. 쓰는 사람의 신분과 지위를 나타내기도 해서 모양과 크기가 아주 다양했고, 그 기술과 역사가 소중해 국가유산이 된 거예요.',
        ox: {
          a: false,
          q: '갓은 조선시대에 왕만 쓸 수 있었던 모자예요.',
          exp: '갓은 옛날 성인 남성이 쓰던 모자로, 선비들도 즐겨 썼어요.'
        },
        quiz: {
          content: {
            q: '국가유산청이 국가민속문화유산으로 지정한다고 예고한 것은 무엇일까요?',
            options: ['한복과 버선', '부채와 붓', '갓과 갓집'],
            answer: 2,
            explain: '국가유산청은 갓과 갓집 관련 유물 12건 28점을 국가민속문화유산으로 지정한다고 예고했어요.'
          },
          word: {
            term: '양태',
            q: '‘양태’는 갓의 어느 부분일까요?',
            options: ['갓을 넣어 두는 상자', '갓의 밑 둘레에 둥글넓적하게 나온 챙', '갓의 꼭대기에 다는 장식'],
            answer: 1,
            explain: '양태는 갓의 밑 둘레 밖으로 둥글넓적하게 나온 챙 부분이에요.'
          }
        }
      },
      {
        id: 'd20270101a6',
        url: 'https://www.yna.co.kr/view/AKR20261231167351007',
        isMain: false,
        age: 6,
        field: 'sport',
        source: '연합뉴스',
        date: '1월 1일',
        chars: '250자',
        title: '농구장에서 새해 맞이! 정관장, 새해맞이 경기 대승',
        dek: '12월 31일 밤 안양에서 프로농구 ‘농구영신’ 경기가 열렸어요. 5,527명이 모인 가운데 안양 정관장이 서울 삼성을 100-64로 이겼어요.',
        words: ['농구영신', '트리플더블', '매진'],
        keys: ['농구영신', '정관장', '삼성', 'KBL', '프로농구', '트리플더블', '매진', '라숀 토마스'],
        tags: ['낱말 농구영신'],
        illo: 'basketball',
        illoCap: '그림 · 농구',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Galatasaray_basketball_players.jpg/960px-Galatasaray_basketball_players.jpg',
          w: 960,
          h: 720,
          alt: '실내 농구장에서 공을 다투는 농구 선수들',
          cap: '사진 · 농구 경기 모습 (자료 사진) · Maurice Flesier · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '12월 31일 밤, 안양 농구장에 5,527명이 모였어요. 한 해의 마지막 밤에 열린 ‘농구영신’이었어요.',
          '경기는 늦게 시작해 자정이 되자마자 타종으로 새해를 맞이했어요. 2016년부터 이어 온 행사예요.',
          '안양 정관장은 삼성을 100-64로 크게 이겼어요. 라숀 토마스는 점수·리바운드·도움을 두 자리씩 올리는 ‘트리플더블’을 해냈어요.',
          '하프타임에는 태권도 공연이, 경기 뒤에는 가수 콘서트가 열렸어요. 선수들은 ‘붉은 노을’을 부르며 새해를 맞았어요.'
        ],
        why: '‘농구영신’은 ‘농구’와 ‘송구영신’을 합친 말이에요. 해가 바뀌는 순간을 농구장에서 함께 보내자는 뜻으로, 매년 12월 31일 늦은 밤에 경기를 열어요. 그래서 평소보다 많은 사람이 모여요.',
        ox: {
          a: true,
          q: '농구영신 경기에서 안양 정관장이 서울 삼성을 100-64로 이겼어요.',
          exp: '정관장이 100-64로 이겨 4연승을 달렸어요.'
        },
        quiz: {
          content: {
            q: '농구영신은 무엇을 합친 말일까요?',
            options: ['농구와 새해 인사', '농구와 송구영신', '농구와 겨울 방학'],
            answer: 1,
            explain: '‘농구’와 ‘송구영신’을 합한 말이에요.'
          },
          word: {
            term: '매진',
            q: '‘매진’은 무엇일까요?',
            options: ['경기가 연장전으로 가는 것', '표가 모두 팔려 남은 표가 없는 것', '선수가 반칙으로 나가는 것'],
            answer: 1,
            explain: '매진은 표가 모두 팔려 남은 표가 없는 것이에요. 이날 5,400석과 입석까지 다 팔렸어요.'
          }
        }
      },
      {
        id: 'd20270101a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170689',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 29일',
        chars: '238자',
        title: '반려동물과 궁궐에 같이 들어가도 될까요?',
        dek: '경복궁 같은 궁궐에 반려동물과 함께 들어갈 수 있게 하자는 이야기가 나왔어요. 함께 즐길 권리와 문화유산을 지켜야 한다는 의견이 맞서요.',
        words: ['반려동물', '문화유산', '알레르기'],
        keys: ['반려동물', '보조견', '궁궐', '경복궁', '창덕궁', '창경궁', '덕수궁', '문화유산', '알레르기'],
        tags: ['낱말 반려동물'],
        illo: 'palace',
        illoCap: '그림 · 궁궐',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Gyeongbokgung_Mar_2025_131.jpg/960px-Gyeongbokgung_Mar_2025_131.jpg',
          w: 960,
          h: 720,
          alt: '경복궁 전각의 화려한 처마와 기둥',
          cap: '사진 · 경복궁 전각 (자료 사진) · Epicgenius · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '경복궁과 덕수궁 같은 궁궐에는 지금 반려동물이 들어갈 수 없어요. 안내견 같은 보조견만 들어갈 수 있어요.',
          '반려동물을 가족처럼 생각하는 사람이 많아져서, 함께 궁궐을 구경하자는 의견이 나왔어요. 정해진 시간에만 가방이나 유모차에 태워 들어가자는 거예요.',
          '하지만 궁궐은 오래된 문화유산이라서, 목줄을 풀거나 배설물을 치우지 않으면 망가질 수 있어요.',
          '동물을 무서워하거나 털 알레르기가 있는 사람도 있어요. 여러분은 어떻게 생각하나요?'
        ],
        why: '궁궐은 우리 조상들이 오래전에 지은 소중한 유산이라서, 사람이 많이 다치거나 더러워지지 않게 지켜야 해요. 반려동물과 함께 편하게 구경하려면 어떤 규칙이 필요할지 함께 생각해 보아요.',
        ox: {
          a: false,
          q: '지금은 경복궁에 반려동물과 함께 들어갈 수 있어요.',
          exp: '지금은 보조견을 빼면 반려동물이 궁궐에 들어갈 수 없어요.'
        },
        quiz: {
          content: {
            q: '궁궐에 반려동물이 들어가지 못하는 까닭은 무엇일까요?',
            options: ['궁궐에는 동물을 위한 방이 없어서', '문화유산을 보호하고 다른 관람객의 불편을 막으려고', '궁궐 안에 개가 많아서'],
            answer: 1,
            explain: '경복궁 등은 문화유산을 보호하고 다른 관람객의 불편을 막으려고 보조견을 빼곤 반려동물 출입을 제한하고 있어요.'
          },
          word: {
            term: '반려동물',
            q: '‘반려동물’은 무엇일까요?',
            options: ['가족처럼 함께 살며 정을 나누는 동물', '산이나 들에서 사는 야생 동물', '박물관에 전시된 동물 모형'],
            answer: 0,
            explain: '반려동물은 가족처럼 함께 살며 정을 나누는 동물이에요.'
          }
        }
      }
    ],
    credits: [
      {
        label: '1면 사진',
        text: '별이 가득한 밤하늘의 별똥별 (자료 사진) · Coconino National Forest · Wikimedia Commons (Public domain)'
      },
      {
        label: '2면 사진',
        text: '파도처럼 생긴 구름 (자료 사진) · Astronautilus · Wikimedia Commons (CC BY 2.0)'
      },
      {
        label: '3면 사진',
        text: '아기 (자료 사진) · Vyacheslav Argenberg · Wikimedia Commons (CC BY 4.0)'
      },
      {
        label: '4면 사진',
        text: '풀밭에 모인 양 떼 (자료 사진) · Zeynel Cebeci · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '5면 사진',
        text: '갓을 쓴 모습 (자료 사진) · user:Daderot · Wikimedia Commons (CC BY-SA 3.0)'
      },
      {
        label: '6면 사진',
        text: '농구 경기 모습 (자료 사진) · Maurice Flesier · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '7면 사진',
        text: '경복궁 전각 (자료 사진) · Epicgenius · Wikimedia Commons (CC BY-SA 4.0)'
      }
    ]
  },

 {
    iso: '2026-12-31',
    paper: '오늘의 신문',
    date: '2026년 12월 31일 목요일',
    issue: '제 2026-363호',
    weather: {
      icon: '☁️',
      text: '흐림 -3°/3°',
      dust: '보통·초미세 보통'
    },
    greeting: '“2026년의 마지막 날 아침! 새해 첫 해를 기다리며 오늘도 즐거운 하루 보내요.”',
    counts: '오늘 7편 · 도표 2개',
    articles: [
      {
        id: 'd20261231a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170684',
        isMain: true,
        lead: true,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 30일',
        chars: '232자',
        title: '독도에서 7시 26분! 새해 첫 해가 가장 먼저 뜨는 곳',
        dek: '한국천문연구원이 2027년 1월 1일 새해 첫 해가 뜨는 시각을 발표했어요. 우리나라에서 가장 먼저 해를 볼 수 있는 곳은 독도이고, 서울은 오전 7시 47분에 해가 떠요.',
        words: ['일출', '지평선', '해발고도'],
        keys: ['독도', '간절곶', '방어진', '일출', '일몰', '한국천문연구원', '7시 26분', '7시 47분', '지평선', '해발고도', '정미년', '붉은 양의 해'],
        tags: ['1면 머리기사'],
        illo: 'sunrise',
        illoCap: '그림 · 새해 첫 해돋이',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Full-orbed_sunrise_over_East_Sea_in_South_Korea.JPG/960px-Full-orbed_sunrise_over_East_Sea_in_South_Korea.JPG',
          w: 960,
          h: 720,
          alt: '바다 위로 둥근 해가 떠오르는 모습',
          cap: '사진 · 바다 위로 떠오르는 해 (자료 사진) · Clementina · Wikimedia Commons (CC BY-SA 3.0)'
        },
        chart: {
          title: '새해 첫 해가 뜨는 시각',
          sub: '(1월 1일)',
          max: 60,
          items: [
            {
              label: '독도',
              value: 26,
              display: '7시 26분',
              color: '#B07A23',
              track: '#F3E7CF',
              ink: '#6A4712',
              icon: 'sun'
            },
            {
              label: '간절곶',
              value: 31,
              display: '7시 31분',
              color: '#C98A2E',
              track: '#F6EBD6',
              ink: '#6A4712',
              icon: 'sun'
            },
            {
              label: '대구',
              value: 36,
              display: '7시 36분',
              color: '#C97B4A',
              track: '#F6E6DA',
              ink: '#6B3E24',
              icon: 'sun'
            },
            {
              label: '서울',
              value: 47,
              display: '7시 47분',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C',
              icon: 'sun'
            }
          ],
          ticks: ['7시', '7시 30분', '8시'],
          foot: ['🌅 독도 7시 26분', '🏙️ 서울 7시 47분'],
          note: '해발고도 0m 기준 · 높은 곳은 2분쯤 더 빨라요',
          alt: '새해 첫 해가 뜨는 시각: 독도 7시 26분, 간절곶 7시 31분, 대구 7시 36분, 서울 7시 47분'
        },
        body: [
          '2027년 새해 첫 해는 1월 1일 오전 7시 26분, 독도에서 가장 먼저 떠요.',
          '육지에서는 울산 간절곶과 방어진에서 7시 31분에 해가 떠요. 부산은 7시 32분, 대구는 7시 36분이에요.',
          '일출은 해의 윗부분이 지평선에 나타나는 순간이에요. 서울은 7시 47분, 인천은 7시 48분에 해가 떠요.',
          '해발고도 100m인 높은 곳에서는 해가 2분쯤 더 일찍 보여요. 새해에는 가족과 함께 첫 해를 보며 소원을 빌어 보세요.'
        ],
        why: '해는 둥근 지구 위를 한쪽에서 다른 쪽으로 차례로 비춰요. 그래서 우리나라에서 동쪽에 있는 독도에 해가 가장 먼저 뜨고, 조금 서쪽에 있는 서울에는 더 늦게 떠요.',
        ox: {
          a: true,
          q: '2027년 새해 첫 해는 우리나라에서 독도에서 가장 먼저 볼 수 있어요.',
          exp: '한국천문연구원은 1월 1일 오전 7시 26분에 독도에서 해가 가장 먼저 뜬다고 했어요.'
        },
        quiz: {
          content: {
            q: '2027년 새해 첫 해를 우리나라에서 가장 먼저 볼 수 있는 곳은 어디일까요?',
            options: ['서울', '독도', '인천'],
            answer: 1,
            explain: '한국천문연구원은 1월 1일 오전 7시 26분에 독도에서 해가 가장 먼저 뜬다고 했어요.'
          },
          word: {
            term: '일출',
            q: '‘일출’은 무엇일까요?',
            options: ['해가 뜨는 것', '해가 지는 것', '눈이 오는 것'],
            answer: 0,
            explain: '일출은 해의 윗부분이 지평선이나 수평선에 나타나기 시작하는 순간이에요.'
          }
        }
      },
      {
        id: 'd20261231a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170687',
        isMain: false,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 30일',
        chars: '211자',
        title: '우리 바다가 참다랑어의 새 집이 됐어요',
        dek: '국립수산과학원이 제주도부터 독도 주변 바다까지 참다랑어의 알과 어린 물고기가 6년 연속 발견됐다고 밝혔어요. 다른 나라 바다에서 주로 알을 낳던 참다랑어가 우리 바다에도 찾아온 거예요.',
        words: ['번식', '알', '독도'],
        keys: ['참다랑어', '태평양참다랑어', '국립수산과학원', '독도', '제주', '6년 연속', '알', '어린 물고기', '번식'],
        tags: ['낱말 번식'],
        illo: 'fish',
        illoCap: '그림 · 참다랑어',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Pacific_bluefin_tuna.jpg/960px-Pacific_bluefin_tuna.jpg',
          w: 960,
          h: 640,
          alt: '푸른 물속을 헤엄치는 참다랑어',
          cap: '사진 · 푸른 물속을 헤엄치는 참다랑어 (자료 사진) · aes256 · Wikimedia Commons (CC BY 2.1 jp)'
        },
        body: [
          '고급 횟감으로 꼽히는 참다랑어가 우리 바다에서 알을 낳고 있어요.',
          '국립수산과학원은 2021년부터 올해까지 6년 내내 참다랑어의 알과 어린 물고기를 찾았다고 했어요.',
          '2021년 7월에는 독도 주변 바다에서 알이, 제주 동쪽 바다에서는 어린 참다랑어가 처음 발견됐어요.',
          '2023년부터는 제주도 남쪽에서 독도 주변까지 보이는 곳이 넓어졌어요. 참다랑어에게 우리 바다가 새 집이 된 거예요.'
        ],
        why: '참다랑어는 먹이를 찾거나 알을 낳으려고 먼 바다를 헤엄쳐 다녀요. 그동안 다른 나라 바다에서 주로 알을 낳던 참다랑어가 이제는 우리 바다에도 알을 낳으러 오는 거예요.',
        ox: {
          a: true,
          q: '참다랑어의 알과 어린 물고기는 2021년부터 6년 연속 우리 바다에서 발견됐어요.',
          exp: '국립수산과학원은 2021년부터 올해까지 6년 연속 발견됐다고 밝혔어요.'
        },
        quiz: {
          content: {
            q: '참다랑어의 알이 처음 발견된 곳은 어디일까요?',
            options: ['독도 주변 바다', '제주 서쪽 바다', '산속 연못'],
            answer: 0,
            explain: '2021년 7월 독도 주변 바다에서 참다랑어 알이 처음 확인됐어요.'
          },
          word: {
            term: '번식',
            q: '‘번식’은 무엇일까요?',
            options: ['바닷물이 높아지는 것', '물고기가 헤엄치는 방법', '생물이 자손을 늘리는 현상'],
            answer: 2,
            explain: '번식은 생물이 자기 자손을 유지하고 늘리는 현상이에요.'
          }
        }
      },
      {
        id: 'd20261231a3',
        url: 'https://www.bbc.co.uk/newsround/articles/ck7998e37jleo',
        isMain: false,
        age: 6,
        field: 'eco',
        source: 'BBC Newsround',
        date: '12월 29일',
        chars: '242자',
        title: '말랑말랑 스퀴시, 가짜는 안전하지 않을 수 있어요',
        dek: '영국에서 올해 가짜 말랑이 장난감이 2만 5천 개 넘게 걸렸어요. 가짜는 안전 검사를 받지 않아 몸에 나쁜 물질이 들었을 수 있어요. 포장을 잘 살펴보는 게 좋아요.',
        words: ['화학물질', '인증', '포장'],
        keys: ['스퀴시', '말랑이', '가짜', '안전 검사', '화학물질', '2만 5천 개', '네 개 중 셋', '포장', '인증 표시', '영국'],
        tags: ['낱말 화학물질'],
        illo: 'toy',
        illoCap: '그림 · 말랑말랑 스퀴시',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Squishy.jpg/960px-Squishy.jpg',
          w: 960,
          h: 1280,
          alt: '손바닥에 올려놓은 분홍색 말랑이 장난감 스퀴시',
          cap: '사진 · 손 위에 올린 분홍 말랑이 장난감 (자료 사진) · DiwangPingkian · Wikimedia Commons (CC BY-SA 3.0)'
        },
        body: [
          '말랑말랑 누르는 장난감 ‘스퀴시’가 올해 아주 인기였어요. 그런데 가짜도 많이 팔렸어요.',
          '영국 국경을 지키는 검사 직원은 올해 가짜 스퀴시가 2만 5천 개 넘게 걸렸다고 했어요.',
          '가짜는 안전 검사를 받지 않아 몸에 나쁜 화학물질이 들었을 수 있어요. 지난해 걸린 가짜 장난감은 넷 중 셋이 검사를 통과하지 못했어요.',
          '포장에 진짜 인증 표시와 회사 이름, 주소가 있는지 살펴보세요. 끈적이거나 이상한 냄새가 나면 쓰지 말고 어른에게 말해요.'
        ],
        why: '진짜 장난감은 안전한 재료로 만들었는지 검사를 받고, 포장에 인증 표시를 붙여요. 가짜는 이런 검사를 받지 않아 몸에 나쁜 물질이 들어 있을 수 있어요.',
        ox: {
          a: false,
          q: '가짜 스퀴시도 진짜처럼 안전 검사를 받고 팔려요.',
          exp: '가짜 스퀴시는 안전 검사를 받지 않아 몸에 나쁜 물질이 들었을 수 있어요.'
        },
        quiz: {
          content: {
            q: '가짜 스퀴시를 조심해야 하는 까닭은 무엇일까요?',
            options: ['진짜보다 너무 작아서', '안전 검사를 받지 않아 나쁜 물질이 들었을 수 있어서', '겨울에 얼어붙어서'],
            answer: 1,
            explain: '가짜 스퀴시는 안전 검사를 받지 않아 몸에 나쁜 화학물질이 들어 있을 수 있어요.'
          },
          word: {
            term: '화학물질',
            q: '‘화학물질’은 무엇일까요?',
            options: ['물건을 만들 때 쓰는 여러 가지 물질', '노래의 제목', '맛있는 과자'],
            answer: 0,
            explain: '화학물질은 물건을 만들 때 쓰이는 여러 가지 물질이에요. 나쁜 화학물질은 몸에 해로울 수 있어요.'
          }
        }
      },
      {
        id: 'd20261231a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170685',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 30일',
        chars: '243자',
        title: '곰으로 변신해 새해 행운을 빌어요!',
        dek: '루마니아 북동부에서는 수백 년 전부터 새해가 되면 곰 가죽을 뒤집어쓰고 춤을 추는 풍습이 있어요. 해마다 12월에는 ‘춤추는 곰 축제’가 열려요.',
        words: ['풍습', '변장', '행진'],
        keys: ['루마니아', '모이네슈티', '곰 가죽', '춤추는 곰 축제', '새해 풍습', '악령', '행운', '행진', '북소리'],
        tags: ['낱말 풍습'],
        illo: 'bear',
        illoCap: '그림 · 곰으로 변신한 축제',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/People_dressed_in_bear_skins%2C_marching_%282%29.jpg/960px-People_dressed_in_bear_skins%2C_marching_%282%29.jpg',
          w: 960,
          h: 540,
          alt: '곰 가죽을 뒤집어쓰고 빨간 장식을 단 채 거리를 걷는 사람들',
          cap: '사진 · 곰 가죽을 쓰고 축제 행진을 하는 사람들 (자료 사진) · Slaythehousebootsdownfrog · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '루마니아 북동부에는 수백 년 전부터 이어 온 새해맞이 풍습이 있어요. 바로 곰 가죽을 뒤집어쓰고 춤을 추는 거예요.',
          '옛날 사람들은 곰 같은 야생동물이 불행과 위험을 막아 준다고 믿었어요. 그래서 곰으로 변장한 사람들이 집집마다 찾아가 춤을 추며 행운을 빌어 줬어요.',
          '오늘날에는 매년 12월 ‘춤추는 곰 축제’가 열려요. 어린이도 어른도 북소리에 맞춰 몸을 흔들며 거리를 행진해요.',
          '신기한 축제를 보려고 세계 여러 나라에서 사람들이 찾아와요.'
        ],
        why: '옛날 사람들은 곰처럼 힘센 야생동물이 사람에게 닥칠 불행과 위험을 막아 준다고 믿었어요. 그 마음을 담아 곰 가죽을 쓰고 춤을 추며 새해의 행운을 빌었어요.',
        ox: {
          a: true,
          q: '루마니아에서는 곰 가죽을 뒤집어쓰고 춤을 추며 새해 행운을 비는 풍습이 있어요.',
          exp: '수백 년 전부터 이어 온 풍습으로, 오늘날에는 ‘춤추는 곰 축제’가 되어 열려요.'
        },
        quiz: {
          content: {
            q: '곰 가죽을 뒤집어쓴 사람들은 무엇을 빌어 주었을까요?',
            options: ['비가 내리지 않기를', '물고기를 많이 잡기를', '새해의 행복과 행운'],
            answer: 2,
            explain: '곰으로 변장한 사람들은 집집마다 찾아가 춤을 추며 새해의 행복과 행운을 빌어 줬어요.'
          },
          word: {
            term: '풍습',
            q: '‘풍습’은 무엇일까요?',
            options: ['한때 유행하는 노래', '옛날부터 전해 내려오는 생활 방식', '겨울에 먹는 음식'],
            answer: 1,
            explain: '풍습은 오랜 옛날부터 전해 내려오는 생활 방식이에요.'
          }
        }
      },
      {
        id: 'd20261231a5',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19210',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 29일',
        chars: '182자',
        title: '내년부터 궁궐은 QR 코드로 쏙 들어가요',
        dek: '국가유산청이 2027년 1월 1일부터 궁궐과 왕릉의 온라인 예매를 시작해요. 미리 예매한 휴대전화 QR 코드를 보여 주면 줄을 서지 않고 바로 들어갈 수 있어요.',
        words: ['예매', 'QR코드', '매표소'],
        keys: ['경복궁', '덕수궁', '창경궁', '창덕궁', '궁궐', '왕릉', '온라인 예매', 'QR 코드', '국가유산청', '2천만 명'],
        tags: ['낱말 예매'],
        illo: 'palace',
        illoCap: '그림 · 궁궐 입장',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Deoksugung%2C_Seoul_-_Seoul3230.jpg/960px-Deoksugung%2C_Seoul_-_Seoul3230.jpg',
          w: 960,
          h: 640,
          alt: '해가 비치는 덕수궁 대한문',
          cap: '사진 · 덕수궁 대한문 (자료 사진) · lumoplank · Wikimedia Commons (CC0)'
        },
        body: [
          '내년 1월 1일부터 경복궁과 덕수궁에 인터넷으로 미리 표를 살 수 있어요.',
          '휴대전화에 뜬 QR 코드를 보여 주면 매표소에 가지 않고 바로 들어갈 수 있어요.',
          '올해 궁궐과 왕릉을 찾은 사람은 처음으로 2천만 명이 넘었어요. 더 편하게 구경할 수 있도록 만든 거예요.',
          '새해에 경복궁이나 덕수궁에 간다면 어른과 함께 미리 예매해 보세요.'
        ],
        why: '미리 예매하면 사람이 몰리는 때를 피할 수 있어요. 매표소에 줄을 서느라 기다리는 시간도 아낄 수 있지요.',
        ox: {
          a: false,
          q: '내년부터는 궁궐에 가도 매표소에서만 표를 살 수 있어요.',
          exp: '국가유산청은 2027년 1월 1일부터 인터넷으로 미리 표를 살 수 있게 한다고 했어요.'
        },
        quiz: {
          content: {
            q: '미리 예매한 사람은 궁궐에 어떻게 들어가나요?',
            options: ['휴대전화에 뜬 QR 코드를 보여 주고 들어가요', '매표소에서 표를 다시 사야 해요', '매표소에서 도장을 받아야 해요'],
            answer: 0,
            explain: '모바일 입장권에 표시된 QR 코드로 매표소를 거치지 않고 바로 들어갈 수 있어요.'
          },
          word: {
            term: '예매',
            q: '‘예매’는 무엇일까요?',
            options: ['물건을 미리 사 두는 것', '표를 미리 사 두는 것', '돈을 빌려 주는 것'],
            answer: 1,
            explain: '예매는 표를 미리 사 두는 거예요. 궁궐에 가기 전에 인터넷으로 미리 살 수 있어요.'
          }
        }
      },
      {
        id: 'd20261231a6',
        url: 'https://www.segye.com/newsView/20261230510407',
        isMain: false,
        age: 6,
        field: 'sport',
        source: '세계일보',
        date: '12월 30일',
        chars: '193자',
        title: '키가 쭉쭉! 농구 선수 꿈나무를 찾아요',
        dek: '한국농구연맹이 만 10세부터 15세까지 키가 큰 어린이와 청소년 20명을 뽑아요. 나이가 많을수록 키 기준도 커져요.',
        words: ['장신', '유망주', '연맹'],
        keys: ['KBL', '한국농구연맹', '장신 유망주', '20명', '만 10세', '165cm', '195cm', '130명', '99명', '농구'],
        tags: ['낱말 장신'],
        illo: 'basketball',
        illoCap: '그림 · 농구',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/2022-07-03_Basketball%2C_M%C3%A4nner%2C_European_Qualifiers%2C_Deutschland_-_Polen_1DX_1386_by_Stepro.jpg/960px-2022-07-03_Basketball%2C_M%C3%A4nner%2C_European_Qualifiers%2C_Deutschland_-_Polen_1DX_1386_by_Stepro.jpg',
          w: 960,
          h: 640,
          alt: '흰색 농구 유니폼을 입은 농구 선수',
          cap: '사진 · 농구 경기에 나선 선수 (자료 사진) · Steffen Prößdorf · Wikimedia Commons (CC BY-SA 4.0)'
        },
        chart: {
          title: '나이별 최소 키',
          sub: '(cm)',
          max: 200,
          items: [
            {
              label: '10세',
              value: 165,
              display: '165cm',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            },
            {
              label: '11세',
              value: 175,
              display: '175cm',
              color: '#4F7FA8',
              track: '#E3EDF5',
              ink: '#23415C'
            },
            {
              label: '12세',
              value: 180,
              display: '180cm',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '13세',
              value: 185,
              display: '185cm',
              color: '#C98A2E',
              track: '#F6EBD6',
              ink: '#6A4712'
            },
            {
              label: '14세',
              value: 190,
              display: '190cm',
              color: '#B0703A',
              track: '#F6E6DA',
              ink: '#6B3E24'
            },
            {
              label: '15세',
              value: 195,
              display: '195cm',
              color: '#A83B24',
              track: '#F3DED8',
              ink: '#6E2416'
            }
          ],
          ticks: ['0cm', '100cm', '200cm'],
          foot: ['🧒 만 10세 165cm', '🧑 만 15세 195cm'],
          note: '나이가 많을수록 기준 키도 커져요',
          alt: '나이별 최소 키: 만 10세 165cm, 11세 175cm, 12세 180cm, 13세 185cm, 14세 190cm, 15세 195cm'
        },
        body: [
          '한국농구연맹이 내년에 농구 선수로 키워 볼 ‘장신 유망주’ 20명을 뽑아요.',
          '만 10세는 키가 165cm, 만 11세는 175cm, 만 15세는 195cm가 넘어야 신청할 수 있어요.',
          '뽑히면 4년 동안 해마다 100만~150만원어치 훈련 물건을 사 주는 돈을 받아요.',
          '2019년부터 지금까지 130명을 뽑았고, 그중 99명이 농구 선수로 뛰고 있어요.'
        ],
        why: '농구는 바스켓이 높은 곳에 있어서 키가 크면 공을 넣기 쉬워요. 그래서 농구연맹은 어릴 때부터 키가 큰 친구를 찾아 미리 키워요.',
        ox: {
          a: true,
          q: '한국농구연맹은 만 10세부터 15세까지 키가 큰 유소년 20명을 뽑아요.',
          exp: '2027 KBL 장신 유망주 발굴 사업으로 만 10~15세 20명을 뽑아요.'
        },
        quiz: {
          content: {
            q: '만 10세 어린이는 키가 몇 cm 넘어야 신청할 수 있을까요?',
            options: ['145cm', '165cm', '195cm'],
            answer: 1,
            explain: '만 10세는 165cm, 만 15세는 195cm가 넘어야 신청할 수 있어요.'
          },
          word: {
            term: '장신',
            q: '‘장신’은 무엇일까요?',
            options: ['발이 빠른 것', '힘이 센 것', '키가 큰 것'],
            answer: 2,
            explain: '장신은 키가 큰 것을 말해요. 한국농구연맹은 키가 큰 유소년을 찾고 있어요.'
          }
        }
      },
      {
        id: 'd20261231a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170700',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 30일',
        chars: '216자',
        title: 'AI가 비행기를 지휘해도 될까요?',
        dek: '미국에서 인공지능(AI)에게 비행기 길을 알려 주는 항공관제 일을 맡기는 방안을 검토했어요. 빠르고 효율적이라는 쪽과 안전을 맡길 수 없다는 쪽이 맞서요.',
        words: ['관제', '인공지능', '안전'],
        keys: ['AI', '인공지능', '항공관제', '미국 연방항공청', 'FAA', '관제사', '고도', '안전', '스마트'],
        tags: ['낱말 관제'],
        illo: 'plane',
        illoCap: '그림 · 하늘의 비행기',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Air_traffic_control_at_Beijing_Daxing_International_Airport.jpg/960px-Air_traffic_control_at_Beijing_Daxing_International_Airport.jpg',
          w: 960,
          h: 640,
          alt: '공항 활주로 옆에 서 있는 관제탑',
          cap: '사진 · 공항의 관제탑과 활주로 (자료 사진) · Benlisquare · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '비행기가 서로 부딪히지 않게 길과 높이를 알려 주는 일을 ‘항공관제’라고 해요.',
          '미국 연방항공청이 이 일을 인공지능(AI)에게 맡기는 방안을 검토했어요. AI는 지치지 않고 많은 정보를 빠르게 살펴요.',
          '하지만 “AI에게 손님의 안전을 맡길 수 없다”고 걱정하는 사람도 많아요.',
          '미국은 이미 관제사를 돕는 AI를 쓰지만 관제사를 대신하지는 않겠다고 했어요. AI와 사람이 함께 일하면 어떨까요?'
        ],
        why: 'AI는 잠이 들거나 지치지 않아서 수많은 비행기를 한꺼번에 살펴요. 하지만 기계도 실수할 수 있어서 어려운 일이 생기면 사람이 도와야 해요.',
        ox: {
          a: false,
          q: '미국 연방항공청은 AI로 관제사를 모두 대신할 계획이라고 했어요.',
          exp: '연방항공청은 AI로 관제사를 대체할 계획은 없고, 안전성이 확인된 경우에만 AI를 더 쓰겠다고 했어요.'
        },
        quiz: {
          content: {
            q: 'AI가 항공관제를 도와주면 좋은 점은 무엇일까요?',
            options: ['비행기를 아주 작게 만들어요', '공항에 눈이 오지 않게 해요', '지치지 않고 많은 정보를 빠르게 살펴요'],
            answer: 2,
            explain: 'AI는 피로를 느끼지 않아 많은 정보를 빠르게 분석할 수 있어요.'
          },
          word: {
            term: '관제',
            q: '‘관제’는 무엇일까요?',
            options: ['비행기를 만들어 파는 것', '날씨를 바꾸는 것', '관리하고 통제하는 것'],
            answer: 2,
            explain: '관제는 관리하고 통제하는 일이에요. 항공관제는 비행기가 안전하게 날도록 살펴요.'
          }
        }
      }
    ],
    credits: [
      {
        label: '1면 사진',
        text: 'Full-orbed sunrise over East Sea in South Korea · Clementina · Wikimedia Commons (CC BY-SA 3.0)'
      },
      {
        label: '2면 사진',
        text: 'Pacific bluefin tuna · aes256 · Wikimedia Commons (CC BY 2.1 jp)'
      },
      {
        label: '3면 사진',
        text: 'Squishy · DiwangPingkian · Wikimedia Commons (CC BY-SA 3.0)'
      },
      {
        label: '4면 사진',
        text: 'People dressed in bear skins, marching (2) · Slaythehousebootsdownfrog · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '5면 사진',
        text: 'Deoksugung, Seoul - Seoul3230 · lumoplank · Wikimedia Commons (CC0)'
      },
      {
        label: '6면 사진',
        text: '2022-07-03 Basketball, Männer, European Qualifiers, Deutschland - Polen 1DX 1386 by Stepro · Steffen Prößdorf · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '7면 사진',
        text: 'Air traffic control at Beijing Daxing International Airport · Benlisquare · Wikimedia Commons (CC BY-SA 4.0)'
      }
    ]
  },

 {
    iso: '2026-12-30',
    paper: '오늘의 신문',
    date: '2026년 12월 30일 수요일',
    issue: '제 2026-362호',
    weather: {
      icon: '☀️',
      text: '맑음 -6°/4°',
      dust: '좋음·초미세 좋음'
    },
    greeting: '“2026년의 마지막 수요일 아침! 따뜻하게 입고 오늘도 즐거운 하루 보내요.”',
    counts: '오늘 7편 · 도표 2개',
    articles: [
      {
        id: 'd20261230a1',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19204',
        isMain: true,
        lead: true,
        age: 6,
        field: 'sci',
        source: '소년한국일보',
        date: '12월 29일',
        chars: '237자',
        title: '지진이 돌을 녹였어요! 천연기념물이 된 경주 바위',
        dek: '국가유산청이 경주 ‘봉길리 슈도타킬라이트’를 천연기념물로 지정했어요. 지진이 날 때 단층이 빠르게 미끄러지며 생긴 마찰열로 돌이 녹아 굳은 흔적이에요.',
        words: ['단층', '마찰열', '천연기념물'],
        keys: ['경주 봉길리', '슈도타킬라이트', '천연기념물', '국가유산청', '지진', '단층', '마찰열', '21cm', '40cm', '규모 7'],
        tags: ['1면 머리기사'],
        illo: 'museum',
        illoCap: '그림 · 지진으로 녹은 돌의 흔적',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Pseudotachylyte_ladder_veins.jpg/960px-Pseudotachylyte_ladder_veins.jpg',
          w: 960,
          h: 640,
          alt: '회색 바위 사이로 보라색으로 녹아 굳은 돌 줄기가 보이는 사진',
          cap: '사진 · 바위 틈을 따라 녹아 굳은 슈도타킬라이트 줄기 (자료 사진) · Christierowe · Wikimedia Commons (CC BY-SA 4.0)'
        },
        chart: {
          title: '녹은 돌 줄기의 두께',
          sub: '(cm)',
          max: 40,
          items: [
            {
              label: '평균 두께',
              value: 21,
              display: '약 21cm',
              color: '#6B4A72',
              track: '#EDE3F0',
              ink: '#43294A'
            },
            {
              label: '최대 두께',
              value: 40,
              display: '40cm',
              color: '#B07A23',
              track: '#F3E7CF',
              ink: '#6A4712'
            }
          ],
          ticks: ['0cm', '20cm', '40cm'],
          foot: ['🪨 평균 두께 약 21cm', '📏 가장 두꺼운 곳 40cm'],
          note: '돌 사이로 녹은 돌이 흘러 굳은 줄기예요',
          alt: '녹은 돌 줄기의 두께: 평균 약 21cm, 최대 40cm'
        },
        body: [
          '경주 봉길리에서 특별한 바위가 천연기념물이 됐어요. 이름은 ‘슈도타킬라이트’예요.',
          '아주 오래전 이곳에 큰 지진이 났어요. 땅속 단층이 빠르게 미끄러지며 생긴 마찰열로 돌이 활활 녹았어요.',
          '녹은 돌은 틈을 따라 흐르다가 금방 식어 굳었어요. 평균 두께는 약 21cm, 가장 두꺼운 곳은 40cm나 돼요.',
          '국가유산청은 이 바위가 규모 7 이상의 큰 지진이 있었다는 증거라고 했어요. 오래전 지진의 흔적을 보여 주는 소중한 기록이에요.'
        ],
        why: '지진이 날 때 땅과 땅이 세게 부딪히며 미끄러지면 그 자리가 몹시 뜨거워져요. 그 열에 돌이 녹았다가 금방 식어 굳으면, 단단한 돌 사이에 줄무늬처럼 남아요.',
        ox: {
          a: true,
          q: '경주 봉길리의 슈도타킬라이트는 지진이 날 때 생긴 열로 돌이 녹아 굳은 흔적이에요.',
          exp: '단층이 빠르게 미끄러지며 생긴 마찰열에 돌이 녹았다가 굳은 흔적이에요.'
        },
        quiz: {
          content: {
            q: '슈도타킬라이트가 생길 때 돌을 녹인 것은 무엇일까요?',
            options: ['바닷물', '마찰열', '바람'],
            answer: 1,
            explain: '단층이 빠르게 미끄러질 때 생긴 마찰열에 돌이 녹았어요.'
          },
          word: {
            term: '단층',
            q: '‘단층’은 무엇일까요?',
            options: ['땅속에서 갈라져 어긋난 자리', '하늘에 있는 구름', '바다 밑의 모래'],
            answer: 0,
            explain: '단층은 땅속 지각이 갈라져 어긋난 자리예요. 지진이 날 때 이곳이 미끄러져요.'
          }
        }
      },
      {
        id: 'd20261230a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170677',
        isMain: false,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 29일',
        chars: '243자',
        title: '바퀴처럼 데굴데굴! 올해 신기한 동물 친구들',
        dek: '올해 과학자들이 놀라운 동물들의 비밀을 새로 밝혔어요. 수레바퀴처럼 구르는 뱀, 빗자루로 몸을 긁는 소, 말을 엿듣고 배우는 개까지 있어요.',
        words: ['운무림', '도구', '유전자'],
        keys: ['레오파르두스 틸카요', '꼬마갈대뱀', '베로니카', '초속 1.72~3.69m', '약 4배', '83%', '운무림', '유전자', '도구'],
        tags: ['낱말 도구'],
        illo: 'sloth',
        illoCap: '그림 · 신기한 동물 친구들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Leopardus_tilcayo_%285x3_cropped%29.jpg/960px-Leopardus_tilcayo_%285x3_cropped%29.jpg',
          w: 960,
          h: 575,
          alt: '나무 위에 서 있는 새로 발견된 야생 고양이 레오파르두스 틸카요',
          cap: '사진 · 새로 발견된 야생 고양이 ‘레오파르두스 틸카요’ (자료 사진) · Paola Nogales Ascarrunz · Wikimedia Commons (CC BY-SA 4.0)'
        },
        chart: {
          title: '뱀의 달리기 속도',
          sub: '(초속 m)',
          max: 4,
          items: [
            {
              label: '구를 때',
              value: 3.69,
              display: '초속 3.69m',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '기어갈 때',
              value: 0.9,
              display: '초속 약 0.9m',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            }
          ],
          ticks: ['0m', '2m', '4m'],
          foot: ['🐍 구를 때 초속 3.69m', '🚶 기어갈 때보다 약 4배 빨라요'],
          note: '평소 기어 다닐 때는 초속 약 0.9m쯤이에요',
          alt: '뱀의 속도: 구를 때 초속 3.69m, 기어갈 때 약 0.9m'
        },
        body: [
          '동남아시아의 작은 뱀 ‘꼬마갈대뱀’은 위험을 느끼면 몸을 수레바퀴처럼 말아 데굴데굴 굴러가요.',
          '구를 때 빠르기는 초속 1.72~3.69m예요. 기어 다닐 때보다 약 4배 빨라요. 구르면서도 머리는 가는 쪽을 봐요.',
          '오스트리아의 소 ‘베로니카’는 빗자루를 입에 물고 몸을 긁어요. 등은 솔로, 배는 손잡이로 긁어요.',
          '개들도 주인이 하는 말을 엿듣고 새 장난감 이름을 83%나 맞혔어요. 볼리비아에서는 100년 만에 새 야생 고양이도 찾았어요.'
        ],
        why: '뱀은 몸을 둥글게 말아 공중으로 살짝 띄운 뒤 굴러요. 넘어지지 않으려고 머리로 방향을 잡아요. 소는 빗자루를 손처럼 알맞게 써요.',
        ox: {
          a: false,
          q: '꼬마갈대뱀은 위험할 때 기어 다니는 것보다 느리게 움직여요.',
          exp: '구를 때는 기어 다닐 때보다 약 4배나 빨라요.'
        },
        quiz: {
          content: {
            q: '꼬마갈대뱀이 위험을 느끼면 어떻게 할까요?',
            options: ['자동차처럼 달려요', '날개로 날아요', '몸을 수레바퀴처럼 굴러요'],
            answer: 2,
            explain: '몸을 수레바퀴처럼 말아 데굴데굴 굴러서 도망쳐요.'
          },
          word: {
            term: '도구',
            q: '‘도구’는 무엇일까요?',
            options: ['맛있는 음식', '일을 할 때 편리하게 쓰는 물건', '노래하는 기계'],
            answer: 1,
            explain: '도구는 일을 할 때 쓰는 물건이에요. 소 베로니카는 빗자루를 도구로 썼어요.'
          }
        }
      },
      {
        id: 'd20261230a3',
        url: 'https://www.bbc.co.uk/newsround/articles/crjeevlezpw2o',
        isMain: false,
        age: 6,
        field: 'eco',
        source: 'BBC Newsround',
        date: '12월 29일',
        chars: '234자',
        title: '헌책방에 있던 ‘호빗’, 5,200파운드에 팔렸어요!',
        dek: '영국 자선 상점에 기부된 ‘호빗’ 책이 경매에서 5,200파운드(약 1,000만 원)에 팔렸어요. 세상에 적게 남은 책은 값이 아주 비싸요.',
        words: ['경매', '희귀본', '파운드'],
        keys: ['호빗', '톨킨', '자선 상점', '경매', '5,200파운드', '해리 포터', '비들 이야기', '195만 파운드', '곰돌이 푸', '43만 파운드', '희귀본'],
        tags: ['낱말 경매'],
        illo: 'books',
        illoCap: '그림 · 비싼 헌책 한 권',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/The_Hobbit_-_title_page_of_first_American_print.jpg',
          w: 936,
          h: 1330,
          alt: '‘호빗’ 초기판 책의 속표지',
          cap: '사진 · ‘호빗’ 초기판 속표지 (자료 사진) · Strebe · Wikimedia Commons (Public domain)'
        },
        body: [
          '영국의 한 자선 상점에 누군가 ‘호빗’ 책을 기부했어요. 그 책이 경매에서 5,200파운드(약 1,000만 원)에 팔렸어요.',
          '80년도 더 전에 나온 책인데, 톨킨이 직접 그린 그림이 들어간 세 번째로 찍어 낸 판이에요.',
          '직접 쓴 ‘비들 이야기’는 195만 파운드에, ‘곰돌이 푸’ 지도 그림은 43만 파운드에 팔렸어요.',
          '세상에 적게 남은 책은 찾는 사람이 많아 값이 비싸져요. 오래된 헌책도 잘 살피면 보물이 될 수 있어요.'
        ],
        why: '같은 책이라도 오래전에 적게 찍어 남은 게 적으면 값이 아주 비싸져요. 이런 책을 ‘희귀본’이라고 해요. 드물수록 찾는 사람이 많아지기 때문이에요.',
        ox: {
          a: true,
          q: '자선 상점에 기부된 ‘호빗’ 책이 경매에서 5,200파운드에 팔렸어요.',
          exp: '오래되고 드문 ‘호빗’ 책이 경매에서 5,200파운드에 팔렸어요.'
        },
        quiz: {
          content: {
            q: '‘호빗’ 책은 경매에서 얼마에 팔렸을까요?',
            options: ['5,200파운드', '520파운드', '52,000파운드'],
            answer: 0,
            explain: '‘호빗’ 책은 5,200파운드에 팔렸어요.'
          },
          word: {
            term: '경매',
            q: '‘경매’는 무엇일까요?',
            options: ['가게에서 정해진 값에 파는 것', '공짜로 나눠 주는 것', '값을 불러 가장 높은 사람에게 파는 것'],
            answer: 2,
            explain: '경매는 값을 불러 주고 가장 높게 부른 사람에게 물건을 파는 것이에요.'
          }
        }
      },
      {
        id: 'd20261230a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170672',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 28일',
        chars: '245자',
        title: '나무처럼 뻗은 기둥! 가우디가 만든 바르셀로나',
        dek: '올해는 건축가 안토니오 가우디가 세상을 떠난 지 100년이 되는 해예요. 스페인 바르셀로나에 있는 가우디의 건축물을 어린이기자가 둘러봤어요.',
        words: ['건축가', '스테인드글라스', '곡선'],
        keys: ['가우디', '바르셀로나', '카사 바트요', '구엘 공원', '사그라다 파밀리아', '1882년', '스테인드글라스', '곡선', '건축가'],
        tags: ['낱말 건축가'],
        illo: 'museum',
        illoCap: '그림 · 나무줄기처럼 뻗은 성당 기둥',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Sagrada_Familia_March_2015-10a.jpg/960px-Sagrada_Familia_March_2015-10a.jpg',
          w: 960,
          h: 722,
          alt: '나무줄기처럼 갈라진 기둥이 있는 사그라다 파밀리아 성당 천장',
          cap: '사진 · 사그라다 파밀리아 성당 천장 (자료 사진) · Alvesgaspar · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '올해는 스페인의 건축가 가우디가 세상을 떠난 지 100년이 되는 해예요. 어린이기자가 바르셀로나를 둘러봤어요.',
          '‘카사 바트요’는 자연에서 본 곡선으로 꾸민 집이에요. ‘구엘 공원’에는 깨진 타일로 꾸민 구불구불한 벤치가 있어요.',
          '‘사그라다 파밀리아’ 성당은 1882년부터 아직도 짓고 있어요. 성당 안 기둥은 나무줄기처럼 뻗다가 가지처럼 갈라져요.',
          '스테인드글라스를 통해 들어오는 빛도 정말 아름다웠어요. 가우디는 자연의 모습을 건물에 담았어요.'
        ],
        why: '가우디는 건물을 상자처럼 곧게 짓지 않고, 나무와 꽃, 물결 같은 자연의 모양을 닮게 지었어요. 그래서 성당 기둥이 숲속 나무처럼 보여요.',
        ox: {
          a: true,
          q: '가우디는 자연의 모양을 닮은 건축물을 많이 지었어요.',
          exp: '가우디는 자연에서 영감을 받은 곡선으로 카사 바트요와 사그라다 파밀리아 성당 등을 지었어요.'
        },
        quiz: {
          content: {
            q: '사그라다 파밀리아 성당의 기둥은 무엇을 닮았을까요?',
            options: ['자동차', '나무줄기와 가지', '책상'],
            answer: 1,
            explain: '성당 안 기둥은 나무줄기처럼 뻗다가 가지처럼 갈라져 있어요.'
          },
          word: {
            term: '건축가',
            q: '‘건축가’는 무엇을 하는 사람일까요?',
            options: ['비행기를 조종하는 사람', '노래를 부르는 사람', '집이나 건물을 설계하고 짓는 사람'],
            answer: 2,
            explain: '건축가는 건물을 어떻게 지을지 생각하고 설계하는 사람이에요.'
          }
        }
      },
      {
        id: 'd20261230a5',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19207',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 29일',
        chars: '245자',
        title: '새해 첫날, 극장에서 뽀로로를 만나요!',
        dek: '2027년 새해 극장가에 재미있는 애니메이션들이 잇따라 찾아와요. 1월 1일에는 ‘뽀로로 극장판 하늘도시 대모험’이 개봉해요.',
        words: ['개봉', '애니메이션', '타임머신'],
        keys: ['뽀로로 극장판 하늘도시 대모험', '엘리시온', '너의 이름은', '와일드우드', '극장판 브레드이발소', '개봉', '1월 1일', '인공지능'],
        tags: ['낱말 개봉'],
        illo: 'parade',
        illoCap: '그림 · 팝콘 들고 영화관으로',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Cinema_popcorn_bucket.jpg/960px-Cinema_popcorn_bucket.jpg',
          w: 960,
          h: 919,
          alt: '영화관 팝콘이 가득 담긴 컵',
          cap: '사진 · 영화관 팝콘 (자료 사진) · مانفی · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '2027년 새해에는 극장에서 만날 애니메이션이 가득해요. 1월 1일에는 ‘뽀로로 극장판 하늘도시 대모험’이 개봉해요.',
          '뽀로로와 친구들은 인공지능(AI)이 만든 미래도시 ‘엘리시온’의 비밀을 밝히려고 모험을 떠나요.',
          '1월 4일에는 ‘너의 이름은’이 다시 오고, 1월 6일에는 소녀가 숲으로 떠나는 ‘와일드우드’가 개봉해요.',
          '1월 21일에는 ‘극장판 브레드이발소’도 찾아와요. 타임머신을 타고 과거로 떠나는 이야기예요. 새해엔 어떤 영화를 볼까요?'
        ],
        why: '영화는 정해진 날에 극장에서 처음으로 보여 줘요. 이날을 ‘개봉일’이라고 해요. 새해에는 아이들이 좋아하는 만화 영화를 많이 보여 주려고 개봉일을 맞춰요.',
        ox: {
          a: true,
          q: '‘뽀로로 극장판 하늘도시 대모험’은 1월 1일 개봉해요.',
          exp: '뽀로로 극장판 하늘도시 대모험은 2027년 1월 1일 개봉해요.'
        },
        quiz: {
          content: {
            q: '‘뽀로로 극장판 하늘도시 대모험’에 나오는 미래도시의 이름은 무엇일까요?',
            options: ['바닷속 도시', '엘리시온', '눈 덮인 마을'],
            answer: 1,
            explain: 'AI가 만든 미래도시 ‘엘리시온’을 배경으로 펼쳐지는 이야기예요.'
          },
          word: {
            term: '개봉',
            q: '영화에서 ‘개봉’은 무슨 뜻일까요?',
            options: ['영화가 처음으로 극장에서 상영되는 것', '영화를 다 찍는 것', '영화 포스터를 그리는 것'],
            answer: 0,
            explain: '개봉은 영화가 처음으로 극장에서 사람들에게 보여지는 날이에요.'
          }
        }
      },
      {
        id: 'd20261230a6',
        url: 'https://www.yna.co.kr/view/AKR20261229113500056',
        isMain: false,
        age: 6,
        field: 'sport',
        source: '연합뉴스',
        date: '12월 29일',
        chars: '246자',
        title: '새해 첫날 겨울 바다에 펭귄처럼 풍덩!',
        dek: '제주 서귀포 중문색달해수욕장에서 1월 1일 ‘국제펭귄수영대회’가 열려요. 미리 신청한 500명이 겨울 바다로 뛰어들어요.',
        words: ['입수', '어묵탕', '안전요원'],
        keys: ['서귀포', '중문색달해수욕장', '국제펭귄수영대회', '1월 1일', '500명', '12시 40분', '어묵탕', '입수', '펭귄 핀 이어달리기', '안전요원'],
        tags: ['낱말 입수'],
        illo: 'skate',
        illoCap: '그림 · 겨울 바다로 풍덩',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Busan_Polar_Bear_Swimming_Contest.jpg/960px-Busan_Polar_Bear_Swimming_Contest.jpg',
          w: 960,
          h: 545,
          alt: '겨울 바다에 많은 사람이 동시에 뛰어드는 모습을 위에서 찍은 사진',
          cap: '사진 · 겨울 바다 수영 대회 (자료 사진) · 부산광역시 · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '2027년 새해 첫날, 제주 서귀포 바다에 사람들이 펭귄처럼 풍덩 뛰어들어요. ‘국제펭귄수영대회’가 열리기 때문이에요.',
          '중문색달해수욕장에서 열려요. 미리 신청한 500명이 몸을 풀고 12시 40분부터 바다로 들어가요.',
          '아이들은 ‘펭귄 핀 이어달리기’와 ‘행운 거북알 찾기’도 즐겨요. 뛰어든 사람에게는 따뜻한 어묵탕도 나눠 줘요.',
          '차가운 바다에 들어가기 전에는 꼭 몸을 풀어야 해요. 안전요원도 함께 있어요. 새해 첫날 용기 내어 도전해 볼까요?'
        ],
        why: '바닷물은 겨울이면 몹시 차가워요. 그래서 대회에서는 몸을 충분히 풀고, 안전요원과 구조선을 준비한 뒤 잠깐 들어갔다 빨리 나와요.',
        ox: {
          a: false,
          q: '펭귄수영대회는 여름에 열려요.',
          exp: '대회는 2027년 1월 1일, 새해 첫날 열려요.'
        },
        quiz: {
          content: {
            q: '펭귄수영대회에서 바다에 들어가는 사람은 모두 몇 명일까요?',
            options: ['500명', '50명', '5,000명'],
            answer: 0,
            explain: '미리 신청한 500명만 바다에 들어갈 수 있어요.'
          },
          word: {
            term: '입수',
            q: '‘입수’는 무슨 뜻일까요?',
            options: ['물속으로 들어감', '물 위로 나옴', '물을 마심'],
            answer: 0,
            explain: '입수는 물속으로 들어가는 것이에요. 이 대회에서는 500명만 입수해요.'
          }
        }
      },
      {
        id: 'd20261230a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170689',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 29일',
        chars: '242자',
        title: '반려동물과 궁궐에 같이 들어가도 될까?',
        dek: '경복궁 같은 궁궐에 반려동물도 들어갈 수 있게 하자는 이야기가 나와 찬반 토론이 열렸어요. 같이 가야 한다는 쪽과 문화유산을 지켜야 한다는 쪽이 맞섰어요.',
        words: ['문화유산', '알레르기', '보조견'],
        keys: ['경복궁', '궁궐', '반려동물', '문화유산', '알레르기', '보조견', '찬반 토론', '목줄', '유모차'],
        tags: ['낱말 보조견'],
        illo: 'speech',
        illoCap: '그림 · 궁궐에 함께 가도 될까?',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Dog_on_leash_at_Jonquil_Park%2C_Chicago%2C_Illinois.png',
          w: 751,
          h: 996,
          alt: '파란 목줄을 하고 풀밭에 앉아 있는 작은 강아지',
          cap: '사진 · 목줄을 하고 산책 중인 강아지 (자료 사진) · Shotgunheist · Wikimedia Commons (CC BY 4.0)'
        },
        body: [
          '요즘 경복궁 같은 궁궐에 반려동물과 함께 들어가도 될까요? 어린이들이 이 질문으로 찬반 토론을 벌였어요.',
          '찬성하는 쪽은 “들어갈 수 있는 요일과 시간을 정하고, 가방이나 유모차에 태우면 된다”고 했어요.',
          '반대하는 쪽은 “궁궐은 소중한 문화유산이라서 보호해야 한다”고 했어요. “동물을 무서워하거나 털 알레르기가 있는 사람도 있다”고요.',
          '지금은 장애인 보조견 말고는 궁궐에 들어가기 어려워요. 모두가 즐겁게 지키려면 어떤 규칙이 필요할까요?'
        ],
        why: '궁궐은 오래된 돌과 나무로 지어서 약해요. 강아지가 짖거나 뛰면 다른 사람이 다치거나 문화유산이 상할 수 있어요. 규칙을 만들 때는 모두의 마음을 생각해야 해요.',
        ox: {
          a: false,
          q: '지금은 어떤 반려동물이든 궁궐에 자유롭게 들어갈 수 있어요.',
          exp: '지금은 장애인 보조견 등을 빼고는 반려동물의 궁궐 출입을 제한하고 있어요.'
        },
        quiz: {
          content: {
            q: '반려동물의 궁궐 출입을 반대하는 까닭은 무엇이었을까요?',
            options: ['궁궐이 너무 좁아서', '궁궐이 문화유산이라 지켜야 하니까', '동물이 길을 잃을까 봐'],
            answer: 1,
            explain: '궁궐은 소중한 문화유산이라 반려동물이 훼손할 수 있어 조심해야 한다고 했어요.'
          },
          word: {
            term: '보조견',
            q: '‘보조견’은 어떤 개일까요?',
            options: ['경주를 하는 개', '산에서 사는 개', '장애인을 돕도록 훈련받은 개'],
            answer: 2,
            explain: '보조견은 눈이 안 보이거나 몸이 불편한 사람을 돕도록 훈련받은 개예요.'
          }
        }
      }
    ],
    credits: [
      {
        label: '1면 사진',
        text: 'Pseudotachylyte ladder veins · Christierowe · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '2면 사진',
        text: 'Leopardus tilcayo (5x3 cropped) · Paola Nogales Ascarrunz · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '3면 사진',
        text: 'The Hobbit - title page of first American print · Strebe · Wikimedia Commons (Public domain)'
      },
      {
        label: '4면 사진',
        text: 'Sagrada Familia March 2015-10a · Alvesgaspar · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '5면 사진',
        text: 'Cinema popcorn bucket · مانفی · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '6면 사진',
        text: 'Busan Polar Bear Swimming Contest · Busan Metropolitan city · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '7면 사진',
        text: 'Dog on leash at Jonquil Park, Chicago, Illinois · Shotgunheist · Wikimedia Commons (CC BY 4.0)'
      }
    ]
  },

 {
    iso: '2026-12-29',
    paper: '오늘의 신문',
    date: '2026년 12월 29일 화요일',
    issue: '제 2026-361호',
    weather: {
      icon: '☀️',
      text: '맑음 -6°/3°',
      dust: '좋음·초미세 좋음'
    },
    greeting: '“한 해의 끝이 보이는 화요일! 오늘은 어떤 이야기가 기다리고 있을까요?”',
    counts: '오늘 7편 · 도표 2개',
    articles: [
      {
        id: 'd20261229a1',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19192',
        isMain: true,
        lead: true,
        age: 6,
        field: 'sci',
        source: '소년한국일보',
        date: '12월 28일',
        chars: '241자',
        title: '로봇개가 달렸어요! 올해의 과학 뉴스 10개',
        dek: '한국과학기술단체총연합회가 ‘2026년 올해의 10대 과학기술 뉴스’를 뽑았어요. 누리호와 로봇개, 새 태양전지까지 10가지예요.',
        words: ['누리호', '로봇개', '태양전지'],
        keys: ['누리호', '라이보2', '로봇개', '마라톤', '태양전지', '페로브스카이트', '27.6%', '제임스 웹', '우주망원경', 'AI 기본법', '10대 과학기술 뉴스', '4만 3,155명'],
        tags: ['1면 머리기사'],
        illo: 'rocket',
        illoCap: '그림 · 하늘로 올라가는 누리호',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/P_R_KSLV-2_211021_0113.jpg/960px-P_R_KSLV-2_211021_0113.jpg',
          w: 960,
          h: 724,
          alt: '불꽃을 뿜으며 하늘로 오르는 누리호',
          cap: '사진 · 누리호가 불꽃을 뿜으며 오르는 순간 (자료 사진) · 한국항공우주연구원 · Wikimedia Commons (공공누리 제1유형)'
        },
        body: [
          '올해 가장 빛난 과학기술 뉴스 10가지가 뽑혔어요. 4만 3,155명이 투표해 2005년 이래 가장 많았어요.',
          '우리나라 로켓 ‘누리호’가 10월에 다섯 번째로 하늘로 올랐어요. 로봇개 ‘라이보2’는 마라톤 풀코스를 달렸어요.',
          '햇빛을 전기로 바꾸는 새 태양전지는 27.6% 효율을 냈어요. 제임스 웹 우주망원경도 행성의 비밀을 찾았어요.',
          '인공지능(AI)에 관한 ‘AI 기본법’도 새로 생겼어요. 투표한 사람 94.7%는 보통 사람이었어요.'
        ],
        why: '로봇개는 네 발로 한 걸음씩 균형을 잡으며 달려요. 하늘로 가는 로켓, 햇빛을 전기로 바꾸는 전지도 사람들이 오래 연구한 끝에 만들었어요.',
        ox: {
          a: true,
          q: '올해의 10대 과학기술 뉴스에 우리나라 로켓 ‘누리호’가 들어갔어요.',
          exp: '누리호가 10월에 다섯 번째로 발사에 성공하며 올해의 과학 뉴스 10개에 뽑혔어요.'
        },
        quiz: {
          content: {
            q: '10대 뉴스에서 마라톤 풀코스를 끝까지 달린 로봇개의 이름은 무엇일까요?',
            options: ['라이보2', '누리호', '제임스 웹'],
            answer: 0,
            explain: '네 발로 뛰는 로봇개 ‘라이보2’가 마라톤 풀코스를 완주했어요.'
          },
          word: {
            term: '누리호',
            q: '‘누리호’는 무엇일까요?',
            options: ['우리나라가 만든 인공위성', '우리나라가 만든 비행기', '우리나라가 만든 우주 로켓'],
            answer: 2,
            explain: '누리호는 인공위성을 우주로 실어 보내는 우리나라의 우주 로켓이에요.'
          }
        }
      },
      {
        id: 'd20261229a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170660',
        isMain: false,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 28일',
        chars: '244자',
        title: '지우개만 한 카메라가 우주에서 지구를 찰칵!',
        dek: '누리호에 실려 간 작은 위성 ‘율리시스’가 지구를 찍었어요. 사진을 찍은 카메라는 지우개만 하고, 무게는 12g이에요.',
        words: ['화소', '인공위성', '진동'],
        keys: ['율리시스', '누리호 5차', '카메라', '지우개', '3.7cm', '2.7cm', '2.1cm', '12g', '진동', '영하 50도', '영상 100도', '500만 화소', '인공위성'],
        tags: ['낱말 화소'],
        illo: 'rocket',
        illoCap: '그림 · 우주에서 지구를 찍는 카메라',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/The_Blue_Marble%2C_AS17-148-22727.jpg/960px-The_Blue_Marble%2C_AS17-148-22727.jpg',
          w: 960,
          h: 960,
          alt: '우주에서 본 파란 지구',
          cap: '사진 · 우주에서 본 지구 (자료 사진) · NASA · Wikimedia Commons (Public domain)'
        },
        body: [
          '누리호 5차에 실려 간 인공위성 ‘율리시스’가 찍은 지구 사진이에요. 이 사진을 찍은 카메라는 지우개만 해요.',
          '크기는 가로 3.7cm, 세로 2.7cm, 높이 2.1cm예요. 무게도 12g밖에 안 나가요. 작아야 작은 위성에 여러 부품을 함께 실을 수 있어요.',
          '위성을 쏘아 올릴 때의 진동과 영하 50도~영상 100도의 온도도 견디는지 시험을 통과했어요.',
          '이 카메라는 500만 화소로 사진을 찍어요. 앞으로는 우주 탐사 로봇에도 쓰일 거예요.'
        ],
        why: '위성이 우주로 날아갈 때는 몹시 흔들리고, 우주에서는 온도가 크게 바뀌어요. 그래서 카메라를 아주 작고 튼튼하게 만들어야 해요.',
        ox: {
          a: false,
          q: '우주용 카메라는 크고 무거워야 우주를 잘 견딜 수 있어요.',
          exp: '이 카메라는 가로 3.7cm, 무게 12g으로 아주 작고 가벼워요. 작아야 위성에 싣기 좋아요.'
        },
        quiz: {
          content: {
            q: '이 카메라의 무게는 얼마일까요?',
            options: ['120g', '12g', '1,200g'],
            answer: 1,
            explain: '카메라 무게는 12g밖에 안 나가요.'
          },
          word: {
            term: '화소',
            q: '‘화소’는 무엇을 셀 때 쓰는 말일까요?',
            options: ['배터리의 무게', '사진을 이루는 작은 점의 수', '위성의 높이'],
            answer: 1,
            explain: '‘화소’는 사진을 이루는 작은 점이에요. 화소가 많을수록 사진이 더 자세해요.'
          }
        }
      },
      {
        id: 'd20261229a3',
        url: 'https://www.econoi.com/news/articleView.html?idxno=42325',
        isMain: false,
        age: 6,
        field: 'eco',
        source: '어린이 경제신문',
        date: '12월 28일',
        chars: '250자',
        title: '1그램에 1만 달러! 와칸다의 비밀 광물',
        dek: '영화에 나오는 나라 ‘와칸다’에는 1그램에 1만 달러나 하는 광물 ‘비브라늄’이 있어요. 비브라늄으로 와칸다는 어떻게 부자가 됐을까요?',
        words: ['광물', '독점', '수출'],
        keys: ['와칸다', '비브라늄', '블랙 팬서', '광물', '로듐', '1그램', '1만 달러', '31그램', '수출', '독점', '자갈치 시장'],
        tags: ['낱말 독점'],
        illo: 'market',
        illoCap: '그림 · 반짝이는 비밀 광물',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Rhodium_powder_pressed_melted.jpg/960px-Rhodium_powder_pressed_melted.jpg',
          w: 960,
          h: 491,
          alt: '은백색 금속 로듐 조각과 가루',
          cap: '사진 · 은백색 금속 로듐 (자료 사진) · Alchemist-hp · Wikimedia Commons (CC BY-SA 3.0 de)'
        },
        chart: {
          title: '같은 무게 1g의 값',
          sub: '(달러)',
          max: 10000,
          items: [
            {
              label: '비브라늄 1g',
              value: 10000,
              display: '1만 달러',
              color: '#B07A23',
              track: '#F3E7CF',
              ink: '#6A4712'
            },
            {
              label: '로듐 1g',
              value: 323,
              display: '약 320달러',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            }
          ],
          ticks: ['0달러', '5,000달러', '1만 달러'],
          foot: ['💎 비브라늄 1g = 1만 달러', '🪙 로듐 1g = 약 320달러'],
          note: '로듐 31g의 값이 비브라늄 1g과 비슷해요',
          alt: '같은 무게 1g의 값: 비브라늄 1만 달러, 로듐 약 320달러'
        },
        body: [
          '영화 속 나라 ‘와칸다’에는 특별한 광물 ‘비브라늄’이 묻혀 있어요. 1그램에 1만 달러나 하는 아주 비싼 돌이에요.',
          '진짜 세상에서 가장 비싼 금속 ‘로듐’은 31그램에 1만 달러가 넘어요. 그런데 비브라늄은 1그램만 해도 그만큼 비싸요.',
          '와칸다는 비브라늄의 수출을 막았어요. 다른 나라에 팔지 않고 혼자만 가진 ‘독점’ 덕분에 빠르게 발전했어요.',
          '영화에서 나쁜 사람이 비브라늄을 훔쳐 팔려다 블랙 팬서에게 막혔어요. 귀한 자원은 지키는 일도 중요해요.'
        ],
        why: '세상에 아주 적고 쓸모가 많을수록 물건 값은 비싸져요. 와칸다는 비브라늄을 팔지 않고 자기 기술을 만드는 데 먼저 썼어요.',
        ox: {
          a: true,
          q: '와칸다는 비브라늄을 다른 나라에 팔지 않고 혼자만 썼어요.',
          exp: '와칸다는 비브라늄 수출을 막고, 혼자만 가진 ‘독점’으로 기술을 발전시켰어요.'
        },
        quiz: {
          content: {
            q: '와칸다의 비브라늄은 1그램에 얼마나 할까요?',
            options: ['1달러', '100달러', '1만 달러'],
            answer: 2,
            explain: '비브라늄은 1그램에 1만 달러나 하는 아주 비싼 광물이에요.'
          },
          word: {
            term: '독점',
            q: '‘독점’은 무엇을 뜻할까요?',
            options: ['혼자서만 가지거나 거래하는 것', '여러 나라가 함께 나눠 갖는 것', '공짜로 나누어 주는 것'],
            answer: 0,
            explain: '독점은 다른 사람은 못 하게 하고 혼자서만 가지거나 거래하는 것이에요.'
          }
        }
      },
      {
        id: 'd20261229a4',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19191',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 28일',
        chars: '238자',
        title: '집에서 VR로 경복궁 근정전을 둘러봐요!',
        dek: '국립고궁박물관이 온라인 플랫폼 ‘디지털고궁’을 새로 열었어요. 가상현실(VR)로 궁궐을 둘러보고, 왕실 보자기 퍼즐 게임도 할 수 있어요.',
        words: ['가상현실', '유물', '궁궐'],
        keys: ['디지털고궁', '국립고궁박물관', '가상현실', 'VR', '근정전', '창덕궁 후원', '덕수궁 석조전', '왕실 보자기', '퍼즐', '정조', '화성 행차', '유물'],
        tags: ['낱말 가상현실'],
        illo: 'museum',
        illoCap: '그림 · VR로 둘러보는 궁궐',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg/960px-Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg',
          w: 960,
          h: 540,
          alt: '파란 하늘 아래 우뚝 선 경복궁 근정전',
          cap: '사진 · 경복궁 근정전 (자료 사진) · Basile Morin · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '이제 집에서도 경복궁을 여행할 수 있어요. 국립고궁박물관이 ‘디지털고궁’을 새로 열었어요.',
          '가상현실(VR)로 왕이 나랏일을 보던 근정전, 왕실 가족이 쉬던 창덕궁 후원, 덕수궁 석조전을 둘러봐요.',
          '왕실 보자기 퍼즐과 다른 그림 찾기 게임도 있어요. 정조가 화성으로 행차하는 영상도 볼 수 있어요.',
          '왕실 유물을 카드로 살펴보는 것까지, ‘디지털고궁’에는 4가지 주제, 12가지 내용이 들어 있어요. 옛 궁궐을 집에서도 신나게 만나요.'
        ],
        why: 'VR은 눈앞에 화면을 대는 안경 같은 기계예요. 고개를 돌리면 궁궐의 다른 쪽도 보여서, 진짜 그곳에 서 있는 느낌이 들어요.',
        ox: {
          a: false,
          q: '‘디지털고궁’에서는 궁궐을 VR로 볼 수 없어요.',
          exp: '‘디지털고궁’에서 근정전과 창덕궁 후원, 덕수궁 석조전을 VR로 둘러볼 수 있어요.'
        },
        quiz: {
          content: {
            q: '‘디지털고궁’에서 왕실 보자기로 할 수 있는 것은 무엇일까요?',
            options: ['퍼즐 맞추기', '요리하기', '그림 그리기'],
            answer: 0,
            explain: '왕실 보자기로 퍼즐을 맞추는 게임을 할 수 있어요.'
          },
          word: {
            term: '가상현실',
            q: '‘가상현실(VR)’은 무엇일까요?',
            options: ['컴퓨터로 만든 세상을 안경 같은 기계로 보는 것', '사진을 찍는 카메라', '컴퓨터로 글을 쓰는 것'],
            answer: 0,
            explain: '가상현실은 컴퓨터로 만든 세상을 눈앞에 펼쳐 보여 주는 기술이에요.'
          }
        }
      },
      {
        id: 'd20261229a5',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19190',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 28일',
        chars: '237자',
        title: '보물에서 국보로! 천은사 ‘금동불감’',
        dek: '전남 구례 천은사에 있는 ‘금동불감’이 국보가 됐어요. 불상을 모시는 집 모양 공예품으로, 지금 남은 것 중 가장 커요.',
        words: ['불감', '국보', '보물'],
        keys: ['천은사', '구례', '금동불감', '국보', '보물', '국가유산청', '고려 후기', '우진각', '금강역사상', '금동불상', '문화유산'],
        tags: ['낱말 불감'],
        illo: 'museum',
        illoCap: '그림 · 국보가 된 금동불감',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/%EA%B5%AC%EB%A1%80_%EC%B2%9C%EC%9D%80%EC%82%AC_%EA%B7%B9%EB%9D%BD%EB%B3%B4%EC%A0%84.jpg/960px-%EA%B5%AC%EB%A1%80_%EC%B2%9C%EC%9D%80%EC%82%AC_%EA%B7%B9%EB%9D%BD%EB%B3%B4%EC%A0%84.jpg',
          w: 960,
          h: 640,
          alt: '구례 천은사 극락보전',
          cap: '사진 · 구례 천은사 극락보전 (자료 사진) · 문화재청 · Wikimedia Commons (공공누리 제1유형)'
        },
        body: [
          '전남 구례 천은사에 있는 ‘금동불감’이 국보가 됐어요. 2008년에 보물이 된 지 18년 만이에요.',
          '불감은 불상을 모시려고 집처럼 만든 공예품이에요. 금동불감은 고려 후기에 만들어졌고, 지금 남은 것 중 가장 커요.',
          '지붕은 우진각 모양이고 앞에는 문이 있어요. 바깥에는 구름무늬, 안쪽에는 불법을 지키는 금강역사상을 새겼어요.',
          '국가유산청은 다른 문화유산 9건도 보물로 지정했어요. 오래된 우리 유물이 더 소중하게 보호받게 됐어요.'
        ],
        why: '‘국보’는 우리나라 문화유산 가운데 가장 중요한 것이에요. ‘보물’보다 한 단계 위예요. 금동불감은 고려 후기 사람들이 금속판을 두드려 무늬를 새긴 귀한 작품이에요.',
        ox: {
          a: true,
          q: '천은사 금동불감은 남아 있는 불감 가운데 가장 커요.',
          exp: '현존하는 불감 가운데 가장 큰 ‘구례 천은사 금동불감’이 국보가 됐어요.'
        },
        quiz: {
          content: {
            q: '‘불감’은 무엇을 모시는 집 모양 공예품일까요?',
            options: ['왕의 옷', '불상', '책'],
            answer: 1,
            explain: '불감은 불상을 모시려고 집 모양으로 만든 공예품이에요.'
          },
          word: {
            term: '국보',
            q: '‘국보’는 무엇을 뜻할까요?',
            options: ['외국에 파는 물건', '새로 만든 건물', '우리나라 문화유산 가운데 가장 중요한 것'],
            answer: 2,
            explain: '국보는 우리나라 문화유산 가운데 가장 소중하고 중요한 것이에요.'
          }
        }
      },
      {
        id: 'd20261229a6',
        url: 'https://www.bbc.co.uk/newsround/articles/cm5yydrq1d1zo',
        isMain: false,
        age: 6,
        field: 'sport',
        source: 'BBC Newsround',
        date: '12월 28일',
        chars: '240자',
        title: '다트 세 개로 170점! 13살 소년의 한 방',
        dek: '영국에서 13살 소년이 다트 대회 도전에서 가장 높은 점수 170점을 냈어요. 어리다는 이유로 상금을 못 받을 뻔했지만, 이제 받게 됐어요.',
        words: ['다트', '트리플', '상금'],
        keys: ['다트', '170점', '트리플 20', '불', '키안', '13살', '상금', '1만 파운드', '세계 1위', '결승전'],
        tags: ['스포츠'],
        illo: 'basketball',
        illoCap: '그림 · 과녁 한가운데에 꽂힌 다트',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Bullseye_dart.JPG/960px-Bullseye_dart.JPG',
          w: 960,
          h: 720,
          alt: '과녁 한가운데에 꽂힌 빨간 다트',
          cap: '사진 · 과녁 한가운데에 꽂힌 다트 (자료 사진) · Santeri Viinamäki · Wikimedia Commons (CC BY 4.0)'
        },
        chart: {
          title: '170점을 만드는 다트 3개',
          sub: '(점)',
          max: 60,
          items: [
            {
              label: '첫째 다트',
              value: 60,
              display: '60점',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '둘째 다트',
              value: 60,
              display: '60점',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '셋째 다트',
              value: 50,
              display: '50점',
              color: '#B07A23',
              track: '#F3E7CF',
              ink: '#6A4712'
            }
          ],
          ticks: ['0점', '30점', '60점'],
          foot: ['🎯 트리플 20 + 트리플 20 + 불', '🧮 60 + 60 + 50 = 170점'],
          note: '다트 세 개로 낼 수 있는 가장 높은 점수예요',
          alt: '170점을 만드는 다트 3개: 첫째 60점, 둘째 60점, 셋째 50점'
        },
        body: [
          '영국에서 13살 ‘키안’이 다트 세 개로 170점을 냈어요. 가장 높은 점수예요.',
          '20점 칸을 세 번 맞히는 ‘트리플 20’으로 60점씩, 한가운데 ‘불’로 50점을 냈어요. 60+60+50=170점이에요.',
          '그런데 어리다는 이유로 상금 1만 파운드를 못 받을 뻔했어요. 많은 사람이 “상금을 주세요!” 하고 나섰어요.',
          '결국 대회를 연 곳이 “잘못했다”며 상금을 주기로 했어요. 키안은 18살까지 상금을 맡겨 두고, 결승전도 보러 가요.'
        ],
        why: '다트 판의 20점 칸에 세 번 맞히면 20×3=60점이에요. 한가운데 불은 50점이에요. 60+60+50=170점, 다트 세 개로 낼 수 있는 가장 높은 점수예요.',
        ox: {
          a: false,
          q: '키안은 어리다는 이유로 상금을 끝내 받지 못했어요.',
          exp: '많은 사람이 응원한 끝에 대회를 연 곳이 상금을 주기로 했어요.'
        },
        quiz: {
          content: {
            q: '키안이 다트 세 개로 낸 점수는 몇 점일까요?',
            options: ['70점', '170점', '270점'],
            answer: 1,
            explain: '트리플 20을 두 번, 불을 한 번 맞혀 60+60+50=170점을 냈어요.'
          },
          word: {
            term: '트리플',
            q: '다트에서 ‘트리플 20’은 몇 점일까요?',
            options: ['20점', '40점', '60점'],
            answer: 2,
            explain: '트리플은 세 배라는 뜻이에요. 20점의 세 배라서 60점이에요.'
          }
        }
      },
      {
        id: 'd20261229a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170659',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 28일',
        chars: '249자',
        title: 'AI가 스스로 더 똑똑한 AI를 만든다면?',
        dek: '영국의 신문은 내년 여름쯤 AI가 사람의 도움 없이 자기보다 더 똑똑한 AI를 만들 수도 있다고 했어요. 좋은 점과 걱정되는 점을 함께 살펴봐요.',
        words: ['인공지능', '연구', '점검'],
        keys: ['인공지능', 'AI', '재귀적 자기 개선', '앤스로픽', '클로드', '연구', '51%', '14일', '점검', '안전'],
        tags: ['생각해 보기'],
        illo: 'speech',
        illoCap: '그림 · 스스로 생각하는 AI',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Ameca_Generation_1.jpg',
          w: 878,
          h: 973,
          alt: '사람처럼 생긴 인공지능 로봇',
          cap: '사진 · 사람처럼 생긴 로봇 (자료 사진) · Willy Jackson · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: [
          '인공지능(AI)은 수학 문제도 풀어요. 내년 여름에는 AI가 사람 없이 더 똑똑한 AI를 만들 수도 있어요.',
          '한 AI 회사에서는 AI가 하는 연구 일이 1%에서 51%로 늘었어요. AI가 AI를 더 빨리 키우는 거예요.',
          '하지만 AI가 너무 빨리 똑똑해지면 사람이 다 알기 어려워요. 그래서 회사는 AI를 14일 동안 점검하는 방법을 시험했어요.',
          'AI에 무엇을 맡기고, 사람이 무엇을 정해야 할까요? 빠르게 만드는 힘만큼 안전하게 쓰는 지혜도 중요해요.'
        ],
        why: 'AI는 배운 것을 바탕으로 다음에 할 일을 스스로 찾아요. 똑똑한 AI가 더 똑똑한 AI를 만들 수 있지만, 사람이 ‘잠깐, 괜찮아?’ 하고 확인하는 시간도 필요해요.',
        ox: {
          a: true,
          q: 'AI가 사람 없이 더 똑똑한 AI를 만들 수도 있다고 해요.',
          exp: '영국의 신문은 내년 여름쯤 AI가 스스로 더 뛰어난 AI를 개발할 수 있다고 보도했어요.'
        },
        quiz: {
          content: {
            q: '한 AI 회사에서 AI가 맡은 연구 일은 1%에서 얼마로 늘었을까요?',
            options: ['11%', '91%', '51%'],
            answer: 2,
            explain: 'AI가 맡아서 하는 연구 일은 1%에서 51%로 늘었어요.'
          },
          word: {
            term: '인공지능',
            q: '‘인공지능(AI)’은 무엇일까요?',
            options: ['사람이 직접 만든 종이 책', '컴퓨터가 스스로 배워서 생각하고 일하는 것', '아주 빠른 기차'],
            answer: 1,
            explain: '인공지능은 컴퓨터가 배운 것을 바탕으로 스스로 생각하고 일하는 것이에요.'
          }
        }
      }
    ],
    credits: [
      {
        label: '1면 사진',
        text: 'P R KSLV-2 211021 0113 · 한국항공우주연구원 · Wikimedia Commons (KOGL 제1유형)'
      },
      {
        label: '2면 사진',
        text: 'The Blue Marble, AS17-148-22727 · NASA · Wikimedia Commons (Public domain)'
      },
      {
        label: '3면 사진',
        text: 'Rhodium powder pressed melted · Alchemist-hp · Wikimedia Commons (CC BY-SA 3.0 de)'
      },
      {
        label: '4면 사진',
        text: 'Front view of the Imperial Throne Hall Geunjeongjeon · Basile Morin · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '5면 사진',
        text: '구례 천은사 극락보전 · 문화재청 · Wikimedia Commons (KOGL 제1유형)'
      },
      {
        label: '6면 사진',
        text: 'Bullseye dart · Santeri Viinamäki · Wikimedia Commons (CC BY 4.0)'
      },
      {
        label: '7면 사진',
        text: 'Ameca Generation 1 · Willy Jackson · Wikimedia Commons (CC BY-SA 4.0)'
      }
    ]
  },

 {
    iso: '2026-12-28',
    paper: '오늘의 신문',
    date: '2026년 12월 28일 월요일',
    issue: '제 2026-360호',
    weather: {
      icon: '⛅',
      text: '구름많고 한때 눈 -4°/2°',
      dust: '보통·초미세 좋음'
    },
    greeting: '“한 해의 마지막 월요일! 오늘은 어떤 이야기가 기다리고 있을까요?”',
    counts: '오늘 7편 · 도표 2개',
    articles: [
      {
        id: 'd20261228a1',
        url: 'https://www.bbc.co.uk/newsround/articles/c639910jxyj1o',
        isMain: true,
        lead: true,
        age: 6,
        field: 'world',
        source: 'BBC Newsround',
        date: '12월 27일',
        chars: '247자',
        title: '크리스마스 1위 노래, 세 번째 만에 꼭대기에',
        dek: '영국의 그룹 ‘왬!’의 ‘Last Christmas’가 올해 크리스마스 1위 노래가 됐어요. 같은 노래로 세 번이나 1위를 한 것은 처음이에요.',
        words: ['스트리밍', '1위', '크리스마스'],
        keys: ['왬', 'Last Christmas', '스트리밍', '1위', '크리스마스', '영국', '공식 차트', '1984년', '밴드 에이드', '마라이어 캐리', '올해의 노래'],
        tags: ['1면 머리기사'],
        illo: 'music',
        illoCap: '그림 · 반짝이는 크리스마스 거리',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Dyker_Lights_%2862317%29.jpg/960px-Dyker_Lights_%2862317%29.jpg',
          w: 960,
          h: 712,
          alt: '반짝이는 전구로 가득한 크리스마스 거리',
          cap: '사진 · 반짝이는 크리스마스 불빛 (자료 사진) · Rhododendrites · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: ['영국에서 올해 크리스마스에 가장 사랑받은 노래가 정해졌어요. 그룹 ‘왬!’의 ‘Last Christmas’가 1위에 올랐어요.', '같은 노래로 세 번 1위를 한 것은 처음이에요. 크리스마스 전 일주일 동안 영국에서 1,980만 번 들렸어요.', '이 노래는 1984년에 나와 그해 2위에 머물렀고, 39년이 지나서야 1위가 됐어요.', '지금까지 6억 6,270만 번 들려 영국에서 가장 많이 들은 크리스마스 노래가 됐어요. 오래된 노래도 1등이 될 수 있어요.'],
        why: '노래를 인터넷으로 스트리밍할 때마다 횟수가 하나씩 세어져요. 해마다 크리스마스가 돌아오면 다시 많이 들으니, 오래된 노래도 1위에 오를 수 있어요.',
        ox: {
          a: true,
          q: '왬!의 ‘Last Christmas’는 같은 노래로 세 번 1위를 한 첫 노래예요.',
          exp: '이 노래는 세 번 크리스마스 1위에 올라 음악 역사에 처음으로 이름을 남겼어요.'
        },
        quiz: {
          content: {
            q: '왬!의 ‘Last Christmas’가 처음 나온 해는 언제일까요?',
            options: ['1984년', '1994년', '2004년'],
            answer: 0,
            explain: '1984년에 나온 이 노래는 39년이 지나서야 1위에 올랐어요.'
          },
          word: {
            term: '스트리밍',
            q: '인터넷으로 음악을 바로 듣는 것을 무엇이라고 할까요?',
            options: ['종이 악보를 파는 것', '인터넷으로 음악을 바로 듣는 것', '노래를 직접 만드는 것'],
            answer: 1,
            explain: '스트리밍은 인터넷으로 노래나 영상을 바로 듣고 보는 것이에요.'
          }
        }
      },
      {
        id: 'd20261228a2',
        url: 'https://www.bbc.co.uk/newsround/articles/ckx224004ry4o',
        isMain: false,
        age: 6,
        field: 'sci',
        source: 'BBC Newsround',
        date: '12월 27일',
        chars: '241자',
        title: '비가 안 와서 영국 물탱크가 비었어요',
        dek: '영국 잉글랜드는 올해 비가 아주 적게 와서 물이 부족해요. 내년에는 정원에 물을 주는 호스를 못 쓰게 될 수도 있어요.',
        words: ['저수지', '가뭄', '호스파이프'],
        keys: ['영국', '잉글랜드', '저수지', '가뭄', '호스파이프', '환경청', '비', '여름', '물 부족', '제한'],
        tags: ['낱말 가뭄'],
        illo: 'droplet',
        illoCap: '그림 · 물이 줄어든 저수지',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Usk_Reservoir_after_the_2022_drought_%28geograph_7311574%29.jpg/960px-Usk_Reservoir_after_the_2022_drought_%28geograph_7311574%29.jpg',
          w: 960,
          h: 720,
          alt: '가뭄 뒤 물이 많이 줄어 바닥이 드러난 저수지',
          cap: '사진 · 가뭄으로 물이 줄어든 저수지 (자료 사진) · Alan Hughes · Wikimedia Commons (CC BY-SA 2.0)'
        },
        body: ['영국 잉글랜드에는 올해 비가 아주 적게 와서 물이 부족해요. 그래서 내년에 정원에 물을 주는 ‘호스파이프’를 못 쓸 수도 있어요.', '전문가들은 저수지 물이 보통 때의 절반도 안 되는 곳이 있다고 했어요. 올여름이 아주 건조했기 때문이에요.', '영국 환경청은 겨울과 봄에 비가 훨씬 많이 와야 한다고 했어요. 잉글랜드는 2년째 가뭄이 이어지고 있어요.', '물이 부족하면 정원에 물을 주거나 차를 씻기 어려워져요. 물 한 방울도 소중히 아껴야 해요.'],
        why: '비가 오지 않으면 땅속과 저수지에 물이 채워지지 않아요. 겨울과 봄에 눈이나 비가 많이 와야 내년에 쓸 물이 넉넉해져요.',
        ox: {
          a: false,
          q: '영국 잉글랜드의 저수지에는 지금 물이 가득 차 있어요.',
          exp: '올여름이 아주 건조해서 물이 보통 때의 절반도 안 되는 저수지가 있어요.'
        },
        quiz: {
          content: {
            q: '영국 잉글랜드에 물이 부족한 까닭은 무엇일까요?',
            options: ['사람이 너무 적어서', '물이 얼어서', '비가 아주 적게 와서'],
            answer: 2,
            explain: '기록적으로 건조한 여름이 지나 저수지에 물이 많이 줄었어요.'
          },
          word: {
            term: '가뭄',
            q: '‘가뭄’은 무엇을 뜻할까요?',
            options: ['오랫동안 비가 오지 않아 물이 부족한 것', '비가 너무 많이 오는 것', '물이 얼음이 되는 것'],
            answer: 0,
            explain: '가뭄은 오랫동안 비가 오지 않아 땅과 저수지가 마르는 것이에요.'
          }
        }
      },
      {
        id: 'd20261228a3',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170657',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 25일',
        chars: '247자',
        title: '박물관에서 함께한 ‘특별한 동행’',
        dek: '서울시가 장애가 있는 학생들이 박물관과 미술관을 볼 수 있도록 돕는 사업을 했어요. 올해 126개 학교의 5,902명이 함께했어요.',
        words: ['수어', '활동보조', '전시'],
        keys: ['서울시', '특별한 동행', '장애학생', '박물관', '미술관', '수어 통역사', '활동보조', '현장 관람', '학교 방문 교육', '리움미술관', '국립항공박물관'],
        tags: ['낱말 수어'],
        illo: 'museum',
        illoCap: '그림 · 미술관에서 그림을 보는 친구들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/HKU_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8%E7%BE%8E%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8_University_Museum_and_Art_Gallery_UMAG_hall_visitors_May-2012_Mr_Yeung.JPG/960px-HKU_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8%E7%BE%8E%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8_University_Museum_and_Art_Gallery_UMAG_hall_visitors_May-2012_Mr_Yeung.JPG',
          w: 960,
          h: 720,
          alt: '미술관 전시실에서 작품을 바라보는 사람들',
          cap: '사진 · 박물관 전시실에서 작품을 보는 사람들 (자료 사진) · Shaibariheis · Wikimedia Commons (CC BY-SA 3.0)'
        },
        chart: {
          title: '‘특별한 동행’에 참여한 학생',
          sub: '(명)',
          max: 4000,
          items: [
            {
              label: '박물관에 직접 간 학생',
              value: 3262,
              display: '3,262명',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            },
            {
              label: '학교로 찾아온 학생',
              value: 2640,
              display: '2,640명',
              color: '#C8643B',
              track: '#F6E3D8',
              ink: '#7A3A1E'
            }
          ],
          ticks: ['0명', '2,000명', '4,000명'],
          foot: ['🏫 126개 학교 · 39개 기관', '👟 현장 관람 + 학교 방문 교육'],
          note: '모두 5,902명이 박물관과 미술관을 만났어요',
          alt: '특별한 동행에 참여한 학생: 박물관에 직접 간 학생 3,262명, 학교로 찾아온 학생 2,640명'
        },
        body: ['서울시가 장애가 있는 학생들이 박물관·미술관을 보도록 돕는 ‘특별한 동행’을 했어요. 올해 126개 학교 5,902명이 함께했어요.', '국립항공박물관, 리움미술관 등 39곳에서 전시를 보고 체험했어요. 차와 입장료, 수어 통역사도 도와줬어요.', '박물관에 직접 간 학생은 3,262명이에요. 걷기 어려운 친구들에게는 선생님이 교실로 찾아가 설명해 줬어요(2,640명).', '서울시는 2022년부터 몸이 불편해도 누구나 그림과 유물을 볼 수 있도록 도와줬어요.'],
        why: '어떤 친구는 먼 길을 걷거나 계단을 오르기 어려워요. 차와 통역사, 교실로 찾아오는 선생님이 있으면 모두가 같은 전시를 볼 수 있어요.',
        ox: {
          a: true,
          q: '서울시는 장애가 있는 학생들이 박물관과 미술관을 볼 수 있도록 도와줬어요.',
          exp: '서울시의 ‘특별한 동행’으로 올해 5,902명이 박물관과 미술관을 만났어요.'
        },
        quiz: {
          content: {
            q: '선생님이 학교로 찾아가 전시를 설명해 준 학생은 몇 명일까요?',
            options: ['2,640명', '3,262명', '5,902명'],
            answer: 0,
            explain: '학교로 찾아간 교육에는 2,640명, 직접 간 현장 관람에는 3,262명이 참여했어요.'
          },
          word: {
            term: '수어',
            q: '‘수어’는 무엇일까요?',
            options: ['아주 빠른 말', '컴퓨터로 하는 말', '손으로 말을 전하는 말'],
            answer: 2,
            explain: '수어는 손과 표정으로 뜻을 전하는 말이에요.'
          }
        }
      },
      {
        id: 'd20261228a4',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19185',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 24일',
        chars: '248자',
        title: '한 해를 마무리하는 음악회가 열려요',
        dek: '한 해의 마지막 밤을 음악과 함께 보내는 송년 음악회가 전국에서 열려요. 베토벤의 합창 교향곡도 많이 연주돼요.',
        words: ['교향곡', '제야', '창극'],
        keys: ['송년 음악회', '제야 음악회', '베토벤', '합창 교향곡', '예술의전당', '국립심포니오케스트라', '호두까기 인형', '국립창극단', '호두까기', '대구', '부산'],
        tags: ['낱말 제야'],
        illo: 'music',
        illoCap: '그림 · 오케스트라가 연주하는 무대',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Student_orchestra_concert_in_Stockholm.jpg/960px-Student_orchestra_concert_in_Stockholm.jpg',
          w: 960,
          h: 720,
          alt: '무대에서 함께 연주하는 오케스트라',
          cap: '사진 · 무대에서 연주하는 오케스트라 (자료 사진) · Megaost · Wikimedia Commons (CC BY 4.0)'
        },
        body: ['한 해의 마지막 밤을 음악과 함께 보내는 음악회가 전국에서 열려요. 12월에는 베토벤의 ‘합창 교향곡’을 자주 들려줘요.', '서울 예술의전당에서는 31일 밤 10시에 음악회가 열려요. 국립심포니오케스트라가 연주하고 발레 ‘호두까기 인형’도 나와요.', '국립극장에서는 창극 송년 음악회가 열리고, 대구와 부산에서도 베토벤의 합창 교향곡을 연주해요.', '2027년은 베토벤이 세상을 떠난 지 200년이 되는 해예요. 오래된 음악이 새해를 기다리는 사람들을 만나요.'],
        why: '베토벤의 합창 교향곡은 마지막에 사람들이 다 같이 노래하는 교향곡이에요. 그래서 새해를 여는 음악회에서 많이 연주해요.',
        ox: {
          a: false,
          q: '대구와 부산에서는 베토벤의 합창 교향곡을 연주하지 않아요.',
          exp: '대구와 부산에서도 한 해의 마지막 밤에 베토벤의 합창 교향곡을 연주해요.'
        },
        quiz: {
          content: {
            q: '대구와 부산에서 연주하는 베토벤의 곡은 무엇일까요?',
            options: ['호두까기 인형', '합창 교향곡', '아리랑'],
            answer: 1,
            explain: '대구와 부산에서는 베토벤의 교향곡 9번 ‘합창’을 연주해요.'
          },
          word: {
            term: '제야',
            q: '‘제야’는 언제를 뜻할까요?',
            options: ['한 해의 마지막 밤', '새해 첫 아침', '한낮 열두 시'],
            answer: 0,
            explain: '제야는 한 해가 끝나고 새해가 오기 전, 마지막 밤이에요.'
          }
        }
      },
      {
        id: 'd20261228a5',
        url: 'https://www.econoi.com/news/articleView.html?idxno=42332',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이 경제신문',
        date: '12월 24일',
        chars: '249자',
        title: '“아이돌 같다”는 칭찬, 들어도 될까요?',
        dek: '한 사회자가 젊은 트로트 가수를 “아이돌 같다”고 칭찬했어요. 어린이 경제신문은 이 말 속에 숨은 생각을 함께 살펴봐요.',
        words: ['고정관념', '아이돌', '편견'],
        keys: ['아이돌', '우상', '트로트', '고정관념', '편견', '칭찬', '외모', '청찬', '젊음', '음악 방송'],
        tags: ['생각해 보기'],
        illo: 'speech',
        illoCap: '그림 · 무대에서 노래하는 가수',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/DSC_7919_A_singer_performs_on_stage_at_the_Central_Pattaya_Beach_Food_Festival_holding_a_microphone_and_delivering_a_song_under_the_event_lights.jpg/960px-DSC_7919_A_singer_performs_on_stage_at_the_Central_Pattaya_Beach_Food_Festival_holding_a_microphone_and_delivering_a_song_under_the_event_lights.jpg',
          w: 960,
          h: 640,
          alt: '무대에서 마이크를 들고 노래하는 가수',
          cap: '사진 · 무대에서 노래하는 가수 (자료 사진) · PattayaPatrol · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: ['음악 방송에서 한 사회자가 젊은 트로트 가수를 “아이돌 같다”고 했어요. 칭찬처럼 들리지만 더 생각해 볼 말이에요.', '‘아이돌’은 영어 ‘우상’에서 온 말이에요. 춤과 노래로 팬들과 소통하는 젊은 가수를 아이돌이라고 해요.', '“아이돌 같다”고 하면 잘생기고 젊어야 멋지다는 생각이 숨어 있을 수 있어요. 어린이 경제신문은 이런 편견을 조심하자고 했어요.', '사람마다 좋아하는 모습도 노래하는 방법도 달라요. 겉모습보다 어떤 이야기를 들려주는지 살펴보면 돼요.'],
        why: '우리가 자주 쓰는 말에도 작은 편견이 숨어 있을 수 있어요. “왜 그런 말을 할까?” 하고 한 번 더 생각하면 다른 사람을 더 잘 이해할 수 있어요.',
        ox: {
          a: true,
          q: '‘아이돌’은 영어 ‘우상’이라는 뜻에서 온 말이에요.',
          exp: '아이돌(Idol)은 영어로 ‘우상’을 뜻하는 말에서 왔어요.'
        },
        quiz: {
          content: {
            q: '어린이 경제신문이 “아이돌 같다”는 말에서 함께 생각해 보자고 한 것은 무엇일까요?',
            options: ['노래 가사', '겉모습에 대한 고정관념', '음악 방송 시간'],
            answer: 1,
            explain: '겉모습과 나이로 사람을 판단하는 고정관념이 칭찬 속에 숨어 있을 수 있어요.'
          },
          word: {
            term: '고정관념',
            q: '‘고정관념’은 무엇을 뜻할까요?',
            options: ['새로 만든 노래', '오래된 사진', '굳어 버린 생각'],
            answer: 2,
            explain: '고정관념은 한 번 굳어져서 쉽게 바뀌지 않는 생각이에요.'
          }
        }
      },
      {
        id: 'd20261228a6',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19183',
        isMain: false,
        age: 6,
        field: 'sci',
        source: '소년한국일보',
        date: '12월 24일',
        chars: '241자',
        title: '지진이 나면, 불이 나면 이렇게 해요',
        dek: '충남 서천에서 규모 3.6의 지진이 났어요. 어린이집에서는 불이 났을 때 어떻게 대피할지 미리 연습했어요.',
        words: ['지진', '대피', '규모'],
        keys: ['지진', '규모', '대피', '화재', '훈련', '행정안전부', '위기경보', '경계', '서천', '어린이집', '안전'],
        tags: ['안전 배우기'],
        illo: 'shield',
        illoCap: '그림 · 책상 밑에서 머리를 지키는 연습',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Students_practice_earthquake_drill._%2810727121626%29.jpg/960px-Students_practice_earthquake_drill._%2810727121626%29.jpg',
          w: 960,
          h: 640,
          alt: '교실에서 지진 대피 훈련을 하는 어린이들',
          cap: '사진 · 교실에서 대피 훈련을 하는 어린이들 (자료 사진) · Department of Foreign Affairs and Trade · Wikimedia Commons (CC BY 4.0)'
        },
        body: ['22일 밤 11시 58분에 충남 서천에서 규모 3.6의 지진이 났어요. 정부는 위기경보 ‘경계’를 내렸어요.', '흔들림을 느꼈다는 신고가 52건이나 들어왔어요. 전북 26건, 충남 18건이었어요.', '어린이집에서는 불이 났을 때 어떻게 피할지 미리 연습했어요. 손으로 코와 입을 막고 몸을 낮춰 밖으로 나가는 연습이에요.', '지진이 나면 책상 밑으로 들어가 머리를 지키고, 불이 나면 밖으로 빨리 나가요. 미리 연습하면 침착하게 움직일 수 있어요.'],
        why: '지진은 땅속에 쌓인 큰 힘이 한꺼번에 터져 땅이 흔들리는 것이에요. 평소에 대피 방법을 연습해 두면 무섭더라도 몸이 먼저 안전한 곳을 찾아가요.',
        ox: {
          a: true,
          q: '지진이 나면 책상 밑으로 들어가 머리를 지켜야 해요.',
          exp: '떨어지는 물건에 다치지 않도록 책상 밑으로 들어가 머리를 지켜요.'
        },
        quiz: {
          content: {
            q: '충남 서천에서 난 지진의 규모는 얼마였을까요?',
            options: ['10.5', '3.6', '1.2'],
            answer: 1,
            explain: '22일 밤 충남 서천에서 규모 3.6의 지진이 났어요.'
          },
          word: {
            term: '대피',
            q: '‘대피’는 무엇을 뜻할까요?',
            options: ['위험한 곳에서 안전한 곳으로 피하는 것', '집에 불을 켜는 것', '친구와 노는 것'],
            answer: 0,
            explain: '대피는 다치지 않도록 위험한 곳에서 안전한 곳으로 빨리 옮겨 가는 것이에요.'
          }
        }
      },
      {
        id: 'd20261228a7',
        url: 'https://www.yna.co.kr/view/AKR20261227048400007?section=sports/all',
        isMain: false,
        age: 6,
        field: 'sport',
        source: '연합뉴스',
        date: '12월 27일',
        chars: '248자',
        title: '코트 끝에서 날아간 26.5m 한 방!',
        dek: '농구 코트 한쪽 끝에서 던진 공이 반대편 골대에 그대로 들어갔어요. 한국 프로농구에서 가장 먼 거리에서 넣은 골이에요.',
        words: ['버저비터', '리바운드', '쿼터'],
        keys: ['농구', '버저비터', '리바운드', '쿼터', '현대모비스', '베즐리', 'SK', '한국농구연맹', '26.5m', '기록'],
        tags: ['스포츠'],
        illo: 'basketball',
        illoCap: '그림 · 멀리서 날아가 골대에 들어가는 공',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/2011-06-07_Basketball_in_hoop_still_shot.jpg/960px-2011-06-07_Basketball_in_hoop_still_shot.jpg',
          w: 960,
          h: 640,
          alt: '농구 골대에 쏙 들어가는 농구공',
          cap: '사진 · 골대에 들어가는 농구공 (자료 사진) · Ildar Sagdejev · Wikimedia Commons (CC BY-SA 4.0)'
        },
        chart: {
          title: '가장 먼 버저비터 기록',
          sub: '(m)',
          max: 30,
          items: [
            {
              label: '베즐리 (2026)',
              value: 26.5,
              display: '26.5m',
              color: '#3C6B4E',
              track: '#DDEBE2',
              ink: '#1E3B29'
            },
            {
              label: '조동현 (2001)',
              value: 25,
              display: '25m',
              color: '#B07A23',
              track: '#F3E7CF',
              ink: '#6A4712'
            }
          ],
          ticks: ['0m', '10m', '20m', '30m'],
          foot: ['🏀 3쿼터 종료 직전 한 손으로 던진 슛', '🏆 2001년 기록을 1.5m 넘었어요'],
          note: '코트를 가로질러 날아가 골대에 쏙 들어갔어요',
          alt: '가장 먼 버저비터 기록: 베즐리 26.5m, 조동현 25m'
        },
        body: ['농구 코트 한쪽 끝에서 던진 공이 멀리 날아가 반대쪽 골대에 쏙 들어갔어요. 27일 현대모비스 베즐리 선수의 장면이에요.', '3쿼터가 끝나기 직전, 베즐리 선수는 공을 한 손으로 힘껏 던졌어요. 공은 코트를 가로질러 골대에 그대로 들어갔어요.', '한국농구연맹은 슛 거리가 26.5m라고 했어요. 2001년 조동현 선수의 25m를 넘은 가장 먼 기록이에요.', '현대모비스는 SK를 86대 79로 이겼어요. 멀어도 끝까지 던져 보면 공은 골대에 들어갈 수 있어요.'],
        why: '농구 코트는 양쪽 끝에 골대가 하나씩 있어요. 26.5m는 어른이 걸어서 30걸음 넘게 가야 하는 먼 거리인데, 공이 그 길을 한 번에 날아간 거예요.',
        ox: {
          a: true,
          q: '베즐리의 슛은 한국 프로농구에서 가장 먼 버저비터예요.',
          exp: '26.5m로, 2001년 조동현 선수의 25m를 넘은 최장 거리 기록이에요.'
        },
        quiz: {
          content: {
            q: '베즐리가 던진 슛의 거리는 몇 m일까요?',
            options: ['5m', '10m', '26.5m'],
            answer: 2,
            explain: '코트를 가로질러 날아간 이 슛의 거리는 26.5m였어요.'
          },
          word: {
            term: '버저비터',
            q: '‘버저비터’는 무엇일까요?',
            options: ['첫 번째 골', '경기 종료를 알리는 소리와 함께 들어간 골', '심판이 넣은 골'],
            answer: 1,
            explain: '버저비터는 경기가 끝나는 종소리와 함께 들어간 골이에요.'
          }
        }
      }
    ],
    credits: [
      {
        label: '1면 사진',
        text: 'Dyker Lights (62317) · Rhododendrites · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '2면 사진',
        text: 'Usk Reservoir after the 2022 drought · Alan Hughes · Wikimedia Commons (CC BY-SA 2.0)'
      },
      {
        label: '3면 사진',
        text: 'HKU University Museum and Art Gallery hall visitors · Shaibariheis · Wikimedia Commons (CC BY-SA 3.0)'
      },
      {
        label: '4면 사진',
        text: 'Student orchestra concert in Stockholm · Megaost · Wikimedia Commons (CC BY 4.0)'
      },
      {
        label: '5면 사진',
        text: 'Singer performs on stage · PattayaPatrol · Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        label: '6면 사진',
        text: 'Students practice earthquake drill · Department of Foreign Affairs and Trade · Wikimedia Commons (CC BY 4.0)'
      },
      {
        label: '7면 사진',
        text: 'Basketball in hoop still shot · Ildar Sagdejev · Wikimedia Commons (CC BY-SA 4.0)'
      }
    ]
  },

 {
    iso: '2026-12-25',
    paper: '오늘의 신문',
    date: '2026년 12월 25일 금요일',
    issue: '제 2026-359호',
    weather: {
      icon: '⛅',
      text: '구름많음 0°/2°',
      dust: '보통·초미세 나쁨'
    },
    greeting: '“메리 크리스마스! 오늘은 반짝이는 겨울 이야기를 읽어 볼까요?”',
    counts: '오늘 7편 · 도표 1개',
    articles: [
      {
        id: 'd20261225a1',
        url: 'https://www.bbc.co.uk/newsround/articles/cqgmmv2mj20no',
        isMain: true,
        lead: true,
        age: 6,
        field: 'sci',
        source: 'BBC Newsround',
        date: '12월 24일',
        chars: '232자',
        title: '크리스마스 이브에 뜬 슈퍼문',
        dek: '올해 가장 크고 밝은 보름달 ‘슈퍼문’이 크리스마스 이브인 24일 밤 하늘에 떴어요. 200년이 넘게 만에 가장 가까이 다가온 크리스마스 이브 보름달이에요.',
        words: ['슈퍼문', '보름달', '근지점'],
        keys: ['슈퍼문', '보름달', '근지점', '한국천문연구원', 'NASA', '타원', '지구', '달', '크리스마스 이브', '밀물'],
        tags: ['1면 머리기사'],
        illo: 'rocket',
        illoCap: '그림 · 크리스마스 이브 밤하늘에 뜬 보름달',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/960px-FullMoon2010.jpg',
          w: 960,
          h: 912,
          alt: '까만 밤하늘에 동그랗게 꽉 찬 밝은 보름달',
          cap: '사진 · 동그랗게 꽉 찬 보름달 (자료 사진) · Gregory H. Revera · Wikimedia Commons (CC BY-SA 3.0)'
        },
        body: ['크리스마스 이브인 24일 밤, 올해 가장 큰 보름달 ‘슈퍼문’이 떴어요. 한국천문연구원이 밝혔어요.', '달의 길은 길쭉한 타원이에요. 이날 오후 5시 29분에 달이 지구에서 약 35만 6700km까지 다가왔어요.', 'NASA는 달이 가장 가까운 곳의 90% 안에 들면 ‘슈퍼문’이라고 해요. 5월 가장 작았던 보름달보다 약 14% 더 커 보여요.', 'BBC는 이렇게 가까운 크리스마스 이브 보름달이 200년이 넘게 만이라고 했어요.'],
        why: '달의 길은 길쭉한 타원이라 가까워졌다 멀어졌다 해요. 가까울 때 보름달이 되면 더 크고 밝게 보이고, 바닷물도 평소보다 더 높이 들어와요.',
        ox: {
          a: true,
          q: '이번 크리스마스 이브에는 올해 가장 큰 보름달인 ‘슈퍼문’이 떴어요.',
          exp: '24일 밤 달이 지구에 바짝 다가와 올해 보름달 중 가장 크게 보였어요.'
        },
        quiz: {
          content: {
            q: '이번 슈퍼문이 평소보다 크게 보이는 까닭은 무엇일까요?',
            options: ['달이 지구에 더 가까워져서', '달이 스스로 커져서', '밤하늘이 더 어두워져서'],
            answer: 0,
            explain: '달이 지구에 가까워지면 우리 눈에 더 크고 밝게 보여요.'
          },
          word: {
            term: '근지점',
            q: '달이 지구에 가장 가까워지는 곳을 무엇이라고 할까요?',
            options: ['원지점', '근지점', '적도'],
            answer: 1,
            explain: '근지점은 달이 지구에 가장 가까워지는 지점이에요.'
          }
        }
      },
      {
        id: 'd20261225a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170648',
        isMain: false,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 24일',
        chars: '246자',
        title: '동물마다 기쁜 소리를 내는 방법이 달라요',
        dek: '미국 인디애나대학교 연구진이 침팬지와 큰돌고래, 케아 앵무새가 내는 소리를 살펴봤어요. 동물마다 기쁜 마음을 알리는 소리가 달랐어요.',
        words: ['침팬지', '큰돌고래', '앵무새'],
        keys: ['침팬지', '큰돌고래', '앵무새', '케아 앵무새', '기쁜 감정', '웃음소리', '폭발음 펄스', '미국 국립과학원회보', '인디애나대학교', '관찰'],
        tags: ['낱말 침팬지'],
        illo: 'sloth',
        illoCap: '그림 · 기쁠 때 소리를 내는 동물 친구들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Tursiops_truncatus_01.jpg/960px-Tursiops_truncatus_01.jpg',
          w: 960,
          h: 638,
          alt: '푸른 물살을 가르며 헤엄치는 큰돌고래',
          cap: '사진 · 물살을 가르며 헤엄치는 큰돌고래 (자료 사진) · NASA · Wikimedia Commons (PD)'
        },
        body: ['친구들과 놀 때 웃음이 터지는 것처럼, 동물들도 기쁠 때 특별한 소리를 내요. 그런데 동물마다 방법이 달랐어요.', '미국 인디애나대학교 연구진은 침팬지와 큰돌고래, 케아 앵무새의 소리를 비교했어요. 결과는 국제학술지에 실렸어요.', '침팬지는 사람처럼 놀 때 웃음소리를 냈어요. 살펴본 웃음소리 66건은 모두 놀 때 나온 소리였어요.', '큰돌고래와 케아 앵무새는 놀지 않을 때도 기분이 좋으면 특정한 소리를 냈어요. 기쁜 마음을 알리는 방법이 저마다 달라요.'],
        why: '기쁜 마음을 소리로 어떻게 알리는지는 동물마다 달라요. 사람도 웃거나 소리를 내어 기분을 보여 주는 것처럼요.',
        ox: {
          a: true,
          q: '큰돌고래와 케아 앵무새는 놀지 않을 때도 즐거운 상황에서 특정한 소리를 냈어요.',
          exp: '연구진은 두 동물이 놀이 말고도 기분이 좋은 상황에서 특별한 소리를 낸다는 것을 찾았어요.'
        },
        quiz: {
          content: {
            q: '연구진이 소리를 비교한 동물이 아닌 것은 무엇일까요?',
            options: ['침팬지', '큰돌고래', '토끼'],
            answer: 2,
            explain: '연구진은 침팬지, 큰돌고래, 케아 앵무새의 소리를 비교했어요.'
          },
          word: {
            term: '앵무새',
            q: '사람 말을 흉내 내기도 하는, 부리가 굽은 새는 무엇일까요?',
            options: ['앵무새', '돌고래', '침팬지'],
            answer: 0,
            explain: '앵무새는 부리가 굽고 색이 화려하며 사람 말을 흉내 내기도 해요.'
          }
        }
      },
      {
        id: 'd20261225a3',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170641',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 23일',
        chars: '246자',
        title: '28년 만에 돌아온 코페르니쿠스 책',
        dek: '폴란드에서 도난당했던 천문학자 코페르니쿠스의 책 초판본이 28년 만에 제자리를 찾았어요.',
        words: ['코페르니쿠스', '초판본', '지동설'],
        keys: ['코페르니쿠스', '천체의 회전에 관하여', '초판본', '지동설', '천동설', '폴란드', '런던', '천문학자', '도난', '반환', '1543년'],
        tags: ['낱말 지동설'],
        illo: 'books',
        illoCap: '그림 · 오래된 책의 첫 장',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/De_revolutionibus_orbium_coelestium_%28Nuremberg_Johann_Petreius_1543%29_title_page.jpg/960px-De_revolutionibus_orbium_coelestium_%28Nuremberg_Johann_Petreius_1543%29_title_page.jpg',
          w: 960,
          h: 1380,
          alt: '코페르니쿠스가 쓴 ‘천체의 회전에 관하여’ 초판본의 첫 장',
          cap: '사진 · ‘천체의 회전에 관하여’ 초판본 첫 장 (1543) · Wikimedia Commons (PD)'
        },
        chart: {
          title: '코페르니쿠스 책의 시간',
          sub: '(년)',
          max: 500,
          items: [
            {
              label: '태어난 지',
              value: 483,
              display: '483년',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            },
            {
              label: '도난당한 시간',
              value: 28,
              display: '28년',
              color: '#C8643B',
              track: '#F6E3D8',
              ink: '#7A3A1E'
            }
          ],
          ticks: ['0년', '250년', '500년'],
          foot: ['📖 1543년 처음 출간', '🏛 1998년 도난 → 2026년 반환'],
          note: '483살 책이 28년 동안 도서관을 비웠어요',
          alt: '코페르니쿠스 책의 시간: 태어난 지 483년, 도난당한 시간 28년'
        },
        body: ['28년 전 폴란드에서 도난당했던 책이 영국 런던에서 발견됐어요. 천문학자 코페르니쿠스의 ‘천체의 회전에 관하여’ 초판본이에요.', '이 책은 지구가 태양 주위를 돈다는 ‘지동설’을 담아 1543년에 나왔어요. 지금 남은 초판본은 수백 권뿐이에요.', '1998년 도서관에서 사라진 뒤 행방을 몰랐어요. 그러다 런던의 고서점 직원이 기록이 지워진 흔적을 찾아 알렸어요.', '폴란드 문화부는 18일 이 책을 돌려받았어요. 483살 책이 28년 만에 돌아온 거예요.'],
        why: '코페르니쿠스는 당시 사람들이 믿던 것과 반대로 지구가 태양 주위를 돈다고 했어요. 뒤에 갈릴레이 같은 과학자들이 이 생각을 이어받아 천문학이 크게 발전했어요.',
        ox: {
          a: true,
          q: '코페르니쿠스의 책은 28년 전에 도난당했다가 폴란드로 돌아왔어요.',
          exp: '1998년 사라진 책이 2026년 영국 런던에서 발견되어 폴란드로 돌아왔어요.'
        },
        quiz: {
          content: {
            q: '코페르니쿠스가 책에서 주장한 것은 무엇일까요?',
            options: ['태양이 지구 주위를 돈다', '지구가 태양 주위를 돈다', '달이 지구 주위를 돈다'],
            answer: 1,
            explain: '코페르니쿠스는 지구가 태양 주위를 돈다는 지동설을 주장했어요.'
          },
          word: {
            term: '초판본',
            q: '책을 처음 찍어 낸 가장 첫 번째 책을 무엇이라고 할까요?',
            options: ['그림책', '복사본', '초판본'],
            answer: 2,
            explain: '초판본은 책을 처음 만들었을 때 찍어 낸 가장 첫 번째 책이에요.'
          }
        }
      },
      {
        id: 'd20261225a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170647',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 24일',
        chars: '248자',
        title: '물속에서 “메리 크리스마스”',
        dek: '일본 도쿄의 선샤인 수족관에서 산타 복장을 한 아쿠아리스트가 물속에 들어가 관람객에게 인사했어요.',
        words: ['아쿠아리스트', '수족관', '잠수'],
        keys: ['산타클로스', '아쿠아리스트', '수족관', '선샤인 수족관', '도쿄', '잠수', '수조', '물고기', '크리스마스'],
        tags: ['낱말 아쿠아리스트'],
        illo: 'santa',
        illoCap: '그림 · 물속에서 손짓하는 산타',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/%E6%B5%B7%E9%81%8A%E9%A4%A8%E3%82%B5%E3%83%B3%E3%82%BF_2008_%283134642093%29.jpg/960px-%E6%B5%B7%E9%81%8A%E9%A4%A8%E3%82%B5%E3%83%B3%E3%82%BF_2008_%283134642093%29.jpg',
          w: 960,
          h: 1444,
          alt: '푸른 수조 안에서 잠수 장비를 차고 산타 복장을 한 사람이 손을 흔드는 모습',
          cap: '사진 · 수조 안에서 손짓하는 산타 복장 잠수사 (자료 사진) · Kenta Morigami · Wikimedia Commons (CC BY-SA 2.0)'
        },
        body: ['크리스마스를 앞둔 22일, 일본 도쿄의 선샤인 수족관에 특별한 손님이 찾아왔어요. 산타클로스 복장을 한 다이버예요.', '산타는 썰매 대신 잠수 장비를 차고 물속에 풍덩 들어갔어요. 물고기들이 헤엄치는 큰 수조 안에서 관람객들에게 손을 흔들며 인사했어요.', '물속으로 들어간 사람은 생물의 건강과 먹이, 수조 환경을 돌보는 아쿠아리스트예요. 때로 잠수 장비를 차고 직접 수조에 들어가기도 해요.', '물속 산타를 본 관람객들은 색다른 크리스마스 추억을 쌓았답니다.'],
        why: '물고기는 아가미로 물속의 산소를 쉬어요. 사람은 물속에서 숨을 쉴 수 없어서 산소통 같은 잠수 장비를 차고 들어가요.',
        ox: {
          a: true,
          q: '일본 도쿄의 수족관에서 산타 복장을 한 아쿠아리스트가 물속에서 인사했어요.',
          exp: '선샤인 수족관의 아쿠아리스트가 잠수 장비를 차고 수조 안에서 관람객에게 손짓했어요.'
        },
        quiz: {
          content: {
            q: '물속 산타는 원래 어떤 일을 하는 사람일까요?',
            options: ['수족관 생물을 돌보는 아쿠아리스트', '기념품 가게 직원', '표를 검사하는 안내원'],
            answer: 0,
            explain: '수족관 생물의 건강과 먹이, 수조 환경을 돌보는 아쿠아리스트예요.'
          },
          word: {
            term: '수족관',
            q: '물고기와 바다 생물을 들여다볼 수 있게 모아 둔 곳은 무엇일까요?',
            options: ['박물관', '수족관', '도서관'],
            answer: 1,
            explain: '수족관은 물고기와 바다 생물을 모아 두고 사람들이 구경하는 곳이에요.'
          }
        }
      },
      {
        id: 'd20261225a5',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170649',
        isMain: false,
        age: 6,
        field: 'eco',
        source: '어린이동아',
        date: '12월 24일',
        chars: '249자',
        title: '게임 시간 스스로 조절하면 공부도 즐거워요',
        dek: '문화체육관광부와 한국콘텐츠진흥원이 게임을 즐기는 방식을 조사했어요. 스스로 시간을 조절하는 초등학생은 공부에 대한 만족도가 높았어요.',
        words: ['조절', '학업 성취', '게임 문해력'],
        keys: ['게임', '초등학생', '학업 성취', '학습 동기', '게임 문해력', '문화체육관광부', '한국콘텐츠진흥원', '조절', '패널 연구'],
        tags: ['낱말 조절'],
        illo: 'books',
        illoCap: '그림 · 게임 시간을 스스로 정하는 아이',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Child_playing_with_video_game_console_at_home_closeup.jpg/960px-Child_playing_with_video_game_console_at_home_closeup.jpg',
          w: 960,
          h: 641,
          alt: '집에서 게임기를 두 손으로 들고 게임을 하는 아이',
          cap: '사진 · 게임기를 들고 게임을 하는 아이 (자료 사진) · Shixart1985 · Wikimedia Commons (CC BY 2.0)'
        },
        body: ['재미있는 게임은 시간 가는 줄 모르고 하게 돼요. 그런데 얼마나 오래 하느냐보다 스스로 조절하는 힘이 중요해요.', '문화체육관광부와 한국콘텐츠진흥원은 22일 ‘게임이용자 패널 연구’ 결과를 발표했어요. 3567명을 조사했어요.', '게임 시간을 스스로 조절하는 초등학생은 공부하려는 마음과 학업 성취 만족도가 높았어요. 점수가 높다는 뜻은 아니에요.', '부모님이 아이의 생각을 존중해 줄수록 아이도 시간을 잘 조절했어요. 게임에서 목표를 이루면 만족도도 높아져요.'],
        why: '게임은 재미있어서 그만두기 어려워요. “이만큼 하고 멈춰야지” 하고 스스로 시간을 정하면, 공부할 때도 마음을 잘 다스릴 수 있어요.',
        ox: {
          a: true,
          q: '게임 시간을 스스로 조절하는 초등학생은 학업 성취에 대한 만족도가 높았어요.',
          exp: '스스로 게임 시간을 조절하는 아이일수록 공부하려는 마음과 만족도가 높았어요.'
        },
        quiz: {
          content: {
            q: '게임 시간을 스스로 조절하는 데 도움이 되는 것은 무엇일까요?',
            options: ['게임을 아예 못 하게 하기', '하루 종일 게임을 하게 두기', '부모님이 아이의 생각을 존중해 주기'],
            answer: 2,
            explain: '부모님이 아이의 생각과 마음을 존중해 줄수록 아이도 게임 시간을 잘 조절했어요.'
          },
          word: {
            term: '조절',
            q: '어떤 정도로 할지 스스로 알맞게 맞추는 것을 무엇이라고 할까요?',
            options: ['조절', '정지', '반복'],
            answer: 0,
            explain: '조절은 어떤 정도로 할지 스스로 알맞게 맞추는 것이에요.'
          }
        }
      },
      {
        id: 'd20261225a6',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19176',
        isMain: false,
        age: 6,
        field: 'think',
        source: '소년한국일보',
        date: '12월 24일',
        chars: '250자',
        title: '성탄절 앞두고 이어지는 따뜻한 나눔',
        dek: '경남의 한 익명 기부천사는 10년째 연말마다 성금을 보내요. 초등학생도 모은 용돈을 어려운 이웃에게 전했어요.',
        words: ['성금', '자선냄비', '익명'],
        keys: ['성탄절', '기부', '성금', '익명', '기부천사', '자선냄비', '구세군', '용돈', '모금', '이웃', '저금통'],
        tags: ['낱말 성금'],
        illo: 'santa',
        illoCap: '그림 · 자선냄비에 마음을 담는 사람들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Salvation_Army_Sketch_02_%288231197825%29.jpg/960px-Salvation_Army_Sketch_02_%288231197825%29.jpg',
          w: 960,
          h: 674,
          alt: '서울광장에서 빨간 구세군 자선냄비 앞에 모인 사람들',
          cap: '사진 · 서울광장의 구세군 자선냄비 (자료 사진) · Korea.net / Jeon Han · Wikimedia Commons (CC BY-SA 2.0)'
        },
        body: ['연말에도 어려운 이웃을 돕는 마음이 전국에서 이어지고 있어요. 경남에서는 10년째 이름을 숨긴 기부천사가 성금을 보내왔어요.', '이분은 성탄절을 앞두고 현금 5700여만 원과 손 편지를 남겼어요. 10년 동안 보낸 성금은 8억 원이 넘어요.', '전북 김제의 초등학생은 모은 용돈 23만 7000원을 기부했어요. 서울의 한 초등학생은 저금통을 자선냄비에 넣었어요.', '이름을 알리지 않아도 좋은 일은 마음에 남아요. 오늘 내가 나눌 수 있는 작은 친절은 무엇일까요?'],
        why: '누군가를 돕는 마음은 돈의 크기보다 “나누고 싶다”는 생각에서 시작해요. 작은 용돈과 손 편지도 누군가에겐 큰 힘이 돼요.',
        ox: {
          a: true,
          q: '초등학생도 모은 용돈을 어려운 이웃에게 기부했어요.',
          exp: '전북 김제의 한 초등학생은 1년 동안 모은 용돈 23만 7000원을 기부했어요.'
        },
        quiz: {
          content: {
            q: '경남에서 10년째 성금을 보내온 분은 누구일까요?',
            options: ['유명한 운동선수', '이름을 숨긴 기부천사', '가게 주인'],
            answer: 1,
            explain: '경남에서는 10년째 이름을 숨긴 기부천사가 연말마다 성금을 보내고 있어요.'
          },
          word: {
            term: '자선냄비',
            q: '겨울마다 길에 놓고 모금하는, 구세군의 빨간 냄비를 무엇이라고 할까요?',
            options: ['보물 상자', '저금통', '자선냄비'],
            answer: 2,
            explain: '자선냄비는 겨울마다 길에 놓고 이웃을 돕는 돈을 모으는 구세군의 빨간 냄비예요.'
          }
        }
      },
      {
        id: 'd20261225a7',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19171',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 22일',
        chars: '244자',
        title: '얼음조각으로 먼저 만나는 산천어 축제',
        dek: '2027 화천산천어축제를 앞두고 실내얼음조각광장이 26일 문을 열어요. 개장한 날 하루는 무료로 들어갈 수 있어요.',
        words: ['얼음조각', '산천어', '개장'],
        keys: ['화천산천어축제', '얼음조각광장', '산천어', '얼음 블록', '개장', '화천군', '실내얼음조각광장', '겨울 축제'],
        tags: ['낱말 개장'],
        illo: 'skate',
        illoCap: '그림 · 반짝이는 얼음조각 광장',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Hwacheon_Sancheoneo_Ice_Festival_01_%2852620586388%29.jpg/960px-Hwacheon_Sancheoneo_Ice_Festival_01_%2852620586388%29.jpg',
          w: 960,
          h: 640,
          alt: '겨울 화천산천어축제 얼음광장에 모인 사람들',
          cap: '사진 · 화천산천어축제 얼음광장 (자료 사진) · KOCIS (Republic of Korea) · Wikimedia Commons (CC BY-SA 2.0)'
        },
        body: ['2027 화천산천어축제가 열리기 전에 강원 화천의 실내얼음조각광장이 먼저 문을 열어요. 26일 오후 5시 30분에 개장하고, 그날 하루는 무료예요.', '광장은 1700㎡나 되는 넓이예요. 산천어를 타고 있는 캐릭터 얼음조각을 비롯해 커다란 얼음 작품들이 전시돼요.', '작품에는 개당 약 130kg이나 되는 큰 얼음 블록 8600여 개가 쓰였어요. 얼음을 쌓고 깎아 만든 거예요.', '추운 겨울, 반짝이는 얼음 나라를 눈으로 먼저 만나 보는 건 어떨까요?'],
        why: '얼음은 0℃ 아래에서 굳어요. 단단한 얼음 블록을 깎고 이어 붙이면 큰 조각품을 만들 수 있어요.',
        ox: {
          a: true,
          q: '화천의 실내얼음조각광장은 26일 개장하고, 그날 하루는 무료로 들어갈 수 있어요.',
          exp: '26일 오후 5시 30분에 개장하며, 개장한 날 하루 무료로 입장할 수 있어요.'
        },
        quiz: {
          content: {
            q: '실내얼음조각광장에 무료로 들어갈 수 있는 날은 언제일까요?',
            options: ['26일 개장하는 날 하루', '매주 월요일', '크리스마스인 25일'],
            answer: 0,
            explain: '26일 오후 5시 30분에 개장하며, 개장한 날 하루는 무료로 입장할 수 있어요.'
          },
          word: {
            term: '산천어',
            q: '강과 냇물에 사는, 송어와 비슷하게 생긴 고기를 무엇이라고 할까요?',
            options: ['고등어', '산천어', '참치'],
            answer: 1,
            explain: '산천어는 맑은 강과 냇물에 사는, 송어와 비슷하게 생긴 고기예요.'
          }
        }
      }
    ],
    credits: [
      {
        id: 'd20261225a1',
        author: 'Gregory H. Revera',
        lic: 'CC BY-SA 3.0',
        file: 'FullMoon2010.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/960px-FullMoon2010.jpg'
      },
      {
        id: 'd20261225a2',
        author: 'NASA',
        lic: 'Public domain',
        file: 'Tursiops truncatus 01.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Tursiops_truncatus_01.jpg/960px-Tursiops_truncatus_01.jpg'
      },
      {
        id: 'd20261225a3',
        author: 'Johann Petreius (1543)',
        lic: 'Public domain',
        file: 'De revolutionibus orbium coelestium (Nuremberg Johann Petreius 1543) title page.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/De_revolutionibus_orbium_coelestium_%28Nuremberg_Johann_Petreius_1543%29_title_page.jpg/960px-De_revolutionibus_orbium_coelestium_%28Nuremberg_Johann_Petreius_1543%29_title_page.jpg'
      },
      {
        id: 'd20261225a4',
        author: 'Kenta Morigami',
        lic: 'CC BY-SA 2.0',
        file: '海遊館サンタ 2008 (3134642093).jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/%E6%B5%B7%E9%81%8A%E9%A4%A8%E3%82%B5%E3%83%B3%E3%82%BF_2008_%283134642093%29.jpg/960px-%E6%B5%B7%E9%81%8A%E9%A4%A8%E3%82%B5%E3%83%B3%E3%82%BF_2008_%283134642093%29.jpg'
      },
      {
        id: 'd20261225a5',
        author: 'Shixart1985',
        lic: 'CC BY 2.0',
        file: 'Child playing with video game console at home closeup.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Child_playing_with_video_game_console_at_home_closeup.jpg/960px-Child_playing_with_video_game_console_at_home_closeup.jpg'
      },
      {
        id: 'd20261225a6',
        author: 'Korea.net / Jeon Han',
        lic: 'CC BY-SA 2.0',
        file: 'Salvation Army Sketch 02 (8231197825).jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Salvation_Army_Sketch_02_%288231197825%29.jpg/960px-Salvation_Army_Sketch_02_%288231197825%29.jpg'
      },
      {
        id: 'd20261225a7',
        author: 'KOCIS (Republic of Korea)',
        lic: 'CC BY-SA 2.0',
        file: 'Hwacheon Sancheoneo Ice Festival 01 (52620586388).jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Hwacheon_Sancheoneo_Ice_Festival_01_%2852620586388%29.jpg/960px-Hwacheon_Sancheoneo_Ice_Festival_01_%2852620586388%29.jpg'
      }
    ]
  },

  {
    iso: '2026-12-24',
    paper: '오늘의 신문',
    date: '2026년 12월 24일 목요일',
    issue: '제 2026-358호',
    weather: {
      icon: '☀️',
      text: '맑음 1°/5°',
      dust: '보통·초미세 나쁨'
    },
    greeting: '“크리스마스 이브! 오늘은 선물 같은 이야기를 읽어 볼까요?”',
    counts: '오늘 7편 · 도표 1개',
    articles: [
      {
        id: 'd20261224a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170637',
        isMain: true,
        lead: true,
        age: 6,
        field: 'eco',
        source: '어린이동아',
        date: '12월 22일',
        chars: '248자',
        title: '크리스마스 선물 상자 20억 원어치!',
        dek: '아가방앤컴퍼니가 어려운 가정의 아기와 어린이에게 따뜻한 겨울 옷과 물건을 ‘크리스마스 박스’에 담아 20억 원어치 보냈어요.',
        words: ['나눔', '기부', '복지시설'],
        keys: ['크리스마스 박스', '아가방앤컴퍼니', '나눔', '기부', '겨울 옷', '어린이', '아기', '사랑의열매', '세이브더칠드런', '복지시설', '선물 상자'],
        tags: ['1면 머리기사'],
        illo: 'santa',
        illoCap: '그림 · 크리스마스 선물 상자를 든 아이들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Christmas_gifts_under_Christmas_tree_in_Brisbane%2C_2020.jpg/960px-Christmas_gifts_under_Christmas_tree_in_Brisbane%2C_2020.jpg',
          w: 960,
          h: 648,
          alt: '크리스마스트리 아래에 놓인 예쁘게 포장한 선물 상자들 (자료 사진)',
          cap: '사진 · 크리스마스트리 아래 선물 상자 (자료 사진) · Chris Olszewski · Wikimedia Commons (CC BY-SA 4.0)'
        },
        body: ['연말을 맞아 아기 옷과 물건을 만드는 ‘아가방앤컴퍼니’가 어려운 가정의 아기와 어린이에게 큰 선물 상자를 보냈어요. 약 20억 원어치예요.', '상자에는 따뜻한 겨울 옷과 생활에 필요한 물건이 들어 있어요. 이름은 ‘크리스마스 박스’예요. 산타 할아버지 선물처럼 예쁘게 포장했어요.', '이 상자는 ‘세이브더칠드런’이라는 단체를 통해 전국 어려운 가정과 복지시설에 전해져요.', '이 회사는 오래전부터 어려운 아이들을 도와왔어요. 나누면 마음이 두 배로 따뜻해져요.'],
        why: '아기는 빨리 자라서 계절마다 새 옷이 필요해요. 그래서 어려운 가정에는 겨울 옷과 물건이 늘 모자라요. 나눔은 그런 마음을 채워 주는 멋진 선물이에요.',
        ox: {
          a: true,
          q: '아가방앤컴퍼니는 어려운 가정의 아기와 어린이에게 ‘크리스마스 박스’를 보냈어요.',
          exp: '겨울 옷과 생활용품을 크리스마스 박스에 담아 20억 원어치 보냈어요.'
        },
        quiz: {
          content: {
            q: '아가방앤컴퍼니가 준비한 선물 상자의 이름은 무엇일까요?',
            options: ['생일 박스', '크리스마스 박스', '여름 박스'],
            answer: 1,
            explain: '겨울 옷과 물건을 담은 선물 상자의 이름은 ‘크리스마스 박스’예요.'
          },
          word: {
            term: '복지시설',
            q: '어려운 사람을 돕고 돌보는 곳을 무엇이라고 할까요?',
            options: ['놀이공원', '가게', '복지시설'],
            answer: 2,
            explain: '복지시설은 어려운 사람을 돕고 돌보는 곳이에요.'
          }
        }
      },
      {
        id: 'd20261224a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170640',
        isMain: false,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 23일',
        chars: '246자',
        title: '화성을 25년 지킨 탐사선의 마지막 사진',
        dek: '미국의 우주 탐사선 ‘2001 마스 오디세이’가 25년 동안 화성을 돌며 일한 뒤 마지막으로 찍은 사진 3장을 공개했어요.',
        words: ['탐사선', '화성', '모래언덕'],
        keys: ['마스 오디세이', '화성', '탐사선', 'NASA', '사진', '모래언덕', '충돌구', '큐리오시티', '얼음', '통신'],
        tags: ['낱말 탐사선'],
        illo: 'rocket',
        illoCap: '그림 · 화성 주위를 도는 탐사선',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Mars_Odyssey_over_Valles_Marineris_illustration.jpg/960px-Mars_Odyssey_over_Valles_Marineris_illustration.jpg',
          w: 960,
          h: 883,
          alt: '화성의 거대한 협곡 위를 도는 ‘2001 마스 오디세이’ 탐사선 상상 그림',
          cap: '사진 · 화성 위를 도는 마스 오디세이 (상상 그림) · NASA/JPL/Corby Waste · Wikimedia Commons (PD)'
        },
        chart: {
          title: '마스 오디세이가 일한 기간',
          sub: '(계획과 실제, 년)',
          max: 25,
          items: [
            {
              label: '계획',
              value: 2.5,
              display: '약 2년 반',
              color: '#5B8FB9',
              track: '#E3EDF5',
              ink: '#23415C'
            },
            {
              label: '실제',
              value: 25,
              display: '25년 넘게',
              color: '#C8643B',
              track: '#F6E3D8',
              ink: '#7A3A1E'
            }
          ],
          ticks: ['0년', '10', '20', '25년'],
          foot: ['📅 2001년 4월 7일 발사', '🔭 2026년 11월 6일 문제가 생기기 전 촬영'],
          note: '25년 동안 화성 땅속의 물 얼음과 광물을 조사했어요',
          alt: '마스 오디세이 일한 기간: 계획 약 2년 반, 실제 25년 넘게'
        },
        body: ['미국 항공우주국 NASA가 화성 탐사선 ‘2001 마스 오디세이’가 마지막으로 찍은 사진 3장을 보여 줬어요. 25년 동안 화성 곁을 돌며 일한 탐사선이에요.', '사진에는 커다란 움푹 파인 곳과 높은 산, 하얀 모래언덕이 담겨 있어요. 탐사선은 화성 땅속에 물이 얼음으로 있다는 단서도 찾았어요.', '또 화성에서 일하는 로봇 탐사차가 보낸 정보를 지구로 전해 주는 역할도 했어요.', '처음에는 약 2년 반만 일하려고 했는데, 25년 넘게 화성을 지켰답니다.'],
        why: '화성은 지구보다 태양에서 멀고 공기가 아주 얇아요. 그래서 화성 주위를 돌며 얼음과 돌을 살피는 탐사선이 꼭 필요해요.',
        ox: {
          a: true,
          q: '마스 오디세이는 약 25년 동안 화성을 돌며 탐사했어요.',
          exp: '2001년에 화성에 도착한 마스 오디세이는 25년 넘게 일했어요.'
        },
        quiz: {
          content: {
            q: '마스 오디세이가 화성을 돌며 찾은 중요한 단서는 무엇일까요?',
            options: ['화성 땅속의 물 얼음', '화성의 나무 숲', '화성의 물고기'],
            answer: 0,
            explain: '화성 땅속에 물이 얼음 형태로 있다는 단서를 찾았어요.'
          },
          word: {
            term: '탐사선',
            q: '모르는 곳을 살펴보러 가는 배나 우주선을 무엇이라고 할까요?',
            options: ['뗏목', '탐사선', '택시'],
            answer: 1,
            explain: '탐사선은 우주나 바다처럼 모르는 곳을 살펴보러 가는 배나 우주선이에요.'
          }
        }
      },
      {
        id: 'd20261224a3',
        url: 'https://www.bbc.co.uk/newsround/articles/ck799ngxqprqo',
        isMain: false,
        age: 6,
        field: 'sci',
        source: 'BBC Newsround',
        date: '12월 23일',
        chars: '249자',
        title: '우주 로켓을 공중에서 ‘쏙’ 잡아냈어요!',
        dek: '미국의 우주 회사 스페이스X가 이번 주 로켓 두 부분을 모두 공중에서 받아 냈어요. 같은 로켓을 두 번이나 잡은 건 처음이에요.',
        words: ['로켓', '스타십', '재사용'],
        keys: ['스페이스X', '스타십', '로켓', '부스터', '공중', '집게', '탑', '텍사스', '재사용', '우주'],
        tags: ['낱말 재사용'],
        illo: 'rocket',
        illoCap: '그림 · 탑의 집게가 로켓을 붙잡는 모습',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Starship_Booster_Landing_on_Mechzilla_%2854064036815%29.jpg/960px-Starship_Booster_Landing_on_Mechzilla_%2854064036815%29.jpg',
          w: 960,
          h: 1077,
          alt: '거대한 발사 탑의 집게가 공중에서 로켓 아래 부분을 잡고 있는 모습',
          cap: '사진 · 탑의 집게가 로켓 아래 부분을 잡는 모습 (자료 사진) · Steve Jurvetson · Wikimedia Commons (CC BY 2.0)'
        },
        body: ['미국의 우주 회사 스페이스X가 우주로 쏘아 올린 로켓을 공중에서 ‘쏙’ 잡아냈어요. 아주 특별한 일이에요.', '21일 미국 텍사스에서 우주선 ‘스타십’이 하늘로 올라갔어요. 몇 분 뒤 거대한 탑이 로켓 아래쪽 부분을 집게처럼 받아 냈어요.', '이튿날에는 더 멀리 갔던 위쪽 부분도 22시간 반 만에 잡았어요. 한 로켓의 두 부분을 모두 잡은 건 처음이에요.', '다시 쓸 수 있는 로켓은 우주로 가는 길을 더 쉽고 싸게 만들어요. 잡아낸 로켓은 또 날려 보낸대요.'],
        why: '로켓을 한 번 쓰고 버리면 값이 아주 비싸요. 낙하산 대신 탑으로 받아 내면 로켓을 아껴 다시 쓸 수 있어요.',
        ox: {
          a: true,
          q: '스페이스X는 한 번 쏘아 올린 로켓의 아래·위 두 부분을 모두 공중에서 잡았어요.',
          exp: '같은 로켓의 두 부분을 모두 잡은 것은 이번이 처음이에요.'
        },
        quiz: {
          content: {
            q: '스페이스X는 하늘에서 내려오는 로켓을 어떻게 받아 냈을까요?',
            options: ['거대한 탑의 집게로', '바다 위 그물로', '커다란 낙하산으로'],
            answer: 0,
            explain: '발사 탑에 달린 집게가 로켓을 공중에서 그대로 붙잡았어요.'
          },
          word: {
            term: '재사용',
            q: '한 번 쓴 물건을 버리지 않고 다시 쓰는 것을 무엇이라고 할까요?',
            options: ['고철', '폐기', '재사용'],
            answer: 2,
            explain: '재사용은 한 번 쓴 물건을 버리지 않고 다시 쓰는 것이에요.'
          }
        }
      },
      {
        id: 'd20261224a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170639',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 23일',
        chars: '242자',
        title: '산타 썰매가 전기 썰매로 바뀔까요?',
        dek: '동물보호단체가 산타 추적 누리집에 순록 대신 전기 썰매를 보여 달라고 제안했어요. 순록들이 크리스마스 행사에서 힘들지 않게 하려는 거예요.',
        words: ['순록', '전기 썰매', '제안'],
        keys: ['산타', '전기 썰매', '순록', '루돌프', '노라드', '페타', '크리스마스이브', '동물보호', '추적'],
        tags: ['낱말 전기 썰매'],
        illo: 'santa',
        illoCap: '그림 · 순록이 끄는 산타 할아버지의 썰매',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Santa_with_toys_in_a_sleigh%2C_drawn_by_reindeer%2C_with_a_church_on_the_right_and_another_in_the_distance_LCCN2015651615.jpg/960px-Santa_with_toys_in_a_sleigh%2C_drawn_by_reindeer%2C_with_a_church_on_the_right_and_another_in_the_distance_LCCN2015651615.jpg',
          w: 960,
          h: 605,
          alt: '순록들이 끄는 썰매를 타고 선물을 나르는 산타 할아버지 (옛 그림)',
          cap: '사진 · 순록 썰매를 탄 산타 할아버지 (옛 그림, 의회도서관 소장) · Library of Congress · Wikimedia Commons (PD)'
        },
        body: ['크리스마스이브인 12월 24일, 산타 할아버지가 어디쯤 가는지 알려 주는 ‘노라드 산타 추적’이 올해로 71번째 열려요.', '그런데 동물보호단체 ‘페타’가 썰매를 순록이 끄는 대신 ‘전기 썰매’로 바꿔 보여 달라고 제안했어요.', '실제 크리스마스 행사에 나오는 순록은 좁은 곳이나 시끄러운 곳에서 오래 있어 스트레스를 받을 수 있대요.', '페타는 “루돌프와 순록 친구들이 쉴 수 있게 해 주자”고 했어요. 산타 할아버지는 어떤 썰매를 타고 오실까요?'],
        why: '순록은 털이 두껍고 다리가 길어서 눈이 많이 쌓인 추운 곳에서도 잘 걸어요. 하지만 시끄럽고 낯선 곳에서는 무서워할 수 있어요.',
        ox: {
          a: true,
          q: '동물보호단체 페타는 산타의 썰매를 전기 썰매로 바꿔 보여 달라고 제안했어요.',
          exp: '페타는 노라드에 순록 썰매 대신 전기 썰매 그림을 보여 달라고 했어요.'
        },
        quiz: {
          content: {
            q: '동물보호단체 페타가 산타 썰매를 무엇으로 바꾸자고 했을까요?',
            options: ['자전거', '전기 썰매', '기차'],
            answer: 1,
            explain: '페타는 순록이 쉴 수 있게 전기 썰매로 바꾸자고 제안했어요.'
          },
          word: {
            term: '제안',
            q: '다른 사람에게 어떤 일을 해 보자고 말하는 것을 무엇이라고 할까요?',
            options: ['제안', '훈련', '신고'],
            answer: 0,
            explain: '제안은 다른 사람에게 어떤 일을 해 보자고 말하는 것이에요.'
          }
        }
      },
      {
        id: 'd20261224a5',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19172',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 22일',
        chars: '242자',
        title: '도서관과 복도가 꿈의 무대가 됐어요!',
        dek: '화성 아인초등학교가 크리스마스가 있는 한 주를 ‘아인꿈마당 주간’으로 열었어요. 크리스마스 이브인 24일에는 도서관과 로비에서 공연이 열려요.',
        words: ['버스킹', '도서관', '동아리'],
        keys: ['아인초등학교', '아인꿈마당', '버스킹', '도서관', '드림스페이스', '동아리', '연극', '피아노', '크리스마스 이브', '공연'],
        tags: ['낱말 버스킹'],
        illo: 'books',
        illoCap: '그림 · 도서관에서 공연을 준비하는 어린이들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Biblioteca_escolar..JPG/960px-Biblioteca_escolar..JPG',
          w: 960,
          h: 640,
          alt: '학교 도서관에서 책을 읽고 있는 어린이들 (자료 사진)',
          cap: '사진 · 책이 가득한 학교 도서관 (자료 사진) · CeciliaSJ · Wikimedia Commons (CC BY-SA 3.0)'
        },
        body: ['화성의 아인초등학교가 크리스마스가 있는 한 주를 ‘아인꿈마당 주간’으로 정했어요. 1학년부터 6학년까지 모두 함께해요.', '크리스마스 이브인 24일 아침에는 1층 로비에서 학생자치회가 준비한 겨울 공연이 등교하는 친구들을 맞이해요.', '5학년 친구들은 책을 읽던 계단식 도서관에서 피아노, 노래, 연극을 발표해요. 8개 동아리도 재주를 보여 주지요.', '“도서관이 꿈을 펼치는 무대가 됐어요.” 친구들이 서로의 첫 관객이 되어 주는 특별한 날이에요.'],
        why: '공연은 잘하는 것만 중요한 게 아니에요. 친구 앞에서 용기를 내어 보여 주고, 함께 박수를 보내 주는 것이 참 소중해요.',
        ox: {
          a: true,
          q: '아인초등학교는 크리스마스 이브인 24일에 도서관과 로비에서 공연을 열어요.',
          exp: '24일 로비 겨울 공연과 도서관 발표, 동아리 발표회가 열려요.'
        },
        quiz: {
          content: {
            q: '아인초등학교가 크리스마스 이브에 등교하는 친구들을 맞이한 것은 무엇일까요?',
            options: ['수영 대회', '씨름 대회', '겨울 공연(버스킹)'],
            answer: 2,
            explain: '학생자치회가 준비한 겨울 공연(버스킹)으로 친구들을 맞이해요.'
          },
          word: {
            term: '버스킹',
            q: '거리나 로비처럼 사람들이 지나다니는 곳에서 하는 짧은 공연을 무엇이라고 할까요?',
            options: ['전시회', '버스킹', '운동회'],
            answer: 1,
            explain: '버스킹은 사람들이 지나다니는 곳에서 짧게 하는 공연이에요.'
          }
        }
      },
      {
        id: 'd20261224a6',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170651',
        isMain: false,
        age: 6,
        field: 'sport',
        source: '어린이동아',
        date: '12월 23일',
        chars: '239자',
        title: '인기 없는 올림픽 종목, 빠질까요?',
        dek: '국제올림픽위원회가 2032년 브리즈번 올림픽에 넣을 종목을 다시 골랐어요. 근대5종과 수구 같은 9개 종목은 우선 포함에서 빠졌어요.',
        words: ['근대5종', '수구', '올림픽'],
        keys: ['올림픽', '종목', '브리즈번', 'IOC', '근대5종', '수구', '골프', '하키', '야구', '풋살', '오륜기'],
        tags: ['낱말 수구'],
        illo: 'skate',
        illoCap: '그림 · 올림픽 오륜기 아래에서 겨루는 선수들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Olympic_rings_%287662576984%29.jpg/960px-Olympic_rings_%287662576984%29.jpg',
          w: 960,
          h: 638,
          alt: '파란 하늘 아래 설치된 다섯 가지 색의 올림픽 오륜기',
          cap: '사진 · 올림픽 오륜기 (자료 사진) · Department for Culture, Media and Sport · Wikimedia Commons (CC BY 2.0)'
        },
        body: ['국제올림픽위원회 IOC가 2032년 브리즈번 올림픽에 넣을 38개 분야를 골랐어요. 그런데 100년 넘게 이어진 근대5종·수구와 골프, 하키 등 9개 분야는 빠졌어요.', '야구, 소프트볼, 크리켓, 풋살 같은 새로운 후보 9개 분야가 그 자리를 놓고 겨뤄요.', '찬성하는 사람들은 인기가 많고 돈이 적게 드는 종목을 넣어야 한다고 해요. 반대하는 사람들은 오랜 전통을 지켜야 한다고 말해요.', '여러분은 어떤 종목이 올림픽에 남았으면 좋겠나요?'],
        why: '올림픽 경기장을 짓고 운영하려면 돈이 아주 많이 들어요. 그래서 IOC는 어떤 종목을 남길지 늘 고민해요.',
        ox: {
          a: false,
          q: '2032년 브리즈번 올림픽 우선 포함 대상에 근대5종과 수구가 들어갔어요.',
          exp: '근대5종과 수구, 골프, 하키 등 9개 분야는 우선 포함에서 빠졌어요.'
        },
        quiz: {
          content: {
            q: '2032년 브리즈번 올림픽 우선 포함에서 빠진 종목은 무엇일까요?',
            options: ['수구', '풋살', '야구'],
            answer: 0,
            explain: '수구와 근대5종, 골프, 하키 등 9개 분야가 우선 포함에서 빠졌어요.'
          },
          word: {
            term: '수구',
            q: '수영장에서 헤엄치며 공을 골대에 넣는 운동은 무엇일까요?',
            options: ['승마', '수구', '펜싱'],
            answer: 1,
            explain: '수구는 수영장에서 헤엄치며 두 팀이 공을 골대에 넣어 점수를 내는 운동이에요.'
          }
        }
      },
      {
        id: 'd20261224a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170642',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 23일',
        chars: '244자',
        title: '미래에서 온 소녀가 알려 준 뜨거운 지구',
        dek: '책 ‘점점 뜨거워지는 지구, 기후 변화와 열대화’는 2095년에서 온 소녀 린과 제주도에서 여름을 보내는 시오의 이야기예요.',
        words: ['온실 효과', '해수면', '해녀'],
        keys: ['기후 변화', '지구', '제주도', '숲', '바다', '해녀', '온실 효과', '해수면', '미래', '환경'],
        tags: ['낱말 해수면'],
        illo: 'tree',
        illoCap: '그림 · 제주도의 푸른 숲과 바다',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Seongsan_Ilchulbong%2C_Jeju_Island.jpg/960px-Seongsan_Ilchulbong%2C_Jeju_Island.jpg',
          w: 960,
          h: 638,
          alt: '푸른 바다와 하늘 사이에 우뚝 솟은 제주 성산일출봉',
          cap: '사진 · 제주 성산일출봉 (자료 사진) · Justin De La Ornellas · Wikimedia Commons (CC BY 2.0)'
        },
        body: ['제주도에서 여름을 보내던 시오는 방독면을 쓴 수상한 소녀 ‘린’을 만나요. 린은 2095년의 지구에서 왔다고 해요.', '린이 사는 미래에는 공기가 나쁘고 물이 모자라 살기 힘들대요. 두 아이는 숲과 바다를 다니며 달라진 지구를 살펴봐요.', '바닷물이 따뜻해지면 해녀 할머니들이 만나는 바다 생물도 달라져요. 나무를 베면 숲이 나쁜 공기를 걸러 주지 못한대요.', '지구를 지키려면 내가 할 일과 나라가 할 일 중 무엇이 더 중요할까요? 함께 생각해 봐요.'],
        why: '지구가 점점 따뜻해지면 바닷물이 불어나고 날씨가 이상해져요. 작은 불을 끄고 물을 아끼는 일부터 시작할 수 있어요.',
        ox: {
          a: true,
          q: '책 속 소녀 린은 2095년의 지구에서 왔다고 말해요.',
          exp: '린은 2095년의 지구에서 온 소녀로 나오는 이야기 책이에요.'
        },
        quiz: {
          content: {
            q: '시오가 제주도에서 만난 소녀 린은 어디에서 왔다고 했을까요?',
            options: ['달', '바다 밑', '2095년의 지구'],
            answer: 2,
            explain: '린은 2095년의 지구에서 왔다고 말해요.'
          },
          word: {
            term: '해녀',
            q: '바다에 들어가 직접 해산물을 캐는 제주도의 여성을 무엇이라고 할까요?',
            options: ['해녀', '어부', '농부'],
            answer: 0,
            explain: '해녀는 바다에 들어가 직접 해산물을 캐는 제주도의 여성이에요.'
          }
        }
      }
    ],
    credits: [
      {
        id: 'd20261224a1',
        author: 'Chris Olszewski',
        lic: 'CC BY-SA 4.0',
        file: 'Christmas gifts under Christmas tree in Brisbane, 2020.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Christmas_gifts_under_Christmas_tree_in_Brisbane%2C_2020.jpg/960px-Christmas_gifts_under_Christmas_tree_in_Brisbane%2C_2020.jpg'
      },
      {
        id: 'd20261224a2',
        author: 'NASA/JPL/Corby Waste',
        lic: 'Public domain',
        file: 'Mars Odyssey over Valles Marineris illustration.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Mars_Odyssey_over_Valles_Marineris_illustration.jpg/960px-Mars_Odyssey_over_Valles_Marineris_illustration.jpg'
      },
      {
        id: 'd20261224a3',
        author: 'Steve Jurvetson',
        lic: 'CC BY 2.0',
        file: 'Starship Booster Landing on Mechzilla (54064036815).jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Starship_Booster_Landing_on_Mechzilla_%2854064036815%29.jpg/960px-Starship_Booster_Landing_on_Mechzilla_%2854064036815%29.jpg'
      },
      {
        id: 'd20261224a4',
        author: 'Library of Congress',
        lic: 'Public domain',
        file: 'Santa with toys in a sleigh, drawn by reindeer, with a church on the right and another in the distance LCCN2015651615.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Santa_with_toys_in_a_sleigh%2C_drawn_by_reindeer%2C_with_a_church_on_the_right_and_another_in_the_distance_LCCN2015651615.jpg/960px-Santa_with_toys_in_a_sleigh%2C_drawn_by_reindeer%2C_with_a_church_on_the_right_and_another_in_the_distance_LCCN2015651615.jpg'
      },
      {
        id: 'd20261224a5',
        author: 'CeciliaSJ',
        lic: 'CC BY-SA 3.0',
        file: 'Biblioteca escolar..JPG',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Biblioteca_escolar..JPG/960px-Biblioteca_escolar..JPG'
      },
      {
        id: 'd20261224a6',
        author: 'Department for Culture, Media and Sport',
        lic: 'CC BY 2.0',
        file: 'Olympic rings (7662576984).jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Olympic_rings_%287662576984%29.jpg/960px-Olympic_rings_%287662576984%29.jpg'
      },
      {
        id: 'd20261224a7',
        author: 'Justin De La Ornellas',
        lic: 'CC BY 2.0',
        file: 'Seongsan Ilchulbong, Jeju Island.jpg',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Seongsan_Ilchulbong%2C_Jeju_Island.jpg/960px-Seongsan_Ilchulbong%2C_Jeju_Island.jpg'
      }
    ]
  },

  {
    iso: '2026-12-23',
    paper: '오늘의 신문',
    date: '2026년 12월 23일 수요일',
    issue: '제 2026-357호',
    weather: { icon: '☁️', text: '흐림 2°/8°', dust: '보통·초미세 나쁨' },
    greeting: '“오늘은 우주로, 그리고 산타 할아버지를 찾아 떠나 볼까요?”',
    counts: '오늘 7편 · 도표 1개',
    articles: [
      {
        id: 'i357a1',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19164',
        isMain: true,
        lead: true,
        age: 6,
        field: 'sci',
        source: '소년한국일보',
        date: '12월 22일',
        chars: '329자',
        title: '달 뒤로 지는 지구, 올해 최고의 우주 순간!',
        dek: '미국의 우주 탐사 단체가 2026년 가장 멋진 우주 탐사 순간 4가지를 뽑았어요. 달 근처에서 찍은 지구 사진이 들어 있어요.',
        words: ['외계행성', '오로라', '우주망원경'],
        keys: ['우주', '달', '지구', '아르테미스', '오로라', '외계행성', '우주망원경', '로먼', '아폴로', '우주비행사', '행성'],
        tags: ['1면 머리기사'],
        illo: 'rocket',
        illoCap: '그림 · 달 뒤로 지는 지구를 바라보는 우주비행사',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/NASA-Apollo8-Dec24-Earthrise.jpg/960px-NASA-Apollo8-Dec24-Earthrise.jpg',
          w: 960, h: 960,
          alt: '달 지평선 위로 떠오르는 지구 (1968년 아폴로 8호 사진)',
          cap: '사진 · 1968년 아폴로 8호가 찍은 ‘지구돋이’ · NASA/Bill Anders · Wikimedia Commons (PD)'
        },
        body: [
          '2026년 한 해 동안 우주 탐험이 많이 있었어요. 미국의 우주 탐사 단체 ‘행성협회’가 올해 최고의 우주 탐사 순간 4가지를 뽑았어요.',
          '4월에는 우주비행사들이 ‘아르테미스 2호’를 타고 달 가까이 날아가, 지구가 달 아래로 지는 사진을 찍었어요. 1968년 아폴로 8호가 찍은 ‘지구돋이’ 사진과 꼭 닮았어요.',
          '6월에는 우주정거장에서 남극 위의 초록빛 오로라를 찍었어요. 태양에서 온 작은 입자가 지구의 공기와 부딪치면 하늘에 빛의 커튼이 생겨요.',
          '과학자들은 49광년 떨어진 돌 행성에서 공기의 흔적을 처음 찾았어요. 8월에 쏘아 올린 새 우주망원경 ‘로먼’은 내년 1월부터 우주를 살펴봐요.'
        ],
        why: '달에는 공기가 없어요. 그래서 달 근처를 지나는 우주선에서는 지구가 달의 뒤로 스르륵 사라지는 것처럼 보여요.',
        ox: { a: true, q: '아르테미스 2호 우주비행사들은 달 근처에서 지구가 달 아래로 지는 사진을 찍었어요.', exp: '올해 4월 아르테미스 2호가 달을 가까이 지나며 ‘지구넘이’ 사진을 찍었어요.' },
        quiz: {
          content: { q: '올해 8월에 쏘아 올린 새 우주망원경의 이름은 무엇일까요?', options: ['허블', '로먼', '아폴로'], answer: 1, explain: 'NASA의 새 우주망원경 ‘낸시 그레이스 로먼’이 8월 30일 발사됐어요.' },
          word: { term: '외계행성', q: '태양계 밖의 다른 별 주위를 도는 행성을 무엇이라고 할까요?', options: ['위성', '혜성', '외계행성'], answer: 2, explain: '외계행성은 우리 태양계 밖의 별 주위를 도는 행성이에요.' }
        }
      },
      {
        id: 'i357a2',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19167',
        isMain: false,
        age: 6,
        field: 'eco',
        source: '소년한국일보',
        date: '12월 22일',
        chars: '318자',
        title: '치킨도 ‘어린이 기호 식품’이 됐어요!',
        dek: '2028년부터 치킨 가게도 열량과 나트륨, 알레르기 성분을 꼭 적어야 해요. 어린이는 어른보다 치킨을 3배나 많이 먹는대요.',
        words: ['영양성분', '나트륨', '알레르기'],
        keys: ['치킨', '어린이 기호식품', '영양성분', '열량', '나트륨', '알레르기', '식약처', '햄버거', '피자', '닭고기'],
        tags: ['낱말 나트륨'],
        illo: 'bowl',
        illoCap: '그림 · 바삭한 치킨과 영양 표시',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Korean_fried_chicken_240206.jpg/960px-Korean_fried_chicken_240206.jpg',
          w: 960, h: 539,
          alt: '바삭하게 튀긴 한국식 프라이드치킨',
          cap: '사진 · 바삭한 치킨 (자료 사진) · Startandstar · Wikimedia Commons (CC0)'
        },
        chart: {
          title: '100g을 먹으면 열량은?',
          sub: '(100g당 평균, ㎉)',
          max: 300,
          items: [
            { label: '치킨', value: 274.1, display: '274㎉', color: '#C8762F', track: '#F3E4D5', ink: '#7A3E15' },
            { label: '햄버거', value: 265.6, display: '266㎉', color: '#D9A04A', track: '#F7ECDC', ink: '#7A5320' },
            { label: '피자', value: 249.0, display: '249㎉', color: '#B85C38', track: '#F6E2D8', ink: '#7D331C' }
          ],
          ticks: ['0㎉', '100', '200', '300'],
          foot: ['🍗 어린이 하루 평균 치킨 26.2g', '🧑 어른 하루 평균 치킨 8.27g'],
          note: '100g당 나트륨: 치킨 463.3㎎ > 햄버거 459.3㎎ > 피자 432.5㎎',
          alt: '100g당 평균 열량: 치킨 274㎉, 햄버거 266㎉, 피자 249㎉ 막대그래프'
        },
        body: [
          '앞으로 치킨 가게에서도 열량과 나트륨 같은 영양성분을 꼭 알려 줘야 해요. 식품의약품안전처가 ‘어린이 기호 식품’에 치킨을 더했어요.',
          '가게가 50개 넘게 있는 치킨 브랜드는 2028년 1월 1일부터 열량, 나트륨, 알레르기를 일으키는 재료를 표시해야 해요. 지금은 햄버거와 피자 같은 음식이 이렇게 관리받아요.',
          '식약처가 조사해 보니 어린이는 하루에 치킨을 26그램쯤 먹어요. 어른의 3배나 되고, 100그램을 먹으면 274킬로칼로리로 햄버거와 피자보다 열량이 더 많아요.',
          '맛있는 치킨도 많이 먹으면 몸에 부담이 될 수 있어요. 그래서 어떤 음식인지 미리 알려 주려는 거예요.'
        ],
        why: '같은 양이라도 치킨은 햄버거나 피자보다 열량과 나트륨이 더 많아요. 어린이가 많이 먹는 음식이라 미리 알려 주고 골고루 먹게 하려는 거예요.',
        ox: { a: true, q: '어린이는 어른보다 하루 평균 치킨을 3배나 많이 먹어요.', exp: '어린이 하루 평균 치킨 섭취량은 26.2g으로 어른 8.27g의 3배 수준이에요.' },
        quiz: {
          content: { q: '2028년부터 치킨 가게가 꼭 표시해야 하는 것은 무엇일까요?', options: ['열량과 나트륨, 알레르기 성분', '가게 전화번호', '사장님 이름'], answer: 0, explain: '치킨 가게는 영양성분과 알레르기 유발 식품을 의무적으로 표시해야 해요.' },
          word: { term: '나트륨', q: '소금에 많이 들어 있고, 많이 먹으면 몸에 부담이 되는 성분은 무엇일까요?', options: ['단백질', '나트륨', '비타민'], answer: 1, explain: '나트륨은 소금에 많이 들어 있어요. 짠 음식을 많이 먹으면 몸에 부담이 돼요.' }
        }
      },
      {
        id: 'i357a3',
        url: 'https://www.bbc.co.uk/newsround/articles/c8g46435w4e4o',
        isMain: false,
        age: 6,
        field: 'sci',
        source: 'BBC Newsround',
        date: '12월 21일',
        chars: '309자',
        title: '별에서 이상한 전파 신호가 왔어요!',
        dek: '지구에서 11.5광년 떨어진 별 ‘GJ 725A’에서 아주 낮은 주파수의 신호가 잡혔어요. 무엇이 보낸 건지는 아직 모른대요.',
        words: ['전파', '광년', '망원경'],
        keys: ['전파', '신호', '별', '행성', '광년', '망원경', '우주', '과학자', 'LOFAR', '주파수'],
        tags: ['낱말 전파'],
        illo: 'rocket',
        illoCap: '그림 · 별에서 지구로 날아오는 전파 신호',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Flaring_red_dwarf_star_%28artist%27s_impression%29_%28opo1102a%29.jpg/960px-Flaring_red_dwarf_star_%28artist%27s_impression%29_%28opo1102a%29.jpg',
          w: 960, h: 720,
          alt: '붉은 별이 강하게 빛을 내뿜는 모습 (상상 그림)',
          cap: '사진 · 붉은 왜성의 상상도 · NASA, ESA, G. Bacon (STScI) · Wikimedia Commons (CC BY 4.0)'
        },
        body: [
          '지구에서 11.5광년 떨어진 ‘GJ 725A’라는 별에서 이상한 전파 신호가 잡혔어요. 전파는 눈에 보이지 않는 파동으로, 우주에서도 멀리 날아와요.',
          '네덜란드의 큰 전파 망원경 ‘LOFAR’가 2020년 12월에 한 시간 동안 이 신호를 받았어요. 그런데 사흘 뒤 다시 살펴보니 신호가 들리지 않았어요.',
          '과학자들은 별 주위를 도는 행성 ‘GJ 725Ab’가 별과 서로 영향을 주고받으며 신호를 보냈거나, 아직 못 본 큰 행성이나 별의 폭발 때문일 수 있다고 생각해요.',
          '과학자들은 신호가 다시 오는지 계속 살펴볼 거예요. 아직 외계인이 보냈다는 증거는 없대요.'
        ],
        why: '별과 행성에서는 전기를 띤 작은 입자들이 나와요. 그 입자들이 움직이고 부딪치면 우리가 ‘전파’라고 부르는 보이지 않는 파동이 생겨요.',
        ox: { a: false, q: '과학자들은 이 신호를 외계인이 보냈다는 증거를 찾았어요.', exp: '아직 외계인이 보냈다는 증거는 없고, 행성이나 별 때문에 생겼을 수 있다고 생각해요.' },
        quiz: {
          content: { q: '이 신호를 잡아낸 네덜란드의 큰 전파 망원경 이름은 무엇일까요?', options: ['허블', '로먼', 'LOFAR'], answer: 2, explain: '네덜란드의 전파 망원경 ‘LOFAR’가 2020년 12월에 이 신호를 관측했어요.' },
          word: { term: '광년', q: '빛이 1년 동안 가는 거리를 무엇이라고 할까요?', options: ['광년', '한 시간', '한 달'], answer: 0, explain: '광년은 빛이 1년 동안 가는 거리예요. 11.5광년은 빛도 11.5년을 날아야 하는 먼 거리예요.' }
        }
      },
      {
        id: 'i357a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170645',
        isMain: false,
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 22일',
        chars: '305자',
        title: '치타부가 해남 공룡 박물관에 놀러 왔어요!',
        dek: '어린이 캐릭터 ‘치타부’와 전남 해남공룡박물관이 함께 만든 공룡 스탬프 투어가 내년 1월 31일까지 열려요.',
        words: ['화석', '천연기념물', '박물관'],
        keys: ['치타부', '해남공룡박물관', '공룡', '화석', '발자국', '스탬프', '천연기념물', '익룡', '공룡동요', '박물관'],
        tags: ['낱말 화석'],
        illo: 'parade',
        illoCap: '그림 · 박물관에서 공룡 화석을 구경하는 어린이들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/GoseongJin13.jpg/960px-GoseongJin13.jpg',
          w: 960, h: 540,
          alt: '바위에 남은 공룡과 새의 발자국 화석 (자료 사진)',
          cap: '사진 · 공룡·새 발자국 화석 (경남 고성, 자료 사진) · Dittwjfsdgkvkdjg · Wikimedia Commons (CC BY-SA 3.0)'
        },
        body: [
          '어린이들이 좋아하는 캐릭터 ‘치타부’가 전남 해남공룡박물관에 놀러 갔어요. 애니메이션을 보고, 직접 박물관에도 와서 공룡을 만나는 특별한 여행이에요.',
          '치타부가 공룡 손님에게 피자를 만들어 주는 애니메이션 ‘공룡 푸드트럭’도 나왔어요. 어린이가 장면을 골라 이야기를 이어 가는 재미있는 만화래요.',
          '해남공룡박물관에서는 내년 1월 31일까지 ‘치타부 공룡 스탬프 투어’를 해요. 스탬프를 찍고 인증하면 추첨으로 기념품도 받을 수 있어요.',
          '해남 우항리에서는 공룡과 익룡, 새의 발자국 화석이 함께 나왔어요. 이 소중한 화석들은 천연기념물로 지켜지고 있답니다.'
        ],
        why: '발자국 화석은 옛날 공룡이 남긴 ‘발 도장’이에요. 공룡이 어디를 걸었고 어떻게 움직였는지 알려 주는 소중한 단서예요.',
        ox: { a: true, q: '해남 우항리에서는 공룡과 익룡, 새의 발자국 화석이 함께 발견됐어요.', exp: '우항리 공룡 화석지에서는 공룡·익룡·새의 발자국 화석이 함께 나왔어요.' },
        quiz: {
          content: { q: '해남공룡박물관의 ‘치타부 공룡 스탬프 투어’는 언제까지 열릴까요?', options: ['2026년 12월 31일까지', '2027년 1월 31일까지', '2027년 12월 31일까지'], answer: 1, explain: '치타부 공룡 스탬프 투어는 2027년 1월 31일까지 진행돼요.' },
          word: { term: '화석', q: '옛날 생물의 몸이나 생활 흔적이 땅속에 굳어 남은 것을 무엇이라고 할까요?', options: ['간식', '장난감', '화석'], answer: 2, explain: '화석은 옛날 생물의 몸이나 발자국 같은 흔적이 지층에 남은 것이에요.' }
        }
      },
      {
        id: 'i357a5',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19173',
        isMain: false,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 22일',
        chars: '329자',
        title: '산타 할아버지는 지금 어디쯤 갔을까요?',
        dek: '산타클로스가 어디쯤 가고 있는지 실시간으로 보여주는 ‘트랙스 산타’ 누리집이 열렸어요. 올해로 71년째랍니다.',
        words: ['순록', '루돌프', '우체국'],
        keys: ['산타', '트랙스 산타', '순록', '루돌프', '산타마을', '핀란드', '북극', '우체국', '크리스마스', '썰매'],
        tags: ['낱말 순록'],
        illo: 'tree',
        illoCap: '그림 · 순록들이 끄는 산타의 썰매',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/NORAD_Tracks_Santa_12-24-2022.png/960px-NORAD_Tracks_Santa_12-24-2022.png',
          w: 960, h: 468,
          alt: '산타의 썰매와 순록이 지도 위를 지나가는 모습을 보여주는 ‘트랙스 산타’ 화면',
          cap: '사진 · ‘트랙스 산타’ 누리집 화면 (2022년 12월 24일) · NORAD · Wikimedia Commons (PD)'
        },
        body: [
          '12월 24일은 산타클로스 할아버지가 선물을 나눠 주러 가는 날이에요. 산타가 지금 어디쯤 가는지 보여주는 ‘트랙스 산타’ 누리집이 열렸어요.',
          '미국과 캐나다가 함께 만든 기구 ‘노라드(NORAD)’가 산타의 길을 알려 줘요. 1956년에 시작해 올해로 71년째이고, 한국어를 포함한 9개 언어로 볼 수 있어요.',
          '작년에는 12월 24일 밤 11시 27분쯤 산타의 썰매가 서울 하늘을 지나갔어요. 산타는 북극에서 출발해 루돌프 같은 순록들이 끄는 썰매를 타고 세계를 돌아요.',
          '핀란드 북부 로바니에미에는 산타마을이 있어요. 산타 우체국에는 세계 200여 나라에서 해마다 수백만 통의 편지가 온답니다.'
        ],
        why: '순록은 털이 두껍고 다리가 길어서 눈이 많이 쌓인 추운 곳에서도 잘 걸어요. 그래서 산타의 썰매를 끄는 일을 맡았어요.',
        ox: { a: true, q: '산타의 썰매를 끄는 가장 유명한 순록의 이름은 루돌프예요.', exp: '빨간 코로 길을 밝혀 주는 루돌프는 1939년에 만들어진 캐릭터예요.' },
        quiz: {
          content: { q: '산타가 어디쯤 가고 있는지 알려 주는 누리집의 이름은 무엇일까요?', options: ['트랙스 산타', '산타 우체국', '루돌프 클럽'], answer: 0, explain: '‘트랙스 산타’ 누리집에서 산타가 지금 어디쯤 가는지 실시간으로 볼 수 있어요.' },
          word: { term: '순록', q: '산타의 썰매를 끌고, 추운 북쪽에 사는 뿔 달린 동물은 무엇일까요?', options: ['낙타', '순록', '기린'], answer: 1, explain: '순록은 뿔이 있고 털이 두꺼운 동물로, 산타의 썰매를 끌어요.' }
        }
      },
      {
        id: 'i357a6',
        url: 'https://go.seoul.co.kr/news/newsView.php?id=20261222500160',
        isMain: false,
        age: 6,
        field: 'sport',
        source: '서울신문(서울Pn)',
        date: '12월 22일',
        chars: '298자',
        title: '동대문구에 멋진 태권도 시범단이 생겼어요!',
        dek: '초등학생부터 고등학생까지 24명이 ‘동대문구 청소년 태권도 시범단’이 됐어요. 내년 1월부터 매주 일요일 연습해요.',
        words: ['시범', '품새', '격파'],
        keys: ['태권도', '시범단', '동대문구', '초등학생', '품새', '격파', '태권체조', '삼육보건대', '발차기', '공연'],
        tags: ['낱말 품새'],
        illo: 'skate',
        illoCap: '그림 · 힘차게 발차기를 하는 태권도 시범단',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Korea_Taekwondo_Hanmadang_59.jpg/960px-Korea_Taekwondo_Hanmadang_59.jpg',
          w: 960, h: 529,
          alt: '태권도 시범 공연에서 힘차게 동작을 보여주는 선수들',
          cap: '사진 · 태권도 시범 공연 (자료 사진) · Korea.net · Wikimedia Commons (CC BY-SA 2.0)'
        },
        body: [
          '서울 동대문구에 ‘동대문구 청소년 태권도 시범단’이 새로 생겼어요. 지난 19일 창단식에서 초등학생부터 고등학생까지 24명이 단원이 됐어요.',
          '시범단은 내년 1월부터 매주 일요일 삼육보건대학교 체육관에서 연습해요. 발차기와 품새, 격파, 태권체조를 멋지게 보여 주는 공연을 준비해요.',
          '앞으로 동대문구의 축제와 체육 행사에서 시범 공연을 선보일 예정이에요. 단원들은 서로 동작과 호흡을 맞추며 하나의 공연을 만들어요.',
          '태권도는 우리나라에서 시작한 무예예요. 힘센 것만 중요한 게 아니라 서로 돕고 예의 바르게 행동하는 마음도 함께 키운답니다.'
        ],
        why: '시범 공연은 여러 사람이 같은 동작을 정확하게 맞춰야 멋있어요. 그래서 혼자 연습하는 것보다 함께 호흡을 맞추는 연습이 중요해요.',
        ox: { a: true, q: '동대문구 청소년 태권도 시범단은 초등학생부터 고등학생까지 24명으로 시작했어요.', exp: '지난 19일 창단식에서 초등학생~고등학생 24명이 단원이 됐어요.' },
        quiz: {
          content: { q: '동대문구 청소년 태권도 시범단은 언제부터 연습을 시작할까요?', options: ['올해 12월부터', '내년 7월부터', '내년 1월부터'], answer: 2, explain: '시범단은 내년 1월부터 매주 일요일 삼육보건대학교 체육관에서 연습해요.' },
          word: { term: '품새', q: '태권도에서 정해진 동작을 이어서 하는 것을 무엇이라고 할까요?', options: ['품새', '숨바꼭질', '줄넘기'], answer: 0, explain: '품새는 태권도에서 정해진 여러 동작을 이어서 하는 것이에요.' }
        }
      },
      {
        id: 'i357a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170643',
        isMain: false,
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 22일',
        chars: '323자',
        title: '바닷가재를 산 채로 삶아도 될까요?',
        dek: '미국 뉴욕시에서 살아 있는 바닷가재를 끓는 물에 넣지 못하게 하는 법을 만들자는 이야기가 나왔어요. 여러분 생각은 어때요?',
        words: ['갑각류', '고통', '규제'],
        keys: ['바닷가재', '게', '갑각류', '고통', '뉴욕', '스위스', '뉴질랜드', '법', '식당', '찬성', '반대'],
        tags: ['낱말 갑각류'],
        illo: 'bowl',
        illoCap: '그림 · 커다란 집게를 든 바닷가재',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Live_lobster_173.jpg/960px-Live_lobster_173.jpg',
          w: 960, h: 643,
          alt: '회색 바닥에 서 있는 살아 있는 바닷가재',
          cap: '사진 · 살아 있는 바닷가재 (자료 사진) · Louisiana Sea Grant · Wikimedia Commons (CC BY 2.0)'
        },
        body: [
          '미국 뉴욕시에서 식당이 살아 있는 바닷가재와 게를 끓는 물에 넣어 요리하지 못하게 막자는 법이 나왔어요. 바닷가재는 껍데기가 단단한 ‘갑각류’예요.',
          '바닷가재도 고통을 느낄 수 있다는 연구가 있어서, 스위스와 뉴질랜드에서는 조리하기 전에 잠깐 잠들게 해요. 먹는 동물이라도 고통을 줄여 주자는 생각이에요.',
          '하지만 조리법까지 법으로 규제하는 건 지나치다는 의견도 많아요. 조리법을 바꾸려면 비싼 기계를 사야 해서 작은 식당이 힘들어지고, 음식 가격도 올라갈 수 있기 때문이에요.',
          '동물이 덜 아프게 먹을 수 있게 바꾸어야 할까요? 아니면 식당이 힘들어지지 않게 다른 방법을 찾아야 할까요?'
        ],
        why: '사람마다 ‘동물을 아껴야 한다’는 마음과 ‘우리 생활이 불편해지면 안 된다’는 마음이 달라요. 두 마음을 함께 살펴보면 더 좋은 답을 찾을 수 있어요.',
        ox: { a: true, q: '바닷가재는 껍데기가 단단하고 다리에 마디가 있는 갑각류예요.', exp: '바닷가재와 게는 몸 바깥이 껍데기로 덮이고 다리에 마디가 있는 갑각류예요.' },
        quiz: {
          content: { q: '뉴욕시에서 이야기가 나온 법은 무엇을 막는 법이었을까요?', options: ['바닷가재를 먹는 것', '살아 있는 바닷가재를 끓는 물에 넣는 것', '바닷가재를 잡는 것'], answer: 1, explain: '식당이 살아 있는 바닷가재와 게를 끓는 물에 넣어 조리하지 못하게 하는 법이었어요.' },
          word: { term: '갑각류', q: '몸 바깥이 단단한 껍데기로 덮이고 다리에 마디가 있는 동물을 무엇이라고 할까요?', options: ['새', '물고기', '갑각류'], answer: 2, explain: '바닷가재와 게처럼 껍데기가 단단하고 다리에 마디가 있는 동물을 갑각류라고 해요.' }
        }
      }
    ],
    credits: [
      { id: 'i357a1', author: 'NASA/Bill Anders', lic: 'Public domain', file: 'NASA-Apollo8-Dec24-Earthrise.jpg', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/NASA-Apollo8-Dec24-Earthrise.jpg/960px-NASA-Apollo8-Dec24-Earthrise.jpg' },
      { id: 'i357a2', author: 'Startandstar', lic: 'CC0', file: 'Korean fried chicken 240206.jpg', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Korean_fried_chicken_240206.jpg/960px-Korean_fried_chicken_240206.jpg' },
      { id: 'i357a3', author: 'NASA, ESA, G. Bacon (STScI)', lic: 'CC BY 4.0', file: 'Flaring red dwarf star (artist\'s impression) (opo1102a).jpg', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Flaring_red_dwarf_star_%28artist%27s_impression%29_%28opo1102a%29.jpg/960px-Flaring_red_dwarf_star_%28artist%27s_impression%29_%28opo1102a%29.jpg' },
      { id: 'i357a4', author: 'Dittwjfsdgkvkdjg', lic: 'CC BY-SA 3.0', file: 'GoseongJin13.jpg', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/GoseongJin13.jpg/960px-GoseongJin13.jpg' },
      { id: 'i357a5', author: 'NORAD', lic: 'Public domain', file: 'NORAD Tracks Santa 12-24-2022.png', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/NORAD_Tracks_Santa_12-24-2022.png/960px-NORAD_Tracks_Santa_12-24-2022.png' },
      { id: 'i357a6', author: 'Korea.net', lic: 'CC BY-SA 2.0', file: 'Korea Taekwondo Hanmadang 59.jpg', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Korea_Taekwondo_Hanmadang_59.jpg/960px-Korea_Taekwondo_Hanmadang_59.jpg' },
      { id: 'i357a7', author: 'Louisiana Sea Grant', lic: 'CC BY 2.0', file: 'Live lobster 173.jpg', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Live_lobster_173.jpg/960px-Live_lobster_173.jpg' }
    ]
  },

  {
    iso: '2026-12-22',
    paper: '오늘의 신문',
    date: '2026년 12월 22일 화요일',
    issue: '제 2026-356호',
    weather: { icon: '🌤️', text: '0°/6°', dust: '보통' },
    greeting: '“가장 긴 밤, 오늘은 동지 이야기부터 펼쳐 볼까요?”',
    counts: '오늘 7편 · 도표 1개',
    articles: [
      {
        id: 'i356a1',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19151',
        lead: true,
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 20일',
        chars: '245자',
        title: '오늘은 동지, 밤이 가장 길어요!',
        dek: '12월 22일은 밤이 가장 길고 낮이 가장 짧은 동지예요. 올해는 팥죽을 쑤어 먹는 ‘중동지’래요.',
        words: ['동지', '팥죽', '절기'],
        keys: ['동지', '팥죽', '절기', '새알심', '밤', '낮', '겨울', '해', '서울', '중동지'],
        tags: ['1면 머리기사'],
        illo: 'bowl',
        illoCap: '그림 · 동지 팥죽 한 그릇',
        photo: {
          src: 'news-assets/patjuk-bowl.svg',
          w: 180, h: 170,
          alt: '동지 팥죽 한 그릇',
          cap: '동지 팥죽'
        },
        chart: {
          title: '오늘 하루를 나누면?',
          sub: '(서울 기준 24시간)',
          max: 1440,
          items: [
            { label: '낮', value: 575, display: '약 9시간 35분', color: '#F2B843', track: '#F1E8D8', ink: '#6A5320', icon: 'sun' },
            { label: '밤', value: 865, display: '약 14시간 25분', color: '#2F3A5C', track: '#E7E2D5', ink: '#33406A', icon: 'moon' }
          ],
          ticks: ['0시간', '6시간', '12시간', '18시간', '24시간'],
          foot: ['🌅 해 뜨는 시각 7:43', '🌇 해 지는 시각 17:18'],
          note: '낮 9시간 35분 + 밤 14시간 25분 = 24시간',
          alt: '오늘 하루를 나누면? 낮 약 9시간 35분, 밤 약 14시간 25분 막대그래프'
        },
        body: [
          '12월 22일 화요일은 동지예요. 동지는 밤이 가장 길고 낮이 가장 짧은 날이에요.',
          '오늘 서울의 해는 아침 7시 43분에 뜨고, 저녁 5시 18분에 져요. 낮은 약 9시간 35분, 밤은 약 14시간 25분이에요.',
          '동지가 지나면 낮이 조금씩 다시 길어져요. 옛사람들은 동지를 ‘작은 설’이라 불렀어요. 올해는 음력 11월 14일 ‘중동지’라 팥죽을 쑤어 먹어요.',
          '새알심이 동동 뜬 따뜻한 팥죽 한 그릇! 붉은 팥이 나쁜 기운을 쫓는다고 믿었대요.'
        ],
        why: '지구는 살짝 기울어진 채로 태양 둘레를 돌아요. 겨울에는 우리나라가 있는 쪽이 태양 바깥쪽으로 기울어 해가 낮게 떠요. 그래서 낮이 짧고 밤이 길어요.',
        ox: { a: true, q: '동지는 일 년 중 밤이 가장 길고 낮이 가장 짧은 날이에요.', exp: '동지는 해가 가장 낮게 뜨는 겨울 절기라서 낮이 가장 짧고 밤이 가장 길어요.' },
        quiz: {
          content: { q: '오늘은 낮과 밤 중 어느 쪽이 더 길까요?', options: ['밤', '낮', '둘이 같아요'], answer: 0, explain: '동지는 일 년 중 밤이 가장 길고 낮이 가장 짧은 날이에요.' },
          word: { term: '팥죽', q: '동지에 옛날부터 해 먹은, 붉은 팥으로 끓인 음식은 무엇인가요?', options: ['팥죽', '냉면', '수박'], answer: 0, explain: '동지에는 붉은 팥으로 쑨 팥죽에 새알심을 넣어 먹었어요.' }
        }
      },
      {
        id: 'i356a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170623',
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 22일',
        chars: '295자',
        title: '267년 전 조선이 본 핼리혜성, 세계기록유산에 도전!',
        dek: '1759년 조선의 천문학자들이 핼리혜성을 보고 자세히 적어 둔 기록이 있어요. 이 기록을 유네스코 세계기록유산으로 만들려고 해요.',
        words: ['혜성', '관측', '세계기록유산'],
        keys: ['혜성', '핼리혜성', '조선', '천문학자', '기록', '세계기록유산', '유네스코', '관상감', '별', '하늘'],
        tags: ['낱말 혜성'],
        illo: 'rocket',
        illoCap: '그림 · 밤하늘에 긴 꼬리를 뻗은 혜성',
        body: [
          '267년 전인 1759년, 조선의 천문학자들이 새벽 동쪽 하늘에서 특별한 별을 봤어요. 약 76년마다 지구 가까이 돌아오는 ‘핼리혜성’이었어요.',
          '혜성은 얼음과 먼지, 돌로 만들어진 작은 천체예요. 태양에 가까이 가면 녹으면서 빛나는 긴 꼬리가 생겨요.',
          '당시 천문학자 35명은 25일 동안 혜성이 어느 별자리 근처에 있는지, 꼬리는 얼마나 긴지 매일 적었어요. 이 기록은 오늘날 과학자들이 계산한 위치와도 맞아요.',
          '한국천문연구원과 한국천문학회는 이 기록 ‘성변측후단자’를 유네스코 세계기록유산으로 등재해 달라고 다시 신청할 예정이에요.'
        ],
        why: '혜성은 태양에 가까워질 때 얼음이 녹아 가스가 되고, 그 가스와 먼지가 햇빛을 받아 밝게 빛나요. 그래서 긴 꼬리가 생겨요.',
        ox: { a: true, q: '조선의 천문학자들은 망원경 없이도 혜성을 관측해 자세히 기록했어요.', exp: '1759년 관상감의 천문 관료 35명이 25일 동안 핼리혜성을 관측해 기록했어요.' },
        quiz: {
          content: { q: '조선의 천문학자들이 1759년에 본 혜성은 무엇이었을까요?', options: ['핼리혜성', '별똥별', '달'], answer: 0, explain: '약 76년마다 돌아오는 핼리혜성은 1759년에도 조선 하늘에 나타났어요.' },
          word: { term: '혜성', q: '얼음과 먼지, 돌로 되어 있고 태양 가까이에서 긴 꼬리가 생기는 천체는 무엇일까요?', options: ['혜성', '행성', '위성'], answer: 0, explain: '혜성은 태양에 가까워지면 녹으면서 빛나는 긴 꼬리가 생겨요.' }
        }
      },
      {
        id: 'i356a3',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170624',
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 22일',
        chars: '294자',
        title: '나무를 자르고 옮기는 일도 드론이 척척!',
        dek: '스웨덴의 한 회사가 숲에서 나무를 베고 공중으로 나르는 커다란 드론을 만들었어요.',
        words: ['드론', '벌목', '이산화탄소'],
        keys: ['드론', '나무', '숲', '벌목', '전기톱', '이산화탄소', '스웨덴', '중장비', '인공지능'],
        tags: ['낱말 드론'],
        illo: 'rocket',
        illoCap: '그림 · 숲 위를 나는 커다란 드론',
        body: [
          '지름이 6미터가 넘는 커다란 드론이 나무 위로 날아가요. 그러고는 나무를 자르고, 잘린 나무를 공중으로 들어 올려 다른 곳으로 옮겨요.',
          '스웨덴의 회사 ‘에어포레스트리’가 만든 드론이에요. 드론 아래에는 무게 60킬로그램의 자르는 장치가 매달려 있어요.',
          '숲을 가꾸려면 키가 큰 나무 사이에서 몇 그루를 골라 베는 ‘솎아베기’를 해요. 무거운 장비가 숲에 들어가면 땅이 눌리고 나무뿌리가 다칠 수 있어요.',
          '또 무거운 장비는 기름을 태워 이산화탄소를 내뿜지만, 이 드론은 전기로 움직여요. 드론은 숲을 덜 다치게 하면서 일할 수 있어요.'
        ],
        why: '드론은 공중에서 나무를 옮기니 숲 바닥을 다니지 않아요. 그래서 땅과 나무뿌리가 덜 다치고, 전기로 움직여 공기를 덜 더럽혀요.',
        ox: { a: false, q: '이 드론은 기름을 태워서 하늘을 나는 큰 장비예요.', exp: '이 드론은 전기로 움직여서 작업할 때 배출가스를 내뿜지 않아요.' },
        quiz: {
          content: { q: '드론이 나무를 공중으로 옮기면 숲에서 어떤 점이 좋을까요?', options: ['땅과 나무뿌리가 덜 다쳐요', '나무가 더 빨리 자라요', '비가 더 많이 와요'], answer: 0, explain: '무거운 장비가 숲 바닥을 다니지 않아 땅이 눌리거나 나무뿌리가 다칠 위험이 줄어요.' },
          word: { term: '벌목', q: '산이나 숲의 나무를 베는 일을 무엇이라고 할까요?', options: ['벌목', '농사', '낚시'], answer: 0, explain: '벌목은 산이나 숲의 나무를 베는 일이에요.' }
        }
      },
      {
        id: 'i356a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170635',
        age: 6,
        field: 'sport',
        source: '어린이동아',
        date: '12월 22일',
        chars: '234자',
        title: '썰매 대신 두 발로! 거리 달리는 수천 명의 산타들',
        dek: '스페인 마드리드에서 산타클로스 옷을 입고 도심을 달리는 ‘산타 레이스’가 열렸어요. 참가비 일부는 어려운 이웃을 돕는 데 쓰여요.',
        words: ['코스', '엘프', '기부'],
        keys: ['산타', '레이스', '마드리드', '스페인', '달리기', '엘프', '기부', '적십자', '크리스마스'],
        tags: ['낱말 엘프'],
        illo: 'skate',
        illoCap: '그림 · 산타 옷을 입고 거리를 달리는 사람들',
        body: [
          '20일, 스페인 마드리드의 거리에서 산타클로스 옷을 입은 사람들이 아침 달리기를 했어요.',
          '해마다 크리스마스 전에 열리는 ‘산타 레이스’예요. 올해로 15번째를 맞았고, 달리는 길이는 약 4.5킬로미터예요.',
          '참가자들은 빨간 산타 옷과 모자, 하얀 수염을 받아서 입어요. 어린이는 산타를 돕는 요정 ‘엘프’가 되어 초록색 옷을 입고 달려요.',
          '참가비 중 한 명당 1유로는 적십자에 기부돼요. 어려운 가정을 돕는 데 쓰인다고 해요.'
        ],
        why: '달리기를 좋아하는 마음과 남을 돕는 마음을 함께 모으면, 재미있게 놀면서 착한 일도 할 수 있어요.',
        ox: { a: true, q: '산타 레이스 참가비의 일부는 어려운 이웃을 돕는 데 쓰여요.', exp: '참가비 중 1명당 1유로씩 적십자에 기부돼요.' },
        quiz: {
          content: { q: '산타 레이스에서 어린이 참가자들은 무엇으로 변신해 달릴까요?', options: ['엘프(요정)', '루돌프', '눈사람'], answer: 0, explain: '어린이들은 산타를 돕는 요정 엘프가 되어 초록색 옷을 입고 달려요.' },
          word: { term: '코스', q: '달리거나 걸어야 하는 정해진 길을 무엇이라고 할까요?', options: ['코스', '계단', '주차장'], answer: 0, explain: '코스는 달리거나 걸어야 하는 정해진 길이에요.' }
        }
      },
      {
        id: 'i356a5',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170603',
        age: 6,
        field: 'eco',
        source: '어린이동아',
        date: '12월 21일',
        chars: '296자',
        title: '크리스마스트리가 아파요!',
        dek: '더운 여름과 가뭄 때문에 크리스마스트리로 쓰는 어린 전나무들이 말라 죽었어요. 몇 년 뒤에는 트리를 찾기 어려울 수도 있대요.',
        words: ['폭염', '가뭄', '전나무'],
        keys: ['크리스마스트리', '전나무', '가뭄', '폭염', '농장', '나무', '물', '기후변화', '크리스마스'],
        tags: ['낱말 가뭄'],
        illo: 'tree',
        illoCap: '그림 · 잎이 마른 크리스마스트리',
        body: [
          '크리스마스가 다가오면 거리마다 반짝이는 크리스마스트리를 볼 수 있어요. 그런데 세계 곳곳의 크리스마스트리 농장이 큰 걱정에 빠졌어요.',
          '올여름 폭염과 가뭄으로 크리스마스트리로 쓰는 어린 전나무들이 말라 죽었어요. 프랑스의 한 농장에서는 새로 심은 어린 나무의 90%가 죽었어요.',
          '어린 나무는 뿌리가 땅속 깊이 뻗지 못해서 물을 충분히 마시지 못해요. 그래서 더위와 가뭄에 특히 약해요.',
          '크리스마스트리로 쓸 만큼 자라려면 약 10년이 걸려요. 농부들은 흙을 톱밥으로 덮어 물이 빨리 마르지 않게 하는 등 나무를 지키는 방법을 찾고 있어요.'
        ],
        why: '나무는 뿌리로 물을 마셔요. 어린 나무는 뿌리가 짧아서 땅 깊은 곳의 물을 마시지 못하고, 더운 날씨에 물이 빨리 마르면 말라 죽어요.',
        ox: { a: true, q: '크리스마스트리용 어린 전나무는 뿌리가 깊지 않아 가뭄에 약해요.', exp: '어린 전나무는 뿌리가 땅속 깊이 뻗지 못해 물을 충분히 흡수하지 못해요.' },
        quiz: {
          content: { q: '크리스마스트리로 쓸 만큼 자라는 데는 얼마쯤 걸릴까요?', options: ['약 10년', '약 1개월', '약 1년'], answer: 0, explain: '크리스마스트리용 나무는 판매할 크기로 자라기까지 약 10년이 걸려요.' },
          word: { term: '가뭄', q: '오랫동안 비가 오지 않아 땅과 식물이 몹시 마르는 것을 무엇이라고 할까요?', options: ['가뭄', '홍수', '태풍'], answer: 0, explain: '가뭄은 오랫동안 비가 오지 않아 몹시 마르는 것이에요.' }
        }
      },
      {
        id: 'i356a6',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19169',
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 22일',
        chars: '228자',
        title: '크리스마스와 함께하는 겨울 축제 속으로',
        dek: '산타마을과 퍼레이드, 눈 내리는 겨울 축제가 전국 곳곳에서 열려요.',
        words: ['축제', '퍼레이드', '크리스마스'],
        keys: ['크리스마스', '축제', '산타', '퍼레이드', '눈썰매', '트리', '겨울', '마켓', '루돌프'],
        tags: ['낱말 퍼레이드'],
        illo: 'parade',
        illoCap: '그림 · 크리스마스 트리와 오두막이 있는 겨울 마켓',
        body: [
          '크리스마스를 앞두고 우리나라 곳곳에서 재미있는 겨울 축제가 열려요.',
          '경북 봉화의 ‘분천산타마을’에서는 사계절 썰매장과 미니 열차, 트리전망대를 즐길 수 있어요. 내년 2월 14일까지 열려요.',
          '서울 뚝섬한강공원에서는 유럽의 작은 마을처럼 오두막 8동과 12미터 크기의 트리를 세운 ‘크리스마스 마켓’이 열려요.',
          '놀이공원에서는 산타와 루돌프, 요정들이 캐럴에 맞춰 퍼레이드를 펼쳐요. 가족과 함께 어디로 놀러 갈까요?'
        ],
        why: '축제는 사람들이 모여 즐겁게 지내는 잔치예요. 겨울에 축제를 열면 추운 날씨도 잊고 가족과 즐거운 추억을 만들 수 있어요.',
        ox: { a: true, q: '경북 봉화의 분천산타마을에서는 썰매장과 미니 열차를 즐길 수 있어요.', exp: '분천산타마을에는 사계절 썰매장, 트리전망대, 미니열차가 있어요.' },
        quiz: {
          content: { q: '서울 뚝섬한강공원의 크리스마스 마켓에는 몇 미터짜리 트리가 세워졌을까요?', options: ['12미터', '2미터', '120미터'], answer: 0, explain: '오두막 8동과 함께 12미터 크기의 트리가 세워졌어요.' },
          word: { term: '퍼레이드', q: '여러 사람이 줄을 지어 거리를 걸으며 춤추고 노래하는 것을 무엇이라고 할까요?', options: ['퍼레이드', '시험', '청소'], answer: 0, explain: '퍼레이드는 많은 사람이 줄을 지어 공연하며 거리를 행진하는 것이에요.' }
        }
      },
      {
        id: 'i356a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170620',
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 21일',
        chars: '311자',
        title: '세기의 수학 난제를 AI가 풀었어요!',
        dek: '세계적인 과학 잡지 ‘사이언스’가 인공지능이 가져온 수학의 변화를 ‘2026년 올해의 혁신’으로 뽑았어요.',
        words: ['인공지능', '난제', '증명'],
        keys: ['인공지능', '수학', '난제', '문제', '과학자', '사이언스', '증명', '리만 가설', '계산'],
        tags: ['낱말 난제'],
        illo: 'books',
        illoCap: '그림 · 칠판 앞에서 수학 문제를 생각하는 어린이',
        body: [
          '인공지능(AI)이 수학자들도 오랫동안 풀지 못한 어려운 문제를 풀기 시작했어요.',
          '과학 잡지 ‘사이언스’는 이 변화를 ‘2026년 올해의 혁신’으로 뽑았어요. 2024년에는 AI가 국제수학올림피아드 문제 6개 중 4개를 풀었어요.',
          '올해는 미국의 오픈AI가 물과 공기의 움직임을 설명하는 어려운 방정식을 풀었다고 발표했어요. 167년 동안 풀리지 않던 ‘리만 가설’에도 AI의 도움을 받은 증명이 나왔어요.',
          '그런데 AI가 푼 답이 정말 맞는지 사람이 꼼꼼히 확인해야 해요. AI가 낸 답을 어떻게 이해할지, 사람은 앞으로 수학을 왜 배워야 할지 생각해 볼 문제예요.'
        ],
        why: 'AI는 아주 빠르게 많은 계산을 해 볼 수 있어요. 하지만 답이 맞는지 확인하고 그 뜻을 이해하는 일은 사람의 몫이에요.',
        ox: { a: true, q: '과학 잡지 사이언스는 AI가 가져온 수학의 변화를 2026년 올해의 혁신으로 뽑았어요.', exp: '사이언스는 AI가 수학 난제의 해법을 내놓기 시작한 점을 주목했어요.' },
        quiz: {
          content: { q: '사이언스가 뽑은 ‘2026년 올해의 혁신’은 무엇일까요?', options: ['AI가 가져온 수학의 변화', '새로운 우주 망원경', '새 맛 사과'], answer: 0, explain: '사이언스는 AI가 수학 난제를 풀기 시작한 변화를 올해의 혁신으로 뽑았어요.' },
          word: { term: '난제', q: '해결하기 아주 어려운 문제를 무엇이라고 할까요?', options: ['난제', '숙제', '간식'], answer: 0, explain: '난제는 풀기 어려운 어려운 문제예요.' }
        }
      }
    ],
    credits: [
      { id: 'i356a1', author: '자체 제작', lic: 'SVG 일러스트', file: 'patjuk-bowl.svg' }
    ]
  },
  {
    iso: '2026-12-21',
    paper: '오늘의 신문',
    date: '2026년 12월 21일 월요일',
    issue: '제 2026-52호',
    weather: { icon: '⛅', text: '대체로 흐림 2°/-6°', dust: '보통' },
    greeting: '“오늘은 하얀 판다와 파란 장미를 만나러 갈까요?”',
    counts: '오늘 7편',
    articles: [
      {
        id: 'i52a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170582',
        lead: true,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 17일',
        chars: '192자',
        title: '까만 무늬가 없는 하얀 판다가 어른이 됐어요!',
        dek: '중국 숲에서 온몸이 하얀 판다가 다 자란 모습으로 찍혔어요. 야생에서 어른이 된 하얀 판다는 처음이래요.',
        words: ['자이언트 판다', '백색증', '성체'],
        keys: ['판다', '하얀 판다', '자이언트 판다', '숲', '중국', '백색증', '카메라', '동물', '성체'],
        tags: ['1면 머리기사'],
        illo: 'sloth',
        illoCap: '그림 · 대나무를 먹고 있는 판다 가족',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Chengdu-pandas-d10.jpg/960px-Chengdu-pandas-d10.jpg',
          w: 960, h: 720,
          alt: '대나무를 먹고 있는 자이언트 판다 세 마리',
          cap: '사진 · 대나무를 먹는 자이언트 판다 (자료 사진) · Colegota · Wikimedia Commons'
        },
        body: [
          '우리가 아는 판다는 얼굴에 까만 무늬가 있어요. 그런데 중국의 한 숲에서 까만 무늬가 하나도 없는 하얀 판다가 살았어요.',
          '이 판다는 2019년에 처음 발견됐어요. 그때는 두 살쯤 된 아기 판다였어요. 온몸이 하얗고 눈과 코가 분홍빛이었지요.',
          '과학자들은 숲에 카메라를 많이 놓고 7년 동안 지켜봤어요. 올해 찍힌 하얀 판다는 아홉 살쯤 된 어른이 되어 있었어요!',
          '하얀 판다는 숲에서 혼자 조용히 잘 자랐어요. 오늘은 우리 주변에서 하얀 것과 까만 것을 찾아볼까요?'
        ],
        why: '판다의 까만 무늬는 숲에서 몸을 숨기게 해 줘요. 하얀 판다는 무늬가 없지만, 혼자 지내고 냄새로 이야기하는 습관 덕분에 잘 자랐어요.',
        ox: { a: true, q: '하얀 판다는 야생에서 다 자란 어른 판다가 되었어요.', exp: '2019년에 두 살쯤이던 하얀 판다가 7년 뒤인 올해 아홉 살쯤의 어른 판다가 되었어요.' },
        quiz: { content: { q: '하얀 판다가 2019년에 처음 발견됐을 때는 몇 살쯤이었을까요?', options: ['아홉 살쯤', '열두 살쯤', '두 살쯤'], answer: 2, explain: '처음 발견됐을 때는 두 살쯤이었고, 7년 뒤인 올해는 아홉 살쯤이 됐어요.' }, word: { term: '백색증', q: '몸에 색을 입히는 색소가 부족해서 털과 피부가 하얗게 되는 것을 무엇이라고 할까요?', options: ['감기', '백색증', '황사'], answer: 1, explain: '백색증은 색소가 잘 만들어지지 않아서 털이 하얗고 눈이 분홍빛으로 보이기도 해요.' } }
      },
      {
        id: 'i52a2',
        url: 'https://www.snexplores.org/article/true-blue-rose-flower-genes',
        age: 6,
        field: 'sci',
        source: 'Science News Explores',
        date: '12월 14일',
        chars: '193자',
        title: '드디어 진짜 파란 장미가 피었어요!',
        dek: '장미는 파란색 물감을 만들지 못해요. 과학자들이 파란 꽃들의 유전자를 넣어 진짜 파란 장미를 만들었어요.',
        words: ['유전자', '색소', '도우미 분자'],
        keys: ['장미', '꽃', '파란색', '유전자', '색소', '과학자', '실험', '온실', '도우미 분자'],
        tags: ['낱말 색소'],
        illo: 'books',
        illoCap: '그림 · 보랏빛이 도는 파란 장미 한 송이',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Blue_Rose_APPLAUSE.jpg/960px-Blue_Rose_APPLAUSE.jpg',
          w: 960, h: 720,
          alt: '분홍빛이 도는 보랏빛 장미 한 송이',
          cap: '사진 · 산토리가 만든 파란 장미 ‘어플로즈’ · Blue Rose Man · Wikimedia Commons (CC0)'
        },
        body: [
          '장미는 빨간색과 노란색은 만들 수 있지만, 파란색은 만들지 못했어요. 그래서 오랫동안 파란 장미는 없다고 생각했어요.',
          '과학자들이 2004년에 장미에 파란 물감을 만드는 유전자를 넣었어요. 그랬더니 파란색이 아니라 보랏빛 장미가 됐어요.',
          '진짜 파란 꽃에는 파란 물감을 꼭 잡아 주는 ‘도우미 분자’가 있어요. 그런데 장미에게는 이 도우미가 없었어요.',
          '그래서 이번에는 도우미를 만드는 유전자도 함께 넣었어요. 드디어 진짜 파란 장미가 활짝 피었답니다!'
        ],
        why: '진짜 파란 꽃은 파란 물감만으로는 파래지지 않아요. 물감을 도와주는 도우미 분자가 함께 있어야 더 깊고 파래져요.',
        ox: { a: false, q: '파란 물감을 만드는 유전자 하나만 있으면 진짜 파란 장미가 돼요.', exp: '파란 꽃에는 파란 물감을 도와주는 도우미 분자도 함께 있어야 해요. 그래서 2004년에는 보랏빛 장미가 됐어요.' },
        quiz: { content: { q: '2004년에 파란 물감 유전자를 넣었을 때 장미는 어떤 색이 됐을까요?', options: ['초록색', '보랏빛', '하얀색'], answer: 1, explain: '파란 물감만 넣었더니 보랏빛 장미가 됐어요. 도우미 분자가 없었기 때문이에요.' }, word: { term: '색소', q: '꽃잎이나 피부에 색을 입히는 물질을 무엇이라고 할까요?', options: ['색소', '소금', '공기'], answer: 0, explain: '색소는 꽃잎이나 피부에 색을 입히는 물질이에요.' } }
      },
      {
        id: 'i52a3',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170583',
        age: 6,
        field: 'eco',
        source: '어린이동아',
        date: '12월 17일',
        chars: '173자',
        title: '유로화 지폐가 새 옷을 입어요! 강과 새가 그려진 새 지폐',
        dek: '유럽 여러 나라가 함께 쓰는 돈, 유로화 지폐의 새 그림이 나왔어요. 앞면에는 새와 강이 그려져요.',
        words: ['화폐', '유로화', '건축물'],
        keys: ['돈', '지폐', '유로화', '화폐', '유럽', '새', '강', '은행', '건축물'],
        tags: ['낱말 유로화'],
        illo: 'market',
        illoCap: '그림 · 새 지폐에 그려질 강과 새의 풍경',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/EURObanknotes.JPG/960px-EURObanknotes.JPG',
          w: 960, h: 698,
          alt: '나무 탁자 위에 놓인 5·10·20·50유로 지폐 묶음',
          cap: '사진 · 5·10·20·50유로 지폐 (지금 쓰는 지폐) · GreenZeb · Wikimedia Commons'
        },
        body: [
          '유럽에는 여러 나라가 함께 쓰는 돈이 있어요. 이름은 ‘유로화’예요. 이 돈이 새 옷을 입게 됐어요.',
          '지난 14일, 유럽중앙은행이 새 지폐 그림을 발표했어요. 새 지폐에는 유럽에 사는 새와 흐르는 강이 그려져요.',
          '지폐는 5유로부터 200유로까지 여섯 가지예요. 새 지폐는 2030년대부터 쓸 수 있고, 옛 지폐도 계속 쓸 수 있어요.',
          '우리나라 돈에는 어떤 그림이 그려져 있을까요? 지갑 속 돈을 한번 살펴볼까요?'
        ],
        why: '돈은 여러 사람이 오래 보고 써요. 유럽중앙은행은 사람들이 친근하게 느끼도록 유럽의 자연인 강과 새를 골랐어요.',
        ox: { a: true, q: '새 유로화 지폐 앞면에는 유럽에 사는 새들과 강이 그려져요.', exp: '새 유로화 지폐는 ‘강과 새’를 주제로 해요. 앞면에 새와 강이 그려져요.' },
        quiz: { content: { q: '유로화 지폐의 새 그림은 무엇을 주제로 했을까요?', options: ['산과 바다', '자동차와 기차', '강과 새'], answer: 2, explain: '새 유로화 지폐는 ‘강과 새’를 주제로 했어요.' }, word: { term: '화폐', q: '물건을 사고팔 때 쓰는 돈을 무엇이라고 할까요?', options: ['화폐', '간식', '장난감'], answer: 0, explain: '화폐는 물건을 사고팔 때 쓰는 돈이에요.' } }
      },
      {
        id: 'i52a4',
        url: 'https://www.bbc.co.uk/newsround/articles/cqm2lde930mwo',
        age: 6,
        field: 'world',
        source: 'BBC Newsround',
        date: '12월 18일',
        chars: '158자',
        title: '크리스마스에 찾아온 쌍둥이! 아기 당나귀 ‘홀리’와 ‘아이비’',
        dek: '영국 웨일스의 농장에서 당나귀가 아기 당나귀 쌍둥이를 낳았어요. 아주 드문 일이래요.',
        words: ['당나귀', '쌍둥이', '기적'],
        keys: ['당나귀', '쌍둥이', '아기', '농장', '영국', '크리스마스', '동물', '농부', '기적'],
        tags: ['낱말 쌍둥이'],
        illo: 'sloth',
        illoCap: '그림 · 풀밭에 나란히 선 엄마 당나귀와 아기 당나귀',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Donkey_and_Foal.jpg/960px-Donkey_and_Foal.jpg',
          w: 960, h: 975,
          alt: '마른 풀밭에 서 있는 어미 당나귀와 새끼 당나귀',
          cap: '사진 · 어미 당나귀와 새끼 당나귀 (자료 사진) · Gwanki · Wikimedia Commons'
        },
        body: [
          '영국 웨일스의 농장에서 당나귀 ‘애너벨’이 아기 당나귀 두 마리를 한꺼번에 낳았어요. 이름은 ‘홀리’와 ‘아이비’예요.',
          '농장 주인은 아침에 어둠 속에서 눈이 네 개나 반짝이는 것을 보고 깜짝 놀랐어요.',
          '당나귀가 쌍둥이를 낳는 일은 아주 드물어요. 그런데 홀리와 아이비는 둘 다 건강하게 엄마 젖을 먹고 있대요.',
          '농장 식구들은 “크리스마스의 기적”이라며 아주 기뻐했어요.'
        ],
        why: '새끼를 두 마리나 한 번에 낳으면 엄마 몸에 부담이 커요. 그래서 당나귀 쌍둥이는 아주 드물어요.',
        ox: { a: true, q: '애너벨은 아기 당나귀 쌍둥이 홀리와 아이비를 낳았어요.', exp: '영국 웨일스의 농장에서 당나귀 애너벨이 쌍둥이 홀리와 아이비를 낳았어요.' },
        quiz: { content: { q: '쌍둥이 당나귀의 이름은 무엇일까요?', options: ['홀리와 아이비', '메리와 루시', '해리와 톰'], answer: 0, explain: '농장 주인이 쌍둥이 아기 당나귀에게 ‘홀리’와 ‘아이비’라는 이름을 붙여 줬어요.' }, word: { term: '쌍둥이', q: '한 번에 함께 태어난 두 아기를 무엇이라고 할까요?', options: ['친구', '쌍둥이', '손님'], answer: 1, explain: '쌍둥이는 한 번에 함께 태어난 두 아기예요.' } }
      },
      {
        id: 'i52a5',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170594',
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 18일',
        chars: '147자',
        title: '궁궐과 박물관에 사람이 가득! 2000만 명과 700만 명이 다녀갔어요',
        dek: '올해 궁궐과 왕릉에 2000만 명이 넘게, 국립중앙박물관에 700만 명이 넘게 다녀갔어요.',
        words: ['궁궐', '왕릉', '문화유산'],
        keys: ['궁궐', '왕릉', '박물관', '경복궁', '문화유산', '관람객', '외국인', '역사', '기록'],
        tags: ['낱말 궁궐'],
        illo: 'parade',
        illoCap: '그림 · 사람들이 찾아온 궁궐의 큰 전각',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg/960px-Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg',
          w: 960, h: 540,
          alt: '파란 하늘 아래 경복궁 근정전',
          cap: '사진 · 경복궁 근정전 · Basile Morin · Wikimedia Commons'
        },
        body: [
          '올해 우리나라 궁궐과 왕릉에 사람들이 아주 많이 다녀갔어요. 2000만 명이 넘었어요!',
          '서울 용산의 국립중앙박물관에도 700만 명이 넘게 다녀갔어요. 둘 다 지금까지 가장 많은 기록이에요.',
          '한국 문화가 인기를 끌어서, 직접 보러 오는 외국인도 아주 많아졌어요.',
          '밤에 궁궐을 걷는 ‘달빛기행’도 인기가 많대요. 주말에 가족과 궁궐에 가 볼까요?'
        ],
        why: '사람들은 직접 보고 듣고 체험하는 것을 좋아해요. 궁궐에서 밤에 걷는 특별한 프로그램이 있어서 더 많은 사람이 찾았어요.',
        ox: { a: true, q: '국립중앙박물관은 문을 연 지 81년 만에 처음으로 한 해 700만 명이 넘게 찾았어요.', exp: '국립중앙박물관에 올해 700만 명이 넘게 다녀갔어요.' },
        quiz: { content: { q: '올해 궁궐과 왕릉을 찾은 사람은 몇 명을 넘었을까요?', options: ['700만 명', '2000만 명', '550만 명'], answer: 1, explain: '궁궐과 왕릉을 찾은 사람이 2000만 명을 넘었어요. 700만 명은 국립중앙박물관에 다녀간 사람 수예요.' }, word: { term: '궁궐', q: '옛날 임금님이 살던 크고 화려한 집을 무엇이라고 할까요?', options: ['박물관', '놀이공원', '궁궐'], answer: 2, explain: '궁궐은 옛날 임금님이 살던 크고 화려한 집이에요.' } }
      },
      {
        id: 'i52a6',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170574',
        age: 6,
        field: 'sport',
        source: '어린이동아',
        date: '12월 16일',
        chars: '172자',
        title: '가구 가게에서 42킬로미터를 달려요! 이케아 매장 마라톤 대회',
        dek: '영국 런던의 가구 가게 이케아에서 특별한 마라톤 대회가 열렸어요. 지치면 침대에서 쉬어도 된대요.',
        words: ['마라톤', '코스', '완주'],
        keys: ['마라톤', '달리기', '가게', '이케아', '침대', '런던', '운동', '코스', '완주'],
        tags: ['낱말 마라톤'],
        illo: 'skate',
        illoCap: '그림 · 가게 안 전시장을 지나 달리는 참가자들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/IKEA_store%2C_Croydon_-_geograph.org.uk_-_3061933.jpg/960px-IKEA_store%2C_Croydon_-_geograph.org.uk_-_3061933.jpg',
          w: 960, h: 766,
          alt: '하늘로 솟은 두 개의 굴뚝 옆에 있는 이케아 크로이던 매장',
          cap: '사진 · 영국 런던 크로이던의 이케아 매장 · nick macneill · Wikimedia Commons'
        },
        body: [
          '영국 런던의 가구 가게 ‘이케아’에서 재미있는 마라톤 대회가 열렸어요.',
          '지난 13일, 가게 문을 닫은 뒤에 120명이 모여 42.195킬로미터를 달렸어요. 가게 안을 34바퀴나 돌았지요.',
          '힘들면 전시된 침대나 소파에 누워 쉬어도 됐어요. 신청하자마자 자리가 다 찼대요.',
          '가장 먼저 결승선을 지난 사람에게는 직접 조립하는 가구처럼 만든 메달이 주어졌어요. 모은 돈은 어려운 사람들을 돕는 데 쓰였어요.'
        ],
        why: '가게 안을 돌면 날씨와 상관없이 달릴 수 있어요. 또 가게 안의 침대와 소파가 쉴 수 있는 곳이 되어 줘요.',
        ox: { a: false, q: '이케아 매장 마라톤에서는 힘들어도 소파나 침대에서 쉬면 안 돼요.', exp: '힘들면 매장에 있는 소파나 침대에 누워 잠시 쉬어 갈 수 있었어요.' },
        quiz: { content: { q: '런던 이케아 매장 마라톤에서 참가자들은 몇 킬로미터를 달렸을까요?', options: ['4.2킬로미터', '420킬로미터', '42.195킬로미터'], answer: 2, explain: '참가자들은 가게 안을 42.195킬로미터, 34바퀴나 달렸어요.' }, word: { term: '완주', q: '정해진 거리를 끝까지 다 달리는 것을 무엇이라고 할까요?', options: ['완주', '출발', '휴식'], answer: 0, explain: '완주는 정해진 거리를 끝까지 다 달리거나 걷는 것이에요.' } }
      },
      {
        id: 'i52a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170595',
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 18일',
        chars: '167자',
        title: '일곱 살 편집자부터 34미터 슬라임까지! 어린이들이 세운 세계기록',
        dek: '기네스 세계기록이 올해 세계 어린이들이 세운 특별한 기록을 소개했어요.',
        words: ['기네스 기록', '편집자', '슬라임'],
        keys: ['기네스 기록', '세계기록', '어린이', '도전', '책', '편집자', '슬라임', '장난감', '연습'],
        tags: ['낱말 편집자'],
        illo: 'teamwork',
        illoCap: '그림 · 자신이 좋아하는 일에 도전하는 어린이들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Mr_Potato_Head_at_Hasbro_Pawtucket_headquarters.jpg/960px-Mr_Potato_Head_at_Hasbro_Pawtucket_headquarters.jpg',
          w: 960, h: 720,
          alt: '붉은 벽돌 건물 앞에 앉아 있는 감자 모양 장난감 미스터 포테이토 헤드',
          cap: '사진 · 감자 모양 장난감 ‘미스터 포테이토 헤드’ (자료 사진) · Kenneth C. Zirkel · Wikimedia Commons'
        },
        body: [
          '좋아하는 일에 열심히 도전하면 누구나 기록의 주인공이 될 수 있어요.',
          '영국의 일곱 살 제이스는 어린이들이 쓴 이야기 20편을 모아 책을 만들었어요. 가장 어린 남자 편집자로 세계기록을 세웠어요.',
          '미국의 일곱 살 스카일러는 스웨터 50벌을 겹쳐 입고, 그 옷을 어려운 이웃에게 나눠 줬어요.',
          '미국의 열 살 매디슨은 슬라임을 34.86미터까지 늘였어요. 올해가 가기 전에 나는 어떤 도전을 해 볼까요?'
        ],
        why: '기록을 세우려면 무엇보다 좋아하는 마음이 필요해요. 좋아하면 오래, 여러 번 해 보게 되고, 그 연습이 놀라운 결과를 만들어요.',
        ox: { a: true, q: '미국의 일곱 살 스카일러는 스웨터 50벌을 겹쳐 입고, 그 옷을 어려운 이웃에게 나눠 줬어요.', exp: '스카일러는 스웨터 50벌을 한꺼번에 입어 기록을 세우고, 옷이 필요한 이웃에게 나눠 줬어요.' },
        quiz: { content: { q: '매디슨이 30초 동안 늘인 슬라임의 길이는 몇 미터였을까요?', options: ['3.48미터', '348미터', '34.86미터'], answer: 2, explain: '매디슨은 슬라임을 30초 동안 34.86미터까지 늘였어요. 큰 고래보다 긴 길이예요.' }, word: { term: '편집자', q: '책에 실을 글을 고르고 책을 만드는 사람을 무엇이라고 할까요?', options: ['독자', '편집자', '운동선수'], answer: 1, explain: '편집자는 책에 실을 글을 고르고 정리해 책을 만드는 사람이에요.' } }
      }
    ],
    briefs: [
      { emoji: '📚', text: '‘2026 소년한국우수어린이도서’에 31종이 뽑혔어요. 문학 20종, 기획·일반 9종, 만화 2종이에요' },
      { emoji: '⚽', text: '영국의 큰 스포츠 가게가 ‘남자 어린이용’ 축구화 간판을 ‘어린이용’으로 바꿨어요 — “여자도 축구해요!”라는 한 소녀의 말에서 시작됐어요' },
      { emoji: '🛷', text: '충북 단양에서 내년 1월 22일부터 열흘 동안 썰매 타기·팽이치기를 즐기는 ‘겨울놀이 축제’가 열려요' }
    ],
    credits: [
      { id: 'i52a1', author: 'Colegota', lic: 'CC BY-SA 2.5 es', file: 'Chengdu-pandas-d10.jpg' },
      { id: 'i52a2', author: 'Blue Rose Man', lic: 'CC0', file: 'Blue Rose APPLAUSE.jpg' },
      { id: 'i52a3', author: 'GreenZeb', lic: 'CC BY-SA 4.0', file: 'EURObanknotes.JPG' },
      { id: 'i52a4', author: 'Gwanki', lic: 'CC BY-SA 4.0', file: 'Donkey and Foal.jpg' },
      { id: 'i52a5', author: 'Basile Morin', lic: 'CC BY-SA 4.0', file: 'Front view of the Imperial Throne Hall Geunjeongjeon at Gyeongbokgung Palace with blue sky in Seoul.jpg' },
      { id: 'i52a6', author: 'nick macneill', lic: 'CC BY-SA 2.0', file: 'IKEA store, Croydon - geograph.org.uk - 3061933.jpg' },
      { id: 'i52a7', author: 'Kenneth C. Zirkel', lic: 'CC BY 4.0', file: 'Mr Potato Head at Hasbro Pawtucket headquarters.jpg' }
    ]
  },

  {
    iso: '2026-12-14',
    paper: '오늘의 신문',
    date: '2026년 12월 14일 월요일',
    issue: '제 2026-51호',
    weather: { icon: '🌦', text: '흐리고 이슬비 7°/4°', dust: '좋음' },
    greeting: '“오늘은 별 3억 개부터 온천까지 다녀올까요?”',
    counts: '오늘 7편',
    articles: [
      {
        id: 'i51a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170521',
        lead: true,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 10일',
        chars: '565자',
        title: '사진 한 장에 별이 3억 개! 로먼 우주망원경이 첫 사진을 보냈어요',
        dek: '새 우주 망원경이 우리 은하의 가운데를 찍었어요. 사진 한 장에 별이 3억 개나 담겼어요.',
        words: ['우주 망원경', '은하', '성운'],
        keys: ['별', '우주', '망원경', '은하', '사진', '나사', '로먼', '성운', '우주 비행사'],
        tags: ['1면 머리기사'],
        illo: 'rocket',
        illoCap: '그림 · 별이 가득한 우리 은하의 가운데',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Milky_Way_IR_Spitzer.jpg/960px-Milky_Way_IR_Spitzer.jpg',
          w: 960, h: 692,
          alt: '별과 먼지가 가득한 우리 은하의 중심부',
          cap: '사진 · 우리 은하 중심부를 적외선으로 찍은 모습 · NASA/JPL-Caltech · Wikimedia Commons'
        },
        body: [
          '우주에서 새 사진이 도착했어요. 미국 항공우주국 나사가 새 우주 망원경 ‘낸시 그레이스 로먼’으로 찍은 첫 사진 일곱 장을 보여 줬어요.',
          '그중 우리 은하의 가운데를 찍은 사진 한 장에는 별이 3억 개나 담겼어요. 작은 사진 28장을 이어 붙여 만든 사진이래요.',
          '로먼은 지난 8월 30일 미국 플로리다에서 커다란 로켓에 실려 우주로 갔어요. 지금은 지구에서 150만 킬로미터나 떨어진 곳을 돌고 있어요. 달까지 거리의 네 배쯤 되는 아주 먼 곳이에요.',
          '로먼은 한 번에 아주 넓은 곳을 볼 수 있어요. 옛날 허블 우주 망원경보다 100배나 넓어요. 그래서 오리온 성운은 10시간 만에, 카리나 성운은 9시간 만에 다 찍었어요. 옛 망원경이라면 한 달이 넘게 걸렸을 일이에요.',
          '과학자들은 로먼으로 우주가 점점 빨리 커지는 까닭도 알아보려고 해요. 그 힘을 ‘암흑에너지’라고 불러요. 무엇으로 되어 있는지 아직 아무도 몰라요.',
          '로먼이라는 이름은 천문학자 낸시 그레이스 로먼의 이름에서 왔어요. 이분은 허블 우주 망원경이 태어나도록 힘쓴 사람이라 ‘허블의 어머니’라고도 불려요. 오늘 밤에는 하늘의 별을 하나, 둘 세어 볼까요?'
        ],
        why: '로먼은 아주 먼 별빛을 한 번에 넓게 담아요. 같은 곳을 여러 번 찍지 않아도 되니 훨씬 빠르지요. 이 사진들로 우주가 어떻게 커지는지도 알아낼 거예요.',
        ox: { a: true, q: '로먼 우주 망원경이 찍은 사진 한 장에는 별이 3억 개나 담겼어요.', exp: '로먼이 우리 은하의 가운데를 28번 나눠 찍은 사진에는 별이 3억 개쯤 담겼어요.' },
        quiz: {
          content: {
            q: '로먼 우주 망원경이 찍은 우리 은하 중심부 사진에는 별이 몇 개쯤 담겼을까요?',
            options: ['3억 개쯤', '3천 개쯤', '30개쯤'],
            answer: 0,
            explain: '작은 사진 28장을 붙여 만든 그 사진에는 별이 3억 개쯤 담겼어요.'
          },
          word: {
            term: '성운',
            q: '우주에 가스와 먼지가 모여 만든 커다란 구름을 무엇이라고 할까요?',
            options: ['행성', '은하', '성운'],
            answer: 2,
            explain: '성운은 우주의 가스와 먼지가 모여 만든 커다란 구름이에요. 오리온 성운처럼 별이 태어나는 곳도 있어요.'
          }
        }
      },
      {
        id: 'i51a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170534',
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 11일',
        chars: '461자',
        title: '조개껍데기 옷을 입는 지게꾼고둥, 장식도 직접 골라요',
        dek: '바다 달팽이 지게꾼고둥이 껍데기에 붙일 보물을 골라서 모은대요.',
        words: ['껍데기', '연체동물', '점액'],
        keys: ['고둥', '달팽이', '바다', '조개', '산호', '돌', '보물', '장식', '과학자'],
        tags: ['낱말 껍데기'],
        illo: 'sloth',
        illoCap: '그림 · 껍데기에 보물을 붙인 바다 달팽이',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Xenophora_pallidula_01.jpg/960px-Xenophora_pallidula_01.jpg',
          w: 960, h: 440,
          alt: '조개껍데기와 돌을 붙인 지게꾼고둥의 껍데기',
          cap: '사진 · 조개껍데기를 붙이고 다니는 지게꾼고둥의 껍데기 · H. Zell · Wikimedia Commons'
        },
        body: [
          '바닷속에 조개껍데기와 작은 돌, 산호 조각을 몸에 주렁주렁 달고 다니는 달팽이가 살아요. 이름은 ‘지게꾼고둥’이에요.',
          '지게꾼고둥은 자기 껍데기 위에 물건을 붙여서 멋을 내요. 그런데 아무거나 붙이는 게 아니라, 마음에 드는 것을 골라서 붙인다고 해요.',
          '미국 미시간대 과학자들이 바다에서 지게꾼고둥 23마리를 데려와 살펴봤어요. 그랬더니 고둥마다 좋아하는 보물이 달랐어요.',
          '어떤 고둥은 주변에 작은 돌이 잔뜩 있는데도 구하기 어려운 조개껍데기만 골랐어요. 그것도 오목한 면이 위로 가게 붙였어요. 다른 고둥은 돌과 산호를, 또 다른 고둥은 다른 조개들의 껍데기를 좋아했어요.',
          '고둥은 발과 근육으로 된 주둥이로 보물을 집어 올려요. 그리고 끈적끈적한 점액으로 껍데기에 붙여요. 한 번 붙이면 잘 떨어지지 않아요.',
          '그래서 고둥의 껍데기에는 평생 모은 보물이 그대로 남아 있어요. 작은 껍데기 하나에도 저마다의 이야기가 담겨 있는 셈이에요.'
        ],
        why: '모래와 돌이 많은 바닥에서는 껍데기에 돌을 붙이면 눈에 잘 띄지 않아요. 껍데기도 더 두꺼워져요. 그래서 무엇을 붙일지 고르는 일은 고둥에게 아주 중요해요.',
        ox: { a: false, q: '지게꾼고둥은 주변에 있는 물건을 아무거나 붙여요.', exp: '지게꾼고둥은 마음에 드는 조개껍데기나 돌을 골라서 붙여요. 고둥마다 좋아하는 보물이 달라요.' },
        quiz: {
          content: {
            q: '과학자들이 살펴본 지게꾼고둥은 무엇을 골라서 붙였을까요?',
            options: ['물고기 비늘', '마음에 드는 돌이나 조개껍데기', '바닷물 방울'],
            answer: 1,
            explain: '지게꾼고둥은 조개껍데기와 돌, 산호 조각 가운데 마음에 드는 것을 골라 껍데기에 붙여요.'
          },
          word: {
            term: '연체동물',
            q: '문어나 오징어처럼 몸이 부드러운 동물을 무엇이라고 할까요?',
            options: ['곤충', '조류', '연체동물'],
            answer: 2,
            explain: '연체동물은 뼈가 없고 몸이 부드러운 동물이에요. 지게꾼고둥도 연체동물이에요.'
          }
        }
      },
      {
        id: 'i51a3',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170533',
        age: 6,
        field: 'eco',
        source: '어린이동아',
        date: '12월 11일',
        chars: '483자',
        title: '수소 한 번 넣고 1,469킬로미터! 넥쏘가 세계 기록을 세웠어요',
        dek: '현대자동차 수소전기차가 아주 먼 길을 달려 기네스 세계기록을 세웠어요. 달릴 때 나오는 것은 물과 열뿐이에요.',
        words: ['수소', '연료전지', '충전'],
        keys: ['자동차', '수소', '전기차', '기네스', '현대자동차', '넥쏘', '물', '기록', '일본'],
        tags: ['낱말 수소'],
        illo: 'soapbox',
        illoCap: '그림 · 하얀 수소전기차가 길을 달리는 모습',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Hyundai_Nexo_Genf_2018.jpg/960px-Hyundai_Nexo_Genf_2018.jpg',
          w: 960, h: 641,
          alt: '전시장에 서 있는 하얀색 현대 넥쏘 수소전기차',
          cap: '사진 · 수소전기차 넥쏘 · Alexander-93 · Wikimedia Commons'
        },
        body: [
          '자동차에 연료를 한 번만 넣고 어디까지 갈 수 있을까요? 우리나라 현대자동차의 수소전기차 ‘넥쏘’가 일본에서 1,469킬로미터를 달렸어요.',
          '수소를 한 번 채우고 달린 가장 먼 기록으로 기네스 세계기록을 세웠어요. 지난달 4일부터 사흘 동안 일본을 가로질러 달린 끝에 얻은 기록이에요.',
          '넥쏘 세 대가 함께 달렸어요. 비가 세차게 쏟아지고 길이 막히고 가파른 오르막도 만났지만, 세 대 모두 1,400킬로미터가 넘게 달렸어요.',
          '수소전기차는 휘발유 대신 수소를 넣어요. 차 안의 ‘연료전지’에서 수소와 공기 속 산소가 만나 전기를 만들어요. 그 전기로 바퀴를 돌리는 거예요.',
          '그래서 달릴 때 매연이 나오지 않고 물과 따뜻한 열만 나와요. 다만 수소를 만들 때 석탄이나 천연가스를 쓰면 나쁜 기체가 나올 수 있고, 수소를 넣는 곳도 아직 많지 않아요.',
          '그래도 이번 기록은 수소차가 아주 먼 길도 갈 수 있다는 것을 보여 줬어요. 우리 동네에도 수소차가 다니는 날이 오면 좋겠어요.'
        ],
        why: '수소와 산소가 만나면 전기가 생기고 물이 돼요. 그래서 수소차는 달릴 때 매연을 내보내지 않아요. 수소를 깨끗하게 만드는 일이 무엇보다 중요해요.',
        ox: { a: true, q: '넥쏘는 수소를 한 번 채우고 1,400킬로미터가 넘게 달려 세계 기록을 세웠어요.', exp: '넥쏘 세 대가 모두 1,400킬로미터가 넘게 달렸고, 가장 멀리 달린 차가 1,469킬로미터를 기록했어요.' },
        quiz: {
          content: {
            q: '수소전기차가 달릴 때 나오는 것은 무엇일까요?',
            options: ['물과 열', '매연', '모래'],
            answer: 0,
            explain: '수소와 산소가 만나 전기를 만들고, 그때 물과 따뜻한 열이 나와요. 매연은 나오지 않아요.'
          },
          word: {
            term: '연료전지',
            q: '수소와 산소로 전기를 만드는 차 안의 장치를 무엇이라고 할까요?',
            options: ['타이어', '와이퍼', '연료전지'],
            answer: 2,
            explain: '연료전지는 수소와 산소를 만나게 해서 전기를 만드는 장치예요.'
          }
        }
      },
      {
        id: 'i51a4',
        url: 'https://newsforkids.net/articles/2026/12/10/using-seabirds-to-track-hidden-boats/',
        age: 6,
        field: 'world',
        source: 'News For Kids',
        date: '12월 10일',
        chars: '469자',
        title: '바다새 등에 작은 기계를 달았더니, 숨은 배를 찾아냈어요',
        dek: '영국 옥스퍼드대 과학자들이 바다새와 힘을 모아 바다를 지켜요.',
        words: ['바다새', '불법', '엔진'],
        keys: ['바다', '새', '배', '어선', '바다새', '과학자', '기계', '물고기', '바다 지키기'],
        tags: ['낱말 불법'],
        illo: 'sloth',
        illoCap: '그림 · 바다 위를 나는 새와 그 아래 지나가는 배',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Flying_Northern_Gannet.jpg/960px-Flying_Northern_Gannet.jpg',
          w: 960, h: 656,
          alt: '바다 위를 날아가는 북방가넷',
          cap: '사진 · 바다 위를 나는 북방가넷 · jacme31 · Wikimedia Commons'
        },
        body: [
          '바다 위를 나는 새들이 있어요. 이 새들은 배를 아주 좋아해요. 배 주위에는 물고기가 많고, 사람들이 남은 먹이를 물에 던져 주기 때문이에요.',
          '그런데 세상에는 ‘숨은 배’가 있어요. 불법으로 물고기를 잡으려고, 자기 위치를 알려 주는 기계를 일부러 끈 배예요.',
          '영국 옥스퍼드대 과학자들은 바다새에게 아주 작고 가벼운 기계를 달았어요. 어디로 갔는지 알려 주는 기계와 소리를 담는 기계였어요. 새들은 이 기계를 꽁지털에 달고 날았어요.',
          '새가 배 근처에 가면 기계가 배 엔진 소리를 담아요. 과학자들은 소리와 새의 위치를 함께 살펴봤어요. 그랬더니 공식 기록에는 없는 배들이 여기저기 있었어요.',
          '큰바다제비라는 새는 하루에 한 시간 넘게 배 옆에 머물렀는데, 그중 20분 넘게는 기록에 없는 배 옆이었어요.',
          '이 방법은 새에게도 좋아요. 어디에 그물이 있는지 알면 새가 그물에 걸려 다치는 일을 줄일 수 있거든요. 새와 사람이 함께 바다를 지키는 거예요.'
        ],
        why: '바다 한가운데는 배가 숨어도 알아채기 어려워요. 그런데 물고기를 찾아 먼 바다까지 가는 새가 그 자리를 대신 알려 줄 수 있어요. 작은 기계와 새의 습관을 합치면 바다의 비밀을 볼 수 있어요.',
        ox: { a: true, q: '과학자들은 바다새에게 작은 기계를 달아 숨은 배를 찾아냈어요.', exp: '새가 배에 가까이 갈 때 담긴 엔진 소리와 위치를 보면, 기록에 없는 배가 어디에 있는지 알 수 있어요.' },
        quiz: {
          content: {
            q: '과학자들이 바다새에게 달아 준 것은 무엇일까요?',
            options: ['무거운 가방', '커다란 카메라', '위치와 소리를 담는 작은 기계'],
            answer: 2,
            explain: '새가 힘들지 않도록 아주 가볍고 작은 기계를 꽁지털에 달았어요.'
          },
          word: {
            term: '불법',
            q: '‘불법’은 무슨 뜻일까요?',
            options: ['법을 지키는 일', '법을 만드는 일', '법을 어기는 일'],
            answer: 2,
            explain: '불법은 나라가 정한 법을 어기는 일이에요. 허락 없이 물고기를 잡는 것도 불법이에요.'
          }
        }
      },
      {
        id: 'i51a5',
        url: 'https://www.kidshankook.kr/news/articleView.html?idxno=19067',
        age: 6,
        field: 'world',
        source: '소년한국일보',
        date: '12월 11일',
        chars: '413자',
        title: '뜨끈뜨끈 온천, 겨울에 가면 더 좋아요',
        dek: '땅에서 저절로 솟는 따뜻한 물, 온천이에요. 어떻게 들어가야 몸에 좋을까요?',
        words: ['온천', '체온', '온도'],
        keys: ['온천', '겨울', '여행', '따뜻한 물', '땅', '목욕', '건강', '체온', '물놀이'],
        tags: ['낱말 온천'],
        illo: 'skate',
        illoCap: '그림 · 눈이 쌓인 바깥 온천에서 김이 나는 모습',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Tsurunoyu_onsen_rotenburo.JPG/960px-Tsurunoyu_onsen_rotenburo.JPG',
          w: 960, h: 720,
          alt: '눈이 쌓인 바깥에 있는 노천 온천',
          cap: '사진 · 눈이 쌓인 바깥 온천 · Markmark28 · Wikimedia Commons'
        },
        body: [
          '추운 겨울, 따뜻한 물에 몸을 담그면 어깨가 스르르 풀려요. 땅에서 저절로 솟아나는 따뜻한 물을 ‘온천’이라고 해요.',
          '온천은 온도가 25도보다 따뜻해야 하고, 몸에 해로운 것이 없어야 해요. 우리나라에는 이런 온천이 380곳도 넘어요.',
          '어떤 온천은 아주 뜨거워요. 부곡 온천은 78도나 돼서 달걀이 익을 정도래요. 그래서 아무 데나 그냥 들어가면 안 돼요.',
          '몸에 좋은 온천물은 우리 몸의 온도인 체온보다 조금 따뜻한 정도예요. 42도보다 뜨거우면 몸이 놀라서 오히려 안 좋아요.',
          '물속에 있는 시간도 20분을 넘기지 않아요. 들어갈 때는 심장에서 먼 발부터 천천히 담그고, 나오면 물기를 빨리 닦아요. 그래야 감기에 걸리지 않아요.',
          '겨울 방학에 가족과 온천에 가면 어떨까요? 따뜻한 물에 몸을 담그고 창밖의 눈을 보면 아주 특별한 기분이 들 거예요.'
        ],
        why: '땅속 깊은 곳은 아주 뜨거워요. 그 열이 땅속의 물을 데우고, 데워진 물이 틈을 타고 땅 위로 올라와요. 그래서 온천은 겨울에도 김이 나고 따뜻해요.',
        ox: { a: false, q: '온천물은 뜨거울수록 몸에 좋아요.', exp: '42도보다 뜨거운 물은 몸의 혈관을 오므라들게 해요. 체온보다 조금 따뜻한 정도가 좋아요.' },
        quiz: {
          content: {
            q: '몸에 좋은 온천물의 온도는 어느 정도일까요?',
            options: ['몸의 체온보다 조금 따뜻한 정도', '끓는 물처럼 아주 뜨거운 정도', '얼음처럼 차가운 정도'],
            answer: 0,
            explain: '체온보다 조금 따뜻한 정도가 심장에 무리를 주지 않고 좋아요.'
          },
          word: {
            term: '체온',
            q: '우리 몸의 따뜻한 정도를 무엇이라고 할까요?',
            options: ['기온', '체온', '수온'],
            answer: 1,
            explain: '체온은 우리 몸의 따뜻한 정도예요. 기온은 공기의, 수온은 물의 따뜻한 정도를 말해요.'
          }
        }
      },
      {
        id: 'i51a6',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170530',
        age: 6,
        field: 'sport',
        source: '어린이동아',
        date: '12월 11일',
        chars: '375자',
        title: '축구장에 인형이 우수수! 어려운 아이들 선물이 됐어요',
        dek: '스페인 축구 팬들이 경기장에 인형을 던졌어요. 모인 인형은 어려운 아이들에게 갔어요.',
        words: ['관중', '구단', '선물'],
        keys: ['축구', '경기장', '인형', '관중', '선물', '스페인', '팬', '크리스마스', '나눔'],
        tags: ['낱말 관중'],
        illo: 'football',
        illoCap: '그림 · 경기장으로 인형이 날아가는 모습',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/State_Farm_teddy_bears_piled_up_and_ready_to_pass_out_to_children_in_Lahaina.jpg/960px-State_Farm_teddy_bears_piled_up_and_ready_to_pass_out_to_children_in_Lahaina.jpg',
          w: 960, h: 1280,
          alt: '아이들에게 나눠 줄 곰 인형이 수북이 쌓인 모습',
          cap: '사진 · 아이들에게 나눠 줄 곰 인형을 모아 둔 모습 · State Farm · Wikimedia Commons'
        },
        body: [
          '축구 경기장에 인형이 우수수 쏟아졌어요. 지난 9일 스페인 세비야에서 열린 큰 축구 경기에서였어요.',
          '전반전이 끝나자 관중석에 있던 팬들이 하나둘 인형을 경기장 안으로 던졌어요. 곰 인형도, 토끼 인형도, 갖가지 인형이 하늘을 날았어요.',
          '이건 스페인의 축구팀 레알 베티스가 해마다 크리스마스 무렵 여는 특별한 행사예요. 2018년에 시작했어요.',
          '팬들이 던진 인형은 구단이 모두 모아요. 그리고 형편이 어려운 아이들에게 크리스마스 선물로 나눠 줘요.',
          '지난해에는 인형이 2만 5천 개도 넘게 모였어요. 이 인형들은 스페인 아이들뿐 아니라 아프리카 나라의 아이들에게도 갔어요.',
          '인형 하나가 누군가의 크리스마스를 반짝이게 해요. 축구를 좋아하는 마음이 선물이 되어 멀리까지 날아간 거예요.'
        ],
        why: '좋아하는 것을 함께 모으면 큰 힘이 돼요. 한 사람이 인형 하나씩만 가져와도 수만 개가 모여요. 그래서 작은 마음도 모이면 누군가에게 큰 선물이 돼요.',
        ox: { a: true, q: '스페인 축구 팬들이 던진 인형은 어려운 아이들에게 선물로 전해져요.', exp: '레알 베티스가 인형을 모아 형편이 어려운 아이들에게 크리스마스 선물로 나눠 줘요.' },
        quiz: {
          content: {
            q: '스페인 축구 팬들이 경기장에 던진 것은 무엇일까요?',
            options: ['책', '인형', '축구공'],
            answer: 1,
            explain: '팬들이 전반전이 끝난 뒤 인형을 경기장으로 던졌어요. 그 인형은 어려운 아이들의 선물이 됐어요.'
          },
          word: {
            term: '관중',
            q: '경기나 공연을 보러 온 사람들을 무엇이라고 할까요?',
            options: ['관중', '선수', '심판'],
            answer: 0,
            explain: '관중은 운동 경기나 공연을 보러 온 사람들이에요. 인형을 던진 사람들도 관중이에요.'
          }
        }
      },
      {
        id: 'i51a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170529',
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 11일',
        chars: '478자',
        title: '웃음이 빵! 웃긴 야생동물 사진전이 열렸어요',
        dek: '부엉이 머리 위에 다람쥐가 뛰어올랐어요. 올해 가장 웃긴 동물 사진들이에요.',
        words: ['야생 동물', '표정', '멸종 위기'],
        keys: ['동물', '사진', '부엉이', '다람쥐', '웃음', '사진작가', '야생 동물', '표정', '멸종 위기'],
        tags: ['낱말 표정'],
        illo: 'scorpion',
        illoCap: '그림 · 나뭇가지에 앉아 눈을 동그랗게 뜬 부엉이',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Baby_Great_Horned_Owl_%2814899976489%29.jpg/960px-Baby_Great_Horned_Owl_%2814899976489%29.jpg',
          w: 960, h: 796,
          alt: '나뭇가지에 앉아 눈을 크게 뜨고 있는 어린 부엉이',
          cap: '사진 · 눈을 동그랗게 뜬 어린 부엉이 · Wikimedia Commons (Public domain)'
        },
        body: [
          '사진 속 부엉이가 눈을 동그랗게 뜨고 있어요. “나한테 왜 그래?” 하고 말하는 것 같아요.',
          '이 사진은 올해 ‘웃긴 야생동물 사진전’에서 1등을 했어요. 사진을 찍은 케빈 로먼은 나뭇가지에 앉은 어린 부엉이를 찍고 있었어요.',
          '그때 다람쥐가 뛰어올라 부엉이 머리 위에 딱 내려앉았어요. 두 동물은 함께 바닥으로 떨어졌고, 다람쥐는 부엉이를 세 번이나 나무에서 떨어뜨렸대요.',
          '이 사진전은 웃긴 동물 사진으로 사람들을 웃게 하고, 위기에 처한 동물에게도 관심을 모으려고 2015년에 시작했어요. 올해는 세계 112개 나라에서 사진 1만 점이 넘게 왔어요.',
          '화난 것처럼 보이는 작은 새 사진, 나무에 부딪힌 원숭이 사진, 공중에서 팔다리를 쭉 뻗은 개구리 사진도 상을 받았어요.',
          '부엉이의 눈은 얼굴 앞쪽에 있어서 먹이까지의 거리를 잘 알 수 있어요. 대신 눈을 거의 움직이지 못해서 고개를 270도까지 돌린대요. 오늘은 우리 집 동물 사진에 재미있는 제목을 붙여 볼까요?'
        ],
        why: '동물의 재미있는 순간은 아주 짧게 지나가요. 그래서 사진작가는 오래 기다리고 가만히 지켜봐요. 그렇게 찍은 사진 한 장이 사람들을 웃게 하고, 동물을 아끼는 마음도 키워 줘요.',
        ox: { a: true, q: '웃긴 야생동물 사진전은 멸종 위기에 처한 동물에게 관심을 모으려고 시작됐어요.', exp: '2015년에 웃음과 함께 멸종 위기 동물을 알리려고 시작했어요. 올해는 112개 나라에서 사진 1만 점이 넘게 왔어요.' },
        quiz: {
          content: {
            q: '올해 웃긴 야생동물 사진전에서 1등을 한 사진은 어떤 사진일까요?',
            options: ['물속에서 헤엄치는 거북 사진', '부엉이 머리 위에 다람쥐가 내려앉은 사진', '눈 내리는 숲 사진'],
            answer: 1,
            explain: '다람쥐가 부엉이 머리 위로 뛰어올라 함께 떨어진 순간을 찍은 ‘나한테 왜 그래?’가 1등을 했어요.'
          },
          word: {
            term: '표정',
            q: '기쁨이나 놀람 같은 마음이 얼굴에 나타난 모습을 무엇이라고 할까요?',
            options: ['표정', '목소리', '걸음'],
            answer: 0,
            explain: '표정은 마음이 얼굴에 나타난 모습이에요. 부엉이의 놀란 표정이 사진을 더 재미있게 해요.'
          }
        }
      }
    ],
    briefs: [
      { emoji: '🎄', text: '12월 19일부터 27일까지 한강에서 ‘한강페스티벌-겨울’이 열려요' },
      { emoji: '⛄', text: '양재천 ‘겨울 눈놀이터’가 12월 12일에 문을 열었어요' },
      { emoji: '🌺', text: '제주에는 겨울인데도 붉은 동백꽃이 활짝 피었어요' }
    ],
    credits: [
      { id: 'i51a1', author: 'NASA/JPL-Caltech/S. Stolovy (Spitzer Science Center/Caltech)', lic: 'Public domain', file: 'Milky Way IR Spitzer.jpg' },
      { id: 'i51a2', author: 'H. Zell', lic: 'CC BY-SA 3.0', file: 'Xenophora pallidula 01.jpg' },
      { id: 'i51a3', author: 'Alexander-93', lic: 'CC BY-SA 4.0', file: 'Hyundai Nexo Genf 2018.jpg' },
      { id: 'i51a4', author: 'jacme31', lic: 'CC BY-SA 2.0', file: 'Flying Northern Gannet.jpg' },
      { id: 'i51a5', author: 'Markmark28', lic: 'CC BY-SA 3.0', file: 'Tsurunoyu onsen rotenburo.JPG' },
      { id: 'i51a6', author: 'State Farm', lic: 'CC BY 2.0', file: 'State Farm teddy bears piled up and ready to pass out to children in Lahaina.jpg' },
      { id: 'i51a7', author: 'Wikimedia Commons (Public domain)', lic: 'Public domain', file: 'Baby Great Horned Owl (14899976489).jpg' }
    ]
  },
  {
    iso: '2026-12-08',
    paper: '오늘의 신문',
    date: '2026년 12월 8일 화요일',
    issue: '제 2026-342호',
    weather: { icon: '🌧', text: '비 7°/9°', dust: '좋음' },
    greeting: '“화요일 아침, 오늘은 달걀 속 비밀부터 펼쳐 볼까요?”',
    counts: '오늘 7편',
    articles: [
      {
        id: 'a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170482',
        lead: true,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 4일',
        chars: '290자',
        minutes: 4,
        title: '달걀은 왜 밖에서는 안 깨지고, 병아리는 깨고 나올까?',
        dek: '어미 닭이 앉아도 꼭꼭 버티는 달걀 껍데기. 그런데 알 속 병아리는 톡톡 깨고 나와요.',
        words: ['껍데기', '부리', '난치'],
        keys: ['달걀', '병아리', '껍데기', '부리', '과학', '실험', '네이처'],
        tags: ['1면 머리기사'],
        illo: 'books',
        illoCap: '그림 · 금이 간 달걀 속에서 병아리가 나오는 모습',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Brown_egg_hatching.jpg/960px-Brown_egg_hatching.jpg',
          w: 960, h: 644,
          alt: '달걀판에 담긴 달걀 하나에 금이 가 있는 모습',
          cap: '사진 · 안쪽에서 금이 간 달걀 · Wikimedia Commons'
        },
        body: [
          '어미 닭이 달걀 위에 꼭 앉아요. 그런데 달걀은 눌려도 잘 깨지지 않아요.',
          '그런데 알 속에 있던 병아리는 단단한 껍데기를 톡톡 쪼개고 나와요. 어떻게 그럴까요?',
          '미국 프린스턴대와 펜실베이니아대 과학자들이 이 비밀을 찾았어요. 연구 결과는 세계적인 과학 잡지 ‘네이처’에 실렸어요.',
          '달걀은 밖에서 깰 때보다 안에서 깰 때 힘이 10분의 1밖에 들지 않아요. 둥근 모양이 밖에서 오는 힘을 사방으로 나눠 주기 때문이에요.',
          '또 껍데기 안쪽에는 얇은 막이 있어요. 이 막은 밖에서 누르면 쭉 늘어나 힘을 받아 내지만, 병아리의 뾰족한 부리에는 잘 찢어져요.',
          '오늘은 어른과 함께 달걀을 손바닥에 쥐고 살살 눌러 봐요. 손바닥으로는 좀처럼 깨지지 않아요. 그런데 그릇 가장자리에 톡 부딪히면 쉽게 깨져요.'
        ],
        why: '달걀은 둥글어서 밖에서 오는 힘을 사방으로 나눠요. 그래서 밖에서는 튼튼하고, 안에서 부리가 톡 치면 약해요. 과학자들은 이 비밀을 닮은 안전한 유리를 만들 거예요.',

        ox: { a: true, q: '달걀은 안쪽에서 깨는 힘이 밖에서 깨는 힘보다 10분의 1밖에 안 들어요.', exp: '달걀은 둥글어서 밖에서 오는 힘을 사방으로 나눠요. 그래서 병아리가 부리로 톡 치면 쉽게 깨져요.' },
        quiz: {
          content: {
            q: '달걀을 깰 때 힘이 더 적게 드는 쪽은 어디일까요?',
            options: ['밖에서 깰 때', '안에서 깰 때', '둘 다 똑같아요'],
            answer: 1,
            explain: '달걀은 안에서 깰 때 드는 힘이 밖에서 깰 때의 10분의 1밖에 안 돼요.'
          },
          word: {
            term: '난치',
            q: '새끼 새가 알을 쪼아 깨는 부리 끝의 단단한 돌기를 무엇이라고 할까요?',
            options: ['난치', '깃털', '발톱'],
            answer: 0,
            explain: '난치는 알을 깨는 부리 끝의 단단한 돌기예요. 알에서 나오면 저절로 사라져요.'
          }
        }
      },
      {
        id: 'a2',
        url: 'https://www.bbc.co.uk/newsround/articles/cmg46ez3n03do',
        age: 6,
        field: 'sci',
        source: 'BBC 뉴스라운드',
        date: '12월 3일',
        chars: '236자',
        minutes: 3,
        title: '별 20억 개를 담은 3D 지도가 나왔어요',
        dek: '유럽우주국의 우주 망원경 ‘가이아’가 우리 은하의 가장 자세한 지도를 공개했어요.',
        words: ['우주 망원경', '은하', '블랙홀'],
        keys: ['별', '은하', '우주', '망원경', '가이아', '블랙홀', '행성', '지도'],
        tags: ['낱말 은하'],
        illo: 'rocket',
        illoCap: '그림 · 별이 가득한 우리 은하의 하늘',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Gaia_Visible_Light_All_Sky_%28AllSky-18_Optical330-1100nm-Gaia-DR3-StarMap%29.jpg/960px-Gaia_Visible_Light_All_Sky_%28AllSky-18_Optical330-1100nm-Gaia-DR3-StarMap%29.jpg',
          w: 960, h: 480,
          alt: '가이아가 관측한 온하늘 지도. 별들이 띠를 이루고 있다',
          cap: '사진 · 가이아가 그린 온하늘 별 지도 · ESA/Gaia/DPAC · Wikimedia Commons'
        },
        body: [
          '밤하늘의 별을 하나하나 세어 본 적 있나요? 별은 정말 셀 수 없이 많아요.',
          '유럽우주국의 우주 망원경 ‘가이아’가 11년 동안 별을 살펴보고 아주 큰 지도를 만들었어요.',
          '가이아는 별 20억 개쯤의 자리와 움직임을 쟀어요. 모은 관측 기록만 1조 5천억 번이 넘어요.',
          '이번에 공개한 것은 가이아가 모은 자료의 절반이에요. 그런데도 우리 은하에서 가장 자세한 지도래요.',
          '지도에는 새로 알게 된 행성 후보 수천 개가 담겼어요. 두 개의 해를 가진 행성도 있고, 잠자는 블랙홀 23개도 찾았어요.',
          '과학자들은 이 지도로 우리 은하가 어떻게 만들어졌는지 하나씩 알아갈 거예요.'
        ],
        why: '가이아는 아주 먼 별빛을 오래오래 쟀어요. 별이 조금씩 움직인 것을 모으면 입체 지도가 돼요.',

        ox: { a: true, q: '우주 망원경 ‘가이아’가 별 20억 개를 재서 우리 은하의 3D 지도를 만들었어요.', exp: '가이아는 11년 동안 별의 자리와 움직임을 쟀어요. 그래서 우리 은하에서 가장 자세한 지도가 됐어요.' },
        quiz: {
          content: {
            q: '가이아라는 우주 망원경이 만든 것은 무엇일까요?',
            options: ['우리 은하의 3D 지도', '달 위의 지도', '바다 속 지도'],
            answer: 0,
            explain: '가이아는 별 20억 개의 자리와 움직임을 재서 우리 은하의 3D 지도를 만들었어요.'
          },
          word: {
            q: '수많은 별이 모여 있는 커다란 별의 모음을 무엇이라고 할까요?',
            options: ['작은 별', '달', '은하'],
            answer: 2,
            explain: '은하는 수많은 별이 모인 커다란 별의 모음이에요. 우리는 ‘우리 은하’에 살아요.'
          }
        }
      },
      {
        id: 'a3',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170496',
        age: 6,
        field: 'eco',
        source: '어린이동아',
        date: '12월 7일',
        chars: '260자',
        minutes: 3,
        title: 'AI가 다 만든 노래에는 돈을 안 나눠 줘요',
        dek: '유튜브가 사람이 만든 음악을 지켜 주는 새 규칙을 알렸어요.',
        words: ['구독료', '보상', '인공지능'],
        keys: ['유튜브', '음악', '노래', '돈', '구독', '인공지능', 'AI', '보상'],
        tags: ['낱말 보상'],
        illo: 'market',
        illoCap: '그림 · 피아노 건반과 흘러나오는 음악',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Keys-piano-sh.jpg/960px-Keys-piano-sh.jpg',
          w: 960, h: 640,
          alt: '가까이에서 찍은 피아노의 검은 건반과 흰 건반',
          cap: '사진 · 피아노 건반 · Wikimedia Commons'
        },
        body: [
          '좋아하는 노래를 유튜브에서 들어 본 적 있나요? 유료로 듣는 사람이 내는 돈 중 일부는 노래를 만든 사람에게 가요.',
          '그런데 유튜브가 ‘AI가 처음부터 끝까지 다 만든 음악’에는 이 돈을 나눠 주지 않기로 했어요.',
          '4일(현지시간), 유튜브가 공식 블로그에서 이렇게 알렸어요. 사람이 만든 음악에 정당한 보상을 주려는 거예요.',
          'AI는 짧은 시간에 노래를 아주 많이 만들 수 있어요. 그런 노래까지 돈을 받으면 사람이 만든 노래가 설 자리가 줄어들 수 있어요.',
          '그래서 유튜브는 앞으로 AI 음악에는 구독료를 나눠 주지 않아요.',
          '‘보상’은 애써 만든 것에 맞는 값을 주는 거예요. 우리가 정성껏 그린 그림을 칭찬받는 것과 비슷해요.'
        ],
        why: '사람이 만든 노래에는 만든 사람의 시간과 마음이 들어 있어요. 그래서 그 값을 제대로 주려고 규칙을 만든 거예요.',

        ox: { a: false, q: '유튜브는 AI가 처음부터 끝까지 만든 음악에도 구독료를 나눠 줘요.', exp: '유튜브는 사람이 만든 음악을 지켜 주려고 AI가 다 만든 음악에는 구독료를 나눠 주지 않기로 했어요.' },
        quiz: {
          content: {
            q: '유튜브가 돈을 나눠 주지 않기로 한 음악은 무엇일까요?',
            options: ['사람이 부른 노래', 'AI가 다 만든 음악', '어린이 동요'],
            answer: 1,
            explain: 'AI가 100% 만든 음악에는 구독료를 나눠 주지 않기로 했어요. 사람이 만든 음악에 보상을 주려는 거예요.'
          },
          word: {
            q: '‘보상’은 무엇을 뜻할까요?',
            options: ['벌을 주는 것', '값을 깎는 것', '애쓴 만큼 값을 주는 것'],
            answer: 2,
            explain: '보상은 애써 만든 것에 맞는 값을 주는 것이에요. 노래를 만든 사람에게 그 값을 주는 거예요.'
          }
        }
      },
      {
        id: 'a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170478',
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 4일',
        chars: '264자',
        minutes: 3,
        title: '까만 얼굴에 하얀 곱슬털, 아기 양이 태어났어요',
        dek: '2027년 양의 해를 앞두고 에버랜드에 ‘세상에서 가장 귀여운 양’ 아기가 왔어요.',
        words: ['공모', '온순하다', '곱슬털'],
        keys: ['양', '흑비양', '발레 블랙노즈', '에버랜드', '동물원', '아기', '양의 해'],
        tags: ['낱말 온순하다'],
        illo: 'sloth',
        illoCap: '그림 · 눈밭에 서 있는 까만 얼굴의 아기 양',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Lamm_Walliser_Schwarznasenschaf.JPG/960px-Lamm_Walliser_Schwarznasenschaf.JPG',
          w: 960, h: 720,
          alt: '눈밭에 서서 카메라를 바라보는 까만 얼굴의 아기 흑비양',
          cap: '사진 · 까만 얼굴과 하얀 곱슬털을 가진 발레 블랙노즈 아기 양 · Wikimedia Commons'
        },
        body: [
          '새하얀 곱슬머리에 까만 얼굴, 쫑긋 솟은 귀! 인형처럼 생긴 이 동물은 ‘흑비양’이에요.',
          '2027년 양의 해를 앞두고, 경기 용인시 에버랜드에서 수컷 아기 흑비양이 태어났어요.',
          '아빠 ‘구름’과 엄마 ‘별’ 사이에서 태어난 아기예요. 엄마 젖을 먹으며 건강하게 자라고 있어요.',
          '흑비양의 진짜 이름은 ‘발레 블랙노즈’예요. 스위스 발레 지방에서 사는, 코가 까만 양이라는 뜻이에요.',
          '코와 눈 주위, 귀와 다리 끝은 까맣고 몸은 하얀 곱슬털로 덮여 있어요. 성격이 온순하고 사람을 잘 따라요.',
          '아기 양은 7일부터 프렌들리랜치에서 우리를 만나요. 아직 이름이 없어서 에버랜드가 이름을 공모하고 있어요. 어떤 이름이 좋을까요?'
        ],
        why: '흑비양은 스위스 알프스의 험한 산에서도 사는 튼튼한 양이에요. 곱슬곱슬한 털이 두껍게 자라 추위를 막아 줘요.',

        ox: { a: true, q: '에버랜드에 태어난 아기 흑비양의 진짜 이름은 ‘발레 블랙노즈’예요.', exp: '발레 블랙노즈는 스위스 발레 지방에서 사는, 코가 까만 양이라는 뜻이에요.' },
        quiz: {
          content: {
            q: '아기 흑비양이 태어난 곳은 어디일까요?',
            options: ['경기 용인 에버랜드', '서울대공원', '스위스 농장'],
            answer: 0,
            explain: '경기 용인시 에버랜드에서 아빠 구름과 엄마 별 사이에 수컷 아기 흑비양이 태어났어요.'
          },
          word: {
            q: '‘온순하다’는 어떤 뜻일까요?',
            options: ['빠르게 잘 뛴다', '성질이 차분하고 부드럽다', '소리를 크게 낸다'],
            answer: 1,
            explain: '온순하다는 성질이 차분하고 부드럽다는 뜻이에요. 흑비양은 사람을 잘 따라요.'
          }
        }
      },
      {
        id: 'a5',
        url: 'https://www.bbc.co.uk/newsround/articles/c9ly4m1xyl1zo',
        age: 6,
        field: 'world',
        source: 'BBC 뉴스라운드',
        date: '12월 4일',
        chars: '258자',
        minutes: 3,
        title: '반짝이는 순록 먹이, 마당에 뿌리면 안 돼요',
        dek: '크리스마스에 뿌리는 순록 먹이에 반짝이가 들면 동물들이 아플 수 있어요.',
        words: ['글리터', '야생 동물', '오트밀'],
        keys: ['순록', '산타', '크리스마스', '동물', '고슴도치', '먹이', '야생 동물'],
        tags: ['낱말 야생 동물'],
        illo: 'santa',
        illoCap: '그림 · 눈밭을 달리는 순록',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Reindeer_Ljungris_October_2014_02.jpg/960px-Reindeer_Ljungris_October_2014_02.jpg',
          w: 960, h: 641,
          alt: '눈이 내린 들판을 나란히 달리는 순록 두 마리',
          cap: '사진 · 눈밭을 달리는 순록 · Wikimedia Commons'
        },
        body: [
          '크리스마스 이브에 마당에 ‘순록 먹이’를 뿌리는 집이 있어요. 산타의 순록에게 주는 선물이지요.',
          '그런데 요즘 영국 동물 보호 단체가 “뿌리기 전에 무엇이 들었는지 꼭 보세요”라고 알려요.',
          '가게에서 파는 순록 먹이에는 반짝이는 글리터나 은박 조각이 들어 있기도 해요. 예뻐 보이지만 동물이 먹으면 배가 아파요.',
          '고슴도치와 새, 여우가 그 먹이를 먹을 수 있어요. 작은 플라스틱은 땅에 남아 오래오래 아프게 해요.',
          '영국의 고슴도치는 3천만 마리에서 100만 마리 아래로 줄었어요. 그래서 더 조심해야 해요.',
          '새 모이와 오트밀 조금, 말린 크랜베리를 섞으면 동물에게 좋아요. 무엇을 뿌릴지 어른과 함께 꼭 확인해요.'
        ],
        why: '동물은 무엇이 몸에 좋은지 잘 몰라요. 그래서 우리가 뿌리는 것을 잘 골라야 해요. 반짝이는 것은 먹는 것이 아니에요!',

        ox: { a: false, q: '순록 먹이에 반짝이는 글리터를 넣으면 동물에게 좋아요.', exp: '글리터와 은박은 동물의 배를 아프게 해요. 새 모이와 오트밀 조금이 동물에게 좋아요.' },
        quiz: {
          content: {
            q: '순록 먹이에 들어가면 안 되는 것은 무엇일까요?',
            options: ['새 모이', '오트밀', '반짝이 글리터'],
            answer: 2,
            explain: '글리터·은박·플라스틱은 동물의 배를 아프게 해요. 새 모이와 오트밀 조금은 괜찮아요.'
          },
          word: {
            q: '사람의 손길 없이 자연에서 사는 동물을 무엇이라고 할까요?',
            options: ['야생 동물', '반려동물', '농장 동물'],
            answer: 0,
            explain: '야생 동물은 사람의 손길 없이 자연에서 사는 동물이에요. 고슴도치와 여우도 야생 동물이에요.'
          }
        }
      },
      {
        id: 'a6',
        url: 'https://www.donga.com/news/Sports/article/all/20261207/135151998/2',
        age: 6,
        field: 'sport',
        source: '동아일보',
        date: '12월 7일',
        chars: '259자',
        minutes: 3,
        title: '6분 차이 쌍둥이 자매가 1등과 2등을 했어요',
        dek: '김유성·김유재 자매가 회장배 피겨 대회에서 금메달과 은메달을 나란히 땄어요.',
        words: ['트리플 악셀', '합계', '시상대'],
        keys: ['피겨', '스케이트', '쌍둥이', '금메달', '빙판', '점프', '대회'],
        tags: ['낱말 시상대'],
        illo: 'skate',
        illoCap: '그림 · 빙판 위에서 점프하는 피겨 선수',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Figure_skating_-_national_competition.jpg',
          w: 566, h: 570,
          alt: '하얀 드레스를 입고 한 발로 빙판을 지나며 연기하는 피겨스케이팅 선수',
          cap: '사진 · 빙판에서 연기하는 피겨스케이팅 선수 · Wikimedia Commons'
        },
        body: [
          '빙판 위에서 두 소녀가 환하게 웃었어요. 금메달과 은메달을 나란히 목에 걸었거든요.',
          '6일, 서울 목동아이스링크에서 피겨스케이팅 회장배 랭킹대회가 열렸어요.',
          '김유성·김유재 자매가 1등과 2등을 했어요. 두 사람은 6분 차이로 태어난 쌍둥이로, 언니는 김유재, 동생은 김유성이에요.',
          '둘 다 첫 점프로 ‘트리플 악셀’을 멋지게 뛰었어요. 공중에서 세 바퀴 반을 도는 아주 어려운 점프예요.',
          '동생 김유성은 218.77점, 언니 김유재는 211.61점을 받았어요. 두 사람은 내년 4대륙선수권대회에 함께 나가요.',
          '“언니와 함께 시상대에 오르고 싶어요.” 김유성의 말처럼, 함께여서 더 기쁜 날이었어요.'
        ],
        why: '트리플 악셀은 앞으로 나아가며 뛰는 점프예요. 공중에서 세 바퀴 반을 도는 동안 몸의 중심을 잡기 어려워서 아주 어려운 기술이에요.',

        ox: { a: true, q: '피겨 자매 김유성·김유재는 6분 차이로 태어났어요.', exp: '6분 차이로 태어난 쌍둥이 자매가 회장배 대회에서 금메달과 은메달을 나란히 땄어요.' },
        quiz: {
          content: {
            q: '두 자매가 이번 대회에서 받은 메달은 무엇일까요?',
            options: ['은메달과 동메달', '금메달 두 개', '금메달과 은메달'],
            answer: 2,
            explain: '동생 김유성은 금메달, 언니 김유재는 은메달을 땄어요. 두 사람은 1등과 2등을 나란히 했어요.'
          },
          word: {
            q: '‘시상대’는 무엇일까요?',
            options: ['연습하는 운동장', '상을 받은 사람이 올라가 서는 단', '관중이 앉는 자리'],
            answer: 1,
            explain: '시상대는 상을 받은 사람이 올라가 서는 단이에요. 1등이 가장 높은 곳에 서요.'
          }
        }
      },
      {
        id: 'a7',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170487',
        age: 6,
        field: 'think',
        source: '어린이동아',
        date: '12월 4일',
        chars: '275자',
        minutes: 4,
        title: '1만 년 전 늑대가 돌아왔어요. 그래도 될까요?',
        dek: '미국 회사가 다이어울프를 닮은 새끼 늑대 두 마리를 공개했어요.',
        words: ['멸종', '유전자', '화석'],
        keys: ['늑대', '다이어울프', '멸종', '화석', '유전자', '동물', '과학'],
        tags: ['낱말 멸종'],
        illo: 'dino',
        illoCap: '그림 · 눈처럼 하얀 털을 가진 늑대',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Canis_lupus_arctos_PO.jpg/960px-Canis_lupus_arctos_PO.jpg',
          w: 960, h: 640,
          alt: '바위 위에 누워 카메라를 바라보는 하얀 털의 늑대',
          cap: '사진 · 눈처럼 하얀 털을 가진 늑대 · Wikimedia Commons'
        },
        body: [
          '눈처럼 하얀 털에 뾰족한 귀. 새끼 늑대 ‘베어’와 ‘고스트’가 세상에 나왔어요.',
          '두 늑대는 1만 2천 년 전에 사라진 ‘다이어울프’를 닮았어요. 미국 회사 콜로설이 유전자를 고쳐 태어나게 했어요.',
          '다이어울프는 빙하기에 살던 무서운 사냥꾼이었어요. 먹이가 사라지면서 함께 사라졌지요.',
          '과학자들은 다이어울프 화석의 DNA를 살펴보고, 회색늑대의 유전자를 조금 바꿔 다이어울프의 모습을 넣었어요.',
          '그런데 모두가 기뻐하는 건 아니에요. “이건 다이어울프가 아니라 다이어울프처럼 만든 회색늑대예요”라고 말하는 과학자도 있어요.',
          '멸종한 동물을 다시 살리는 일, 어떻게 생각하나요? 지금 우리가 지켜야 할 동물부터 살펴보는 것도 좋겠어요.'
        ],
        why: '지구는 지금도 변해요. 옛날 동물이 살던 숲과 지금의 숲은 달라서, 되살아난 동물이 잘 살 수 있을지 더 살펴봐야 해요.',

        ox: { a: true, q: '다이어울프는 1만 2천 년 전에 지구에서 사라졌어요.', exp: '빙하기에 살던 다이어울프는 먹이가 사라지면서 함께 사라졌어요. 그래서 지금은 볼 수 없어요.' },
        quiz: {
          content: {
            q: '미국 회사 콜로설이 만든 새끼 늑대의 이름은 무엇일까요?',
            options: ['구름과 별', '베어와 고스트', '제우스와 페페'],
            answer: 1,
            explain: '다이어울프를 닮게 태어난 새끼 늑대의 이름은 베어와 고스트예요.'
          },
          word: {
            q: '‘멸종’은 무엇을 뜻할까요?',
            options: ['새로 태어나는 것', '겨울잠을 자는 것', '지구에서 완전히 사라지는 것'],
            answer: 2,
            explain: '멸종은 그 생물이 지구에서 완전히 사라지는 것이에요. 다이어울프도 멸종했어요.'
          }
        }
      }
    ],
    briefs: [
      { emoji: '☄️', text: '12월 14일 밤, 쌍둥이자리 유성우가 가장 많이 쏟아져요' },
      { emoji: '🤖', text: '올해의 영어 단어는 AI가 만든 가짜 소식, ‘슬로파간다’' },
      { emoji: '🌳', text: '아마존 숲에서 사람이 지른 불이 지난해보다 45% 늘었어요' }
    ],
    credits: [
      { id: 'a1', author: 'Linsenhejhej', lic: 'CC BY-SA 3.0', file: 'Brown egg hatching.jpg' },
      { id: 'a2', author: 'ESA/Gaia/DPAC (A. Moitinho)', lic: 'CC BY 4.0', file: 'Gaia Visible Light All Sky (AllSky-18 Optical330-1100nm-Gaia-DR3-StarMap).jpg' },
      { id: 'a3', author: 'Maciej Korsan', lic: 'CC0', file: 'Keys-piano-sh.jpg' },
      { id: 'a4', author: '4028mdk09', lic: 'CC BY-SA 3.0', file: 'Lamm Walliser Schwarznasenschaf.JPG' },
      { id: 'a5', author: 'Arild Vågen', lic: 'CC BY-SA 4.0', file: 'Reindeer Ljungris October 2014 02.jpg' },
      { id: 'a6', author: 'Summer.rhyne', lic: 'CC0', file: 'Figure skating - national competition.jpg' },
      { id: 'a7', author: 'Cephas', lic: 'CC BY-SA 3.0', file: 'Canis lupus arctos PO.jpg' }
    ]
  },
  {
    iso: '2026-12-07',
    paper: '오늘의 신문',
    date: '2026년 12월 7일 월요일',
    issue: '제 2026-341호',
    weather: { icon: '🌧', text: '비 10°/12°', dust: '좋음' },
    greeting: '“비 오는 월요일, 오늘은 티라노사우루스 이야기부터 펼쳐 볼까요?”',
    counts: '오늘 7편',
    articles: [
      {
        id: 'h341a1',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170436',
        lead: true,
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 1일',
        chars: '393자',
        minutes: 3,
        title: '티라노사우루스는 왜 인기가 제일 많을까?',
        dek: '공룡이 인기 많은 비밀은 몸집도, 먹이도 아니고 ‘영화에 나왔는지’였어요.',
        words: ['초식 공룡', '육식 공룡', '멸종 위기'],
        keys: ['공룡', '티라노사우루스', '트리케라톱스', '영화', '쥬라기', '화석', '박물관'],
        tags: ['1면 머리기사'],
        illo: 'dino',
        illoCap: '그림 · 영화에 나온 공룡을 사람들이 7배 더 찾아봤어요',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Tyrannosaurus_Rex_skeleton_is_on_display_in_the_Dinosaurs_hall_at_the_Smithsonian%27s_National_Museum_of_Natural_History_in_Washington%2C_D.C..jpg/960px-Tyrannosaurus_Rex_skeleton_is_on_display_in_the_Dinosaurs_hall_at_the_Smithsonian%27s_National_Museum_of_Natural_History_in_Washington%2C_D.C..jpg',
          w: 960, h: 638,
          alt: '박물관 천장 아래 높이 세워진 티라노사우루스 뼈대',
          cap: '사진 · 미국 스미스소니언 박물관의 티라노사우루스 뼈대 · Wikimedia Commons'
        },
        body: [
          '티라노사우루스, 트리케라톱스…. 이름만 들어도 아는 멋진 공룡이 많지요? 그런데 어떤 공룡은 모두가 잘 알고, 어떤 공룡은 잘 모를까요?',
          '과학자들이 10년 동안 인터넷 백과사전을 살펴봤어요. 사람들이 323가지 공룡을 얼마나 많이 찾아봤는지 하나하나 세어 보았답니다.',
          '깜짝 놀랄 결과가 나왔어요! 공룡이 얼마나 큰지, 고기를 먹는지 풀을 먹는지는 크게 상관이 없었어요.',
          '영화에 나온 공룡은 영화에 안 나온 공룡보다 7배나 더 많이 찾아봤대요. 티라노사우루스는 하루에 약 5천 번이나 사람들이 찾아봤어요.',
          '재미있는 이야기를 통해 만나면, 그 공룡은 우리 마음속에 오래오래 남아요.',
          '과학자들은 작고 눈에 잘 안 띄는 동물들도 재미있는 이야기로 많이 알려 주면, 우리가 더 아끼고 지켜 줄 수 있을 거라고 말했답니다.'
        ],
        why: '크고 무서운 공룡만 인기 있는 줄 알았는데, 사실은 영화나 책에서 재미있는 이야기로 자주 만나서 더 친해진 거예요!',
        quiz: {
          content: {
            q: '사람들이 어떤 공룡을 7배나 더 많이 찾아봤나요?',
            options: ['목이 제일 긴 공룡', '하늘을 나는 공룡', '영화에 나온 공룡'],
            answer: 2,
            explain: '몸집이나 먹이가 같아도, 영화에 나온 공룡을 사람들이 7배나 더 많이 찾아봤어요.'
          },
          word: {
            term: '초식 공룡',
            q: '‘초식 공룡’은 주로 무엇을 먹나요?',
            options: ['고기', '풀과 나뭇잎', '물고기'],
            answer: 1,
            explain: '초식 공룡은 풀이나 나뭇잎을 냠냠 먹어요. 트리케라톱스가 초식 공룡이에요.'
          }
        }
      },
      {
        id: 'h341a2',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170488',
        age: 6,
        field: 'sci',
        source: '어린이동아',
        date: '12월 7일',
        chars: '323자',
        minutes: 3,
        title: '우리 카메라가 우주에서 오로라를 찍었어요!',
        dek: '누리호를 타고 올라간 한국 카메라가 지구를 감싼 커다란 빛의 고리를 담았어요.',
        words: ['오로라', '인공위성', '우주 날씨'],
        keys: ['오로라', '인공위성', '누리호', '우주', '카메라', '빛', '천문대'],
        tags: ['낱말 오로라'],
        illo: 'aurora',
        illoCap: '그림 · 우주에서 본 초록색 오로라의 커튼',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Aurora_Australis_From_ISS.JPG/960px-Aurora_Australis_From_ISS.JPG',
          w: 960, h: 639,
          alt: '우주에서 내려다본 지구 위로 길게 뻗은 초록색 오로라',
          cap: '사진 · 우주에서 찍은 오로라(국제우주정거장) · Wikimedia Commons'
        },
        body: [
          '밤하늘에 초록색과 보라색 빛이 커튼처럼 펄럭이는 모습을 본 적 있나요? 이 신비로운 빛이 ‘오로라’예요.',
          '우리나라가 만든 우주 카메라 ‘로키츠’가 우주에서 찍은 오로라 사진을 공개했어요.',
          '로키츠는 지난해 11월 27일 누리호를 타고 올라갔어요. 아주 넓은 곳을 한 장에 담고, 작은 모양까지 알아보지요.',
          '지난 8월 18일에는 지구를 13바퀴 돌며 남극 위 하늘을 찍었어요. 사진에는 지름 수천 킬로미터의 빛의 고리가 담겼어요.',
          '오로라는 우주에서 온 작은 입자들이 지구 공기와 부딪히며 생겨요. 오로라를 보면 우주 날씨도 알 수 있대요.',
          '이제 우리 카메라로 직접 우주를 살펴보게 되었어요.'
        ],
        why: '오로라는 우주에서 온 작은 입자들이 지구의 공기와 부딪히며 만드는 빛이에요. 그래서 오로라를 보면 우주 날씨도 알 수 있답니다.',
        quiz: {
          content: {
            q: '로키츠라는 한국 카메라가 우주에서 찍은 것은 무엇인가요?',
            options: ['달의 뒷면', '오로라', '큰 화산'],
            answer: 1,
            explain: '한국천문연구원의 카메라 로키츠가 남극과 북극 위 하늘에 펼쳐진 오로라를 찍었어요.'
          },
          word: {
            q: '하늘에 커튼처럼 펼쳐지는 초록색·보라색 빛을 무엇이라고 할까요?',
            options: ['오로라', '무지개', '별똥별'],
            answer: 0,
            explain: '오로라는 우주에서 온 입자가 지구 공기와 부딪히며 만드는 빛이에요.'
          }
        }
      },
      {
        id: 'h341a3',
        url: 'https://www.econoi.com/news/articleView.html?idxno=42312',
        age: 6,
        field: 'eco',
        source: '어린이 경제신문',
        date: '12월 4일',
        chars: '314자',
        minutes: 3,
        title: '상자로 만든 웃기는 자동차, 언덕을 내려가요!',
        dek: '브라질에서 열린 재미있는 자동차 경주는 축제도 되고 회사 홍보도 된대요.',
        words: ['무동력', '홍보', '축제'],
        keys: ['자동차', '경주', '축제', '홍보', '상자', '브라질'],
        tags: ['낱말 홍보'],
        illo: 'soapbox',
        illoCap: '그림 · 언덕길을 내려가는 상자 자동차',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Red_Bull_Soapbox_Race_2017_-_Alexandra_Palace%2C_London_%2835734832872%29.jpg/960px-Red_Bull_Soapbox_Race_2017_-_Alexandra_Palace%2C_London_%2835734832872%29.jpg',
          w: 960, h: 640,
          alt: '케이크 모양으로 만든 자동차가 물웅덩이를 지나 언덕을 내려가는 모습',
          cap: '사진 · 직접 만든 차로 달리는 소프박스 레이스 · Wikimedia Commons'
        },
        body: [
          '해적선이나 케이크를 닮은 차가 언덕길을 씽씽 달려 내려갔어요. 모두 직접 만든 차예요.',
          '지난달 15일, 브라질 상파울루에서 ‘소프박스 레이스’가 열렸어요. 이번에는 37개 팀이 나왔지요.',
          '소프박스는 ‘비누 상자’라는 뜻이에요. 미국 아이들의 상자 자동차 놀이가 큰 축제가 되었어요.',
          '이 차에는 엔진이 없어요. 언덕에서 내려가는 힘만으로 달려서 가끔 벽에 쿵 부딪히기도 해요.',
          '회사는 왜 이런 놀이를 열까요? 경주를 보러 온 사람들에게 회사 이름을 알리려는 거예요. 이것을 ‘홍보’라고 해요.',
          '사람이 모이면 동네 가게에도 손님이 늘어요. 축제는 즐거움과 이득을 함께 줘요.'
        ],
        why: '재미있는 축제에는 사람이 많이 모여요. 그러면 축제를 연 회사는 이름을 알리고, 동네 가게는 손님을 맞이해요. 즐거움과 돈을 함께 얻는 거예요!',
        quiz: {
          content: {
            q: '소프박스 레이스의 차는 무엇의 힘으로 달리나요?',
            options: ['엔진의 힘', '바람의 힘', '언덕에서 내려가는 힘'],
            answer: 2,
            explain: '소프박스 차에는 엔진이 없어요. 언덕에서 내려가는 힘만으로 달린답니다.'
          },
          word: {
            q: '많은 사람에게 회사나 물건을 널리 알리는 일을 무엇이라고 할까요?',
            options: ['축제', '홍보', '경주'],
            answer: 1,
            explain: '홍보는 많은 사람에게 알리는 일이에요. 소프박스 레이스도 회사를 알리는 홍보가 된답니다.'
          }
        }
      },
      {
        id: 'h341a4',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170447',
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 1일',
        chars: '283자',
        minutes: 4,
        title: '둥실둥실~ 뉴욕 하늘에 스파이더맨 풍선이 떴대요!',
        dek: '미국 뉴욕에서 100번째로 열린 커다란 풍선 퍼레이드 이야기예요.',
        words: ['퍼레이드', '추수감사절', '캐릭터'],
        keys: ['퍼레이드', '풍선', '추수감사절', '캐릭터', '뉴욕', '축제', '명절', '스파이더맨'],
        tags: ['낱말 퍼레이드'],
        illo: 'parade',
        illoCap: '그림 · 빌딩 숲 사이 하늘로 오른 커다란 풍선들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Macy%27s_parade_balloon_inflation_%2811561%29.jpg/960px-Macy%27s_parade_balloon_inflation_%2811561%29.jpg',
          w: 960, h: 790,
          alt: '밤 거리에서 그물에 둘러싸인 커다란 퍼레이드 풍선',
          cap: '사진 · 퍼레이드 전날 밤, 건물만큼 큰 풍선을 부풀리는 모습 · Wikimedia Commons'
        },
        body: [
          '미국 뉴욕의 넓은 길 위로, 건물만큼 커다란 스파이더맨과 스누피가 둥실둥실 날아다녔어요!',
          '이것은 미국의 큰 명절 행사인 ‘메이시스 추수감사절 퍼레이드’ 모습이에요. 올해로 100번째를 맞았지요.',
          '추수감사절은 가을에 거둔 곡식에 감사하며 가족과 음식을 나누는 날이에요. 우리나라 추석과 비슷하답니다.',
          '올해는 바람이 세서 이틀 늦게 열렸지만, 약 350만 명이 모였어요.',
          '사람들은 커다란 풍선과 호랑이 캐릭터 ‘더피’를 보며 손뼉을 쳤어요. 아이들은 환하게 웃었지요.',
          '내년에는 또 어떤 풍선이 하늘로 오를지 궁금하지요?'
        ],
        why: '나라마다 명절의 이름과 모습은 달라도, 고마운 마음을 나누고 다 같이 즐겁게 축하하는 마음은 똑같아요!',
        quiz: {
          content: {
            q: '미국의 추수감사절은 우리나라의 어떤 명절과 비슷한가요?',
            options: ['어린이날', '크리스마스', '추석'],
            answer: 2,
            explain: '추수감사절은 가을에 거둔 곡식에 감사하며 가족이 모이는 날이에요. 우리나라의 추석과 비슷해요.'
          },
          word: {
            term: '퍼레이드',
            q: '예쁘게 꾸민 사람들이 길 위를 줄지어 행진하는 축제를 무엇이라고 할까요?',
            options: ['퍼레이드', '숙제', '수영'],
            answer: 0,
            explain: '퍼레이드는 예쁘게 꾸민 차나 사람들이 줄지어 행진하는 축제예요. 뉴욕의 풍선 퍼레이드도 여기에 속해요.'
          }
        }
      },
      {
        id: 'h341a5',
        url: 'https://kids.donga.com/news/articleView.html?idxno=170485',
        age: 6,
        field: 'world',
        source: '어린이동아',
        date: '12월 7일',
        chars: '303자',
        minutes: 3,
        title: '초록 옷 입은 산타가 에펠탑에서 내려왔어요!',
        dek: '프랑스 파리에서 50년째 이어 온 ‘초록 산타’ 선물 나눔 이야기예요.',
        words: ['자선', '자원봉사자', '기부'],
        keys: ['산타클로스', '에펠탑', '프랑스', '파리', '선물', '자선', '크리스마스'],
        tags: ['낱말 자선'],
        illo: 'santa',
        illoCap: '그림 · 밧줄을 타고 에펠탑을 내려오는 초록 산타',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Eiffel_tower_from_trocadero.jpg/960px-Eiffel_tower_from_trocadero.jpg',
          w: 960, h: 617,
          alt: '파리 하늘 아래 높이 솟은 에펠탑',
          cap: '사진 · 프랑스 파리의 에펠탑 · Wikimedia Commons'
        },
        body: [
          '프랑스 파리의 에펠탑에서 산타클로스들이 밧줄을 타고 스르르 내려왔어요. 그런데 옷이 초록색이에요!',
          '지난 2일, 프랑스의 한 자선 단체가 ‘초록 산타클로스’ 50주년 행사를 열었어요.',
          '크리스마스는 가족이 모여 선물을 나누는 즐거운 날이에요. 그런데 형편이 어려운 집에서는 외롭게 느껴질 수 있어요.',
          '그래서 1976년부터 초록 산타들이 나섰어요. 빨간 산타가 가지 못한 곳을 찾아가 선물을 전해 줘요. 초록색은 ‘희망’을 뜻해요.',
          '이날 에펠탑에서 내려온 자원봉사자들도 어려운 아이들에게 선물을 나눠 주었어요.',
          '산타의 색은 달라도 나누는 마음은 똑같답니다.'
        ],
        why: '크리스마스는 모두에게 즐거운 날이어야 해요. 그래서 빨간 산타가 가지 못한 곳에 초록 산타가 찾아가 선물을 나눠 주는 거예요.',
        quiz: {
          content: {
            q: '초록 산타클로스 캠페인은 언제 처음 시작되었나요?',
            options: ['1976년', '2000년', '2026년'],
            answer: 0,
            explain: '초록 산타 캠페인은 1976년에 시작되어 올해로 50년이 되었어요.'
          },
          word: {
            q: '어려운 사람을 돕기 위해 마음을 모아 하는 좋은 일을 무엇이라고 할까요?',
            options: ['축제', '경주', '자선'],
            answer: 2,
            explain: '자선은 어려운 사람을 돕는 일이에요. 초록 산타들이 선물을 나눠 주는 것도 자선이에요.'
          }
        }
      },
      {
        id: 'h341a6',
        url: 'https://www.yna.co.kr/view/AKR20261206035900007',
        age: 6,
        field: 'sport',
        source: '연합뉴스',
        date: '12월 6일',
        chars: '367자',
        minutes: 3,
        title: '0.039초 차 금메달! 네 명이 힘을 모았어요',
        dek: '중국 베이징에서 열린 쇼트트랙 계주에서 우리나라가 금메달 두 개를 땄어요.',
        words: ['계주', '추월', '결승선'],
        keys: ['쇼트트랙', '금메달', '계주', '스케이트', '빙판', '중국', '베이징'],
        tags: ['낱말 계주'],
        illo: 'skate',
        illoCap: '그림 · 빙판을 힘차게 달리는 쇼트트랙 선수들',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/JOJ_2020_Short_Track_Malley_2223.jpg/960px-JOJ_2020_Short_Track_Malley_2223.jpg',
          w: 960, h: 640,
          alt: '빙판을 달리며 몸을 기울여 코너를 도는 쇼트트랙 선수',
          cap: '사진 · 코너를 도는 쇼트트랙 선수 · Wikimedia Commons'
        },
        body: [
          '눈 깜짝할 사이에 금메달이 정해졌어요. 우리나라 선수들이 0.039초라는 아주 작은 차이로 1등이 되었거든요.',
          '지난 6일, 중국 베이징에서 쇼트트랙 월드 투어 5차 대회가 열렸어요. 네 선수가 혼성 계주에서 금메달을 땄어요.',
          '계주는 한 사람이 다 뛰면 다음 사람에게 이어 주는 경기예요. 그래서 네 명이 힘을 모아야 이기지요.',
          '경기 중에 우리나라는 잠깐 3등으로 밀렸어요. 그때 최민정 선수가 바깥쪽 길로 번개처럼 치고 나갔어요. 이것이 ‘추월’이에요.',
          '마지막으로 달린 이정민 선수가 결승선 앞에서 몸을 쭉 내밀어 캐나다보다 0.039초 먼저 들어왔어요.',
          '이날 남자 5,000미터 계주에서도 금메달을 땄어요. 네 명이 마음을 모으면 작은 차이가 큰 기쁨이 된답니다.'
        ],
        why: '계주는 네 명이 한 팀이에요. 한 사람이 넘겨주고 다음 사람이 이어 달려야 해서, 마지막 선수까지 마음을 모아야 이길 수 있답니다.',
        quiz: {
          content: {
            q: '혼성 계주에서 우리나라는 캐나다보다 몇 초 먼저 들어왔나요?',
            options: ['0.39초', '0.039초', '3.9초'],
            answer: 1,
            explain: '우리나라는 2분 35초 705로, 캐나다보다 0.039초 먼저 결승선을 통과했어요.'
          },
          word: {
            q: '한 사람이 뛰고 다음 사람에게 이어 주는 경기를 무엇이라고 할까요?',
            options: ['계주', '추월', '결승선'],
            answer: 0,
            explain: '계주는 여러 사람이 이어 달리며 힘을 모으는 경기예요. 네 명이 함께 뛰었어요.'
          }
        }
      },
      {
        id: 'h341a7',
        url: 'https://www.timeforkids.com/g56/mountain-match/',
        age: 6,
        field: 'think',
        source: 'TIME for Kids',
        date: '12월 3일',
        chars: '318자',
        minutes: 4,
        title: '2만 피트 산 위에서 체스를 둔 두 친구, 기네스 기록 세워',
        dek: '에콰도르의 높은 산꼭대기에서 체스를 두고 세계 기록을 세웠어요.',
        words: ['고도', '집중력', '기네스 기록'],
        keys: ['체스', '산', '기네스', '기록', '집중력', '산꼭대기', '등반'],
        tags: ['낱말 고도'],
        illo: 'chess',
        illoCap: '그림 · 산꼭대기에서 마주 앉아 체스를 두는 두 친구',
        photo: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Schachbrett_--_2021_--_9676.jpg/960px-Schachbrett_--_2021_--_9676.jpg',
          w: 960, h: 720,
          alt: '나무 체스판 위에 가지런히 놓인 체스 말들',
          cap: '사진 · 체스판과 체스 말 · Wikimedia Commons'
        },
        body: [
          '두 친구가 하늘 높이 솟은 산꼭대기에서 체스를 두고, 세계에서 가장 높은 곳에서 둔 체스로 기네스 기록을 세웠어요.',
          '미국 사람인 조슈아 호스트와 애덤 와이닝어가 에콰도르의 침보라소 산꼭대기, 6,277미터에 올라갔어요. 2만 피트가 넘는 높이예요.',
          '두 사람은 3월 31일, 눈이 쌓인 꼭대기에서 체스판을 펼쳤어요. 아주 추워서 장갑을 끼고 두었대요.',
          '기네스북은 11월 24일에 이 소식을 알렸어요. 예전 기록은 6,216미터였는데, 두 사람은 그보다 61미터 더 높은 곳에서 두었어요.',
          '두 사람은 “누가 우리를 이기면 그보다 더 높은 곳에서 다시 이길 거예요”라고 말했답니다.'
        ],
        why: '높은 산은 공기가 적고 아주 추워요. 그래서 산에 오르는 사람은 며칠에 걸쳐 천천히 몸을 적응시킨 뒤 꼭대기에 올라가요.',
        quiz: {
          content: {
            q: '두 사람은 어디에서 체스를 두었을까요?',
            options: ['2만 피트가 넘는 산꼭대기', '바다 속', '사막 한가운데'],
            answer: 0,
            explain: '두 사람은 에콰도르의 침보라소 산꼭대기, 6,277미터 높이에서 체스를 두었어요.'
          },
          word: {
            term: '집중력',
            q: '‘집중력’의 뜻은 무엇일까요?',
            options: ['오래 걷는 힘', '노래를 잘 부르는 재주', '한 가지 일에 마음을 모으는 힘'],
            answer: 2,
            explain: '집중력은 한 가지 일에 마음을 모아 오래 붙드는 힘이에요.'
          }
        }
      }
    ],
    briefs: [
      { emoji: '📚', text: '도서관 겨울 독서 교실, 다음 주부터 신청받아요' },
      { emoji: '🚌', text: '내년부터 밤늦게 다니는 시내버스가 늘어나요' },
      { emoji: '⛸️', text: '한강 야외 스케이트장, 이번 달 문을 열어요' }
    ],
    credits: [
      { id: 'a1', author: 'USDAgov', lic: 'Public domain', file: 'Tyrannosaurus Rex skeleton is on display in the Dinosaurs hall at the Smithsonian’s National Museum of Natural History in Washington, D.C..jpg' },
      { id: 'a2', author: 'ISS Expedition 23 crew', lic: 'Public domain', file: 'Aurora Australis From ISS.JPG' },
      { id: 'a3', author: 'Karen Roe', lic: 'CC BY 2.0', file: 'Red Bull Soapbox Race 2017 - Alexandra Palace, London (35734832872).jpg' },
      { id: 'a4', author: 'Rhododendrites', lic: 'CC BY-SA 4.0', file: "Macy's parade balloon inflation (11561).jpg" },
      { id: 'a5', author: 'NonOmnisMoriar', lic: 'CC BY-SA 3.0', file: 'Eiffel tower from trocadero.jpg' },
      { id: 'a6', author: 'Johann Conus', lic: 'CC BY-SA 4.0', file: 'JOJ 2020 Short Track Malley 2223.jpg' },
      { id: 'a7', author: 'Dietmar Rabich', lic: 'CC BY-SA 4.0', file: 'Schachbrett -- 2021 -- 9676.jpg' }
    ]
  }
];

const WORD_DEFS = {
  '껍데기': '달걀이나 알을 싸고 있는 단단한 겉부분이에요.',
  '부리': '새의 입이에요. 뾰족해서 알을 톡톡 쪼아 깰 수 있어요.',
  '난치': '새끼 새가 알에서 나올 때 부리 끝에 생기는 단단한 돌기예요.',
  '우주 망원경': '우주에 떠서 별과 행성을 찍는 커다란 망원경이에요.',
  '은하': '수많은 별이 모여 있는 커다란 별의 모음이에요. 우리는 ‘우리 은하’에 살아요.',
  '블랙홀': '빛도 빠져나오지 못할 만큼 세게 당기는, 우주의 아주 무거운 곳이에요.',
  '구독료': '좋아하는 서비스를 계속 쓰려고 매달 내는 돈이에요.',
  '보상': '애써 만든 것에 맞는 값을 주는 것이에요.',
  '인공지능': '컴퓨터가 스스로 배워서 사람처럼 생각하고 일하는 기술이에요.',
  '공모': '여러 사람에게 생각이나 이름을 내라고 모으는 일이에요.',
  '온순하다': '성질이 차분하고 부드러운 것이에요.',
  '곱슬털': '빙글빙글 말려서 곱슬곱슬한 털이에요.',
  '글리터': '반짝반짝 빛나는 작은 조각이에요. 먹는 것이 아니에요.',
  '야생 동물': '사람의 손길 없이 자연에서 사는 동물이에요.',
  '오트밀': '귀리를 납작하게 눌러 만든 곡물이에요.',
  '트리플 악셀': '피겨스케이팅에서 앞으로 나아가며 공중에서 세 바퀴 반을 도는 점프예요.',
  '합계': '여러 점수를 모두 더한 값이에요.',
  '시상대': '상을 받은 사람이 올라가 서는 단이에요. 1등이 가장 높아요.',
  '멸종': '그 생물이 지구에서 완전히 사라지는 것이에요.',
  '유전자': '생물의 생김새와 특징을 담고 있는 설계도 같은 것이에요.',
  '화석': '옛날 생물의 뼈나 흔적이 오랜 시간 동안 땅속에서 굳어진 것이에요.',
  '초식 공룡': '풀이나 나뭇잎만 냠냠 먹는 공룡. 트리케라톱스가 여기에 속해요.',
  '육식 공룡': '고기를 먹는 공룡. 티라노사우루스가 여기에 속해요.',
  '멸종 위기': '지구에서 숫자가 아주 적게 남아서 곧 사라질지도 모르는 상태.',
  '오로라': '밤하늘에 커튼처럼 펼쳐지는 초록색·보라색 빛이에요.',
  '인공위성': '지구 둘레를 돌며 사진을 찍거나 소식을 전해 주는 기계예요.',
  '우주 날씨': '우주에서 부는 바람과 자석처럼 당기는 힘의 움직임이에요.',
  '무동력': '엔진처럼 스스로 움직이는 힘 없이 달리는 것이에요.',
  '홍보': '많은 사람에게 회사나 물건을 널리 알리는 일이에요.',
  '축제': '여러 사람이 모여 즐겁게 노는 잔치예요.',
  '자선': '어려운 사람을 돕기 위해 마음을 모아 하는 좋은 일이에요.',
  '자원봉사자': '돈을 받지 않고 남을 도우려고 나서는 사람이에요.',
  '기부': '내 물건이나 돈을 어려운 사람에게 나눠 주는 일이에요.',
  '계주': '한 사람이 뛰고 다음 사람에게 이어 주는 경기예요.',
  '추월': '앞에서 달리는 사람을 지나쳐 앞으로 나가는 것이에요.',
  '결승선': '경주에서 맨 마지막에 있는 줄이에요. 여기를 지나면 끝이에요.',
  '퍼레이드': '예쁘게 꾸민 차나 사람들이 줄지어 행진하는 축제예요.',
  '추수감사절': '가을 곡식을 거둔 것에 감사하며 가족이 모이는 미국의 큰 명절이에요.',
  '캐릭터': '만화나 이야기에 나오는 귀여운 주인공들이에요.',
  '고도': '바다 높이를 기준으로 잰 높이.',
  '집중력': '한 가지 일에 마음을 모아 오래 붙드는 힘.',
  '기네스 기록': '기네스북에 오르는, 세계에서 가장 뛰어난 기록.',
  '성운': '우주에 가스와 먼지가 모여 만든 커다란 구름이에요. 별이 태어나는 곳도 있어요.',
  '연체동물': '뼈가 없고 몸이 부드러운 동물이에요. 문어·오징어·달팽이가 여기에 속해요.',
  '점액': '끈적끈적해서 물건을 붙일 수 있는, 몸에서 나오는 액체예요.',
  '수소': '우주에서 가장 가볍고 작은 기체예요. 산소와 만나면 전기를 만들어요.',
  '연료전지': '수소와 산소를 만나게 해서 전기를 만드는 장치예요.',
  '충전': '배터리나 연료통에 힘이 될 것을 가득 채우는 일이에요.',
  '바다새': '바다 위를 날거나 바닷가에 사는 새예요. 갈매기도 바다새예요.',
  '불법': '나라가 정한 법을 어기는 일이에요.',
  '엔진': '차나 배를 움직이는 힘을 만드는 기계예요.',
  '온천': '땅속에서 솟아나는, 25도보다 따뜻하고 몸에 해롭지 않은 물이에요.',
  '체온': '우리 몸의 따뜻한 정도예요. 사람은 보통 36~37도쯤이에요.',
  '온도': '물이나 공기가 얼마나 뜨겁거나 차가운지를 숫자로 나타낸 것이에요.',
  '관중': '운동 경기나 공연을 보러 온 사람들이에요.',
  '구단': '축구 같은 운동 경기를 하는 팀을 만들고 운영하는 곳이에요.',
  '선물': '고마운 마음이나 사랑하는 마음을 담아 주는 물건이에요.',
  '표정': '기쁨이나 놀람 같은 마음이 얼굴에 나타난 모습이에요.',
  '자이언트 판다': '중국에 사는, 얼굴과 배는 하얗고 귀와 눈·팔다리는 까만 큰 판다예요.',
  '백색증': '몸에 색을 입히는 멜라닌 색소가 잘 생기지 않아 털과 피부가 하얗게 되는 것이에요.',
  '성체': '다 자란 어른 동물이에요. 새끼와 달리 어미처럼 자란 상태를 말해요.',
  '색소': '피부나 털, 꽃잎에 색을 입히는 물질이에요. 멜라닌도 색소의 하나예요.',
  '도우미 분자': '다른 물질을 돕는 아주 작은 알갱이예요. 파란 꽃에서는 색소를 도와 더 파랗게 보이게 해요.',
  '화폐': '물건을 사고팔 때 쓰는 돈이에요. 나라마다 모양과 이름이 달라요.',
  '유로화': '프랑스·독일·이탈리아 등 유럽 여러 나라가 함께 쓰는 돈이에요.',
  '건축물': '사람이 집이나 다리, 궁전처럼 지어 놓은 큰 구조물이에요.',
  '당나귀': '말과 닮았지만 몸집이 작고 귀가 긴 동물이에요. 짐을 나르거나 사람을 태워 줘요.',
  '쌍둥이': '한 번에 함께 태어난 두 아기예요. 얼굴이 닮아서 구별하기 어려울 때가 많아요.',
  '기적': '보통 일어나기 어려운 놀라운 일이 실제로 일어나는 것이에요.',
  '궁궐': '옛날 임금님이 살던 크고 화려한 집이에요. 경복궁, 창덕궁이 여기에 속해요.',
  '왕릉': '옛날 임금님이나 왕족이 묻혀 있는 큰 무덤이에요.',
  '문화유산': '옛날 사람들이 남긴 건물이나 물건처럼 오래도록 소중히 지켜야 할 문화예요.',
  '마라톤': '42.195킬로미터라는 아주 긴 거리를 달려서 겨루는 운동이에요.',
  '코스': '달리거나 걸어야 하는 정해진 길이에요.',
  '완주': '정해진 거리를 끝까지 다 달리거나 걷는 것이에요.',
  '편집자': '책에 실을 글을 고르고 다듬어서 책을 만드는 사람이에요.',
  '슬라임': '끈적끈적하고 말랑한 장난감이에요. 손으로 늘리고 빚으며 놀아요.',
  '동지': '일 년 중 밤이 가장 길고 낮이 가장 짧은 날이에요. 24절기 중 스물두 번째예요.',
  '팥죽': '팥을 삶아 으깬 물에 찹쌀로 빚은 새알심을 넣고 끓인 죽이에요.',
  '절기': '계절의 변화를 스물네 개로 나눈 날이에요.',
  '중동지': '동지가 음력 11월 중순에 든 해를 이르는 말이에요.',
  '혜성': '얼음과 먼지, 돌로 되어 있고 태양 가까이 가면 긴 꼬리가 생기는 천체예요.',
  '관측': '자연 현상을 오래 지켜보며 자세히 살피는 일이에요.',
  '세계기록유산': '유네스코가 세계적으로 소중한 기록물을 골라 이름을 올리는 목록이에요.',
  '천문학자': '별과 행성, 우주를 연구하는 과학자예요.',
  '드론': '사람이 타지 않고 하늘을 나는 무인 비행기예요.',
  '벌목': '산이나 숲의 나무를 베는 일이에요.',
  '이산화탄소': '숯과 산소로 만들어진 기체예요. 너무 많으면 지구를 덥게 해요.',
  '엘프': '산타클로스를 도와 선물을 만드는 요정이에요.',
  '폭염': '아주 심하게 더운 여름 날씨예요.',
  '가뭄': '오랫동안 비가 오지 않아 땅과 식물이 몹시 마르는 것이에요.',
  '전나무': '잎이 바늘처럼 뾰족하고 겨울에도 푸른 나무예요. 크리스마스트리로 많이 써요.',
  '축제': '여러 사람이 모여 즐겁게 노래하고 노는 잔치예요.',
  '퍼레이드': '많은 사람이 줄을 지어 춤추고 노래하며 거리를 행진하는 것이에요.',
  '크리스마스': '예수님이 태어난 날을 기념하는 12월 25일의 명절이에요.',
  '난제': '풀기 아주 어려운 문제예요.',
  '증명': '어떤 말이 참인지 이유와 근거를 들어 밝히는 일이에요.',
  '외계행성': '우리 태양계 밖의 다른 별 주위를 도는 행성이에요.',
  '우주망원경': '우주에 떠서 별과 행성을 찍는 커다란 망원경이에요.',
  '영양성분': '음식에 들어 있는 열량, 나트륨, 단백질 같은 성분이에요.',
  '나트륨': '소금에 많이 들어 있고, 많이 먹으면 몸에 부담이 되는 성분이에요.',
  '알레르기': '어떤 음식을 먹었을 때 몸이 두드러기처럼 예민하게 반응하는 것이에요.',
  '전파': '눈에 보이지 않지만 먼 곳까지 날아가는 파동이에요. 라디오와 휴대폰에도 쓰여요.',
  '광년': '빛이 1년 동안 가는 거리예요. 아주 멀리 있는 별까지의 거리를 잴 때 써요.',
  '망원경': '멀리 있는 것을 크게 보려고 렌즈나 거울로 만든 도구예요.',
  '천연기념물': '나라에서 자연 그대로의 소중한 동물·식물·화석을 지켜 주려고 지정한 것이에요.',
  '박물관': '옛 물건이나 소중한 자료를 모아 두고 사람들이 구경하는 곳이에요.',
  '순록': '뿔이 있고 털이 두꺼운 사슴과 동물이에요. 추운 북쪽에 살며 산타의 썰매를 끌어요.',
  '루돌프': '빨간 코로 앞길을 밝혀 주는, 산타의 썰매를 이끄는 순록이에요.',
  '우체국': '편지를 모아서 다른 곳으로 보내 주고, 편지를 받아 가는 곳이에요.',
  '시범': '본보기로 먼저 보여 주는 것이에요. 태권도 시범은 멋진 동작을 보여 주는 거예요.',
  '품새': '태권도에서 정해진 여러 동작을 이어서 하는 것이에요.',
  '격파': '손이나 발로 단단한 물건을 세게 쳐서 깨뜨리는 것이에요.',
  '갑각류': '바닷가재와 게처럼 껍데기가 단단하고 다리에 마디가 있는 동물이에요.',
  '고통': '몸이나 마음이 몹시 아프고 괴로운 것이에요.',
  '규제': '법이나 규칙으로 제한하는 것이에요.',
  '나눔': '내 것을 다른 사람과 함께 쓰고 나누는 일이에요.',
  '복지시설': '어려운 사람을 돕고 돌보는 곳이에요.',
  '탐사선': '우주나 바다처럼 모르는 곳을 살펴보러 가는 배나 우주선이에요.',
  '화성': '태양에서 네 번째로 가까운, 흙과 돌이 붉게 덮인 행성이에요.',
  '모래언덕': '바람이 모래를 쌓아 만든 언덕이에요.',
  '로켓': '우주로 날아가는 데 쓰는, 불꽃을 뿜으며 높이 솟아오르는 탈것이에요.',
  '스타십': '스페이스X가 만든, 사람을 우주로 실어 갈 커다란 우주선이에요.',
  '재사용': '한 번 쓴 물건을 버리지 않고 다시 쓰는 것이에요.',
  '전기 썰매': '배터리와 모터의 힘으로 스스로 움직이는 썰매예요.',
  '제안': '다른 사람에게 어떤 일을 해 보자고 말하는 것이에요.',
  '버스킹': '거리나 로비처럼 사람들이 지나다니는 곳에서 하는 짧은 공연이에요.',
  '도서관': '책을 모아 두고 빌려 주며 읽을 수 있는 곳이에요.',
  '동아리': '같은 관심사를 가진 친구들이 모여 함께 활동하는 모임이에요.',
  '근대5종': '펜싱·수영·승마·사격·달리기 다섯 가지 경기를 하루에 이어서 하는 종목이에요.',
  '수구': '수영장에서 헤엄치며 두 팀이 골대에 공을 넣어 점수를 내는 운동이에요.',
  '올림픽': '세계의 선수들이 4년마다 모여 겨루는 큰 운동 대회예요.',
  '온실 효과': '지구가 받은 열을 우주로 다 보내지 못하게 붙잡아 두는 현상이에요.',
  '해수면': '바다의 물 높이예요.',
  '해녀': '바다에 들어가 직접 해산물을 캐는 제주도의 여성이에요.',
  '슈퍼문': '보름달이 지구에 아주 가까워져 평소보다 크고 밝게 보이는 달이에요.',
  '보름달': '음력 보름날에 동그랗게 꽉 찬 달이에요.',
  '근지점': '달이 지구에 가장 가까워지는 지점이에요.',
  '침팬지': '아프리카 숲에 사는, 사람과 닮은 원숭이과의 동물이에요. 무리를 지어 살아요.',
  '큰돌고래': '몸집이 크고 머리가 둥근 돌고래예요. 물속에서 딸깍거리는 소리로 서로 이야기해요.',
  '앵무새': '부리가 굽고 색이 화려한 새예요. 사람 말을 흉내 내기도 해요.',
  '코페르니쿠스': '지구가 태양 주위를 돈다고 주장한 폴란드의 천문학자예요.',
  '초판본': '책을 처음 만들었을 때 찍어 낸 가장 첫 번째 책이에요.',
  '지동설': '지구가 태양 주위를 돌며 움직인다는 생각이에요.',
  '아쿠아리스트': '수족관에서 물고기를 돌보고 수조 환경을 관리하는 사람이에요.',
  '수족관': '물고기와 바다 생물을 우리가 들여다볼 수 있게 모아 둔 곳이에요.',
  '잠수': '물속에 들어가 오래 있으려고 특별한 장비를 차고 물에 들어가는 일이에요.',
  '조절': '어떤 정도로 할지 스스로 알맞게 맞추는 것이에요.',
  '학업 성취': '배우고 공부해서 이룬 결과예요.',
  '게임 문해력': '게임을 올바르게 이해하고 알맞게 즐겨 쓰는 힘이에요.',
  '성금': '어려운 사람을 돕기 위해 내는 돈이에요.',
  '자선냄비': '겨울마다 길에 놓고 모금하는, 구세군의 빨간 냄비예요.',
  '익명': '이름을 밝히지 않는 것이에요.',
  '얼음조각': '얼음을 깎고 다듬어 만든 입체 작품이에요.',
  '산천어': '맑은 강과 냇물에 사는, 송어와 비슷하게 생긴 고기예요.',
  '개장': '문을 열어 사람들이 이용할 수 있게 하는 것이에요.',
  '누리호': '우리나라가 만든 우주 발사체(로켓)예요. 인공위성을 우주로 실어 보내요.',
  '로봇개': '네 발로 걷거나 달리는 로봇이에요. 사람이 가기 힘든 곳도 걸어 다닐 수 있어요.',
  '태양전지': '햇빛을 전기로 바꾸는 장치예요.',
  '화소': '사진을 이루는 아주 작은 점이에요. 화소가 많을수록 사진이 더 자세해요.',
  '진동': '빠르게 흔들리며 떨리는 것이에요.',
  '광물': '땅속에서 나는, 쓸모가 있는 돌이나 금속 같은 것이에요.',
  '독점': '다른 사람은 못 하게 하고 혼자서만 가지거나 거래하는 것이에요.',
  '수출': '우리나라 물건이나 기술을 다른 나라에 파는 것이에요.',
  '가상현실': '컴퓨터로 만든 세상을 눈앞에 펼쳐 보여 주는 기술이에요. VR이라고도 해요.',
  '유물': '옛날 사람들이 만들거나 쓰던, 지금까지 남아 있는 물건이에요.',
  '불감': '불상을 모시려고 집 모양으로 만든 공예품이에요.',
  '국보': '우리나라 문화유산 가운데 가장 소중하고 중요한 것이에요.',
  '보물': '국보 다음으로 소중한 문화유산이에요.',
  '다트': '동그란 판에 작은 화살을 던져 점수를 내는 놀이예요.',
  '트리플': '세 배라는 뜻이에요. 다트에서는 점수의 세 배를 맞히는 칸이에요.',
  '상금': '경기나 대회에서 이긴 사람에게 주는 돈이에요.',
  '연구': '모르는 것이나 새로운 것을 알아내려고 깊이 살펴보는 일이에요.',
  '점검': '잘못된 곳이 없는지 하나하나 살펴보는 일이에요.',
  '단층': '땅속 지각이 갈라져 어긋난 자리예요. 지진이 날 때 이곳이 미끄러져요.',
  '마찰열': '두 물건이 세게 맞부딪히며 미끄러질 때 생기는 뜨거운 열이에요.',
  '운무림': '구름이나 안개가 자주 끼는 숲이에요.',
  '도구': '일을 할 때 편리하게 쓰는 물건이에요. 소 베로니카는 빗자루를 도구로 썼어요.',
  '경매': '값을 불러 주고 가장 높게 부른 사람에게 물건을 파는 것이에요.',
  '희귀본': '세상에 아주 적게 남아 있어 구하기 힘든 책이에요.',
  '파운드': '영국에서 쓰는 돈이에요. 기호로 £라고 써요.',
  '건축가': '건물을 어떻게 지을지 생각하고 설계하는 사람이에요.',
  '스테인드글라스': '색유리로 만든 장식이에요. 성당 창문에 많이 써요.',
  '곡선': '곧지 않고 둥글게 굽은 선이에요.',
  '개봉': '영화가 처음으로 극장에서 사람들에게 보여지는 것이에요.',
  '애니메이션': '그림을 조금씩 바꿔 가며 움직이는 것처럼 만든 영상이에요.',
  '타임머신': '과거나 미래로 시간 여행을 할 수 있는 상상 속 기계예요.',
  '입수': '물속으로 들어가는 것이에요.',
  '어묵탕': '어묵을 넣고 끓인 따뜻한 국물 요리예요.',
  '안전요원': '사람들이 다치지 않게 살피고 지켜 주는 사람이에요.',
  '보조견': '눈이 안 보이거나 몸이 불편한 사람을 돕도록 훈련받은 개예요.',
  '일출': '해의 윗부분이 지평선이나 수평선에 나타나기 시작하는 순간이에요.',
  '지평선': '땅과 하늘이 맞닿아 경계를 이루는 선이에요.',
  '해발고도': '해수면을 기준으로 잰 어떤 지점의 높이예요.',
  '번식': '생물이 자기 자손을 유지하고 늘리는 현상이에요.',
  '알': '물고기나 새 같은 동물이 낳는 둥그런 것이에요. 그 안에서 새끼가 자라 나와요.',
  '독도': '우리나라에서 가장 동쪽에 있는 섬이에요. 새해 첫 해가 가장 먼저 뜨는 곳이에요.',
  '화학물질': '물건을 만들 때 쓰이는 여러 가지 물질이에요. 나쁜 화학물질은 몸에 해로울 수 있어요.',
  '인증': '이 물건이 안전하다고 나라나 기관이 확인해 주는 표시예요.',
  '포장': '물건을 싸거나 상자에 담는 것이에요. 포장에 쓰인 글씨를 살펴보면 물건에 대해 알 수 있어요.',
  '풍습': '오랜 옛날부터 한 지역이나 나라에 전해 내려오는 생활 방식이에요.',
  '변장': '다른 사람이나 동물처럼 보이려고 얼굴이나 몸을 바꾸어 꾸미는 것이에요.',
  '행진': '여러 사람이 줄을 지어 함께 걷는 것이에요.',
  '예매': '표를 미리 사 두는 것이에요.',
  'QR코드': '네모난 점들이 모여 만든 그림이에요. 휴대전화로 찍으면 인터넷 주소나 정보가 나와요.',
  '매표소': '표를 파는 곳이에요.',
  '장신': '키가 큰 것을 말해요.',
  '유망주': '앞으로 잘될 가능성이 많은 사람이에요. 장신 유망주는 키가 커서 농구 선수로 기대되는 친구예요.',
  '연맹': '같은 목적을 가진 여러 단체가 모여 만든 모임이에요. 한국농구연맹은 농구를 이끄는 곳이에요.',
  '관제': '관리하고 통제하는 일이에요. 항공관제는 비행기가 안전하게 날도록 살피는 일이에요.',
  '안전': '다치거나 위험해지지 않는 상태예요.',
  '유성우': '우주에 떠다니던 작은 돌과 먼지가 지구의 공기층에 들어와 빛을 내며 타는 별똥별이 한꺼번에 많이 쏟아지는 현상이에요.',
  '개기일식': '달이 태양을 완전히 가려서 해가 보이지 않게 되는 현상이에요.',
  '파도 구름': '빠른 공기가 느린 공기 위를 지나가면서 구름 윗부분을 파도처럼 밀어 만든 구름이에요.',
  '공기': '우리 주변을 둘러싸고 있는 보이지 않는 기체예요. 바람은 움직이는 공기예요.',
  '구름': '하늘에 떠 있는 작은 물방울이나 얼음 알갱이가 모인 것이에요.',
  '지원금': '나라나 기관이 필요한 사람을 도우려고 주는 돈이에요.',
  '아동기본수당': '어린이가 자랄 수 있도록 나라가 매달 주는 돈이에요. 예전에는 아동수당이라고 불렀어요.',
  '우대지역': '나라가 아이 키우기 좋게 특별히 더 도와주는 지방 지역이에요.',
  '십이지': '옛날부터 한 해씩 차례로 붙인 열두 동물이에요. 쥐, 소, 호랑이, 토끼, 용, 뱀, 말, 양, 원숭이, 닭, 개, 돼지예요.',
  '육십갑자': '열 개의 글자와 열두 동물을 짝지어 만든 60가지 이름이에요. 같은 이름의 해가 60년마다 돌아와요.',
  '정미년': '2027년의 이름이에요. ‘정’은 빨간색, ‘미’는 양을 뜻해서 붉은 양의 해라고 해요.',
  '갓': '조선시대 어른 남자가 쓰던 모자예요. 넓은 챙과 우뚝 솟은 원통 모양 윗부분이 있어요.',
  '양태': '갓의 밑 둘레에 둥글넓적하게 나온 챙 부분이에요. 햇볕과 비바람을 가려 줘요.',
  '국가유산': '나라가 소중하게 여겨 지정해 관리하는 문화유산이에요. 옛사람들의 생활 모습을 알려 줘요.',
  '농구영신': '‘농구’와 ‘송구영신’을 합한 말이에요. 12월 31일 늦은 밤에 농구를 하며 새해를 맞이해요.',
  '트리플더블': '농구에서 점수, 리바운드, 도움 같은 세 가지 기록을 모두 두 자리 숫자로 올리는 것이에요.',
  '매진': '표가 모두 팔려서 남은 표가 없는 것이에요.',
  '반려동물': '가족처럼 함께 살며 정을 나누는 동물이에요. 개나 고양이처럼 사람이 집에서 기르는 동물이에요.'
};

/* 뉴스앱·독서 캘린더가 함께 읽는 이름 — data.js 의 세 목록을 window 에 한 번 올려 둔다 */
try{
  window.__KIDS_NEWS = { FIELDS: FIELDS, ISSUES: ISSUES, WORD_DEFS: WORD_DEFS };
}catch(e){}
