package com.anniversary.backend.scheduler;

import org.springframework.stereotype.Component;

@Component
public class AnniversaryScheduler {

        @Autowired
        private JavaMailSender sender;

        @Value("${app.recipients}")
        private String recipients;

        private final String FRONTEND_URL = "https://your-website-url.com/#surprises";

        private void sendUnlockMail(String sectionName, LocalDate date) {
            try {

                String html = Files.readString(Path.of("src/main/resources/templates/unlock-mail.html"));

                html = html.replace("{sectionName}", sectionName)
                        .replace("{date}", date.toString())
                        .replace("{url}", FRONTEND_URL);

                MimeMessage message = sender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

                helper.setTo(recipients.split(","));
                helper.setSubject("🎉 Surprise Unlocked — " + sectionName);
                helper.setText(html, true);

                sender.send(message);
                System.out.println("Unlock mail sent: " + sectionName);

            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        // ---- Week 1 ----
        @Scheduled(cron = "0 0 8 30 11 *")   // 30 Nov, 8 AM
        public void week1() {
            sendUnlockMail("Week 1", LocalDate.of(2025, 11, 30));
        }

        // ---- Week 2 ----
        @Scheduled(cron = "0 0 8 7 12 *")
        public void week2() {
            sendUnlockMail("Week 2", LocalDate.of(2025, 12, 7));
        }

        // ---- Week 3 ----
        @Scheduled(cron = "0 0 8 14 12 *")
        public void week3() {
            sendUnlockMail("Week 3", LocalDate.of(2025, 12, 14));
        }

        // ---- Feb Daily ----
        @Scheduled(cron = "0 0 8 1 2 *")
        public void day1() { sendUnlockMail("Day 1", LocalDate.of(2026, 2, 1)); }

        @Scheduled(cron = "0 0 8 2 2 *")
        public void day2() { sendUnlockMail("Day 2", LocalDate.of(2026, 2, 2)); }

        @Scheduled(cron = "0 0 8 16 2 *")
        public void finalDay() { sendUnlockMail("Final Surprise", LocalDate.of(2026, 2, 16)); }

    }

