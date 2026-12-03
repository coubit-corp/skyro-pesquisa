/*
 * Conteúdo da pesquisa Skyro.
 * Para mudar textos, perguntas ou opções, edite apenas este arquivo.
 *
 * Tipos de pergunta:
 *   "single" -> escolha única (rádio)
 *   "multi"  -> múltipla escolha (checkbox)
 *   "text"   -> resposta livre
 *
 * Opção com o texto exato "Outro" libera um campo para descrever a resposta.
 * Perguntas com optional: true podem ser deixadas em branco.
 */
window.SKYRO_PESQUISA = {
  whatsapp: {
    profissional: "https://chat.whatsapp.com/CJhT3ApvPZP59C3j9ksOly?s=cl&p=i&iam=2",
    usuario: "https://chat.whatsapp.com/BQwGk3eP5q6Duz9laN9MI3?s=cl&p=i&iam=2"
  },

  surveys: {
    profissional: {
      titulo: "Pesquisa de Profissionais",
      subtitulo: "Nutricionistas, personal trainers, psicólogos e fisioterapeutas",
      intro: [
        "Olá, tudo bem? Somos a Coubit, uma equipe de jovens empreendedores que está desenvolvendo a Skyro, uma plataforma digital de autocuidado e bem-estar.",
        "Nossa proposta é conectar pessoas a profissionais especializados em saúde física, saúde mental e nutrição, reunindo diferentes serviços em um único ambiente.",
        "Esta pesquisa busca compreender os desafios enfrentados pelos profissionais, identificar suas necessidades e descobrir quais soluções realmente fariam diferença em sua rotina. Leva cerca de 3 minutos."
      ],
      questions: [
        {
          id: "area",
          tipo: "single",
          texto: "Qual é a sua área de atuação profissional?",
          opcoes: ["Educação Física / Personal Trainer", "Nutrição", "Psicologia", "Fisioterapia", "Outro"]
        },
        {
          id: "faixa_etaria",
          tipo: "single",
          texto: "Qual é a sua faixa etária?",
          opcoes: ["18 a 24 anos", "25 a 34 anos", "35 a 44 anos", "45 a 54 anos", "55 anos ou mais", "Prefiro não informar"]
        },
        {
          id: "sexo",
          tipo: "single",
          texto: "Qual é o seu sexo?",
          opcoes: ["Feminino", "Masculino", "Outro / Prefiro me autodescrever", "Prefiro não informar"]
        },
        {
          id: "captacao",
          tipo: "single",
          texto: "Como você costuma conquistar novos clientes atualmente?",
          opcoes: ["Instagram e redes sociais", "Indicações de clientes", "Plataformas de divulgação e agendamento", "Parcerias com outros profissionais", "Outro"]
        },
        {
          id: "maior_dificuldade",
          tipo: "single",
          texto: "Qual é sua maior dificuldade profissional?",
          opcoes: ["Conquistar novos clientes", "Fidelizar clientes atuais", "Organizar agendamentos e atendimentos", "Divulgar meus serviços", "Não tenho dificuldades significativas", "Outro"]
        },
        {
          id: "frequencia_dificuldade",
          tipo: "single",
          texto: "Com que frequência você enfrenta a principal dificuldade que selecionou?",
          opcoes: ["Diariamente", "Algumas vezes por semana", "Algumas vezes por mês", "Raramente", "Não enfrento essa dificuldade"]
        },
        {
          id: "ferramentas",
          tipo: "multi",
          texto: "Quais ferramentas você utiliza atualmente para divulgar seus serviços ou gerenciar atendimentos?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Instagram, Facebook ou outras redes sociais", "WhatsApp", "Plataformas especializadas de agendamento", "Planilhas ou agenda", "Não utilizo nenhuma ferramenta", "Outro"]
        },
        {
          id: "funcionalidades",
          tipo: "multi",
          texto: "Quais funcionalidades tornariam o Skyro útil para sua rotina profissional?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Divulgação do perfil profissional", "Agendamento de atendimentos", "Comunicação e acompanhamento dos clientes", "Registro de hábitos e evolução dos clientes", "Pagamentos e controle financeiro", "Outro"]
        },
        {
          id: "melhoria",
          tipo: "text",
          texto: "Se você pudesse melhorar uma única coisa na forma como administra seus atendimentos ou conquista clientes, o que seria?",
          placeholder: "Escreva com suas palavras"
        },
        {
          id: "paga_ferramenta",
          tipo: "single",
          texto: "Você paga atualmente por alguma ferramenta para divulgar seus serviços ou gerenciar seus atendimentos?",
          opcoes: ["Sim, pago mensalmente.", "Sim, pago anualmente.", "Utilizo apenas ferramentas gratuitas.", "Não utilizo nenhuma ferramenta."]
        },
        {
          id: "disposicao_pagar",
          tipo: "single",
          texto: "Quanto você estaria disposto(a) a pagar mensalmente pela Skyro?",
          dica: "Considere uma plataforma que permita divulgar seus serviços, atrair novos clientes, organizar agendamentos e acompanhar a evolução de pacientes ou alunos.",
          opcoes: ["Até R$ 19,90", "De R$ 20,00 a R$ 39,90", "De R$ 40,00 a R$ 59,90", "R$ 60,00 ou mais", "Não pagaria"]
        },
        {
          id: "interesse_teste",
          tipo: "single",
          texto: "Você teria interesse em testar gratuitamente uma primeira versão do Skyro?",
          opcoes: ["Sim", "Talvez", "Não"]
        },
        {
          id: "contato_nome",
          tipo: "text",
          texto: "Seu nome",
          dica: "Identificação opcional. Só preencha se quiser participar dos futuros testes.",
          placeholder: "Seu nome",
          opcional: true
        },
        {
          id: "contato_whatsapp_email",
          tipo: "text",
          texto: "WhatsApp ou e-mail para futuros testes",
          placeholder: "Seu WhatsApp ou e-mail",
          opcional: true
        },
        {
          id: "autoriza_contato",
          tipo: "single",
          texto: "Você autoriza a equipe Coubit a entrar em contato para convidá-lo(a) a participar dos testes do Skyro?",
          dica: "As informações serão usadas apenas pela equipe Coubit para falar sobre os testes do projeto.",
          opcoes: ["Sim, autorizo.", "Não autorizo."],
          opcional: true
        }
      ]
    },

    usuario: {
      titulo: "Pesquisa de Usuários",
      subtitulo: "Para quem quer cuidar melhor de corpo, mente e alimentação",
      intro: [
        "Conheça o Skyro: seu bem-estar em um só lugar!",
        "Imagine querer cuidar melhor de você, mas não saber por onde começar, ter dificuldade para encontrar profissionais de confiança ou não conseguir manter uma rotina saudável.",
        "É para facilitar essa jornada que estamos desenvolvendo o Skyro. Nossa proposta é reunir, em uma única plataforma, ferramentas e profissionais que ajudem você a cuidar de três áreas essenciais da sua vida: Corpo, Mente e Alimentação.",
        "O Skyro ainda está em desenvolvimento, e queremos entender quais dessas possibilidades realmente fariam diferença na sua vida. Agora que você conhece a ideia, queremos ouvir sua opinião!"
      ],
      questions: [
        {
          id: "faixa_etaria",
          tipo: "single",
          texto: "Qual é a sua faixa etária?",
          opcoes: ["Menos de 18 anos", "18 a 24 anos", "25 a 34 anos", "35 a 44 anos", "45 a 59 anos", "60 anos ou mais"]
        },
        {
          id: "areas_bem_estar",
          tipo: "multi",
          texto: "Quais áreas do seu bem-estar você mais busca melhorar?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Corpo (atividade física e condicionamento)", "Mente (saúde emocional e equilíbrio)", "Alimentação (hábitos alimentares e nutrição)", "Nenhuma no momento", "Outro"]
        }
        /*
         * TODO: a pesquisa de usuários tem 4 páginas no Google Forms, mas só as
         * 2 primeiras perguntas foram lidas. Envie as demais para completar esta lista.
         */
      ]
    }
  }
};
