const mainContainer = document.getElementById('main');
const allCardsSection = document.getElementById('allCards');

function updateCounts() {
    const cards = document.querySelectorAll('.card');
    const total = cards.length;
    const thriving = document.querySelectorAll('.card[data-status="thriving"]').length;
    const struggling = document.querySelectorAll('.card[data-status="struggling"]').length;

    document.getElementById('total').innerText = total;
    document.getElementById('thrivingCount').innerText = thriving;
    document.getElementById('strugglingCount').innerText = struggling;
    document.getElementById('job-count-badge').innerText = total;

    // যদি কোনো কার্ড না থাকে (পুরো লিস্ট ফাঁকা হয়)
    checkEmptyState('all');
}

// "No jobs available" স্টেট চেক করার ফাংশন
function checkEmptyState(currentStatus) {
    // আগে যদি কোনো এম্পটি মেসেজ থাকে তা সরিয়ে ফেলা
    const existingMsg = document.getElementById('empty-msg');
    if (existingMsg) existingMsg.remove();

    const cards = document.querySelectorAll('.card');
    let visibleCards = 0;

    cards.forEach(card => {
        if (currentStatus === 'all' || card.getAttribute('data-status') === currentStatus) {
            if (card.style.display !== 'none') visibleCards++;
        }
    });

    // যদি কোনো দৃশ্যমান কার্ড না থাকে, তবে মেসেজ দেখানো
    if (visibleCards === 0) {
        const emptyHtml = `
            <div id="empty-msg" class="bg-white border border-dashed border-slate-200 rounded-xl p-20 text-center space-y-4">
                <div class="flex justify-center">
                    <svg class="w-16 h-16 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                        <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                    </svg>
                </div>
                <h3 class="text-xl font-bold text-slate-800">No jobs available</h3>
                <p class="text-slate-400 text-sm">Check back soon for new job opportunities</p>
            </div>
        `;
        allCardsSection.insertAdjacentHTML('afterbegin', emptyHtml);
    }
}

function filterCards(status, btnId) {
    // বাটন স্টাইল রিসেট
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.className = "filter-btn bg-white border border-slate-200 text-slate-500 px-5 py-1.5 rounded-md text-sm font-medium hover:bg-slate-50";
    });

    const selected = document.getElementById(btnId);
    selected.className = "filter-btn bg-[#3B82F6] text-white px-5 py-1.5 rounded-md text-sm font-medium";

    // কার্ড ফিল্টার করা
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        if (status === 'all') {
            card.style.display = 'block';
        } else {
            card.getAttribute('data-status') === status ? card.style.display = 'block' : card.style.display = 'none';
        }
    });

    // ফিল্টার করার পর এম্পটি স্টেট চেক করা
    checkEmptyState(status);
}

mainContainer.addEventListener('click', function(event) {
    const target = event.target.closest('button');
    if (!target) return;
    
    const card = target.closest('.card');
    if (!card) return;

    const badge = card.querySelector('.status-badge');

    if (target.classList.contains('thriving-btn')) {
        card.setAttribute('data-status', 'thriving');
        badge.innerText = "INTERVIEWING";
        badge.className = "status-badge inline-block bg-emerald-50 text-emerald-600 text-[10px] font-bold px-3 py-1.5 rounded shadow-sm tracking-wide uppercase";
        updateCounts();
    }

    if (target.classList.contains('struggling-btn')) {
        card.setAttribute('data-status', 'struggling');
        badge.innerText = "REJECTED";
        badge.className = "status-badge inline-block bg-rose-50 text-rose-500 text-[10px] font-bold px-3 py-1.5 rounded shadow-sm tracking-wide uppercase";
        updateCounts();
    }

    if (target.classList.contains('btn-delete')) {
        card.remove();
        updateCounts();
        // ডিলিট করার পর বর্তমান অ্যাক্টিভ ফিল্টার অনুযায়ী স্টেট চেক
        const activeBtnId = document.querySelector('.filter-btn.bg-\\[\\#3B82F6\\]').id;
        const currentStatus = activeBtnId.includes('all') ? 'all' : (activeBtnId.includes('thriving') ? 'thriving' : 'struggling');
        checkEmptyState(currentStatus);
    }
});

updateCounts();