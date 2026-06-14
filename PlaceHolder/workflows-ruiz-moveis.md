# Workflows — Ruiz Móveis
> Documentação de fluxos para instalação no Anti Gravity

---

## Workflow 1 · Visita ao site

**Objetivo:** Orientar o visitante desde a chegada até o interesse em um produto.

**Trigger:** Usuário acessa qualquer página do site

**Etapas:**

1. Usuário acessa o site
2. Homepage exibe banner principal + categorias em destaque (sala, quarto, cozinha, escritório)
3. **Decisão — o visitante sabe o que quer?**
   - **Sim →** Vai direto para a busca ou categoria
   - **Não →** Exibe seção de inspirações (ambientes prontos por estilo: moderno, rústico, minimalista)
4. Após 5s de inatividade → dispara pop-up: *"Precisa de ajuda para escolher? Fale com um especialista."*
5. Usuário navega para página de produto

**Configuração no Anti Gravity:**
- Trigger: `page.view`
- Delay: 5000ms
- Ação: exibir widget de chat ou pop-up de boas-vindas
- Condição de saída: clique em qualquer categoria ou campo de busca

---

## Workflow 2 · Página de produto

**Objetivo:** Engajar o visitante, apresentar variações e estimular o pedido de orçamento.

**Trigger:** Usuário permanece na página de produto por mais de 30 segundos

**Etapas:**

1. Usuário visualiza fotos, medidas e descrição do produto
2. Seleciona variações disponíveis (cor, material, tamanho)
3. Visualiza simulação de ambiente (3D ou AR, se disponível)
4. **Decisão — tem dúvidas?**
   - **Sim →** Chat proativo é acionado: *"Quer ver esse móvel no seu ambiente? Posso ajudar."*
   - **Não →** Botão de orçamento permanece em destaque (CTA fixo)
5. Usuário clica em **"Solicitar orçamento"**

**Configuração no Anti Gravity:**
- Trigger: `product.view` + `time_on_page >= 30s`
- Ação: abrir chat lateral com mensagem pré-definida
- CTA fixo: botão flutuante de WhatsApp após 15s

---

## Workflow 3 · Orçamento e conversão

**Objetivo:** Capturar o lead, notificar a equipe e iniciar o atendimento rapidamente.

**Trigger:** Envio do formulário de orçamento

**Etapas:**

1. Usuário preenche formulário (nome, telefone/WhatsApp, produto de interesse, prazo)
2. Sistema envia e-mail de confirmação ao cliente: *"Recebemos seu orçamento! Em até X horas retornamos."*
3. Notificação automática para o vendedor responsável via WhatsApp e/ou e-mail
4. Lead é criado no CRM com status `novo`
5. Vendedor entra em contato (preferencialmente em até 2h)
6. **Decisão — cliente aprovou a proposta?**
   - **Sim →** Pedido é gerado, status no CRM atualizado para `aprovado`
   - **Não →** Agendado follow-up automático em 3 dias

**Configuração no Anti Gravity:**
- Trigger: `form.submit` (formulário de orçamento)
- Ação 1: enviar e-mail de confirmação ao cliente
- Ação 2: enviar notificação interna (WhatsApp/e-mail do vendedor)
- Ação 3: criar registro no CRM via integração
- Delay follow-up: 3 dias se sem resposta

---

## Workflow 4 · Pós-venda e fidelização

**Objetivo:** Garantir satisfação, coletar avaliação e estimular recompra ou indicação.

**Trigger:** X dias após a confirmação da entrega (configurável — padrão: 7 dias)

**Etapas:**

1. Pedido marcado como `entregue` no sistema
2. Após 7 dias → envio automático de mensagem WhatsApp:
   *"Olá [nome]! Seu móvel já está instalado? Adoraríamos ver uma foto do resultado 😊 Conta pra gente como foi a experiência."*
3. Cliente responde com avaliação e/ou foto
4. Foto é solicitada para uso nas redes sociais (com permissão)
5. **Decisão — cliente indicaria a Ruiz Móveis?**
   - **Sim →** Envio de link de indicação com desconto para o indicado
   - **Não →** Time de atendimento é notificado para contato de resolução
6. Cliente entra em lista de reengajamento (promoções sazonais, lançamentos)

**Configuração no Anti Gravity:**
- Trigger: `order.status = entregue`
- Delay: 7 dias
- Ação 1: enviar mensagem WhatsApp com template pré-aprovado
- Ação 2 (condicional): se NPS < 7 → notificar atendimento
- Ação 3: adicionar cliente em lista de reengajamento

---

## Resumo dos triggers

| Workflow | Trigger | Ação principal |
|---|---|---|
| 1 · Visita | `page.view` + 5s inatividade | Pop-up de boas-vindas |
| 2 · Produto | `product.view` + 30s | Chat proativo + CTA WhatsApp |
| 3 · Orçamento | `form.submit` | Notificação vendedor + CRM |
| 4 · Pós-venda | `order.status = entregue` + 7d | WhatsApp de avaliação |

---

*Ruiz Móveis · Documentação interna de automações · versão 1.0*
