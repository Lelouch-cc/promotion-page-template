"use client";

import { useCallback } from "react";
import useGoogleAds from "./useGoogleAds";
import useFacebookAds from "./useFacebookAds";
import usePostback from "./usePostback";
import Constants from "../constants/constants";

/**
 * 导航和跳转相关的 hook
 * 集中管理所有跳转逻辑和相关的事件跟踪
 */
export default function useSendAdLink() {
	// 获取各种跟踪和分析的 hooks
	const { sendPostback } = usePostback();
	const { trackPurchase } = useFacebookAds();
	const { trackConversion } = useGoogleAds();

	// 记录触发的log事件
	const sendAdsLinkLog = useCallback((eventName: string) => {
		// 检查是否已经发送过日志
		const storageKey = `pn_${Constants.fromType}_sent_${eventName}`;

		// 只在客户端环境下执行
		if (typeof window !== "undefined") {
			// 检查本地存储中是否已经记录过该事件
			const hasSent = localStorage.getItem(storageKey);
			console.log("hasSent:", hasSent, "====", hasSent !== "1");

			if (hasSent !== "1") {
				// 发送购物事件
				trackPurchase();

				// 记录 Google 转化事件
				trackConversion();
				// 发送回传数据
				sendPostback();

				// 在本地存储中标记该事件已发送
				localStorage.setItem(storageKey, "1");
			}
		}
	}, []);

	return {
		sendAdsLinkLog,
	};
}
