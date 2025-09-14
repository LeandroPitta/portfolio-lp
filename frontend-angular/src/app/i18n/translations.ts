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

  // Budget
  budgetTitle: string;
  budgetDescription1: string;
  budgetDescription2: string;
  budgetDescription3: string;
  budgetClickToAccess: string;
  budgetAccessGithub: string;

  // Contratos
  contratosTitle: string;
  contratosDescription1: string;
  contratosDescription2: string;
  contratosDescription3: string;
  contratosClickToAccess: string;
  contratosAccessGithub: string;

  // Contabilizar
  contabilizarTitle: string;
  contabilizarDescription1: string;
  contabilizarDescription2: string;
  contabilizarDescription3: string;
  contabilizarClickToAccess: string;
  contabilizarAccessGithub: string;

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
    description: 'Mid-Level Full Stack Developer with over 3 years of experience in web projects, specializing in Java, Spring, and Angular. I have expertise in building scalable applications and maintaining complex systems, applying agile methodologies. I aim to consolidate my career as a Mid-Level Software Engineer, expanding my back-end and system architecture knowledge while maintaining a strong focus on front-end development with Angular and TypeScript.',
    mainStacks: 'Main stacks:',

    // Experience
    experienceTitle: 'Full Stack Developer Experience',
    experienceDescription1: 'Over the past two years, I have been working on the development and maintenance of desktop applications for Caixa Econômica Federal\'s digital channels. These applications are used by millions of users daily, which has provided me with a unique experience in developing mission-critical systems.',
    experienceDescription2: 'During this period, I acquired expertise in working with highly sensitive services regarding security and availability, developing robust solutions that ensure the continuity of digital banking services for millions of users.',

    // Budget
    budgetTitle: 'Budget Manager Project',
    budgetDescription1: 'Budget Manager is a personal study project developed to practice and learn about building full-stack web applications. It uses Java with Spring Boot for the backend, Angular for the frontend, and PostgreSQL as the database.',
    budgetDescription2: 'The backend leverages Spring Data JPA for database interactions and Spring Web for building RESTful APIs, handling business logic and data processing. The frontend uses Angular for dynamic and responsive web applications with TypeScript for type safety.',
    budgetDescription3: 'The application uses PostgreSQL to store financial data including user information, transactions, budgets, and categories, with a schema designed for data integrity and efficient querying.',
    budgetClickToAccess: 'Click here to access the site',
    budgetAccessGithub: 'Access the project on GitHub',

    // Contratos
    contratosTitle: 'Contract Manager Project',
    contratosDescription1: 'The Contract Manager is a personal study project developed to practice and learn about building full-stack web applications. Built using Java with Spring Boot for the backend, Angular for the frontend, and PostgreSQL as the database.',
    contratosDescription2: 'The backend leverages Spring Data JPA for database interactions and Spring Web for building RESTful APIs, handling business logic and data processing. The application follows a multi-tier architecture ensuring separation of concerns and scalability.',
    contratosDescription3: 'The application uses PostgreSQL to store contract data including user information, transactions, contracts, and categories, with a schema designed for data integrity and efficient querying.',
    contratosClickToAccess: 'Click here to access the site',
    contratosAccessGithub: 'Access the project on GitHub',

    // Contabilizar
    contabilizarTitle: 'Contabilizar Project',
    contabilizarDescription1: 'Contabilizar is a personal study project developed to practice and learn about building full-stack web applications. The application follows a component-based architecture, ensuring separation of concerns and scalability.',
    contabilizarDescription2: 'The frontend leverages Angular Material for UI components and PrimeNG for advanced data table functionalities. The backend API is developed using Spring Boot with PostgreSQL database for robust data management.',
    contabilizarDescription3: 'The application handles user interactions, displays financial data, and communicates with the backend API through RESTful services.',
    contabilizarClickToAccess: 'Click here to access the site',
    contabilizarAccessGithub: 'Access the project on GitHub',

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
    description: 'Desenvolvedor Full Stack Pleno com mais de 3 anos de experiência em projetos web, atuando principalmente com Java, Spring e Angular. Tenho experiência no desenvolvimento de aplicações escaláveis e manutenção de sistemas complexos, aplicando metodologias ágeis. Busco consolidar minha carreira como Engenheiro de Software Pleno, ampliando conhecimentos em back-end e arquitetura de sistemas, sem abrir mão da atuação no front-end com Angular e TypeScript.',
    mainStacks: 'Principais stacks:',

    // Experience
    experienceTitle: 'Experiência Desenvolvedor Full Stack',
    experienceDescription1: 'Nos últimos dois anos, tenho trabalhado no desenvolvimento e manutenção das aplicações desktop dos canais digitais da Caixa Econômica Federal. Essas aplicações são utilizadas por milhões de usuários diariamente, o que me proporcionou uma experiência única no desenvolvimento de sistemas de missão crítica.',
    experienceDescription2: 'Durante este período, adquiri expertise em trabalhar com serviços altamente sensíveis em relação à segurança e disponibilidade, desenvolvendo soluções robustas que garantem a continuidade dos serviços bancários digitais para milhões de usuários.',

    // Budget
    budgetTitle: 'Projeto Budget Manager',
    budgetDescription1: 'O Budget Manager é um projeto pessoal de estudos desenvolvido com o objetivo de praticar e aprender sobre o desenvolvimento de aplicações web completas. Ele utiliza Java com Spring Boot no backend, Angular no frontend e PostgreSQL como banco de dados.',
    budgetDescription2: 'O backend utiliza Spring Data JPA para interações com banco de dados e Spring Web para construir APIs RESTful, gerenciando lógica de negócio e processamento de dados. O frontend usa Angular para aplicações web dinâmicas e responsivas com TypeScript para segurança de tipos.',
    budgetDescription3: 'A aplicação usa PostgreSQL para armazenar dados financeiros incluindo informações de usuário, transações, orçamentos e categorias, com um esquema projetado para integridade de dados e consultas eficientes.',
    budgetClickToAccess: 'Clique aqui para acessar o site',
    budgetAccessGithub: 'Acessar o projeto no GitHub',

    // Contratos
    contratosTitle: 'Projeto Gerenciador de Contratos',
    contratosDescription1: 'O Gerenciador de Contratos é um projeto pessoal de estudos desenvolvido com o objetivo de praticar e aprender sobre o desenvolvimento de aplicações web completas. Construído usando Java com Spring Boot no backend, Angular no frontend e PostgreSQL como banco de dados.',
    contratosDescription2: 'O backend utiliza Spring Data JPA para interações com banco de dados e Spring Web para construir APIs RESTful, gerenciando lógica de negócio e processamento de dados. A aplicação segue uma arquitetura multi-camadas garantindo separação de responsabilidades e escalabilidade.',
    contratosDescription3: 'A aplicação usa PostgreSQL para armazenar dados de contratos incluindo informações de usuário, transações, contratos e categorias, com um esquema projetado para integridade de dados e consultas eficientes.',
    contratosClickToAccess: 'Clique aqui para acessar o site',
    contratosAccessGithub: 'Acessar o projeto no GitHub',

    // Contabilizar
    contabilizarTitle: 'Projeto Contabilizar',
    contabilizarDescription1: 'O Contabilizar é um projeto pessoal de estudos desenvolvido com o objetivo de praticar e aprender sobre o desenvolvimento de aplicações web completas. A aplicação segue uma arquitetura baseada em componentes, garantindo separação de responsabilidades e escalabilidade.',
    contabilizarDescription2: 'O frontend utiliza Angular Material para componentes de UI e PrimeNG para funcionalidades avançadas de tabelas de dados. A API backend é desenvolvida usando Spring Boot com banco de dados PostgreSQL para gestão robusta de dados.',
    contabilizarDescription3: 'A aplicação gerencia interações do usuário, exibe dados financeiros e se comunica com a API backend através de serviços RESTful.',
    contabilizarClickToAccess: 'Clique aqui para acessar o site',
    contabilizarAccessGithub: 'Acessar o projeto no GitHub',

    // Footer
    copyright: 'Todos os direitos reservados.'
  }
};
