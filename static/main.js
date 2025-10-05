document.addEventListener('DOMContentLoaded', () => {
  const gerarBtn = document.getElementById('gerar');
  const resultadoDiv = document.getElementById('resultado');
  const resetBtn = document.getElementById('reset')
  let chance = 5;
  gerarBtn.addEventListener('click', () => {
    chance -= 1;
    const modelo = document.getElementById('modelo').value;
    const jogo = document.getElementById('games').value;
    if (chance > 0) {
      // Loading personalizado
      resultadoDiv.innerHTML = `
        <div class="loading-spinner">
          <div class="spinner"></div>
          <span class="loading-text">Gerando sensibilidade...</span>
        </div>
      `;
      fetch('http://localhost:5000/gerar_sensi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ jogo, modelo })
      })
        .then(response => {
          if (!response.ok) throw new Error('Erro ao conectar ao backend');
          return response.json();
        })
        .then(sensi => {
          // Adiciona delay de 1 segundo para mostrar o loading
          setTimeout(() => {
            let resultadoHtml = '';
            if (jogo === 'freefire') {
              resultadoHtml = `
                <strong>Free Fire:</strong> Sensibilidade para <b>${modelo}</b><br><br>
                <strong>Ponto vermelho:</strong> ${sensi.pontoVermelho}<br>
                <strong>Geral:</strong> ${sensi.valor1x}<br>
                <strong>Valor 2x:</strong> ${sensi.valor2x}<br>
                <strong>Valor 4x:</strong> ${sensi.valor4x}<br>
                <strong>Valor AWM:</strong> ${sensi.valorAmw}<br>
                <strong>DPI:</strong> ${sensi.dpi}
                <br><button type="button" onclick="navigator.clipboard.writeText('Free Fire - Ponto vermelho: ${sensi.pontoVermelho}, 1x: ${sensi.valor1x}, 2x: ${sensi.valor2x}, 4x: ${sensi.valor4x}, AWM: ${sensi.valorAmw}, DPI: ${sensi.dpi}')">Copiar</button>
              `;
            } else if (jogo === 'elhero') {
              resultadoHtml = `
                <strong>El Hero:</strong> Sensibilidade para <b>${modelo}</b><br><br>
                <strong>Geral:</strong> ${sensi.pontoVermelho}<br>
                <strong>Mira SMG:</strong> ${sensi.valor1x}<br>
                <strong>Mira AR:</strong> ${sensi.valor2x}<br>
                <strong>Valor Mira Sniper:</strong> ${sensi.valorAmw}<br>
                <strong>DPI:</strong> ${sensi.dpi}
                <br><button type="button" onclick="navigator.clipboard.writeText('El Hero - Ponto vermelho: ${sensi.pontoVermelho}, 1x: ${sensi.valor1x}, 2x: ${sensi.valor2x}, 4x: ${sensi.valor4x}, AWM: ${sensi.valorAmw}, DPI: ${sensi.dpi}')">Copiar</button>
              `;
            } else {
              resultadoHtml = `
                <strong>${jogo}:</strong> Sensibilidade para <b>${modelo}</b><br><br>
                <strong>Ponto vermelho:</strong> ${sensi.pontoVermelho}<br>
                <strong>Valor 1x:</strong> ${sensi.valor1x}<br>
                <strong>Valor 2x:</strong> ${sensi.valor2x}<br>
                <strong>Valor 4x:</strong> ${sensi.valor4x}<br>
                <strong>Valor AWM:</strong> ${sensi.valorAmw}<br>
                <strong>DPI:</strong> ${sensi.dpi}
                <br><button type="button" onclick="navigator.clipboard.writeText('${jogo} - Ponto vermelho: ${sensi.pontoVermelho}, 1x: ${sensi.valor1x}, 2x: ${sensi.valor2x}, 4x: ${sensi.valor4x}, AWM: ${sensi.valorAmw}, DPI: ${sensi.dpi}')">Copiar</button>
              `;
            }
            resultadoDiv.innerHTML = resultadoHtml;
          }, 1000);
        })
        .catch(err => {
        resultadoDiv.innerHTML = 'Erro ao gerar sensibilidade. Certifique-se que o backend está rodando.';
      });
    } else {
      resultadoDiv.innerHTML = `
        você chegou ao limite diário.
    `;
    }
      
      
  });

    resetBtn.addEventListener('click', () => {
      resultadoDiv.innerHTML = `
      gere agora!
    `;
  });
});