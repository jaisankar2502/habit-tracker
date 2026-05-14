import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  protected readonly appName = signal('HabitFlow');

  protected readonly consistencyStats = signal([
    {
      icon: 'calendar',
      value: '30',
      label: 'Days',
      text: 'To build a habit'
    },
    {
      icon: 'flame',
      value: '90',
      label: 'Days',
      text: 'To make it a lifestyle'
    },
    {
      icon: 'trophy',
      value: '365',
      label: 'Days',
      text: 'To transform your life'
    }
  ]);

  protected readonly benefits = signal([
    {
      icon: 'target',
      title: 'Set Goals',
      text: 'Define your goals and break them into small achievable habits.'
    },
    {
      icon: 'check',
      title: 'Track Daily',
      text: 'Record your progress with a calm, visual habit tracker.'
    },
    {
      icon: 'trend',
      title: 'Stay Consistent',
      text: 'Build streaks and stay motivated to maintain consistency.'
    },
    {
      icon: 'bars',
      title: 'Analyze Progress',
      text: 'See insights that help you understand your performance.'
    },
    {
      icon: 'heart',
      title: 'Achieve More',
      text: 'Transform small routines into meaningful achievements.'
    }
  ]);

  protected readonly steps = signal([
    {
      number: '01',
      title: 'Add Your Habits',
      text: 'Create habits you want to build and link them to your goals.',
      image: 'assets/images/how-step-add-habit-clean.webp'
    },
    {
      number: '02',
      title: 'Track Every Day',
      text: 'Mark your progress daily using clear visual feedback.',
      image: 'assets/images/how-step-track-daily-clean.webp'
    },
    {
      number: '03',
      title: 'Get Better Insights',
      text: 'Understand patterns, celebrate wins, and improve steadily.',
      image: 'assets/images/how-step-insights-clean.webp'
    }
  ]);

  protected readonly featureList = signal([
    'Smart habit tracking',
    'Goals & milestone planning',
    'Daily streak monitoring',
    'Insightful progress analytics',
    'Personalized reminders',
    'Notes & reflection journal'
  ]);

  protected readonly testimonials = signal([
    {
      name: 'Sarah Johnson',
      role: 'Fitness Coach',
      text: 'HabitFlow completely changed how I approach consistency. The visual streaks and reminders make staying disciplined feel effortless.',
      badge: '128 Day Streak'
    },
    {
      name: 'Michael Thomas',
      role: 'Startup Founder',
      text: 'The clean dashboard and analytics help me focus on progress instead of perfection. Easily the best habit app I have tried.',
      badge: '210 Tasks Completed'
    },
    {
      name: 'Priya Krishnan',
      role: 'Student',
      text: 'I finally built a reading habit after years of trying. The progress tracking keeps me motivated every single day.',
      badge: '45 Day Reading Streak'
    }
  ]);
}
