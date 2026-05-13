// --- CONFIGURAÇÃO SUPABASE ---
const { createClient } = supabase;

// URL corrigida e sua chave pública
const SUPABASE_URL = 'https://gkurcttgnvkwickhsnny.supabase.co'; 
const SUPABASE_KEY = 'sb_publishable_J4H-URcpURsPjR7ESJ40Lg_NiZfmmGb';

const _supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const TOTAL_GERAL = 980;
let filtroAtual = 'all'; 

// Lista completa das 48 seleções da Copa 2026
const SELECOES = [
    { nome: "Especiais (FWC)", sigla: "FWC", qtd: 68 },
    { nome: "Estados Unidos", sigla: "USA", qtd: 20 },
    { nome: "México", sigla: "MEX", qtd: 20 },
    { nome: "Canadá", sigla: "CAN", qtd: 20 },
    { nome: "Brasil", sigla: "BRA", qtd: 20 },
    { nome: "Argentina", sigla: "ARG", qtd: 20 },
    { nome: "França", sigla: "FRA", qtd: 20 },
    { nome: "Espanha", sigla: "ESP", qtd: 20 },
    { nome: "Inglaterra", sigla: "ENG", qtd: 20 },
    { nome: "Alemanha", sigla: "GER", qtd: 20 },
    { nome: "Portugal", sigla: "POR", qtd: 20 },
    { nome: "Itália", sigla: "ITA", qtd: 20 },
    { nome: "Holanda", sigla: "NED", qtd: 20 },
    { nome: "Bélgica", sigla: "BEL", qtd: 20 },
    { nome: "Croácia", sigla: "CRO", qtd: 20 },
    { nome: "Uruguai", sigla: "URU", qtd: 20 },
    { nome: "Colômbia", sigla: "COL", qtd: 20 },
    { nome: "Equador", sigla: "ECU", qtd: 20 },
    { nome: "Chile", sigla: "CHI", qtd: 20 },
    { nome: "Marrocos", sigla: "MAR", qtd: 20 },
    { nome: "Senegal", sigla: "SEN", qtd: 20 },
    { nome: "Nigéria", sigla: "NGA", qtd: 20 },
    { nome: "Egito", sigla: "EGY", qtd: 20 },
    { nome: "Costa do Marfim", sigla: "CIV", qtd: 20 },
    { nome: "Japão", sigla: "JPN", qtd: 20 },
    { nome: "Coreia do Sul", sigla: "KOR", qtd: 20 },
    { nome: "Austrália", sigla: "AUS", qtd: 20 },
    { nome: "Arábia Saudita", sigla: "KSA", qtd: 20 },
    { nome: "Irã", sigla: "IRN", qtd: 20 },
    { nome: "Suíça", sigla: "SUI", qtd: 20 },
    { nome: "Dinamarca", sigla: "DEN", qtd: 20 },
    { nome: "Sérvia", sigla: "SRB", qtd: 20 },
    { nome: "Polônia", sigla: "POL", qtd: 20 },
    { nome: "Ucrânia", sigla: "UKR", qtd: 20 },
    { nome: "Escócia", sigla: "SCO", qtd: 20 },
    { nome: "Gana", sigla: "GHA", qtd: 20 },
    { nome: "Camarões", sigla: "CMR", qtd: 20 },
    { nome: "Argélia", sigla: "ALG", qtd: 20 },
    { nome: "Tunísia", sigla: "TUN", qtd: 20 },
    { nome: "Panamá", sigla: "PAN", qtd: 20 },
    { nome: "Costa Rica", sigla: "CRC", qtd: 20 },
    { nome: "Jamaica", sigla: "JAM", qtd: 20 },
    { nome: "Paraguai", sigla: "PAR", qtd: 20 },
    { nome: "Peru", sigla: "PER", qtd: 20 },
    { nome: "Nova Zelândia", sigla: "NZL", qtd: 20 },
    { nome: "Iraque", sigla: "IRQ", qtd: 20 },
    { nome: "Uzbequistão", sigla: "UZB", qtd: 20 },
    { nome: "Catar", sigla: "QAT", qtd: 20 },
    { nome: "África do Sul", sigla: "RSA", qtd: 20 }
];

let figurinhasPossuidas = {}; 
const gridElement = document.getElementById('sticker-grid');

// --- CARREGAR DADOS DO SUPABASE ---

async function carregarDados() {
    console.log("Iniciando carregamento do Supabase...");
    const { data, error } = await _supabase.from('figurinhas').select('*');
    
    if (error) {
        console.error("Erro ao conectar com o banco:", error);
        figurinhasPossuidas = JSON.parse(localStorage.getItem('album_2026_data')) || {};
    } else if (data) {
        figurinhasPossuidas = {};
        data.forEach(item => {
            figurinhasPossuidas[item.id] = item.quantidade;
        });
        console.log("Banco sincronizado!");
    }
    renderizarAlbum();
}

// --- RENDERIZAÇÃO ---

function renderizarAlbum() {
    gridElement.innerHTML = ''; 

    SELECOES.forEach(selecao => {
        let figsParaMostrar = [];
        for (let i = 1; i <= selecao.qtd; i++) {
            const id = `${selecao.sigla}-${i}`;
            const qtd = figurinhasPossuidas[id] || 0;

            if (filtroAtual === 'all') figsParaMostrar.push({ i, id, qtd });
            else if (filtroAtual === 'missing' && qtd === 0) figsParaMostrar.push({ i, id, qtd });
            else if (filtroAtual === 'repeated' && qtd > 1) figsParaMostrar.push({ i, id, qtd });
        }

        if (figsParaMostrar.length === 0) return;

        const titulo = document.createElement('h2');
        titulo.innerText = selecao.nome;
        titulo.classList.add('selection-title');
        gridElement.appendChild(titulo);

        const container = document.createElement('div');
        container.classList.add('selection-container');

        figsParaMostrar.forEach(fig => {
            const sticker = document.createElement('div');
            sticker.classList.add('sticker');
            sticker.id = fig.id;

            if (selecao.sigla === "FWC") {
                sticker.innerText = `F${fig.i}`; 
                sticker.classList.add('special-sticker');
            } else {
                if (fig.i === 1) {
                    sticker.innerText = "🛡️"; 
                    sticker.classList.add('special-sticker');
                } else if (fig.i === 2) {
                    sticker.innerText = "TIME"; 
                    sticker.classList.add('team-photo');
                } else {
                    sticker.innerText = fig.i;
                }
            }

            if (fig.qtd > 0) {
                sticker.classList.add('owned');
                if (fig.qtd > 1) {
                    const badge = document.createElement('span');
                    badge.classList.add('badge-repeated');
                    badge.innerText = `+${fig.qtd - 1}`;
                    sticker.appendChild(badge);
                }
            }

            sticker.onclick = () => alternarFigurinha(fig.id);
            sticker.oncontextmenu = (e) => {
                e.preventDefault();
                adicionarRepetida(fig.id);
            };
            sticker.ondblclick = () => adicionarRepetida(fig.id);

            container.appendChild(sticker);
        });
        gridElement.appendChild(container);
    });
    atualizarEstatisticas();
}

// --- LÓGICA DE DADOS (BANCO E LOCAL) ---

async function alternarFigurinha(id) {
    const qtdAtual = figurinhasPossuidas[id] || 0;
    const novaQtd = qtdAtual > 0 ? 0 : 1;
    
    if (novaQtd === 0) delete figurinhasPossuidas[id];
    else figurinhasPossuidas[id] = 1;
    
    renderizarAlbum(); 
    await salvarNoBanco(id, novaQtd); 
}

async function adicionarRepetida(id) {
    const qtdAtual = figurinhasPossuidas[id] || 0;
    const novaQtd = (qtdAtual === 0) ? 2 : qtdAtual + 1;
    
    figurinhasPossuidas[id] = novaQtd;
    renderizarAlbum();
    await salvarNoBanco(id, novaQtd);
}

async function salvarNoBanco(id, novaQtd) {
    localStorage.setItem('album_2026_data', JSON.stringify(figurinhasPossuidas));

    if (novaQtd <= 0) {
        await _supabase.from('figurinhas').delete().eq('id', id);
    } else {
        await _supabase.from('figurinhas').upsert({ id: id, quantidade: novaQtd });
    }
}

function atualizarEstatisticas() {
    const ids = Object.keys(figurinhasPossuidas);
    const totalTenho = ids.length;
    let totalRepetidas = 0;
    
    ids.forEach(id => {
        if (figurinhasPossuidas[id] > 1) {
            totalRepetidas += (figurinhasPossuidas[id] - 1);
        }
    });

    const percent = ((totalTenho / TOTAL_GERAL) * 100).toFixed(1);

    document.getElementById('total-owned').innerText = totalTenho;
    document.getElementById('total-missing').innerText = TOTAL_GERAL - totalTenho;
    document.getElementById('percent-text').innerText = `${percent}% Completo | Repetidas: ${totalRepetidas}`;
    document.getElementById('fill').style.width = `${percent}%`;
}

// --- MENU LATERAL ---

function gerarMenuLateral() {
    const menu = document.getElementById('side-menu');
    if (!menu) return;
    menu.innerHTML = '';

    SELECOES.forEach(selecao => {
        const btn = document.createElement('button');
        btn.classList.add('nav-item');
        btn.innerText = selecao.sigla;
        btn.title = selecao.nome;

        btn.onclick = () => {
            if (filtroAtual !== 'all') {
                document.getElementById('filter-all').click();
            }
            
            setTimeout(() => {
                const todosTitulos = document.querySelectorAll('.selection-title');
                const tituloAlvo = Array.from(todosTitulos).find(t => t.innerText.toUpperCase() === selecao.nome.toUpperCase());
                
                if (tituloAlvo) {
                    const offset = 180; 
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = tituloAlvo.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            }, 150);
        };
        menu.appendChild(btn);
    });
}

// --- BUSCA E FILTROS ---

function buscarFigurinha() {
    const searchInput = document.getElementById('search-input');
    let valor = searchInput.value.toUpperCase().trim();
    const termo = valor.replace(/\s+/g, '').replace(/^([A-Z]+)(\d+)$/, '$1-$2');
    
    if (filtroAtual !== 'all') {
        document.getElementById('filter-all').click();
    }

    setTimeout(() => {
        const elemento = document.getElementById(termo);
        if (elemento) {
            elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });
            elemento.classList.add('highlight');
            setTimeout(() => elemento.classList.remove('highlight'), 2000);
        } else {
            alert("Figurinha não encontrada! Use o formato SIGLA-NÚMERO (Ex: BRA-10)");
        }
    }, 200);
}

const searchBtn = document.getElementById('search-btn');
if(searchBtn) searchBtn.onclick = buscarFigurinha;

const searchInput = document.getElementById('search-input');
if(searchInput) {
    searchInput.onkeypress = (e) => { if (e.key === 'Enter') buscarFigurinha(); };
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        if (btn.id === 'filter-all') filtroAtual = 'all';
        if (btn.id === 'filter-missing') filtroAtual = 'missing';
        if (btn.id === 'filter-repeated') filtroAtual = 'repeated';

        renderizarAlbum();
    };
});

// Inicialização
gerarMenuLateral();
carregarDados();