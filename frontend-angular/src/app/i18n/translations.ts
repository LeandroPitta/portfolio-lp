export interface Translation {
  // Header
  home: string;
  experience: string;
  budgetProject: string;
  contabilizarProject: string;
  contratosProject: string;

  // Home
  name: string;
  profession: string;
  description: string;
  mainStacks: string;

  // Experience
  experienceTitle: string;
  experienceDescription1: string;
  experienceDescription2: string;

  // Footer
  copyright: string;


  [key: string]: string;
}

export const translations: { [key: string]: Translation } = {
  'en': {
    // Header
    home: 'Home',
    experience: 'Experience',
    budgetProject: 'Budget Project',
    contabilizarProject: 'Contabilizar Project',
    contratosProject: 'Contratos Project',

    // Home
    name: 'Leandro Pitta',
    profession: 'Full Stack Developer',
    description: 'I am a developer passionate about creating complete and efficient solutions, combining the best of frontend and backend. With expertise in modern technologies, I transform ideas into robust and intuitive applications, always striving for excellence in every line of code.',
    mainStacks: 'Main stacks:',

    // Experience
    experienceTitle: 'Full Stack Developer Experience',
    experienceDescription1: 'Over the past two years, I have been working on the development and maintenance of desktop applications for Caixa Econômica Federal\'s digital channels. These applications are used by millions of users daily, which has provided me with a unique experience in developing mission-critical systems.',
    experienceDescription2: 'During this period, I acquired expertise in working with highly sensitive services regarding security and availability, developing robust solutions that ensure the continuity of digital banking services for millions of users.',

    // Footer
    copyright: 'All rights reserved.'
  },
  'pt-br': {
    // Header
    home: 'Início',
    experience: 'Experiência',
    budgetProject: 'Projeto Budget',
    contabilizarProject: 'Projeto Contabilizar',
    contratosProject: 'Projeto Contratos',

    // Home
    name: 'Leandro Pitta',
    profession: 'Desenvolvedor Full Stack',
    description: 'Sou um desenvolvedor apaixonado por criar soluções completas e eficientes, combinando o melhor do frontend e backend. Com expertise em tecnologias modernas, transformo ideias em aplicações robustas e intuitivas, sempre buscando a excelência em cada linha de código.',
    mainStacks: 'Principais stacks:',

    // Experience
    experienceTitle: 'Experiência Desenvolvedor Full Stack',
    experienceDescription1: 'Nos últimos dois anos, tenho trabalhado no desenvolvimento e manutenção das aplicações desktop dos canais digitais da Caixa Econômica Federal. Essas aplicações são utilizadas por milhões de usuários diariamente, o que me proporcionou uma experiência única no desenvolvimento de sistemas de missão crítica.',
    experienceDescription2: 'Durante este período, adquiri expertise em trabalhar com serviços altamente sensíveis em relação à segurança e disponibilidade, desenvolvendo soluções robustas que garantem a continuidade dos serviços bancários digitais para milhões de usuários.',

    // Footer
    copyright: 'Todos os direitos reservados.'
  }
};
