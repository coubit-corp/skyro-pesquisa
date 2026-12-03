/*
 * Configuração da pesquisa.
 *
 * endpoint: URL que recebe cada resposta por POST (ex.: Apps Script ligado a
 * uma planilha). Deixe "" para não usar.
 *
 * googleForms: envia as respostas direto para cada Google Form.
 *   - action: URL do formulário terminada em /formResponse
 *   - campos: para cada pergunta do site, o campo do Forms (entry) e a lista
 *     de opções do Forms na MESMA ordem das opções do site.
 *     Uma opção com valor null é a opção "Outro" nativa do Forms: o texto
 *     digitado é enviado no campo de texto dela.
 *   Perguntas que não aparecem em "campos" não existem no Forms e não são enviadas.
 */
window.SKYRO_CONFIG = {
  endpoint: "",

  googleForms: {
    profissional: {
      action: "https://docs.google.com/forms/d/e/1FAIpQLSdeAEI6-F6Fan6pLzFx_feN-Dvs7pOZEd_hhiofc2PosPYwLg/formResponse",
      campos: {
        area: { entry: "entry.146580964", opcoes: ["A) Educação Física / Personal Trainer", "B) Nutrição", "C) Psicologia", "D) Fisioterapia", "Outro"] },
        faixa_etaria: { entry: "entry.229590908", opcoes: ["A) 18 a 24 anos", "B) 25 a 34 anos", "C) 35 a 44 anos", "D) 45 a 54 anos", "E) 55 anos ou mais", "Prefiro não informar"] },
        sexo: { entry: "entry.1878961015", opcoes: ["A) Feminino", "B) Masculino", "C) Outro / Prefiro me autodescrever", "Prefiro não informar"] },
        captacao: { entry: "entry.801406511", opcoes: ["A) Instagram e redes sociais", "B) Indicações de clientes", "C) Plataformas de divulgação e agendamento", "D) Parcerias com outros profissionais", null] },
        maior_dificuldade: { entry: "entry.923798711", opcoes: ["A) Conquistar novos clientes", "B) Fidelizar clientes atuais", "C) Organizar agendamentos e atendimentos", "D) Divulgar meus serviços", "E) Não tenho dificuldades significativas", null] },
        frequencia_dificuldade: { entry: "entry.1192025503", opcoes: ["A) Diariamente", "B) Algumas vezes por semana", "C) Algumas vezes por mês", "D) Raramente", "E) Não enfrento essa dificuldade"] },
        ferramentas: { entry: "entry.1209847035", opcoes: ["A) Instagram, Facebook ou outras redes sociais", "B) WhatsApp", "C) Plataformas especializadas de agendamento", "D) Planilhas ou agenda", "E) Não utilizo nenhuma ferramenta", null] },
        funcionalidades: { entry: "entry.112773726", opcoes: ["A) Divulgação do perfil profissional", "B) Agendamento de atendimentos", "C) Comunicação e acompanhamento dos clientes", "D) Registro de hábitos e evolução dos clientes", "E) Pagamentos e controle financeiro", null] },
        melhoria: { entry: "entry.770986110" },
        paga_ferramenta: { entry: "entry.1774432259", opcoes: ["A) Sim, pago mensalmente.", "B) Sim, pago anualmente.", "C) Utilizo apenas ferramentas gratuitas.", "D) Não utilizo nenhuma ferramenta."] },
        disposicao_pagar: { entry: "entry.1410307730", opcoes: ["A) Até R$ 19,90", "B) De R$ 20,00 a R$ 39,90", "C) De R$ 40,00 a R$ 59,90", "D) R$ 60,00 ou mais", "E) Não pagaria"] },
        interesse_teste: { entry: "entry.597995326", opcoes: ["A) Sim", "B) Talvez", "C) Não"] },
        contato_nome: { entry: "entry.1654708653" },
        contato_whatsapp_email: { entry: "entry.1755675433" },
        autoriza_contato: { entry: "entry.860868153", opcoes: ["A) Sim, autorizo.", "B) Não autorizo."] }
      }
    },

    usuario: {
      action: "https://docs.google.com/forms/d/e/1FAIpQLSdmDHJTb6RaH-nebSgc32VJG6-iy52BDwemmsKLrtDPitaAnQ/formResponse",
      paginas: "0,1,2,3",
      campos: {
        faixa_etaria: { entry: "entry.1747060308", opcoes: ["Menos de 18 anos", "18 a 24 anos", "25 a 34 anos", "35 a 44 anos", "45 a 59 anos", "60 anos ou mais"] },
        areas_bem_estar: { entry: "entry.1771193267", opcoes: ["Corpo (atividade física e condicionamento)", "Mente (saúde emocional e equilíbrio)", "Alimentação (hábitos alimentares e nutrição)", "Nenhuma no momento", "Outra"] },
        acompanhamento_profissional: { entry: "entry.2088954741", opcoes: ["Psicólogo(a)", "Nutricionista", "Personal trainer", "Outro profissional", "Não faço acompanhamento"] },
        dificuldade_autocuidado: { entry: "entry.1684458951", opcoes: ["Falta de tempo", "Falta de motivação ou constância", "Encontrar profissionais de confiança", "Custo dos serviços", "Organizar minha rotina", "Não enfrento dificuldades", "Outro"] },
        tentou_mudar_habito: { entry: "entry.965711133", opcoes: ["Sim, várias vezes", "Sim, uma vez", "Não, consegui manter", "Não tentei mudar nenhum hábito"] },
        como_procura_profissional: { entry: "entry.898176932", opcoes: ["Indicação de amigos ou familiares", "Instagram ou redes sociais", "Google", "Aplicativos especializados", "Convênio médico", "Nunca procurei"] },
        influencia_escolha: { entry: "entry.1946356872", opcoes: ["Preço", "Avaliações de outros clientes", "Formação e experiência", "Indicações de conhecidos", "Facilidade de agendamento", "Atendimento online ou próximo de casa"] },
        funcionalidades_uteis: { entry: "entry.28750826", opcoes: ["Encontrar profissionais de acordo com minhas necessidades", "Comparar perfis, especialidades e avaliações", "Agendar atendimentos pelo aplicativo", "Organizar hábitos e metas pessoais", "Acompanhar minha evolução", "Receber lembretes e notificações", "Nenhuma dessas funcionalidades"] },
        situacao_uso: { entry: "entry.1310914967", opcoes: ["Encontrar um profissional de confiança", "Criar e manter hábitos saudáveis", "Acompanhar minha evolução", "Organizar meus atendimentos", "Nenhuma dessas situações"] },
        utilizaria: { entry: "entry.1997480886", opcoes: ["Sim, com certeza", "Provavelmente sim", "Ainda não sei", "Provavelmente não", "Não utilizaria"] },
        o_que_precisa_existir: { entry: "entry.1367183238" },
        participar_testes: { entry: "entry.1445504507", opcoes: ["Sim, gostaria!", "Talvez, dependendo de como funcionar", "Não tenho interesse"] },
        contato_nome: { entry: "entry.1333854793" },
        contato_whatsapp_email: { entry: "entry.1650633155" },
        autoriza_contato: { entry: "entry.1783764610", opcoes: ["Sim, autorizo", "Não autorizo"] }
      }
    }
  }
};
