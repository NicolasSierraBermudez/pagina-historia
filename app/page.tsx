export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <html lang="es">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Eventos Históricos</title>
        <style dangerouslySetInnerHTML={{ __html: `
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #0f172a;
            color: #e2e8f0;
            min-height: 100vh;
          }

          /* ===== HEADER ===== */
          .header {
            background: linear-gradient(135deg, #1e293b, #334155);
            padding: 20px 0;
            text-align: center;
            border-bottom: 3px solid #f59e0b;
          }

          .header h1 {
            font-size: 2rem;
            color: #f59e0b;
            letter-spacing: 2px;
          }

          .header p {
            color: #94a3b8;
            margin-top: 5px;
            font-size: 0.95rem;
          }

          /* ===== CONTENEDOR PRINCIPAL ===== */
          .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 30px 20px;
          }

          /* ===== BUSCADOR ===== */
          .search-box {
            display: flex;
            gap: 10px;
            margin-bottom: 15px;
          }

          .search-box input {
            flex: 1;
            padding: 14px 18px;
            font-size: 1rem;
            border: 2px solid #334155;
            border-radius: 10px;
            background-color: #1e293b;
            color: #e2e8f0;
            outline: none;
            transition: border-color 0.3s;
          }

          .search-box input:focus {
            border-color: #f59e0b;
          }

          .search-box input::placeholder {
            color: #64748b;
          }

          .search-box button {
            padding: 14px 28px;
            font-size: 1rem;
            font-weight: bold;
            background-color: #f59e0b;
            color: #0f172a;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            transition: background-color 0.3s, transform 0.2s;
          }

          .search-box button:hover {
            background-color: #d97706;
            transform: scale(1.03);
          }

          /* ===== SUGERENCIAS ===== */
          .suggestions {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 30px;
          }

          .suggestions button {
            padding: 8px 16px;
            font-size: 0.85rem;
            background-color: #1e293b;
            color: #cbd5e1;
            border: 1px solid #334155;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s;
          }

          .suggestions button:hover {
            background-color: #f59e0b;
            color: #0f172a;
            border-color: #f59e0b;
          }

          /* ===== MENSAJE DE ESTADO ===== */
          .status-message {
            text-align: center;
            padding: 40px 20px;
            color: #94a3b8;
            font-size: 1.1rem;
          }

          .status-message.error {
            color: #ef4444;
          }

          /* ===== CARGANDO ===== */
          .loading {
            text-align: center;
            padding: 40px;
          }

          .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #334155;
            border-top-color: #f59e0b;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin: 0 auto 15px;
          }

          @keyframes spin {
            to { transform: rotate(360deg); }
          }

          /* ===== CONTADOR DE RESULTADOS ===== */
          .results-count {
            margin-bottom: 20px;
            font-size: 0.95rem;
            color: #94a3b8;
          }

          .results-count span {
            color: #f59e0b;
            font-weight: bold;
          }

          /* ===== TARJETAS DE EVENTOS ===== */
          .events-grid {
            display: grid;
            gap: 16px;
          }

          .event-card {
            background-color: #1e293b;
            border: 1px solid #334155;
            border-radius: 12px;
            padding: 20px 24px;
            transition: transform 0.3s, border-color 0.3s;
          }

          .event-card:hover {
            transform: translateY(-3px);
            border-color: #f59e0b;
          }

          .event-date {
            display: inline-block;
            background-color: #f59e0b;
            color: #0f172a;
            padding: 4px 12px;
            border-radius: 6px;
            font-size: 0.85rem;
            font-weight: bold;
            margin-bottom: 12px;
          }

          .event-description {
            font-size: 1rem;
            line-height: 1.6;
            color: #cbd5e1;
          }

          /* ===== FOOTER ===== */
          .footer {
            text-align: center;
            padding: 25px;
            margin-top: 40px;
            color: #64748b;
            font-size: 0.85rem;
            border-top: 1px solid #1e293b;
          }

          .footer a {
            color: #f59e0b;
            text-decoration: none;
          }

          .footer a:hover {
            text-decoration: underline;
          }

          /* ===== BIENVENIDA ===== */
          .welcome {
            text-align: center;
            padding: 50px 20px;
          }

          .welcome-icon {
            font-size: 3rem;
            margin-bottom: 15px;
          }

          .welcome h2 {
            color: #f59e0b;
            margin-bottom: 10px;
            font-size: 1.4rem;
          }

          .welcome p {
            color: #94a3b8;
            max-width: 500px;
            margin: 0 auto;
            line-height: 1.6;
          }

          /* ===== RESPONSIVE ===== */
          @media (max-width: 600px) {
            .header h1 {
              font-size: 1.5rem;
            }

            .search-box {
              flex-direction: column;
            }

            .search-box button {
              width: 100%;
            }

            .event-card {
              padding: 16px;
            }
          }
        `}} />
      </head>
      <body>

        {/* ===== HEADER ===== */}
        <header className="header">
          <h1>📜 Eventos Históricos</h1>
          <p>Busca y explora eventos que marcaron la historia</p>
        </header>

        {/* ===== CONTENIDO PRINCIPAL ===== */}
        <main className="container">

          {/* Buscador */}
          <div className="search-box">
            <input
              type="text"
              id="searchInput"
              placeholder="Escribe un tema... (ej: roman empire, world war)"
            />
            <button id="searchBtn">Buscar</button>
          </div>

          {/* Sugerencias rápidas */}
          <div className="suggestions" id="suggestions">
            <button data-query="roman empire">Imperio Romano</button>
            <button data-query="world war">Guerra Mundial</button>
            <button data-query="french revolution">Revolución Francesa</button>
            <button data-query="ancient egypt">Antiguo Egipto</button>
            <button data-query="american independence">Independencia de EE.UU.</button>
            <button data-query="napoleon">Napoleón</button>
            <button data-query="columbus">Cristóbal Colón</button>
            <button data-query="moon landing">Llegada a la Luna</button>
          </div>

          {/* Área de resultados */}
          <div id="results">
            <div className="welcome">
              <div className="welcome-icon">🏛️</div>
              <h2>¡Bienvenido!</h2>
              <p>Escribe un tema en el buscador o selecciona una sugerencia para descubrir eventos históricos fascinantes.</p>
            </div>
          </div>

        </main>

        {/* ===== FOOTER ===== */}
        <footer className="footer">
          <p>Datos proporcionados por <a href="https://api-ninjas.com" target="_blank" rel="noopener noreferrer">API Ninjas</a> | Hecho con HTML, CSS y JavaScript</p>
        </footer>

        {/* ===== JAVASCRIPT ===== */}
        <script dangerouslySetInnerHTML={{ __html: `
          // ===== ELEMENTOS DEL DOM =====
          var searchInput = document.getElementById('searchInput');
          var searchBtn = document.getElementById('searchBtn');
          var resultsDiv = document.getElementById('results');
          var suggestionsDiv = document.getElementById('suggestions');

          // ===== NOMBRES DE MESES EN ESPAÑOL =====
          var meses = [
            '', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
          ];

          // ===== FUNCIÓN PARA FORMATEAR LA FECHA =====
          function formatDate(year, month, day) {
            var parts = [];
            if (day) parts.push(day);
            if (month && meses[month]) parts.push('de ' + meses[month]);
            if (year) parts.push('de ' + year);
            return parts.join(' ');
          }

          // ===== FUNCIÓN PRINCIPAL: BUSCAR EVENTOS =====
          function searchEvents(query) {
            if (!query.trim()) {
              resultsDiv.innerHTML = '<p class="status-message">Por favor escribe algo para buscar.</p>';
              return;
            }

            // Mostrar estado de carga
            resultsDiv.innerHTML = '<div class="loading"><div class="spinner"></div><p>Buscando eventos...</p></div>';

            // Hacer petición a nuestra API
            fetch('/api/events?text=' + encodeURIComponent(query.trim()))
              .then(function(response) {
                return response.json();
              })
              .then(function(data) {
                // Si hay un error de la API
                if (data.error) {
                  resultsDiv.innerHTML = '<p class="status-message error">Error: ' + data.error + '</p>';
                  return;
                }

                // Si no hay resultados
                if (!data.length || data.length === 0) {
                  resultsDiv.innerHTML = '<p class="status-message">No se encontraron eventos para "' + query + '". Intenta con otro término en inglés.</p>';
                  return;
                }

                // Construir el HTML de los resultados
                var html = '<p class="results-count">Se encontraron <span>' + data.length + '</span> eventos para "' + query + '"</p>';
                html += '<div class="events-grid">';

                for (var i = 0; i < data.length; i++) {
                  var evento = data[i];
                  var fecha = formatDate(evento.year, evento.month, evento.day);

                  html += '<div class="event-card">';
                  html += '  <div class="event-date">📅 ' + fecha + '</div>';
                  html += '  <p class="event-description">' + evento.event + '</p>';
                  html += '</div>';
                }

                html += '</div>';
                resultsDiv.innerHTML = html;
              })
              .catch(function(error) {
                console.error('Error:', error);
                resultsDiv.innerHTML = '<p class="status-message error">Ocurrió un error al buscar. Inténtalo de nuevo.</p>';
              });
          }

          // ===== EVENT LISTENERS =====

          // Botón de buscar
          searchBtn.addEventListener('click', function() {
            searchEvents(searchInput.value);
          });

          // Tecla Enter en el input
          searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
              searchEvents(searchInput.value);
            }
          });

          // Botones de sugerencias
          var suggestionBtns = suggestionsDiv.querySelectorAll('button');
          for (var i = 0; i < suggestionBtns.length; i++) {
            suggestionBtns[i].addEventListener('click', function() {
              var query = this.getAttribute('data-query');
              searchInput.value = query;
              searchEvents(query);
            });
          }
        `}} />

      </body>
    </html>
  )
}
