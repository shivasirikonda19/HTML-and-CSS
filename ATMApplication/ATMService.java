package ATMApplication;

import java.util.Scanner;

public class ATMService {

    private BankAccount account;

    public ATMService() {
        account = new BankAccount("1234567890", 1234, 5000.0);
    }

    public void start() {
        Scanner sc = new Scanner(System.in);

        try {
            System.out.println("===== WELCOME TO ATM =====");
            System.out.print("Enter Account Number: ");
            String accNo = sc.nextLine();

            System.out.print("Enter PIN: ");
            int pin = sc.nextInt();

            if (!account.getAccountNumber().equals(accNo) || !account.validatePin(pin)) {
                System.out.println("❌ Invalid Account Number or PIN");
                return;
            }

            int choice;
            do {
                System.out.println("\n===== ATM MENU =====");
                System.out.println("1. Check Balance");
                System.out.println("2. Deposit");
                System.out.println("3. Withdraw");
                System.out.println("4. Exit");
                System.out.print("Enter choice: ");
                choice = sc.nextInt();

                switch (choice) {
                    case 1:
                        System.out.println("💰 Current Balance: ₹" + account.getBalance());
                        break;
                    case 2:
                        System.out.print("Enter deposit amount: ₹");
                        double dep = sc.nextDouble();
                        account.deposit(dep);
                        System.out.println("✅ Amount Deposited Successfully");
                        break;
                    case 3:
                        System.out.print("Enter withdraw amount: ₹");
                        double w = sc.nextDouble();
                        if (account.withdraw(w)) {
                            System.out.println("✅ Please collect your cash");
                        } else {
                            System.out.println("❌ Insufficient Balance / Invalid Amount");
                        }
                        break;
                    case 4:
                        System.out.println("👋 Thank you for using ATM!");
                        break;
                    default:
                        System.out.println("❌ Invalid choice");
                }
            } while (choice != 4);

        } finally {
            sc.close(); // close only when program is about to finish
        }
    }
}
