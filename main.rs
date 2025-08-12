use std::fs;

fn main() {
    // Read from file or use the embedded string
    let input = fs::read_to_string("input.txt")
        .unwrap_or("".to_string());

    if input.is_empty() {
        eprintln!("Input file is empty or not found.");
        return;
    }

    let part1 = find_safe_reports(&input);
    let part2 = find_safe_reports_tolerated(&input);

    println!("Part 1: {}", part1);
    println!("Part 2: {}", part2);
}

fn find_safe_reports(input: &str) -> usize {
    input
        .lines()
        .filter(|line| {
            let levels: Vec<i32> = line
                .split_whitespace()
                .filter_map(|s| s.parse().ok())
                .collect();
            check_report(&levels)
        })
        .count()
}

fn find_safe_reports_tolerated(input: &str) -> usize {
    input
        .lines()
        .filter(|line| {
            let levels: Vec<i32> = line
                .split_whitespace()
                .filter_map(|s| s.parse().ok())
                .collect();
            check_report_tolerated(&levels)
        })
        .count()
}

fn check_report(report: &[i32]) -> bool {
    if report.len() < 2 {
        return true;
    }

    let is_increasing = report[1] > report[0];

    for i in 0..report.len() - 1 {
        let current = report[i];
        let next = report[i + 1];
        let diff = (next - current).abs();

        if diff < 1 || diff > 3 {
            return false;
        }

        if (is_increasing && next <= current) || (!is_increasing && next >= current) {
            return false;
        }
    }

    true
}

fn check_report_tolerated(report: &[i32]) -> bool {
    if check_report(report) {
        return true;
    }

    // Try removing each level one by one
    for i in 0..report.len() {
        let mut modified = report.to_vec();
        modified.remove(i);
        if check_report(&modified) {
            return true;
        }
    }

    false
}
