<?php

namespace App\Actions\Transactions;

use App\Models\Transaction;

class CreateTransactionAction
{
    public function execute(array $data, string $userId): Transaction
    {
        return Transaction::create([
            'id' => $data['id'] ?? null,
            'user_id' => $userId,
            'category_id' => $data['category_id'],
            'type' => $data['type'],
            'amount' => $data['amount'],
            'note' => $data['note'] ?? null,
            'transaction_date' => $data['transaction_date'] ?? now(),
        ]);
    }
}
