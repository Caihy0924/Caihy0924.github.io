/**
 * 友情链接数据配置（结构与 Mizuki 同款，便于互相迁移）。
 * 用于管理友情链接页面的数据：src/pages/friends.astro → organisms/FriendSection。
 *
 * 添加友链：在 friendsData 中追加一项即可，页面 / 筛选标签自动生成。
 * tags 会聚合为页面顶部的筛选 chip（OR 命中：选中多个标签时命中任一即显示）。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "Fuwari",
		imgurl: "https://github.com/saicaca.png",
		desc: "简洁好看的 Astro 博客主题",
		siteurl: "https://github.com/saicaca/fuwari",
		tags: ["Astro", "Theme"],
	},
	{
		id: 2,
		title: "Firefly",
		imgurl: "https://github.com/CuteLeaf.png",
		desc: "清新而富有表现力的 Astro 博客主题",
		siteurl: "https://github.com/CuteLeaf/Firefly",
		tags: ["Astro", "Theme"],
	},
	{
		id: 3,
		title: "Shirone",
		imgurl: "https://github.com/LyraVoid.png",
		desc: "Material 3 Expressive 风格的 Astro 博客主题",
		siteurl: "https://github.com/LyraVoid/Shirone",
		tags: ["Astro", "Theme", "M3E"],
	},
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
