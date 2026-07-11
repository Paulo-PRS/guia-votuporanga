import React, { useState, useEffect } from 'react';

// --- SEED DATA (DADOS INICIAIS IGUAIS AO NOSSO POSTGRESQL) ---
const INITIAL_LOCAIS = [
  {
    id: 1,
    nome: 'Parque da Cultura',
    categoria: 'Parques e Praças',
    endereco: 'Av. Francisco Ramalho de Mendonça, 3112 - Jardim Alvorada',
    latitude: -20.4132,
    longitude: -49.9725,
    descricao: 'Principal ponto de lazer ao ar livre da cidade, contando com ciclovia, pista de caminhada, anfiteatro aberto, parquinho infantil e beira de lago.',
    horario: 'Aberto 24 horas',
    custo: 'Gratuito',
    contato: '(17) 3405-9750',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: true,
      banheiros: true,
      bebedouros: true,
      pet_friendly: true,
      estacionamento: true,
      parquinho: true,
      quadras: false
    }
  },
  {
    id: 2,
    nome: 'Horto Florestal Sergio Ramalho Matta',
    categoria: 'Parques e Praças',
    endereco: 'Estrada Municipal Herbert de Souza, s/n',
    latitude: -20.3985,
    longitude: -49.9542,
    descricao: 'Área de preservação ambiental com trilhas na mata, lagos e uma vasta biodiversidade regional. Perfeito para passeios em família e piqueniques.',
    horario: 'Terça a Domingo, das 08:00 às 17:00',
    custo: 'Gratuito',
    contato: '(17) 3405-9700',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: true,
      bebedouros: false,
      pet_friendly: true,
      estacionamento: true,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 3,
    nome: 'Centro de Convenções Nelson Camargo',
    categoria: 'Cultura',
    endereco: 'Av. Dos Bancários, 3299 - Jardim Alvorada',
    latitude: -20.4128,
    longitude: -49.9712,
    descricao: 'Espaço cultural moderno utilizado para peças de teatro, apresentações musicais, palestras e eventos corporativos de grande porte.',
    horario: 'Conforme programação dos eventos',
    custo: 'Variável',
    contato: '(17) 3405-9750',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: true,
      banheiros: true,
      bebedouros: true,
      pet_friendly: false,
      estacionamento: true,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 4,
    nome: 'Complexo Esportivo Ronaldo Russ',
    categoria: 'Esportes',
    endereco: 'Rua Bahia, 300 - Jardim América',
    latitude: -20.4165,
    longitude: -49.9680,
    descricao: 'Complexo esportivo completo com quadras de tênis, futsal, basquete e vôlei. Ideal para treinos em equipe e competições municipais.',
    horario: 'Segunda a Sexta: 08:00 - 22:00 | Finais de semana: 09:00 - 18:00',
    custo: 'R$ 80,00 (aluguel de quadra)',
    contato: '(17) 3405-8800',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: true,
      banheiros: true,
      bebedouros: true,
      pet_friendly: false,
      estacionamento: true,
      parquinho: false,
      quadras: true
    }
  },
  {
    id: 5,
    nome: 'Pista de Skate Votu Ramps',
    categoria: 'Esportes',
    endereco: 'Av. Senador José Ermiriés de Moraes, 1500 - Vila Óscar',
    latitude: -20.4240,
    longitude: -49.9600,
    descricao: 'Pista moderna de skate com rampas de vários níveis, apropriada para iniciantes e profissionais. Comunidade ativa de skatistas.',
    horario: 'Aberto 24 horas',
    custo: 'Gratuito',
    contato: '(17) 3405-7700',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: true,
      bebedouros: false,
      pet_friendly: true,
      estacionamento: true,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 6,
    nome: 'CRAS Norte "Anna Ferreira de Queiroz"',
    categoria: 'Assistência Social',
    endereco: 'Rua João Lopes Rodrigues, 1866 – Jabuticabeiras, Votuporanga/SP, CEP 15.503-318',
    latitude: null,
    longitude: null,
    descricao: 'Centro de Referência de Assistência Social (CRAS) que atende famílias em situação de vulnerabilidade social na região norte da cidade.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3422-4058 | crasnorte@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 7,
    nome: 'CRAS Sul "Osmar Pereira"',
    categoria: 'Assistência Social',
    endereco: 'Rua Antônio Alves da Silveira Junior, 2984 – São João, Votuporanga/SP, CEP 15.501-202',
    latitude: null,
    longitude: null,
    descricao: 'Centro de Referência de Assistência Social (CRAS) que atende famílias em situação de vulnerabilidade social na região sul da cidade.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3421-7624 | crassul@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 8,
    nome: 'CRAS Leste "Isabella Silva Godoy"',
    categoria: 'Assistência Social',
    endereco: 'Rua Parecis, 100 – São Cosme, Votuporanga/SP, CEP 15.504-115',
    latitude: null,
    longitude: null,
    descricao: 'Centro de Referência de Assistência Social (CRAS) que atende famílias em situação de vulnerabilidade social na região leste da cidade.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3423-2592 / 99682-5543 | crasleste@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 9,
    nome: 'CRAS Oeste "Vereador Luiz Galisteu"',
    categoria: 'Assistência Social',
    endereco: 'Avenida Olívio Commar, 3752 – Jardim Residencial Noroeste, Votuporanga/SP, CEP 15.506-106',
    latitude: null,
    longitude: null,
    descricao: 'Centro de Referência de Assistência Social (CRAS) que atende famílias em situação de vulnerabilidade social na região oeste da cidade.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 5704-9585 / 3406-1172 | crasoeste@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 10,
    nome: 'Centro de Convivência do Idoso (CCI) "Walter Guerche"',
    categoria: 'Assistência Social',
    endereco: 'Rua Manoel Amatti Ramon Luques, 2630 – Jardim Residencial do Lago, Votuporanga/SP, CEP 15.505-110',
    latitude: null,
    longitude: null,
    descricao: 'Espaço de convivência, atividades e socialização voltado à população idosa do município.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3422-4451 | cci2@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 11,
    nome: 'CREAS "Vereador Alcides Pelicer"',
    categoria: 'Assistência Social',
    endereco: 'Rua Leonardo Commar, 1636 – Jardim Santa Iracema, Votuporanga/SP, CEP 15505-000',
    latitude: null,
    longitude: null,
    descricao: 'Centro de Referência Especializado de Assistência Social (CREAS), responsável pelo atendimento a famílias e indivíduos em situação de risco e violação de direitos.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3421-6892 | creas@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 12,
    nome: 'Centro Dia do Idoso (CDI) "José Jacob Lopes"',
    categoria: 'Assistência Social',
    endereco: 'Rua Humberto Correa Bonetti, 3575 – Colinas, Votuporanga/SP, CEP 15503-065',
    latitude: null,
    longitude: null,
    descricao: 'Serviço de cuidado e convivência diurna voltado a idosos do município.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '(17) 3422-8641 | centrodiadoidoso@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 13,
    nome: 'SAICA – Serviço de Acolhimento Institucional',
    categoria: 'Assistência Social',
    endereco: 'Rua Tocantins, 3702 – Santa Eliza, Votuporanga/SP, CEP 15.505-189',
    latitude: null,
    longitude: null,
    descricao: 'Serviço de acolhimento institucional para crianças e adolescentes em situação de vulnerabilidade.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3423-3673 / 99649-7669 | acolhimento@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 14,
    nome: 'CRAM – Centro de Referência e Atendimento à Mulher',
    categoria: 'Assistência Social',
    endereco: 'Rua Paraíba, 3816 – Vila Paes, Votuporanga/SP, CEP 15.500-010',
    latitude: null,
    longitude: null,
    descricao: 'Centro especializado no atendimento e acolhimento de mulheres em situação de violência.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3423-5367 | cram@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 15,
    nome: 'Secretaria Executiva dos Conselhos',
    categoria: 'Assistência Social',
    endereco: 'Avenida João Gonçalves Leite, 4705 – Jardim Alvorada, Votuporanga/SP, CEP 15505-000',
    latitude: null,
    longitude: null,
    descricao: 'Setor responsável pela articulação e apoio aos conselhos municipais ligados à assistência social.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '(17) 3426-2600 | cmas@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 16,
    nome: 'Consultório Municipal "Jerônimo Figueira da Costa Neto" – Jardim Marin',
    categoria: 'Saúde',
    endereco: 'Av. Campo Grande, 4956 – Jardim Bom Clima, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3423-2223 / 3423-6491 / 3423-3939 / 99641-1359 / 98195-0586 / 99766-4810 | gerente.pas8@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 17,
    nome: 'Consultório Municipal "Dr. Gumercindo Hernandes Morales" – São João',
    categoria: 'Saúde',
    endereco: 'Av. Luis Lamana, 3082 – São João, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3421-2945 / 3421-5466 / 99774-6502 / 98181-0248 / 98181-0392 / 98181-0506 | saojoao.ab@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 18,
    nome: 'Consultório Municipal "Dr. Ruy Pedroso" – Palmeiras',
    categoria: 'Saúde',
    endereco: 'R. Amélio João Gossn, 2006 – Jardim das Palmeiras I, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3421-4238 / 3421-0279 / 98195-0584 / 98181-0219 / 98181-0391 | gerente.usf2@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 19,
    nome: 'Consultório Municipal "Dr. Joel Pereira dos Santos" – Colinas',
    categoria: 'Saúde',
    endereco: 'R. Humberto Correia Bonetti, 3201 – Jardim Canaã, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3422-9108 / 99641-1317 / 98195-0427 | gerente.usfcolinas@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 20,
    nome: 'Consultório Municipal "Dr. Danilo Alberto Vicente Medeiros" – Vila América',
    categoria: 'Saúde',
    endereco: 'R. Colômbia, 3728 – Vila América, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3421-6738 / 3423-4040 / 99746-3642 / 98181-0323 / 98181-0201 | gerente.pas4@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 21,
    nome: 'Consultório Municipal "Dr. Oswaldo da Cruz de Oliveira Junior" – Cecap II',
    categoria: 'Saúde',
    endereco: 'Av. 09 de Julho, 2108 – Cecap II, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3423-5178 / 3422-7627 / 98181-0838 | gerente.cecap@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 22,
    nome: 'Consultório Municipal "Dr. João Carlos Botelho de Miranda" – Carobeiras',
    categoria: 'Saúde',
    endereco: 'R. Ida Renesto Beretta, 422 – Jardim Carobeiras, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3406-3478 / 98181-0016 / 98181-0391 | gerente.carobeiras@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 23,
    nome: 'Consultório Municipal "Dr. Walter Eleutério Rodrigues" – São Cosme',
    categoria: 'Saúde',
    endereco: 'R. Guarani, 182 – São Cosme, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Terça, quarta e sexta: 7h às 17h | Segunda e quinta: 7h às 19h',
    custo: 'Gratuito',
    contato: '3423-4550 / 3405-1451 / 98181-0889 | gerente.pas2@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 24,
    nome: 'Consultório Municipal "Dr. Martiniano Salgado" – Propovo',
    categoria: 'Saúde',
    endereco: 'Av. Jerônimo Figueira da Costa, 3050 – Propovo, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3423-4353 / 98181-0229 | gerente.propovo@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 25,
    nome: 'Consultório Municipal "Carmem Martin Maria Morettin" – Paineiras',
    categoria: 'Saúde',
    endereco: 'R. Evangelina Dutra Prado Oliveira, 3791 – Waldomiro Nogueira Borges, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3422-4431 / 99738-5700 / 98195-0416 | usfpaineiras.ab@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 26,
    nome: 'Consultório Municipal "Dr. Joaquim Belarmino Vieira" – Simonsen',
    categoria: 'Saúde',
    endereco: 'R. Aparecida d\'Oeste, 1541 – Distrito de Simonsen, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3405-1537 / 99644-0879 / 98181-0111 | simonsenenf.ab@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 27,
    nome: 'Consultório Municipal "Daniele Cristine Lamana" – Parque das Nações',
    categoria: 'Saúde',
    endereco: 'R. Waldemar Carvalho de Souza, 1602 – Parque das Nações, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3422-3665 / 3405-1015 | gerente.parquenacoes@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 28,
    nome: 'Consultório Municipal "Dr. Jamilo Elias Zeitune" – Vila Paes',
    categoria: 'Saúde',
    endereco: 'Av. Antonio Augusto Paes, 3882 – Vila Paes, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3405-1609 / 3421-8400 | ger.vilapaes@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 29,
    nome: 'Consultório Municipal "Josephina Pirotello Pesciotto" – Dona Nina',
    categoria: 'Saúde',
    endereco: 'R. Antônio Galera Lopes, 2652 – Pozzobon, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3426-7530 / 99703-6030 / 99649-6845 / 99617-4500 | gerente.nina@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 30,
    nome: 'Consultório Municipal "Dr. Décio Gotardo Fedozzi"',
    categoria: 'Saúde',
    endereco: 'Dimas Liévana de Camargo, 1170 – Parque Vida Nova III (Pacaembu), Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Terça, quarta e sexta: 7h às 17h | Segunda e quinta: 7h às 19h',
    custo: 'Gratuito',
    contato: '98195-0416 | gerente.pacaembu@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 31,
    nome: 'Policlínica "Marlene Apparecida Flaitt Pignatari"',
    categoria: 'Saúde',
    endereco: 'R. Antônio Murasse, 2660 – Parque Saúde, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3421-3397 / 98181-0239 / 98195-0189 | gerente.policlinica@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 32,
    nome: 'Pronto Atendimento "Fortunata Germana Pozzobon"',
    categoria: 'Saúde',
    endereco: 'R. Antônio Serafim de Queiroz, 2395 – Pozzobon, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Todos os dias, 24 horas',
    custo: 'Gratuito',
    contato: '3426-7531 / 99725-1492 | gerente.abpa@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 33,
    nome: 'UPA "Dr. Diorandi Figueira da Costa"',
    categoria: 'Saúde',
    endereco: 'R. João Rodrigues Agostinho, 2701 – Parque Saúde, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Todos os dias, 24 horas',
    custo: 'Gratuito',
    contato: '3405-1446 / 3422-7384 / 99718-2989 | administrativo.samu@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 34,
    nome: 'SAMU "Dr. Miguel Gerosa"',
    categoria: 'Saúde',
    endereco: 'R. Antônio Murasse, 2720 – Parque Saúde, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Todos os dias, 24 horas',
    custo: 'Gratuito',
    contato: '3405-9520 / 99728-5900 | administrativo.samu@santacasavotuporanga.com.br / samuvotu@gmail.com',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 35,
    nome: 'CAPS II "Leodoro Santana"',
    categoria: 'Saúde',
    endereco: 'R. Iguassu, 2960 – Vila Marin, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '3423-2644 / 98181-0151 | caps@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 36,
    nome: 'CAPS AD "Sabina Antônio Oliveira"',
    categoria: 'Saúde',
    endereco: 'R. Tocantins, 3809 – Santa Eliza, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h30 às 17h',
    custo: 'Gratuito',
    contato: '3423-6343 / 99774-7492 | capsad@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 37,
    nome: 'CAPS i "Drº Miguel Zeitune Leão"',
    categoria: 'Saúde',
    endereco: 'Av. República do Líbano, 1849 – Jardim Residencial Dharma (Anexo à Casa da Criança), Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3421-5574 / 99641-1403 | gerente.capsi@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 38,
    nome: 'Ambulatório de Saúde Mental "Joana Bezerra Evangelista"',
    categoria: 'Saúde',
    endereco: 'R. Antônio Galera Lopes, 2620 – Pozzobon, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3422-3873 / 98181-0314 | adm.asm@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 39,
    nome: 'SAE "José Pedro Ferreira"',
    categoria: 'Saúde',
    endereco: 'R. Paraná, 3577 – Vila Paes, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3405-1584 / 3423-6053 / 99718-9373 / 98181-0791 / 99644-4605 | sae.gerente@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 40,
    nome: 'Unidade de Coleta de Sangue "Dr. Élcio Sanchez Estevez"',
    categoria: 'Saúde',
    endereco: 'Av. da Saudade, 2603 – Cidade Nova, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Seg, qua, qui e sex: 7h às 16h | Terça: 7h às 18h | 1º sábado do mês: 8h às 11h',
    custo: 'Gratuito',
    contato: '3423-2986 / 98116-7145 | ucs@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 41,
    nome: 'Serviço de Diagnóstico e Imagem',
    categoria: 'Saúde',
    endereco: 'R. Antônio Galera Lopes, 2652 – Pozzobon, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3426-7530 ramal 210 / 99766-7538 | gerente.nina@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 42,
    nome: 'Banco de Leite "1ª Dama Maria Apparecida Nogueira Stefanelli"',
    categoria: 'Saúde',
    endereco: 'R. Antônio Galera Lopes, 2636 – Pozzobon, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 16h',
    custo: 'Gratuito',
    contato: '3421-9499 | bancodeleite@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 43,
    nome: 'Centro de Especialidades Odontológicas',
    categoria: 'Saúde',
    endereco: 'Av. Antônio Augusto Paes, 3882 – Vila Paes, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3405-1197 / 3423-5255 | ceo@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 44,
    nome: 'Transporte Saúde "Edmilson da Silva"',
    categoria: 'Saúde',
    endereco: 'R. Padre Izidoro Cordeiro Paranhos, 2463 – Vila América, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 8h às 16h',
    custo: 'Gratuito',
    contato: '3422-7195 / 3422-1181 / 3423-4909 | divisao.transportesaude@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 45,
    nome: 'Laboratório Municipal "Carlos Eduardo de Oliveira"',
    categoria: 'Saúde',
    endereco: 'R. Alfredo Rodrigues Simões, 3202 – Parque Saúde, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3421-6652 | lab.mun@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 46,
    nome: 'Centro de Controle de Zoonoses "Danilo Carlos Galera"',
    categoria: 'Saúde',
    endereco: 'R. Orlando Commar, 500 – 6º Distrito, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: '3422-8810 | zoonoses@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 47,
    nome: 'Setor de Controle de Endemias e Zoonoses',
    categoria: 'Saúde',
    endereco: 'Av. Dr. Augusto Aparecido Arroyo Marchi, 4221 – Jardim de Bortole, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Segunda a sexta, das 7h às 17h',
    custo: 'Gratuito',
    contato: 'divisaoambiental@votuporanga.sp.gov.br / secez@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 48,
    nome: 'Vigilância Sanitária Municipal',
    categoria: 'Saúde',
    endereco: 'Av. Sebastião Vaz de Oliveira, 480 – Jardim Universitário, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Não informado',
    custo: 'Gratuito',
    contato: '99719-0632 | smvisa@votuporanga.sp.gov.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
  {
    id: 49,
    nome: 'Melhor em Casa – SAD',
    categoria: 'Saúde',
    endereco: 'R. Antônio Murasse, 2660 – Parque Saúde, Votuporanga/SP',
    latitude: null,
    longitude: null,
    descricao: 'Unidade de saúde do município de Votuporanga, integrada à rede de atendimento gerida pela Prefeitura e pela Santa Casa.',
    horario: 'Todos os dias, das 7h às 19h',
    custo: 'Gratuito',
    contato: '3421-2932 / 3421-3397 ramal 205 / 98181-0317 | melhoremcasa.ab@santacasavotuporanga.com.br',
    site_oficial: 'https://www.votuporanga.sp.gov.br',
    comodidades: {
      acessibilidade: false,
      banheiros: false,
      bebedouros: false,
      pet_friendly: false,
      estacionamento: false,
      parquinho: false,
      quadras: false
    }
  },
];

const INITIAL_EVENTOS = [
  {
    id: 1,
    local_id: 1,
    nome: 'Cultura no Parque',
    descricao: 'Apresentações musicais locais, praça de alimentação com food trucks e feira de artesanato na Concha Acústica.',
    data_hora: '2026-08-15T16:00',
    custo: 'Gratuito',
    contato: '(17) 3405-9750'
  },
  {
    id: 2,
    local_id: 3,
    nome: 'Peça de Teatro Infantil: As Aventuras de Votu',
    descricao: 'Uma história lúdica para toda a família contando as lendas do folclore regional paulista.',
    data_hora: '2026-09-05T15:00',
    custo: 'R$ 10,00',
    contato: '(17) 3405-9750'
  }
];

// --- COMPONENTE DE CHAT (Assistente do Guia) ---
function ChatComponent({ locais, eventos }) {
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState([
    {
      id: 1,
      autor: 'bot',
      texto: 'Olá! 👋 Sou o assistente do Guia de Votuporanga. Pergunte sobre locais (ex: "parques", "esportes"), eventos, endereços ou horários!'
    }
  ]);
  const [entrada, setEntrada] = useState('');

  const gerarResposta = (pergunta) => {
    const q = pergunta.toLowerCase();

    // Busca por local específico
    const localEncontrado = locais.find(l => q.includes(l.nome.toLowerCase()));
    if (localEncontrado) {
      return `📍 ${localEncontrado.nome}\nEndereço: ${localEncontrado.endereco}\nHorário: ${localEncontrado.horario}\nCusto: ${localEncontrado.custo}\nContato: ${localEncontrado.contato}`;
    }

    // Busca por categoria
    const categorias = ['Parques e Praças', 'Cultura', 'Esportes', 'Assistência Social', 'Saúde'];
    const categoriaEncontrada = categorias.find(c => q.includes(c.toLowerCase().split(' ')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')) || q.includes(c.toLowerCase()));
    if (categoriaEncontrada) {
      const locaisCategoria = locais.filter(l => l.categoria === categoriaEncontrada);
      if (locaisCategoria.length === 0) return `Não encontrei locais na categoria ${categoriaEncontrada}.`;
      const lista = locaisCategoria.map(l => `• ${l.nome}`).join('\n');
      return `Encontrei ${locaisCategoria.length} local(is) em "${categoriaEncontrada}":\n${lista}`;
    }

    // Eventos
    if (q.includes('evento')) {
      if (eventos.length === 0) return 'No momento não há eventos cadastrados.';
      const lista = eventos.map(ev => {
        const local = locais.find(l => l.id === ev.local_id);
        const data = new Date(ev.data_hora).toLocaleDateString('pt-BR');
        return `• ${ev.nome} — ${data} (${local ? local.nome : 'local não informado'})`;
      }).join('\n');
      return `Aqui estão os próximos eventos:\n${lista}`;
    }

    // Gratuito
    if (q.includes('gratuito') || q.includes('grátis') || q.includes('gratis')) {
      const gratis = locais.filter(l => l.custo.toLowerCase().includes('gratuito'));
      const lista = gratis.map(l => `• ${l.nome}`).join('\n');
      return `Locais gratuitos:\n${lista}`;
    }

    // Acessibilidade
    if (q.includes('acessib') || q.includes('cadeirante')) {
      const acess = locais.filter(l => l.comodidades.acessibilidade);
      const lista = acess.map(l => `• ${l.nome}`).join('\n');
      return `Locais com acessibilidade:\n${lista}`;
    }

    // Pet friendly
    if (q.includes('pet') || q.includes('cachorro') || q.includes('cão')) {
      const pets = locais.filter(l => l.comodidades.pet_friendly);
      const lista = pets.map(l => `• ${l.nome}`).join('\n');
      return `Locais pet friendly:\n${lista}`;
    }

    return 'Não entendi bem. Você pode perguntar sobre uma categoria (parques, cultura, esportes), eventos, locais gratuitos, acessibilidade ou pet friendly. 😊';
  };

  const enviarMensagem = (e) => {
    e.preventDefault();
    const texto = entrada.trim();
    if (!texto) return;

    const novaMsgUsuario = { id: Date.now(), autor: 'usuario', texto };
    const resposta = { id: Date.now() + 1, autor: 'bot', texto: gerarResposta(texto) };

    setMensagens(prev => [...prev, novaMsgUsuario, resposta]);
    setEntrada('');
  };

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => setAberto(prev => !prev)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        aria-label="Abrir chat"
      >
        {aberto ? '✕' : '💬'}
      </button>

      {/* Janela do chat */}
      {aberto && (
        <div className="fixed bottom-24 right-6 z-50 w-full max-w-sm h-[28rem] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-5 py-4">
            <h4 className="font-bold text-sm">💬 Assistente Votu</h4>
            <p className="text-xs text-teal-50">Pergunte sobre locais e eventos</p>
          </div>

          <div className="flex-grow overflow-y-auto px-4 py-3 space-y-3 bg-slate-50">
            {mensagens.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.autor === 'usuario' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm whitespace-pre-line ${
                    msg.autor === 'usuario'
                      ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-br-sm'
                      : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.texto}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={enviarMensagem} className="border-t border-slate-200 p-3 flex items-center gap-2 bg-white">
            <input
              type="text"
              value={entrada}
              onChange={(e) => setEntrada(e.target.value)}
              placeholder="Digite sua pergunta..."
              className="flex-grow text-sm px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:shadow-lg transition-all"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default function App() {
  // Inicializar do localStorage ou usar dados padrão
  const [locais, setLocais] = useState(() => {
    const saved = localStorage.getItem('votu_locais');
    return saved ? JSON.parse(saved) : INITIAL_LOCAIS;
  });
  const [eventos, setEventos] = useState(() => {
    const saved = localStorage.getItem('votu_eventos');
    return saved ? JSON.parse(saved) : INITIAL_EVENTOS;
  });

  const [filtroCategoria, setFiltroCategoria] = useState('Todos');
  const [notificacao, setNotificacao] = useState(null);
  const [comodidadesFiltro, setComodidadesFiltro] = useState({
    acessibilidade: false,
    banheiros: false,
    bebedouros: false,
    pet_friendly: false,
    parquinho: false,
    quadras: false
  });

  const [usuario, setUsuario] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSenha, setLoginSenha] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [erroLogin, setErroLogin] = useState('');

  // Form states para novos eventos
  const [novoEvNome, setNovoEvNome] = useState('');
  const [novoEvLocal, setNovoEvLocal] = useState('1');
  const [novoEvData, setNovoEvData] = useState('');
  const [novoEvDesc, setNovoEvDesc] = useState('');
  const [novoEvCusto, setNovoEvCusto] = useState('Gratuito');
  const [novoEvContato, setNovoEvContato] = useState('');
  const [errosEvento, setErrosEvento] = useState({});

  // Console de Logs de Engenharia (Back-end & SQL Simulator)
  const [logs, setLogs] = useState([
    {
      id: 1,
      hora: new Date().toLocaleTimeString('pt-BR'),
      tipo: 'SYS',
      info: 'Ambiente local de desenvolvimento iniciado com sucesso.',
      detalhes: 'Base de dados PostgreSQL conectada na nuvem (Railway).'
    }
  ]);

  // Salvar locais e eventos no localStorage sempre que mudam
  useEffect(() => {
    localStorage.setItem('votu_locais', JSON.stringify(locais));
  }, [locais]);

  useEffect(() => {
    localStorage.setItem('votu_eventos', JSON.stringify(eventos));
  }, [eventos]);

  const mostrarNotificacao = (mensagem, tipo = 'sucesso') => {
    setNotificacao({ mensagem, tipo });
    setTimeout(() => setNotificacao(null), 4000);
  };

  const registrarLog = (tipo, info, detalhes) => {
    setLogs(prev => [
      {
        id: Date.now(),
        hora: new Date().toLocaleTimeString('pt-BR'),
        tipo,
        info,
        detalhes
      },
      ...prev
    ]);
  };

  useEffect(() => {
    const queryParams = filtroCategoria !== 'Todos' ? `?categoria=${filtroCategoria}` : '';
    const sqlFiltro = filtroCategoria !== 'Todos' ? ` WHERE categoria = '${filtroCategoria}'` : '';
    registrarLog(
      'API',
      `GET /api/locais${queryParams}`,
      `SQL Executado: SELECT * FROM locais${sqlFiltro} INNER JOIN comodidades ON locais.id = comodidades.local_id;`
    );
  }, [filtroCategoria, comodidadesFiltro]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginSenha.trim()) {
      setErroLogin('Preencha e-mail e senha para continuar.');
      return;
    }

    setErroLogin('');
    setUsuario({ email: loginEmail, nome: 'Estudante Integrador' });
    setShowLoginModal(false);
    registrarLog(
      'POST',
      '/api/auth/login',
      `SQL Executado: SELECT * FROM usuarios WHERE email = '${loginEmail}' LIMIT 1; [Sucesso - Token JWT Gerado]`
    );
  };

  const handleLogout = () => {
    setUsuario(null);
    registrarLog('SYS', 'Sessão encerrada com sucesso.', 'Token JWT revogado localmente.');
  };

  const validarEvento = () => {
    const erros = {};
    const agora = new Date();
    const dataEvento = new Date(novoEvData);

    if (!novoEvNome.trim()) {
      erros.nome = 'Nome do evento é obrigatório';
    }
    if (!novoEvData) {
      erros.data = 'Data e hora são obrigatórias';
    }
    if (dataEvento <= agora) {
      erros.data = 'A data deve ser no futuro';
    }
    if (!novoEvDesc.trim()) {
      erros.descricao = 'Descrição é obrigatória';
    }
    if (!novoEvContato.trim()) {
      erros.contato = 'Contato é obrigatório';
    }

    setErrosEvento(erros);
    return Object.keys(erros).length === 0;
  };

  const handleAddEvento = (e) => {
    e.preventDefault();
    
    if (!validarEvento()) {
      mostrarNotificacao('Preencha todos os campos obrigatórios', 'erro');
      return;
    }

    const localExiste = locais.find(l => l.id === parseInt(novoEvLocal));
    if (!localExiste) {
      mostrarNotificacao('Local selecionado não existe', 'erro');
      return;
    }

    const novo = {
      id: eventos.length > 0 ? Math.max(...eventos.map(e => e.id)) + 1 : 1,
      local_id: parseInt(novoEvLocal),
      nome: novoEvNome,
      descricao: novoEvDesc,
      data_hora: novoEvData,
      custo: novoEvCusto,
      contato: novoEvContato
    };

    setEventos([novo, ...eventos]);
    registrarLog(
      'POST',
      '/api/eventos',
      `SQL Executado: INSERT INTO eventos (local_id, nome, descricao, data_hora, custo, contato) VALUES (${novo.local_id}, '${novo.nome}', '${novo.descricao}', '${novo.data_hora}', '${novo.custo}', '${novo.contato}');`
    );

    mostrarNotificacao('✓ Evento publicado com sucesso!', 'sucesso');

    // Reset Form
    setNovoEvNome('');
    setNovoEvDesc('');
    setNovoEvData('');
    setNovoEvContato('');
    setErrosEvento({});
  };

  const locaisFiltrados = locais.filter(l => {
    if (filtroCategoria !== 'Todos' && l.categoria !== filtroCategoria) return false;
    
    // Filtro pelas comodidades ativas
    for (const [key, value] of Object.entries(comodidadesFiltro)) {
      if (value && !l.comodidades[key]) return false;
    }
    return true;
  });

  // Estatísticas Dinâmicas Baseadas nos Locais Cadastrados
  const obterEstatistica = (categoria, comodidade) => {
    const locaisCategoria = locais.filter(l => l.categoria === categoria);
    if (locaisCategoria.length === 0) return 0;
    const comComodidade = locaisCategoria.filter(l => l.comodidades[comodidade]);
    return Math.round((comComodidade.length / locaisCategoria.length) * 100);
  };

  const stats = [
    {
      categoria: 'Parques',
      acessibilidade: obterEstatistica('Parques e Praças', 'acessibilidade'),
      parquinho: obterEstatistica('Parques e Praças', 'parquinho')
    },
    {
      categoria: 'Esportes',
      acessibilidade: obterEstatistica('Esportes', 'acessibilidade'),
      parquinho: obterEstatistica('Esportes', 'parquinho')
    },
    {
      categoria: 'Cultura',
      acessibilidade: obterEstatistica('Cultura', 'acessibilidade'),
      parquinho: obterEstatistica('Cultura', 'parquinho')
    },
    {
      categoria: 'Assistência Social',
      acessibilidade: obterEstatistica('Assistência Social', 'acessibilidade'),
      parquinho: obterEstatistica('Assistência Social', 'parquinho')
    },
    {
      categoria: 'Saúde',
      acessibilidade: obterEstatistica('Saúde', 'acessibilidade'),
      parquinho: obterEstatistica('Saúde', 'parquinho')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 flex flex-col font-sans">
      {/* Notificação Flutuante */}
      {notificacao && (
        <div className={`fixed top-6 right-6 px-6 py-4 rounded-xl shadow-2xl z-50 font-bold text-white max-w-sm ${
          notificacao.tipo === 'sucesso' 
            ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
            : 'bg-gradient-to-r from-red-500 to-pink-500'
        }`}
        style={{animation: 'slideIn 0.3s ease-out'}}>
          {notificacao.mensagem}
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-lg hover:shadow-xl transition-all">V</div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">Votu</span>
              <span className="text-[10px] text-slate-500 font-semibold">Guia do Cidadão</span>
            </div>
            <span className="bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full ml-4 shadow-sm border border-teal-200">Fase 3</span>
          </div>
          <div className="flex items-center space-x-4">
            {usuario ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-2xl">👤</span>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500">Bem-vindo!</span>
                    <span className="text-sm font-bold text-slate-800">{usuario.nome}</span>
                  </div>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="text-xs bg-gradient-to-r from-red-50 to-pink-50 text-red-600 hover:from-red-100 hover:to-pink-100 font-bold px-4 py-2 rounded-lg border border-red-200 transition shadow-sm hover:shadow-md"
                >
                  Sair
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowLoginModal(true)} 
                className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:shadow-lg text-sm font-bold px-6 py-2.5 rounded-lg transition-all shadow-md hover:from-teal-700 hover:to-emerald-700 transform hover:scale-105"
              >
                🔐 Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-grow max-w-7xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Application (8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Banner de Apresentação da Equipa */}
          <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 rounded-2xl p-8 text-white shadow-2xl border border-teal-400/20">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-extrabold mb-3">🌍 Explorador de Locais</h1>
                <p className="text-lg text-teal-100 max-w-2xl leading-relaxed">
                  Descubra os melhores locais para lazer, cultura e eventos em Votuporanga. Filtre por categorias, comodidades e encontre exatamente o que você procura.
                </p>
              </div>
              <div className="text-6xl opacity-20">📍</div>
            </div>
          </div>

          {/* Filtros Ativos - Redesenhado */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg p-8 space-y-6 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">🔍 Filtros Avançados</h3>
              <span className="text-xs bg-teal-100 text-teal-800 px-3 py-1 rounded-full font-semibold">Filtros Ativos</span>
            </div>

            {/* Categorias */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block">Categorias de Interesse</label>
              <div className="flex flex-wrap gap-2">
                {['Todos', 'Parques e Praças', 'Cultura', 'Esportes', 'Assistência Social', 'Saúde'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFiltroCategoria(cat)}
                    className={`px-5 py-2.5 rounded-lg text-sm font-bold border-2 transition-all transform hover:scale-105 ${
                      filtroCategoria === cat
                        ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-teal-600 shadow-lg'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400 hover:shadow-md'
                    }`}
                  >
                    {cat === 'Todos' ? '🎯' : cat === 'Parques e Praças' ? '🌳' : cat === 'Cultura' ? '🎭' : cat === 'Esportes' ? '⚽' : cat === 'Assistência Social' ? '🤝' : '🏥'} {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Comodidades */}
            <div className="border-t border-slate-100 pt-6">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block mb-4">Filtrar por Comodidades</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.keys(comodidadesFiltro).map(com => (
                  <label key={com} className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg border-2 border-slate-200 hover:border-teal-400 hover:bg-teal-50 transition-all group">
                    <input
                      type="checkbox"
                      checked={comodidadesFiltro[com]}
                      onChange={(e) => setComodidadesFiltro({ ...comodidadesFiltro, [com]: e.target.checked })}
                      className="w-5 h-5 rounded text-teal-600 focus:ring-2 focus:ring-teal-500 border-slate-300 cursor-pointer"
                    />
                    <span className="text-sm font-semibold text-slate-700 capitalize group-hover:text-teal-700">
                      {com === 'acessibilidade' && '♿'} {com === 'banheiros' && '🚻'} {com === 'bebedouros' && '💧'} {com === 'pet_friendly' && '🐕'} {com === 'estacionamento' && '🅿️'} {com === 'parquinho' && '🛝'} {com === 'quadras' && '🏀'} {com.replace(/_/g, ' ')}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Diretório de Locais */}
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              📍 Locais em Votuporanga <span className="text-lg bg-teal-100 text-teal-800 px-4 py-1 rounded-full font-semibold">{locaisFiltrados.length}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {locaisFiltrados.map(local => (
                <div key={local.id} className="group bg-white rounded-2xl border border-slate-200/80 shadow-lg overflow-hidden flex flex-col justify-between hover:shadow-2xl hover:border-teal-400 transition-all duration-300 transform hover:-translate-y-1">
                  {/* Header do Card */}
                  <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-6 border-b border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                        {local.categoria}
                      </span>
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-lg">ID #{local.id}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-teal-700 transition">{local.nome}</h3>
                  </div>

                  {/* Conteúdo do Card */}
                  <div className="p-6 space-y-4 flex-grow">
                    <p className="text-base text-slate-600 leading-relaxed line-clamp-3">{local.descricao}</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-lg">📍</span>
                        <span className="font-medium">{local.endereco}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg">⏰</span>
                        <span className="text-sm font-semibold text-slate-700">{local.horario}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg">📞</span>
                        <span className="text-sm font-medium text-teal-600">{local.contato}</span>
                      </div>
                    </div>
                    
                    {/* Comodidades */}
                    <div className="pt-4 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Comodidades Disponíveis</span>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(local.comodidades).map(([key, val]) => val && (
                          <span key={key} className="bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 text-xs font-bold px-3 py-1.5 rounded-full border border-teal-200">
                            {key === 'acessibilidade' && '♿'} {key === 'banheiros' && '🚻'} {key === 'bebedouros' && '💧'} {key === 'pet_friendly' && '🐕'} {key === 'estacionamento' && '🅿️'} {key === 'parquinho' && '🛝'} {key === 'quadras' && '🏀'}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Footer do Card */}
                  <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-lg font-bold text-emerald-600">{local.custo}</span>
                    <button className="text-sm font-bold bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
                      Detalhes →
                    </button>
                  </div>
                </div>
              ))}

              {locaisFiltrados.length === 0 && (
                <div className="col-span-2 text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                  <span className="text-6xl block mb-4">🔍</span>
                  <p className="text-lg text-slate-500 font-semibold mb-2">Nenhum local encontrado</p>
                  <p className="text-sm text-slate-400">Tente ajustar seus filtros para encontrar mais opções</p>
                </div>
              )}
            </div>
          </div>

          {/* Agenda Cultural Integrada */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
              📅 Agenda de Eventos
            </h2>
            <p className="text-slate-500 mb-6">Confira os eventos próximos e não perca nenhuma oportunidade de diversão!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Lista de Eventos */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-teal-600 to-emerald-600 rounded"></span>
                  Eventos Agendados ({eventos.length})
                </h3>
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {eventos.map((ev, idx) => {
                    const localVinculado = locais.find(l => l.id === ev.local_id);
                    const eventDate = new Date(ev.data_hora);
                    return (
                      <div key={ev.id} className="p-5 rounded-xl bg-gradient-to-r from-teal-50 to-emerald-50 border-2 border-teal-200 hover:border-teal-400 hover:shadow-lg transition-all space-y-3 relative group">
                        <div className="absolute -right-2 -top-2 w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-500 text-white font-bold text-xs flex items-center justify-center rounded-full shadow-lg">
                          {idx + 1}
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg pr-8">{ev.nome}</h4>
                        <p className="text-sm text-slate-600 line-clamp-2">{ev.descricao}</p>
                        <div className="flex items-center justify-between text-xs pt-3 border-t border-teal-200 text-slate-600 font-semibold">
                          <span>📍 {localVinculado ? localVinculado.nome : 'Local Desconhecido'}</span>
                          <span>📅 {eventDate.toLocaleDateString('pt-BR', { month: 'short', day: '2-digit' })}</span>
                          <span>💰 {ev.custo}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Formulário Colaborativo (Inserção via API) */}
              <div className="p-8 rounded-xl bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 border-2 border-teal-200 space-y-6 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-teal-800 flex items-center gap-2">
                    ✨ Novo Evento
                  </h3>
                  <span className="text-[11px] bg-teal-300 text-teal-900 px-3 py-1 rounded-full font-bold">Colaborativo</span>
                </div>
                
                <form onSubmit={handleAddEvento} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-teal-900 mb-2">📝 Nome do Evento *</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Show ao vivo, Workshop, Palestra..."
                      value={novoEvNome}
                      onChange={(e) => {
                        setNovoEvNome(e.target.value);
                        setErrosEvento(prev => ({ ...prev, nome: '' }));
                      }}
                      className={`w-full text-sm p-3 rounded-lg border-2 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-white font-medium ${
                        errosEvento.nome ? 'border-red-400' : 'border-teal-200'
                      }`}
                    />
                    {errosEvento.nome && <span className="text-xs text-red-600 mt-1 flex items-center"><span className="mr-1">⚠️</span> {errosEvento.nome}</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold text-teal-900 mb-2">📍 Local</label>
                      <select 
                        value={novoEvLocal} 
                        onChange={(e) => setNovoEvLocal(e.target.value)}
                        className="w-full text-sm p-3 rounded-lg border-2 border-teal-200 bg-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 font-medium"
                      >
                        {locais.map(l => (
                          <option key={l.id} value={l.id}>{l.nome}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-teal-900 mb-2">📅 Data/Hora *</label>
                      <input 
                        type="datetime-local" 
                        value={novoEvData}
                        onChange={(e) => {
                          setNovoEvData(e.target.value);
                          setErrosEvento(prev => ({ ...prev, data: '' }));
                        }}
                        className={`w-full text-sm p-3 rounded-lg border-2 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-white font-medium ${
                          errosEvento.data ? 'border-red-400' : 'border-teal-200'
                        }`}
                      />
                      {errosEvento.data && <span className="text-xs text-red-600 mt-1 flex items-center"><span className="mr-1">⚠️</span> {errosEvento.data}</span>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-teal-900 mb-2">💬 Descrição *</label>
                    <textarea 
                      rows="3"
                      placeholder="Descreva seu evento..."
                      value={novoEvDesc}
                      onChange={(e) => {
                        setNovoEvDesc(e.target.value);
                        setErrosEvento(prev => ({ ...prev, descricao: '' }));
                      }}
                      className={`w-full text-sm p-3 rounded-lg border-2 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-white font-medium resize-none ${
                        errosEvento.descricao ? 'border-red-400' : 'border-teal-200'
                      }`}
                    />
                    {errosEvento.descricao && <span className="text-xs text-red-600 mt-1 flex items-center"><span className="mr-1">⚠️</span> {errosEvento.descricao}</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold text-teal-900 mb-2">💰 Custo</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Gratuito ou R$ 50,00"
                        value={novoEvCusto}
                        onChange={(e) => setNovoEvCusto(e.target.value)}
                        className="w-full text-sm p-3 rounded-lg border-2 border-teal-200 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-white font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-teal-900 mb-2">☎️ Contato *</label>
                      <input 
                        type="text" 
                        placeholder="(XX) XXXXX-XXXX"
                        value={novoEvContato}
                        onChange={(e) => {
                          setNovoEvContato(e.target.value);
                          setErrosEvento(prev => ({ ...prev, contato: '' }));
                        }}
                        className={`w-full text-sm p-3 rounded-lg border-2 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-white font-medium ${
                          errosEvento.contato ? 'border-red-400' : 'border-teal-200'
                        }`}
                      />
                      {errosEvento.contato && <span className="text-xs text-red-600 mt-1 flex items-center"><span className="mr-1">⚠️</span> {errosEvento.contato}</span>}
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    🚀 Publicar Evento
                  </button>
                </form>
              </div>

            </div>
          </div>

          {/* Secção de Estatísticas */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg p-8">
            <h3 className="text-3xl font-bold text-slate-800 mb-2">📊 Análise de Infraestrutura</h3>
            <p className="text-slate-500 mb-8">Cobertura de comodidades por categoria em Votuporanga</p>
            
            <div className="space-y-8">
              {stats.map(s => (
                <div key={s.categoria} className="space-y-4 p-6 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200/50 hover:shadow-lg transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-lg font-bold text-slate-800">{s.categoria === 'Parques' && '🌳'} {s.categoria === 'Esportes' && '⚽'} {s.categoria === 'Cultura' && '🎭'} {s.categoria === 'Assistência Social' && '🤝'} {s.categoria === 'Saúde' && '🏥'} {s.categoria}</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Acessibilidade Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-slate-700">♿ Acessibilidade</span>
                        <span className="text-lg font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">{s.acessibilidade}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden shadow-inner">
                        <div 
                          className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full transition-all duration-700 shadow-lg" 
                          style={{ width: `${s.acessibilidade}%` }}
                        ></div>
                      </div>
                    </div>
                    {/* Parquinho Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-slate-700">🛝 Parquinho</span>
                        <span className="text-lg font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">{s.parquinho}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden shadow-inner">
                        <div 
                          className="bg-gradient-to-r from-orange-500 to-red-500 h-full rounded-full transition-all duration-700 shadow-lg" 
                          style={{ width: `${s.parquinho}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Console do Programador */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200 rounded-2xl p-6 shadow-2xl border border-slate-700/50 sticky top-24 flex flex-col h-[calc(100vh-140px)]">
            
            <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 animate-pulse shadow-lg"></span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-100">🖥️ Dev Console</span>
              </div>
              <button 
                onClick={() => setLogs([])}
                className="text-xs bg-slate-700 hover:bg-slate-600 hover:text-emerald-300 px-3 py-1.5 rounded-lg transition text-slate-300 font-bold border border-slate-600"
              >
                ✕ Limpar
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Simula a comunicação entre a interface e o Back-end (API/PostgreSQL) em tempo real.
            </p>

            <div className="flex-grow overflow-y-auto space-y-3 pr-2 text-xs font-mono scrollbar-thin">
              {logs.length === 0 ? (
                <div className="flex items-center justify-center h-full text-slate-500">
                  <div className="text-center">
                    <div className="text-3xl mb-2">📝</div>
                    <p className="text-xs">Nenhum log registrado</p>
                  </div>
                </div>
              ) : (
                logs.map(log => (
                  <div key={log.id} className="border border-slate-700/50 rounded-lg p-3 bg-slate-800/40 hover:bg-slate-800 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-bold px-2 py-1 rounded text-[10px] border ${
                        log.tipo === 'GET' ? 'bg-blue-900/60 text-blue-300 border-blue-700' :
                        log.tipo === 'POST' ? 'bg-emerald-900/60 text-emerald-300 border-emerald-700' :
                        log.tipo === 'API' ? 'bg-purple-900/60 text-purple-300 border-purple-700' :
                        'bg-slate-700 text-slate-300 border-slate-600'
                      }`}>
                        {log.tipo}
                      </span>
                      <span className="text-slate-500 text-[10px]">{log.hora}</span>
                    </div>
                    <div className="text-slate-100 font-semibold text-xs mb-1">{log.info}</div>
                    <div className="text-[10px] text-slate-400 bg-slate-950/80 p-2 rounded border border-slate-700 overflow-x-auto whitespace-pre-wrap font-mono">
                      {log.detalhes}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-slate-700 pt-3 mt-4 flex items-center justify-between text-[10px] text-slate-500">
              <span>Status: <strong className="text-emerald-400">● Online</strong></span>
              <span>DB: <strong className="text-slate-300">PostgreSQL</strong></span>
            </div>

          </div>
        </div>

      </div>

      {/* Login / Auth Simulator Modal */}
      {showLoginModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setShowLoginModal(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 inline-flex rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em]">
                    Acesso
                  </div>
                  <h3 className="text-2xl font-bold">Entrar no guia</h3>
                  <p className="mt-2 text-sm text-teal-50">
                    Acesse sua conta para continuar sua navegação.
                  </p>
                </div>
                <button
                  onClick={() => setShowLoginModal(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white transition hover:bg-white/25"
                  aria-label="Fechar modal"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">E-mail</label>
                  <input
                    type="email"
                    required
                    placeholder="seu.email@exemplo.com"
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      if (erroLogin) setErroLogin('');
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Senha</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••"
                    value={loginSenha}
                    onChange={(e) => {
                      setLoginSenha(e.target.value);
                      if (erroLogin) setErroLogin('');
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-200"
                  />
                </div>

                {erroLogin && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                    {erroLogin}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:from-teal-700 hover:to-emerald-700 hover:shadow-xl"
                >
                  Entrar na conta
                </button>
              </form>

              <div className="mt-6 rounded-2xl border border-dashed border-teal-200 bg-teal-50 px-4 py-3 text-center text-sm text-slate-600">
                <p className="font-semibold text-teal-700">Conta de teste</p>
                <p className="mt-1 font-mono text-teal-600">estudante@fatec.edu.br</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Component */}
      <ChatComponent locais={locais} eventos={eventos} />
    </div>
  );
}