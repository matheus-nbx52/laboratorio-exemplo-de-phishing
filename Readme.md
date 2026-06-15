# 🎣 Laboratório Didático de Conscientização contra Phishing

Este projeto consiste em um laboratório prático e visual de Front-End desenvolvido estritamente para fins pedagógicos e de estudo em segurança da informação. O objetivo principal é desmistificar a anatomia de uma página de *phishing* (pescaria digital) e demonstrar como táticas de **Engenharia Social** são combinadas com desenvolvimento web para induzir usuários ao erro.

A página simula uma interface de checkout de e-commerce genérica ("SuperDescontos") e foi desenhada para evidenciar os pontos críticos que expõem uma fraude digital antes que a vítima forneça seus dados confidenciais.

---

## 📌 Finalidade do Projeto

No cenário atual de ameaças cibernéticas, o elo mais vulnerável costuma ser o fator humano. Este repositório serve como uma ferramenta de análise defensiva (*Blue Team*), permitindo visualizar:
1. Como os criminosos exploram gatilhos psicológicos na interface do usuário (UI).
2. Como os navegadores reagem a formulários de coleta de dados em ambientes seguros (HTTPS) versus inseguros (HTTP).
3. A velocidade instantânea com que os dados digitados são interceptados pelo atacante no momento do clique.

---

## 🧬 Anatomia do Cenário Simulador

A interface foi propositalmente plantada com os três maiores rastros técnicos e comportamentais deixados por páginas de phishing reais:

* **🚨 Pressão Psicológica (Gatilho de Urgência):** Uma tarja vermelha de alta intensidade no topo exibe um cronômetro regressivo de 5 minutos desenvolvido em JavaScript. Páginas fraudulentas usam o senso de urgência para desativar o senso crítico da vítima, forçando-a a agir rápido.
* **🔑 O "Combo" da Captura Total:** O formulário é dividido em três blocos agressivos de coleta:
    * *Confirmação de Identidade:* CPF e RG (usados para clonagem de identidade).
    * *Informações de Pagamento:* Número do cartão, validade e código CVV.
    * *Autenticação Bancária:* Solicitação da **Senha Eletrônica/PIN do Banco** (o maior sinal de alerta, visto que e-commerces legítimos jamais possuem escopo para pedir senhas bancárias).
* **🔗 Estrutura Superficial (Links Mortos):** Os botões de rodapé como "Termos de Uso" e "Políticas de Privacidade" apontam para referências vazias (`href="#"`). Atacantes raramente gastam tempo programando a árvore completa de um site institucional.

---

## ⚙️ Funcionamento Técnico

O projeto foi construído utilizando apenas tecnologias web nativas para garantir portabilidade e facilitar o estudo do código-fonte:

* **Estrutura e Estilo:** `index.html` e `style.css` utilizam um design moderno, responsivo e baseado em *Grid/Flexbox*, simulando o acabamento profissional que os atacantes empregam atualmente para mascarar fraudes.
* **Comportamento (JavaScript):** O arquivo `script.js` gerencia o cronômetro local e intercepta o evento de envio do formulário (`onsubmit`). 
* **Demonstração Visual da Interceptação:** Em vez de direcionar os dados para um servidor malicioso externo, o script cancela o envio real e expõe as variáveis capturadas diretamente no console de ferramentas do desenvolvedor do navegador.

---

## 💻 Como Executar e Analisar o Laboratório

1. Clone este repositório.
2. Abra a aplicação no seu navegador de preferência.
3. Abra o **Console do Desenvolvedor** do navegador (Pressione `F12` ou `Ctrl + Shift + I` e clique na aba *Console*).
4. Preencha o formulário com dados fictícios de teste e clique em **Concluir Pagamento**.
5. Observe o bloco de logs gerado no terminal. Ele simula exatamente o painel de controle do atacante recebendo os dados em formato de texto puro no exato segundo do clique.

> ⚠️ **Comportamento do Navegador:** Se executado localmente (`localhost` ou `127.0.0.1`), navegadores baseados em Chromium (como o Google Chrome) exibirão um alerta nativo impedindo o preenchimento automático, pois identificam campos confidenciais trafegando em conexões sem criptografia (HTTP). Ao hospedar o projeto em servidores com SSL (HTTPS), este aviso desaparece, demonstrando por que o símbolo do "cadeado de segurança" não deve ser o único fator de validação de idoneidade de um site.

---

## 🛡️ Aviso de Segurança e Ética

* Este código é **100% inofensivo**. Ele não possui rotinas de persistência, não armazena cookies, não envia requisições de rede externas e não executa códigos maliciosos (*malwares/exploits*).
* O projeto foi construído utilizando uma identidade visual completamente genérica, **sem violar marcas registradas** ou propriedade intelectual de empresas reais ativos do mercado.
* O uso deste material possui fins estritamente didáticos de engenharia reversa comportamental.