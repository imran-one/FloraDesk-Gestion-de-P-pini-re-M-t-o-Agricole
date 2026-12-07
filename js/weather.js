// Conseil d'entretien selon la météo (fonction pure, sans DOM)
export function getAdvice(weather) {
  if (weather.precipitation > 0) {
    return "Risque de pluie : réduire l'arrosage extérieur.";
  }
  if (weather.temperature >= 35) {
    return "Forte chaleur : surveiller l'hydratation des plantes.";
  }
  if (weather.wind >= 40) {
    return "Vent fort : protéger les jeunes plants.";
  }
  if (weather.temperature <= 5) {
    return "Risque de froid : mettre les plantes sensibles à l'abri.";
  }
  return "Conditions normales : arrosage habituel.";
}