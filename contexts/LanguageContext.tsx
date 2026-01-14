import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Supported languages
export type Language = 'en' | 'hi' | 'or' | 'hinglish' | 'ur';

export interface LanguageInfo {
    code: Language;
    name: string;
    nativeName: string;
    flag: string;
}

export const LANGUAGES: LanguageInfo[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
    { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🏛️' },
    { code: 'hinglish', name: 'Hinglish', nativeName: 'Hinglish', flag: '🔀' },
    { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🌙' },
];

// Translations type
export interface Translations {
    // App
    appName: string;
    appTagline: string;

    // Landing
    scanIngredients: string;
    takePhoto: string;
    uploadImage: string;

    // Ingredient Editor
    kitchenInventory: string;
    reviewItems: string;
    addMissingItem: string;
    noIngredientsDetected: string;
    donate: string;
    retake: string;
    generateRecipes: string;
    dietaryPreference: string;

    // Freshness
    fresh: string;
    useSoon: string;
    spoiling: string;

    // Health Filters
    standard: string;
    diabeticFriendly: string;
    heartHealthy: string;
    highProtein: string;
    vegan: string;
    jain: string;

    // Personas
    proChef: string;
    desiDadi: string;
    hostelBro: string;
    regional: string;
    budget: string;
    ayurvedic: string;

    // Recipe Card
    savedMoney: string;
    savedWaste: string;
    cookingTime: string;
    calories: string;
    difficulty: string;
    youHave: string;
    missing: string;
    getVia: string;
    startCooking: string;
    shareRecipe: string;
    saveRecipe: string;
    aiFoodStylist: string;
    applyMagic: string;
    styling: string;
    quickStyles: string;
    aiStyled: string;

    // Cooking Mode
    step: string;
    of: string;
    repeatStep: string;
    speaking: string;
    voiceCommands: string;
    listeningForCommands: string;
    voiceCommandsPaused: string;
    finishCollectRewards: string;
    recipeComplete: string;

    // Green Score
    greenScore: string;
    wasteSaved: string;
    moneySaved: string;
    recipesCooked: string;
    donations: string;

    // Misc
    loading: string;
    analyzing: string;
    generating: string;
    error: string;
    tryAgain: string;
    close: string;
    cancel: string;
    confirm: string;
    language: string;
}

// English translations (default)
const en: Translations = {
    appName: 'SmartChef AI',
    appTagline: 'Turn your fridge chaos into delicious Indian meals.',
    scanIngredients: 'Scan Ingredients',
    takePhoto: 'Take Photo',
    uploadImage: 'Upload Image',
    kitchenInventory: 'Kitchen Inventory',
    reviewItems: 'Review your items',
    addMissingItem: "Add missing item (e.g. 'Paneer')",
    noIngredientsDetected: 'No ingredients detected. Add manually or scan again.',
    donate: 'Donate',
    retake: 'Retake',
    generateRecipes: 'Generate Recipes',
    dietaryPreference: 'Dietary Preference',
    fresh: 'Fresh',
    useSoon: 'Use Soon',
    spoiling: 'Spoiling',
    standard: 'Standard',
    diabeticFriendly: 'Diabetic Friendly',
    heartHealthy: 'Heart Healthy',
    highProtein: 'High Protein',
    vegan: 'Vegan',
    jain: 'Jain',
    proChef: 'Pro Chef',
    desiDadi: 'Desi Dadi',
    hostelBro: 'Hostel Bro',
    regional: 'Regional',
    budget: 'Budget',
    ayurvedic: 'Ayurvedic',
    savedMoney: 'Saved',
    savedWaste: 'saved',
    cookingTime: 'Time',
    calories: 'Calories',
    difficulty: 'Difficulty',
    youHave: 'You Have',
    missing: 'Missing',
    getVia: 'Get items via Blinkit',
    startCooking: 'START COOKING',
    shareRecipe: 'Share Recipe',
    saveRecipe: 'Save Recipe',
    aiFoodStylist: 'AI Food Stylist',
    applyMagic: 'Apply Magic ✨',
    styling: 'Styling...',
    quickStyles: 'Quick Styles',
    aiStyled: 'AI Styled',
    step: 'Step',
    of: 'of',
    repeatStep: 'Repeat Step',
    speaking: 'Speaking...',
    voiceCommands: 'Voice Commands',
    listeningForCommands: '🎤 Listening for commands...',
    voiceCommandsPaused: 'Voice commands paused',
    finishCollectRewards: 'Finish & Collect Rewards',
    recipeComplete: 'Recipe Complete!',
    greenScore: 'Green Score',
    wasteSaved: 'Waste Saved',
    moneySaved: 'Money Saved',
    recipesCooked: 'Recipes Cooked',
    donations: 'Donations',
    loading: 'Loading...',
    analyzing: 'Analyzing ingredients...',
    generating: 'Generating recipes...',
    error: 'Error',
    tryAgain: 'Try Again',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    language: 'Language',
};

// Hindi translations
const hi: Translations = {
    appName: 'स्मार्टशेफ AI',
    appTagline: 'अपने फ्रिज की अव्यवस्था को स्वादिष्ट भारतीय व्यंजनों में बदलें।',
    scanIngredients: 'सामग्री स्कैन करें',
    takePhoto: 'फोटो लें',
    uploadImage: 'छवि अपलोड करें',
    kitchenInventory: 'रसोई सूची',
    reviewItems: 'अपनी वस्तुओं की समीक्षा करें',
    addMissingItem: "गायब आइटम जोड़ें (जैसे 'पनीर')",
    noIngredientsDetected: 'कोई सामग्री नहीं मिली। मैन्युअल रूप से जोड़ें या फिर से स्कैन करें।',
    donate: 'दान करें',
    retake: 'फिर से लें',
    generateRecipes: 'रेसिपी बनाएं',
    dietaryPreference: 'आहार प्राथमिकता',
    fresh: 'ताज़ा',
    useSoon: 'जल्द उपयोग करें',
    spoiling: 'खराब हो रहा है',
    standard: 'मानक',
    diabeticFriendly: 'मधुमेह अनुकूल',
    heartHealthy: 'हृदय स्वस्थ',
    highProtein: 'उच्च प्रोटीन',
    vegan: 'वीगन',
    jain: 'जैन',
    proChef: 'प्रो शेफ',
    desiDadi: 'देसी दादी',
    hostelBro: 'हॉस्टल ब्रो',
    regional: 'क्षेत्रीय',
    budget: 'बजट',
    ayurvedic: 'आयुर्वेदिक',
    savedMoney: 'बचत',
    savedWaste: 'बचाया',
    cookingTime: 'समय',
    calories: 'कैलोरी',
    difficulty: 'कठिनाई',
    youHave: 'आपके पास है',
    missing: 'गायब',
    getVia: 'ब्लिंकिट से मंगवाएं',
    startCooking: 'खाना बनाना शुरू करें',
    shareRecipe: 'रेसिपी शेयर करें',
    saveRecipe: 'रेसिपी सहेजें',
    aiFoodStylist: 'AI फूड स्टाइलिस्ट',
    applyMagic: 'जादू लगाएं ✨',
    styling: 'स्टाइल कर रहे हैं...',
    quickStyles: 'त्वरित शैलियाँ',
    aiStyled: 'AI स्टाइल्ड',
    step: 'चरण',
    of: 'का',
    repeatStep: 'चरण दोहराएं',
    speaking: 'बोल रहा है...',
    voiceCommands: 'वॉयस कमांड',
    listeningForCommands: '🎤 कमांड सुन रहे हैं...',
    voiceCommandsPaused: 'वॉयस कमांड रुके हुए हैं',
    finishCollectRewards: 'समाप्त करें और पुरस्कार प्राप्त करें',
    recipeComplete: 'रेसिपी पूरी हुई!',
    greenScore: 'ग्रीन स्कोर',
    wasteSaved: 'बर्बादी बचाई',
    moneySaved: 'पैसे बचाए',
    recipesCooked: 'रेसिपी बनाईं',
    donations: 'दान',
    loading: 'लोड हो रहा है...',
    analyzing: 'सामग्री विश्लेषण हो रहा है...',
    generating: 'रेसिपी बन रही हैं...',
    error: 'त्रुटि',
    tryAgain: 'पुनः प्रयास करें',
    close: 'बंद करें',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    language: 'भाषा',
};

// Odia translations
const or: Translations = {
    appName: 'ସ୍ମାର୍ଟଶେଫ୍ AI',
    appTagline: 'ଆପଣଙ୍କ ଫ୍ରିଜ୍ ଅବ୍ୟବସ୍ଥାକୁ ସ୍ୱାଦିଷ୍ଟ ଭାରତୀୟ ଖାଦ୍ୟରେ ପରିଣତ କରନ୍ତୁ।',
    scanIngredients: 'ସାମଗ୍ରୀ ସ୍କାନ କରନ୍ତୁ',
    takePhoto: 'ଫଟୋ ନିଅନ୍ତୁ',
    uploadImage: 'ଛବି ଅପଲୋଡ କରନ୍ତୁ',
    kitchenInventory: 'ରୋଷେଇ ଘର ସୂଚୀ',
    reviewItems: 'ଆପଣଙ୍କ ଜିନିଷ ଯାଞ୍ଚ କରନ୍ତୁ',
    addMissingItem: "ଗୁମ ଆଇଟମ ଯୋଡନ୍ତୁ (ଯଥା 'ପନିର')",
    noIngredientsDetected: 'କୌଣସି ସାମଗ୍ରୀ ମିଳିଲା ନାହିଁ। ହାତରେ ଯୋଡନ୍ତୁ କିମ୍ବା ପୁଣି ସ୍କାନ କରନ୍ତୁ।',
    donate: 'ଦାନ କରନ୍ତୁ',
    retake: 'ପୁଣି ନିଅନ୍ତୁ',
    generateRecipes: 'ରେସିପି ତିଆରି କରନ୍ତୁ',
    dietaryPreference: 'ଖାଦ୍ୟ ପସନ୍ଦ',
    fresh: 'ତାଜା',
    useSoon: 'ଶୀଘ୍ର ବ୍ୟବହାର',
    spoiling: 'ଖରାପ ହେଉଛି',
    standard: 'ସାଧାରଣ',
    diabeticFriendly: 'ମଧୁମେହ ଅନୁକୂଳ',
    heartHealthy: 'ହୃଦୟ ସ୍ୱାସ୍ଥ୍ୟକର',
    highProtein: 'ଉଚ୍ଚ ପ୍ରୋଟିନ',
    vegan: 'ଭେଗାନ',
    jain: 'ଜୈନ',
    proChef: 'ପ୍ରୋ ଶେଫ',
    desiDadi: 'ଦେଶୀ ଆଈ',
    hostelBro: 'ହଷ୍ଟେଲ ଭାଇ',
    regional: 'ଆଞ୍ଚଳିକ',
    budget: 'ବଜେଟ',
    ayurvedic: 'ଆୟୁର୍ବେଦିକ',
    savedMoney: 'ସଞ୍ଚୟ',
    savedWaste: 'ବଞ୍ଚାଇଲେ',
    cookingTime: 'ସମୟ',
    calories: 'କ୍ୟାଲୋରି',
    difficulty: 'କଠିନତା',
    youHave: 'ଆପଣଙ୍କ ପାଖରେ ଅଛି',
    missing: 'ଗୁମ',
    getVia: 'ବ୍ଲିଙ୍କିଟରୁ ଆଣନ୍ତୁ',
    startCooking: 'ରୋଷେଇ ଆରମ୍ଭ କରନ୍ତୁ',
    shareRecipe: 'ରେସିପି ସେୟାର କରନ୍ତୁ',
    saveRecipe: 'ରେସିପି ସେଭ କରନ୍ତୁ',
    aiFoodStylist: 'AI ଫୁଡ ଷ୍ଟାଇଲିଷ୍ଟ',
    applyMagic: 'ଜାଦୁ ଲଗାନ୍ତୁ ✨',
    styling: 'ଷ୍ଟାଇଲ ହେଉଛି...',
    quickStyles: 'ଦ୍ରୁତ ଶୈଳୀ',
    aiStyled: 'AI ଷ୍ଟାଇଲଡ',
    step: 'ପାହୁଣ୍ଡ',
    of: 'ର',
    repeatStep: 'ପାହୁଣ୍ଡ ପୁନରାବୃତ୍ତି',
    speaking: 'କହୁଛି...',
    voiceCommands: 'ଭଏସ କମାଣ୍ଡ',
    listeningForCommands: '🎤 କମାଣ୍ଡ ଶୁଣୁଛି...',
    voiceCommandsPaused: 'ଭଏସ କମାଣ୍ଡ ବନ୍ଦ',
    finishCollectRewards: 'ସମାପ୍ତ କରନ୍ତୁ ଏବଂ ପୁରସ୍କାର ନିଅନ୍ତୁ',
    recipeComplete: 'ରେସିପି ସମ୍ପୂର୍ଣ୍ଣ!',
    greenScore: 'ଗ୍ରୀନ ସ୍କୋର',
    wasteSaved: 'ନଷ୍ଟ ବଞ୍ଚାଇଲେ',
    moneySaved: 'ଟଙ୍କା ବଞ୍ଚାଇଲେ',
    recipesCooked: 'ରେସିପି ରାନ୍ଧିଲେ',
    donations: 'ଦାନ',
    loading: 'ଲୋଡ ହେଉଛି...',
    analyzing: 'ସାମଗ୍ରୀ ବିଶ୍ଳେଷଣ ହେଉଛି...',
    generating: 'ରେସିପି ତିଆରି ହେଉଛି...',
    error: 'ତ୍ରୁଟି',
    tryAgain: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    close: 'ବନ୍ଦ କରନ୍ତୁ',
    cancel: 'ବାତିଲ କରନ୍ତୁ',
    confirm: 'ନିଶ୍ଚିତ କରନ୍ତୁ',
    language: 'ଭାଷା',
};

// Hinglish translations (mix of Hindi and English)
const hinglish: Translations = {
    appName: 'SmartChef AI',
    appTagline: 'Apne fridge ki chaos ko tasty Indian khane mein badlo.',
    scanIngredients: 'Ingredients Scan Karo',
    takePhoto: 'Photo Lo',
    uploadImage: 'Image Upload Karo',
    kitchenInventory: 'Kitchen Inventory',
    reviewItems: 'Apne items check karo',
    addMissingItem: "Missing item add karo (jaise 'Paneer')",
    noIngredientsDetected: 'Koi ingredients nahi mila. Manually add karo ya phir se scan karo.',
    donate: 'Donate Karo',
    retake: 'Phir Se Lo',
    generateRecipes: 'Recipes Banao',
    dietaryPreference: 'Diet Preference',
    fresh: 'Fresh',
    useSoon: 'Jaldi Use Karo',
    spoiling: 'Kharab Ho Raha',
    standard: 'Standard',
    diabeticFriendly: 'Diabetes Friendly',
    heartHealthy: 'Heart Healthy',
    highProtein: 'High Protein',
    vegan: 'Vegan',
    jain: 'Jain',
    proChef: 'Pro Chef',
    desiDadi: 'Desi Dadi',
    hostelBro: 'Hostel Bro',
    regional: 'Regional',
    budget: 'Budget',
    ayurvedic: 'Ayurvedic',
    savedMoney: 'Saved',
    savedWaste: 'bachaya',
    cookingTime: 'Time',
    calories: 'Calories',
    difficulty: 'Level',
    youHave: 'Tumhare Paas Hai',
    missing: 'Missing',
    getVia: 'Blinkit se mangao',
    startCooking: 'COOKING SHURU KARO',
    shareRecipe: 'Recipe Share Karo',
    saveRecipe: 'Recipe Save Karo',
    aiFoodStylist: 'AI Food Stylist',
    applyMagic: 'Magic Lagao ✨',
    styling: 'Styling ho rahi hai...',
    quickStyles: 'Quick Styles',
    aiStyled: 'AI Styled',
    step: 'Step',
    of: 'of',
    repeatStep: 'Step Repeat Karo',
    speaking: 'Bol raha hai...',
    voiceCommands: 'Voice Commands',
    listeningForCommands: '🎤 Commands sun raha hai...',
    voiceCommandsPaused: 'Voice commands ruka hua hai',
    finishCollectRewards: 'Finish Karo & Rewards Lo',
    recipeComplete: 'Recipe Complete Ho Gayi!',
    greenScore: 'Green Score',
    wasteSaved: 'Waste Bachaya',
    moneySaved: 'Paise Bachaye',
    recipesCooked: 'Recipes Banayi',
    donations: 'Donations',
    loading: 'Load ho raha hai...',
    analyzing: 'Ingredients analyze ho rahe hain...',
    generating: 'Recipes ban rahi hain...',
    error: 'Error',
    tryAgain: 'Phir Se Try Karo',
    close: 'Band Karo',
    cancel: 'Cancel',
    confirm: 'Confirm',
    language: 'Bhasha',
};

// Urdu translations
const ur: Translations = {
    appName: 'سمارٹ شیف AI',
    appTagline: 'اپنے فریج کی بے ترتیبی کو لذیذ ہندوستانی کھانوں میں بدلیں۔',
    scanIngredients: 'اجزاء اسکین کریں',
    takePhoto: 'تصویر لیں',
    uploadImage: 'تصویر اپلوڈ کریں',
    kitchenInventory: 'کچن انوینٹری',
    reviewItems: 'اپنی اشیاء کا جائزہ لیں',
    addMissingItem: "غائب آئٹم شامل کریں (مثلاً 'پنیر')",
    noIngredientsDetected: 'کوئی اجزاء نہیں ملے۔ دستی طور پر شامل کریں یا دوبارہ اسکین کریں۔',
    donate: 'عطیہ کریں',
    retake: 'دوبارہ لیں',
    generateRecipes: 'ترکیبیں بنائیں',
    dietaryPreference: 'غذائی ترجیح',
    fresh: 'تازہ',
    useSoon: 'جلد استعمال کریں',
    spoiling: 'خراب ہو رہا ہے',
    standard: 'معیاری',
    diabeticFriendly: 'ذیابیطس دوست',
    heartHealthy: 'دل کے لیے صحت مند',
    highProtein: 'زیادہ پروٹین',
    vegan: 'ویگن',
    jain: 'جین',
    proChef: 'پرو شیف',
    desiDadi: 'دیسی دادی',
    hostelBro: 'ہوسٹل برو',
    regional: 'علاقائی',
    budget: 'بجٹ',
    ayurvedic: 'آیورویدک',
    savedMoney: 'بچت',
    savedWaste: 'بچایا',
    cookingTime: 'وقت',
    calories: 'کیلوریز',
    difficulty: 'مشکل',
    youHave: 'آپ کے پاس ہے',
    missing: 'غائب',
    getVia: 'بلنکٹ سے منگوائیں',
    startCooking: 'کھانا پکانا شروع کریں',
    shareRecipe: 'ترکیب شیئر کریں',
    saveRecipe: 'ترکیب محفوظ کریں',
    aiFoodStylist: 'AI فوڈ اسٹائلسٹ',
    applyMagic: 'جادو لگائیں ✨',
    styling: 'اسٹائل ہو رہا ہے...',
    quickStyles: 'فوری اسٹائلز',
    aiStyled: 'AI اسٹائلڈ',
    step: 'مرحلہ',
    of: 'کا',
    repeatStep: 'مرحلہ دہرائیں',
    speaking: 'بول رہا ہے...',
    voiceCommands: 'وائس کمانڈز',
    listeningForCommands: '🎤 کمانڈز سن رہا ہے...',
    voiceCommandsPaused: 'وائس کمانڈز رکے ہوئے ہیں',
    finishCollectRewards: 'ختم کریں اور انعامات لیں',
    recipeComplete: 'ترکیب مکمل!',
    greenScore: 'گرین سکور',
    wasteSaved: 'فضلہ بچایا',
    moneySaved: 'پیسے بچائے',
    recipesCooked: 'ترکیبیں پکائیں',
    donations: 'عطیات',
    loading: 'لوڈ ہو رہا ہے...',
    analyzing: 'اجزاء کا تجزیہ ہو رہا ہے...',
    generating: 'ترکیبیں بن رہی ہیں...',
    error: 'خرابی',
    tryAgain: 'دوبارہ کوشش کریں',
    close: 'بند کریں',
    cancel: 'منسوخ',
    confirm: 'تصدیق کریں',
    language: 'زبان',
};

// All translations
const translations: Record<Language, Translations> = {
    en,
    hi,
    or,
    hinglish,
    ur,
};

// Context
interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Translations;
    languages: LanguageInfo[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Provider
export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('smartchef-language');
        return (saved as Language) || 'en';
    });

    useEffect(() => {
        localStorage.setItem('smartchef-language', language);
        // Update document direction for RTL languages (Urdu)
        document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    }, [language]);

    const value: LanguageContextType = {
        language,
        setLanguage,
        t: translations[language],
        languages: LANGUAGES,
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

// Hook
export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

// Export translations for use in API calls
export const getLanguagePrompt = (lang: Language): string => {
    switch (lang) {
        case 'hi':
            return 'Respond in Hindi (हिंदी). Use Devanagari script.';
        case 'or':
            return 'Respond in Odia (ଓଡ଼ିଆ). Use Odia script.';
        case 'hinglish':
            return 'Respond in Hinglish (mix of Hindi and English). Use Roman script with Hindi words mixed in naturally.';
        case 'ur':
            return 'Respond in Urdu (اردو). Use Urdu script (Nastaliq).';
        case 'en':
        default:
            return 'Respond in English.';
    }
};
