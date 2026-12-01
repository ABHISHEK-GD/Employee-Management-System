import java.util.Arrays;

public class ArrayOperations {
    public static void main(String[] args) {
        int[] numbers = {12, 5, 8, 21, 3, 14};
        int sum = 0;
        int largest = numbers[0];
        int smallest = numbers[0];

        for (int number : numbers) {
            sum += number;
            largest = Math.max(largest, number);
            smallest = Math.min(smallest, number);
        }

        System.out.println("Array: " + Arrays.toString(numbers));
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + (double) sum / numbers.length);
        System.out.println("Largest: " + largest);
        System.out.println("Smallest: " + smallest);
    }
}
