 // === النظام التفاعلي الكامل ===

// === النوع 0: التجريب ===
let previews = [];

function updatePreview(index) {
    const cssInputs = document.querySelectorAll('.experimental-css');
    const previewContainers = document.querySelectorAll('.preview-container');
    
    if (cssInputs[index] && previewContainers[index]) {
        const cssCode = cssInputs[index].value;
        const preview = previewContainers[index];
        
        try {
            // إنشاء iframe لعزل الأنماط
            const iframe = document.createElement('iframe');
            iframe.style.width = '100%';
            iframe.style.height = '200px';
            iframe.style.border = 'none';
            iframe.style.background = 'white';
            
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
            iframeDoc.open();
            iframeDoc.write(`
                <!DOCTYPE html>
                <html dir="rtl">
                <head>
                    <meta charset="UTF-8">
                    <style>
                        body { 
                            margin: 0; 
                            padding: 0; 
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            min-height: 200px;
                            font-family: Arial, sans-serif;
                        }
                        ${cssCode}
                    </style>
                </head>
                <body>
                    ${index === 0 ? '<div class="test-box">مرحباً!</div>' : 
                      index === 1 ? '<div class="test-text">جرب تعديل خصائص النص</div>' : 
                      '<div class="animated-box">🎬</div>'}
                </body>
                </html>
            `);
            iframeDoc.close();
            
            preview.innerHTML = '';
            preview.appendChild(iframe);
        } catch (error) {
            preview.innerHTML = `
                <div style="color: #c62828; text-align: center; padding: 20px;">
                    <strong>⚠️ خطأ في CSS:</strong><br>
                    ${error.message}
                </div>
            `;
        }
    }
}

// تهيئة المعاينات عند التحميل
window.addEventListener('load', () => {
    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            updatePreview(i);
        }
    }, 500);
});

// === النوع 1: الفراغات ===
function checkBlanks(exerciseId) {
    const exercise = document.getElementById(exerciseId);
    const inputs = exercise.querySelectorAll('.blank-input');
    let correctCount = 0;
    let totalCount = inputs.length;
    
    inputs.forEach(input => {
        const userAnswer = input.value.trim();
        const correctAnswer = input.getAttribute('data-answer');
        
        // تنظيف الإجابات للمقارنة
        const cleanUser = userAnswer.toLowerCase().replace(/\s+/g, '');
        const cleanCorrect = correctAnswer.toLowerCase().replace(/\s+/g, '');
        
        if (cleanUser === cleanCorrect) {
            input.classList.add('correct');
            input.classList.remove('incorrect');
            correctCount++;
        } else {
            input.classList.add('incorrect');
            input.classList.remove('correct');
        }
    });
    
    // عرض النتيجة
    const score = Math.round((correctCount / totalCount) * 100);
    let message = '';
    let emoji = '';
    
    if (score === 100) {
        message = '🎉 ممتاز! جميع الإجابات صحيحة';
        emoji = '🏆';
    } else if (score >= 70) {
        message = '👍 جيد جداً! معظم الإجابات صحيحة';
        emoji = '⭐';
    } else if (score >= 50) {
        message = '👌 ليس سيئاً، حاول مرة أخرى';
        emoji = '💡';
    } else {
        message = '📚 تحتاج للمزيد من الممارسة';
        emoji = '📖';
    }
    
    alert(`${emoji}\n${message}\n\nالنتيجة: ${correctCount}/${totalCount} (${score}%)`);
}

function resetBlanks(exerciseId) {
    const exercise = document.getElementById(exerciseId);
    const inputs = exercise.querySelectorAll('.blank-input');
    
    inputs.forEach(input => {
        input.value = '';
        input.classList.remove('correct', 'incorrect');
    });
}

// === النوع 2 و 3: المحررات ===
function previewCode(codeId, previewId) {
    const code = document.getElementById(codeId).value;
    const preview = document.getElementById(previewId).querySelector('.preview-container');
    
    if (!code.trim()) {
        preview.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">اكتب الكود أولاً لترى النتيجة</p>';
        return;
    }
    
    try {
        const iframe = document.createElement('iframe');
        iframe.style.width = '100%';
        iframe.style.height = '300px';
        iframe.style.border = 'none';
        iframe.style.background = 'white';
        
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(`
            <!DOCTYPE html>
            <html dir="rtl">
            <head>
                <meta charset="UTF-8">
                <style>
                    body { 
                        margin: 0; 
                        padding: 20px; 
                        font-family: Arial, sans-serif;
                        background: white;
                    }
                </style>
            </head>
            <body>
                ${code}
            </body>
            </html>
        `);
        iframeDoc.close();
        
        preview.innerHTML = '';
        preview.appendChild(iframe);
    } catch (error) {
        preview.innerHTML = `
            <div style="background: #ffebee; color: #c62828; padding: 20px; border-radius: 5px;">
                <strong>⚠️ خطأ في الكود:</strong><br>
                ${error.message}
            </div>
        `;
    }
}

function previewDualCode(htmlId, cssId, previewId) {
    const htmlCode = document.getElementById(htmlId).value;
    const cssCode = document.getElementById(cssId).value;
    const preview = document.getElementById(previewId).querySelector('.preview-container');
    
    if (!htmlCode.trim() && !cssCode.trim()) {
        preview.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">اكتب الكود أولاً لترى النتيجة</p>';
        return;
    }
    
    try {
        const iframe = document.createElement('iframe');
        iframe.style.width = '100%';
        iframe.style.height = '300px';
        iframe.style.border = 'none';
        iframe.style.background = 'white';
        
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(`
            <!DOCTYPE html>
            <html dir="rtl">
            <head>
                <meta charset="UTF-8">
                <style>
                    body { 
                        margin: 0; 
                        padding: 20px; 
                        font-family: Arial, sans-serif;
                    }
                    ${cssCode}
                </style>
            </head>
            <body>
                ${htmlCode}
            </body>
            </html>
        `);
        iframeDoc.close();
        
        preview.innerHTML = '';
        preview.appendChild(iframe);
    } catch (error) {
        preview.innerHTML = `
            <div style="background: #ffebee; color: #c62828; padding: 20px; border-radius: 5px;">
                <strong>⚠️ خطأ في الكود:</strong><br>
                ${error.message}
            </div>
        `;
    }
}

function clearCode(codeId) {
    if (confirm('هل تريد مسح الكود الحالي؟')) {
        document.getElementById(codeId).value = '';
        const previewId = codeId.replace('code-', 'preview-');
        const preview = document.getElementById(previewId)?.querySelector('.preview-container');
        if (preview) {
            preview.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">اكتب الكود أولاً لترى النتيجة</p>';
        }
    }
}

function clearDualCode(htmlId, cssId) {
    if (confirm('هل تريد مسح الكود الحالي؟')) {
        document.getElementById(htmlId).value = '';
        document.getElementById(cssId).value = '';
    }
}

function toggleHint(hintId) {
    const hint = document.getElementById(hintId);
    hint.style.display = hint.style.display === 'none' ? 'block' : 'none';
}

// === إدارة الحلول ===
function showSolution(solutionId) {
    // إخفاء جميع الحلول
    document.querySelectorAll('.solution-card').forEach(card => {
        card.style.display = 'none';
    });
    
    // إظهار الحل المطلوب
    const solution = document.getElementById(solutionId);
    if (solution) {
        solution.style.display = 'block';
        
        // التمرير للحل
        solution.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'nearest'
        });
        
        // إخفاء زر "عرض الحل" في التمرين المناسب
        const exerciseNumber = solutionId.split('-')[1];
        const exerciseCard = document.getElementById(`exercise-${exerciseNumber}`);
        if (exerciseCard) {
            const showBtn = exerciseCard.querySelector('.btn-show-solution');
            if (showBtn) {
                showBtn.style.display = 'none';
            }
        }
    }
}

function backToExercise(exerciseId) {
    // إخفاء جميع الحلول
    document.querySelectorAll('.solution-card').forEach(card => {
        card.style.display = 'none';
    });
    
    // إظهار زر "عرض الحل" في التمرين
    const exerciseCard = document.getElementById(exerciseId);
    if (exerciseCard) {
        const showBtn = exerciseCard.querySelector('.btn-show-solution');
        if (showBtn) {
            showBtn.style.display = 'flex';
        }
        
        // التمرير للتمرين
        exerciseCard.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center',
            inline: 'nearest'
        });
    }
}

function compareSolution(solutionId, codeId) {
    showSolution(solutionId);
    setTimeout(() => {
        alert('🔍 قارن كودك مع الحل النموذجي.\n\n💡 تذكر: قد يكون هناك أكثر من طريقة صحيحة لحل التمرين!');
    }, 500);
}

function compareDualSolution(solutionId, htmlId, cssId) {
    showSolution(solutionId);
    setTimeout(() => {
        alert('🔍 قارن كودك مع الحل النموذجي.\n\n💡 نصيحة: ركز على فهم المنطق وليس نسخ الكود حرفياً!');
    }, 500);
}

// === التنقل بين أنواع التمارين ===
document.querySelectorAll('.type-card').forEach(card => {
    card.addEventListener('click', function() {
        const type = this.getAttribute('data-type');
        const targetSection = document.getElementById(`type-${type}`);
        
        if (targetSection) {
            targetSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    });
});

// === تتبع التقدم ===
let exerciseProgress = {
    completed: new Set(),
    attempts: {}
};

function markExerciseCompleted(exerciseId) {
    exerciseProgress.completed.add(exerciseId);
    updateProgress();
}

function updateProgress() {
    const totalExercises = 12; // 4 أنواع × 3 تمارين
    const completed = exerciseProgress.completed.size;
    const progress = Math.round((completed / totalExercises) * 100);
    
    console.log(`📊 تقدمك: ${completed}/${totalExercises} (${progress}%)`);
}

// === تنبيهات الترحيب ===
window.addEventListener('load', () => {
    setTimeout(() => {
        console.log('🎯 نظام التمارين جاهز!');
        console.log('💡 استخدم النوع 0 للتجريب أولاً');
    }, 1000);
});

// === نظام التمارين والحلول ===
        function showSolution(solutionId) {
            // إخفاء جميع الحلول أولاً
            document.querySelectorAll('.solution-card').forEach(card => {
                card.style.display = 'none';
            });
            
            // إظهار الحل المطلوب
            const solution = document.getElementById(solutionId);
            if (solution) {
                solution.style.display = 'block';
                
                // التمرير للحل
                solution.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // إظهار أزرار العودة في التمارين
                const exerciseNumber = solutionId.split('-')[1];
                const exerciseCard = document.getElementById(`exercise-${exerciseNumber}`);
                if (exerciseCard) {
                    exerciseCard.querySelector('.btn-show-solution').style.display = 'none';
                    exerciseCard.querySelector('.btn-back-to-exercise').style.display = 'flex';
                }
            }
        }
        
        function backToExercise(exerciseId) {
            // إخفاء جميع الحلول
            document.querySelectorAll('.solution-card').forEach(card => {
                card.style.display = 'none';
            });
            
            // التمرير للتمرين
            const exercise = document.getElementById(exerciseId);
            if (exercise) {
                exercise.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // إعادة إظهار زر عرض الحل
                exercise.querySelector('.btn-show-solution').style.display = 'flex';
                exercise.querySelector('.btn-back-to-exercise').style.display = 'none';
            }
        }
        
        // === الفهرس التفاعلي ===
        const toggleIndexBtn = document.getElementById('toggle-index');
        const interactiveIndex = document.getElementById('interactive-index');
        
        toggleIndexBtn.addEventListener('click', () => {
            interactiveIndex.classList.toggle('show');
            toggleIndexBtn.textContent = interactiveIndex.classList.contains('show') ? '✕' : '📚';
        });
        
        // إغلاق الفهرس عند النقر خارجيه
        document.addEventListener('click', (event) => {
            if (!interactiveIndex.contains(event.target) && !toggleIndexBtn.contains(event.target)) {
                interactiveIndex.classList.remove('show');
                toggleIndexBtn.textContent = '📚';
            }
        });
        
        // === تتبع التمرير ومؤشر التقدم ===
        const progressBar = document.getElementById('progressBar');
        
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.transform = `scaleX(${scrolled / 100})`;
            
            // إظهار الفهرس عند التمرير لأسفل
            if (window.scrollY > 300) {
                interactiveIndex.classList.add('show');
            }
        });
        
        // === التنعيم عند النقر على روابط الفهرس ===
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // إغلاق الفهرس على الهواتف
                    if (window.innerWidth < 1200) {
                        interactiveIndex.classList.remove('show');
                        toggleIndexBtn.textContent = '📚';
                    }
                }
            });
        });
        
        // === إظهار الفهرس بعد التحميل ===
        window.addEventListener('load', () => {
            setTimeout(() => {
                interactiveIndex.classList.add('show');
            }, 1000);
        });
        
        // === إخفاء أزرار العودة عند البدء ===
        document.querySelectorAll('.btn-back-to-exercise').forEach(btn => {
            btn.style.display = 'none';
        });