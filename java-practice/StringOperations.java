import java.util.Scanner;

public class StringOperations {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter a word or sentence: ");
        String value = scanner.nextLine();

        String reversed = new StringBuilder(value).reverse().toString();
        String normalized = value.replaceAll("\\s+", "").toLowerCase();
        String normalizedReverse =
                new StringBuilder(normalized).reverse().toString();

        System.out.println("Uppercase: " + value.toUpperCase());
        System.out.println("Character count: " + value.length());
        System.out.println("Reversed: " + reversed);
        System.out.println("Palindrome (ignoring spaces/case): "
                + normalized.equals(normalizedReverse));
        scanner.close();
    }
}
