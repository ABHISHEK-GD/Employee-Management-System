import java.util.Arrays;

public class SortingAlgorithms {
    public static void bubbleSort(int[] values) {
        for (int end = values.length - 1; end > 0; end--) {
            boolean swapped = false;
            for (int i = 0; i < end; i++) {
                if (values[i] > values[i + 1]) {
                    int temp = values[i];
                    values[i] = values[i + 1];
                    values[i + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] values = {9, 4, 7, 1, 6, 2};
        bubbleSort(values);
        System.out.println("Sorted: " + Arrays.toString(values));
    }
}
