import { Dentist, Service } from './types';

export const CLINIC_WHATSAPP = '5511999999999'; // Replace with real clinic number

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Limpeza e Profilaxia',
    duration: 60,
    price: 150,
    description: 'Remoção de tártaro e placa bacteriana para saúde da gengiva.'
  },
  {
    id: 's2',
    name: 'Clareamento Dental',
    duration: 90,
    price: 800,
    description: 'Procedimento estético para deixar seus dentes mais brancos.'
  },
  {
    id: 's3',
    name: 'Restauração (Obturação)',
    duration: 60,
    price: 250,
    description: 'Reparo de dentes danificados por cáries ou traumas.'
  },
  {
    id: 's4',
    name: 'Avaliação Geral',
    duration: 30,
    price: 100,
    description: 'Check-up completo da saúde bucal e planejamento de tratamento.'
  },
  {
    id: 's5',
    name: 'Extração Simples',
    duration: 60,
    price: 300,
    description: 'Remoção cirúrgica de dentes comprometidos.'
  }
];

export const DENTISTS: Dentist[] = [
  {
    id: 'd1',
    name: 'Dra. Ana Silva',
    specialty: 'Ortodontia',
    image: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: 'd2',
    name: 'Dr. Carlos Mendes',
    specialty: 'Implantodontia',
    image: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: 'd3',
    name: 'Dra. Beatriz Costa',
    specialty: 'Clínica Geral',
    image: 'https://picsum.photos/200/200?random=3'
  }
];

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'
];