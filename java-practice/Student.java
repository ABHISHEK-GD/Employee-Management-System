public class Student {
    private final String name;
    private final int rollNumber;
    private final double marks;

    public Student(String name, int rollNumber, double marks) {
        this.name = name;
        this.rollNumber = rollNumber;
        this.marks = marks;
    }

    public String getName() { return name; }
    public int getRollNumber() { return rollNumber; }
    public double getMarks() { return marks; }

    public String getGrade() {
        if (marks >= 90) return "A";
        if (marks >= 75) return "B";
        if (marks >= 60) return "C";
        if (marks >= 40) return "D";
        return "F";
    }

    public static void main(String[] args) {
        Student student = new Student("Aarav", 101, 82.5);
        System.out.println(student.getName() + " (" + student.getRollNumber()
                + ") - Grade: " + student.getGrade());
    }
}
