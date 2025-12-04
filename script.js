// Initialize Telegram WebApp
const tg = window.Telegram.WebApp;
tg.expand(); // Expand to full height

// Elements
const birthdateInput = document.getElementById('birthdate');
const calcBtn = document.getElementById('calcBtn');
const resultArea = document.getElementById('resultArea');

// Main Calculation Function
async function calculateAge() {
    const birthDateStr = birthdateInput.value;
    if (!birthDateStr) {
        tg.showAlert("الرجاء اختيار تاريخ الميلاد أولاً");
        return;
    }

    const birthDate = new Date(birthDateStr);
    const today = new Date();

    if (birthDate > today) {
        tg.showAlert("لا يمكن أن يكون تاريخ الميلاد في المستقبل!");
        return;
    }

    // Show Ad before results
    try {
        // Call the Adsgram show function
        // Using the Block ID provided by the user: 10274259
        if (window.show_10274259) {
            await window.show_10274259().then(() => {
                // Ad shown successfully or user closed it
                // Proceed to show results
            }).catch((e) => {
                console.error("Ad error:", e);
                // Even if ad fails, we should show results to not block user
            });
        } else {
            console.warn("Adsgram script not loaded or function not found.");
        }
    } catch (error) {
        console.error("Unexpected error showing ad:", error);
    }

    // Perform Calculations
    displayResults(birthDate, today);
}

function displayResults(birthDate, today) {
    // 1. Precise Age
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // Update DOM
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;

    // 2. Birth Day Name (Arabic)
    const daysAr = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    document.getElementById('birthDayName').textContent = daysAr[birthDate.getDay()];

    // 3. Zodiac
    document.getElementById('zodiac').textContent = getZodiac(birthDate.getDate(), birthDate.getMonth() + 1);

    // 4. Generation
    document.getElementById('generation').textContent = getGeneration(birthDate.getFullYear());

    // 5. Next Birthday
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = Math.abs(nextBirthday - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    document.getElementById('nextBirthday').textContent = `باقي ${diffDays} يوم`;

    // 6. Life Stats
    const totalTime = today - birthDate;
    const totalDays = Math.floor(totalTime / (1000 * 60 * 60 * 24));
    const totalMinutes = Math.floor(totalTime / (1000 * 60));

    document.getElementById('heartbeats').textContent = (totalMinutes * 75).toLocaleString();
    document.getElementById('sleepHours').textContent = (totalDays * 8).toLocaleString();
    document.getElementById('meals').textContent = (totalDays * 3).toLocaleString();

    // Show Results
    resultArea.classList.remove('hidden');
    
    // Scroll to results
    resultArea.scrollIntoView({ behavior: 'smooth' });
}

// Helpers
function getZodiac(day, month) {
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "الدلو ♒";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "الحوت ♓";
    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "الحمل ♈";
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "الثور ♉";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "الجوزاء ♊";
    if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "السرطان ♋";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "الأسد ♌";
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "العذراء ♍";
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "الميزان ♎";
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "العقرب ♏";
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "القوس ♐";
    return "الجدي ♑";
}

function getGeneration(year) {
    if (year >= 1997 && year <= 2012) return "الجيل Z 👶";
    if (year >= 1981 && year <= 1996) return "الألفية 👨‍💼";
    if (year >= 1965 && year <= 1980) return "الجيل X 👔";
    if (year >= 1946 && year <= 1964) return "الطفرة 📺";
    return "جيل عظيم 🎖️";
}

// Event Listeners
calcBtn.addEventListener('click', calculateAge);
