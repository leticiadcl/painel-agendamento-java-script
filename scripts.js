//
// 1. CONSTANTES DE ARMAZENAMENTO (LocalStorage)
// 2. ELEMENTOS DO DOM
// 3. MÁSCARA DE CELULAR - CAMPO CELULAR CLIENTE
// 4. FUNÇÕES DO CAMPO 'SERVIÇOS'
// 5. FUNÇÕES LOCALSTORAGE - carregar e salvar Cliente/Agendas
// 6. FUNÇÕES AUXILIARES - gera ID, formata data, erros html e data hoje
// 7. CRUD CLIENTES - listar, formata HTML, adicionar, editar, excluir, popular
// 8. CRUD AGENDAS - listar, formata HTML, adicionar, editar, excluir, popular
// 9. FORMULÁRIOS - entrada de dados Cliente e Agenda 
// 10. QUADROS / LISTAS de clientes e agendamentos - ações de editar/excluir
// 11. FORMULÁRIOS - ações de reset (limpar formulário)
// 12. DADOS INICIAIS DE EXEMPLO
// 13. INICIALIZA APLICAÇÃO
//
(() => {
    /* ---------------------------------------------------------------------------
      1. CONSTANTES DE ARMAZENAMENTO (LocalStorage)
    --------------------------------------------------------------------------- */
    const KEY_CLIENTES = 'app_clientes_v1';
    const KEY_AGENDAMENTOS = 'app_agendas_v1';

    /* ---------------------------------------------------------------------------
      2. ELEMENTOS DO DOM
    --------------------------------------------------------------------------- */
    // CLIENTE
    const formCliente = document.getElementById('formCliente');
    const clienteNome = document.getElementById('clienteNome');
    const clienteCelular = document.getElementById('clienteCelular');
    const clienteEmail = document.getElementById('clienteEmail');
    const quadroClientes = document.getElementById('listaClientes');

    // AGENDA
    const formAgenda = document.getElementById('formAgenda');
    const agendaCliente = document.getElementById('agendaCliente');
    const agendaData = document.getElementById('agendaData');
    const agendaHora = document.getElementById('agendaHora');
    const agendaObservacao = document.getElementById('agendaObservacao');
    const quadroAgendas = document.getElementById('listaAgendas');

    /* ---------------------------------------------------------------------------
      3. MÁSCARA DE CELULAR - CAMPO CELULAR CLIENTE
    --------------------------------------------------------------------------- */
    // Formata o campo de celular enquanto o usuário digita
    document.getElementById("clienteCelular").addEventListener("input", function (e) {
        let value = e.target.value.replace(/\D/g, ""); // remove tudo que não é número
        if (value.length > 11) value = value.slice(0, 11); // limita a 11 dígitos

        // (99) 99999-9999
        if (value.length > 6) {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
        }
        else if (value.length > 2) {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}`;
        }
        else if (value.length > 0) {
            e.target.value = `(${value}`;
        }
    });

    /* ---------------------------------------------------------------------------
      4. FUNÇÕES DO CAMPO 'SERVIÇOS'
    --------------------------------------------------------------------------- */
    // Retorna os serviços selecionados (checkbox)
    function obterServicosSelecionados() {
        const checks = formAgenda.querySelectorAll('input.btn-check');
        const selecionados = [];
        checks.forEach(c => {
            if (c.checked) selecionados.push(c.value);
        });
        return selecionados;
    }

    // Marca visualmente os serviços selecionados (edição)
    function marcarServicosSelecionados(arr) {
        const checks = formAgenda.querySelectorAll('input.btn-check');

        checks.forEach(c => {
            c.checked = arr.includes(c.value);
            const label = formAgenda.querySelector(`label[for="${c.id}"]`);
            if (label) {
                if (c.checked) label.classList.add('active');
                else label.classList.remove('active');
            }
        });
    }

    // Garante que os labels dos serviços atuem como botões toggle visuais
    function botaoServicos() {
        const labels = formAgenda.querySelectorAll('label.btn');

        // Para cada label, vincula o clique para alternar a classe 'active'
        labels.forEach(label => {
            const forId = label.getAttribute('for');
            if (!forId) return;
            const input = document.getElementById(forId);
            if (!input) return;

            // Ao clicar no label, aguarda o próximo tick para sincronizar a classe 'active'
            label.addEventListener('click', (ev) => {
                // Usa setTimeout para aguardar o estado do checkbox ser atualizado
                setTimeout(() => {
                    if (input.checked) label.classList.add('active');
                    else label.classList.remove('active');
                }, 0);
            });
        });
    }

    /* ---------------------------------------------------------------------------
      5. FUNÇÕES LOCALSTORAGE - carregar e salvar Cliente/Agendas
    --------------------------------------------------------------------------- */
    // Clientes
    function carregarClientes() {
        const raw = localStorage.getItem(KEY_CLIENTES);
        return raw ? JSON.parse(raw) : [];
    }

    // Salvar lista de clientes
    function salvarClientes(list) {
        localStorage.setItem(KEY_CLIENTES, JSON.stringify(list));
    }

    // Agendamentos
    function carregarAgendas() {
        const raw = localStorage.getItem(KEY_AGENDAMENTOS);
        return raw ? JSON.parse(raw) : [];
    }

    // Salvar lista de agendamentos
    function salvarAgendas(list) {
        localStorage.setItem(KEY_AGENDAMENTOS, JSON.stringify(list));
    }

    /* ---------------------------------------------------------------------------
      6. FUNÇÕES AUXILIARES - gera ID, formata data, erros html e data hoje
    --------------------------------------------------------------------------- */
    // Gera ID único simples para clientes
    function gerarIdCliente() {
        let lastId = parseInt(localStorage.getItem('last_cliente_id') || '0', 10);
        lastId += 1;
        localStorage.setItem('last_cliente_id', lastId);
        return lastId;
    }

    // Gera ID único simples para agendamentos
    function gerarIdAgenda() {
        let lastId = parseInt(localStorage.getItem('last_agenda_id') || '0', 10);
        lastId += 1;
        localStorage.setItem('last_agenda_id', lastId);
        return lastId;
    }

    // Formata data para exibição local
    function formatarData(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        if (isNaN(d)) return dateStr;
        return d.toLocaleDateString();
    }

    // Escape básico de HTML para evitar injeção de código
    function formatarHtml(s) {
        if (!s && s !== 0) return '';
        return String(s)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#039;');
    }

    // Retorna data atual no formato YYYY-MM-DD
    function dataHoje() {
        const d = new Date();
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }

    /* ---------------------------------------------------------------------------
      7. CRUD CLIENTES - listar, formata HTML, adicionar, editar, excluir, popular
    --------------------------------------------------------------------------- */
    // Listar todos os clientes
    function listarClientes() {
        const clientes = carregarClientes();
        quadroClientes.innerHTML = clientes.length === 0
            ? `<div class="text-muted">Nenhum cliente encontrado.</div>`
            : clientes.map(c => clienteCardHTML(c)).join('');
        popularClientes();
    }

    // Formatar o cartão HTML do cliente
    function clienteCardHTML(cliente) {
        return `
      <div class="card mb-2" data-id="${cliente.id}">
        <div class="card-body p-2 d-flex align-items-center justify-content-between gap-2">
          <div>
            <div class="fw-bold">${formatarHtml(cliente.nome)}</div>
            <div class="small text-muted">${formatarHtml(cliente.celular || '')} ${cliente.email ? ' • ' + formatarHtml(cliente.email) : ''}</div>
          </div>
          <div class="btn-group">
            <button class="btn btn-sm btn-outline-secondary btn-editar-cliente" data-id="${cliente.id}" title="Editar">✏️ Editar</button>
            <button class="btn btn-sm btn-outline-danger btn-excluir-cliente" data-id="${cliente.id}" title="Excluir">🗑️ Excluir</button>
          </div>
        </div>
      </div>
    `;
    }

    // Adicionar um novo cliente
    function adicionarCliente(cliente) {
        const clientes = carregarClientes();
        clientes.push(cliente);
        salvarClientes(clientes);
        listarClientes();
    }

    // Atualizar um cliente existente
    function atualizarCliente(id, dados) {
        id = parseInt(id, 10);
        const clientes = carregarClientes();
        const idx = clientes.findIndex(c => parseInt(c.id, 10) === id);

        if (idx === -1) return false;
        clientes[idx] = Object.assign({}, clientes[idx], dados);

        salvarClientes(clientes);
        listarClientes();
        listarAgendas();
        return true;
    }

    // Excluir um cliente e seus agendamentos associados
    function excluirCliente(id) {
        // Excluir cliente
        id = parseInt(id, 10);
        let clientes = carregarClientes();
        clientes = clientes.filter(c => parseInt(c.id, 10) !== id);
        salvarClientes(clientes);

        // Excluir agendas associadas
        let ags = carregarAgendas();
        const antes = ags.length;
        ags = ags.filter(a => parseInt(a.clienteId, 10) !== id);
        salvarAgendas(ags);

        // Atualizar listas
        listarClientes();
        listarAgendas();
    }

    // Popular o select de clientes no formulário de agenda
    function popularClientes() {
        const clientes = carregarClientes();

        // Guardar valor atual selecionado
        const prev = agendaCliente.value;
        agendaCliente.innerHTML = '';

        // Guardar opção vazia
        const vazioOpt = document.createElement('option');
        vazioOpt.value = '';
        vazioOpt.text = '-- selecione o cliente --';

        // Adicionar opções de clientes
        agendaCliente.appendChild(vazioOpt);
        clientes.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.id;
            opt.textContent = `${c.nome} ${c.celular ? ' • ' + c.celular : ''}`;
            agendaCliente.appendChild(opt);
        });

        // Restaurar valor selecionado
        if (prev) agendaCliente.value = prev;
    }

    /* ---------------------------------------------------------------------------
      8. CRUD AGENDAS - listar, formata HTML, adicionar, editar, excluir, popular
    --------------------------------------------------------------------------- */
    // Listar todas os agendamentos
    function listarAgendas() {
        const ags = carregarAgendas();
        const clientes = carregarClientes();

        // Mapeia o cliente_id conforme o nome do cliente
        const mapCliente = {};
        clientes.forEach(c => mapCliente[c.id] = c);

        quadroAgendas.innerHTML = ags.length === 0
            ? `<div class="text-muted">Nenhum agendamento.</div>`
            : ags
                .sort((x, y) => (x.data + ' ' + (x.hora || '')).localeCompare(y.data + ' ' + (y.hora || '')))
                .map(a => agendaCardHTML(a, mapCliente[a.clienteId]))
                .join('');
    }

    // Formatar o cartão HTML do agendamento
    function agendaCardHTML(a, cliente) {
        const clienteNome = cliente ? cliente.nome : 'Cliente removido';
        const servicos = (a.servicos || []).join(', ');
        return `
      <div class="card mb-2" data-id="${a.id}">
        <div class="card-body p-2 d-flex align-items-center justify-content-between gap-2">
          <div>
            <div class="fw-bold">${formatarHtml(clienteNome)} — ${formatarHtml(servicos)}</div>
            <div class="small text-muted">${formatarData(a.data)} ${a.hora ? '• ' + formatarHtml(a.hora) : ''} ${a.observacao ? ' • ' + formatarHtml(a.observacao) : ''}</div>
          </div>
          <div class="btn-group">
            <button class="btn btn-sm btn-outline-secondary btn-editar-agenda" data-id="${a.id}" title="Editar">✏️ Editar</button>
            <button class="btn btn-sm btn-outline-danger btn-excluir-agenda" data-id="${a.id}" title="Excluir">🗑️ Excluir</button>
          </div>
        </div>
      </div>
    `;
    }

    // Adicionar um novo agendamento
    function adicionarAgenda(a) {
        const ags = carregarAgendas();
        ags.push(a);
        salvarAgendas(ags);
        listarAgendas();
    }

    // Atualizar um agendamento existente
    function atualizarAgenda(id, dados) {
        id = parseInt(id, 10);
        const ags = carregarAgendas();
        const idx = ags.findIndex(x => parseInt(x.id, 10) === id);
        if (idx === -1) return false;
        ags[idx] = Object.assign({}, ags[idx], dados);
        salvarAgendas(ags);
        listarAgendas();
        return true;
    }

    // Excluir um agendamento
    function excluirAgenda(id) {
        id = parseInt(id, 10);
        let ags = carregarAgendas();
        ags = ags.filter(x => parseInt(x.id, 10) !== id);
        salvarAgendas(ags);
        listarAgendas();
    }

    /* ---------------------------------------------------------------------------
      9. FORMULÁRIOS - entrada de dados Cliente e Agenda 
    --------------------------------------------------------------------------- */
    // Entrada do form Cliente  
    let alterarClienteId = null;
    formCliente.addEventListener('submit', (ev) => {
        ev.preventDefault();

        // Obter valores do formulário
        const nome = clienteNome.value.trim();
        const celular = clienteCelular.value.trim();
        const email = clienteEmail.value.trim();

        // Validações básicas
        if (!nome) {
            alert('Nome é obrigatório.');
            return;
        }
        if (!celular) {
            alert('Celular é obrigatório.');
            return;
        }

        // Adicionar ou atualizar cliente
        if (alterarClienteId) {
            atualizarCliente(alterarClienteId, { nome, celular, email });
            alterarClienteId = null;
            formCliente.querySelector('button[type="submit"]').textContent = 'Salvar Cliente';
        } else {
            const cliente = {
                id: gerarIdCliente(),
                nome,
                celular,
                email,
                criadoEm: new Date().toISOString()
            };
            adicionarCliente(cliente);
        }

        // Resetar formulário
        formCliente.reset();
    });

    // Entrada do form Agenda
    let alterarAgendaId = null;
    formAgenda.addEventListener('submit', (ev) => {
        ev.preventDefault();

        // Obter valores do formulário
        const clienteId = parseInt(agendaCliente.value, 10);
        const data = agendaData.value;
        const hora = agendaHora.value;
        const observacao = agendaObservacao.value.trim();
        const servicos = obterServicosSelecionados();

        // Validações básicas
        if (!clienteId) {
            alert('Selecione um cliente.');
            return;
        }
        if (!data) {
            alert('Selecione uma data.');
            return;
        }
        if (servicos.length === 0) {
            const ok = confirm('Nenhum serviço selecionado. Favor selecionar pelo menos um serviço.');
            if (!ok) return;
        }

        // Adicionar ou atualizar agendamento
        if (alterarAgendaId) {
            atualizarAgenda(alterarAgendaId, {
                clienteId, data, hora, observacao, servicos
            });
            alterarAgendaId = null;
            formAgenda.querySelector('button[type="submit"]').textContent = 'Salvar Agendamento';
        } else {
            const ag = {
                id: gerarIdAgenda(),
                clienteId: parseInt(clienteId, 10),
                data,
                hora,
                observacao,
                servicos,
                criadoEm: new Date().toISOString()
            };
            adicionarAgenda(ag);


        }

        // Resetar seleção de serviços
        formAgenda.reset();
        marcarServicosSelecionados([]);
    });

    /* ---------------------------------------------------------------------------
      10. QUADROS / LISTAS de clientes e agendamentos - ações de editar/excluir
    --------------------------------------------------------------------------- */
    // Ações no quadro de clientes
    quadroClientes.addEventListener('click', (ev) => {
        const editarBtn = ev.target.closest('.btn-editar-cliente');
        const excluirBtn = ev.target.closest('.btn-excluir-cliente');

        // Editar Cliente
        if (editarBtn) {
            const id = parseInt(editarBtn.dataset.id, 10);
            const clientes = carregarClientes();
            const c = clientes.find(x => parseInt(x.id, 10) === id);
            if (!c) return alert('Cliente não encontrado.');
            // Popular form com dados do cliente
            clienteNome.value = c.nome;
            clienteCelular.value = c.celular || '';
            clienteEmail.value = c.email || '';
            alterarClienteId = c.id;
            formCliente.querySelector('button[type="submit"]').textContent = 'Salvar Cliente';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Excluir Cliente
        if (excluirBtn) {
            const id = parseInt(excluirBtn.dataset.id, 10);
            if (!confirm('Excluir este cliente e todos os agendamentos associados à ele?')) return;
            excluirCliente(id);
            return;
        }
    });

    // Ações no quadro de agendamentos
    quadroAgendas.addEventListener('click', (ev) => {
        const editarBtn = ev.target.closest('.btn-editar-agenda');
        const excluirBtn = ev.target.closest('.btn-excluir-agenda');

        // Editar Agendamento
        if (editarBtn) {
            const id = parseInt(editarBtn.dataset.id, 10);
            const ags = carregarAgendas();
            const a = ags.find(x => parseInt(x.id, 10) === id);
            if (!a) return alert('Agendamento não encontrado.');
            // Popular form com dados do agendamento
            agendaCliente.value = a.clienteId;
            agendaData.value = a.data || '';
            agendaHora.value = a.hora || '';
            agendaObservacao.value = a.observacao || '';
            marcarServicosSelecionados(a.servicos || []);

            // Definir ID para alteração
            alterarAgendaId = a.id;
            // Alterar texto do botão
            formAgenda.querySelector('button[type="submit"]').textContent = 'Salvar Agendamento';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Excluir Agendamento
        if (excluirBtn) {
            const id = parseInt(excluirBtn.dataset.id, 10);
            if (!confirm('Excluir este agendamento?')) return;
            excluirAgenda(id);
            return;
        }
    });

    /* ---------------------------------------------------------------------------
      11. FORMULÁRIOS - ações de reset (limpar formulário)
    --------------------------------------------------------------------------- */
    formCliente.addEventListener('reset', () => {
        alterarClienteId = null;
        formCliente.querySelector('button[type="submit"]').textContent = 'Salvar Cliente';
    });
    formAgenda.addEventListener('reset', () => {
        alterarAgendaId = null;
        formAgenda.querySelector('button[type="submit"]').textContent = 'Salvar Agendamento';
        marcarServicosSelecionados([]);
    });

    /* ---------------------------------------------------------------------------
      12. DADOS INICIAIS DE EXEMPLO
    --------------------------------------------------------------------------- */
    function dadosIniciais() {
        const clientes = carregarClientes();
        const ags = carregarAgendas();

        // Insere clientes de exemplo se não houver nenhum
        if (clientes.length === 0) {
            const exemplos = [
                { id: gerarIdCliente(), nome: 'Ana Silva', celular: '(11) 99254-1545', email: 'ana_silva@gmail.com', criadoEm: new Date().toISOString() },
                { id: gerarIdCliente(), nome: 'Carlos Souza', celular: '(12) 99188-2242', email: 'carlos_souza@hotmail.com', criadoEm: new Date().toISOString() },
                { id: gerarIdCliente(), nome: 'Letícia Lima', celular: '(12) 99756-5865', email: 'leticia_lima@outlook.com', criadoEm: new Date().toISOString() }
            ];
            salvarClientes(exemplos);
        }

        // Insere agendamentos de exemplo se não houver nenhum
        if (ags.length === 0) {
            const clientesNow = carregarClientes();
            if (clientesNow.length >= 1) {
                const ex = [
                    { id: gerarIdAgenda(), clienteId: clientesNow[0].id, data: dataHoje(), hora: '09:00', observacao: 'Cortar somente as pontas', servicos: ['Corte', 'Hidratação', 'Escova', 'Manicure', 'Pedicure', 'Sobrancelhas'], criadoEm: new Date().toISOString() },
                    { id: gerarIdAgenda(), clienteId: clientesNow[1].id, data: dataHoje(), hora: '15:00', observacao: 'Cabelo até o ombro ', servicos: ['Corte', 'Barba', 'Limpeza de Pele'], criadoEm: new Date().toISOString() }
                ];
                salvarAgendas(ex);
            }
        }
    }

    /* ---------------------------------------------------------------------------
      13. INICIALIZA APLICAÇÃO 
    --------------------------------------------------------------------------- */
    function init() {
        dadosIniciais();
        popularClientes();
        listarClientes();
        listarAgendas();
        botaoServicos();
    }

    init();

})();