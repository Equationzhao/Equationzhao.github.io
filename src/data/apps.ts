export type AppLink = {
	title: string;
	description: string;
	href: string;
	icon: string;
	external?: boolean;
};

export const apps: AppLink[] = [
	{
		title: 'CP Quick',
		description: '2-param Monod model — instant CP & W\' from 3-min and 12-min max power',
		href: '/apps/cp-calc',
		icon: '⚡',
	},
	{
		title: 'CP Pro',
		description: '3-param Morton model — simulated annealing fit with outlier detection, training zones & power curve',
		href: '/apps/power-model',
		icon: '🚴',
	},
	{
		title: 'Performance Predict',
		description: 'Cycling segment time predictor with power, grade, wind and drafting inputs',
		href: 'https://equationzhao.github.io/performance-predict/',
		icon: '📈',
		external: true,
	},
	{
		title: 'Wuhun',
		description: '斗罗大陆先天武魂与先天魂力测试',
		href: 'https://equationzhao.github.io/wuhun/',
		icon: '🔮',
		external: true,
	},
	{
		title: 'PaceLab',
		description: '乳酸阶梯测试工作台：控制 ERG 骑行台、记录乳酸与心率，并导出 FIT、CSV 和 JSON。',
		href: 'https://equationzhao.github.io/pacelab/',
		icon: '🧪',
		external: true,
	},
	{
		title: 'Ember Vault',
		description: '无字像素横版 Roguelite。冲刺闪避、连斩清怪，选择强化迎战地牢首领。',
		href: '/apps/ember-vault/',
		icon: '🔥',
	},
];
