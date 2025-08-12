import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// 这里引入不同的多语言文件
import enTranslation from "./locales/en.json";

i18n.use(initReactI18next).init({
	resources: {
		en: {
			translation: enTranslation,
		},
	},
	lng: "en",
	fallbackLng: "en",
	interpolation: {
		escapeValue: false,
	},
});

export default i18n;
