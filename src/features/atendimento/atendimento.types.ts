export type AttendanceFields = {
  nome: string;
  orgao: string;
  setor: string;
  emailInstitucional: string;
  telefone: string;
  assunto: string;
  descricaoDuvida?: string;
};

export type AttendancePayload = AttendanceFields & { horarioId: string };

export type AttendanceSlot = {
  id: string;
  inicio: string;
  fim: string;
  timezone: string;
};

export type AttendanceContext = {
  canal: { status: "ativo" | "pendente" | "pausado"; notice?: string };
  aceitaNovasSolicitacoes: boolean;
  timezone: string;
  maxDiasConsulta: number;
  limitesCampos: Record<string, number>;
  politicaVersao: string;
  csrfToken: string;
};

export type AttendanceReceipt = {
  referencia: string;
  estado: "registrada_aguardando_confirmacao";
  inicio: string;
  fim: string;
  timezone: string;
};

export type SolicitacaoAtendimento = {
  nome: string;
  orgao: string;
  setor: string;
  emailInstitucional: string;
  telefone: string;
  assunto: string;
  data: string;
  horario: string;
};
