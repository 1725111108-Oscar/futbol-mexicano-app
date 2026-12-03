cat > src/app.js << 'EOF'
const PARTIDOS = [
    { local: "América", visitante: "Chivas", fecha: "2026-12-06", hora: "20:00", estadio: "Azteca" },
    { local: "Cruz Azul", visitante: "Pumas", fecha: "2026-12-07", hora: "18:00", estadio: "Ciudad de los Deportes" },
    { local: "Monterrey", visitante: "Tigres", fecha: "2026-12-07", hora: "21:00", estadio: "BBVA" },
    { local: "Santos", visitante: "León", fecha: "2026-12-08", hora: "19:00", estadio: "Corona" },
    { local: "Atlas", visitante: "Guadalajara", fecha: "2026-12-08", hora: "21:00", estadio: "Jalisco" }
];

const TABLA = [
    { pos: 1, equipo: "América", pts: 38, jj: 17, pg: 12, pe: 2, pp: 3 },
    { pos: 2, equipo: "Monterrey", pts: 35, jj: 17, pg: 11, pe: 2, pp: 4 },
    { pos: 3, equipo: "Cruz Azul", pts: 32, jj: 17, pg: 10, pe: 2, pp: 5 },
    { pos: 4, equipo: "Tigres", pts: 30, jj: 17, pg: 9, pe: 3, pp: 5 },
    { pos: 5, equipo: "Chivas", pts: 28, jj: 17, pg: 8, pe: 4, pp: 5 }
];

function cargarPartidos() {
    const lista = document.getElementById('lista-partidos');
    lista.innerHTML = PARTIDOS.map(p => `
        <div class="partido-card">
            <div class="equipos">
                <span class="equipo">${p.local}</span>
                <span class="vs">VS</span>
                <span class="equipo">${p.visitante}</span>
            </div>
            <div class="info">📅 ${p.fecha} ⏰ ${p.hora} | 🏟️ ${p.estadio}</div>
        </div>
    `).join('');
}

function responderBot(mensaje) {
    const msg = mensaje.toLowerCase();
    if (msg.includes('tabla') || msg.includes('posicion') || msg.includes('posición') || msg.includes('primero')) {
        let resp = '📊 Tabla de posiciones:\n';
        TABLA.forEach(t => { resp += `${t.pos}. ${t.equipo} - ${t.pts} pts\n`; });
        return resp;
    }
    if (msg.includes('partido') || msg.includes('hoy') || msg.includes('próximo') || msg.includes('proximo')) {
        return `📅 Próximos partidos:\n${PARTIDOS.slice(0,3).map(p => `${p.local} vs ${p.visitante} - ${p.fecha} ${p.hora}`).join('\n')}`;
    }
    const equipos = ['américa','america','chivas','cruz azul','pumas','monterrey','tigres','santos','león','leon','atlas'];
    for (const eq of equipos) {
        if (msg.includes(eq)) {
            const partido = PARTIDOS.find(p => p.local.toLowerCase().includes(eq) || p.visitante.toLowerCase().includes(eq));
            if (partido) return `⚽ ${partido.local} vs ${partido.visitante}\n📅 ${partido.fecha} ⏰ ${partido.hora}\n🏟️ ${partido.estadio}`;
            return `No encontré próximos partidos para ese equipo.`;
        }
    }
    return '¡Hola! Puedo ayudarte con:\n• Partidos próximos\n• Tabla de posiciones\n• Información de equipos (América, Chivas, Cruz Azul, Pumas, Monterrey, Tigres...)';
}

function enviarMensaje() {
    const input = document.getElementById('mensaje');
    const texto = input.value.trim();
    if (!texto) return;
    agregarMensaje(texto, 'usuario');
    input.value = '';
    setTimeout(() => agregarMensaje(responderBot(texto), 'bot'), 400);
}

function agregarMensaje(texto, tipo) {
    const chat = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `mensaje ${tipo}`;
    div.style.whiteSpace = 'pre-line';
    div.textContent = texto;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

document.getElementById('mensaje').addEventListener('keypress', e => {
    if (e.key === 'Enter') enviarMensaje();
});

cargarPartidos();
EOF
