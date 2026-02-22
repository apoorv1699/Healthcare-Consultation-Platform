package com.example.consultation.service;

import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Service
public class AIService {

    public static class HealthTip {
        private String title;
        private String tip;
        private String detailedAdvice;

        public HealthTip(String title, String tip, String detailedAdvice) {
            this.title = title;
            this.tip = tip;
            this.detailedAdvice = detailedAdvice;
        }

        public String getTitle() {
            return title;
        }

        public String getTip() {
            return tip;
        }

        public String getDetailedAdvice() {
            return detailedAdvice;
        }
    }

    private final List<HealthTip> tips = Arrays.asList(
            new HealthTip("Hydration", "Drink at least 8 glasses of water daily.",
                    "Hydration is crucial for nearly every bodily function. It helps regulate temperature, keep joints lubricated, and transport nutrients to cells. Aim for consistent intake throughout the day rather than drinking large amounts at once."),
            new HealthTip("Active Movement", "Walking 30 minutes a day can reduce the risk of heart disease by 40%.",
                    "Brisk walking is a great form of cardiovascular exercise. It helps lower blood pressure, improves circulation, and can even boost your mood by releasing endorphins. Consistency is key, so find a route or time that works for you."),
            new HealthTip("Sleep Hygiene", "Aim for 7-9 hours of quality sleep each night.",
                    "Quality sleep allows your body to repair tissues, consolidate memories, and regulate hormones. Maintain a consistent sleep schedule and limit blue light exposure from screens at least an hour before bedtime."),
            new HealthTip("Balanced Diet", "Include more fiber-rich vegetables in your dinner.",
                    "Fiber is essential for digestive health and can help manage blood sugar levels. Diverse vegetables also provide a wide range of vitamins and minerals. Try to 'eat the rainbow' by choosing vegetables of different colors."),
            new HealthTip("Posture", "Take a 5-minute stretching break every hour of desk work.",
                    "Prolonged sitting can lead to back pain and muscle tension. Gentle stretching and moving around periodically helps maintain flexibility and prevent posture-related issues. Simple neck, shoulder, and back stretches can make a big difference."));

    private final Random random = new Random();

    public HealthTip getRandomTip() {
        return tips.get(random.nextInt(tips.size()));
    }
}
