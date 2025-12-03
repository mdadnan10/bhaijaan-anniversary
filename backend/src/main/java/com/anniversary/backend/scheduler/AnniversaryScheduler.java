package com.anniversary.backend.scheduler;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Scheduled;

import jakarta.mail.internet.MimeMessage;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.Map;

@Component
@Slf4j
public class AnniversaryScheduler {

        private final JavaMailSender mailSender;

        @Value("${app.recipients}")
        private String recipients;

        @Value("${app.frontend-url}")
        private String frontendUrl;

        public AnniversaryScheduler(JavaMailSender mailSender) {
            this.mailSender = mailSender;
        }

    @PostConstruct
    public void init() {
        log.info("AnniversaryScheduler initialized. Recipients = {}", recipients);
    }

        // Map of section names and their unlock dates
        private static final Map<String, LocalDate> UNLOCK_DATES = new LinkedHashMap<>();

        static {
            // Weekly unlocks (match your FE)
            UNLOCK_DATES.put("Week 1 – Bachpan & Roots", LocalDate.of(2025, 12, 4));
            UNLOCK_DATES.put("Week 2 – Teenage & Shaitaaniyan", LocalDate.of(2025, 12, 7));
            UNLOCK_DATES.put("Week 3 – Shaadi Ki Taiyaari", LocalDate.of(2025, 12, 14));
            UNLOCK_DATES.put("Week 4 – Shaadi Ki Yaadein", LocalDate.of(2025, 12, 21));
            UNLOCK_DATES.put("Week 5 – Trips & Adventures", LocalDate.of(2025, 12, 28));
            UNLOCK_DATES.put("Week 6 – Family Functions", LocalDate.of(2026, 1, 4));
            UNLOCK_DATES.put("Week 7 – What We Learnt From You", LocalDate.of(2026, 1, 11));
            UNLOCK_DATES.put("Week 8 – Dil Se – Family Wishes", LocalDate.of(2026, 1, 18));
            UNLOCK_DATES.put("Week 9 – Build-up to 16 Feb", LocalDate.of(2026, 1, 25));

            // Daily (1–16 Feb)
            UNLOCK_DATES.put("Day 1 – Countdown Begins", LocalDate.of(2026, 2, 1));
            UNLOCK_DATES.put("Day 2 – First Little Memory", LocalDate.of(2026, 2, 2));
            UNLOCK_DATES.put("Day 3 – Smile Throwback", LocalDate.of(2026, 2, 3));
            UNLOCK_DATES.put("Day 4 – Family Moment", LocalDate.of(2026, 2, 4));
            UNLOCK_DATES.put("Day 5 – Candid Laughter", LocalDate.of(2026, 2, 5));
            UNLOCK_DATES.put("Day 6 – Little Gesture", LocalDate.of(2026, 2, 6));
            UNLOCK_DATES.put("Day 7 – Inside Joke", LocalDate.of(2026, 2, 7));
            UNLOCK_DATES.put("Day 8 – Throwback Click", LocalDate.of(2026, 2, 8));
            UNLOCK_DATES.put("Day 9 – Sweet Note", LocalDate.of(2026, 2, 9));
            UNLOCK_DATES.put("Day 10 – Another Memory", LocalDate.of(2026, 2, 10));
            UNLOCK_DATES.put("Day 11 – Trip Throwback", LocalDate.of(2026, 2, 11));
            UNLOCK_DATES.put("Day 12 – Random Selfie", LocalDate.of(2026, 2, 12));
            UNLOCK_DATES.put("Day 13 – Little Appreciation", LocalDate.of(2026, 2, 13));
            UNLOCK_DATES.put("Day 14 – Valentine Vibes", LocalDate.of(2026, 2, 14));
            UNLOCK_DATES.put("Day 15 – Almost There", LocalDate.of(2026, 2, 15));
            UNLOCK_DATES.put("Day 16 – Anniversary Surprise", LocalDate.of(2026, 2, 16));
        }

        // Runs once every morning at 08:00 (server time)
        // Mail sirf tab jayega jab aaj ki date kisi unlock date se match karegi
        @Scheduled(cron = "0 * * * * *")
        public void sendUnlockMailsIfAny() {
            LocalDate today = LocalDate.now();
            log.info("Scheduler tick – today = {}", today);

            UNLOCK_DATES.forEach((sectionName, date) -> {
                log.info("Checking section '{}' with unlock date {}", sectionName, date);
                if (today.isEqual(date)) {
                    log.info("Matched unlock date for section '{}', sending mail…", sectionName);
                    sendUnlockMail(sectionName, date);
                }
            });
        }

        private void sendUnlockMail(String sectionName, LocalDate date) {
            try {
                String[] toAddresses = recipients.split(",");

                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper =
                        new MimeMessageHelper(message, "UTF-8");

                helper.setTo(toAddresses);
                helper.setSubject("🎉 New Surprise Unlocked: " + sectionName);

                String htmlBody = buildHtmlBody(sectionName, date);
                helper.setText(htmlBody, true); // true = HTML

                mailSender.send(message);
                System.out.println("Unlock mail sent for: " + sectionName);

            } catch (Exception ex) {
                ex.printStackTrace();
            }
        }

    private String buildHtmlBody(String sectionName, LocalDate date) {
        String url = frontendUrl + "/#surprises";

        return """
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8"/>
                <style>
                    body {
                        font-family: 'Segoe UI', Arial, sans-serif;
                        background: #fff7f2;
                        padding: 20px;
                        color: #4A3B40;
                    }

                    .card {
                        max-width: 600px;
                        margin: auto;
                        background: linear-gradient(135deg, #fff8ef, #fdeeff);
                        border-radius: 18px;
                        padding: 25px;
                        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                    }

                    h2 {
                        color: #7a2643;
                        margin-bottom: 10px;
                        text-align: center;
                        font-size: 1.6rem;
                    }

                    p {
                        font-size: 1rem;
                        line-height: 1.5;
                    }

                    .btn {
                        display: inline-block;
                        margin-top: 20px;
                        padding: 12px 25px;
                        background: #7a2643;
                        color: white;
                        text-decoration: none;
                        border-radius: 999px;
                        font-size: 0.95rem;
                    }

                    .footer {
                        margin-top: 25px;
                        text-align: center;
                        font-size: 0.8rem;
                        color: #7f6f72;
                    }
                </style>
            </head>

                <body>
                    <div class="card">
                
                        <h2>✨ Aaj ka Surprise Unlock Ho Gaya! ✨</h2>
                
                        <p>
                            Ek Chhota Sa Salaam… <br/><br/>
                            Aaj ka din thoda khaas hai… \s
                            kyunki <b>%s</b> ka surprise finally unlock ho chuka hai!<br/>
                            Date: <b>%s</b>
                        </p>
                
                        <p>
                            Ye chhota sa effort sirf is liye… \s
                            kyunki kuch yaadein, kuch muskurahat aur thoda sa pyaar \s
                            hamesha waqt se pehle dene ka mann karta hai. \s
                            Har surprise ek nayi feeling, ek nayi yaad leke aayega.
                        </p>
                
                        <p>
                            Aap bas neeche click karo… \s
                            aur aaj ka pal apne naam kar lo. 💛
                        </p>
                
                        <a class="btn" href="%s" target="_blank">🎁 Aaj Ka Surprise Dekho</a>
                
                        <div class="footer">
                            Pyaar, dua aur thodi si shaitani mehnat ke saath…<br/>
                            — Adnan 🤍
                        </div>
                
                    </div>
                </body>
            </html>
            """
                .formatted(sectionName, date, url);
    }

}

