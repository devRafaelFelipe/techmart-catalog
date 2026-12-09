// Funções de formatação usadas pela interface.

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

/** 4599.9 → "R$ 4.599,90" */
export function formatPrice(value: number): string {
  return currency.format(value);
}

/** 4.7 → "4,7" */
export function formatRating(value: number): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

// As chaves de specs no JSON estão em inglês (ex.: "ram", "gpu").
// Este mapa traduz as conhecidas; as demais são exibidas com a primeira letra maiúscula.
const SPEC_LABELS: Record<string, string> = {
  actuation: 'Acionamento',
  audio: 'Áudio',
  autofocus: 'Foco automático',
  backlight: 'Iluminação',
  battery: 'Bateria',
  body: 'Corpo',
  buttons: 'Botões',
  calibration: 'Calibração',
  camera: 'Câmera',
  color_gamut: 'Gama de cores',
  compatibility: 'Compatibilidade',
  connection: 'Conexão',
  display: 'Tela',
  drivers: 'Drivers',
  fov: 'Campo de visão',
  frequency: 'Frequência',
  gpu: 'Placa de vídeo',
  hdr: 'HDR',
  layout: 'Layout',
  microphone: 'Microfone',
  panel: 'Painel',
  polling_rate: 'Taxa de resposta (polling)',
  ports: 'Portas',
  processor: 'Processador',
  ram: 'Memória RAM',
  refresh_rate: 'Taxa de atualização',
  resolution: 'Resolução',
  response_time: 'Tempo de resposta',
  sensor: 'Sensor',
  storage: 'Armazenamento',
  switches: 'Switches',
  weight: 'Peso',
};

export function formatSpecLabel(key: string): string {
  if (SPEC_LABELS[key]) return SPEC_LABELS[key];
  const text = key.replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Texto curto de disponibilidade usado no card e no detalhe. */
export function stockLabel(available: boolean, stock: number): string {
  if (!available || stock <= 0) return 'Indisponível';
  if (stock <= 5) return `Últimas ${stock} unidades`;
  return `${stock} em estoque`;
}
