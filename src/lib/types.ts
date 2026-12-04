
// This type is used for backup logs data type. Each Json entry needs to have these fields.
export type JsonFormat = {
    started: string;
    name: string;
    status: 'ok' | 'fail';
    duration_s: number;
    bytes: number;
    error: string | null;
};
