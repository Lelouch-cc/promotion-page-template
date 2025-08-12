"use client";

import { create } from "zustand";

interface PostbackState {
	// 状态
	cid: string | null;
	hit: string | null;

	// 设置方法
	setCid: (cid: string | null) => void;
	setHit: (hit: string | null) => void;

	// 功能方法
	initFromUrl: () => void;
	sendPostback: () => void;
}

const usePostbackStore = create<PostbackState>((set: any, get: any) => ({
	// 状态
	cid: null,
	hit: null,

	// 设置方法
	setCid: (cid: any) => set({ cid }),
	setHit: (hit: any) => set({ hit }),

	// 功能方法
	initFromUrl: () => {
		if (typeof window === "undefined") return;

		const url = new URL(window.location.href);
		const cidParam = url.searchParams.get("cid");
		const hitParam = url.searchParams.get("hit");

		if (cidParam) {
			set({ cid: cidParam });
			console.log("获取到 cid 参数:", cidParam);
		}

		if (hitParam) {
			set({ hit: hitParam });
			console.log("获取到 hit 参数:", hitParam);
		}
	},

	sendPostback: () => {
		const { cid, hit } = get();

		if (cid) {
			// 发送 cid 回传请求
			fetch(`https://gifft.shpesp.xyz/postback?cid=${cid}`)
				.then(() => console.log("cid 回传成功"))
				.catch((error) => console.error("cid 回传失败:", error));
		}

		if (hit) {
			// 发送 hit 回传请求
			fetch(`https://speaknow1.shop/pb/?hit=${hit}`)
				.then(() => console.log("hit 回传成功"))
				.catch((error) => console.error("hit 回传失败:", error));
		}
	},
}));

export default usePostbackStore;
