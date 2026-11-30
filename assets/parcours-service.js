import { definePersonalSnapshot } from './personal-snapshot.js';
import { emptyParcours, validateParcours } from './parcours-model.js';
import { PARCOURS_DB, PARCOURS_TABLE, parcoursColumns } from './export-sources.js';

export { snapshotConflict as parcoursConflict } from './personal-snapshot.js';
export const { emptyDocument: emptyParcoursDocument, rowFrom: parcoursRow, validateDocument: validateParcoursDocument,
  createRepository: createParcoursRepository, createTransport: createParcoursTransport, createSession: createParcoursSession } =
  definePersonalSnapshot({ databaseName: PARCOURS_DB, table: PARCOURS_TABLE, columns: parcoursColumns,
    saveRpc: 'personal_save_parcours', validateValue: validateParcours, emptyValue: emptyParcours });
