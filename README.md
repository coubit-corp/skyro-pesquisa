# Skyro | Pesquisa de Validação de Mercado

Site estático (HTML, CSS e JavaScript puros, sem build). A pessoa escolhe se é
**profissional** ou **usuário**, responde a pesquisa correspondente e, ao final,
é direcionada ao grupo de WhatsApp do seu perfil.

## Estrutura

| Arquivo        | Para que serve                                              |
| -------------- | ----------------------------------------------------------- |
| `index.html`   | Página única (casca do site)                                |
| `styles.css`   | Visual. Cores ficam nas variáveis `:root` no topo do arquivo |
| `questions.js` | Textos, perguntas, opções e links de WhatsApp               |
| `config.js`    | Endereço para onde as respostas são enviadas                |
| `app.js`       | Fluxo: escolha → pesquisa → revisão → envio → agradecimento |

## Rodar localmente

Basta abrir `index.html` no navegador, ou subir um servidor simples:

```bash
python3 -m http.server 8000
```

Depois acesse http://localhost:8000.

## Trocar a cor da marca

Edite as variáveis no topo de `styles.css`:

```css
:root {
  --brand: #0E8FA3;       /* cor principal */
  --brand-dark: #0A6B7C;
  --sky-1: #7DD3E8;       /* gradiente */
  --sky-2: #2BB3C9;
  --accent: #F5B942;
  ...
}
```

Os valores atuais são uma paleta de céu/bem-estar provisória. Troque pelos
códigos exatos do app da Skyro quando estiverem disponíveis.

## Onde as respostas são salvas

- **Sempre:** no `localStorage` do navegador de quem respondeu (útil para testes).
- **Se `endpoint` estiver preenchido em `config.js`:** cada resposta também é
  enviada por `POST` como JSON, no formato:

```json
{
  "tipo": "profissional",
  "enviadoEm": "2026-12-03T12:00:00.000Z",
  "respostas": { "area": "Nutrição", "ferramentas": ["WhatsApp"], "melhoria": "..." }
}
```

### Ligar a uma planilha (Google Sheets) com Apps Script

1. Crie uma planilha e, em **Extensões → Apps Script**, cole:

```javascript
function doPost(e) {
  var dados = JSON.parse(e.postData.contents);
  var aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(dados.tipo) ||
            SpreadsheetApp.getActiveSpreadsheet().insertSheet(dados.tipo);
  aba.appendRow([dados.enviadoEm, JSON.stringify(dados.respostas)]);
  return ContentService.createTextOutput("ok");
}
```

2. Em **Implantar → Nova implantação → App da Web**, acesso “Qualquer pessoa”.
3. Copie a URL gerada para `endpoint` em `config.js`.

## Perguntas

- **Profissionais:** completas (8 perguntas principais + bloco opcional de contato),
  transcritas do formulário “SKYRO | Pesquisa de Validação de Mercado”.
- **Usuários:** só as 2 primeiras perguntas estão em `questions.js`. O formulário
  original tem 4 páginas e as demais ainda precisam ser adicionadas (há um `TODO`
  no arquivo).

## Links de WhatsApp

Definidos em `questions.js`, em `whatsapp`:

- Profissionais: https://chat.whatsapp.com/CJhT3ApvPZP59C3j9ksOly?s=cl&p=i&iam=2
- Usuários: https://chat.whatsapp.com/BQwGk3eP5q6Duz9laN9MI3?s=cl&p=i&iam=2
