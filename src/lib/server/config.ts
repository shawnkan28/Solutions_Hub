import { resolve } from 'node:path';
// I hate working with project folder pathing. if i use "/", it means absolute path where root is the drive root.
// if i just use "data/" without the leading "/", it means relative to where node is started in.
export const LOG_DIR = resolve('data/logs');
export const BACKUP_LOG = `${LOG_DIR}/backups.jsonl`;
