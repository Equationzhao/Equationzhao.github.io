export type AppLink = {
	title: string;
	description: string;
	href: string;
	action: string;
	category: '骑行工具' | '游戏';
	screenshot: string;
	screenshotAlt: string;
	art: 'blue' | 'green' | 'slate' | 'ember' | 'violet';
	reload?: boolean;
};

export const apps = [
	{
		title: 'PaceLab',
		description: '做乳酸阶梯测试，控制骑行台并记录乳酸和心率。',
		href: 'https://equationzhao.github.io/pacelab/',
		action: '打开测试工作台',
		category: '骑行工具',
		screenshot: '/projects/pacelab.webp',
		screenshotAlt: 'PaceLab 的乳酸阶梯测试工作台',
		art: 'blue',
		reload: true,
	},
	{
		title: 'CP Pro',
		description: '用多组最大功率记录拟合功率曲线，查看 CP、W′ 和训练区间。',
		href: '/apps/power-model/',
		action: '打开工具',
		category: '骑行工具',
		screenshot: '/projects/cp-pro.webp',
		screenshotAlt: 'CP Pro 显示拟合结果与功率时长曲线',
		art: 'slate',
	},
	{
		title: 'Ember Vault',
		description: '像素横版动作游戏。用冲刺躲开攻击，迎战地牢首领。',
		href: '/apps/ember-vault/',
		action: '开始游戏',
		category: '游戏',
		screenshot: '/projects/ember-vault.webp',
		screenshotAlt: 'Ember Vault 的像素地牢实机画面',
		art: 'ember',
		reload: true,
	},
	{
		title: 'CP Quick',
		description: '输入 3 分钟和 12 分钟功率，估算 CP 与 W′。',
		href: '/apps/cp-calc/',
		action: '打开工具',
		category: '骑行工具',
		screenshot: '/projects/cp-quick.webp',
		screenshotAlt: 'CP Quick 的功率输入与计算结果',
		art: 'blue',
	},
	{
		title: 'Performance Predict',
		description: '给定功率、坡度和风况，估算骑行用时。',
		href: 'https://equationzhao.github.io/performance-predict/',
		action: '打开工具',
		category: '骑行工具',
		screenshot: '/projects/performance-predict.webp',
		screenshotAlt: 'Performance Predict 的路线参数与预测结果',
		art: 'green',
		reload: true,
	},
	{
		title: 'Wuhun',
		description: '测测你在斗罗大陆的先天武魂与先天魂力。',
		href: 'https://equationzhao.github.io/wuhun/',
		action: '开始测试',
		category: '游戏',
		screenshot: '/projects/wuhun.webp',
		screenshotAlt: 'Wuhun 的武魂觉醒测试入口',
		art: 'violet',
		reload: true,
	},
] satisfies AppLink[];

export const featuredApps = apps.slice(0, 3);
