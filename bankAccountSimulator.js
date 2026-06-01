// Object
let account = {
    name: "Harika",
    balance: 5000
};

// Deposit Function
function deposit(amount) {
    account.balance += amount;
    console.log(`Deposited: ₹${amount}`);
}

// Withdraw Function
function withdraw(amount) {
    if (amount <= account.balance) {
        account.balance -= amount;
        console.log(`Withdrawn: ₹${amount}`);
    } else {
        console.log("Insufficient Balance");
    }
}

// Check Balance Function
function checkBalance() {
    console.log(`Current Balance: ₹${account.balance}`);
}

// Operations
checkBalance();

deposit(2000);
checkBalance();

withdraw(1000);
checkBalance();

withdraw(7000);
checkBalance();
