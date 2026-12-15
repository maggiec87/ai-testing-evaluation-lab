"""Week 1 guided practice: variables, values, and formatted output."""


def build_learning_log(name, study_hours, target_role):
    """Return a learning-log dictionary using the supplied values."""
    return {
        "name": name,
        "study_hours": study_hours,
        "target_role": target_role,
    }


def format_learning_log(log):
    """Format a learning-log dictionary as readable terminal output."""
    return (
        "Learning log\n"
        f"Learner: {log['name']}\n"
        f"Study hours per day: {log['study_hours']}\n"
        f"Target role: {log['target_role']}"
    )


if __name__ == "__main__":
    my_log = build_learning_log("Maggie", 2, "AI Testing & Evaluation")
    print(format_learning_log(my_log))
