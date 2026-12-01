import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileHandling {
    public static void main(String[] args) {
        Path file = Path.of("sample-notes.txt");
        String content = "Java file handling example.";

        try {
            Files.writeString(file, content);
            String readBack = Files.readString(file);
            System.out.println("Saved and read: " + readBack);
        } catch (IOException exception) {
            System.err.println("File operation failed: " + exception.getMessage());
        }
    }
}
