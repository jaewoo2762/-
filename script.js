// 제휴사 그룹 정의
let scores = {};
let currentQuestionIndex = 0;
const partners = ['젠지', '키움/LG 야구', '삼성/LG전자', '롯데시네마', '쏘카', '카카오/네이버'];

// 🌟 총 6개의 새로운 질문 적용 🌟
const questions = [
    {
        id: 1,
        text: "🌃 주말 밤 10시, 당신의 '최고의 몰입 경험'은 무엇입니까?",
        options: [
            // 결과 중시: E스포츠, 플랫폼/IT, IT/가전
            { text: "A. 팀원들과 치밀한 전략을 짜며 최고 레벨에 도전한다. (결과 중시)", points: { '젠지': 4, '카카오/네이버': 2, '삼성/LG전자': 1 } }, 
            // 경험 중시: 영화, 카셰어링, 야구
            { text: "B. 복잡한 생각 없이 편안한 의자에 앉아 새로운 세계를 본다. (경험 중시)", points: { '롯데시네마': 3, '쏘카': 2, '키움/LG 야구': 1 } }
        ]
    },
    {
        id: 2,
        text: "💰 당신에게 '가치 있는 투자'란 무엇입니까?",
        options: [
            // 효율/기술 중시: IT/가전, E스포츠, 플랫폼/IT
            { text: "A. 미래의 나를 위한 최신형 장비/기기에 과감히 지출한다. (효율/기술)", points: { '삼성/LG전자': 4, '젠지': 2, '카카오/네이버': 2 } }, 
            // 관계/활동 중시: 야구, 카셰어링, 영화
            { text: "B. 사람들과의 경험(티켓, 여행)을 위해 쓰는 것을 아끼지 않는다. (관계/활동)", points: { '키움/LG 야구': 3, '쏘카': 3, '롯데시네마': 1 } }
        ]
    },
    {
        id: 3,
        text: "🏝️ 졸업 후 '가장 먼저 이루고 싶은 목표'는 무엇입니까?",
        options: [
            // 창조/확장 중시: 플랫폼/IT, IT/가전, E스포츠
            { text: "A. 내가 만든 플랫폼/서비스가 세상에 영향을 미치는 것. (창조/확장)", points: { '카카오/네이버': 4, '삼성/LG전자': 2, '젠지': 1 } }, 
            // 자유/이동 중시: 카셰어링, 영화, 야구
            { text: "B. 운전대를 잡고 친구들과 이름 모를 해변에 도착하는 것. (자유/이동)", points: { '쏘카': 4, '롯데시네마': 2, '키움/LG 야구': 1 } }
        ]
    },
    {
        id: 4,
        text: "📢 '응원'이라는 행위가 당신에게 주는 의미는 무엇입니까?",
        options: [
            // 현장감/직접 참여 중시: 야구, 영화, 카셰어링
            { text: "A. 필드나 경기장의 열기와 소음 속에 함께 몸을 던진다. (현장감)", points: { '키움/LG 야구': 4, '롯데시네마': 2, '쏘카': 1 } }, 
            // 전문성/효율 중시: E스포츠, IT/가전, 플랫폼/IT
            { text: "B. 집에서 고화질 화면과 첨단 기기로 승리 분석에 집중한다. (전문성)", points: { '젠지': 3, '삼성/LG전자': 2, '카카오/네이버': 1 } }
        ]
    },
    {
        id: 5,
        text: "🤖 새로운 기술(AI, 메타버스 등)에 대한 당신의 자세는?",
        options: [
            // 도전/실행 중시: 플랫폼/IT, E스포츠, IT/가전
            { text: "A. 당장 실무 프로젝트에 적용하거나 코드를 짜 본다. (도전/실행)", points: { '카카오/네이버': 4, '젠지': 2, '삼성/LG전자': 1 } }, 
            // 학습/관찰 중시: IT/가전, 야구, 영화
            { text: "B. 관련 강연을 듣거나 뉴스를 보며 흐름을 파악한다. (학습/관찰)", points: { '삼성/LG전자': 2, '키움/LG 야구': 1, '롯데시네마': 1 } }
        ]
    },
    {
        id: 6,
        text: "💸 큰 돈을 절약할 수 있는 '깜짝 할인' 기회! 당신의 행동은?",
        options: [
            // 즉각적 행동/경험 중시: 카셰어링, 영화, 야구
            { text: "A. 일단 지른다! 기회는 다시 오지 않는다. (즉각적 행동)", points: { '쏘카': 3, '롯데시네마': 2, '키움/LG 야구': 1 } }, 
            // 계획성/실리 중시: IT/가전, 플랫폼/IT, E스포츠
            { text: "B. 꼼꼼히 따져본다! 정말 필요한지, 더 좋은 조건은 없는지 확인한다. (계획성)", points: { '삼성/LG전자': 3, '카카오/네이버': 3, '젠지': 1 } }
        ]
    }
];


// 퀴즈 초기화 및 시작
function startQuiz() {
    scores = {};
    partners.forEach(partner => scores[partner] = 0);
    
    currentQuestionIndex = 0;
    document.getElementById('result-area').classList.add('hidden');
    document.getElementById('question-area').classList.remove('hidden');
    
    document.getElementById('genie-image').classList.add('genie-active');
    
    displayQuestion();
}

// 질문을 화면에 표시
function displayQuestion() {
    const questionArea = document.getElementById('question-area');
    const q = questions[currentQuestionIndex];
    
    let html = `<p>Q${q.id}. ${q.text}</p><div class="options">`;
    
    q.options.forEach((option, index) => {
        html += `<button onclick="answerQuestion(${currentQuestionIndex}, ${index})">${option.text}</button>`;
    });
    
    html += `</div>`;
    questionArea.innerHTML = html;
}

// 답변 처리 및 다음 질문으로 이동
function answerQuestion(qIndex, oIndex) {
    const selectedOption = questions[qIndex].options[oIndex];
    
    for (const [partner, point] of Object.entries(selectedOption.points)) {
        scores[partner] += point;
    }
    
    currentQuestionIndex++;
    
    const genieImage = document.getElementById('genie-image');
    genieImage.classList.remove('genie-active'); 
    
    setTimeout(() => { 
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
            genieImage.classList.add('genie-active');
        } else {
            showResult();
            genieImage.classList.remove('genie-active');
        }
    }, 300); 
}

// 결과 계산 및 표시
function showResult() {
    document.getElementById('question-area').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');
    
    let topPartner = '';
    let maxScore = -1;
    
    for (const [partner, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            topPartner = partner;
        }
    }

    // 제휴사별 간단 설명
    const partnerDescriptions = {
        '젠지': 'e스포츠의 짜릿한 승리와 게이밍 라이프를 즐기는 당신에게!',
        '키움/LG 야구': '야구 직관의 열정을 사랑하는 활동파!',
        '삼성/LG전자': '스마트한 기술로 삶의 질을 높이려는 실리주의자!',
        '롯데시네마': '문화생활을 즐겨 찾는 활동적인 당신!',
        '쏘카': '자유로운 이동과 편리한 공유 경제를 선호하는 탐험가!',
        '카카오/네이버': 'IT/플랫폼 분야의 커리어와 성장을 고민하는 미래 지향적 인재!',
    };
    
    // HTML 구조: 제휴사 이름과 간단한 태그라인만 표시
    document.getElementById('recommendation').innerHTML = `
        <span style="font-size: 2em; display: block; color: #006400; margin-bottom: 5px;">${topPartner}</span>
        <p style="font-size: 1.1em; margin-top: 15px; color: #008080;">${partnerDescriptions[topPartner]}</p>
        <p style="font-size: 0.9em; margin-top: 5px; color: #777;">(총 점수: ${maxScore}점으로 가장 높은 성향을 보였습니다.)</p>
    `;
}

// 페이지 로드 시 퀴즈 자동 시작
window.onload = startQuiz;