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
    this.createTransaction(Transaction.DEPOSIT);
    this.balance + amount;
  },

  withdraw(amount) {
    this.createTransaction(Transaction.WITHDRAW);
    this.balance - amount;
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    // повертає транзакції по id
    return this.createTransaction(this.id);
  },

  getTransactionTotal(type) {
    // повертає сумму транзекції
    return this.createTransaction(this.id);
  },
};

// const transact1 = account.createTransaction(Transaction.DEPOSIT, 200);
// console.log(transact1);
