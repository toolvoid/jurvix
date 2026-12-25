type SiteConfig = {
  name: string;
  url: string;
  description: string;
  email: string;
  socialImage: string;
  adsensePublisherId?: string;
};

export const site: SiteConfig = {
  name: 'Jurvix',
  url: 'https://jurvix.com',
  description: 'The latest in AI models, tools, research, and industry news, explained in plain English.',
  email: 'contact@jurvix.com',
  socialImage: '/images/jurvix-social.jpg',
  adsensePublisherId: '',
};
