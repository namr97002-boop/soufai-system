// ============================================
// ملف التخزين المحلي الذكي - نسخة الأداء المتوازن (2000ms)
// ============================================
(function() {
    function initOffline() {  
        console.log('✅ نظام التخزين المستقل جاهز (أداء متوازن: 2000ms)');  
        
        setInterval(() => {
            const appElement = document.getElementById('app');
            if (appElement && appElement.__vue_app__) {
                const vm = appElement.__vue_app__._instance.proxy;
                const key = `offline_data_${vm.selectedVillage}_${vm.selectedMonth}`;

                // ✅ الحفظ: إذا وجدت بيانات جديدة، خزنها فوراً
                if (vm.villageData && vm.villageData.length > 0) {
                    localStorage.setItem(key, JSON.stringify(vm.villageData));
                }
                
                // ✅ الاسترجاع: إذا انقطع النت والجدول فارغ، اسحب من الذاكرة
                if (!navigator.onLine && (!vm.villageData || vm.villageData.length === 0)) {
                    const saved = localStorage.getItem(key);
                    if (saved) {
                        vm.villageData = JSON.parse(saved);
                        if (vm.showSyncIndicator) {
                            vm.showSyncIndicator('تم استعادة البيانات محلياً (وضع الأوفلاين) ⚡', 'info');
                        }
                    }
                }
            }
        }, 2000); // تحديث كل ثانيتين لضمان خفة الجهاز
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOffline);
    } else {
        initOffline();
    }
})();

