
import { getStorageItem, setStorageItem } from "./storage";
import type { StorageKey } from "./keys";

export interface BaseRecord {
    id: string;
    createdAt: string;
    updatedAt: string;
}

function generateId(): string {
    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getRecords<T extends BaseRecord>(
    key: StorageKey
): T[] {
    const records = getStorageItem<unknown>(key, []);

    return Array.isArray(records) ? (records as T[]) : [];
}

export function getRecordById<T extends BaseRecord>(
    key: StorageKey,
    id: string
): T | undefined {
    return getRecords<T>(key).find((record) => record.id === id);
}

export function addRecord<T extends BaseRecord>(
    key: StorageKey,
    data: Omit<T, keyof BaseRecord> & Partial<BaseRecord>
): T | null {
    const records = getRecords<T>(key);
    const now = new Date().toISOString();

    const newRecord = {
        ...data,
        id: data.id || generateId(),
        createdAt: data.createdAt || now,
        updatedAt: now,
    } as T;

    const saved = setStorageItem(key, [...records, newRecord]);

    return saved ? newRecord : null;
}

export function updateRecord<T extends BaseRecord>(
    key: StorageKey,
    id: string,
    updates: Partial<Omit<T, "id" | "createdAt">>
): T | null {
    const records = getRecords<T>(key);
    const index = records.findIndex((record) => record.id === id);

    if (index === -1) return null;

    const updatedRecord = {
        ...records[index],
        ...updates,
        id: records[index].id,
        createdAt: records[index].createdAt,
        updatedAt: new Date().toISOString(),
    } as T;

    const updatedRecords = [...records];
    updatedRecords[index] = updatedRecord;

    const saved = setStorageItem(key, updatedRecords);

    return saved ? updatedRecord : null;
}

export function deleteRecord<T extends BaseRecord>(
    key: StorageKey,
    id: string
): boolean {
    const records = getRecords<T>(key);
    const updatedRecords = records.filter((record) => record.id !== id);

    if (updatedRecords.length === records.length) return false;

    return setStorageItem(key, updatedRecords);
}

export function findRecords<T extends BaseRecord>(
    key: StorageKey,
    predicate: (record: T) => boolean
): T[] {
    return getRecords<T>(key).filter(predicate);
}
