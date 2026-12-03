(function () {
  "use strict";

  var DATA = window.SKYRO_PESQUISA;
  var CFG = window.SKYRO_CONFIG || {};
  var STORAGE_KEY = "skyro-pesquisa-respostas";
  var OTHER = "Outro";

  var app = document.getElementById("app");
  var state = null; // { tipo, step, respostas, outros, erro, enviando }

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] == null || attrs[k] === false) return;
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k.indexOf("on") === 0) node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null || c === false) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function render(nodes) {
    app.replaceChildren();
    nodes.forEach(function (n) { app.appendChild(n); });
    window.scrollTo(0, 0);
    var h = app.querySelector("h1, h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  function pesquisa(tipo) { return DATA.surveys[tipo]; }

  function isOther(opcao) { return opcao === OTHER; }

  // ---------- rotas ----------
  function route() {
    var partes = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var rota = partes[0];
    var tipo = partes[1];

    if ((rota === "profissional" || rota === "usuario") && pesquisa(rota)) {
      startSurvey(rota);
    } else if (rota === "obrigado" && pesquisa(tipo)) {
      renderDone(tipo);
    } else {
      renderHome();
    }
  }

  // ---------- início ----------
  function renderHome() {
    state = null;
    document.title = "Skyro | Pesquisa de Validação de Mercado";

    var escolhaProfissional = el("a", {
      href: "#/profissional",
      class: "choice",
      "aria-label": "Sou profissional da área de saúde e bem-estar"
    }, [
      el("span", { class: "choice-icon", "aria-hidden": "true", text: "🩺" }),
      el("span", {}, [
        el("span", { class: "choice-title", text: "Sou profissional" }),
        el("span", { class: "choice-desc", text: "Personal trainer, nutricionista, psicólogo ou fisioterapeuta." })
      ])
    ]);

    var escolhaUsuario = el("a", {
      href: "#/usuario",
      class: "choice",
      "aria-label": "Sou usuário que quer cuidar do bem-estar"
    }, [
      el("span", { class: "choice-icon", "aria-hidden": "true", text: "🌱" }),
      el("span", {}, [
        el("span", { class: "choice-title", text: "Sou usuário" }),
        el("span", { class: "choice-desc", text: "Quero cuidar do meu corpo, mente e alimentação." })
      ])
    ]);

    render([
      el("section", { class: "hero" }, [
        el("h1", { text: "Seu bem-estar em um só lugar" }),
        el("p", { class: "muted", text: "Estamos criando a Skyro, uma plataforma que conecta pessoas a profissionais de saúde física, saúde mental e nutrição. Antes de construir, queremos ouvir você." }),
        el("p", { class: "muted", text: "Leva cerca de 3 minutos. Escolha o perfil que mais combina com você:" })
      ]),
      el("nav", { class: "choices", "aria-label": "Escolha o seu perfil" }, [escolhaProfissional, escolhaUsuario])
    ]);
  }

  // ---------- pesquisa ----------
  function startSurvey(tipo) {
    state = { tipo: tipo, step: -1, respostas: {}, outros: {}, erro: "", enviando: false };
    renderStep();
  }

  function totalPerguntas() {
    return pesquisa(state.tipo).questions.length;
  }

  function renderStep() {
    var survey = pesquisa(state.tipo);
    document.title = survey.titulo + " | Skyro";

    if (state.step === -1) return renderIntro(survey);
    if (state.step >= totalPerguntas()) return renderReview(survey);
    return renderQuestion(survey);
  }

  function renderIntro(survey) {
    render([
      el("div", { class: "card" }, [
        el("p", { class: "q-number", text: survey.titulo }),
        el("h1", { text: "Vamos conversar rapidinho" }),
        el("p", { class: "muted", text: survey.subtitulo }),
        el("div", { class: "stack" }, survey.intro.map(function (p) {
          return el("p", { text: p });
        })),
        el("div", { class: "actions" }, [
          el("button", { class: "btn btn-primary", type: "button", text: "Começar", onclick: function () { state.step = 0; renderStep(); } })
        ]),
        el("button", { class: "back-link", type: "button", text: "Trocar de perfil", onclick: function () { location.hash = "#/"; } })
      ])
    ]);
  }

  function renderQuestion(survey) {
    var total = totalPerguntas();
    var i = state.step;
    var q = survey.questions[i];
    var pct = Math.round((i / total) * 100);

    var inputsWrap = el("div", { class: "options" });
    var respostaAtual = state.respostas[q.id];

    if (q.tipo === "text") {
      var area = q.id === "melhoria"
        ? el("textarea", { id: "campo", rows: "5", placeholder: q.placeholder || "" })
        : el("input", { id: "campo", type: "text", placeholder: q.placeholder || "", autocomplete: "off" });
      area.value = respostaAtual || "";
      inputsWrap.appendChild(area);
    } else {
      var tipoInput = q.tipo === "multi" ? "checkbox" : "radio";
      var valoresSelecionados = q.tipo === "multi" ? (respostaAtual || []) : [respostaAtual];

      q.opcoes.forEach(function (opcao) {
        var marcado = valoresSelecionados.indexOf(opcao) !== -1;
        var input = el("input", {
          type: tipoInput,
          name: q.id,
          value: opcao,
          onchange: function () { onOptionChange(q, opcao, input.checked); }
        });
        input.checked = marcado;

        var label = el("label", { class: "option" + (marcado ? " is-selected" : "") }, [input, el("span", { text: opcao })]);
        inputsWrap.appendChild(label);

        if (isOther(opcao)) {
          var outroInput = el("input", {
            type: "text",
            class: "option-other",
            placeholder: "Qual?",
            "aria-label": "Descreva a opção Outro",
            oninput: function () { state.outros[q.id] = outroInput.value; }
          });
          outroInput.value = state.outros[q.id] || "";
          outroInput.hidden = !marcado;
          outroInput.dataset.outro = q.id;
          inputsWrap.appendChild(outroInput);
        }
      });
    }

    var botoes = [];
    if (i > 0) {
      botoes.push(el("button", { class: "btn btn-ghost", type: "button", text: "Voltar", onclick: function () { salvarCampoAtual(q); state.erro = ""; state.step--; renderStep(); } }));
    }
    botoes.push(el("button", { class: "btn btn-primary", type: "button", text: "Próxima", onclick: function () { avancar(q); } }));

    var erro = state.erro ? el("p", { class: "error", role: "alert", text: state.erro }) : null;

    render([
      el("div", { class: "card" }, [
        el("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pct) }, [
          el("div", { class: "progress-bar", style: "width:" + pct + "%" })
        ]),
        el("p", { class: "progress-label", text: "Pergunta " + (i + 1) + " de " + total }),
        el("p", { class: "q-number", text: survey.titulo }),
        el("h2", { class: "q-text" }, [
          q.texto,
          q.opcional ? el("span", { class: "q-optional", text: "(opcional)" }) : null
        ]),
        q.dica ? el("p", { class: "q-hint", text: q.dica }) : null,
        inputsWrap,
        erro,
        el("div", { class: "actions" }, botoes)
      ])
    ]);

    // Campo "Outro" e texto livre: sincroniza estado ao digitar
    var campo = app.querySelector("#campo");
    if (campo) campo.addEventListener("input", function () { state.respostas[q.id] = campo.value; });
  }

  function onOptionChange(q, opcao, marcado) {
    state.erro = "";
    if (q.tipo === "multi") {
      var lista = state.respostas[q.id] || [];
      if (marcado) {
        if (lista.indexOf(opcao) === -1) lista.push(opcao);
      } else {
        lista = lista.filter(function (v) { return v !== opcao; });
      }
      state.respostas[q.id] = lista;
    } else {
      state.respostas[q.id] = opcao;
    }

    // Atualiza visual sem recriar a tela
    app.querySelectorAll('input[name="' + q.id + '"]').forEach(function (inp) {
      var label = inp.closest(".option");
      if (label) label.classList.toggle("is-selected", inp.checked);
      if (isOther(inp.value)) {
        var campo = app.querySelector('input[data-outro="' + q.id + '"]');
        if (campo) campo.hidden = !inp.checked;
      }
    });
  }

  function salvarCampoAtual(q) {
    var campo = app.querySelector("#campo");
    if (campo) state.respostas[q.id] = campo.value;
    var outro = app.querySelector('input[data-outro="' + q.id + '"]');
    if (outro) state.outros[q.id] = outro.value;
  }

  function avancar(q) {
    salvarCampoAtual(q);
    var erro = validar(q);
    if (erro) {
      state.erro = erro;
      renderStep();
      return;
    }
    state.erro = "";
    state.step++;
    renderStep();
  }

  function validar(q) {
    if (q.opcional) return "";
    var r = state.respostas[q.id];
    if (q.tipo === "text") {
      return (r || "").trim() ? "" : "Escreva uma resposta para continuar.";
    }
    var selecionados = q.tipo === "multi" ? (r || []) : (r ? [r] : []);
    if (selecionados.length === 0) {
      return q.tipo === "multi" ? "Marque pelo menos uma opção para continuar." : "Escolha uma opção para continuar.";
    }
    if (selecionados.indexOf(OTHER) !== -1 && !(state.outros[q.id] || "").trim()) {
      return "Descreva a opção \"Outro\" ou desmarque-a.";
    }
    return "";
  }

  // ---------- revisão / envio ----------
  function renderReview(survey) {
    var resumo = survey.questions.map(function (q) {
      var r = state.respostas[q.id];
      var texto = Array.isArray(r) ? r.join(", ") : (r || "");
      if (q.tipo !== "text" && texto.indexOf(OTHER) !== -1 && state.outros[q.id]) {
        texto = texto.replace(OTHER, OTHER + ": " + state.outros[q.id].trim());
      }
      return { pergunta: q.texto, resposta: texto || "—" };
    });

    var botaoEnviar = el("button", {
      class: "btn btn-primary btn-block",
      type: "button",
      text: state.enviando ? "Enviando..." : "Enviar respostas",
      disabled: state.enviando ? "disabled" : null,
      onclick: enviar
    });

    render([
      el("div", { class: "card" }, [
        el("div", { class: "progress" }, [el("div", { class: "progress-bar", style: "width:100%" })]),
        el("p", { class: "progress-label", text: "Última etapa" }),
        el("h2", { text: "Tudo certo?" }),
        el("p", { class: "muted", text: "Confira suas respostas antes de enviar. Você pode voltar e alterar qualquer uma." }),
        el("div", { class: "stack" }, resumo.map(function (item, idx) {
          return el("div", { class: "option", style: "display:block" }, [
            el("p", { class: "q-hint", style: "margin:0 0 4px", text: (idx + 1) + ". " + item.pergunta }),
            el("p", { style: "margin:0; font-weight:600", text: item.resposta })
          ]);
        })),
        state.erro ? el("p", { class: "error", role: "alert", text: state.erro }) : null,
        el("div", { class: "actions" }, [
          el("button", { class: "btn btn-ghost", type: "button", text: "Voltar e revisar", onclick: function () { state.step = totalPerguntas() - 1; renderStep(); } }),
          botaoEnviar
        ])
      ])
    ]);
  }

  function enviar() {
    if (state.enviando) return;
    state.enviando = true;
    state.erro = "";
    renderStep();

    var tipo = state.tipo;
    var registro = montarRegistro(tipo);
    salvarLocal(registro);

    var google = montarGoogle(tipo);
    Promise.all([enviarRemoto(registro), enviarGoogle(google)]).then(function () {
      state.enviando = false;
      location.hash = "#/obrigado/" + tipo;
    });
  }

  function montarRegistro(tipo) {
    var respostas = {};
    pesquisa(tipo).questions.forEach(function (q) {
      var r = state.respostas[q.id];
      if (q.tipo === "text") {
        respostas[q.id] = (r || "").trim();
        return;
      }
      var lista = Array.isArray(r) ? r : (r ? [r] : []);
      respostas[q.id] = lista.map(function (v) {
        return isOther(v) && state.outros[q.id] ? OTHER + ": " + state.outros[q.id].trim() : v;
      });
      if (q.tipo === "single") respostas[q.id] = respostas[q.id][0] || "";
    });
    return {
      tipo: tipo,
      enviadoEm: new Date().toISOString(),
      respostas: respostas
    };
  }

  // Monta o envio para o Google Form: cada resposta vai para o campo (entry)
  // correspondente, com a opção do Forms na mesma posição da opção do site.
  function montarGoogle(tipo) {
    var gf = CFG.googleForms && CFG.googleForms[tipo];
    if (!gf || !gf.action) return null;

    var body = new URLSearchParams();
    body.append("fvv", "1");
    // Formulários com várias páginas exigem a sequência das páginas visitadas.
    body.append("pageHistory", gf.paginas || "0");

    pesquisa(tipo).questions.forEach(function (q) {
      var campo = gf.campos[q.id];
      if (!campo) return;
      var r = state.respostas[q.id];

      if (q.tipo === "text") {
        var texto = (r || "").trim();
        if (texto) body.append(campo.entry, texto);
        return;
      }

      var lista = Array.isArray(r) ? r : (r ? [r] : []);
      lista.forEach(function (valor) {
        var g = campo.opcoes[q.opcoes.indexOf(valor)];
        if (g == null || g === "") {
          body.append(campo.entry, "__other_option__");
          body.append(campo.entry + ".other_option_response", (state.outros[q.id] || "").trim());
        } else {
          body.append(campo.entry, g);
        }
      });
    });

    return { action: gf.action, body: body };
  }

  function enviarGoogle(envio) {
    if (!envio) return Promise.resolve();
    return fetch(envio.action, {
      method: "POST",
      mode: "no-cors",
      body: envio.body
    }).catch(function (err) {
      console.warn("Não foi possível enviar ao Google Forms:", err);
    });
  }

  function salvarLocal(registro) {
    try {
      var atuais = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      atuais.push(registro);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(atuais));
    } catch (e) {
      // navegador sem localStorage (modo privado, bloqueado): segue normalmente
    }
  }

  function enviarRemoto(registro) {
    if (!CFG.endpoint) return Promise.resolve();
    return fetch(CFG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(registro)
    }).catch(function (err) {
      console.warn("Não foi possível enviar a resposta ao servidor:", err);
    });
  }

  // ---------- conclusão ----------
  function renderDone(tipo) {
    state = null;
    var survey = pesquisa(tipo);
    var grupo = DATA.whatsapp[tipo];
    var nomeGrupo = tipo === "profissional" ? "profissionais" : "usuários";
    document.title = "Obrigado | Skyro";

    render([
      el("div", { class: "card done" }, [
        el("div", { class: "done-icon", "aria-hidden": "true", text: "✓" }),
        el("h1", { text: "Obrigado por participar!" }),
        el("p", { class: "muted", text: "Sua resposta da " + survey.titulo.toLowerCase() + " foi registrada. Ela ajuda a Skyro a ser feita do jeito certo." }),
        el("div", { class: "group-box" }, [
          el("h2", { text: "Entre no grupo de " + nomeGrupo }),
          el("p", { text: "Acompanhe as novidades, participe dos próximos testes e troque ideias com a comunidade Skyro." }),
          el("a", {
            class: "btn btn-whatsapp",
            href: grupo,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Entrar no grupo no WhatsApp"
          })
        ]),
        el("button", { class: "back-link", type: "button", text: "Voltar ao início", onclick: function () { location.hash = "#/"; } })
      ])
    ]);
  }

  // ---------- start ----------
  window.addEventListener("hashchange", route);
  route();
})();
