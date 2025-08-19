function BankAccount(initialBalance) {
  // private variable
  let balance = initialBalance;

  // method to get balance
  this.getBalance = function() {
    return balance;
  };

  // method to credit amount
  this.credit = function(amount) {
    
      balance += amount;
      
  };
  // method to debit amount
  this.debit = function(amount) {
    if(amount > 0 && amount <= balance) {
      balance -= amount;
      return true;
    }
    return false;
  };
}
const myAccount = new BankAccount(1000);
console.log(myAccount.getBalance()); 
myAccount.credit(500);
console.log(myAccount.getBalance());  
myAccount.debit(200);
console.log(myAccount.getBalance());

console.log(myAccount.balance); 

