from flask import Flask, request, jsonify, send_from_directory
import random
from flask_cors import CORS  # Adicione esta linha

app = Flask(__name__)
CORS(app)  # Adicione esta linha

# Faixas de valores por jogo/modelo (exemplo)
RANGES = {
    'freefire': {
        'pontoVermelho': (150, 200),
        'valor1x': (170, 200),
        'valor2x': (160, 200),
        'valor4x': (150, 195),
        'valorAmw': (60, 100),
        'dpi': (700, 1000)
    },
    'elhero': {
        'pontoVermelho': (100, 300),
        'valor1x': (120, 300),
        'valor2x': (110, 300),
        'valor4x': (100, 300),
        'valorAmw': (40, 150),
        'dpi': (500, 900)
    }
}

def gerar_sensi(jogo, modelo):
    r = RANGES.get(jogo, RANGES['freefire'])
    def rand(v):
        return random.randint(*v)
    return {
        'pontoVermelho': rand(r['pontoVermelho']),
        'valor1x': rand(r['valor1x']),
        'valor2x': rand(r['valor2x']),
        'valor4x': rand(r['valor4x']),
        'valorAmw': rand(r['valorAmw']),
        'dpi': rand(r['dpi'])
    }

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/static/<path:filename>')
def static_files(filename):
    return send_from_directory('static', filename)

@app.route('/gerar_sensi', methods=['POST'])
def gerar_sensi_api():
    data = request.get_json()
    jogo = data.get('jogo', 'freefire')
    modelo = data.get('modelo', 'iphone')
    sensi = gerar_sensi(jogo, modelo)
    return jsonify(sensi)

if __name__ == '__main__':
    app.run(debug=True)
