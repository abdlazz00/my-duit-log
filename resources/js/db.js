import Dexie from 'dexie';

export const db = new Dexie('MyDuitLogDB');

// Bikin tabel 'offline_transactions' dengan 'id' sebagai Primary Key
db.version(1).stores({
    offline_transactions: 'id, category_id, type, amount, note, created_at'
});
