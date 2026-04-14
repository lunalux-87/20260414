// ===== 부드러운 스크롤 ===== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // 모바일에서 메뉴 닫기
            closeMenu();
        }
    });
});

// ===== 네비게이션 활성화 상태 업데이트 =====
window.addEventListener('scroll', () => {
    let current = '';

    // 각 섹션의 위치 확인
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // 네비게이션 링크 활성 상태 업데이트
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== 폼 제출 처리 =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // 폼 데이터 가져오기
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // 유효성 검사
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            alert('모든 필드를 입력해주세요.');
            return;
        }

        // 이메일 유효성 검사
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('유효한 이메일 주소를 입력해주세요.');
            return;
        }

        // 성공 메시지 표시
        alert(`감사합니다, ${name}님!\n\n메시지가 전송되었습니다.\n곧 연락드리겠습니다.`);

        // 폼 초기화
        this.reset();

        // 실제 환경에서는 여기서 서버로 데이터를 전송할 수 있습니다
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({ name, email, message })
        // });
    });
}

// ===== 페이지 로드 애니메이션 =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===== 메뉴 닫기 함수 (모바일용) =====
function closeMenu() {
    // 필요시 모바일 메뉴를 닫는 로직 추가
}

// ===== 프로젝트 카드 애니메이션 =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 프로젝트 카드에 옵저버 적용
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// ===== 기타 인터랙션 =====
// 링크 활성 상태 스타일
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #3498db;
        border-bottom: 2px solid #3498db;
    }
`;
document.head.appendChild(style);
