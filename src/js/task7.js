const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

const account = {
  balance: 0,
  id: 1,
  transactions: [],
  createTransaction(amount, type) {
    this.id += 1;
    const resultTransact = {
      id: this.id,
      type: type,
      amount: account,
    };
    return resultTransact;
  },
  deposit(amount) {
    this.createTransaction(Transaction.DEPOSIT, 200);
    this.balance + amount;
  },

  withdraw(amount) {
    this.createTransaction(Transaction.WITHDRAW, 200);
    if (amount > this.balance) {
      return "недостатньо коштів";
    }
    this.balance - amount;
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    return this.transactions.find((transaction) => transaction.id === id);
  },

  getTransactionTotal(type) {
    let total = 0;
    for (const transaction of this.transactions) {
      if (transaction.type === type) {
        total += transaction.amount;
      }
    }
    return total;
  },
};
