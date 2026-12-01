public class BankAccount {
    private final String accountHolder;
    private double balance;

    public BankAccount(String accountHolder, double openingBalance) {
        if (openingBalance < 0) throw new IllegalArgumentException("Invalid balance.");
        this.accountHolder = accountHolder;
        this.balance = openingBalance;
    }

    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive.");
        balance += amount;
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount;
        return true;
    }

    public void printSummary() {
        System.out.printf("%s - Balance: %.2f%n", accountHolder, balance);
    }

    public static void main(String[] args) {
        BankAccount account = new BankAccount("Sample User", 1000);
        account.deposit(250);
        account.withdraw(300);
        account.printSummary();
    }
}
