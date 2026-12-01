const startDate = new Date('2019-08-01');
const yearsExp = Math.floor((new Date().getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));

export const profile = {
  name: 'Angga Radifan Sumarna',
  title: 'Software Engineer',
  bio: `I have ${yearsExp}+ years of experience building interfaces, APIs, and deployment workflows for products in digital trust, healthcare, and finance.`,
  cv: 'https://assets.radifans.my.id/Angga-Radifan-Sumarna-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/anggaradifans/',
  github: 'https://github.com/anggaradifans',
  email: 'anggaradifans@gmail.com',
  site: 'https://www.radifans.my.id',
};
