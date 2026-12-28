export type SocialName =
	| 'Facebook'
	| 'Instagram'
	| 'WhatsApp'
	| 'TikTok'
	| 'X'
	| 'YouTube';

export interface SocialLink {
	name: SocialName;
	href: string;
}

// They come from the environment so the handles are never hardcoded in the repo
const facebookUser = String(import.meta.env.VITE_FACEBOOK_USER ?? '').trim();
const instagramUser = String(import.meta.env.VITE_INSTAGRAM_USER ?? '').trim();
const tiktokUser = String(import.meta.env.VITE_TIKTOK_USER ?? '').trim();
const xUser = String(import.meta.env.VITE_X_USER ?? '').trim();
const youtubeUser = String(import.meta.env.VITE_YOUTUBE_USER ?? '').trim();
// wa.me only accepts digits, so spaces, dashes and the country plus are dropped
const whatsappNumber = String(import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(
	/\D/g,
	'',
);

export const SOCIAL_LINKS: SocialLink[] = [
	...(facebookUser
		? [
				{
					name: 'Facebook' as SocialName,
					// A numeric value is a profile id (profile.php?id=), otherwise it is a username
					href: /^\d+$/.test(facebookUser)
						? `https://www.facebook.com/profile.php?id=${facebookUser}`
						: `https://www.facebook.com/${encodeURIComponent(facebookUser)}/`,
				},
			]
		: []),
	...(instagramUser
		? [{name: 'Instagram' as SocialName, href: `https://www.instagram.com/${instagramUser}/`}]
		: []),
	...(whatsappNumber
		? [{name: 'WhatsApp' as SocialName, href: `https://wa.me/${whatsappNumber}`}]
		: []),
	...(tiktokUser
		? [{name: 'TikTok' as SocialName, href: `https://www.tiktok.com/@${tiktokUser}`}]
		: []),
	...(xUser
		? [{name: 'X' as SocialName, href: `https://x.com/${xUser}`}]
		: []),
	...(youtubeUser
		? [
				{
					name: 'YouTube' as SocialName,
					href: `https://www.youtube.com/@${encodeURIComponent(youtubeUser)}`,
				},
			]
		: []),
];
