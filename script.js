document.getElementById('bike-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Base de datos de bicicletas simulada
    const bikeDatabase = {
        ruta: { weight: 8, material: 'carbono', gears: 22 },
        mtb: { weight: 12, material: 'aluminio', gears: 12 },
        gravel: { weight: 10, material: 'acero', gears: 16 }
    };

    // Obtener los valores del formulario
    const bikeType = document.getElementById('bike-type').value;
    const userWeight = parseFloat(document.getElementById('weight').value);
    const userMaterial = document.getElementById('material').value;
    const userGears = parseInt(document.getElementById('gears').value);
    const userDistance = parseFloat(document.getElementById('distance').value);
    const userElevation = parseInt(document.getElementById('elevation').value);
    const userTime = parseFloat(document.getElementById('time').value);

    // Calcular el nivel físico basado en una métrica de esfuerzo (simulación)
    const effortScore = (userDistance * 0.7) + (userElevation * 0.3) / (userTime / 60);

    let physicalLevel = '';
    if (effortScore < 10) {
        physicalLevel = 'Principiante';
    } else if (effortScore >= 10 && effortScore < 30) {
        physicalLevel = 'Intermedio';
    } else {
        physicalLevel = 'Avanzado';
    }

    // Análisis y comparación de la bicicleta
    const analysisDiv = document.getElementById('analysis-result');
    const comparisonDiv = document.getElementById('comparison-result');
    const idealBike = bikeDatabase[bikeType];

    let analysisText = `
        <p><strong>Nivel Físico:</strong> ${physicalLevel}</p>
        <p><strong>Puntuación de Esfuerzo:</strong> ${effortScore.toFixed(2)}</p>
    `;

    let comparisonText = `
        <h3>Comparación con la Bicicleta Ideal de ${bikeType.toUpperCase()}</h3>
        <ul>
            <li><strong>Peso:</strong> Tu bicicleta (${userWeight.toFixed(1)} kg) vs. Ideal (${idealBike.weight} kg).</li>
            <li><strong>Material:</strong> Tu bicicleta (${userMaterial}) vs. Ideal (${idealBike.material}).</li>
            <li><strong>Velocidades:</strong> Tu bicicleta (${userGears}) vs. Ideal (${idealBike.gears}).</li>
        </ul>
        <p>${getComparisonMessage(userWeight, idealBike.weight, userMaterial, idealBike.material, userGears, idealBike.gears)}</p>
    `;

    analysisDiv.innerHTML = analysisText;
    comparisonDiv.innerHTML = comparisonText;

    document.querySelector('.results-section').style.display = 'block';
});

// Función para generar un mensaje de comparación
function getComparisonMessage(userWeight, idealWeight, userMaterial, idealMaterial, userGears, idealGears) {
    let message = '';
    if (userWeight > idealWeight) {
        message += 'Tu bicicleta es más pesada que el modelo ideal, lo que podría afectar tu velocidad. ';
    }
    if (userMaterial !== idealMaterial) {
        message += `El material ideal para este tipo de bicicleta es el ${idealMaterial}, que ofrece un mejor rendimiento. `;
    }
    if (userGears < idealGears) {
        message += 'Tu bicicleta tiene menos velocidades de las recomendadas, lo que podría limitar tu desempeño en diferentes terrenos. ';
    }
    if (message === '') {
        message = '¡Tu bicicleta está muy bien equipada para tu tipo de actividad!';
    }
    return message;
}