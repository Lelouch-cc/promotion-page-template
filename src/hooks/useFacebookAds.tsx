"use client";

import Constants from "../constants/constants";

// 声明全局 fbq 函数类型
declare global {
	interface Window {
		fbq: any;
		_fbq: any;
	}
}

export default function useFacebookAds() {
	/**
	 * 初始化 Facebook Pixel
	 */
	const initFacebookPixel = (id: string | null) => {
		if (Constants.fbPixelInitialized || typeof window === "undefined") {
			console.log("Facebook Pixel reinitialized");
			return;
		}

		if (!id) {
			console.log("Facebook Pixel id is empty");
			return;
		}

		Constants.FB_PIXEL_ID = id;

		// 动态添加 Facebook Pixel 初始化代码
		// 使用 void 运算符避免 TypeScript 错误
		void (function (f: any, b: Document, e: string, v: string) {
			if (f.fbq) return;
			const n: any = (f.fbq = function () {
				n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
			});
			if (!f._fbq) f._fbq = n;
			n.push = n;
			n.loaded = true;
			n.version = "2.0";
			n.queue = [];
			const t = b.createElement(e) as HTMLScriptElement;
			t.async = true;
			t.src = v;
			const s = b.getElementsByTagName(e)[0];
			s.parentNode?.insertBefore(t, s);
		})(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

		// 初始化 Pixel
		window.fbq("init", Constants.FB_PIXEL_ID);

		// 跟踪页面浏览事件
		window.fbq("track", "PageView");

		// 添加 noscript 像素跟踪
		const noscript = document.createElement("noscript");
		const img = document.createElement("img");
		img.height = 1;
		img.width = 1;
		img.style.display = "none";
		img.src = `https://www.facebook.com/tr?id=${Constants.FB_PIXEL_ID}&ev=PageView&noscript=1`;
		noscript.appendChild(img);
		document.head.appendChild(noscript);

		console.log("Facebook Pixel init");
		Constants.fbPixelInitialized = true;
	};

	/**
	 * 跟踪自定义事件
	 * @param {string} eventName 事件名称
	 * @param {object} params 事件参数
	 */
	const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
		if (!Constants.fbPixelInitialized && typeof window !== "undefined") {
			return;
		}

		if (typeof window !== "undefined" && window.fbq) {
			// 添加默认参数
			const eventParams = {
				...params,
				page: params.page || `${Constants.fromType}_page`,
				timestamp: new Date().toISOString(),
			};

			// 跟踪自定义事件
			window.fbq("trackCustom", eventName, eventParams);

			console.log(`track custom event: ${eventName}`, eventParams);
		}
	};

	const trackPurchase = () => {
		if (!Constants.fbPixelInitialized && typeof window !== "undefined") {
			return;
		}

		if (typeof window !== "undefined" && window.fbq) {
			window.fbq("track", "Purchase", { value: 1.0, currency: "USD" });

			console.log(`track purchase event`);
		}
	};

	/**
	 * 添加 ViewContent 事件
	 * @param {object} params 事件参数
	 */
	const trackViewContent = (params: Record<string, any> = {}) => {
		if (!Constants.fbPixelInitialized && typeof window !== "undefined") {
			return;
		}

		if (typeof window !== "undefined" && window.fbq) {
			// 添加默认参数
			const eventParams = {
				...params,
				page: params.page || `${Constants.fromType}_page`,
				timestamp: new Date().toISOString(),
			};

			// 跟踪 ViewContent 事件
			window.fbq("track", "ViewContent", eventParams);
			console.log(`track view content event`, eventParams);
		}
	};

	return {
		initFacebookPixel,
		trackEvent,
		trackPurchase,
		trackViewContent,
	};
}
