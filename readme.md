# 📱 NOTFY - PLATAFORMA DE NOTIFICAÇÕES VIA WHATSAPP  

**MVP de baixo custo** para envio de mensagens automatizadas via WhatsApp  

---

## ✅ CHECKLIST DE PROGRESSO  

### 🖥️ TELAS IMPLEMENTADAS  
- [x] Login/Conexão WhatsApp  
- [x] Dashboard simples  
- [ ] Tela de upload de CSV  

### 📊 HISTÓRICO  
- [x] Tela HTML básica  
- [ ] Status de entrega (entregue/falha)  


### 🔗 CONEXÃO WHATSAPP  
- [ ] Configurar biblioteca `whatsapp-web.js`  
- [ ] Implementar autenticação por QR Code  
- [ ] Salvar sessão para evitar reconexões frequentes  

### ✉️ ENVIO DE MENSAGENS  
- [ ] Envio manual para 1 contato  
- [ ] Envio em massa (lista de contatos)  
- [ ] Substituição de placeholders (ex: `{nome}`)  

### ⏰ AGENDAMENTO  
- [ ] Sistema básico de fila  
- [ ] Interface para selecionar data/hora  



---

## 🛠️ TECNOLOGIAS  
```mermaid  
pie  
    title Stack  
    "Node.js" : 40  
    "whatsapp-web.js" : 30  
    "HTML/CSS" : 20  
    "SQLite" : 10  