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

    // Footer
    copyright: 'Todos os direitos reservados.'
  }
};
