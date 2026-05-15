import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  protected readonly appName = signal('HabitFlow');
  protected readonly cursorX = signal(0);
  protected readonly cursorY = signal(0);
  protected readonly cursorActive = signal(false);
  protected readonly cursorPressed = signal(false);
  protected readonly cursorMode = signal<'idle' | 'link' | 'card'>('idle');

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


  protected readonly appInfo = signal([
    {
      totalUsers: '',
      activeUsers: '50K+',
      successStories: '5K+'
    },
    {
      userRating: '',
      activeStreaks: '2K+',
      goalsAchieved: '3K+'
    },
    {
      habitsTracked: '',
      milestones: '20K+',
      transformations: '1K+'
    }
  ]);

  @HostListener('document:pointermove', ['$event'])
  protected onPointerMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }

    this.cursorX.set(event.clientX);
    this.cursorY.set(event.clientY);
    this.cursorActive.set(true);
    this.cursorMode.set(this.resolveCursorMode(event.target));
  }

  @HostListener('document:pointerdown')
  protected onPointerDown(): void {
    this.cursorPressed.set(true);
  }

  @HostListener('document:pointerup')
  protected onPointerUp(): void {
    this.cursorPressed.set(false);
  }

  @HostListener('document:pointerleave')
  protected onPointerLeave(): void {
    this.cursorActive.set(false);
  }

  private resolveCursorMode(target: EventTarget | null): 'idle' | 'link' | 'card' {
    if (!(target instanceof Element)) {
      return 'idle';
    }

    if (target.closest('a, button, .cta-button, .primary-action, .testimonial-cta')) {
      return 'link';
    }

    if (target.closest('.testimonial-card, .step-card, .cta-stat, .dashboard-preview, .feature-showcase')) {
      return 'card';
    }

    return 'idle';
  }
}
