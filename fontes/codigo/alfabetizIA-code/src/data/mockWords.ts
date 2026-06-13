import { Word } from '@/types';

export const mockWords: Word[] = [
  // Frutas (40 palavras)
  { id: '1', word: 'MAÇÃ', syllables: 'MA-ÇÃ', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '2', word: 'BANANA', syllables: 'BA-NA-NA', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '3', word: 'UVA', syllables: 'U-VA', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '4', word: 'LARANJA', syllables: 'LA-RAN-JA', theme: 'frutas', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '5', word: 'MELANCIA', syllables: 'ME-LAN-CI-A', theme: 'frutas', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '6', word: 'MORANGO', syllables: 'MO-RAN-GO', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '7', word: 'ABACAXI', syllables: 'A-BA-CA-XI', theme: 'frutas', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '8', word: 'PERA', syllables: 'PE-RA', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '9', word: 'MANGA', syllables: 'MAN-GA', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '10', word: 'LIMÃO', syllables: 'LI-MÃO', theme: 'frutas', difficulty: 'easy', image: '/placeholder.svg' },
  
  // Animais (40 palavras)
  { id: '41', word: 'GATO', syllables: 'GA-TO', theme: 'animais', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '42', word: 'CACHORRO', syllables: 'CA-CHOR-RO', theme: 'animais', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '43', word: 'PEIXE', syllables: 'PEI-XE', theme: 'animais', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '44', word: 'PASSARINHO', syllables: 'PAS-SA-RI-NHO', theme: 'animais', difficulty: 'hard', image: '/placeholder.svg' },
  { id: '45', word: 'COELHO', syllables: 'CO-E-LHO', theme: 'animais', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '46', word: 'VACA', syllables: 'VA-CA', theme: 'animais', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '47', word: 'CAVALO', syllables: 'CA-VA-LO', theme: 'animais', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '48', word: 'ELEFANTE', syllables: 'E-LE-FAN-TE', theme: 'animais', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '49', word: 'LEÃO', syllables: 'LE-ÃO', theme: 'animais', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '50', word: 'BORBOLETA', syllables: 'BOR-BO-LE-TA', theme: 'animais', difficulty: 'hard', image: '/placeholder.svg' },
  
  // Objetos (40 palavras)
  { id: '81', word: 'BOLA', syllables: 'BO-LA', theme: 'objetos', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '82', word: 'CADEIRA', syllables: 'CA-DEI-RA', theme: 'objetos', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '83', word: 'MESA', syllables: 'ME-SA', theme: 'objetos', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '84', word: 'LIVRO', syllables: 'LI-VRO', theme: 'objetos', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '85', word: 'LÁPIS', syllables: 'LÁ-PIS', theme: 'objetos', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '86', word: 'BORRACHA', syllables: 'BOR-RA-CHA', theme: 'objetos', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '87', word: 'TESOURA', syllables: 'TE-SOU-RA', theme: 'objetos', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '88', word: 'RELÓGIO', syllables: 'RE-LÓ-GIO', theme: 'objetos', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '89', word: 'TELEFONE', syllables: 'TE-LE-FO-NE', theme: 'objetos', difficulty: 'hard', image: '/placeholder.svg' },
  { id: '90', word: 'COMPUTADOR', syllables: 'COM-PU-TA-DOR', theme: 'objetos', difficulty: 'hard', image: '/placeholder.svg' },
  
  // Cores (20 palavras)
  { id: '121', word: 'AZUL', syllables: 'A-ZUL', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '122', word: 'VERMELHO', syllables: 'VER-ME-LHO', theme: 'cores', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '123', word: 'AMARELO', syllables: 'A-MA-RE-LO', theme: 'cores', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '124', word: 'VERDE', syllables: 'VER-DE', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '125', word: 'ROXO', syllables: 'RO-XO', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '126', word: 'LARANJA', syllables: 'LA-RAN-JA', theme: 'cores', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '127', word: 'ROSA', syllables: 'RO-SA', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '128', word: 'PRETO', syllables: 'PRE-TO', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '129', word: 'BRANCO', syllables: 'BRAN-CO', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '130', word: 'MARROM', syllables: 'MAR-ROM', theme: 'cores', difficulty: 'easy', image: '/placeholder.svg' },
  
  // Números (20 palavras)
  { id: '141', word: 'UM', syllables: 'UM', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '142', word: 'DOIS', syllables: 'DOIS', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '143', word: 'TRÊS', syllables: 'TRÊS', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '144', word: 'QUATRO', syllables: 'QUA-TRO', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '145', word: 'CINCO', syllables: 'CIN-CO', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '146', word: 'SEIS', syllables: 'SEIS', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '147', word: 'SETE', syllables: 'SE-TE', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '148', word: 'OITO', syllables: 'OI-TO', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '149', word: 'NOVE', syllables: 'NO-VE', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '150', word: 'DEZ', syllables: 'DEZ', theme: 'numeros', difficulty: 'easy', image: '/placeholder.svg' },
  
  // Corpo (20 palavras)
  { id: '161', word: 'CABEÇA', syllables: 'CA-BE-ÇA', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '162', word: 'OLHO', syllables: 'O-LHO', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '163', word: 'NARIZ', syllables: 'NA-RIZ', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '164', word: 'BOCA', syllables: 'BO-CA', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '165', word: 'ORELHA', syllables: 'O-RE-LHA', theme: 'corpo', difficulty: 'medium', image: '/placeholder.svg' },
  { id: '166', word: 'BRAÇO', syllables: 'BRA-ÇO', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '167', word: 'MÃO', syllables: 'MÃO', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '168', word: 'DEDO', syllables: 'DE-DO', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '169', word: 'PERNA', syllables: 'PER-NA', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
  { id: '170', word: 'PÉ', syllables: 'PÉ', theme: 'corpo', difficulty: 'easy', image: '/placeholder.svg' },
];

export const getWordsByTheme = (theme: string): Word[] => {
  return mockWords.filter(word => word.theme === theme);
};

export const getWordById = (id: string): Word | undefined => {
  return mockWords.find(word => word.id === id);
};
