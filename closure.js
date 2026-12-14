function createBankAccount(initialBalance) {

    let balance = initialBalance;//acts as a private variable using closure.

    return {
        
        deposit(amount) {
            balance += amount;
            console.log("Deposited:", amount);
        },

        withdraw(amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log("Withdrawn:", amount);
            } else {
                console.log("Insufficient balance");
            }
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(1000);

account.deposit(500);
account.withdraw(200);

console.log(account.getBalance());

console.log(account.balance);