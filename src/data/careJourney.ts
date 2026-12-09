export interface CareConversation { id: string; label: string; spec: string; description: string; xPercent: number; yPercent: number; }
export interface CareStage { id: string; layerName: string; stageLabel: string; progressPercent: number; stageCaption: string; summary: string; }
export const CARE_CONVERSATIONS: CareConversation[] = [
  {
    "id": "historia",
    "label": "A sua história",
    "spec": "O que você está vivendo?",
    "description": "A terapia começa com o que você está vivendo e com aquilo que deseja compreender ou transformar.",
    "xPercent": 30,
    "yPercent": 62
  },
  {
    "id": "contexto",
    "label": "O seu contexto",
    "spec": "Um olhar para a sua singularidade",
    "description": "Em cada processo, considero a sua história, o contexto em que você vive e os objetivos que traz.",
    "xPercent": 59,
    "yPercent": 42
  },
  {
    "id": "caminhos",
    "label": "Caminhos possíveis",
    "spec": "Com cuidado e clareza",
    "description": "Um espaço para reconhecer o que precisa de atenção e construir caminhos possíveis, com respeito à singularidade de cada pessoa, casal ou família.",
    "xPercent": 77,
    "yPercent": 24
  }
];
export const CARE_STAGES: CareStage[] = [
  {
    "id": "antes",
    "layerName": "Antes do encontro",
    "stageLabel": "Conversar",
    "progressPercent": 24,
    "stageCaption": "O primeiro contato",
    "summary": "Converse com a JUNTO para conhecer modalidades, horários e informações de atendimento."
  },
  {
    "id": "durante",
    "layerName": "No encontro",
    "stageLabel": "Compreender",
    "progressPercent": 56,
    "stageCaption": "A sua história importa",
    "summary": "O processo considera o que você está vivendo, seu contexto e aquilo que deseja compreender ou transformar."
  },
  {
    "id": "depois",
    "layerName": "Ao longo do processo",
    "stageLabel": "Construir",
    "progressPercent": 88,
    "stageCaption": "Caminhos possíveis",
    "summary": "Escuta cuidadosa, vínculo e conhecimento psicológico orientado por evidências científicas, com respeito à sua singularidade."
  }
];
