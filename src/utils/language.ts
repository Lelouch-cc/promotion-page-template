import i18n from "@/i18n";
import { useSearchParams } from "next/navigation";

export function initLanguale() {
	const searchParams = useSearchParams();
	const lang = searchParams.get("lang");

	if (lang) {
		localStorage.setItem("language", lang);
		i18n.changeLanguage(lang);
	} else {
		const lang = localStorage.getItem("language");
		if (lang) {
			i18n.changeLanguage(lang);
		} else {
			i18n.changeLanguage("en");
		}
	}
}
