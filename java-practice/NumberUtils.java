public class NumberUtils {
    public static boolean isPrime(int number) {
        if (number < 2) return false;
        for (int divisor = 2; divisor <= number / divisor; divisor++) {
            if (number % divisor == 0) return false;
        }
        return true;
    }

    public static long factorial(int number) {
        if (number < 0) throw new IllegalArgumentException("Number must be non-negative.");
        long result = 1;
        for (int i = 2; i <= number; i++) result *= i;
        return result;
    }

    public static void main(String[] args) {
        int value = 7;
        System.out.println(value + " is prime: " + isPrime(value));
        System.out.println("5! = " + factorial(5));
    }
}
