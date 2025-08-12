"use client";

import { useEffect } from "react";
import usePostbackStore from "./usePostbackStore";
import { useSearchParams } from "next/navigation";

/**
 * usePostback hook 用于在组件中初始化和使用 postback 功能
 * 这是一个便捷的包装器，自动初始化 URL 参数并提供 sendPostback 方法
 */
export default function usePostback() {
	const searchParams = useSearchParams();
	const { cid, hit, setCid, setHit, sendPostback } = usePostbackStore();

	// 初始化时获取 URL 参数
	useEffect(() => {
		const cidParam = searchParams.get("cid");
		const hitParam = searchParams.get("hit");

		if (cidParam) {
			setCid(cidParam);
			console.log("获取到 cid 参数:", cidParam);
		}

		if (hitParam) {
			setHit(hitParam);
			console.log("获取到 hit 参数:", hitParam);
		}
	}, [searchParams, setCid, setHit]);

	return {
		cid,
		hit,
		sendPostback,
	};
}
