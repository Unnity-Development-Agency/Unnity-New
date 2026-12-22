const labels = {
  en: ["Service location", "Select your country and city to see local services.", "Country", "City", "Choose your city", "Search cities", "No matching cities", "Language", "Confirm", "Maybe later", "Cancel", "Close", "Location", "Enable cookies to save your settings.", "Automatic translation by GTranslate"],
  hi: ["सेवा का स्थान", "अपने क्षेत्र की सेवाएँ देखने के लिए देश और शहर चुनें।", "देश", "शहर", "शहर चुनें", "शहर खोजें", "कोई शहर नहीं मिला", "भाषा", "पुष्टि करें", "अभी नहीं", "रद्द करें", "बंद करें", "स्थान", "सेटिंग सहेजने के लिए कुकी चालू करें।", "GTranslate द्वारा स्वचालित अनुवाद"],
  ar: ["موقع الخدمة", "اختر بلدك ومدينتك لعرض الخدمات المحلية.", "الدولة", "المدينة", "اختر المدينة", "ابحث عن مدينة", "لا توجد مدن مطابقة", "اللغة", "تأكيد", "لاحقًا", "إلغاء", "إغلاق", "الموقع", "فعّل ملفات تعريف الارتباط لحفظ الإعدادات.", "ترجمة آلية بواسطة GTranslate"],
  "zh-CN": ["服务地区", "选择国家和城市以查看当地服务。", "国家", "城市", "选择城市", "搜索城市", "没有匹配的城市", "语言", "确认", "稍后再说", "取消", "关闭", "位置", "请启用 Cookie 以保存设置。", "由 GTranslate 自动翻译"],
  ms: ["Lokasi perkhidmatan", "Pilih negara dan bandar untuk melihat perkhidmatan tempatan.", "Negara", "Bandar", "Pilih bandar", "Cari bandar", "Tiada bandar ditemui", "Bahasa", "Sahkan", "Nanti", "Batal", "Tutup", "Lokasi", "Aktifkan kuki untuk menyimpan tetapan.", "Terjemahan automatik oleh GTranslate"],
  ta: ["சேவை இடம்", "உள்ளூர் சேவைகளைப் பார்க்க நாடு மற்றும் நகரத்தைத் தேர்ந்தெடுக்கவும்.", "நாடு", "நகரம்", "நகரத்தைத் தேர்ந்தெடுக்கவும்", "நகரத்தைத் தேடவும்", "நகரம் கிடைக்கவில்லை", "மொழி", "உறுதிப்படுத்து", "பிறகு", "ரத்து செய்", "மூடு", "இடம்", "அமைப்புகளைச் சேமிக்க குக்கீகளை அனுமதிக்கவும்.", "GTranslate மூலம் தானியங்கி மொழிபெயர்ப்பு"],
};

export function pickerText(language) {
  const [title, intro, country, city, choose, search, empty, languageLabel, confirm, later, cancel, close, location, cookies, automatic] = labels[language] || labels.en;
  return { title, intro, country, city, choose, search, empty, languageLabel, confirm, later, cancel, close, location, cookies, automatic };
}
