import java.util.ArrayDeque;
import java.util.Deque;

public class StackExample {
    public static void main(String[] args) {
        Deque<String> history = new ArrayDeque<>();
        history.push("Home");
        history.push("Employees");
        history.push("Employee Details");

        System.out.println("Current page: " + history.peek());
        System.out.println("Back from: " + history.pop());
        System.out.println("Now on: " + history.peek());
        System.out.println("History: " + history);
    }
}
