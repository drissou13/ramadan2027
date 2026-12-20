// Met à jour ramadan-dates.json à partir des variables d'environnement.
import { readFileSync, writeFileSync } from 'node:fs';

const { ANNEE, DEBUT, JOURS, SOURCE } = process.env;

if (!/^\d{4}$/.test(ANNEE || '')) throw new Error('Année hégirienne invalide (ex. 1448)');
if (!/^\d{4}-\d{2}-\d{2}$/.test(DEBUT || '') || Number.isNaN(Date.parse(DEBUT))) throw new Error('Date de début invalide (format AAAA-MM-JJ)');
if (!['29', '30'].includes(JOURS)) throw new Error('Le nombre de jours doit être 29 ou 30');

const file = 'ramadan-dates.json';
const data = JSON.parse(readFileSync(file, 'utf8'));
data[ANNEE] = {
  debut: DEBUT,
  jours: Number(JOURS),
  source: (SOURCE || 'Annonce officielle').slice(0, 80),
  annonce: new Date().toISOString().slice(0, 10)
};
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Ramadan ${ANNEE} : début le ${DEBUT}, ${JOURS} jours (${data[ANNEE].source})`);
