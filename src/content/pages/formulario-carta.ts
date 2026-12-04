import {
  categoriasServico,
  modalidadesEtapa,
  perfisUsuario,
  publicosEspecificos,
  subcategoriasPorCategoria,
  tiposPrazo,
} from "../../features/carta/carta.catalogs";

export type CharterFormPartId = "about-service" | "audience-requirements" | "service-flow" | "service-attendance" | "final-information";
export type CharterFormFieldKind = "text" | "textarea" | "checkbox" | "checkbox-group" | "radio-group" | "select" | "multi-select" | "collection";

export const charterFormPageContent = {
  sectionLabel: "Reunir dados",
  title: "Elabore sua Carta de Serviço",
  /* Part of the title shown in the accent color. */
  titleHighlight: "Carta de Serviço",
  description: "Preencha as informações do serviço. Enquanto você escreve, vamos ajudar a melhorar os textos e mostrar o que ainda falta para sua Carta ficar completa.",
  progress: { title: "Progresso da sua Carta", question: "O que falta para finalizar?", currentPartExample: 1, totalParts: 5, labelTemplate: "Parte {current} de {total}" },
  parts: [
    {
      id: "about-service",
      title: "Sobre o serviço",
      shortTitle: "Sobre",
      description: "Comece pelas informações principais que ajudam o cidadão a entender o que é o serviço.",
      fields: [
        { id: "service-name", label: "Nome do serviço", kind: "text" },
        { id: "popular-name", label: "Nome popular", kind: "text" },
        { id: "service-description", label: "O que é o serviço", kind: "textarea", meaningfulWordLimit: 20, helpText: "Use até 20 palavras significativas em toda a descrição." },
        { id: "category", label: "Categoria", kind: "select", options: categoriasServico },
        { id: "subcategory", label: "Subcategoria", kind: "select", optionsByField: { fieldId: "category", values: subcategoriasPorCategoria } },
        { id: "topic", label: "Tópico", kind: "text" },
        { id: "active", label: "Ativo", kind: "checkbox" },
      ],
    },
    {
      id: "audience-requirements",
      title: "Público e requisitos",
      shortTitle: "Público",
      description: "Informe quem pode utilizar o serviço e o que é necessário para acessá-lo.",
      fields: [
        { id: "specific-audience", label: "Público específico", kind: "checkbox-group", options: publicosEspecificos, maximumSelections: 2, helpText: "Você pode escolher até 2 grupos de público específico." },
        { id: "user-profile", label: "Perfil do usuário", kind: "multi-select", options: perfisUsuario, minimumSelections: 1, helpText: "Você pode escolher vários perfis de usuário, mas deve selecionar ao menos 1." },
        { id: "who-can-use", label: "Quem pode utilizar", kind: "text" },
        { id: "required-documents", label: "Documentos necessários", kind: "collection", behavior: "crud" },
        {
          id: "costs-and-fees", label: "Custos e taxas", kind: "radio-group",
          options: [
            { id: "gratuito", label: "Gratuito" },
            { id: "sob-consulta", label: "Sob consulta" },
            { id: "com-taxa", label: "Com taxa" },
          ],
          detailField: { id: "cost-value-or-link", placeholder: "Informe o valor ou link da consulta", visibleFor: ["sob-consulta", "com-taxa"] },
        },
        { id: "deadline", label: "Prazos", fields: [
          { id: "maximum-deadline", label: "Prazo máximo", kind: "text" },
          { id: "deadline-type", label: "Tipo de prazo", kind: "select", options: tiposPrazo },
        ] },
      ],
    },
    {
      id: "service-flow", title: "Como o serviço funciona", shortTitle: "Funcionamento",
      description: "Organize o passo a passo que o cidadão precisa seguir para utilizar o serviço.",
      fields: [{ id: "service-steps", label: "Etapas do serviço", kind: "collection", addLabel: "Adicionar etapa", itemLabelTemplate: "Passo {number}", itemFields: [
        { id: "step-title", label: "Título da etapa", kind: "text" },
        { id: "citizen-guidance", label: "Orientação ao cidadão", kind: "text" },
        { id: "modality", label: "Modalidade", kind: "select", options: modalidadesEtapa },
      ], removeLabel: "Remover" }],
    },
    {
      id: "service-attendance", title: "Atendimento", shortTitle: "Atendimento",
      description: "Organize as informações sobre atendimento e agendamento do serviço.",
      fields: [
        { id: "requires-scheduling", label: "Necessita de agendamento?", kind: "select", options: ["Sim", "Não"] },
        { id: "scheduling-type", label: "Tipo de agendamento", kind: "checkbox-group", options: ["Online", "Presencial"], visibleWhen: { fieldId: "requires-scheduling", equals: "Sim" } },
        { id: "scheduling-system", label: "Sistema de agendamento", kind: "radio-group", visibleWhen: { fieldId: "scheduling-type", includes: "Online" }, options: [
          { id: "paraiba-digital", label: "Paraíba Digital", description: "O agendamento será feito pelo próprio Paraíba Digital." },
          { id: "sistema-externo", label: "Outro sistema ou site", description: "O agendamento será realizado em um sistema ou site externo." },
        ] },
        { id: "external-scheduling", visibleWhenAll: [{ fieldId: "scheduling-type", includes: "Online" }, { fieldId: "scheduling-system", equals: "sistema-externo" }], fields: [
          { id: "scheduling-link", label: "Link do agendamento", kind: "text" },
          { id: "scheduling-display", label: "Como o agendamento será exibido?", kind: "radio-group", options: [
            { id: "dentro-paraiba-digital", label: "Dentro do Paraíba Digital", description: "O cidadão permanece no Paraíba Digital durante todo o processo de agendamento." },
            { id: "nova-pagina", label: "Em uma nova página", description: "O cidadão será direcionado para um site externo para realizar o agendamento." },
          ] },
        ] },
      ],
    },
    {
      id: "final-information", title: "Informações finais", shortTitle: "Finais",
      description: "Inclua somente informações complementares que sejam importantes para o cidadão.",
      fields: [
        { id: "important-additional-information", label: "Informações adicionais importantes", kind: "textarea" },
        { id: "keywords", label: "Palavras-chave", kind: "text" },
      ],
    },
  ] satisfies readonly { id: CharterFormPartId; title: string; shortTitle: string; description: string; fields: readonly Record<string, unknown>[] }[],
  completion: {
    title: "Informações obrigatórias concluídas",
    description: "A revisão estrutural do snapshot atual não encontrou pendências. Isso não representa aprovação institucional nem publicação automática.",
    action: { label: "Ver tutorial de publicação", href: "/tutorial-paraiba-digital?etapa=1" },
  },
} as const;
