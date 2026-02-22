const mainContainer = document.getElementById('main');
const allCardsSection = document.getElementById('allCards');

// সব কাউন্ট আপডেট করার ফাংশন
function updateCounts() {
    const cards = document.querySelectorAll('.card');
    const total = cards.length;
    const thriving = document.querySelectorAll('.card[data-status="thriving"]').length;
    const struggling = document.querySelectorAll('.card[data-status="struggling"]').length;

    document.getElementById('total').innerText = total;
    document.getElementById('thrivingCount').innerText = thriving;
    document.getElementById('strugglingCount').innerText = struggling;
    
    // পাশে ছোট করে জবের সংখ্যা দেখানো
    document.getElementById('job-count-badge').innerText = total;
}

// ফিল্টার ফাংশন এবং বাটন স্টাইল পরিবর্তন
function filterCards(status, btnId) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        // বাটনগুলোকে রিসেট করা
        btn.className = "filter-btn bg-white border border-slate-200 text-slate-500 px-5 py-1.5 rounded-md text-sm font-medium hover:bg-slate-50";
    });

    // ক্লিক করা বাটনকে একটিভ করা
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
}

// ক্লিক ইভেন্ট হ্যান্ডলার (Event Delegation)
mainContainer.addEventListener('click', function(event) {
    const target = event.target.closest('button');
    if (!target) return;
    
    const card = target.closest('.card');
    const badge = card.querySelector('.status-badge');

    // Interview বাটন ক্লিক করলে
    if (target.classList.contains('thriving-btn')) {
        card.setAttribute('data-status', 'thriving');
        badge.innerText = "INTERVIEWING";
        badge.className = "status-badge inline-block bg-emerald-50 text-emerald-600 text-[10px] font-bold px-3 py-1.5 rounded shadow-sm tracking-wide uppercase";
        updateCounts();
    }

    // Rejected বাটন ক্লিক করলে
    if (target.classList.contains('struggling-btn')) {
        card.setAttribute('data-status', 'struggling');
        badge.innerText = "REJECTED";
        badge.className = "status-badge inline-block bg-rose-50 text-rose-500 text-[10px] font-bold px-3 py-1.5 rounded shadow-sm tracking-wide uppercase";
        updateCounts();
    }

    // Delete বাটন ক্লিক করলে
    if (target.classList.contains('btn-delete')) {
        card.remove();
        updateCounts();
    }
});

// পেজ লোড হলে কাউন্ট আপডেট করা
updateCounts();