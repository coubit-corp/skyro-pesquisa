/*
 * Conteúdo da pesquisa Skyro.
 * Para mudar textos, perguntas ou opções, edite este arquivo.
 * As perguntas que têm campo correspondente no Google Forms estão mapeadas
 * em config.js (googleForms). Perguntas sem campo lá só ficam salvas no
 * navegador e no endpoint, se houver.
 *
 * Tipos de pergunta:
 *   "single" -> escolha única
 *   "multi"  -> múltipla escolha
 *   "text"   -> resposta livre
 *
 * Opção com o texto exato "Outro" libera um campo para descrever a resposta.
 * Perguntas com opcional: true podem ser deixadas em branco.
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
          id: "clientes_por_semana",
          tipo: "single",
          texto: "Quantos clientes ativos você atende por semana?",
          opcoes: ["Até 5", "De 6 a 15", "De 16 a 30", "Mais de 30"]
        },
        {
          id: "tempo_administrativo",
          tipo: "single",
          texto: "Quanto tempo por semana você gasta com agendamentos, mensagens e cobranças?",
          opcoes: ["Menos de 1 hora", "De 1 a 3 horas", "De 3 a 6 horas", "Mais de 6 horas"]
        },
        {
          id: "perdeu_clientes",
          tipo: "single",
          texto: "Você já perdeu clientes ou horários por falta de organização?",
          opcoes: ["Sim, com frequência", "Às vezes", "Nunca"]
        },
        {
          id: "o_que_atrai_cliente",
          tipo: "multi",
          texto: "O que mais pesa para um cliente novo escolher você?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Preço", "Indicação", "Avaliações", "Proximidade", "Especialidade", "Outro"]
        },
        {
          id: "informacoes_acompanhar",
          tipo: "multi",
          texto: "Que tipo de informação do cliente você gostaria de acompanhar na plataforma?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Evolução", "Metas", "Histórico de atendimentos", "Treinos ou planos alimentares", "Outro"]
        },
        {
          id: "perfil_publico",
          tipo: "single",
          texto: "Você usaria um perfil público com agenda online para receber agendamentos?",
          opcoes: ["Sim", "Talvez", "Não"]
        },
        {
          id: "barreiras_adocao",
          tipo: "multi",
          texto: "Quais são as principais barreiras para você adotar uma nova ferramenta?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Tempo para aprender", "Custo", "Medo de perder clientes", "Falta de integração com WhatsApp", "Outro"]
        },
        {
          id: "cidade_estado",
          tipo: "text",
          texto: "Qual é a sua cidade e estado?",
          placeholder: "Ex.: São Paulo - SP",
          opcional: true
        },
        {
          id: "convite_teste_antes_lancamento",
          tipo: "single",
          texto: "Você aceitaria receber um convite para testar a Skyro antes do lançamento?",
          opcoes: ["Sim", "Não"]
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
          texto: "1. Qual é a sua faixa etária?",
          opcoes: ["Menos de 18 anos", "18 a 24 anos", "25 a 34 anos", "35 a 44 anos", "45 a 59 anos", "60 anos ou mais"]
        },
        {
          id: "areas_bem_estar",
          tipo: "multi",
          texto: "2. Quais áreas do seu bem-estar você mais busca melhorar?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Corpo (atividade física e condicionamento)", "Mente (saúde emocional e equilíbrio)", "Alimentação (hábitos alimentares e nutrição)", "Nenhuma no momento", "Outra"]
        },
        {
          id: "acompanhamento_profissional",
          tipo: "multi",
          texto: "3. Atualmente, você faz acompanhamento com algum profissional?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Psicólogo(a)", "Nutricionista", "Personal trainer", "Outro profissional", "Não faço acompanhamento"]
        },
        {
          id: "dificuldade_autocuidado",
          tipo: "multi",
          texto: "4. Qual sua maior dificuldade para manter o autocuidado?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Falta de tempo", "Falta de motivação ou constância", "Encontrar profissionais de confiança", "Custo dos serviços", "Organizar minha rotina", "Não enfrento dificuldades", "Outro"]
        },
        {
          id: "tentou_mudar_habito",
          tipo: "single",
          texto: "5. Nos últimos 3 meses, você tentou melhorar algum hábito e teve dificuldades para continuar?",
          opcoes: ["Sim, várias vezes", "Sim, uma vez", "Não, consegui manter", "Não tentei mudar nenhum hábito"]
        },
        {
          id: "como_procura_profissional",
          tipo: "multi",
          texto: "6. Como costuma procurar profissionais?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Indicação de amigos ou familiares", "Instagram ou redes sociais", "Google", "Aplicativos especializados", "Convênio médico", "Nunca procurei"]
        },
        {
          id: "influencia_escolha",
          tipo: "multi",
          texto: "7. O que mais influencia sua escolha de um profissional?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Preço", "Avaliações de outros clientes", "Formação e experiência", "Indicações de conhecidos", "Facilidade de agendamento", "Atendimento online ou próximo de casa"]
        },
        {
          id: "funcionalidades_uteis",
          tipo: "multi",
          texto: "8. Quais funcionalidades seriam mais úteis para você? (Até 3)",
          dica: "Marque no máximo 3 opções.",
          opcoes: ["Encontrar profissionais de acordo com minhas necessidades", "Comparar perfis, especialidades e avaliações", "Agendar atendimentos pelo aplicativo", "Organizar hábitos e metas pessoais", "Acompanhar minha evolução", "Receber lembretes e notificações", "Nenhuma dessas funcionalidades"]
        },
        {
          id: "situacao_uso",
          tipo: "multi",
          texto: "9. Qual situação mais faria você utilizar o Skyro?",
          dica: "Pode marcar mais de uma opção.",
          opcoes: ["Encontrar um profissional de confiança", "Criar e manter hábitos saudáveis", "Acompanhar minha evolução", "Organizar meus atendimentos", "Nenhuma dessas situações"]
        },
        {
          id: "utilizaria",
          tipo: "single",
          texto: "10. Você utilizaria uma plataforma como o Skyro?",
          opcoes: ["Sim, com certeza", "Provavelmente sim", "Ainda não sei", "Provavelmente não", "Não utilizaria"]
        },
        {
          id: "o_que_precisa_existir",
          tipo: "text",
          texto: "11. O que precisaria existir no Skyro para você realmente querer utilizá-lo?",
          placeholder: "Escreva com suas palavras",
          opcional: true
        },
        {
          id: "participar_testes",
          tipo: "single",
          texto: "12. Gostaria de participar gratuitamente dos primeiros testes do Skyro?",
          opcoes: ["Sim, gostaria!", "Talvez, dependendo de como funcionar", "Não tenho interesse"]
        },
        {
          id: "contato_nome",
          tipo: "text",
          texto: "13. Seu nome (opcional)",
          placeholder: "Seu nome",
          opcional: true
        },
        {
          id: "contato_whatsapp_email",
          tipo: "text",
          texto: "14. Seu WhatsApp ou e-mail (opcional)",
          placeholder: "Seu WhatsApp ou e-mail",
          opcional: true
        },
        {
          id: "autoriza_contato",
          tipo: "single",
          texto: "15. Você autoriza a Coubit a entrar em contato sobre os testes do Skyro?",
          opcoes: ["Sim, autorizo", "Não autorizo"],
          opcional: true
        },
        {
          id: "formato_atendimento",
          tipo: "single",
          texto: "Você prefere atendimento presencial, online ou os dois?",
          opcoes: ["Presencial", "Online", "Os dois"]
        },
        {
          id: "disposicao_pagar_usuario",
          tipo: "single",
          texto: "Quanto você pagaria por mês por uma plataforma que reúne profissionais e acompanhamento?",
          opcoes: ["Até R$ 19,90", "De R$ 20,00 a R$ 39,90", "De R$ 40,00 a R$ 59,90", "R$ 60,00 ou mais", "Não pagaria"]
        },
        {
          id: "um_app_ou_varios",
          tipo: "single",
          texto: "Você preferiria cuidar do corpo, da mente e da alimentação em um só app, ou em apps separados?",
          opcoes: ["Em um só app", "Em apps separados", "Tanto faz"]
        },
        {
          id: "mudaria_na_saude",
          tipo: "text",
          texto: "Se pudesse mudar uma coisa na forma como cuida da sua saúde hoje, o que seria?",
          placeholder: "Escreva com suas palavras",
          opcional: true
        },
        {
          id: "cidade_estado",
          tipo: "text",
          texto: "Qual é a sua cidade e estado?",
          placeholder: "Ex.: São Paulo - SP",
          opcional: true
        },
        {
          id: "convite_teste_antes_lancamento",
          tipo: "single",
          texto: "Você aceitaria receber um convite para testar a Skyro antes do lançamento?",
          opcoes: ["Sim", "Não"]
        }
      ]
    }
  }
};
