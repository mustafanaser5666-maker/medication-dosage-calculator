// دالة حساب الجرعة الرئيسية
function calculateDosage() {
    // الحصول على قيم المدخلات
    const patientName = document.getElementById('patientName').value.trim();
    const patientAge = parseFloat(document.getElementById('patientAge').value);
    const patientWeight = parseFloat(document.getElementById('patientWeight').value);
    const medicineName = document.getElementById('medicineName').value.trim();
    const medicineConcentration = parseFloat(document.getElementById('medicineConcentration').value);
    const dosagePerKg = parseFloat(document.getElementById('dosagePerKg').value);
    const frequency = parseInt(document.getElementById('frequency').value);

    // التحقق من صحة المدخلات
    if (!validateInputs(patientName, patientAge, patientWeight, medicineName, medicineConcentration, dosagePerKg)) {
        return;
    }

    // الحسابات
    const singleDose = patientWeight * dosagePerKg; // الجرعة الواحدة بالملغ
    const dailyDose = singleDose * frequency; // الجرعة اليومية
    const singleDoseInMl = singleDose / medicineConcentration; // الجرعة الواحدة بالملل
    const dailyDoseInMl = dailyDose / medicineConcentration; // الجرعة اليومية بالملل
    const interval = Math.round(24 / frequency); // الفترة الزمنية بين الجرعات

    // عرض النتائج
    displayResults(patientName, patientAge, patientWeight, medicineName, 
                   medicineConcentration, singleDose, singleDoseInMl, dailyDose, 
                   dailyDoseInMl, frequency, interval);
}

// دالة التحقق من صحة المدخلات
function validateInputs(patientName, patientAge, patientWeight, medicineName, medicineConcentration, dosagePerKg) {
    // التحقق من عدم ترك حقول فارغة
    if (!patientName || !medicineName) {
        showAlert('خطأ', 'يجب ملء جميع الحقول بالبيانات');
        return false;
    }

    // التحقق من القيم الرقمية
    if (isNaN(patientAge) || patientAge < 0) {
        showAlert('خطأ', 'يجب إدخال عمر صحيح');
        return false;
    }

    if (isNaN(patientWeight) || patientWeight <= 0) {
        showAlert('خطأ', 'يجب إدخال وزن صحيح وأكبر من صفر');
        return false;
    }

    if (isNaN(medicineConcentration) || medicineConcentration <= 0) {
        showAlert('خطأ', 'يجب إدخال تركيز دواء صحيح وأكبر من صفر');
        return false;
    }

    if (isNaN(dosagePerKg) || dosagePerKg < 0) {
        showAlert('خطأ', 'يجب إدخال جرعة صحيحة');
        return false;
    }

    return true;
}

// دالة عرض الرسائل التنبيهية
function showAlert(title, message) {
    alert(`${title}\n${message}`);
}

// دالة عرض النتائج
function displayResults(patientName, patientAge, patientWeight, medicineName, medicineConcentration, 
                        singleDose, singleDoseInMl, dailyDose, dailyDoseInMl, frequency, interval) {
    
    // تحديث البيانات في صفحة النتائج
    document.getElementById('resultPatientName').textContent = patientName;
    document.getElementById('resultPatientInfo').textContent = `${patientAge} سنة / ${patientWeight} كغ`;
    document.getElementById('resultMedicineName').textContent = medicineName;
    document.getElementById('resultConcentration').textContent = `${medicineConcentration} ملغ/ملل`;
    
    document.getElementById('resultSingleDose').textContent = 
        `${singleDose.toFixed(2)} ملغ (${singleDoseInMl.toFixed(2)} ملل)`;
    
    document.getElementById('resultDailyDose').textContent = 
        `${dailyDose.toFixed(2)} ملغ (${dailyDoseInMl.toFixed(2)} ملل)`;
    
    const frequencyText = getFrequencyText(frequency);
    document.getElementById('resultFrequency').textContent = frequencyText;
    
    const intervalText = getIntervalText(interval);
    document.getElementById('resultInterval').textContent = intervalText;

    // عرض قسم النتائج
    document.getElementById('resultsSection').style.display = 'block';

    // تمرير الصفحة إلى النتائج
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

// دالة الحصول على نص التكرار
function getFrequencyText(frequency) {
    const frequencyMap = {
        1: 'مرة واحدة يومياً',
        2: 'مرتين يومياً',
        3: 'ثلاث مرات يومياً',
        4: 'أربع مرات يومياً',
        6: 'ست مرات يومياً'
    };
    return frequencyMap[frequency] || `${frequency} مرات يومياً`;
}

// دالة الحصول على نص الفترة الزمنية
function getIntervalText(interval) {
    if (interval === 1) return 'كل ساعة';
    if (interval === 4) return 'كل 4 ساعات';
    if (interval === 6) return 'كل 6 ساعات';
    if (interval === 8) return 'كل 8 ساعات';
    if (interval === 12) return 'كل 12 ساعة';
    if (interval === 24) return 'كل 24 ساعة';
    return `كل ${interval} ساعة`;
}

// دالة الطباعة
function printResults() {
    window.print();
}

// دالة مسح النموذج
function clearForm() {
    document.getElementById('patientName').value = '';
    document.getElementById('patientAge').value = '';
    document.getElementById('patientWeight').value = '';
    document.getElementById('medicineName').value = '';
    document.getElementById('medicineConcentration').value = '';
    document.getElementById('dosagePerKg').value = '';
    document.getElementById('frequency').value = '1';
    document.getElementById('resultsSection').style.display = 'none';

    // تمرير الصفحة إلى أعلى النموذج
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // التركيز على أول حقل إدخال
    document.getElementById('patientName').focus();
}

// دالة معالجة مفتاح Enter
document.addEventListener('DOMContentLoaded', function() {
    // السماح بالحساب عند الضغط على Enter
    document.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            const activeElement = document.activeElement;
            // التحقق من أن المستخدم لم يكن في حقل متعدد الأسطر
            if (activeElement.tagName !== 'TEXTAREA') {
                calculateDosage();
            }
        }
    });

    // إضافة رسالة ترحيب
    console.log('💊 حاسبة جرع الأدوية - تم التحميل بنجاح');
    console.log('ملاحظة: هذا التطبيق للأغراض التعليمية فقط');
});

// دالة اختيارية: حفظ البيانات في LocalStorage
function saveFormData() {
    const formData = {
        patientName: document.getElementById('patientName').value,
        patientAge: document.getElementById('patientAge').value,
        patientWeight: document.getElementById('patientWeight').value,
        medicineName: document.getElementById('medicineName').value,
        medicineConcentration: document.getElementById('medicineConcentration').value,
        dosagePerKg: document.getElementById('dosagePerKg').value,
        frequency: document.getElementById('frequency').value
    };
    localStorage.setItem('medicationFormData', JSON.stringify(formData));
}

// دالة اختيارية: استعادة البيانات من LocalStorage
function loadFormData() {
    const savedData = localStorage.getItem('medicationFormData');
    if (savedData) {
        const formData = JSON.parse(savedData);
        document.getElementById('patientName').value = formData.patientName || '';
        document.getElementById('patientAge').value = formData.patientAge || '';
        document.getElementById('patientWeight').value = formData.patientWeight || '';
        document.getElementById('medicineName').value = formData.medicineName || '';
        document.getElementById('medicineConcentration').value = formData.medicineConcentration || '';
        document.getElementById('dosagePerKg').value = formData.dosagePerKg || '';
        document.getElementById('frequency').value = formData.frequency || '1';
    }
}

// استدعاء دالة استعادة البيانات عند تحميل الصفحة
window.addEventListener('load', loadFormData);

// حفظ البيانات عند تغيير أي حقل
document.addEventListener('change', saveFormData);
document.addEventListener('input', saveFormData);