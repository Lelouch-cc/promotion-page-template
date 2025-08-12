"use client";

import Constants from "../constants/constants";

// 声明全局 gtag 函数类型
declare global {
	interface Window {
		dataLayer: any[];
		gtag: (...args: any[]) => void;
	}
}

/**
 * 自定义钩子函数，用于处理 Google Ads 广告跟踪
 */
export default function useGoogleAds() {
	/**
	 * 初始化 Google Ads 跟踪
	 */
	const initGoogleAds = (id: string | null, event: string | null) => {
		if (Constants.googleAdsInitialized || typeof window === "undefined") {
			console.log("Google Ads reinitialized");
			return;
		}

		if (!id || !event) {
			console.log("Google Ads id or event is empty");
			return;
		}

		Constants.GOOGLE_ADS_ID = id;
		Constants.GOOGLE_CONVERSION_EVENT = event;

		// 创建 Google Ads 脚本
		const gtagScript = document.createElement("script");
		gtagScript.async = true;
		gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${Constants.GOOGLE_ADS_ID}`;
		document.head.appendChild(gtagScript);

		// 初始化 dataLayer
		window.dataLayer = window.dataLayer || [];

		// 定义 gtag 函数
		function gtag(...args: any[]) {
			window.dataLayer.push(arguments);
		}
		window.gtag = gtag;

		// 配置 Google Ads
		window.gtag("js", new Date());
		window.gtag("config", Constants.GOOGLE_ADS_ID);

		console.log("Google Ads init");
		Constants.googleAdsInitialized = true;
	};

	/**
	 * 跟踪转化事件，用于处理 Google Ads 转化跟踪，需要在 Google 先创建事件
	 * @param {object} params 可选的事件参数
	 */
	const trackConversion = (params: Record<string, any> = {}) => {
		if (!Constants.googleAdsInitialized && typeof window !== "undefined") {
			return;
		}

		if (typeof window !== "undefined" && window.gtag) {
			// 添加默认参数
			const eventParams = {
				send_to: `${Constants.GOOGLE_ADS_ID}/${Constants.GOOGLE_CONVERSION_EVENT}`,
				...params,
			};

			// 跟踪转化事件
			window.gtag("event", "conversion", eventParams);
			console.log("track Google Ads conversion", eventParams);
		}
	};

	/**
	 * 跟踪自定义事件
	 * @param {string} eventName 事件名称
	 * @param {object} params 事件参数
	 */
	const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
		if (!Constants.googleAdsInitialized && typeof window !== "undefined") {
			return;
		}

		if (typeof window !== "undefined" && window.gtag) {
			// 跟踪自定义事件
			window.gtag("event", eventName, params);
			console.log(`track Google Ads event: ${eventName}`, params);
		}
	};

	return {
		initGoogleAds,
		trackConversion,
		trackEvent,
	};
}
