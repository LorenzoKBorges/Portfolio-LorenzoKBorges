/*
 * Galáxia das favoritas: as 10 atividades preferidas, 2 de cada área (galaxia.html).
 * Cada área tem dois braços da galáxia, um de frente para o outro, com a cor dela.
 *
 *   AREAS      — as cinco áreas, na ordem dos braços (a área 1 fica nos braços 1 e 6, a 2 nos 2 e 7...)
 *   FAVORITAS  — as atividades, na ordem dos braços (01 a 10). Por enquanto estão vazias
 *                (titulo: null aparece como "em breve").
 *     area     — id de uma das AREAS
 *     titulo   — nome da atividade
 *     ano      — ano em que foi feita (ex.: '1° ano')
 */
window.FAVORITAS_AREAS = [
  { id: 'linguagens', nome: 'Linguagens', cor: '#f39be6' },
  { id: 'matematica', nome: 'Matemática', cor: '#ffcf8f' },
  { id: 'humanas', nome: 'Humanas', cor: '#7fc2ff' },
  { id: 'natureza', nome: 'Natureza', cor: '#74e6d2' },
  { id: 'tecnico', nome: 'Técnico', cor: '#b98cff' },
];

window.FAVORITAS = [
  { area: 'linguagens', titulo: null, ano: null },
  { area: 'matematica', titulo: null, ano: null },
  { area: 'humanas', titulo: null, ano: null },
  { area: 'natureza', titulo: null, ano: null },
  { area: 'tecnico', titulo: null, ano: null },
  { area: 'linguagens', titulo: null, ano: null },
  { area: 'matematica', titulo: null, ano: null },
  { area: 'humanas', titulo: null, ano: null },
  { area: 'natureza', titulo: null, ano: null },
  { area: 'tecnico', titulo: null, ano: null },
];
